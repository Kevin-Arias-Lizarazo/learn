import { afterEach, describe, expect, it } from "vitest";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import Database from "better-sqlite3";
import type { Db } from "../src/db.js";
import { buildApp } from "../src/server.js";

const cleanups: (() => Promise<void> | void)[] = [];
afterEach(async () => {
  for (const clean of cleanups.splice(0).reverse()) await clean();
});

const lesson = (id: string) => ({
  id,
  title: id,
  summary: "s",
  difficulty: 1,
  cards: [{ title: "c", text: "x", teaches: ["idea"] }],
  exercises: [{ kind: "mc", id: `${id}-e`, prompt: "p", options: ["a", "b"], correctIndex: 0, explanation: "e", concept: "idea", requires: [] }]
});
const stage = (id: string, dependsOn: string[], ...lessons: string[]) => ({
  id,
  title: `Sección ${id}`,
  description: "d",
  dependsOn,
  topics: [{ id: `${id}-t`, title: "t", description: "d", lessons: lessons.map(lesson) }]
});

const solution = ["INICIO", "  LEER secreto", "  PARA i <- 1 HASTA 2 HACER", "    ESCRIBIR secreto * i", "  FIN PARA", "FIN"];
const example = { inputs: ["3"], output: ["3", "6"] };
const project = (id: string, stageId: string) => ({
  id,
  stageId,
  title: `Proyecto ${id}`,
  statement: ["Leé un número.", "Mostrá ese número y su doble."],
  mustUse: ["PARA"],
  avoid: ["MIENTRAS"],
  tests: [example, { inputs: ["4100"], output: ["4100", "8200"] }, { inputs: ["0"], output: ["0", "0"] }],
  solution,
  requires: ["idea"]
});
const stages = [stage("a", [], "a1", "a2"), stage("b", ["a"], "b1"), stage("c", ["b"], "c1", "c2")];
/** Not in the order of the sections. */
const projects = [project("pb", "b"), project("pa2", "a"), project("pa1", "a")];
type Content = { stages: object[]; projects?: object[] };
const content: Content = { stages, projects };

/** What must never be seen before solving it. */
const SECRETS = /secreto|4100|8200|"tests"|"solution"|requires/;
const right = solution.join("\n");
const program = (...lines: string[]) => ["INICIO", ...lines, "FIN"].join("\n");
/** Right for the last data and not for the others. */
const wrong = program("LEER n", "ESCRIBIR 0", "ESCRIBIR 0");

