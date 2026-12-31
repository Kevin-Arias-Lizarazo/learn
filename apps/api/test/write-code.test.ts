import { afterEach, describe, expect, it } from "vitest";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LEARN_PATH } from "@learn/content";
import { stageLessons } from "@learn/shared";
import type { Db } from "../src/db.js";
import { buildApp } from "../src/server.js";

const cleanups: (() => Promise<void> | void)[] = [];
afterEach(async () => {
  for (const clean of cleanups.splice(0).reverse()) await clean();
});

const EXPLANATION = "PARA repite sin copiar.";
const solution = ["INICIO", "  LEER secreto", "  PARA i <- 1 HASTA 2 HACER", "    ESCRIBIR secreto * i", "  FIN PARA", "FIN"];
const example = { inputs: ["3"], output: ["3", "6"] };
const exerciseOf = (id: string, concept: string) => ({
  kind: "write_code",
  id,
  prompt: "Leé un número y mostrá ese número y su doble.",
  starter: ["INICIO", "  LEER n", "FIN"],
  mustUse: ["PARA"],
  avoid: ["MIENTRAS"],
  tests: [example, { inputs: ["4100"], output: ["4100", "8200"] }],
  solution,
  explanation: EXPLANATION,
  concept,
  requires: []
});
/** What must never be seen before grading. */
const SECRETS = /secreto|4100|8200|"tests"|"solution"|requires/;

/** The first section with a single exercise in each phase: a program to write. */
function pack() {
  const path = { ...structuredClone(LEARN_PATH), version: "99.0.0" };
  for (const lesson of stageLessons(path.stages[0]!)) {
    lesson.exercises = [exerciseOf(`${lesson.id}-w`, lesson.exercises[0]!.concept)] as never;
  }
  return { format: 1, version: "99.0.0", path, scenes: {} };
}
const lessons = stageLessons(LEARN_PATH.stages[0]!);
const [first, second] = [lessons[0]!.id, lessons[1]!.id];

async function open() {
  const dir = mkdtempSync(join(tmpdir(), "learn-write-"));
  mkdirSync(join(dir, "material"));
  writeFileSync(join(dir, "material", "current.json"), JSON.stringify(pack()));
  const { app, db } = await buildApp({
    dbPath: join(dir, "test.db"),
    materialDir: join(dir, "material"),
    appVersion: "0.2.0",
    developerUnlocked: true
  });
  await app.ready();
  cleanups.push(async () => {
    await app.close();
    db.close();
    rmSync(dir, { recursive: true, force: true });
  });
  const get = async (url: string) => (await app.inject({ url })).json();
  const post = async (url: string, payload: unknown = {}) => {
    const answer = await app.inject({ method: "POST", url, payload: payload as object });
    return { status: answer.statusCode, body: answer.json() };
  };
  const run = (code: unknown, id = `${first}-w`) => post(`/exercises/${id}/run`, { code });
  const attempt = async (code: unknown) =>
    (await post(`/lessons/${first}/attempts`, { exerciseId: `${first}-w`, answer: { kind: "write_code", code } })).body;
  return { app, db, get, post, run, attempt };
}

function rows(db: Db): Record<string, unknown[]> {
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name").all() as { name: string }[];
  return Object.fromEntries(tables.map(({ name }) => [name, db.prepare(`SELECT * FROM ${name} ORDER BY 1, 2`).all()]));
}

const right = solution.join("\n");
const program = (...lines: string[]) => ["INICIO", ...lines, "FIN"].join("\n");

