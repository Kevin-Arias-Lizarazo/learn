import { afterEach, describe, expect, it } from "vitest";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LEARN_PATH } from "@learn/content";
import { stageLessons } from "@learn/shared";
import { buildApp } from "../src/server.js";

const cleanups: (() => Promise<void> | void)[] = [];
afterEach(async () => {
  for (const clean of cleanups.splice(0).reverse()) await clean();
});

const window = (uses: string, ...inside: string[]) => [
  "IMPORTAR pantalla",
  "quedan <- 2",
  'ventana <- NUEVO pantalla.Ventana("Alfajores")',
  'aviso <- NUEVO pantalla.Texto("Quedan 2")',
  'comer <- NUEVO pantalla.Boton("Comer uno")',
  "ventana.agregar(aviso)",
  "ventana.agregar(comer)",
  `FUNCION morder(evento)${uses}`,
  ...inside,
  "FIN FUNCION",
  'comer.cuando("tocar", morder)',
  "ventana.abrir()"
];
const solution = window(" USA quedan, aviso", "  quedan <- quedan - 1", '  aviso.texto <- "Quedan " + quedan');
const starter = window("", "");
const touch = { send: { type: "touch", piece: "comer", x: 5, y: 5 } };
const see = (text: string) => ({ see: { aviso: { text } } });
const example = { clock: "2026-01-05 21:00:00", steps: [touch, see("Quedan 1")] };
const hidden = { chance: [0.123], steps: [touch, touch, see("Quedan 0"), touch, see("Quedan -1")] };
const tryIt = { code: ["INICIO", "  ESCRIBIR total", "FIN"], hint: "¿Qué va a pasar?", fails: "name-unknown" };
const exerciseOf = (id: string, concept: string) => ({
  kind: "write_code",
  id,
  prompt: "Cada toque en comer resta uno.",
  starter,
  mustUse: ["USA"],
  scenes: [example, hidden],
  solution,
  explanation: "Una función usa lo de afuera si lo dice.",
  concept,
  requires: []
});
/** What must never be seen before grading. */
const SECRETS = /USA quedan|Quedan 0|Quedan -1|0\.123|"scenes":\[|"solution"|requires/;

const lessons = stageLessons(LEARN_PATH.stages[0]!);
const first = lessons[0]!.id;

async function open() {
  const path = { ...structuredClone(LEARN_PATH), version: "99.0.0" };
  for (const lesson of stageLessons(path.stages[0]!)) {
    lesson.exercises = [exerciseOf(`${lesson.id}-w`, lesson.exercises[0]!.concept)] as never;
  }
  Object.assign(stageLessons(path.stages[0]!)[0]!.cards![0]!, { tryIt });
  const dir = mkdtempSync(join(tmpdir(), "learn-window-"));
  mkdirSync(join(dir, "material"));
  writeFileSync(join(dir, "material", "current.json"), JSON.stringify({ format: 1, version: "99.0.0", path, scenes: {} }));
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
  const attempt = async (lines: string[]) =>
    (await post(`/lessons/${first}/attempts`, { exerciseId: `${first}-w`, answer: { code: lines.join("\n") } })).body;
  return { get, post, attempt };
}

const noUses = window("", "  quedan <- quedan - 1");
const once = window(" USA aviso", '  aviso.texto <- "Quedan 1"');
const event = touch.send;

describe("a program with a window", () => {
  it("arrives with its first scene as an example and nothing about the answer", async () => {
    const { get } = await open();
    const lesson = await get(`/lessons/${first}`);
    const { id, kind, prompt, mustUse } = exerciseOf(`${first}-w`, "");
    expect(lesson.exercises).toEqual([{ id, kind, prompt, starter, mustUse, example }]);
    expect(lesson.cards[0].tryIt).toEqual(tryIt);
    const seen = [await get("/path"), await get("/stages/stage-tgs"), lesson.exercises];
    for (const body of seen) expect(JSON.stringify(body)).not.toMatch(SECRETS);
  });

  it("does not run in the server, whatever is sent", async () => {
    const { post } = await open();
    for (const body of [{ code: solution.join("\n") }, {}]) {
      expect(await post(`/exercises/${first}-w/run`, body)).toEqual({ status: 400, body: { error: "runs in the device" } });
    }
    expect((await post(`/exercises/${lessons[1]!.id}-w/run`, { code: "" })).status).toBe(403);
  });

  it("is graded by all its scenes and tells why it is wrong", async () => {
    const { attempt } = await open();
    expect(await attempt(noUses)).toMatchObject({
      correct: false,
      solution,
      failure: { line: 9, message: expect.stringMatching(/quedan está afuera de esta función/), event }
    });
    expect((await attempt(once)).failure).toEqual({
      scene: 2,
      step: 3,
      steps: hidden.steps.slice(0, 3),
      expected: { aviso: { text: "Quedan 0" } },
      got: { aviso: { text: "Quedan 1" } }
    });
    const right = await attempt(solution);
    expect(right).toMatchObject({ correct: true, solution });
    expect(right).not.toHaveProperty("failure");
  });

  it("comes back in the review, which also tells why", async () => {
    const { attempt, get, post } = await open();
    await attempt(once);
    const review = await get("/review");
    expect(review.items[0].exercise).toMatchObject({ kind: "write_code", example });
    expect(JSON.stringify(review)).not.toMatch(SECRETS);
    const { concept, exercise } = review.items[0];
    const answer = async (lines: string[]) =>
      (await post("/review/attempts", { concept, exerciseId: exercise.id, answer: { code: lines.join("\n") } })).body;
    expect(await answer(noUses)).toMatchObject({ correct: false, solution, failure: { line: 9, event } });
    expect(await answer(solution)).toEqual({ ok: true, correct: true, solution });
  });

  it("is asked in an exam without telling anything about the answer", async () => {
    const { get, post } = await open();
    const exam = (await post("/stages/stage-tgs/exam")).body;
    const { kind, prompt, mustUse } = exerciseOf("", "");
    expect(exam.question).toEqual({ id: exam.question.id, kind, prompt, starter, mustUse, example });
    const answer = async (id: string, lines: string[]) =>
      (await post(`/exams/${exam.examId}/answers`, { exerciseId: id, answer: { code: lines.join("\n") } })).body;
    const wrong = await answer(exam.question.id, once);
    expect(wrong).toMatchObject({ correct: false, mistakes: 1 });
    const good = await answer(wrong.question.id, solution);
    expect(good).toMatchObject({ correct: true, mistakes: 1 });
    for (const seen of [exam, wrong, good]) expect(JSON.stringify(seen)).not.toMatch(/failure|"got"/);
    for (const seen of [exam, wrong, good]) expect(JSON.stringify(seen)).not.toMatch(SECRETS);
    expect(JSON.stringify(await get(`/exams/${exam.examId}`))).not.toMatch(SECRETS);
  });

  it("lets the developer mode play over it", async () => {
    const { get, post } = await open();
    expect((await post("/developer/go", { lessonId: lessons[7]!.id })).body.testing).toBe(true);
    expect((await get("/path")).stages[0].completedLessons).toBe(7);
  });
});