function newFolder() {
  const dir = mkdtempSync(join(tmpdir(), "learn-projects-"));
  mkdirSync(join(dir, "material"));
  cleanups.push(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

async function open(material: Content = content, dir = newFolder()) {
  const path = { id: "p", title: "p", version: "99.0.0", ...material };
  writeFileSync(join(dir, "material", "current.json"), JSON.stringify({ format: 1, version: "99.0.0", path, scenes: {} }));
  const { app, db } = await buildApp({
    dbPath: join(dir, "test.db"),
    materialDir: join(dir, "material"),
    appVersion: "0.2.0",
    developerUnlocked: true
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
  const send = async (method: "GET" | "POST" | "PUT", url: string, payload?: unknown) => {
    const answer = await app.inject({ method, url, ...(payload === undefined ? {} : { payload: payload as object }) });
    return { status: answer.statusCode, body: answer.json() };
  };
  const get = async (url: string) => (await send("GET", url)).body;
  const play = async (...ids: string[]) => {
    for (const id of ids) {
      await send("POST", `/lessons/${id}/attempts`, { exerciseId: `${id}-e`, answer: { selectedIndex: 0 } });
      const { body } = await send("POST", `/lessons/${id}/complete`, { correctCount: 1, totalExercises: 1 });
      expect(body.lessonCompleted, id).toBe(true);
    }
  };
  const list = async () => (await get("/projects")).projects as Record<string, unknown>[];
  const unlocked = async () => (await list()).filter((item) => item.unlocked).map((item) => item.id);
  const save = (id: string, code: unknown) => send("PUT", `/projects/${id}/code`, { code });
  const run = (id: string, code: unknown) => send("POST", `/projects/${id}/run`, { code });
  const check = (id: string, code: unknown) => send("POST", `/projects/${id}/check`, { code });
  return { app, db, dir, close, send, get, play, list, unlocked, save, run, check };
}

function rows(db: Db): Record<string, unknown[]> {
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name").all() as { name: string }[];
  return Object.fromEntries(tables.map(({ name }) => [name, db.prepare(`SELECT * FROM ${name} ORDER BY 1, 2`).all()]));
}

describe("the list", () => {
  it("follows the sections and then the order they were written in", async () => {
    const { list, play, save, check } = await open();
    const item = (id: string, stageId: string, state = {}) => ({
      id,
      title: `Proyecto ${id}`,
      stageId,
      stageTitle: `Sección ${stageId}`,
      unlocked: false,
      started: false,
      completed: false,
      ...state
    });
    expect(await list()).toEqual([item("pa2", "a"), item("pa1", "a"), item("pb", "b")]);
    await play("a1", "a2");
    await save("pa2", "algo");
    await check("pa1", right);
    expect(await list()).toEqual([
      item("pa2", "a", { unlocked: true, started: true }),
      item("pa1", "a", { unlocked: true, started: true, completed: true }),
      item("pb", "b")
    ]);
    await save("pa2", " \n");
    expect((await list())[0]).toEqual(item("pa2", "a", { unlocked: true }));
  });

  it("is empty with material without projects, and the rest works as always", async () => {
    const { get, list, play, send } = await open({ stages });
    expect(await list()).toEqual([]);
    await play("a1", "a2", "b1");
    const path = await get("/path");
    expect(path.stages.map((item: { completedLessons: number }) => item.completedLessons)).toEqual([2, 1, 0]);
    expect(path).not.toHaveProperty("projects");
    expect((await send("GET", "/projects/pa1")).status).toBe(404);
  });
});

describe("opening", () => {
  it("happens when the last phase of its section is completed", async () => {
    const { play, unlocked } = await open();
    expect(await unlocked()).toEqual([]);
    await play("a1");
    expect(await unlocked()).toEqual([]);
    await play("a2");
    expect(await unlocked()).toEqual(["pa2", "pa1"]);
  });

  it("happens when the exam of its section is passed", async () => {
    const { send, unlocked } = await open();
    let exam = (await send("POST", "/stages/a/exam", {})).body;
    const { examId } = exam;
    while (exam.question) {
      expect(await unlocked()).toEqual([]);
      exam = (await send("POST", `/exams/${examId}/answers`, { exerciseId: exam.question.id, answer: { selectedIndex: 0 } })).body;
    }
    expect(exam.status).toBe("passed");
    expect(await unlocked()).toEqual(["pa2", "pa1"]);
  });

  it("refuses every route while it is locked, and what does not exist", async () => {
    const { db, send, run, check, save, play } = await open();
    await play("a1");
    const before = rows(db);
    const refused = async (id: string) => [
      await send("GET", `/projects/${id}`),
      await save(id, right),
      await run(id, right),
      await check(id, right),
      // Also with a wrong body: it does not tell anything.
      await check(id, undefined)
    ];
    expect(await refused("pa1")).toEqual(Array(5).fill({ status: 403, body: { error: "project locked" } }));
    expect(await refused("nada")).toEqual(Array(5).fill({ status: 404, body: { error: "project not found" } }));
    expect(rows(db)).toEqual(before);
  });

  it("stays when the section gets new phases, and also a started one that moves to another section", async () => {
    const first = await open();
    await first.play("a1", "a2");
    await first.save("pa1", "algo");
    await first.close();

    const longer = [stage("a", [], "a0", "a1", "a2", "a3"), ...stages.slice(1)];
    const again = await open({ stages: longer, projects: [project("pa2", "a"), project("nuevo", "a"), project("pa1", "c")] }, first.dir);
    expect((await again.get("/stages/a")).completedLessons).toBe(2);
    // The one that is new with those phases waits for them.
    expect(await again.unlocked()).toEqual(["pa2", "pa1"]);
    expect((await again.get("/projects/pa1")).code).toBe("algo");
    await again.play("a0", "a3");
    expect(await again.unlocked()).toEqual(["pa2", "nuevo", "pa1"]);
  });
});

describe("one project", () => {
  it("arrives with the first data as an example and nothing about the answer", async () => {
    const { get, play } = await open();
    await play("a1", "a2");
    const { id, title, statement, mustUse, avoid } = project("pa1", "a");
    expect(await get("/projects/pa1")).toEqual({
      id,
      title,
      stageTitle: "Sección a",
      statement,
      mustUse,
      avoid,
      example,
      code: "",
      completed: false
    });
  });

  it("never shows the answer before it is solved", async () => {
    const { get, play, run, save, check, send } = await open();
    await play("a1", "a2");
    const seen = [
      await run("pa1", program("LEER n", "ESCRIBIR n")),
      await save("pa1", program("LEER n")),
      await check("pa1", program("LEER n", "ESCRIBIR n")),
      (await send("POST", "/stages/b/exam", {})).body
    ];
    expect(seen.slice(0, 3).map((answer) => answer.status)).toEqual([200, 200, 200]);
    for (const url of ["/projects", "/projects/pa1", "/material", "/path", "/stages/a", "/lessons/a1", "/review"]) seen.push(await get(url));
    for (const body of seen) expect(JSON.stringify(body)).not.toMatch(SECRETS);
  });

  describe("saving", () => {
    it("keeps any text, also after a restart", async () => {
      const first = await open();
      await first.play("a1", "a2");
      const code = '  esto "no" es\n\n\tun programa ← 😀\r\n';
      for (const text of ["a".repeat(8000), "\n".repeat(500), "", code]) {
        expect(await first.save("pa1", text)).toEqual({ status: 200, body: { ok: true } });
        expect((await first.get("/projects/pa1")).code).toBe(text);
      }
      expect((await first.get("/projects/pa2")).code).toBe("");
      await first.close();
      const again = await open(content, first.dir);
      expect(await again.get("/projects/pa1")).toMatchObject({ code, completed: false });
    });

    it("refuses what is not a text or is too long and leaves the one from before", async () => {
      const { app, db, play, save, run, check } = await open();
      await play("a1", "a2");
      await save("pa1", "antes");
      const before = rows(db);
      const invalid = { status: 400, body: { error: "invalid code" } };
      for (const code of [undefined, null, 7, ["x"], "a".repeat(8001), "a".repeat(3_000_000)]) {
        for (const send of [save, run, check]) expect(await send("pa1", code)).toEqual(invalid);
      }
      for (const [method, url] of [["PUT", "code"], ["POST", "run"], ["POST", "check"]] as const) {
        const answer = await app.inject({ method, url: `/projects/pa1/${url}`, payload: "{", headers: { "content-type": "application/json" } });
        expect({ status: answer.statusCode, body: answer.json() }).toEqual(invalid);
      }
      expect(rows(db)).toEqual(before);
    });

    it("is allowed from the web app on another address", async () => {
      const { app } = await open();
      const answer = await app.inject({ method: "OPTIONS", url: "/projects/pa1/code" });
      expect(answer.headers["access-control-allow-methods"]).toContain("PUT");
    });
  });

  it("runs with the example and stores nothing", async () => {
    const { db, play, run } = await open();
    await play("a1", "a2");
    const before = rows(db);
    expect(await run("pa1", right)).toEqual({ status: 200, body: { output: ["3", "6"] } });
    expect(await run("pa1", program("ESCRIBIR 1", "ESCRIBIR 1 / 0"))).toMatchObject({ status: 200, body: { output: ["1"], error: { line: 3 } } });
    expect((await run("pa1", "\n".repeat(200))).status).toBe(400);
    expect(rows(db)).toEqual(before);
  });
});

describe("delivering", () => {
  it("tells how many tests pass and why the first one does not, and saves the text", async () => {
    const { get, play, check } = await open();
    await play("a1", "a2");
    const { xp } = await get("/path");
    const bad = { correct: false, total: 3, xpEarned: 0, xp };
    expect((await check("pa1", wrong)).body).toEqual({
      ...bad,
      passed: 1,
      failure: { inputs: ["3"], expected: ["3", "6"], got: ["0", "0"] }
    });
    expect((await check("pa1", program("LEER n", "ESCRIBIR 3", "ESCRIBIR 6"))).body).toEqual({
      ...bad,
      passed: 1,
      failure: { inputs: ["4100"], expected: ["4100", "8200"], got: ["3", "6"] }
    });
    expect((await check("pa1", "")).body).toMatchObject({ ...bad, passed: 0, failure: { line: 1 } });
    expect((await check("pa1", "\n".repeat(300))).body).toMatchObject({ ...bad, passed: 0, failure: { message: expect.any(String) } });
    const noWord = program("LEER n", "ESCRIBIR n", "ESCRIBIR n * 2");
    expect((await check("pa1", noWord)).body).toEqual({ ...bad, passed: 3, failure: { missing: "PARA" } });
    const forbidden = program("LEER n", "PARA i <- 1 HASTA 2 HACER", "ESCRIBIR n * i", "FIN PARA", "MIENTRAS n < 0 HACER", "FIN MIENTRAS");
    expect((await check("pa1", forbidden)).body).toEqual({ ...bad, passed: 3, failure: { forbidden: "MIENTRAS" } });
    expect(await get("/projects/pa1")).toMatchObject({ code: forbidden, completed: false });
    expect(await get("/path")).toMatchObject({ xp });
  });

  it("gives 100 XP the first time that it is right and shows one way to do it", async () => {
    const { get, play, check } = await open();
    await play("a1", "a2");
    const { xp } = await get("/path");
    expect((await check("pa1", right)).body).toEqual({ correct: true, passed: 3, total: 3, xpEarned: 100, xp: xp + 100, solution });
    expect(await get("/projects/pa1")).toMatchObject({ code: right, completed: true, solution });
    const again = await check("pa1", `${right}\n`);
    expect(again.body).toEqual({ correct: true, passed: 3, total: 3, xpEarned: 0, xp: xp + 100, solution });
    expect((await get("/path")).xp).toBe(xp + 100);
    // Another one has its own.
    expect((await check("pa2", right)).body).toMatchObject({ xpEarned: 100, xp: xp + 200 });
  });

  it("gives them once with several deliveries at the same time", async () => {
    const { get, play, check } = await open();
    await play("a1", "a2");
    const { xp } = await get("/path");
    const answers = await Promise.all(Array.from({ length: 5 }, () => check("pa1", right)));
    expect(answers.map(({ body }) => body.xpEarned).sort()).toEqual([0, 0, 0, 0, 100]);
    expect((await get("/path")).xp).toBe(xp + 100);
  });

  it("stays solved after a wrong one, which is saved, and after a restart", async () => {
    const first = await open();
    await first.play("a1", "a2");
    const { xp } = (await first.check("pa1", right)).body;
    expect((await first.check("pa1", wrong)).body).toMatchObject({ correct: false, passed: 1, xpEarned: 0, xp });
    await first.close();
    const again = await open(content, first.dir);
    expect(await again.get("/projects/pa1")).toMatchObject({ code: wrong, completed: true, solution });
    expect((await again.check("pa1", right)).body).toMatchObject({ correct: true, xpEarned: 0, xp });
  });

  it("counts for the streak only the first time that it is right", async () => {
    const { db, get, play, check } = await open();
    await play("a1", "a2");
    const yesterday = () => {
      const day = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
      db.prepare("UPDATE state SET value = ? WHERE key = 'lastActiveDay'").run(day);
    };
    const streak = async () => (await get("/path")).streakDays;
    yesterday();
    await check("pa1", wrong);
    expect(await streak()).toBe(1);
    await check("pa1", right);
    expect(await streak()).toBe(2);
    yesterday();
    await check("pa1", right);
    expect(await streak()).toBe(2);
  });
});

describe("a project with a window", () => {
  const window = (uses: string) => [
    "IMPORTAR pantalla",
    "total <- 41",
    'ventana <- NUEVO pantalla.Ventana("Contador")',
    'mas <- NUEVO pantalla.Boton("41")',
    "ventana.agregar(mas)",
    `FUNCION sumar(evento)${uses}`,
    "  total <- total + 1",
    "  mas.texto <- total",
    "FIN FUNCION",
    'mas.cuando("tocar", sumar)',
    "ventana.abrir()"
  ];
  const touch = { send: { type: "touch", piece: "mas", x: 5, y: 5 } };
  const see = (text: string) => ({ see: { mas: { text } } });
  const first = { steps: [touch, see("42")] };
  const { tests: _tests, mustUse: _mustUse, avoid: _avoid, ...bare } = project("pv", "a");
  const ending = ["Ahora es tuyo."];
  const right = window(" USA total, mas");
  const material = { stages, projects: [{ ...bare, scenes: [first, { steps: [touch, touch, touch, see("44")] }], solution: right, ending }] };
  const opened = async () => {
    const all = await open(material);
    await all.play("a1", "a2");
    return all;
  };

  it("arrives with its first scene and nothing about the answer, and runs in the device", async () => {
    const { get, run } = await opened();
    const seen = await get("/projects/pv");
    expect(seen.example).toEqual(first);
    expect(JSON.stringify(seen)).not.toMatch(/"44"|scenes|solution|USA|tuyo/);
    expect(await run("pv", right.join("\n"))).toEqual({ status: 400, body: { error: "runs in the device" } });
  });

  it("is graded by all its scenes and says its ending when it is right", async () => {
    const { get, check } = await opened();
    const fixed = right.map((line) => line.replace("<- total + 1", "<- 42"));
    expect((await check("pv", fixed.join("\n"))).body).toMatchObject({ correct: false, passed: 1, total: 2, failure: { scene: 2, step: 4 } });
    expect((await check("pv", right.join("\n"))).body).toMatchObject({ correct: true, passed: 2, xpEarned: 100, ending });
    expect(await get("/projects/pv")).toMatchObject({ completed: true, solution: right, ending });
  });

  it("is stopped when it does not end", async () => {
    const { check } = await opened();
    const endless = [...right.slice(0, -1), "ventana.abrir()", "MIENTRAS verdadero HACER", "FIN MIENTRAS"];
    const start = performance.now();
    expect((await check("pv", endless.join("\n"))).body).toMatchObject({ passed: 0, failure: { message: expect.stringMatching(/no termina/) } });
    expect(performance.now() - start).toBeLessThan(3000);
  });
});

describe("what is stored", () => {
  it("survives a project that leaves the material and comes back", async () => {
    const first = await open();
    await first.play("a1", "a2");
    const { xp } = (await first.check("pa1", right)).body;
    await first.save("pa2", "algo");
    await first.close();
    const without = await open({ stages, projects: [project("pb", "b")] }, first.dir);
    expect((await without.list()).map((item) => item.id)).toEqual(["pb"]);
    expect((await without.send("GET", "/projects/pa1")).status).toBe(404);
    expect((await without.get("/path")).xp).toBe(xp);
    await without.close();
    const back = await open(content, first.dir);
    expect(await back.get("/projects/pa1")).toMatchObject({ code: right, completed: true });
    expect(await back.get("/projects/pa2")).toMatchObject({ code: "algo", completed: false });
    expect((await back.check("pa1", right)).body).toMatchObject({ xpEarned: 0, xp });
  });

  it("works on a database from before the projects and changes nothing else in it", async () => {
    const first = await open({ stages });
    await first.play("a1", "a2");
    await first.close();
    const old = new Database(join(first.dir, "test.db"));
    old.exec("DROP TABLE projects");
    const before = rows(old);
    old.close();
    const again = await open(content, first.dir);
    const { projects: added, state, ...others } = rows(again.db);
    const { state: stateBefore, ...othersBefore } = before;
    expect(added).toEqual([]);
    expect(others).toEqual(othersBefore);
    const plain = (all: unknown[]) => (all as { key: string }[]).filter((row) => row.key !== "opened");
    expect(plain(state!)).toEqual(plain(stateBefore!));
    // The section was already finished.
    expect(await again.unlocked()).toEqual(["pa2", "pa1"]);
    expect((await again.check("pa1", right)).body.xpEarned).toBe(100);
  });
});

describe("developer mode", () => {
  it("leaves a whole section finished with everything it needs", async () => {
    const { get, send, unlocked } = await open();
    const go = await send("POST", "/developer/go", { stageId: "b" });
    expect(go).toEqual({ status: 200, body: { available: true, unlocked: true, testing: true } });
    const path = await get("/path");
    expect(path.stages.map((item: { completedLessons: number }) => item.completedLessons)).toEqual([2, 1, 0]);
    expect(path.stages[2].unlocked).toBe(true);
    expect(path.xp).toBe(30);
    expect(await unlocked()).toEqual(["pa2", "pa1", "pb"]);
    // A level before the end closes it again.
    expect((await send("POST", "/developer/go", { lessonId: "b1" })).status).toBe(200);
    expect(await unlocked()).toEqual(["pa2", "pa1"]);
  });

  it("refuses an unknown section and a wrong body", async () => {
    const { get, send } = await open();
    expect(await send("POST", "/developer/go", { stageId: "nada" })).toEqual({ status: 404, body: { error: "stage not found" } });
    expect((await send("POST", "/developer/go", { stageId: 3 })).status).toBe(400);
    expect((await get("/developer")).testing).toBe(false);
  });

  it("keeps the projects of the test progress apart from the real ones", async () => {
    const { db, get, play, check, save, send, unlocked } = await open();
    await play("a1", "a2");
    await save("pa1", "mío");
    const before = rows(db);
    await send("POST", "/developer/go", { stageId: "b" });
    expect(await get("/projects/pa1")).toMatchObject({ code: "", completed: false });
    await check("pa1", right);
    await save("pb", "de prueba");
    expect(rows(db)).toEqual(before);
    await send("POST", "/developer/progress", { testing: false });
    expect(await get("/projects/pa1")).toMatchObject({ code: "mío", completed: false });
    expect(await unlocked()).toEqual(["pa2", "pa1"]);
    // Going again starts the test progress from nothing.
    await send("POST", "/developer/go", { stageId: "b" });
    expect(await get("/projects/pa1")).toMatchObject({ code: "", completed: false });
    expect(rows(db)).toEqual(before);
  });
});