describe("a program to write", () => {
  it("arrives with the first test as an example and nothing about the answer", async () => {
    const { get } = await open();
    const lesson = await get(`/lessons/${first}`);
    const { id, kind, prompt, starter, mustUse, avoid } = exerciseOf(`${first}-w`, "");
    expect(lesson.exercises).toEqual([{ id, kind, prompt, starter, mustUse, avoid, example }]);
  });

  describe("running it", () => {
    it("shows what it does with the first data and stores nothing", async () => {
      const { db, run } = await open();
      const before = rows(db);
      expect(await run(right)).toEqual({ status: 200, body: { output: ["3", "6"] } });
      expect(await run("inicio\r\nleer n\r\nescribir n\r\nfin")).toEqual({ status: 200, body: { output: ["3"] } });
      expect(await run(program("ESCRIBIR 1", "ESCRIBIR total"))).toEqual({
        status: 200,
        body: { output: ["1"], error: { line: 3, message: "El nombre total no está definido: guardá antes un valor o, si es un texto, escribilo entre comillas." } }
      });
      expect(rows(db)).toEqual(before);
    });

    it("refuses what is unknown, locked, wrong or too long", async () => {
      const { app, db, run, post } = await open();
      const before = rows(db);
      const other = stageLessons(LEARN_PATH.stages[1]!)[0]!.exercises[0]!;
      expect(other.kind).not.toBe("write_code");
      expect(await run(right, "nope")).toEqual({ status: 404, body: { error: "exercise not found" } });
      expect(await run(right, other.id)).toEqual({ status: 404, body: { error: "exercise not found" } });
      expect(await run(right, `${second}-w`)).toEqual({ status: 403, body: { error: "lesson locked" } });
      const invalid = { status: 400, body: { error: "invalid code" } };
      const long = [`${"a".repeat(8001)}`, "\n".repeat(200), "a".repeat(3_000_000)];
      for (const code of [undefined, null, 7, ["INICIO"], ...long]) expect(await run(code)).toEqual(invalid);
      const url = `/exercises/${first}-w/run`;
      const broken = await app.inject({ method: "POST", url, payload: "{", headers: { "content-type": "application/json" } });
      expect({ status: broken.statusCode, body: broken.json() }).toEqual(invalid);
      expect((await post(url, [])).status).toBe(400);
      expect(rows(db)).toEqual(before);
    });
  });

  describe("grading it", () => {
    it("accepts any program that does it, and shows one way", async () => {
      const { attempt } = await open();
      const good = { exerciseId: `${first}-w`, correct: true, explanation: EXPLANATION, solution };
      expect(await attempt(right)).toMatchObject({ ...good, xpEarned: 10 });
      for (const code of [
        program("LEER n", "PARA k <- 2 HASTA 1 PASO 0 - 1 HACER", "ESCRIBIR n * (3 - k)", "FIN PARA"),
        "FUNCION doble(x)\nRETORNAR x + x\nFIN FUNCION\n" + program("LEER n", "PARA i <- 1 HASTA 1 HACER", 'ESCRIBIR "", n, "  "', "FIN PARA", "ESCRIBIR doble(n)")
      ]) {
        const result = await attempt(code);
        expect(result).toMatchObject(good);
        expect(result).not.toHaveProperty("failure");
      }
    });

    it("tells why a program is wrong", async () => {
      const { attempt } = await open();
      const bad = { correct: false, explanation: EXPLANATION, solution, xpEarned: 0 };
      expect(await attempt(program("ESCRIBIR 3", "ESCRIBIR 6"))).toMatchObject({
        ...bad,
        failure: { inputs: ["4100"], expected: ["4100", "8200"], got: ["3", "6"] }
      });
      expect(await attempt(program("LEER n", "ESCRIBIR n"))).toMatchObject({
        ...bad,
        failure: { inputs: ["3"], expected: ["3", "6"], got: ["3"] }
      });
      expect(await attempt(program("LEER n", "ESCRIBI n"))).toMatchObject({
        ...bad,
        failure: { line: 3, message: 'No conozco la instrucción "ESCRIBI". ¿Quisiste escribir ESCRIBIR?' }
      });
      expect(await attempt(program("LEER n", "ESCRIBIR n", "// PARA", 'texto <- "PARA"', "ESCRIBIR n * 2"))).toMatchObject({
        ...bad,
        failure: { missing: "PARA" }
      });
      const around = program("LEER n", "PARA i <- 1 HASTA 2 HACER", "ESCRIBIR n * i", "FIN PARA", "MIENTRAS n < 0 HACER", "FIN MIENTRAS");
      expect(await attempt(around)).toMatchObject({ ...bad, failure: { forbidden: "MIENTRAS" } });
    });

    it("refuses an answer of another shape", async () => {
      const { db, attempt } = await open();
      const before = rows(db).exercise_attempts;
      for (const code of [undefined, 3, "a".repeat(8001)]) expect(await attempt(code)).toEqual({ error: "invalid answer" });
      expect(rows(db).exercise_attempts).toEqual(before);
    });
  });

  it("comes back in the review, which also tells why", async () => {
    const { attempt, get, post } = await open();
    await attempt(program());
    const review = await get("/review");
    expect(review.items).toHaveLength(1);
    expect(JSON.stringify(review)).not.toMatch(SECRETS);
    const { concept, exercise } = review.items[0];
    const answer = (code: string) => post("/review/attempts", { concept, exerciseId: exercise.id, answer: { code } });
    expect((await answer(program("LEER n", "ESCRIBIR n"))).body).toEqual({
      ok: true,
      correct: false,
      solution,
      failure: { inputs: ["3"], expected: ["3", "6"], got: ["3"] }
    });
    expect((await answer(right)).body).toEqual({ ok: true, correct: true, solution });
  });

  it("is asked in an exam without telling anything about the answer", async () => {
    const { get, post } = await open();
    const exam = (await post("/stages/stage-tgs/exam")).body;
    const { kind, prompt, starter, mustUse, avoid } = exerciseOf("", "");
    expect(exam.question).toEqual({ id: exam.question.id, kind, prompt, starter, mustUse, avoid, example });
    const answer = (id: string, code: string) => post(`/exams/${exam.examId}/answers`, { exerciseId: id, answer: { kind, code } });
    const wrong = (await answer(exam.question.id, program("LEER n", "ESCRIBIR n"))).body;
    expect(wrong).toMatchObject({ correct: false, answered: 1, mistakes: 1 });
    const good = (await answer(wrong.question.id, right)).body;
    expect(good).toMatchObject({ correct: true, answered: 2, mistakes: 1 });
    for (const seen of [exam, wrong, good]) expect(JSON.stringify(seen)).not.toMatch(/4100|8200|tests|solution|failure|explanation|forbidden/);
    expect(JSON.stringify(await get(`/exams/${exam.examId}`))).not.toMatch(/4100|8200|tests|solution|failure|secreto/);
  });

  it("never shows the answer before grading", async () => {
    const { get, run } = await open();
    const seen = [await get("/path"), await get("/stages/stage-tgs"), await get("/material"), await run(program("LEER n", "ESCRIBIR n"))];
    for (const lesson of lessons) seen.push((await get(`/lessons/${lesson.id}`)).exercises);
    for (const body of seen) expect(JSON.stringify(body)).not.toMatch(SECRETS);
  });

  it("lets the developer mode play over it", async () => {
    const { get, post } = await open();
    expect((await post("/developer/go", { lessonId: lessons[7]!.id })).body.testing).toBe(true);
    const path = await get("/path");
    expect(path.stages[0].completedLessons).toBe(7);
  });
});
