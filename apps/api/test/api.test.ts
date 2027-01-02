import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import Database from "better-sqlite3";
import type { FastifyInstance } from "fastify";
import { buildApp } from "../src/server.js";
import { CONTENT_VERSION, LEARN_PATH, PLANNED_STAGES } from "@learn/content";
import {
  EXAM_PASS_XP,
  examMaxMistakes,
  pathLessons,
  stageLessons,
  type Exercise,
  type Lesson
} from "@learn/shared";
import { EXAM_MAX_WINDOWS, EXAM_WINDOW_LINES, sampleExamQuestions, toExamQuestion } from "../src/exam.js";

let app: FastifyInstance;
let db: import("../src/db.js").Db;
let dir: string;
let dbPath: string;

beforeEach(async () => {
  dir = mkdtempSync(join(tmpdir(), "learn-api-"));
  dbPath = join(dir, "test.db");
  const built = await buildApp({ dbPath });
  app = built.app;
  db = built.db;
  await app.ready();
});

afterEach(async () => {
  await app.close();
  db.close();
  rmSync(dir, { recursive: true, force: true });
});

function findLesson(lessonId: string): Lesson {
  const lesson = pathLessons(LEARN_PATH).find((l) => l.id === lessonId);
  if (!lesson) throw new Error(`lesson not found: ${lessonId}`);
  return lesson;
}

function correctAnswerFor(exercise: Exercise): Record<string, unknown> {
  if (exercise.kind === "mc") return { selectedIndex: exercise.correctIndex };
  if (exercise.kind === "fill_blank") {
    return { selectedIndices: exercise.blanks.map((b) => b.correctIndex) };
  }
  if (exercise.kind === "order_steps") return { steps: exercise.steps };
  if (exercise.kind === "write_code") return { code: exercise.solution.join("\n") };
  return { output: exercise.acceptedOutputs[0] };
}

function wrongAnswerFor(exercise: Exercise): Record<string, unknown> {
  if (exercise.kind === "mc") {
    return { selectedIndex: (exercise.correctIndex + 1) % exercise.options.length };
  }
  if (exercise.kind === "fill_blank") {
    return {
      selectedIndices: exercise.blanks.map(
        (b) => (b.correctIndex + 1) % b.options.length
      )
    };
  }
  if (exercise.kind === "order_steps") {
    return { steps: [...exercise.steps].reverse() };
  }
  if (exercise.kind === "write_code") return { code: "INICIO\nFIN" };
  return { output: "__wrong_output__" };
}

async function submitAnswer(lessonId: string, exercise: Exercise, answer: Record<string, unknown>) {
  return app.inject({
    method: "POST",
    url: `/lessons/${lessonId}/attempts`,
    payload: { exerciseId: exercise.id, answer }
  });
}

async function passLesson(lessonId: string) {
  const lesson = findLesson(lessonId);
  for (const exercise of lesson.exercises) {
    const res = await submitAnswer(lessonId, exercise, correctAnswerFor(exercise));
    expect(res.statusCode, `${lessonId}/${exercise.id}`).toBe(200);
    expect(res.json().correct, `${lessonId}/${exercise.id}`).toBe(true);
  }
  return app.inject({
    method: "POST",
    url: `/lessons/${lessonId}/complete`,
    payload: {
      correctCount: lesson.exercises.length,
      totalExercises: lesson.exercises.length
    }
  });
}

async function passStage(stageId: string) {
  const stage = LEARN_PATH.stages.find((s) => s.id === stageId)!;
  for (const lesson of stageLessons(stage)) {
    const res = await passLesson(lesson.id);
    expect(res.statusCode, lesson.id).toBe(200);
  }
}

function examQuestionToContent(exerciseId: string): Exercise {
  const exercise = pathLessons(LEARN_PATH)
    .flatMap((l) => l.exercises)
    .find((e) => e.id === exerciseId);
  if (!exercise) throw new Error(`exercise not found: ${exerciseId}`);
  return exercise;
}

const ALL_EXERCISE_IDS = new Set(
  pathLessons(LEARN_PATH).flatMap((lesson) => lesson.exercises.map((exercise) => exercise.id))
);

function walkJson(
  value: unknown,
  path: string[],
  visit: (key: string, nested: unknown, path: string[]) => void
): void {
  if (Array.isArray(value)) {
    value.forEach((item, index) => walkJson(item, [...path, String(index)], visit));
  } else if (value && typeof value === "object") {
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      visit(key, nested, [...path, key]);
      walkJson(nested, [...path, key], visit);
    }
  }
}

const EXAM_HINT_KEYS = [
  "correctIndex",
  "correctOrder",
  "acceptedOutputs",
  "explanation",
  "concept",
  "requires",
  "teaches",
  "isCorrect",
  "correctness"
];

/** No answer metadata or data about any question other than `currentQuestionId`. */
function assertNoExamLeak(
  body: unknown,
  options: { allowAnswerCorrect?: boolean; currentQuestionId?: string | null } = {}
) {
  const currentQuestionId = options.currentQuestionId ?? null;
  walkJson(body, [], (key, value, path) => {
    if (EXAM_HINT_KEYS.includes(key)) {
      throw new Error(`unexpected exam key ${key} at ${path.join(".")}`);
    }
    if (key === "correct") {
      const isAnswerFlag = path.length === 1 && path[0] === "correct";
      if (!(isAnswerFlag && options.allowAnswerCorrect && typeof value === "boolean")) {
        throw new Error(`unexpected correctness flag at ${path.join(".")}`);
      }
    }
    if (typeof value === "string" && ALL_EXERCISE_IDS.has(value) && value !== currentQuestionId) {
      throw new Error(`leaked exercise id ${value} at ${path.join(".")}`);
    }
  });
}

function assertNoHintKeys(body: unknown) {
  walkJson(body, [], (key, _value, path) => {
    if (EXAM_HINT_KEYS.includes(key)) {
      throw new Error(`unexpected exam key ${key} at ${path.join(".")}`);
    }
    if (typeof _value === "string" && ALL_EXERCISE_IDS.has(_value)) {
      throw new Error(`leaked exercise id ${_value} at ${path.join(".")}`);
    }
  });
}

describe("health and path", () => {
  it("GET /health responds ok", async () => {
    const res = await app.inject({ method: "GET", url: "/health" });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ ok: true });
  });

  it("GET /path returns topics, totals, exam info and keeps the flat lessons array", async () => {
    const res = await app.inject({ method: "GET", url: "/path" });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.contentVersion).toBe(CONTENT_VERSION);
    expect(body.xp).toBe(0);
    expect(body.stages).toHaveLength(LEARN_PATH.stages.length);
    expect(body.stages.map((s: { stageId: string }) => s.stageId)).toEqual(
      LEARN_PATH.stages.map((s) => s.id)
    );

    const tgsContent = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    const stage1 = body.stages[0];
    expect(stage1.dependsOn).toEqual([]);
    expect(stage1.unlocked).toBe(true);
    expect(stage1.totalLessons).toBe(stageLessons(tgsContent).length);
    expect(stage1.completedLessons).toBe(0);
    expect(stage1.lessons).toHaveLength(stage1.totalLessons);
    expect(stage1.topics).toHaveLength(tgsContent.topics.length);
    const firstTopic = stage1.topics[0];
    expect(firstTopic.topicId).toBe(tgsContent.topics[0]!.id);
    expect(firstTopic.title).toBe(tgsContent.topics[0]!.title);
    expect(typeof firstTopic.description).toBe("string");
    expect(firstTopic.unlocked).toBe(true);
    expect(firstTopic.completed).toBe(false);
    expect(firstTopic.completedLessons).toBe(0);
    expect(firstTopic.totalLessons).toBe(tgsContent.topics[0]!.lessons.length);
    expect(firstTopic.lessons[0].unlocked).toBe(true);
    expect(stage1.topics[1].unlocked).toBe(false);
    expect(stage1.lessons[0].unlocked).toBe(true);
    expect(stage1.lessons[0].title).toBe("¿Qué es un sistema?");
    expect(stage1.lessons[0].skipped).toBe(false);
    const tgsExamQuestions = Math.min(40, stageLessons(tgsContent).flatMap((l) => l.exercises).length);
    expect(stage1.exam).toEqual({
      available: true,
      passed: false,
      questionCount: tgsExamQuestions,
      maxMistakes: examMaxMistakes(tgsExamQuestions),
      bestPercent: 0,
      openAttempt: false
    });

    // Stage 2 depends on TGS and is locked at the start.
    const stage2 = body.stages[1];
    expect(stage2.dependsOn).toEqual(["stage-tgs"]);
    expect(stage2.unlocked).toBe(false);
    expect(stage2.exam.available).toBe(false);
    expect(stage2.lessons[0].unlocked).toBe(false);
    expect(stage2.topics[0].unlocked).toBe(false);

    expect(body.planned).toHaveLength(PLANNED_STAGES.length);
    expect(body.planned.map((s: { id: string }) => s.id)).toEqual(
      PLANNED_STAGES.map((s) => s.id)
    );
    for (const stage of body.planned) {
      expect(typeof stage.id).toBe("string");
      expect(typeof stage.title).toBe("string");
      expect(typeof stage.description).toBe("string");
      expect(Array.isArray(stage.dependsOn)).toBe(true);
      expect(stage.dependsOn.length).toBeGreaterThan(0);
    }
  });
});

