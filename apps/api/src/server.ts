import Fastify, { FastifyInstance } from "fastify";
import { createDb, Db } from "./db.js";
import {
  gradeAnswer,
  getPath,
  touchStreak,
  completeLesson,
  getReviewQueue,
  applyReviewAttempt,
  stripExercise,
  gradeReviewAttempt,
  getXp
} from "./learning.js";
import {
  AttemptRequest,
  CompleteLessonRequest,
  ReviewAttemptRequest
} from "@learn/shared";
import { LEARN_PATH } from "@learn/content";

export interface BuildOptions {
  dbPath: string;
}

/** Build the Fastify app with all learning routes. */
export async function buildApp(options: BuildOptions): Promise<{ app: FastifyInstance; db: Db }> {
  const app = Fastify({ logger: false });
  const db = createDb(options.dbPath);

  app.addHook("onRequest", async (_req, reply) => {
    // CORS for the Expo dev client / web preview.
    reply.header("Access-Control-Allow-Origin", "*");
    reply.header("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
    reply.header("Access-Control-Allow-Headers", "content-type");
  });
  app.options("/*", async (_req, reply) => reply.send({}));

  app.get("/health", async () => ({ ok: true }));

  app.get("/path", async () => getPath(db));

  app.get("/stages/:stageId", async (req, reply) => {
    const { stageId } = req.params as { stageId: string };
    const stage = LEARN_PATH.stages.find((s) => s.id === stageId);
    if (!stage) return reply.code(404).send({ error: "stage not found" });
    const path = getPath(db);
    return path.stages.find((s) => s.stageId === stageId);
  });

  app.get("/lessons/:lessonId", async (req, reply) => {
    const { lessonId } = req.params as { lessonId: string };
    const lesson = LEARN_PATH.stages.flatMap((s) => s.lessons).find((l) => l.id === lessonId);
    if (!lesson) return reply.code(404).send({ error: "lesson not found" });
    // Strip answer fields and internal teaching metadata: the client never
    // receives correct answers, `teaches` or `requires`.
    const exercises = lesson.exercises.map(stripExercise);
    const cards = lesson.cards?.map(({ teaches: _teaches, ...card }) => card);
    return {
      lessonId: lesson.id,
      title: lesson.title,
      summary: lesson.summary,
      ...(cards ? { cards } : {}),
      ...(lesson.soundscape ? { soundscape: lesson.soundscape } : {}),
      exercises
    };
  });

  app.post("/lessons/:lessonId/attempts", async (req, reply) => {
    const { lessonId } = req.params as { lessonId: string };
    const lesson = LEARN_PATH.stages.flatMap((s) => s.lessons).find((l) => l.id === lessonId);
    if (!lesson) return reply.code(404).send({ error: "lesson not found" });

    const body = AttemptRequest.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: "invalid attempt" });

    const exercise = lesson.exercises.find((e) => e.id === body.data.exerciseId);
    if (!exercise) return reply.code(404).send({ error: "exercise not in lesson" });

    touchStreak(db, new Date());
    const result = gradeAnswer(db, body.data.exerciseId, body.data.answer, new Date());
    if (!result) return reply.code(400).send({ error: "invalid answer" });

    // Accumulate XP: attempts carry their earned XP.
    const prev = getXp(db);
    return reply.send({ ...result, xp: prev + result.xpEarned });
  });

  app.post("/lessons/:lessonId/complete", async (req, reply) => {
    const { lessonId } = req.params as { lessonId: string };
    const body = CompleteLessonRequest.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: "invalid body" });
    const result = completeLesson(db, lessonId, new Date());
    if (!result) return reply.code(404).send({ error: "lesson not found" });
    return result;
  });

  app.get("/review", async () => ({ items: getReviewQueue(db, new Date()) }));

  app.post("/review/attempts", async (req, reply) => {
    const body = ReviewAttemptRequest.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: "invalid body" });
    const graded = gradeReviewAttempt(
      db,
      body.data.concept,
      body.data.exerciseId,
      body.data.answer,
      new Date()
    );
    if (!graded) return reply.code(404).send({ error: "concept not in review queue" });
    const updated = applyReviewAttempt(db, body.data.concept, graded.correct, new Date());
    if (!updated) return reply.code(404).send({ error: "concept not in review queue" });
    return { ok: true, correct: graded.correct };
  });

  return { app, db };
}

// CLI entry: build and listen when run directly (tsx watch src/server.ts).
const isMain = process.argv[1] && process.argv[1].replace(/\\/g, "/").endsWith("src/server.ts");
if (isMain) {
  const port = Number(process.env.PORT ?? 3000);
  const { app } = await buildApp({ dbPath: process.env.DB_PATH ?? "data.db" });
  await app.listen({ port, host: "0.0.0.0" });
  console.log(`learn API listening on http://localhost:${port}`);
}
