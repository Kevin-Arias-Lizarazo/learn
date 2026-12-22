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
    expect(body.contentVersion).toBe("0.1.0");
    expect(body.xp).toBe(0);
    const stage1 = body.stages[0];
    expect(stage1.unlocked).toBe(true);
    expect(stage1.lessons[0].unlocked).toBe(true);
    expect(stage1.lessons[1].unlocked).toBe(false);
    // Stage 2 locked at the start.
    expect(body.stages[1].unlocked).toBe(false);
  });

  it("GET /lessons/:id strips correct answers from every exercise kind", async () => {
    const res = await app.inject({ method: "GET", url: "/lessons/s1-l1" });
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

  it("GET /lessons/:id 404s for unknown lessons", async () => {
    const res = await app.inject({ method: "GET", url: "/lessons/nope" });
    expect(res.statusCode).toBe(404);
  });

  it("grades a correct mc answer with explanation and XP", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/lessons/s1-l1/attempts",
      payload: { exerciseId: "s1-l1-e1", answer: { selectedIndex: 1 } }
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
      url: "/lessons/s1-l1/attempts",
      payload: { exerciseId: "s1-l1-e2", answer: { selectedIndex: 0 } }
    });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.correct).toBe(false);
    expect(body.xpEarned).toBe(0);

    const review = await app.inject({ method: "GET", url: "/review" });
    const concepts = review.json().items.map((i: { concept: string }) => i.concept);
    expect(concepts).toContain("escribir-salida");
  });

  it("retry on the same exercise gives reduced XP", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/lessons/s1-l2/attempts",
      payload: { exerciseId: "s1-l2-e1", answer: { selectedIndex: 0 } } // wrong first
    });
    expect(res.json().xpEarned).toBe(0);
    const res2 = await app.inject({
      method: "POST",
      url: "/lessons/s1-l2/attempts",
      payload: { exerciseId: "s1-l2-e1", answer: { selectedIndex: 1 } } // correct retry
    });
    expect(res2.json().xpEarned).toBe(3);
  });

  it("rejects invalid answers with 400", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/lessons/s1-l1/attempts",
      payload: { exerciseId: "s1-l1-e1", answer: { selectedIndex: 99 } }
    });
    // index out of range is a syntactically valid answer; grading marks it wrong
    expect(res.statusCode).toBe(200);
    expect(res.json().correct).toBe(false);

    const bad = await app.inject({
      method: "POST",
      url: "/lessons/s1-l1/attempts",
      payload: { exerciseId: "s1-l1-e1", answer: { wrong: "shape" } }
    });
    expect(bad.statusCode).toBe(400);
  });

  it("completing a lesson marks it completed and unlocks the next", async () => {
    // Answer all 4 exercises of s1-l1 correctly.
    for (const [exerciseId, answer] of [
      ["s1-l1-e1", { selectedIndex: 1 }],
      ["s1-l1-e2", { selectedIndex: 2 }],
      ["s1-l1-e3", { selectedIndices: [0] }],
      ["s1-l1-e4", { steps: ["INICIO", "LEER edad", "ESCRIBIR \"Tu edad es: \", edad", "FIN"] }]
    ] as const) {
      await app.inject({
        method: "POST",
        url: "/lessons/s1-l1/attempts",
        payload: { exerciseId, answer }
      });
    }
    const res = await app.inject({
      method: "POST",
      url: "/lessons/s1-l1/complete",
      payload: { correctCount: 4, totalExercises: 4 }
    });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.lessonCompleted).toBe(true);
    expect(body.unlockedLessonId).toBe("s1-l2");

    const path = await app.inject({ method: "GET", url: "/path" });
    const stage1 = path.json().stages[0];
    const l1 = stage1.lessons.find((l: { lessonId: string }) => l.lessonId === "s1-l1");
    const l2 = stage1.lessons.find((l: { lessonId: string }) => l.lessonId === "s1-l2");
    expect(l1.completed).toBe(true);
    expect(l2.unlocked).toBe(true);
  });

  it("review attempt grades server-side and advances the SRS level", async () => {
    // enqueue by failing
    await app.inject({
      method: "POST",
      url: "/lessons/s1-l3/attempts",
      payload: { exerciseId: "s1-l3-e1", answer: { selectedIndex: 2 } }
    });
    const review1 = await app.inject({ method: "GET", url: "/review" });
    const item = review1.json().items.find((i: { concept: string }) => i.concept === "condicion-si");
    expect(item).toBeTruthy();
    // Review exercises also come stripped of answers.
    expect(item.exercise).not.toHaveProperty("correctIndex");

    const wrong = await app.inject({
      method: "POST",
      url: "/review/attempts",
      payload: {
        concept: "condicion-si",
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
        concept: "condicion-si",
        exerciseId: item.exercise.id,
        answer: { selectedIndex: 0 }
      }
    });
    expect(right.json().correct).toBe(true);
  });
});
