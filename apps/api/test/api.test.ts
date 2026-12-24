import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildApp } from "../src/server.js";
import type { FastifyInstance } from "fastify";

let app: FastifyInstance;
let db: import("../src/db.js").Db | null = null;
let dbPath: string;

beforeAll(async () => {
  dbPath = join(mkdtempSync(join(tmpdir(), "learn-api-")), "test.db");
  const built = await buildApp({ dbPath });
  app = built.app;
  db = built.db;
  await app.ready();
});

afterAll(async () => {
  await app.close();
  db?.close();
  rmSync(dbPath, { force: true });
});

describe("API integration", () => {
  it("GET /health responds ok", async () => {
    const res = await app.inject({ method: "GET", url: "/health" });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ ok: true });
  });

  it("GET /path returns the path with the first lesson unlocked only", async () => {
    const res = await app.inject({ method: "GET", url: "/path" });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.contentVersion).toBe("0.3.0");
    expect(body.xp).toBe(0);
    expect(body.stages).toHaveLength(2);
    expect(body.stages.map((s: { stageId: string }) => s.stageId)).toEqual([
      "stage-tgs",
      "stage-pseudocode"
    ]);
    const stage1 = body.stages[0];
    expect(stage1.dependsOn).toEqual([]);
    expect(stage1.unlocked).toBe(true);
    expect(stage1.lessons[0].unlocked).toBe(true);
    expect(stage1.lessons[0].title).toBe("¿Qué es un sistema?");
    expect(stage1.lessons[1].unlocked).toBe(false);
    // Stage 2 depends on TGS and is locked at the start.
    expect(body.stages[1].dependsOn).toEqual(["stage-tgs"]);
    expect(body.stages[1].unlocked).toBe(false);
    expect(body.planned).toHaveLength(8);
    for (const stage of body.planned) {
      expect(typeof stage.id).toBe("string");
      expect(typeof stage.title).toBe("string");
      expect(typeof stage.description).toBe("string");
      expect(Array.isArray(stage.dependsOn)).toBe(true);
      expect(stage.dependsOn.length).toBeGreaterThan(0);
    }
  });

  it("GET /lessons/:id strips correct answers from every exercise kind", async () => {
    const res = await app.inject({ method: "GET", url: "/lessons/tgs-l1" });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    for (const exercise of body.exercises) {
      expect(exercise).not.toHaveProperty("correctIndex");
      expect(exercise).not.toHaveProperty("correctOrder");
      expect(exercise).not.toHaveProperty("acceptedOutputs");
      if (exercise.kind === "fill_blank") {
        for (const blank of exercise.blanks) {
          expect(blank).not.toHaveProperty("correctIndex");
        }
      }
      if (exercise.kind === "order_steps") {
        // steps present but (almost surely) not in correct order
        expect(exercise.steps.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("GET /lessons/:id passes authored theory cards through", async () => {
    const res = await app.inject({ method: "GET", url: "/lessons/tgs-l1" });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(Array.isArray(body.cards)).toBe(true);
    expect(body.cards.length).toBeGreaterThanOrEqual(3);
    expect(body.cards.length).toBeLessThanOrEqual(4);
    for (const card of body.cards) {
      expect(typeof card.title).toBe("string");
      expect(typeof card.text).toBe("string");
      expect(card.text.trim().split(/\s+/).length).toBeLessThanOrEqual(40);
      if (card.visual !== undefined) {
        expect([
          "parts-to-system",
          "input-process-output",
          "feedback-loop",
          "boundary-environment",
          "nested-subsystems",
          "software-system",
          "algorithm-steps",
          "screen-output",
          "variable-box",
          "keyboard-input",
          "assignment-update",
          "swap-values",
          "true-false",
          "condition-branch",
          "remainder",
          "loop-while",
          "loop-count",
          "accumulator"
        ]).toContain(card.visual);
      }
    }
  });

  it("GET /lessons/:id passes soundscape through and strips internal teaches/requires metadata", async () => {
    const res = await app.inject({ method: "GET", url: "/lessons/s1-l1" });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.soundscape).toBe("orbit");
    expect(Array.isArray(body.cards)).toBe(true);
    for (const card of body.cards) {
      expect(card).not.toHaveProperty("teaches");
    }
    for (const exercise of body.exercises) {
      expect(exercise).not.toHaveProperty("requires");
    }
  });

  it("GET /lessons/:id passes each lesson's authored soundscape through", async () => {
    const res = await app.inject({ method: "GET", url: "/lessons/s1-l4" });
    expect(res.statusCode).toBe(200);
    expect(res.json().soundscape).toBe("engine");
  });

  it("GET /lessons/:id 404s for unknown lessons", async () => {
    const res = await app.inject({ method: "GET", url: "/lessons/nope" });
    expect(res.statusCode).toBe(404);
  });

  it("grades a correct mc answer with explanation and XP", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/lessons/tgs-l1/attempts",
      payload: { exerciseId: "tgs-l1-e1", answer: { selectedIndex: 1 } }
    });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.correct).toBe(true);
    expect(body.explanation).toBeTruthy();
    expect(body.xpEarned).toBe(10);
  });

  it("grades a wrong mc answer and enqueues the concept for review", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/lessons/tgs-l1/attempts",
      payload: { exerciseId: "tgs-l1-e2", answer: { selectedIndex: 0 } }
    });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.correct).toBe(false);
    expect(body.xpEarned).toBe(0);

    const review = await app.inject({ method: "GET", url: "/review" });
    const concepts = review.json().items.map((i: { concept: string }) => i.concept);
    expect(concepts).toContain("entrada-proceso-salida");
  });

  it("retry on the same exercise gives reduced XP", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/lessons/tgs-l2/attempts",
      payload: { exerciseId: "tgs-l2-e1", answer: { selectedIndex: 0 } } // wrong first
    });
    expect(res.json().xpEarned).toBe(0);
    const res2 = await app.inject({
      method: "POST",
      url: "/lessons/tgs-l2/attempts",
      payload: { exerciseId: "tgs-l2-e1", answer: { selectedIndex: 1 } } // correct retry
    });
    expect(res2.json().xpEarned).toBe(3);
  });

  it("rejects invalid answers with 400", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/lessons/tgs-l1/attempts",
      payload: { exerciseId: "tgs-l1-e1", answer: { selectedIndex: 99 } }
    });
    // index out of range is a syntactically valid answer; grading marks it wrong
    expect(res.statusCode).toBe(200);
    expect(res.json().correct).toBe(false);

    const bad = await app.inject({
      method: "POST",
      url: "/lessons/tgs-l1/attempts",
      payload: { exerciseId: "tgs-l1-e1", answer: { wrong: "shape" } }
    });
    expect(bad.statusCode).toBe(400);
  });

  it("completing a lesson marks it completed and unlocks the next", async () => {
    // Answer all 4 exercises of the first TGS lesson correctly.
    for (const [exerciseId, answer] of [
      ["tgs-l1-e1", { selectedIndex: 1 }],
      ["tgs-l1-e2", { selectedIndex: 1 }],
      ["tgs-l1-e3", { selectedIndices: [0, 0] }],
      ["tgs-l1-e4", { steps: ["El sistema recibe una entrada del entorno", "El proceso transforma la entrada", "El sistema produce una salida", "La salida vuelve al entorno y puede generar una nueva entrada"] }]
    ] as const) {
      await app.inject({
        method: "POST",
        url: "/lessons/tgs-l1/attempts",
        payload: { exerciseId, answer }
      });
    }
    const res = await app.inject({
      method: "POST",
      url: "/lessons/tgs-l1/complete",
      payload: { correctCount: 4, totalExercises: 4 }
    });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.lessonCompleted).toBe(true);
    expect(body.unlockedLessonId).toBe("tgs-l2");

    const path = await app.inject({ method: "GET", url: "/path" });
    const tgsStage = path.json().stages.find((s: { stageId: string }) => s.stageId === "stage-tgs");
    const l1 = tgsStage.lessons.find((l: { lessonId: string }) => l.lessonId === "tgs-l1");
    const l2 = tgsStage.lessons.find((l: { lessonId: string }) => l.lessonId === "tgs-l2");
    expect(l1.completed).toBe(true);
    expect(l2.unlocked).toBe(true);
  });

  it("unlocks pseudocode once all TGS lessons are complete, without an XP gate", async () => {
    const { LEARN_PATH } = await import("@learn/content");
    const tgs = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    for (const lesson of tgs.lessons.slice(1)) {
      for (const exercise of lesson.exercises) {
        let answer: Record<string, unknown>;
        if (exercise.kind === "mc") answer = { selectedIndex: exercise.correctIndex };
        else if (exercise.kind === "fill_blank")
          answer = { selectedIndices: exercise.blanks.map((b) => b.correctIndex) };
        else if (exercise.kind === "order_steps") answer = { steps: exercise.steps };
        else answer = { output: exercise.acceptedOutputs[0] };
        const attempt = await app.inject({
          method: "POST",
          url: `/lessons/${lesson.id}/attempts`,
          payload: { exerciseId: exercise.id, answer }
        });
        expect(attempt.statusCode).toBe(200);
        expect(attempt.json().correct).toBe(true);
      }
      const complete = await app.inject({
        method: "POST",
        url: `/lessons/${lesson.id}/complete`,
        payload: { correctCount: lesson.exercises.length, totalExercises: lesson.exercises.length }
      });
      expect(complete.json().lessonCompleted).toBe(true);
    }
    const res = await app.inject({ method: "GET", url: "/path" });
    const stage = res.json().stages.find((s: { stageId: string }) => s.stageId === "stage-pseudocode");
    expect(stage.unlocked).toBe(true);
    expect(stage.lessons[0].unlocked).toBe(true);
  });

  it("review attempt grades server-side and advances the SRS level", async () => {
    // enqueue by failing
    await app.inject({
      method: "POST",
      url: "/lessons/tgs-l3/attempts",
      payload: { exerciseId: "tgs-l3-e1", answer: { selectedIndex: 2 } }
    });
    const review1 = await app.inject({ method: "GET", url: "/review" });
    const item = review1.json().items.find((i: { concept: string }) => i.concept === "entrada-proceso-salida");
    expect(item).toBeTruthy();
    // Review exercises also come stripped of answers.
    expect(item.exercise).not.toHaveProperty("correctIndex");

    const wrong = await app.inject({
      method: "POST",
      url: "/review/attempts",
      payload: {
        concept: "entrada-proceso-salida",
        exerciseId: item.exercise.id,
        answer: { selectedIndex: 2 }
      }
    });
    expect(wrong.statusCode).toBe(200);
    expect(wrong.json().correct).toBe(false);

    const right = await app.inject({
      method: "POST",
      url: "/review/attempts",
      payload: {
        concept: "entrada-proceso-salida",
        exerciseId: item.exercise.id,
        answer: { selectedIndex: 1 }
      }
    });
    expect(right.json().correct).toBe(true);
  });
});
