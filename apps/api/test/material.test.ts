import { afterEach, describe, expect, it, vi } from "vitest";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LEARN_PATH, CONTENT_VERSION } from "@learn/content";
import { MATERIAL_MAX_BYTES, MaterialPack, type Exercise, type Lesson } from "@learn/shared";
import { buildApp } from "../src/server.js";

const NEXT = "99.0.0";
const cleanups: (() => Promise<void> | void)[] = [];

afterEach(async () => {
  for (const clean of cleanups.splice(0).reverse()) await clean();
});

// ---------------------------------------------------------------------------
// Material used by the tests
// ---------------------------------------------------------------------------

const scene = {
  label: "Diagrama: una caja",
  draws: ["caja"],
  boxes: { a: [10, 10, 80, 40, "Caja"] },
  beats: [{ caption: "Aparece", ops: [{ op: "show", ids: ["a"] }] }]
};

type Pack = MaterialPack;

/** The bundled path under a newer version, changed by each test. */
function newPack(change: (pack: Pack) => void = () => {}, version = NEXT): Pack {
  const pack = { format: 1, version, path: { ...structuredClone(LEARN_PATH), version }, scenes: { nuevo: scene } } as unknown as Pack;
  change(pack);
  return pack;
}

const stageOf = (pack: Pack, id: string) => pack.path.stages.find((stage) => stage.id === id)!;

/** A phase that repeats another one under new ids. */
function phaseLike(lesson: Pack["path"]["stages"][number]["topics"][number]["lessons"][number], id: string) {
  const copy = structuredClone(lesson);
  copy.id = id;
  copy.title = id;
  copy.exercises.forEach((exercise, index) => (exercise.id = `${id}-e${index + 1}`));
  return copy;
}

const sha256 = (data: string | Buffer) => createHash("sha256").update(data).digest("hex");

/** Local stand-in for the published folder. */
async function publish(files: Record<string, string | Buffer | ((reply: ServerResponse) => void)>) {
  const requests: string[] = [];
  const server = createServer((req, reply) => {
    requests.push(req.url!);
    const file = files[req.url!.replace("/learn/", "")];
    if (file === undefined) reply.writeHead(404).end();
    else if (typeof file === "function") file(reply);
    else reply.end(file);
  });
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  cleanups.push(
    () =>
      new Promise((done) => {
        server.close(() => done());
        server.closeAllConnections();
      })
  );
  return { url: `http://127.0.0.1:${(server.address() as AddressInfo).port}/learn/`, requests };
}

function release(pack: Pack, overrides: Record<string, unknown> = {}, images: Record<string, string> = {}) {
  const body = JSON.stringify(pack);
  const file = `material-${pack.version}.json`;
  return {
    [file]: body,
    ...Object.fromEntries(Object.entries(images).map(([name, data]) => [`images/${name}`, data])),
    "latest.json": JSON.stringify({
      format: 1,
      version: pack.version,
      minApp: "0.2.0",
      file,
      sha256: sha256(body),
      size: Buffer.byteLength(body),
      images: Object.entries(images).map(([name, data]) => ({ name, sha256: sha256(data), size: data.length })),
      notes: "Fases nuevas",
      ...overrides
    })
  };
}

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------

