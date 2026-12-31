import { afterEach, describe, expect, it, vi } from "vitest";
import { createHash, generateKeyPairSync, sign } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import Database from "better-sqlite3";
import { LEARN_PATH } from "@learn/content";
import { pathLessons, stageLessons, type Exercise, type PathResponse } from "@learn/shared";
import type { Db } from "../src/db.js";
import { buildApp, type BuildOptions } from "../src/server.js";

const BUILD = "9.8.7";
const HOUR = "2026-03-04T05";
const REFUSED = { status: 403, body: { error: "invalid code" } };

function newKey() {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  return { publicKey: publicKey.export({ format: "jwk" }).x!, privateKey };
}
const owner = newKey();

/** What the owner of the key answers for a string. */
function codeFor(challenge: string, { build = BUILD, hour = HOUR, privateKey = owner.privateKey } = {}) {
  return sign(null, Buffer.from(`learn-developer|${challenge}|${build}|${hour}`), privateKey).toString("base64url");
}

const cleanups: (() => Promise<void> | void)[] = [];
afterEach(async () => {
  for (const clean of cleanups.splice(0).reverse()) await clean();
});

function newFolder() {
  const dir = mkdtempSync(join(tmpdir(), "learn-developer-"));
  cleanups.push(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

async function open(options: Partial<BuildOptions> = {}, dir = newFolder()) {
  const clock = { now: new Date(`${HOUR}:59:59.999Z`) };
  const dbPath = options.dbPath ?? join(dir, "test.db");
  const { app, db } = await buildApp({
    appVersion: BUILD,
    developerKey: owner.publicKey,
    now: () => clock.now,
    ...options,
    dbPath
  });
  await app.ready();
  let closed = false;
  const close = async () => {
    if (closed) return;
    closed = true;
    await app.close();
    db.close();
  };
  cleanups.push(close);
  const get = async (url: string) => (await app.inject({ url })).json();
  const post = async (url: string, payload: object = {}) => {
    const answer = await app.inject({ method: "POST", url, payload });
    return { status: answer.statusCode, body: answer.json() };
  };
  const unlock = async () => post("/developer/unlock", { code: codeFor((await get("/developer")).challenge) });
  return { app, db, dir, testPath: `${dbPath}.test.db`, clock, get, post, unlock, close };
}
type Running = Awaited<ReturnType<typeof open>>;

/** Every row of every table. */
function rows(db: Db): Record<string, unknown[]> {
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name").all() as { name: string }[];
  return Object.fromEntries(tables.map(({ name }) => [name, db.prepare(`SELECT * FROM ${name} ORDER BY 1, 2`).all()]));
}

const stateOf = (db: Db) =>
  Object.fromEntries((rows(db).state as Record<string, string>[]).map((row) => Object.values(row) as [string, string]));

function answerFor(exercise: Exercise) {
  if (exercise.kind === "mc") return { selectedIndex: exercise.correctIndex };
  if (exercise.kind === "fill_blank") return { selectedIndices: exercise.blanks.map((blank) => blank.correctIndex) };
  if (exercise.kind === "order_steps") return { steps: exercise.steps };
  if (exercise.kind === "write_code") return { code: exercise.solution.join("\n") };
  return { output: exercise.acceptedOutputs[0] };
}

function wrongFor(exercise: Exercise) {
  if (exercise.kind === "mc") return { selectedIndex: (exercise.correctIndex + 1) % exercise.options.length };
  if (exercise.kind === "fill_blank") {
    return { selectedIndices: exercise.blanks.map((blank) => (blank.correctIndex + 1) % blank.options.length) };
  }
  if (exercise.kind === "order_steps") return { steps: [...exercise.steps].reverse() };
  if (exercise.kind === "write_code") return { code: "INICIO\nFIN" };
  return { output: "__wrong__" };
}

async function play({ post }: Running, lesson: { id: string; exercises: Exercise[] }) {
  for (const exercise of lesson.exercises) {
    const { body } = await post(`/lessons/${lesson.id}/attempts`, { exerciseId: exercise.id, answer: answerFor(exercise) });
    expect(body.correct, exercise.id).toBe(true);
  }
  const { body } = await post(`/lessons/${lesson.id}/complete`, { correctCount: 0, totalExercises: 0 });
  expect(body.lessonCompleted, lesson.id).toBe(true);
}

const stageOf = (id: string) => LEARN_PATH.stages.find((stage) => stage.id === id)!;
const tgs = stageLessons(stageOf("stage-tgs"));

describe("the lock", () => {
  it("unlocks with a right code and stays unlocked after a restart, even without a key", async () => {
    const running = await open();
    const first = await running.get("/developer");
    expect(first).toEqual({
      available: true,
      unlocked: false,
      testing: false,
      challenge: expect.stringMatching(/^[A-Z2-7]{16}$/)
    });
    expect(existsSync(running.testPath)).toBe(false);
    const unlocked = { available: true, unlocked: true, testing: false };
    const code = codeFor(first.challenge);
    // Pasted from a message: broken in lines and with spaces around.
    const pasted = `  ${code.slice(0, 40)}\r\n ${code.slice(40)}\n`;
    expect(await running.post("/developer/unlock", { code: pasted })).toEqual({ status: 200, body: unlocked });
    expect(await running.get("/developer")).toEqual(unlocked);
    await running.close();
    expect(await (await open({ developerKey: undefined }, running.dir)).get("/developer")).toEqual(unlocked);
  });

  it("gives every wrong code the same refusal and changes nothing", async () => {
    const running = await open();
    const before = rows(running.db);
    const { challenge } = await running.get("/developer");
    const right = codeFor(challenge);
    const wrong: Record<string, unknown[]> = {
      "another string": [codeFor("A".repeat(16)), codeFor("")],
      "another build": [codeFor(challenge, { build: "9.8.8" })],
      "the previous and the next hour": [codeFor(challenge, { hour: "2026-03-04T04" }), codeFor(challenge, { hour: "2026-03-04T06" })],
      "another key": [codeFor(challenge, { privateKey: newKey().privateKey })],
      "a changed character": [0, 40, 85].map((i) => right.slice(0, i) + (right[i] === "A" ? "B" : "A") + right.slice(i + 1)),
      "other lengths": ["", "   ", right.slice(1), `${right}A`, "A".repeat(900_000), "A".repeat(3_000_000)],
      "not a text": [null, 7, [right], undefined]
    };
    for (const [name, codes] of Object.entries(wrong)) {
      for (const code of codes) expect(await running.post("/developer/unlock", { code }), name).toEqual(REFUSED);
    }
    for (const request of [{ headers: { "content-type": "application/json" }, payload: "{" }, {}]) {
      const answer = await running.app.inject({ method: "POST", url: "/developer/unlock", ...request });
      expect({ status: answer.statusCode, body: answer.json() }).toEqual(REFUSED);
    }

    expect(rows(running.db)).toEqual(before);
    expect(existsSync(running.testPath)).toBe(false);
    // The string on the screen was not spent by the failures.
    expect((await running.post("/developer/unlock", { code: right })).status).toBe(200);
  });

  it("only accepts a code during its hour", async () => {
    const running = await open();
    const code = codeFor((await running.get("/developer")).challenge);
    running.clock.now = new Date("2026-03-04T06:00:00.000Z");
    expect(await running.post("/developer/unlock", { code })).toEqual(REFUSED);
    running.clock.now = new Date("2026-03-04T05:00:00.000Z");
    expect((await running.post("/developer/unlock", { code })).status).toBe(200);
  });

  it("makes a new string every time and forgets the previous one", async () => {
    const running = await open();
    const first = (await running.get("/developer")).challenge;
    const second = (await running.get("/developer")).challenge;
    expect(second).not.toBe(first);
    expect(await running.post("/developer/unlock", { code: codeFor(first) })).toEqual(REFUSED);
    expect((await running.post("/developer/unlock", { code: codeFor(second) })).status).toBe(200);
  });

  it("does not take a used code again, nor one from before a restart", async () => {
    const running = await open();
    const code = codeFor((await running.get("/developer")).challenge);
    expect((await running.post("/developer/unlock", { code })).status).toBe(200);
    expect(await running.post("/developer/unlock", { code })).toEqual(REFUSED);
    expect((await running.get("/developer")).unlocked).toBe(true);

    const other = await open();
    const old = codeFor((await other.get("/developer")).challenge);
    await other.close();
    expect(await (await open({}, other.dir)).post("/developer/unlock", { code: old })).toEqual(REFUSED);
  });

  it("offers nothing without a key", async () => {
    const running = await open({ developerKey: undefined });
    expect(await running.get("/developer")).toEqual({ available: false, unlocked: false, testing: false });
    for (const text of ["", "undefined"]) {
      expect(await running.post("/developer/unlock", { code: codeFor(text) })).toEqual(REFUSED);
    }
  });

  it("refuses to go anywhere or to switch while it is locked", async () => {
    const running = await open();
    const before = rows(running.db);
    const locked = { status: 403, body: { error: "locked" } };
    expect(await running.post("/developer/go", { lessonId: tgs[0]!.id })).toEqual(locked);
    expect(await running.post("/developer/go", { lessonId: "nada" })).toEqual(locked);
    expect(await running.post("/developer/progress", { testing: true })).toEqual(locked);
    expect(rows(running.db)).toEqual(before);
    expect(existsSync(running.testPath)).toBe(false);
  });

  it("has no route that undoes the mode", async () => {
    const running = await open();
    await running.unlock();
    const urls = ["/developer", "/developer/unlock", "/developer/go", "/developer/progress", "/developer/lock"];
    const routes = urls.flatMap((url) =>
      (["GET", "POST", "PUT", "PATCH", "DELETE"] as const)
        .filter((method) => running.app.hasRoute({ method, url }))
        .map((method) => `${method} ${url}`)
    );
    expect(routes).toEqual(["GET /developer", "POST /developer/unlock", "POST /developer/go", "POST /developer/progress"]);
    await running.post("/developer/unlock", { code: "" });
    await running.post("/developer/go", { lessonId: tgs[0]!.id });
    await running.post("/developer/progress", { testing: false });
    expect((await running.get("/developer")).unlocked).toBe(true);
    await running.close();
    expect((await (await open({}, running.dir)).get("/developer")).unlocked).toBe(true);
  });
});

/** Everything the phase needs is completed, it is the next one to play and nothing after it is open. */
function expectAt(path: PathResponse, lessonId: string) {
  const stage = LEARN_PATH.stages.find((item) => stageLessons(item).some((lesson) => lesson.id === lessonId))!;
  const needed = new Set<string>();
  const need = (id: string) => stageOf(id).dependsOn.forEach((dep) => (needed.add(dep), need(dep)));
  need(stage.id);
  const own = stageLessons(stage);
  const index = own.findIndex((lesson) => lesson.id === lessonId);
  for (const item of path.stages) {
    const completed = item.lessons.map((lesson) => lesson.completed);
    if (needed.has(item.stageId)) expect(completed.every(Boolean), item.stageId).toBe(true);
    else if (item.stageId !== stage.id) expect(completed.some(Boolean), item.stageId).toBe(false);
    else {
      expect(completed).toEqual(completed.map((_, i) => i < index));
      expect(item.lessons.map((lesson) => lesson.unlocked)).toEqual(completed.map((_, i) => i <= index));
    }
    if (item.dependsOn.includes(stage.id)) expect(item.unlocked, item.stageId).toBe(false);
  }
  const played = [...[...needed].flatMap((id) => stageLessons(stageOf(id))), ...own.slice(0, index)];
  expect(path.xp).toBe(played.reduce((sum, lesson) => sum + lesson.exercises.length * 10, 0));
  expect(path.streakDays).toBe(played.length > 0 ? 1 : 0);
}

describe("going to a level", () => {
  it.each([
    ["the first of the path", tgs[0]!.id],
    ["the first of a section", stageLessons(stageOf("stage-algorithms"))[0]!.id],
    ["one in the middle of a section", stageLessons(stageOf("stage-structures"))[23]!.id],
    ["the first of a topic", stageOf("stage-requirements").topics[3]!.lessons[0]!.id],
    ["the last of a section", stageLessons(stageOf("stage-pseudocode")).at(-1)!.id]
  ])("%s", async (_name, lessonId) => {
    const running = await open({ developerUnlocked: true });
    const state = { available: true, unlocked: true, testing: true };
    expect(await running.post("/developer/go", { lessonId })).toEqual({ status: 200, body: state });
    expect(await running.get("/developer")).toEqual(state);
    expectAt(await running.get("/path"), lessonId);
    // It can be played right away.
    await play(running, pathLessons(LEARN_PATH).find((lesson) => lesson.id === lessonId)!);
  });

  it("the last of the whole path, in less than 5 seconds", async () => {
    const running = await open({ developerUnlocked: true });
    const lessonId = stageLessons(stageOf("stage-architecture")).at(-1)!.id;
    const start = performance.now();
    expect((await running.post("/developer/go", { lessonId })).status).toBe(200);
    const elapsed = performance.now() - start;
    expectAt(await running.get("/path"), lessonId);
    expect(elapsed).toBeLessThan(5000);
  }, 60_000);

  it("leaves the same as playing everything right, and the same when going twice", async () => {
    const today = new Date();
    const running = await open({ developerUnlocked: true, now: () => today });
    const { id, exercises } = tgs[7]!;
    await running.post("/developer/go", { lessonId: id });
    const path = await running.get("/path");
    const test = new Database(running.testPath, { readonly: true });
    cleanups.push(() => void test.close());
    const once = rows(test);

    const player = await open({ developerKey: undefined });
    for (const lesson of tgs.slice(0, 7)) await play(player, lesson);
    expect(path).toEqual(await player.get("/path"));
    const { testing, ...state } = stateOf(test);
    expect(testing).toBe("1");
    expect(state).toEqual(stateOf(player.db));
    expect({ ...once, state: [] }).toEqual({ ...rows(player.db), state: [] });

    // Mistakes and exams of the test progress go away too.
    await running.post(`/lessons/${id}/attempts`, { exerciseId: exercises[0]!.id, answer: wrongFor(exercises[0]!) });
    await running.post("/stages/stage-tgs/exam");
    expect(rows(test)).not.toEqual(once);
    await running.post("/developer/go", { lessonId: id });
    expect(rows(test)).toEqual(once);
    // Going back closes what was open.
    await running.post("/developer/go", { lessonId: tgs[1]!.id });
    expectAt(await running.get("/path"), tgs[1]!.id);
  });

  it("refuses an unknown level or a wrong body and leaves the test progress", async () => {
    const running = await open({ developerUnlocked: true });
    await running.post("/developer/go", { lessonId: tgs[1]!.id });
    await running.post("/developer/progress", { testing: false });
    expect(await running.post("/developer/go", { lessonId: "nada" })).toEqual({ status: 404, body: { error: "lesson not found" } });
    expect((await running.post("/developer/go", {})).status).toBe(400);
    expect((await running.post("/developer/progress", { testing: "yes" })).status).toBe(400);
    expect((await running.get("/developer")).testing).toBe(false);
    await running.post("/developer/progress", { testing: true });
    expectAt(await running.get("/path"), tgs[1]!.id);
  });

  it("keeps the previous test progress when something fails halfway", async () => {
    const running = await open({ developerUnlocked: true });
    await running.post("/developer/go", { lessonId: tgs[3]!.id });
    await running.post("/developer/progress", { testing: false });
    const other = new Database(running.testPath);
    cleanups.push(() => void other.close());
    other.exec(
      `CREATE TRIGGER fails BEFORE INSERT ON lesson_progress WHEN NEW.lesson_id = '${tgs[5]!.id}'
       BEGIN SELECT RAISE(ABORT, 'disk full'); END`
    );
    const before = rows(other);
    expect((await running.post("/developer/go", { lessonId: tgs[8]!.id })).status).toBe(500);
    expect(rows(other)).toEqual(before);
    expect((await running.get("/developer")).testing).toBe(false);
  });
});

describe("two separate progresses", () => {
  it.each<[string, (file: string) => void]>([
    ["garbage", (file) => writeFileSync(file, "garbage".repeat(1000))],
    ["unreadable rows", (file) => {
      const db = new Database(file);
      db.exec("UPDATE state SET value = '{' WHERE key = 'opened'");
      db.close();
    }],
    ["a folder in its place", (file) => {
      rmSync(file);
      mkdirSync(file);
    }]
  ])("opens the real one when the test one is damaged: %s", async (_name, damage) => {
    const running = await open();
    await play(running, tgs[0]!);
    const real = await running.get("/path");
    await running.unlock();
    const before = rows(running.db);
    await running.post("/developer/go", { lessonId: tgs[2]!.id });
    await running.close();
    damage(running.testPath);

    const again = await open({}, running.dir);
    expect(await again.get("/developer")).toEqual({ available: true, unlocked: true, testing: false });
    expect(await again.get("/path")).toEqual(real);
    expect(rows(again.db)).toEqual(before);
    expect((await again.post("/developer/go", { lessonId: tgs[2]!.id })).status).toBe(200);
  });

  it("unlocks and starts again next to a damaged test progress", async () => {
    const running = await open();
    writeFileSync(running.testPath, "garbage".repeat(1000));
    expect((await running.unlock()).body).toEqual({ available: true, unlocked: true, testing: false });
    await running.close();
    const again = await open({}, running.dir);
    expect(await again.get("/developer")).toEqual({ available: true, unlocked: true, testing: false });
  });

  it("stays in the real one when unlocking next to a test progress from before", async () => {
    const source = await open({ developerUnlocked: true });
    await source.post("/developer/go", { lessonId: tgs[2]!.id });
    await source.close();
    const running = await open({}, source.dir);
    expect((await running.unlock()).body.testing).toBe(false);
  });

  it("never touches a row of the real one and remembers which one is in use", async () => {
    const running = await open();
    await play(running, tgs[0]!);
    const real = await running.get("/path");
    await running.unlock();
    const before = rows(running.db);

    await running.post("/developer/go", { lessonId: tgs[4]!.id });
    await play(running, tgs[4]!);
    const { id, exercises } = tgs[5]!;
    await running.post(`/lessons/${id}/attempts`, { exerciseId: exercises[0]!.id, answer: wrongFor(exercises[0]!) });
    const due = await running.get("/review");
    expect(due.items).toHaveLength(1);
    const { concept, exercise: asked } = due.items[0];
    const byId = (wanted: string) =>
      pathLessons(LEARN_PATH).flatMap((lesson) => lesson.exercises).find((exercise) => exercise.id === wanted)!;
    const reviewed = await running.post("/review/attempts", { concept, exerciseId: asked.id, answer: answerFor(byId(asked.id)) });
    expect(reviewed.body).toEqual({ ok: true, correct: true });
    const exam = (await running.post("/stages/stage-tgs/exam")).body;
    expect((await running.get(`/exams/${exam.examId}`)).status).toBe("open");
    const { question } = exam;
    const answered = await running.post(`/exams/${exam.examId}/answers`, { exerciseId: question.id, answer: answerFor(byId(question.id)) });
    expect(answered.body.answered).toBe(1);
    expect((await running.get("/stages/stage-tgs")).completedLessons).toBe(5);
    const tested = await running.get("/path");
    expect(rows(running.db)).toEqual(before);

    const switched = await running.post("/developer/progress", { testing: false });
    expect(switched).toEqual({ status: 200, body: { available: true, unlocked: true, testing: false } });
    expect(await running.get("/path")).toEqual(real);
    expect((await running.app.inject({ url: `/exams/${exam.examId}` })).statusCode).toBe(404);
    await running.post("/developer/progress", { testing: true });
    expect(await running.get("/path")).toEqual(tested);
    expect(rows(running.db)).toEqual(before);
    await running.close();

    const again = await open({}, running.dir);
    expect((await again.get("/developer")).testing).toBe(true);
    expect(await again.get("/path")).toEqual(tested);
    expect(rows(again.db)).toEqual(before);
    await again.post("/developer/progress", { testing: false });
    await again.close();
    const last = await open({}, running.dir);
    expect((await last.get("/developer")).testing).toBe(false);
    expect(await last.get("/path")).toEqual(real);
  });

  it("works with a real progress in memory", async () => {
    const running = await open({ dbPath: ":memory:", developerUnlocked: true });
    await running.post("/developer/go", { lessonId: tgs[1]!.id });
    expectAt(await running.get("/path"), tgs[1]!.id);
    await running.post("/developer/progress", { testing: false });
    expectAt(await running.get("/path"), tgs[0]!.id);
  });

  it("starts unlocked with the option without writing the mark, and is locked again without it", async () => {
    const running = await open({ developerKey: undefined, developerUnlocked: true });
    expect(await running.get("/developer")).toEqual({ available: true, unlocked: true, testing: false });
    await running.post("/developer/go", { lessonId: tgs[1]!.id });
    expect(Object.keys(stateOf(running.db))).toEqual(["opened"]);
    await running.close();
    const plain = await open({ developerKey: undefined }, running.dir);
    expect(await plain.get("/developer")).toEqual({ available: false, unlocked: false, testing: false });
    expectAt(await plain.get("/path"), tgs[0]!.id);
  });

  it("answers everything else as always while it is locked", async () => {
    const running = await open();
    const plain = await open({ developerKey: undefined });
    for (const at of [running, plain]) await play(at, tgs[0]!);
    await running.get("/developer");
    for (const url of ["/health", "/material", "/path", "/stages/stage-tgs", "/review", "/exams/nada", "/lessons/nada"]) {
      const [a, b] = [await running.app.inject({ url }), await plain.app.inject({ url })];
      expect([a.statusCode, a.body], url).toEqual([b.statusCode, b.body]);
    }
    expect(rows(running.db)).toEqual(rows(plain.db));
  });
});

describe("new material", () => {
  /** The bundled path under a newer version, with a phase before the second one. */
  function nextPack() {
    const path = { ...structuredClone(LEARN_PATH), version: "99.0.0" };
    const { lessons } = path.stages.find((stage) => stage.id === "stage-tgs")!.topics[0]!;
    const extra = structuredClone(lessons[0]!);
    extra.id = "extra-1";
    extra.exercises.forEach((exercise, index) => (exercise.id = `extra-1-e${index}`));
    lessons.splice(1, 0, extra);
    return JSON.stringify({ format: 1, version: "99.0.0", path, scenes: {} });
  }

  const opened = async ({ get }: Running) =>
    ((await get("/path")) as PathResponse).stages
      .find((stage) => stage.stageId === "stage-tgs")!
      .lessons.slice(0, 4)
      .map((lesson) => lesson.unlocked);

  it("adapts both progresses when it is applied", async () => {
    const pack = nextPack();
    const file = "material-99.0.0.json";
    const latest = JSON.stringify({
      format: 1,
      version: "99.0.0",
      minApp: "0.1.0",
      file,
      sha256: createHash("sha256").update(pack).digest("hex"),
      size: Buffer.byteLength(pack),
      images: [],
      notes: "x"
    });
    const server = createServer((req, reply) => void reply.end(req.url === `/${file}` ? pack : latest));
    await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
    cleanups.push(() => new Promise<void>((done) => (server.close(() => done()), server.closeAllConnections())));

    const dir = newFolder();
    const materialUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}/`;
    const running = await open({ developerUnlocked: true, materialDir: join(dir, "material"), materialUrl }, dir);
    await play(running, tgs[0]!);
    await running.post("/developer/go", { lessonId: tgs[2]!.id });
    await vi.waitFor(async () => expect((await running.get("/material")).status).toBe("ready"), { timeout: 8000 });
    await running.post("/material/apply");

    // What was open stays open in each one: the new phase takes the second place.
    expect(await opened(running)).toEqual([true, true, true, true]);
    await running.post("/developer/progress", { testing: false });
    expect(await opened(running)).toEqual([true, true, true, false]);

    // The new phase is a place to go to.
    expect((await running.post("/developer/go", { lessonId: "extra-1" })).status).toBe(200);
    expect(await opened(running)).toEqual([true, true, false, false]);
  });

  it("adapts both on a start with other material", async () => {
    const running = await open({ developerUnlocked: true });
    await running.post("/developer/go", { lessonId: tgs[1]!.id });
    // An exam that asks something the new material does not have.
    await running.post("/stages/stage-tgs/exam");
    await running.close();
    const materialDir = join(running.dir, "material");
    mkdirSync(materialDir);
    const pack = JSON.parse(nextPack());
    for (const { exercises } of stageLessons(pack.path.stages.find((stage: { id: string }) => stage.id === "stage-tgs"))) {
      exercises.forEach((exercise) => (exercise.id += "-b"));
    }
    writeFileSync(join(materialDir, "current.json"), JSON.stringify(pack));
    const again = await open({ developerUnlocked: true, materialDir }, running.dir);
    expect((await again.get("/developer")).testing).toBe(true);
    expect((await again.get("/path")).contentVersion).toBe("99.0.0");
    expect(await opened(again)).toEqual([true, true, true, false]);
    expect((await again.get("/stages/stage-tgs")).exam.openAttempt).toBe(false);
  });
});