describe("lessons", () => {
  it("GET /lessons/:id strips answers and internal metadata from every exercise kind", async () => {
    const res = await app.inject({ method: "GET", url: "/lessons/tgs-l1" });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    for (const exercise of body.exercises) {
      expect(exercise).not.toHaveProperty("correctIndex");
      expect(exercise).not.toHaveProperty("correctOrder");
      expect(exercise).not.toHaveProperty("acceptedOutputs");
      expect(exercise).not.toHaveProperty("requires");
      if (exercise.kind === "fill_blank") {
        for (const blank of exercise.blanks) {
          expect(blank).not.toHaveProperty("correctIndex");
        }
      }
      if (exercise.kind === "order_steps") {
        expect(exercise.steps.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("GET /lessons/:id passes cards and soundscape through and strips teaches", async () => {
    const res = await app.inject({ method: "GET", url: "/lessons/tgs-l1" });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(Array.isArray(body.cards)).toBe(true);
    expect(body.cards.length).toBeGreaterThanOrEqual(3);
    for (const card of body.cards) {
      expect(typeof card.title).toBe("string");
      expect(typeof card.text).toBe("string");
      expect(card.text.trim().split(/\s+/).length).toBeLessThanOrEqual(40);
      expect(card).not.toHaveProperty("teaches");
    }
  });

  it("GET /lessons/:id passes soundscape through and 404s for unknown lessons", async () => {
    const res = await app.inject({ method: "GET", url: "/lessons/s1-l1" });
    expect(res.statusCode).toBe(200);
    expect(res.json().soundscape).toBe("orbit");
    const l4 = await app.inject({ method: "GET", url: "/lessons/s1-l4" });
    expect(l4.statusCode).toBe(200);
    expect(l4.json().soundscape).toBe("engine");
    const nope = await app.inject({ method: "GET", url: "/lessons/nope" });
    expect(nope.statusCode).toBe(404);
  });

  it("never serves order_steps already in the correct order for normal lessons", async () => {
    for (let i = 0; i < 30; i++) {
      const res = await app.inject({ method: "GET", url: "/lessons/s1-l3" });
      expect(res.statusCode).toBe(200);
      for (const exercise of res.json().exercises) {
        if (exercise.kind !== "order_steps") continue;
        const content = examQuestionToContent(exercise.id);
        if (content.kind !== "order_steps") throw new Error("kind mismatch");
        expect(exercise.steps).not.toEqual(content.steps);
        expect([...exercise.steps].sort()).toEqual([...content.steps].sort());
      }
    }
  });

  it("grades correct and wrong answers with explanation and enqueues failed concepts", async () => {
    const lesson = findLesson("tgs-l1");
    const [rightExercise, wrongExercise] = lesson.exercises;
    const right = await submitAnswer("tgs-l1", rightExercise!, correctAnswerFor(rightExercise!));
    expect(right.statusCode).toBe(200);
    expect(right.json().correct).toBe(true);
    expect(right.json().explanation).toBeTruthy();
    expect(right.json().xpEarned).toBe(10);

    const wrong = await submitAnswer("tgs-l1", wrongExercise!, wrongAnswerFor(wrongExercise!));
    expect(wrong.statusCode).toBe(200);
    expect(wrong.json().correct).toBe(false);
    expect(wrong.json().xpEarned).toBe(0);

    const review = await app.inject({ method: "GET", url: "/review" });
    const concepts = review.json().items.map((i: { concept: string }) => i.concept);
    expect(concepts).toContain(wrongExercise!.concept);
  });

  it("retry on the same exercise gives reduced XP", async () => {
    const exercise = findLesson("tgs-l1").exercises[0]!;
    const first = await submitAnswer("tgs-l1", exercise, wrongAnswerFor(exercise));
    expect(first.json().xpEarned).toBe(0);
    const second = await submitAnswer("tgs-l1", exercise, correctAnswerFor(exercise));
    expect(second.json().xpEarned).toBe(3);
  });

  it("rejects invalid answer shapes with 400", async () => {
    const bad = await app.inject({
      method: "POST",
      url: "/lessons/tgs-l1/attempts",
      payload: { exerciseId: "tgs-l1-e1", answer: { wrong: "shape" } }
    });
    expect(bad.statusCode).toBe(400);
  });

  it("enforces unlocks on lessons: attempts and completion for a locked phase return 403 and change nothing", async () => {
    const snapshot = () => ({
      xp: db.prepare("SELECT value FROM state WHERE key = 'xp'").get() ?? null,
      attempts: db.prepare("SELECT COUNT(*) AS n FROM exercise_attempts").get(),
      progress: db.prepare("SELECT COUNT(*) AS n FROM lesson_progress").get(),
      review: db.prepare("SELECT COUNT(*) AS n FROM review_queue").get(),
      state: db.prepare("SELECT COUNT(*) AS n FROM state").get()
    });
    const before = snapshot();
    const firstTopic = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!.topics[0]!;
    const lockedLessonId = firstTopic.lessons[1]!.id;
    const lockedLesson = findLesson(lockedLessonId);
    const attempt = await submitAnswer(
      lockedLessonId,
      lockedLesson.exercises[0]!,
      correctAnswerFor(lockedLesson.exercises[0]!)
    );
    expect(attempt.statusCode).toBe(403);
    const complete = await app.inject({
      method: "POST",
      url: `/lessons/${lockedLessonId}/complete`,
      payload: { correctCount: 4, totalExercises: 4 }
    });
    expect(complete.statusCode).toBe(403);
    const lockedStageLesson = findLesson("s1-l1");
    const stageAttempt = await submitAnswer(
      "s1-l1",
      lockedStageLesson.exercises[0]!,
      correctAnswerFor(lockedStageLesson.exercises[0]!)
    );
    expect(stageAttempt.statusCode).toBe(403);
    expect(snapshot()).toEqual(before);
    const path = await app.inject({ method: "GET", url: "/path" });
    expect(path.json().xp).toBe(0);
    expect(path.json().streakDays).toBe(0);
  });

  it("completing a lesson reports the XP really earned in the run and 0 on a replay that earned nothing", async () => {
    const tgsContent = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    const firstTopic = tgsContent.topics[0]!;
    const firstPhase = firstTopic.lessons[0]!;
    const secondPhase = firstTopic.lessons[1]!;
    const nextTopicFirstPhase = tgsContent.topics[1]!.lessons[0]!;
    const lesson = findLesson(firstPhase.id);
    const [e1, e2, e3, e4] = lesson.exercises;
    expect((await submitAnswer(firstPhase.id, e1!, wrongAnswerFor(e1!))).json().xpEarned).toBe(0);
    expect((await submitAnswer(firstPhase.id, e1!, correctAnswerFor(e1!))).json().xpEarned).toBe(3);
    expect((await submitAnswer(firstPhase.id, e2!, correctAnswerFor(e2!))).json().xpEarned).toBe(10);
    expect((await submitAnswer(firstPhase.id, e3!, correctAnswerFor(e3!))).json().xpEarned).toBe(10);
    expect((await submitAnswer(firstPhase.id, e4!, correctAnswerFor(e4!))).json().xpEarned).toBe(10);

    const res = await app.inject({
      method: "POST",
      url: `/lessons/${firstPhase.id}/complete`,
      payload: { correctCount: 4, totalExercises: 4 }
    });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.lessonCompleted).toBe(true);
    expect(body.unlockedLessonId).toBe(secondPhase.id);
    expect(body.xpEarned).toBe(33);
    expect(body.xp).toBe(33);

    const replay = await app.inject({
      method: "POST",
      url: `/lessons/${firstPhase.id}/complete`,
      payload: { correctCount: 4, totalExercises: 4 }
    });
    expect(replay.statusCode).toBe(200);
    expect(replay.json().xpEarned).toBe(0);
    expect(replay.json().xp).toBe(33);

    const path = await app.inject({ method: "GET", url: "/path" });
    const stage = path.json().stages[0];
    const l1 = stage.lessons.find((l: { lessonId: string }) => l.lessonId === firstPhase.id);
    const nextPhase = stage.lessons.find(
      (l: { lessonId: string }) => l.lessonId === secondPhase.id
    );
    expect(l1.completed).toBe(true);
    expect(l1.skipped).toBe(false);
    expect(nextPhase.unlocked).toBe(true);
    // The topic is complete only when all its phases are, and only then the next topic opens.
    expect(stage.topics[0].completed).toBe(false);
    expect(stage.topics[1].unlocked).toBe(false);

    for (const phase of firstTopic.lessons.slice(1)) {
      const phaseRes = await passLesson(phase.id);
      expect(phaseRes.statusCode, phase.id).toBe(200);
    }
    const afterTopic = await app.inject({ method: "GET", url: "/path" });
    const stageAfter = afterTopic.json().stages[0];
    expect(stageAfter.topics[0].completed).toBe(true);
    expect(stageAfter.topics[1].unlocked).toBe(true);
    const nextTopicPhase = stageAfter.lessons.find(
      (l: { lessonId: string }) => l.lessonId === nextTopicFirstPhase.id
    );
    expect(nextTopicPhase.unlocked).toBe(true);
  });

  it("unlocks pseudocode once all TGS phases are complete", async () => {
    await passStage("stage-tgs");
    const res = await app.inject({ method: "GET", url: "/path" });
    const tgs = res.json().stages.find((s: { stageId: string }) => s.stageId === "stage-tgs");
    expect(tgs.completedLessons).toBe(tgs.totalLessons);
    expect(tgs.exam.available).toBe(false);
    const stage = res.json().stages.find((s: { stageId: string }) => s.stageId === "stage-pseudocode");
    expect(stage.unlocked).toBe(true);
    expect(stage.lessons[0].unlocked).toBe(true);
  });

  it("review attempt grades server-side and advances the SRS level", async () => {
    const failedExercise = findLesson("tgs-l1").exercises[0]!;
    const failed = await submitAnswer("tgs-l1", failedExercise, wrongAnswerFor(failedExercise));
    expect(failed.statusCode).toBe(200);
    const concept = failedExercise.concept;
    const review1 = await app.inject({ method: "GET", url: "/review" });
    const item = review1.json().items.find((i: { concept: string }) => i.concept === concept);
    expect(item).toBeTruthy();
    expect(item.exercise).not.toHaveProperty("correctIndex");
    const reviewContent = examQuestionToContent(item.exercise.id);

    const wrong = await app.inject({
      method: "POST",
      url: "/review/attempts",
      payload: {
        concept,
        exerciseId: item.exercise.id,
        answer: wrongAnswerFor(reviewContent)
      }
    });
    expect(wrong.statusCode).toBe(200);
    expect(wrong.json().correct).toBe(false);

    const right = await app.inject({
      method: "POST",
      url: "/review/attempts",
      payload: {
        concept,
        exerciseId: item.exercise.id,
        answer: correctAnswerFor(reviewContent)
      }
    });
    expect(right.json().correct).toBe(true);
  });
});

describe("exam", () => {
  async function answerExam(examId: string, exerciseId: string, answer: Record<string, unknown>) {
    return app.inject({
      method: "POST",
      url: "/exams/" + examId + "/answers",
      payload: { exerciseId, answer }
    });
  }

  async function getExam(examId: string) {
    return app.inject({ method: "GET", url: "/exams/" + examId });
  }

  async function createTgsExam() {
    const res = await app.inject({ method: "POST", url: "/stages/stage-tgs/exam" });
    expect(res.statusCode).toBe(200);
    return res.json();
  }

  /** Question ids of an attempt, in the fixed order the server stored them. */
  function examQuestionIds(examId: string): string[] {
    const row = db
      .prepare("SELECT questions FROM exam_attempts WHERE exam_id = ?")
      .get(examId) as { questions: string } | undefined;
    if (!row) throw new Error("exam not found: " + examId);
    return (JSON.parse(row.questions) as Array<{ id: string }>).map((question) => question.id);
  }

  it("rejects exams for unknown or locked sections without changing data", async () => {
    const before = db.prepare("SELECT COUNT(*) AS n FROM exam_attempts").get();
    const unknown = await app.inject({ method: "POST", url: "/stages/nope/exam" });
    expect(unknown.statusCode).toBe(404);
    const locked = await app.inject({ method: "POST", url: "/stages/stage-pseudocode/exam" });
    expect(locked.statusCode).toBe(403);
    expect(db.prepare("SELECT COUNT(*) AS n FROM exam_attempts").get()).toEqual(before);
  });

  it("creates an attempt with the whole pool when smaller than 40, one question at a time and no hints", async () => {
    const created = await createTgsExam();
    const tgs = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    const pool = stageLessons(tgs).flatMap((l) => l.exercises);
    const expectedTotal = Math.min(40, pool.length);
    expect(Object.keys(created).sort()).toEqual(
      [
        "answered",
        "examId",
        "maxMistakes",
        "mistakes",
        "question",
        "stageId",
        "status",
        "total"
      ].sort()
    );
    expect(typeof created.examId).toBe("string");
    expect(created.stageId).toBe("stage-tgs");
    expect(created.status).toBe("open");
    expect(created.answered).toBe(0);
    expect(created.total).toBe(expectedTotal);
    expect(created.mistakes).toBe(0);
    expect(created.maxMistakes).toBe(examMaxMistakes(expectedTotal));
    expect(created).not.toHaveProperty("questions");
    expect(created.question).toBeTruthy();
    expect(pool.some((e) => e.id === created.question.id)).toBe(true);
    assertNoExamLeak(created, { currentQuestionId: created.question.id });

    const state = await getExam(created.examId);
    expect(state.statusCode).toBe(200);
    const stateBody = state.json();
    expect(Object.keys(stateBody).sort()).toEqual(
      [
        "answered",
        "examId",
        "maxMistakes",
        "mistakes",
        "question",
        "result",
        "stageId",
        "status",
        "total"
      ].sort()
    );
    expect(stateBody).toEqual({ ...created, result: null });
    assertNoExamLeak(stateBody, { currentQuestionId: stateBody.question.id });

    const path = (await app.inject({ method: "GET", url: "/path" })).json();
    expect(path.stages[0].exam.questionCount).toBe(expectedTotal);
    expect(path.stages[0].exam.maxMistakes).toBe(examMaxMistakes(expectedTotal));
    expect(path.stages[0].exam.openAttempt).toBe(true);
  });

  it("answers only the current question once, keeps resubmits idempotent and rejects previous/future/foreign questions", async () => {
    const created = await createTgsExam();
    const examId = created.examId as string;
    const current = created.question as { id: string };
    const content = examQuestionToContent(current.id);
    const questionIds = examQuestionIds(examId);
    expect(questionIds[0]).toBe(current.id);
    const futureId = questionIds[1]!;

    const snapshot = async () => (await getExam(examId)).json();
    const initial = await snapshot();

    const foreign = await answerExam(examId, "s1-l1-e1", { selectedIndex: 0 });
    expect(foreign.statusCode).toBe(404);
    expect(await snapshot()).toEqual(initial);

    const future = await answerExam(
      examId,
      futureId,
      correctAnswerFor(examQuestionToContent(futureId))
    );
    expect(future.statusCode).toBe(409);
    expect(await snapshot()).toEqual(initial);

    const invalid = await answerExam(examId, current.id, { wrong: "shape" });
    expect(invalid.statusCode).toBe(400);
    expect(await snapshot()).toEqual(initial);

    const wrongAnswer = wrongAnswerFor(content);
    const first = await answerExam(examId, current.id, wrongAnswer);
    expect(first.statusCode).toBe(200);
    const firstBody = first.json();
    expect(Object.keys(firstBody).sort()).toEqual(
      [
        "answered",
        "correct",
        "maxMistakes",
        "mistakes",
        "question",
        "result",
        "status",
        "total"
      ].sort()
    );
    expect(firstBody.correct).toBe(false);
    expect(firstBody.status).toBe("open");
    expect(firstBody.answered).toBe(1);
    expect(firstBody.mistakes).toBe(1);
    expect(firstBody.result).toBeNull();
    expect(firstBody.question).toBeTruthy();
    expect(firstBody.question.id).not.toBe(current.id);
    assertNoExamLeak(firstBody, {
      allowAnswerCorrect: true,
      currentQuestionId: firstBody.question.id
    });

    const afterFirst = await snapshot();
    expect(afterFirst.answered).toBe(1);
    expect(afterFirst.mistakes).toBe(1);
    expect(afterFirst.question).toEqual(firstBody.question);

    // Resubmitting the exact same answer (double tap / retry) is idempotent.
    const duplicate = await answerExam(examId, current.id, wrongAnswer);
    expect(duplicate.statusCode).toBe(200);
    expect(duplicate.json()).toEqual(firstBody);
    const afterDuplicate = await snapshot();
    expect(afterDuplicate).toEqual(afterFirst);
    expect(afterDuplicate.answered).toBe(1);
    expect(afterDuplicate.mistakes).toBe(1);

    // Same previous question with a different answer cannot change it.
    const changed = await answerExam(examId, current.id, correctAnswerFor(content));
    expect(changed.statusCode).toBe(409);
    expect(await snapshot()).toEqual(afterFirst);

    // Answer the next question, then the previous one is rejected.
    const nextId = firstBody.question.id as string;
    const nextContent = examQuestionToContent(nextId);
    const second = await answerExam(examId, nextId, correctAnswerFor(nextContent));
    expect(second.statusCode).toBe(200);
    const secondBody = second.json();
    expect(secondBody.correct).toBe(true);
    expect(secondBody.answered).toBe(2);
    expect(secondBody.mistakes).toBe(1);
    expect(secondBody.status).toBe("open");
    expect(secondBody.result).toBeNull();
    assertNoExamLeak(secondBody, {
      allowAnswerCorrect: true,
      currentQuestionId: secondBody.question?.id ?? null
    });

    const afterSecond = await snapshot();
    const previousAgain = await answerExam(examId, current.id, correctAnswerFor(content));
    expect(previousAgain.statusCode).toBe(409);
    expect(await snapshot()).toEqual(afterSecond);

    const answeredIds = new Set([current.id, nextId]);
    const nextFutureId = examQuestionIds(examId).find(
      (id) => !answeredIds.has(id) && id !== secondBody.question?.id
    );
    if (nextFutureId) {
      const futureAgain = await answerExam(
        examId,
        nextFutureId,
        correctAnswerFor(examQuestionToContent(nextFutureId))
      );
      expect(futureAgain.statusCode).toBe(409);
      expect(await snapshot()).toEqual(afterSecond);
    }

    const unknownGet = await getExam("nope");
    expect(unknownGet.statusCode).toBe(404);
    const unknownAnswer = await answerExam("nope", current.id, wrongAnswer);
    expect(unknownAnswer.statusCode).toBe(404);
  });

  it("walks the JSON of every open-attempt response and leaks no hints, correctness flags or future questions", async () => {
    const created = await createTgsExam();
    const examId = created.examId as string;
    assertNoExamLeak(created, { currentQuestionId: created.question.id });

    let current = created.question as { id: string } | null;
    for (let i = 0; i < 3 && current; i++) {
      const content = examQuestionToContent(current.id);
      const answerRes = await answerExam(examId, current.id, correctAnswerFor(content));
      expect(answerRes.statusCode).toBe(200);
      const body = answerRes.json();
      expect(body.status).toBe("open");
      expect(body.result).toBeNull();
      assertNoExamLeak(body, {
        allowAnswerCorrect: true,
        currentQuestionId: body.question?.id ?? null
      });
      const stateRes = await getExam(examId);
      expect(stateRes.statusCode).toBe(200);
      const stateBody = stateRes.json();
      assertNoExamLeak(stateBody, {
        currentQuestionId: stateBody.question?.id ?? null
      });
      current = body.question;
    }

    const resumed = await createTgsExam();
    expect(resumed.examId).toBe(examId);
    expect(resumed.status).toBe("open");
    assertNoExamLeak(resumed, { currentQuestionId: resumed.question?.id ?? null });
  });

  it("serves order_steps shuffled (never correct order) and keeps the same order on resume", async () => {
    const created = await createTgsExam();
    const examId = created.examId as string;
    let current = created.question as { id: string; kind: string; steps?: string[] } | null;
    let found = false;
    while (current && !found) {
      const content = examQuestionToContent(current.id);
      if (content.kind === "order_steps") {
        found = true;
        expect(current.kind).toBe("order_steps");
        expect(current.steps).not.toEqual(content.steps);
        expect([...(current.steps ?? [])].sort()).toEqual([...content.steps].sort());
        const state = await getExam(examId);
        expect(state.json().question).toEqual(current);
        const resumed = await createTgsExam();
        expect(resumed.examId).toBe(examId);
        expect(resumed.question).toEqual(current);
        expect(resumed.question.steps).toEqual(current.steps);
        break;
      }
      const answerRes = await answerExam(examId, current.id, correctAnswerFor(content));
      const body = answerRes.json();
      expect(body.status).toBe("open");
      current = body.question;
    }
    expect(found).toBe(true);
  });

  it("passes after answering all questions without exceeding maxMistakes, completes the section as skipped, unlocks dependents and rewards once", async () => {
    const created = await createTgsExam();
    const examId = created.examId as string;
    const total = created.total as number;
    const maxMistakes = created.maxMistakes as number;
    expect(maxMistakes).toBe(Math.floor(total * 0.2));

    const attemptsBefore = db.prepare("SELECT COUNT(*) AS n FROM exercise_attempts").get();
    const reviewBefore = db.prepare("SELECT COUNT(*) AS n FROM review_queue").get();

    let current = created.question as { id: string } | null;
    let mistakes = 0;
    let correctCount = 0;
    let answered = 0;
    let lastId = "";
    let lastAnswer: Record<string, unknown> = {};
    let responseBody: Record<string, unknown> = {};

    while (current) {
      const content = examQuestionToContent(current.id);
      const makeWrong = mistakes < maxMistakes;
      const answer = makeWrong ? wrongAnswerFor(content) : correctAnswerFor(content);
      const res = await answerExam(examId, current.id, answer);
      expect(res.statusCode).toBe(200);
      const body = res.json();
      responseBody = body;
      expect(body.correct).toBe(!makeWrong);
      if (makeWrong) mistakes++;
      else correctCount++;
      answered++;
      expect(body.answered).toBe(answered);
      expect(body.mistakes).toBe(mistakes);
      expect(body.maxMistakes).toBe(maxMistakes);
      lastId = current.id;
      lastAnswer = answer;
      if (body.result === null) {
        assertNoExamLeak(body, {
          allowAnswerCorrect: true,
          currentQuestionId: body.question?.id ?? null
        });
      } else {
        assertNoHintKeys(body);
        expect(typeof body.correct).toBe("boolean");
        expect(body.question).toBeNull();
      }
      current = body.question;
      if (body.status !== "open") break;
    }

    expect(responseBody.status).toBe("passed");
    expect(answered).toBe(total);
    expect(mistakes).toBe(maxMistakes);
    const result = responseBody.result as Record<string, unknown>;
    expect(result).toBeTruthy();
    expect(Object.keys(result).sort()).toEqual(
      ["answered", "correctCount", "passed", "percent", "topics", "total"].sort()
    );
    expect(result.passed).toBe(true);
    expect(result.total).toBe(total);
    expect(result.answered).toBe(total);
    expect(result.correctCount).toBe(total - maxMistakes);
    expect(result.percent).toBe(Math.round(((total - maxMistakes) / total) * 100));
    expect(correctCount).toBe(total - maxMistakes);
    assertNoHintKeys(result);

    const tgs = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    const topics = result.topics as Array<Record<string, unknown>>;
    expect(topics.map((t) => t.topicId)).toEqual(tgs.topics.map((t) => t.id));
    for (const topicResult of topics) {
      expect(Object.keys(topicResult).sort()).toEqual(
        ["answered", "correct", "title", "topicId"].sort()
      );
    }
    expect(topics.reduce((n, t) => n + (t.answered as number), 0)).toBe(total);
    expect(topics.reduce((n, t) => n + (t.correct as number), 0)).toBe(total - maxMistakes);

    const pathAfter = (await app.inject({ method: "GET", url: "/path" })).json();
    expect(pathAfter.xp).toBe(EXAM_PASS_XP);
    const tgsProgress = pathAfter.stages[0];
    expect(tgsProgress.completedLessons).toBe(tgsProgress.totalLessons);
    expect(tgsProgress.exam.passed).toBe(true);
    expect(tgsProgress.exam.available).toBe(false);
    expect(tgsProgress.exam.bestPercent).toBe(result.percent);
    expect(tgsProgress.exam.openAttempt).toBe(false);
    for (const topic of tgsProgress.topics) {
      expect(topic.completed).toBe(true);
      expect(topic.completedLessons).toBe(topic.totalLessons);
      for (const lesson of topic.lessons) {
        expect(lesson.completed).toBe(true);
        expect(lesson.skipped).toBe(true);
      }
    }
    expect(pathAfter.stages[1].unlocked).toBe(true);
    expect(db.prepare("SELECT COUNT(*) AS n FROM exercise_attempts").get()).toEqual(attemptsBefore);
    expect(db.prepare("SELECT COUNT(*) AS n FROM review_queue").get()).toEqual(reviewBefore);

    // Double tap / retry of the final answer returns the same result and rewards once.
    const progressBeforeDuplicate = db.prepare("SELECT * FROM lesson_progress ORDER BY lesson_id").all();
    const duplicate = await answerExam(examId, lastId, lastAnswer);
    expect(duplicate.statusCode).toBe(200);
    expect(duplicate.json()).toEqual(responseBody);
    const pathAgain = (await app.inject({ method: "GET", url: "/path" })).json();
    expect(pathAgain.xp).toBe(EXAM_PASS_XP);
    expect(db.prepare("SELECT * FROM lesson_progress ORDER BY lesson_id").all()).toEqual(
      progressBeforeDuplicate
    );

    // Answering after the end is rejected and a complete section rejects new exams.
    const anyOtherId = examQuestionIds(examId).find((id) => id !== lastId)!;
    const afterEnd = await answerExam(
      examId,
      anyOtherId,
      correctAnswerFor(examQuestionToContent(anyOtherId))
    );
    expect(afterEnd.statusCode).toBe(409);
    const finalState = (await getExam(examId)).json();
    expect(finalState.status).toBe("passed");
    expect(finalState.result).toEqual(result);
    expect(finalState.question).toBeNull();
    const newExam = await app.inject({ method: "POST", url: "/stages/stage-tgs/exam" });
    expect(newExam.statusCode).toBe(409);
  });

  it("failing changes no lesson progress, XP, review queue or attempt counters; exam answers never touch them", async () => {
    const beforePath = (await app.inject({ method: "GET", url: "/path" })).json();
    const beforeState = db.prepare("SELECT * FROM state ORDER BY key").all();
    const beforeAttempts = db.prepare("SELECT * FROM exercise_attempts").all();
    const beforeReview = db.prepare("SELECT * FROM review_queue").all();
    const beforeProgress = db.prepare("SELECT * FROM lesson_progress").all();

    const created = await createTgsExam();
    const examId = created.examId as string;
    const maxMistakes = created.maxMistakes as number;
    const total = created.total as number;

    const assertUntouched = () => {
      expect(db.prepare("SELECT * FROM state ORDER BY key").all()).toEqual(beforeState);
      expect(db.prepare("SELECT * FROM exercise_attempts").all()).toEqual(beforeAttempts);
      expect(db.prepare("SELECT * FROM review_queue").all()).toEqual(beforeReview);
      expect(db.prepare("SELECT * FROM lesson_progress").all()).toEqual(beforeProgress);
    };

    let current = created.question as { id: string } | null;
    const answeredIds: string[] = [];
    // First answer correct: it must not award XP or touch attempt counters.
    const firstContent = examQuestionToContent(current!.id);
    const firstRes = await answerExam(examId, current!.id, correctAnswerFor(firstContent));
    expect(firstRes.statusCode).toBe(200);
    expect(firstRes.json().correct).toBe(true);
    answeredIds.push(current!.id);
    current = firstRes.json().question;
    assertUntouched();

    let responseBody: Record<string, unknown> = {};
    let mistakes = 0;
    while (current && responseBody.status !== "failed") {
      const content = examQuestionToContent(current.id);
      const res = await answerExam(examId, current.id, wrongAnswerFor(content));
      expect(res.statusCode).toBe(200);
      responseBody = res.json();
      mistakes++;
      answeredIds.push(current.id);
      expect(responseBody.correct).toBe(false);
      expect(responseBody.mistakes).toBe(mistakes);
      assertUntouched();
      current = responseBody.question as { id: string } | null;
      if (mistakes > maxMistakes) break;
    }

    expect(responseBody.status).toBe("failed");
    expect(mistakes).toBe(maxMistakes + 1);
    expect(responseBody.mistakes).toBe(maxMistakes + 1);
    expect(responseBody.answered).toBe(1 + maxMistakes + 1);
    expect(responseBody.question).toBeNull();
    const result = responseBody.result as Record<string, unknown>;
    expect(result.passed).toBe(false);
    expect(result.answered).toBe(1 + maxMistakes + 1);
    expect(result.total).toBe(total);
    expect(result.correctCount).toBe(1);
    expect(result.percent).toBe(Math.round((1 / total) * 100));
    const topics = result.topics as Array<{ correct: number; answered: number }>;
    expect(topics.reduce((n, t) => n + t.answered, 0)).toBe(result.answered);
    expect(topics.reduce((n, t) => n + t.correct, 0)).toBe(1);
    assertUntouched();

    const afterPath = (await app.inject({ method: "GET", url: "/path" })).json();
    expect(afterPath.xp).toBe(beforePath.xp);
    expect(afterPath.streakDays).toBe(beforePath.streakDays);
    expect(afterPath.stages[0].completedLessons).toBe(beforePath.stages[0].completedLessons);
    expect(afterPath.stages[0].exam.passed).toBe(false);
    expect(afterPath.stages[0].exam.bestPercent).toBe(result.percent);
    expect(afterPath.stages[0].exam.openAttempt).toBe(false);
    for (const stage of afterPath.stages) {
      for (const lesson of stage.lessons) {
        expect(lesson.completed).toBe(false);
      }
    }

    // Answering after the end is rejected; resending the final answer is idempotent.
    const unansweredId = examQuestionIds(examId).find((id) => !answeredIds.includes(id))!;
    const late = await answerExam(
      examId,
      unansweredId,
      correctAnswerFor(examQuestionToContent(unansweredId))
    );
    expect(late.statusCode).toBe(409);
    const failedState = (await getExam(examId)).json();
    expect(failedState.status).toBe("failed");
    expect(failedState.answered).toBe(1 + maxMistakes + 1);
    expect(failedState.mistakes).toBe(maxMistakes + 1);
    expect(failedState.question).toBeNull();
    expect(failedState.result).toEqual(result);

    const lastId = answeredIds[answeredIds.length - 1]!;
    const lastContent = examQuestionToContent(lastId);
    const duplicate = await answerExam(examId, lastId, wrongAnswerFor(lastContent));
    expect(duplicate.statusCode).toBe(200);
    expect(duplicate.json()).toEqual(responseBody);
    expect((await getExam(examId)).json()).toEqual(failedState);
    assertUntouched();

    // A retry after failing creates a new attempt.
    const retry = await app.inject({ method: "POST", url: "/stages/stage-tgs/exam" });
    expect(retry.statusCode).toBe(200);
    const retryBody = retry.json();
    expect(retryBody.examId).not.toBe(examId);
    expect(retryBody.status).toBe("open");
    expect(retryBody.answered).toBe(0);
    expect(retryBody.mistakes).toBe(0);
    expect(retryBody.maxMistakes).toBe(maxMistakes);
    expect(retryBody.question).toBeTruthy();
  });

  it("resumes on the same question with the same mistakes across requests and a restart", async () => {
    const created = await createTgsExam();
    const examId = created.examId as string;
    const first = created.question as { id: string };
    const firstContent = examQuestionToContent(first.id);
    const answer = await answerExam(examId, first.id, wrongAnswerFor(firstContent));
    expect(answer.statusCode).toBe(200);
    const answerBody = answer.json();
    expect(answerBody.status).toBe("open");
    expect(answerBody.answered).toBe(1);
    expect(answerBody.mistakes).toBe(1);

    const stateBefore = (await getExam(examId)).json();
    expect(stateBefore.status).toBe("open");
    expect(stateBefore.answered).toBe(1);
    expect(stateBefore.mistakes).toBe(1);
    expect(stateBefore.question).toEqual(answerBody.question);
    expect(stateBefore.result).toBeNull();

    const resumed = await createTgsExam();
    expect(resumed.examId).toBe(examId);
    expect(resumed.status).toBe("open");
    expect(resumed.answered).toBe(1);
    expect(resumed.mistakes).toBe(1);
    expect(resumed.question).toEqual(answerBody.question);

    const pathOpen = (await app.inject({ method: "GET", url: "/path" })).json();
    expect(pathOpen.stages[0].exam.openAttempt).toBe(true);

    await app.close();
    db.close();
    const reopened = await buildApp({ dbPath });
    app = reopened.app;
    db = reopened.db;
    await app.ready();

    const stateAfterRestart = (await getExam(examId)).json();
    expect(stateAfterRestart).toEqual(stateBefore);
    const resumedAfterRestart = await createTgsExam();
    expect(resumedAfterRestart.examId).toBe(examId);
    expect(resumedAfterRestart.answered).toBe(1);
    expect(resumedAfterRestart.mistakes).toBe(1);
    expect(resumedAfterRestart.question).toEqual(answerBody.question);
    const pathAfter = (await app.inject({ method: "GET", url: "/path" })).json();
    expect(pathAfter.stages[0].exam.openAttempt).toBe(true);

    const nextId = answerBody.question.id as string;
    const nextRes = await answerExam(
      examId,
      nextId,
      correctAnswerFor(examQuestionToContent(nextId))
    );
    expect(nextRes.statusCode).toBe(200);
    expect(nextRes.json().answered).toBe(2);
    expect(nextRes.json().mistakes).toBe(1);
  });
});


describe("partial exam", () => {
  const tgsStage = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
  const pseudoStage = LEARN_PATH.stages.find((s) => s.id === "stage-pseudocode")!;

  async function createExam(
    payload: Record<string, unknown> = {},
    stageId = "stage-tgs"
  ) {
    return app.inject({
      method: "POST",
      url: `/stages/${stageId}/exam`,
      payload
    });
  }

  async function answerExam(examId: string, exerciseId: string, answer: Record<string, unknown>) {
    return app.inject({
      method: "POST",
      url: "/exams/" + examId + "/answers",
      payload: { exerciseId, answer }
    });
  }

  async function getExam(examId: string) {
    return app.inject({ method: "GET", url: "/exams/" + examId });
  }

  function questionTopicId(exerciseId: string): string {
    for (const stage of LEARN_PATH.stages) {
      for (const topic of stage.topics) {
        for (const lesson of topic.lessons) {
          if (lesson.exercises.some((exercise) => exercise.id === exerciseId)) {
            return topic.id;
          }
        }
      }
    }
    throw new Error(`no topic for ${exerciseId}`);
  }

  function storedQuestionIds(examId: string): string[] {
    const row = db
      .prepare("SELECT questions FROM exam_attempts WHERE exam_id = ?")
      .get(examId) as { questions: string } | undefined;
    if (!row) throw new Error("exam not found: " + examId);
    return (JSON.parse(row.questions) as Array<{ id: string }>).map((question) => question.id);
  }

  async function failExam(examId: string, firstQuestion: { id: string }) {
    let current: { id: string } | null = firstQuestion;
    let body: Record<string, unknown> = {};
    while (current) {
      const content = examQuestionToContent(current.id);
      const res = await answerExam(examId, current.id, wrongAnswerFor(content));
      expect(res.statusCode).toBe(200);
      body = res.json();
      current = body.question as { id: string } | null;
      if (body.status !== "open") break;
    }
    return body;
  }

  async function passExam(examId: string, firstQuestion: { id: string }) {
    let current: { id: string } | null = firstQuestion;
    let body: Record<string, unknown> = {};
    let lastId = firstQuestion.id;
    let lastAnswer: Record<string, unknown> = {};
    while (current) {
      const content = examQuestionToContent(current.id);
      const answer = correctAnswerFor(content);
      const res = await answerExam(examId, current.id, answer);
      expect(res.statusCode).toBe(200);
      body = res.json();
      lastId = current.id;
      lastAnswer = answer;
      current = body.question as { id: string } | null;
      if (body.status !== "open") break;
    }
    return { body, lastId, lastAnswer };
  }

  it("samples 10 questions per topic capped at 40, spread evenly for 1, 3 and 10 topics", async () => {
    const one = await createExam({ throughTopicId: tgsStage.topics[0]!.id });
    expect(one.statusCode).toBe(200);
    const oneBody = one.json();
    expect(oneBody.total).toBe(10);
    expect(oneBody.maxMistakes).toBe(2);
    expect(oneBody.scope).toBe("topics");
    expect(oneBody.coveredTopics).toEqual([
      { topicId: tgsStage.topics[0]!.id, title: tgsStage.topics[0]!.title }
    ]);
    expect(new Set(storedQuestionIds(oneBody.examId).map(questionTopicId))).toEqual(
      new Set([tgsStage.topics[0]!.id])
    );
    await failExam(oneBody.examId, oneBody.question);

    const three = await createExam({ throughTopicId: tgsStage.topics[2]!.id });
    expect(three.statusCode).toBe(200);
    const threeBody = three.json();
    expect(threeBody.total).toBe(30);
    expect(threeBody.maxMistakes).toBe(6);
    expect(threeBody.coveredTopics.map((topic: { topicId: string }) => topic.topicId)).toEqual(
      tgsStage.topics.slice(0, 3).map((topic) => topic.id)
    );
    const threeCounts = new Map<string, number>();
    for (const id of storedQuestionIds(threeBody.examId)) {
      const topicId = questionTopicId(id);
      threeCounts.set(topicId, (threeCounts.get(topicId) ?? 0) + 1);
    }
    expect([...threeCounts.values()].sort()).toEqual([10, 10, 10]);
    await failExam(threeBody.examId, threeBody.question);

    const ten = await createExam({ throughTopicId: tgsStage.topics[9]!.id });
    expect(ten.statusCode).toBe(200);
    const tenBody = ten.json();
    expect(tenBody.total).toBe(40);
    expect(tenBody.maxMistakes).toBe(8);
    const tenCounts = new Map<string, number>();
    for (const id of storedQuestionIds(tenBody.examId)) {
      const topicId = questionTopicId(id);
      tenCounts.set(topicId, (tenCounts.get(topicId) ?? 0) + 1);
    }
    expect([...tenCounts.values()].sort()).toEqual(Array(10).fill(4));
    assertNoExamLeak(tenBody, { currentQuestionId: tenBody.question.id });
    const state = await getExam(tenBody.examId);
    expect(state.json()).toMatchObject({
      examId: tenBody.examId,
      scope: "topics",
      coveredTopics: tenBody.coveredTopics,
      result: null
    });
    assertNoExamLeak(state.json(), { currentQuestionId: state.json().question.id });
  });

  it("counts mistakes live: 2 of 10 stay in and the 3rd ends the attempt as failed", async () => {
    const created = await createExam({ throughTopicId: tgsStage.topics[0]!.id });
    expect(created.statusCode).toBe(200);
    const body = created.json();
    expect(body.total).toBe(10);
    expect(body.maxMistakes).toBe(2);
    const examId = body.examId as string;

    const beforeProgress = db.prepare("SELECT * FROM lesson_progress ORDER BY lesson_id").all();
    let current = body.question as { id: string } | null;
    for (let i = 1; i <= 2; i++) {
      const content = examQuestionToContent(current!.id);
      const res = await answerExam(examId, current!.id, wrongAnswerFor(content));
      expect(res.statusCode).toBe(200);
      const resBody = res.json();
      expect(resBody.status).toBe("open");
      expect(resBody.mistakes).toBe(i);
      expect(resBody.maxMistakes).toBe(2);
      current = resBody.question;
    }
    const thirdContent = examQuestionToContent(current!.id);
    const third = await answerExam(examId, current!.id, wrongAnswerFor(thirdContent));
    expect(third.statusCode).toBe(200);
    const thirdBody = third.json();
    expect(thirdBody.status).toBe("failed");
    expect(thirdBody.mistakes).toBe(3);
    expect(thirdBody.answered).toBe(3);
    expect(thirdBody.question).toBeNull();
    expect(thirdBody.result.passed).toBe(false);
    expect(thirdBody.result.total).toBe(10);
    expect(thirdBody.result.scope).toBe("topics");
    expect(thirdBody.result.coveredTopics).toEqual([
      { topicId: tgsStage.topics[0]!.id, title: tgsStage.topics[0]!.title }
    ]);
    assertNoHintKeys(thirdBody.result);
    expect(db.prepare("SELECT * FROM lesson_progress ORDER BY lesson_id").all()).toEqual(
      beforeProgress
    );
  });

  it("passing completes only covered topics, keeps played phases, opens the next topic and gives 20 XP per skipped topic once", async () => {
    // Phase 1 of the current topic is played normally before the partial exam.
    await passLesson("tgs-l1");
    const pathBefore = (await app.inject({ method: "GET", url: "/path" })).json();
    const xpBefore = pathBefore.xp as number;
    expect(pathBefore.stages[0].topics[0].completed).toBe(false);
    expect(pathBefore.stages[0].topics[0].completedLessons).toBe(1);

    // Through topic index 2 covers incomplete topics 0, 1 and 2 (3 topics).
    const created = await createExam({ throughTopicId: tgsStage.topics[2]!.id });
    expect(created.statusCode).toBe(200);
    const body = created.json();
    expect(body.total).toBe(30);
    expect(body.maxMistakes).toBe(6);
    const { body: finalBody, lastId, lastAnswer } = await passExam(body.examId, body.question);
    expect(finalBody.status).toBe("passed");
    expect(finalBody.result.passed).toBe(true);
    expect(finalBody.result.scope).toBe("topics");
    expect(finalBody.result.coveredTopics.map((topic: { topicId: string }) => topic.topicId)).toEqual(
      tgsStage.topics.slice(0, 3).map((topic) => topic.id)
    );
    expect(finalBody.result.topics.map((topic: { topicId: string }) => topic.topicId)).toEqual(
      tgsStage.topics.slice(0, 3).map((topic) => topic.id)
    );

    const pathAfter = (await app.inject({ method: "GET", url: "/path" })).json();
    expect(pathAfter.xp).toBe(xpBefore + 60);
    // Cover topics 0..2 complete; topic 3 opened; later topics still locked/incomplete.
    for (let i = 0; i < 3; i++) {
      expect(pathAfter.stages[0].topics[i].completed).toBe(true);
    }
    expect(pathAfter.stages[0].topics[3].unlocked).toBe(true);
    expect(pathAfter.stages[0].topics[3].completed).toBe(false);
    expect(pathAfter.stages[0].topics[4].unlocked).toBe(false);
    expect(pathAfter.stages[0].topics[4].completedLessons).toBe(0);
    // A partial pass does not mark the full section exam as passed, so the
    // quick menu still offers the full section exam.
    expect(pathAfter.stages[0].exam.passed).toBe(false);
    expect(pathAfter.stages[0].exam.available).toBe(true);
    for (const lesson of pathAfter.stages[0].topics[3].lessons) {
      expect(lesson.completed).toBe(false);
    }

    // Phases already completed by playing keep skipped=false and their best score.
    const playedLesson = pathAfter.stages[0].topics[0].lessons[0];
    expect(playedLesson.completed).toBe(true);
    expect(playedLesson.skipped).toBe(false);
    expect(playedLesson.bestScore).toBeGreaterThan(0);
    const storedPlayed = db
      .prepare("SELECT completed, skipped, best_score FROM lesson_progress WHERE lesson_id = ?")
      .get("tgs-l1") as { completed: number; skipped: number; best_score: number };
    expect(storedPlayed.completed).toBe(1);
    expect(storedPlayed.skipped).toBe(0);
    expect(storedPlayed.best_score).toBe(playedLesson.bestScore);
    // Newly skipped phases are marked skipped by exam.
    const skipped = pathAfter.stages[0].topics[0].lessons[1];
    expect(skipped.completed).toBe(true);
    expect(skipped.skipped).toBe(true);

    // Resending the final answer is idempotent and does not reward again.
    const duplicate = await answerExam(body.examId, lastId, lastAnswer);
    expect(duplicate.statusCode).toBe(200);
    expect(duplicate.json()).toEqual(finalBody);
    const pathAgain = (await app.inject({ method: "GET", url: "/path" })).json();
    expect(pathAgain.xp).toBe(xpBefore + 60);

    // A second partial through the last topic covers the remaining 7 topics,
    // completes the section and unlocks what depends on it.
    const rest = await createExam({ throughTopicId: tgsStage.topics[9]!.id });
    expect(rest.statusCode).toBe(200);
    const restBody = rest.json();
    expect(restBody.total).toBe(40);
    expect(restBody.coveredTopics.map((topic: { topicId: string }) => topic.topicId)).toEqual(
      tgsStage.topics.slice(3).map((topic) => topic.id)
    );
    const restPass = await passExam(restBody.examId, restBody.question);
    expect(restPass.body.status).toBe("passed");
    const finalPath = (await app.inject({ method: "GET", url: "/path" })).json();
    expect(finalPath.xp).toBe(xpBefore + 60 + 140);
    expect(finalPath.stages[0].completedLessons).toBe(finalPath.stages[0].totalLessons);
    expect(finalPath.stages[0].exam.available).toBe(false);
    expect(finalPath.stages[1].unlocked).toBe(true);
  });

  it("rejects unknown, foreign, already complete or locked ranges without changing data", async () => {
    // Complete topic 0 so a partial through it has nothing to skip.
    for (const lesson of tgsStage.topics[0]!.lessons) {
      const res = await passLesson(lesson.id);
      expect(res.statusCode).toBe(200);
    }
    const beforeAttempts = db.prepare("SELECT COUNT(*) AS n FROM exam_attempts").get();
    const beforeProgress = db.prepare("SELECT * FROM lesson_progress ORDER BY lesson_id").all();
    const beforeState = db.prepare("SELECT * FROM state ORDER BY key").all();

    const unknown = await createExam({ throughTopicId: "nope" });
    expect(unknown.statusCode).toBe(404);
    const foreign = await createExam({ throughTopicId: pseudoStage.topics[0]!.id });
    expect(foreign.statusCode).toBe(400);
    const complete = await createExam({ throughTopicId: tgsStage.topics[0]!.id });
    expect(complete.statusCode).toBe(409);
    const locked = await createExam(
      { throughTopicId: pseudoStage.topics[0]!.id },
      "stage-pseudocode"
    );
    expect(locked.statusCode).toBe(403);

    expect(db.prepare("SELECT COUNT(*) AS n FROM exam_attempts").get()).toEqual(beforeAttempts);
    expect(db.prepare("SELECT * FROM lesson_progress ORDER BY lesson_id").all()).toEqual(
      beforeProgress
    );
    expect(db.prepare("SELECT * FROM state ORDER BY key").all()).toEqual(beforeState);
  });

  it("answers 409 with the open attempt for a different range and never discards it", async () => {
    const first = await createExam({ throughTopicId: tgsStage.topics[1]!.id });
    expect(first.statusCode).toBe(200);
    const firstBody = first.json();
    const firstSnapshot = (await getExam(firstBody.examId)).json();

    const differentPartial = await createExam({ throughTopicId: tgsStage.topics[2]!.id });
    expect(differentPartial.statusCode).toBe(409);
    const conflictBody = differentPartial.json();
    expect(conflictBody.examId).toBe(firstBody.examId);
    expect(conflictBody.status).toBe("open");
    expect(conflictBody.question).toEqual(firstSnapshot.question);
    expect(conflictBody.scope).toBe("topics");
    expect(conflictBody.coveredTopics).toEqual(firstBody.coveredTopics);
    assertNoExamLeak(conflictBody, { currentQuestionId: conflictBody.question.id });
    expect((await getExam(firstBody.examId)).json()).toEqual(firstSnapshot);

    const fullConflict = await createExam();
    expect(fullConflict.statusCode).toBe(409);
    expect(fullConflict.json().examId).toBe(firstBody.examId);

    const sameRange = await createExam({ throughTopicId: tgsStage.topics[1]!.id });
    expect(sameRange.statusCode).toBe(200);
    expect(sameRange.json().examId).toBe(firstBody.examId);
    expect(sameRange.json().answered).toBe(0);

    // Fail the partial attempt; then a full open attempt conflicts with a partial start.
    await failExam(firstBody.examId, firstBody.question);
    const full = await createExam();
    expect(full.statusCode).toBe(200);
    const fullBody = full.json();
    const partialConflict = await createExam({ throughTopicId: tgsStage.topics[0]!.id });
    expect(partialConflict.statusCode).toBe(409);
    expect(partialConflict.json().examId).toBe(fullBody.examId);
    expect((await getExam(fullBody.examId)).json().status).toBe("open");
  });

  it("retry after failing samples different questions as far as the pool allows", async () => {
    const xpBefore = (await app.inject({ method: "GET", url: "/path" })).json().xp;
    const first = await createExam({ throughTopicId: tgsStage.topics[0]!.id });
    expect(first.statusCode).toBe(200);
    const firstBody = first.json();
    const firstIds = storedQuestionIds(firstBody.examId);
    await failExam(firstBody.examId, firstBody.question);
    expect((await app.inject({ method: "GET", url: "/path" })).json().xp).toBe(xpBefore);

    const retry = await createExam({ throughTopicId: tgsStage.topics[0]!.id });
    expect(retry.statusCode).toBe(200);
    const retryBody = retry.json();
    expect(retryBody.examId).not.toBe(firstBody.examId);
    expect(retryBody.total).toBe(10);
    const retryIds = storedQuestionIds(retryBody.examId);
    const overlap = retryIds.filter((id) => firstIds.includes(id));
    const pool = tgsStage.topics[0]!.lessons.reduce(
      (sum, lesson) => sum + lesson.exercises.length,
      0
    );
    expect(overlap.length).toBeLessThanOrEqual(expectedOverlap(firstIds.length, retryIds.length, pool));
    expect(overlap.length).toBeLessThan(retryIds.length);
  });

  it("keeps the leak rules on every partial response", async () => {
    const created = await createExam({ throughTopicId: tgsStage.topics[0]!.id });
    expect(created.statusCode).toBe(200);
    const body = created.json();
    assertNoExamLeak(body, { currentQuestionId: body.question.id });
    const examId = body.examId as string;
    let current = body.question as { id: string } | null;
    for (let i = 0; i < 2 && current; i++) {
      const content = examQuestionToContent(current.id);
      const res = await answerExam(examId, current.id, correctAnswerFor(content));
      expect(res.statusCode).toBe(200);
      const resBody = res.json();
      expect(resBody.scope).toBe("topics");
      assertNoExamLeak(resBody, {
        allowAnswerCorrect: true,
        currentQuestionId: resBody.question?.id ?? null
      });
      const state = (await getExam(examId)).json();
      assertNoExamLeak(state, { currentQuestionId: state.question?.id ?? null });
      current = resBody.question;
    }
  });

  it("opens and finishes attempts saved before partial exams existed", async () => {
    const oldPath = join(dir, "old-exam.db");
    const old = new Database(oldPath);
    old.exec(`
      CREATE TABLE state (key TEXT PRIMARY KEY, value TEXT NOT NULL);
      CREATE TABLE exercise_attempts (
        user_id TEXT NOT NULL DEFAULT 'local',
        exercise_id TEXT NOT NULL,
        attempt_count INTEGER NOT NULL DEFAULT 0,
        correct_count INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (user_id, exercise_id)
      );
      CREATE TABLE lesson_progress (
        user_id TEXT NOT NULL DEFAULT 'local',
        lesson_id TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        skipped INTEGER NOT NULL DEFAULT 0,
        best_score INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (user_id, lesson_id)
      );
      CREATE TABLE review_queue (
        user_id TEXT NOT NULL DEFAULT 'local',
        concept TEXT NOT NULL,
        level INTEGER NOT NULL DEFAULT 0,
        due_at TEXT NOT NULL,
        PRIMARY KEY (user_id, concept)
      );
      CREATE TABLE exam_attempts (
        user_id TEXT NOT NULL DEFAULT 'local',
        exam_id TEXT NOT NULL,
        stage_id TEXT NOT NULL,
        questions TEXT NOT NULL,
        answers TEXT NOT NULL DEFAULT '{}',
        outcomes TEXT NOT NULL DEFAULT '[]',
        status TEXT NOT NULL DEFAULT 'open',
        result TEXT,
        created_at TEXT NOT NULL,
        finished_at TEXT,
        PRIMARY KEY (user_id, exam_id)
      );
    `);
    const legacyExercise = findLesson("tgs-l1").exercises[0]!;
    const legacyQuestion = {
      kind: "mc",
      id: legacyExercise.id,
      prompt: legacyExercise.prompt,
      options: legacyExercise.kind === "mc" ? legacyExercise.options : []
    };
    old
      .prepare(
        `INSERT INTO exam_attempts
           (user_id, exam_id, stage_id, questions, answers, outcomes, status, created_at)
         VALUES ('local', 'legacy-exam', 'stage-tgs', ?, '{}', '[]', 'open', ?)`
      )
      .run(JSON.stringify([legacyQuestion]), new Date().toISOString());
    old.close();

    const rebuilt = await buildApp({ dbPath: oldPath });
    await rebuilt.app.ready();
    try {
      const state = await rebuilt.app.inject({ method: "GET", url: "/exams/legacy-exam" });
      expect(state.statusCode).toBe(200);
      const stateBody = state.json();
      expect(stateBody.examId).toBe("legacy-exam");
      expect(stateBody.status).toBe("open");
      expect(stateBody.total).toBe(1);
      expect(stateBody.question.id).toBe(legacyExercise.id);
      assertNoExamLeak(stateBody, { currentQuestionId: legacyExercise.id });

      const answer = await rebuilt.app.inject({
        method: "POST",
        url: "/exams/legacy-exam/answers",
        payload: {
          exerciseId: legacyExercise.id,
          answer: correctAnswerFor(legacyExercise)
        }
      });
      expect(answer.statusCode).toBe(200);
      expect(answer.json().status).toBe("passed");
      expect(answer.json().result.passed).toBe(true);
      const path = (await rebuilt.app.inject({ method: "GET", url: "/path" })).json();
      expect(path.stages[0].completedLessons).toBe(path.stages[0].totalLessons);
      expect(path.xp).toBe(EXAM_PASS_XP);
    } finally {
      await rebuilt.app.close();
      rebuilt.db.close();
    }
  });
});

function expectedOverlap(firstSize: number, secondSize: number, pool: number): number {
  return Math.max(0, firstSize + secondSize - pool);
}

describe("exam sampling", () => {
  const mc = (id: string): Exercise => ({
    kind: "mc",
    id,
    prompt: "p",
    options: ["a", "b"],
    correctIndex: 1,
    explanation: "e",
    concept: "c",
    requires: []
  });

  it("samples 40 evenly over topics and avoids previously seen questions as far as the pool allows", () => {
    const pools = Array.from({ length: 10 }, (_, topicIndex) => ({
      topicId: `t${topicIndex}`,
      exercises: Array.from({ length: 8 }, (_, i) => mc(`t${topicIndex}-e${i}`))
    }));
    const first = sampleExamQuestions(pools, 40, new Set());
    expect(first).toHaveLength(40);
    const byTopic = new Map<string, number>();
    for (const exercise of first) {
      const topic = exercise.id.split("-")[0]!;
      byTopic.set(topic, (byTopic.get(topic) ?? 0) + 1);
    }
    expect([...byTopic.values()]).toEqual(Array(10).fill(4));

    const second = sampleExamQuestions(
      pools,
      40,
      new Set(first.map((e) => e.id))
    );
    expect(second).toHaveLength(40);
    const overlap = second.filter((e) => first.some((f) => f.id === e.id));
    expect(overlap).toHaveLength(0);
  });

  it("uses the whole pool when it is smaller than 40", () => {
    const pools = [
      { topicId: "a", exercises: [mc("a1"), mc("a2")] },
      { topicId: "b", exercises: [mc("b1"), mc("b2"), mc("b3")] },
      { topicId: "c", exercises: [mc("c1")] }
    ];
    const picked = sampleExamQuestions(pools, 40, new Set());
    expect(picked.map((e) => e.id).sort()).toEqual(["a1", "a2", "b1", "b2", "b3", "c1"]);
  });

  const interfaces = LEARN_PATH.stages.find((stage) => stage.id === "stage-interfaces")!;
  const poolsOf = (stage: typeof interfaces) =>
    stage.topics.map((topic) => ({ topicId: topic.id, exercises: topic.lessons.flatMap((lesson) => lesson.exercises) }));
  const windowsOf = (exercises: readonly Exercise[]) =>
    exercises.flatMap((exercise) => (exercise.kind === "write_code" && exercise.scenes ? [exercise] : []));

  it("asks for few windows, and short", () => {
    const pools = poolsOf(interfaces);
    const all = windowsOf(pools.flatMap((pool) => pool.exercises));
    expect(all.length).toBeGreaterThan(EXAM_MAX_WINDOWS);
    expect(all.some((exercise) => exercise.solution.length > EXAM_WINDOW_LINES)).toBe(true);
    // Everything else was already seen, so the sampler wants every window it can take.
    const seen = new Set(pools.flatMap((pool) => pool.exercises).filter((exercise) => exercise.kind !== "write_code").map((exercise) => exercise.id));
    for (const seenIds of [seen, new Set<string>()]) {
      for (let round = 0; round < 50; round += 1) {
        const picked = sampleExamQuestions(pools, 40, seenIds);
        expect(new Set(picked.map((exercise) => exercise.id)).size).toBe(40);
        const windows = windowsOf(picked);
        if (seenIds === seen) expect(windows).toHaveLength(EXAM_MAX_WINDOWS);
        expect(windows.length).toBeLessThanOrEqual(EXAM_MAX_WINDOWS);
        for (const { id, solution } of windows) expect(solution.length, id).toBeLessThanOrEqual(EXAM_WINDOW_LINES);
      }
    }
  });

  it("leaves the programs without a window of the other sections as they were", () => {
    for (const stage of LEARN_PATH.stages) {
      if (stage === interfaces) continue;
      const pools = poolsOf(stage);
      const all = pools.flatMap((pool) => pool.exercises);
      expect(windowsOf(all), stage.id).toEqual([]);
      expect(sampleExamQuestions(pools, all.length), stage.id).toHaveLength(all.length);
    }
  });

  it("is the end of Interfaces, which is played from its first phase", async () => {
    const needed = new Set<string>();
    const need = (id: string): void => {
      for (const dep of LEARN_PATH.stages.find((stage) => stage.id === id)!.dependsOn) if (!needed.has(dep)) needed.add(dep), need(dep);
    };
    need(interfaces.id);
    const done = db.prepare("INSERT INTO lesson_progress (user_id, lesson_id, completed, best_score) VALUES ('local', ?, 1, 4)");
    for (const stage of LEARN_PATH.stages) if (needed.has(stage.id)) for (const lesson of stageLessons(stage)) done.run(lesson.id);
    const progress = async () =>
      (await app.inject({ method: "GET", url: "/path" })).json().stages.find((stage: { stageId: string }) => stage.stageId === interfaces.id);

    // The last phase is left for the exam, which is only for a section that is not complete.
    const totalLessons = stageLessons(interfaces).length;
    for (const lesson of stageLessons(interfaces).slice(0, -1)) expect((await passLesson(lesson.id)).statusCode, lesson.id).toBe(200);
    expect(await progress()).toMatchObject({ unlocked: true, completedLessons: totalLessons - 1, totalLessons, exam: { available: true } });

    const exam = (await app.inject({ method: "POST", url: `/stages/${interfaces.id}/exam`, payload: {} })).json();
    let { question } = exam;
    while (question) {
      const answer = correctAnswerFor(examQuestionToContent(question.id));
      const res = await app.inject({ method: "POST", url: `/exams/${exam.examId}/answers`, payload: { exerciseId: question.id, answer } });
      expect(res.json().correct, question.id).toBe(true);
      question = res.json().question;
    }
    expect(await progress()).toMatchObject({ completedLessons: totalLessons, exam: { passed: true } });
  }, 30_000);

  it("goes on with an exam that was opened before, with more windows and longer", async () => {
    const windows = windowsOf(poolsOf(interfaces).flatMap((pool) => pool.exercises));
    db.prepare(
      `INSERT INTO exam_attempts (user_id, exam_id, stage_id, questions, answers, outcomes, status, created_at, scope, topic_ids)
       VALUES ('local', 'before', ?, ?, '{}', '[]', 'open', '2026-01-01T00:00:00.000Z', 'section', ?)`
    ).run(interfaces.id, JSON.stringify(windows.map(toExamQuestion)), JSON.stringify(interfaces.topics.map((topic) => topic.id)));
    const again = await buildApp({ dbPath });
    try {
      const open = await again.app.inject({ method: "GET", url: "/exams/before" });
      expect(open.json()).toMatchObject({ status: "open", answered: 0, total: windows.length, question: { id: windows[0]!.id } });
      for (const [at, { id, solution }] of windows.entries()) {
        const answer = { code: solution.join("\n") };
        const res = await again.app.inject({ method: "POST", url: "/exams/before/answers", payload: { exerciseId: id, answer } });
        expect(res.json(), id).toMatchObject({ correct: true, answered: at + 1 });
      }
      expect((await again.app.inject({ method: "GET", url: "/exams/before" })).json()).toMatchObject({ status: "passed" });
    } finally {
      await again.app.close();
      again.db.close();
    }
  });
});

describe("database compatibility", () => {
  it("opens a legacy database preserving XP, streak, completed lessons, attempts and review queue", async () => {
    const legacyPath = join(dir, "legacy.db");
    const legacy = new Database(legacyPath);
    legacy.exec(`
      CREATE TABLE state (key TEXT PRIMARY KEY, value TEXT NOT NULL);
      CREATE TABLE exercise_attempts (
        user_id TEXT NOT NULL DEFAULT 'local',
        exercise_id TEXT NOT NULL,
        attempt_count INTEGER NOT NULL DEFAULT 0,
        correct_count INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (user_id, exercise_id)
      );
      CREATE TABLE lesson_progress (
        user_id TEXT NOT NULL DEFAULT 'local',
        lesson_id TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        best_score INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (user_id, lesson_id)
      );
      CREATE TABLE review_queue (
        user_id TEXT NOT NULL DEFAULT 'local',
        concept TEXT NOT NULL,
        level INTEGER NOT NULL DEFAULT 0,
        due_at TEXT NOT NULL,
        PRIMARY KEY (user_id, concept)
      );
    `);
    legacy.prepare("INSERT INTO state (key, value) VALUES (?, ?)").run("xp", "120");
    legacy.prepare("INSERT INTO state (key, value) VALUES (?, ?)").run("streakDays", "4");
    legacy.prepare("INSERT INTO state (key, value) VALUES (?, ?)").run("lastActiveDay", "2026-01-05");
    legacy
      .prepare("INSERT INTO lesson_progress (user_id, lesson_id, completed, best_score) VALUES ('local', ?, 1, 4)")
      .run("tgs-l1");
    legacy
      .prepare(
        "INSERT INTO exercise_attempts (user_id, exercise_id, attempt_count, correct_count) VALUES ('local', ?, 2, 1)"
      )
      .run("tgs-l1-e1");
    legacy
      .prepare(
        "INSERT INTO review_queue (user_id, concept, level, due_at) VALUES ('local', ?, 1, ?)"
      )
      .run("entrada-proceso-salida", "2020-01-01T00:00:00.000Z");
    legacy.close();

    const rebuilt = await buildApp({ dbPath: legacyPath });
    const legacyApp = rebuilt.app;
    await legacyApp.ready();
    try {
      const path = await legacyApp.inject({ method: "GET", url: "/path" });
      expect(path.statusCode).toBe(200);
      const body = path.json();
      expect(body.xp).toBe(120);
      expect(body.streakDays).toBe(4);
      const tgs = body.stages[0];
      const tgsContent = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
      const firstTopic = tgsContent.topics[0]!;
      const firstPhaseId = firstTopic.lessons[0]!.id;
      const secondPhaseId = firstTopic.lessons[1]!.id;
      const l1 = tgs.lessons.find((l: { lessonId: string }) => l.lessonId === firstPhaseId);
      const nextPhase = tgs.lessons.find((l: { lessonId: string }) => l.lessonId === secondPhaseId);
      expect(l1.completed).toBe(true);
      expect(l1.bestScore).toBe(4);
      expect(l1.skipped).toBe(false);
      expect(nextPhase.unlocked).toBe(true);
      expect(tgs.topics[0].unlocked).toBe(true);
      expect(tgs.topics[0].completed).toBe(false);
      expect(tgs.topics[1].unlocked).toBe(false);
      expect(tgs.exam.available).toBe(true);

      // Completing the remaining phases marks the topic complete and opens the next one.
      for (const phase of firstTopic.lessons.slice(1)) {
        const phaseContent = findLesson(phase.id);
        for (const exercise of phaseContent.exercises) {
          const attemptRes = await legacyApp.inject({
            method: "POST",
            url: `/lessons/${phase.id}/attempts`,
            payload: { exerciseId: exercise.id, answer: correctAnswerFor(exercise) }
          });
          expect(attemptRes.statusCode, `${phase.id}/${exercise.id}`).toBe(200);
        }
        const doneRes = await legacyApp.inject({
          method: "POST",
          url: `/lessons/${phase.id}/complete`,
          payload: {
            correctCount: phaseContent.exercises.length,
            totalExercises: phaseContent.exercises.length
          }
        });
        expect(doneRes.statusCode, phase.id).toBe(200);
      }
      const pathAfterTopic = (await legacyApp.inject({ method: "GET", url: "/path" })).json();
      expect(pathAfterTopic.stages[0].topics[0].completed).toBe(true);
      expect(pathAfterTopic.stages[0].topics[1].unlocked).toBe(true);

      const review = await legacyApp.inject({ method: "GET", url: "/review" });
      expect(review.json().items.map((i: { concept: string }) => i.concept)).toContain(
        "entrada-proceso-salida"
      );

      // Attempt counters stored by the old schema stay intact too.
      const attemptRow = rebuilt.db
        .prepare(
          "SELECT attempt_count, correct_count FROM exercise_attempts WHERE user_id = 'local' AND exercise_id = 'tgs-l1-e1'"
        )
        .get();
      expect(attemptRow).toEqual({ attempt_count: 2, correct_count: 1 });

      // Same lesson and exercise ids still resolve.
      const lesson = await legacyApp.inject({ method: "GET", url: "/lessons/tgs-l1" });
      expect(lesson.statusCode).toBe(200);
      expect(lesson.json().exercises.some((e: { id: string }) => e.id === "tgs-l1-e1")).toBe(true);

      const columns = rebuilt.db.prepare("PRAGMA table_info(lesson_progress)").all() as {
        name: string;
      }[];
      expect(columns.map((c) => c.name)).toContain("skipped");

      const exam = await legacyApp.inject({ method: "POST", url: "/stages/stage-tgs/exam" });
      expect(exam.statusCode).toBe(200);
    } finally {
      await legacyApp.close();
      rebuilt.db.close();
    }
  });
});