function newFolder() {
  const dir = mkdtempSync(join(tmpdir(), "learn-material-"));
  cleanups.push(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

async function open(dir: string, materialUrl?: string, appVersion = "0.2.0") {
  const { app, db } = await buildApp({
    dbPath: join(dir, "test.db"),
    materialDir: join(dir, "material"),
    materialUrl,
    appVersion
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
  const post = async (url: string, payload: object = {}) => (await app.inject({ method: "POST", url, payload })).json();
  /** The state once the background check is over. */
  const settled = async () =>
    vi.waitFor(
      async () => {
        const state = await get("/material");
        expect(state.status).not.toBe("checking");
        return state;
      },
      { timeout: 8000 }
    );
  return { app, get, post, settled, close };
}
type Running = Awaited<ReturnType<typeof open>>;

function answerFor(exercise: Exercise) {
  if (exercise.kind === "mc") return { selectedIndex: exercise.correctIndex };
  if (exercise.kind === "fill_blank") return { selectedIndices: exercise.blanks.map((blank) => blank.correctIndex) };
  if (exercise.kind === "order_steps") return { steps: exercise.steps };
  if (exercise.kind === "write_code") return { code: exercise.solution.join("\n") };
  return { output: exercise.acceptedOutputs[0] };
}

async function pass({ post }: Running, lesson: { id: string; exercises: Lesson["exercises"] }) {
  for (const exercise of lesson.exercises) {
    await post(`/lessons/${lesson.id}/attempts`, { exerciseId: exercise.id, answer: answerFor(exercise) });
  }
  expect((await post(`/lessons/${lesson.id}/complete`, { correctCount: 0, totalExercises: 0 })).lessonCompleted, lesson.id).toBe(true);
}

const tgs = LEARN_PATH.stages.find((stage) => stage.id === "stage-tgs")!;

async function passSection(running: Running) {
  for (const lesson of tgs.topics.flatMap((topic) => topic.lessons)) await pass(running, lesson);
}

async function stageState({ get }: Running, id: string) {
  return (await get("/path")).stages.find((stage: { stageId: string }) => stage.stageId === id);
}

const bundled = { version: CONTENT_VERSION, status: "current" };

// ---------------------------------------------------------------------------

describe("material updates", () => {
  it("uses the bundled material and asks nobody without an address", async () => {
    const running = await open(newFolder());
    expect(await running.get("/material")).toEqual(bundled);
    expect(await running.post("/material/apply")).toEqual(bundled);
    expect((await running.get("/path")).contentVersion).toBe(CONTENT_VERSION);
  });

  it("downloads a newer pack, applies it without restarting and keeps it after a restart", async () => {
    const dir = newFolder();
    const pack = newPack((next) => {
      const topic = stageOf(next, "stage-tgs").topics[0]!;
      const phase = phaseLike(topic.lessons[0]!, "tgs-extra");
      phase.cards![0]!.visual = "nuevo";
      topic.lessons.unshift(phase);
    });
    const { url } = await publish(release(pack));
    const running = await open(dir, url);
    expect(await running.settled()).toEqual({
      version: CONTENT_VERSION,
      status: "ready",
      next: { version: NEXT, notes: "Fases nuevas" }
    });
    // Nothing changes under the learner until they ask for it.
    expect((await running.app.inject({ url: "/lessons/tgs-extra" })).statusCode).toBe(404);

    expect(await running.post("/material/apply")).toEqual({ version: NEXT, status: "current" });
    expect((await running.get("/path")).contentVersion).toBe(NEXT);
    // A drawing unknown to this build opens with the lesson and brings its source.
    const lesson = await running.get("/lessons/tgs-extra");
    expect(lesson.cards[0].visual).toBe("nuevo");
    expect(lesson.scenes).toEqual({ nuevo: scene });
    await running.close();

    const again = await open(dir);
    expect(await again.get("/material")).toEqual({ version: NEXT, status: "current" });
    expect((await again.get("/lessons/tgs-extra")).lessonId).toBe("tgs-extra");
  });

  it("uses the downloaded pack on the next start even if nobody applied it", async () => {
    const dir = newFolder();
    const { url } = await publish(release(newPack()));
    const running = await open(dir, url);
    expect((await running.settled()).status).toBe("ready");
    await running.close();
    expect((await (await open(dir)).get("/material")).version).toBe(NEXT);
  });

  it("answers while the check is still waiting for the server", async () => {
    const { url } = await publish({ "latest.json": () => {} });
    const running = await open(newFolder(), url);
    expect(await running.get("/material")).toEqual({ ...bundled, status: "checking" });
    expect((await running.get("/path")).contentVersion).toBe(CONTENT_VERSION);
  });

  it("ignores the same and older versions without downloading them", async () => {
    for (const version of [CONTENT_VERSION, "0.0.1"]) {
      const { url, requests } = await publish(release(newPack(undefined, version)));
      expect(await (await open(newFolder(), url)).settled(), version).toEqual(bundled);
      expect(requests, version).toEqual(["/learn/latest.json"]);
    }
  });

  it("does not download material made for a newer app", async () => {
    const { url, requests } = await publish(release(newPack(), { minApp: "0.10.0" }));
    expect(await (await open(newFolder(), url, "0.9.0")).settled()).toEqual({ ...bundled, status: "app-too-old" });
    expect(requests).toEqual(["/learn/latest.json"]);
  });

  it("only talks to https addresses, or http on this computer", async () => {
    for (const url of ["http://example.test/", "ftp://localhost/", "file:///C:/material/", "nada"]) {
      expect(await (await open(newFolder(), url)).settled(), url).toEqual({ ...bundled, status: "failed" });
    }
  });

  it("does not follow a redirect to another address", async () => {
    const target = await publish(release(newPack()));
    const { url } = await publish({
      "latest.json": (reply) => reply.writeHead(302, { location: `${target.url}latest.json` }).end()
    });
    expect((await (await open(newFolder(), url)).settled()).status).toBe("failed");
    expect(target.requests).toEqual([]);
  });
});

describe("failed updates leave the previous material", () => {
  const pack = newPack();
  const body = JSON.stringify(pack);
  const file = `material-${NEXT}.json`;
  const invalid = (change: (next: Pack) => void) => release(newPack(change));
  const cases: [string, "failed" | "offline", () => Parameters<typeof publish>[0]][] = [
    ["wrong sha256", "failed", () => release(pack, { sha256: "0".repeat(64) })],
    ["wrong size", "failed", () => release(pack, { size: body.length + 1000 })],
    ["wrong schema", "failed", () => invalid((next) => (stageOf(next, "stage-tgs").title = ""))],
    ["unknown stage in the graph", "failed", () => invalid((next) => stageOf(next, "stage-tgs").dependsOn.push("nada"))],
    ["concept nobody taught", "failed", () => invalid((next) => stageOf(next, "stage-tgs").topics[0]!.lessons[0]!.exercises[0]!.requires.push("nada"))],
    ["unknown pack format", "failed", () => release({ ...pack, format: 2 } as unknown as Pack)],
    ["unknown index format", "failed", () => release(pack, { format: 2 })],
    ["version different from the announced one", "failed", () => ({ ...release(newPack(undefined, "98.0.0"), { version: NEXT }) })],
    ["announced as too big", "failed", () => release(pack, { size: MATERIAL_MAX_BYTES + 1 })],
    ["too big with its images", "failed", () => release(pack, { images: [{ name: "a.png", sha256: "0".repeat(64), size: MATERIAL_MAX_BYTES }] })],
    ["bigger than announced", "failed", () => ({ ...release(pack), [file]: (reply) => void reply.end(Buffer.concat([Buffer.from(body), Buffer.alloc(1000, " ")])) })],
    ["interrupted download", "offline", () => ({ ...release(pack), [file]: (reply) => { reply.writeHead(200, { "content-length": body.length }); reply.write(body.slice(0, 5000), () => reply.destroy()); } })],
    ["missing file", "failed", () => ({ "latest.json": release(pack)["latest.json"]! })],
    ["index that is not JSON", "failed", () => ({ "latest.json": "<html>" })],
    ["wrong image", "failed", () => ({ ...release(pack, {}, { "a.png": "good" }), "images/a.png": "evil" })],
    ["image name with a path", "failed", () => release(pack, { images: [{ name: "../../a.png", sha256: "0".repeat(64), size: 1 }] })]
  ];

  it.each(cases)("%s", async (_name, status, files) => {
    const dir = newFolder();
    // An update that was already installed is the one that has to survive.
    const before = newPack(undefined, "98.0.0");
    const first = await open(dir, (await publish(release(before))).url);
    expect((await first.settled()).status).toBe("ready");
    await first.close();
    const stored = readFileSync(join(dir, "material", "current.json"), "utf8");

    const running = await open(dir, (await publish(files())).url);
    expect(await running.settled()).toEqual({ version: "98.0.0", status });
    expect((await running.post("/material/apply")).version).toBe("98.0.0");
    expect((await running.get("/path")).contentVersion).toBe("98.0.0");
    expect(readFileSync(join(dir, "material", "current.json"), "utf8")).toBe(stored);
  });

  it("unreachable server", async () => {
    const { url } = await publish({});
    await cleanups.pop()!();
    const running = await open(newFolder(), url);
    expect(await running.settled()).toEqual({ ...bundled, status: "offline" });
    expect((await running.get("/lessons/tgs-l1")).lessonId).toBe("tgs-l1");
  });

  it("ignores a stored pack that is broken, of another format or older than the bundled one", async () => {
    for (const stored of ["{ half", JSON.stringify({ ...pack, format: 2 }), JSON.stringify(newPack(undefined, "0.0.1"))]) {
      const dir = newFolder();
      mkdirSync(join(dir, "material"));
      writeFileSync(join(dir, "material", "current.json"), stored);
      expect(await (await open(dir)).get("/material")).toEqual(bundled);
    }
  });
});

describe("images", () => {
  it("serves the images of the material in use and refuses names with path tricks", async () => {
    const dir = newFolder();
    const pack = newPack((next) => {
      stageOf(next, "stage-tgs").topics[0]!.lessons[0]!.cards![0]!.image = { name: "foto-1.png", alt: "Una foto" };
    });
    const { url } = await publish(release(pack, {}, { "foto-1.png": "picture" }));
    const running = await open(dir, url);
    expect((await running.settled()).status).toBe("ready");
    expect((await running.app.inject({ url: "/material/images/foto-1.png" })).statusCode).toBe(404);
    await running.post("/material/apply");

    const image = await running.app.inject({ url: "/material/images/foto-1.png" });
    expect(image.statusCode).toBe(200);
    expect(image.headers["content-type"]).toBe("image/png");
    expect(image.body).toBe("picture");
    expect((await running.get("/lessons/tgs-l1")).cards[0].image).toEqual({ name: "foto-1.png", alt: "Una foto" });

    writeFileSync(join(dir, "secret.png"), "outside the folder");
    for (const name of ["..%2f..%2fsecret.png", "..%5c..%5csecret.png", "%2e%2e/%2e%2e/secret.png", "../../secret.png", "current.json", "otra.png"]) {
      const answer = await running.app.inject({ url: `/material/images/${name}` });
      expect(answer.statusCode, name).toBe(404);
      expect(answer.body, name).not.toContain("outside the folder");
    }
    await running.close();
    const again = await open(dir);
    expect((await again.app.inject({ url: "/material/images/foto-1.png" })).body).toBe("picture");
  });
});

describe("progress with new material", () => {
  it("keeps a completed section that gains phases open, and everything that depended on it", async () => {
    const dir = newFolder();
    const pack = newPack((next) => {
      const topics = stageOf(next, "stage-tgs").topics;
      // Two phases before everything and one in the middle: the old ones wait for them.
      topics[0]!.lessons.unshift(phaseLike(topics[0]!.lessons[0]!, "extra-1"), phaseLike(topics[0]!.lessons[0]!, "extra-2"));
      topics[1]!.lessons.splice(1, 0, phaseLike(topics[1]!.lessons[0]!, "extra-3"));
    });
    const { url } = await publish(release(pack));
    const running = await open(dir, url);
    expect((await stageState(running, "stage-pseudocode")).unlocked).toBe(false);
    await passSection(running);
    expect((await stageState(running, "stage-pseudocode")).unlocked).toBe(true);
    expect((await running.settled()).status).toBe("ready");
    await running.post("/material/apply");

    const check = async (at: Running) => {
      const section = await stageState(at, "stage-tgs");
      expect(section.unlocked).toBe(true);
      expect(section.completedLessons).toBe(section.totalLessons - 3);
      expect(section.topics.every((topic: { unlocked: boolean }) => topic.unlocked)).toBe(true);
      const closed = section.lessons.filter((lesson: { unlocked: boolean }) => !lesson.unlocked);
      expect(closed.map((lesson: { lessonId: string }) => lesson.lessonId)).toEqual(["extra-2"]);
      const dependent = await stageState(at, "stage-pseudocode");
      expect(dependent.unlocked).toBe(true);
      expect(dependent.topics[0].unlocked).toBe(true);
      expect(dependent.lessons[0].unlocked).toBe(true);
      expect(dependent.lessons[1].unlocked).toBe(false);
      expect((await stageState(at, "stage-algorithms")).unlocked).toBe(false);
    };
    await check(running);
    await running.close();
    await check(await open(dir));
  }, 30_000);

  it("keeps the phase that was next open when new ones are added before it", async () => {
    const dir = newFolder();
    const running = await open(dir);
    const [first, second, third] = tgs.topics[0]!.lessons;
    await pass(running, first!);
    await running.close();
    // Straight to a start with the new material, as if the program had been closed.
    const pack = newPack((next) => {
      const lessons = stageOf(next, "stage-tgs").topics[0]!.lessons;
      lessons.splice(1, 0, phaseLike(lessons[0]!, "extra-1"));
    });
    mkdirSync(join(dir, "material"));
    writeFileSync(join(dir, "material", "current.json"), JSON.stringify(pack));
    const again = await open(dir);
    const { lessons } = await stageState(again, "stage-tgs");
    const states = Object.fromEntries(lessons.map((lesson: { lessonId: string; unlocked: boolean }) => [lesson.lessonId, lesson.unlocked]));
    expect([states[first!.id], states["extra-1"], states[second!.id], states[third!.id]]).toEqual([true, true, true, false]);
  });

  it("keeps the progress of a phase that is no longer in the material", async () => {
    const dir = newFolder();
    const removed = tgs.topics[0]!.lessons[1]!;
    const pack = newPack((next) => {
      // The concepts of the removed phase are still taught, by the first one.
      const lessons = stageOf(next, "stage-tgs").topics[0]!.lessons;
      const [gone] = lessons.splice(1, 1);
      lessons[0]!.cards!.push(...gone!.cards!);
    });
    const { url } = await publish(release(pack));
    const running = await open(dir, url);
    await pass(running, tgs.topics[0]!.lessons[0]!);
    await pass(running, removed);
    const { xp } = await running.get("/path");
    await running.settled();
    expect((await running.post("/material/apply")).version).toBe(NEXT);
    expect((await running.app.inject({ url: `/lessons/${removed.id}` })).statusCode).toBe(404);
    expect((await running.get("/path")).xp).toBe(xp);
    await running.close();

    // Without the update the phase is back, and so is its progress.
    rmSync(join(dir, "material"), { recursive: true });
    const section = await stageState(await open(dir), "stage-tgs");
    expect(section.lessons[1]).toMatchObject({ lessonId: removed.id, completed: true, bestScore: removed.exercises.length });
  });

  it("an exam passed again completes the phases added since, and rewards once", async () => {
    const pack = newPack((next) => {
      const lessons = stageOf(next, "stage-tgs").topics[0]!.lessons;
      lessons.splice(1, 0, phaseLike(lessons[0]!, "extra-1"));
    });
    const exercises = new Map(pack.path.stages.flatMap((stage) => stage.topics.flatMap((topic) => topic.lessons.flatMap((lesson) => lesson.exercises.map((exercise) => [exercise.id, exercise] as const)))));
    const { url } = await publish(release(pack));
    const running = await open(newFolder(), url);
    const passExam = async () => {
      let exam = await running.post("/stages/stage-tgs/exam");
      const { examId } = exam;
      while (exam.question) {
        const exercise = exercises.get(exam.question.id)!;
        exam = await running.post(`/exams/${examId}/answers`, { exerciseId: exercise.id, answer: answerFor(exercise) });
      }
      expect(exam.status).toBe("passed");
    };
    await passExam();
    const { xp } = await running.get("/path");
    expect((await running.settled()).status).toBe("ready");
    await running.post("/material/apply");
    expect((await stageState(running, "stage-tgs")).exam.available).toBe(true);
    await passExam();
    const section = await stageState(running, "stage-tgs");
    expect(section.completedLessons).toBe(section.totalLessons);
    expect((await running.get("/path")).xp).toBe(xp);
  });
});

describe("open exams with new material", () => {
  /** Opens an exam and applies a pack changed with one of its questions at hand. */
  async function examThen(change: (exercise: Exercise, lesson: Pack["path"]["stages"][number]["topics"][number]["lessons"][number]) => void) {
    const files: Parameters<typeof publish>[0] = {};
    const { url } = await publish(files);
    const dir = newFolder();
    const first = await open(dir);
    const exam = await first.post("/stages/stage-tgs/exam");
    await first.close();
    Object.assign(
      files,
      release(
        newPack((next) => {
          for (const topic of stageOf(next, "stage-tgs").topics) {
            for (const lesson of topic.lessons) {
              for (const exercise of [...lesson.exercises]) if (exercise.id === exam.question.id) change(exercise, lesson);
            }
          }
        })
      )
    );
    const running = await open(dir, url);
    expect((await running.settled()).status).toBe("ready");
    expect((await running.app.inject({ url: `/exams/${exam.examId}` })).statusCode).toBe(200);
    await running.post("/material/apply");
    return { running, exam };
  }

  it("discards an exam with a question that is gone and lets a new one start", async () => {
    const { running, exam } = await examThen((exercise) => (exercise.id = "otro-ejercicio"));
    expect((await running.app.inject({ url: `/exams/${exam.examId}` })).statusCode).toBe(404);
    expect((await stageState(running, "stage-tgs")).exam).toMatchObject({ openAttempt: false, available: true });
    const fresh = await running.post("/stages/stage-tgs/exam");
    expect(fresh.examId).not.toBe(exam.examId);
    expect(fresh).toMatchObject({ status: "open", answered: 0 });
  });

  it("discards an exam whose question kept its id but has other answers", async () => {
    const { running, exam } = await examThen((exercise) => {
      if (exercise.kind === "mc") exercise.options.reverse();
      else if (exercise.kind === "order_steps") exercise.steps.push("Un paso más");
      else if (exercise.kind === "fill_blank") exercise.blanks[0]!.options.push("otra");
      else exercise.code.push("FIN");
    });
    expect((await running.app.inject({ url: `/exams/${exam.examId}` })).statusCode).toBe(404);
  });

  it("keeps an exam whose questions are all there, even with a better wording", async () => {
    const { running, exam } = await examThen((exercise) => (exercise.prompt += " (corregido)"));
    expect((await stageState(running, "stage-tgs")).exam.openAttempt).toBe(true);
    expect((await running.post("/stages/stage-tgs/exam")).examId).toBe(exam.examId);
  });
});

it("reviews what is due even when many failed concepts left the material", async () => {
  const dir = newFolder();
  const first = await buildApp({ dbPath: join(dir, "test.db") });
  const insert = first.db.prepare("INSERT INTO review_queue (concept, level, due_at) VALUES (?, 0, ?)");
  for (let i = 0; i < 12; i++) insert.run(`viejo-${i}`, "2020-01-01T00:00:00.000Z");
  insert.run("entrada-proceso-salida", "2021-01-01T00:00:00.000Z");
  first.db.close();
  await first.app.close();
  const { items } = await (await open(dir)).get("/review");
  expect(items.map((item: { concept: string }) => item.concept)).toEqual(["entrada-proceso-salida"]);
});

it("leaves no half-written files behind", async () => {
  const dir = newFolder();
  const running = await open(dir, (await publish(release(newPack()))).url);
  await running.settled();
  expect(existsSync(join(dir, "material", "current.json.tmp"))).toBe(false);
});
