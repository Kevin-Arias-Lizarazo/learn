import { readFileSync } from "node:fs";
import { extname, join } from "node:path";
import fastifyStatic from "@fastify/static";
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
  getXp,
  lessonUnlocked,
  getStageProgress,
  rememberOpened,
  findExercise
} from "./learning.js";
import {
  answerExamQuestion,
  createOrResumeExam,
  discardStaleExams,
  getExamState
} from "./exam.js";
import {
  AttemptRequest,
  CompleteLessonRequest,
  ReviewAttemptRequest,
  ExamAnswerRequest,
  ExamCreateRequest,
  ExamCreateResponse,
  ExamScope,
  EXAM_QUESTION_COUNT,
  programLines,
  RunRequest,
  runPseudocode,
  pathLessons,
  partialExamCoveredTopics,
  partialExamQuestionCount
} from "@learn/shared";
import { openDeveloper } from "./developer.js";
import { openMaterial } from "./material.js";
import { addNativeWindowRoutes, createNativeWindow, type NativeWindow } from "./native-window.js";
import { addProjectRoutes, codeRoute } from "./projects.js";

export interface BuildOptions {
  dbPath: string;
  /** Folder of the exported web app; without it only the API is served. */
  webDir?: string;
  /** Folder of the downloaded material; without it only the bundled one is used. */
  materialDir?: string;
  /** Published folder with newer material; without it nothing is downloaded. */
  materialUrl?: string;
  /** Version of the app, compared with the one the material needs. */
  appVersion?: string;
  /** Public key of the codes that unlock the developer mode; without it nothing unlocks it. */
  developerKey?: string;
  /** Developer mode unlocked without a code, only for this run. */
  developerUnlocked?: boolean;
  /** Opens the programs in a window of this computer; only for a server that is used from it. */
  nativeWindow?: NativeWindow;
  /** Origins of other pages that can use that window; only to develop the app. */
  windowPages?: string[];
  /** Clock of the developer mode. */
  now?: () => Date;
}

/** Written into the downloadable build; from the code it is the one of the app. */
const appVersion = (): string =>
  process.env.LEARN_APP_VERSION ??
  JSON.parse(readFileSync(join(import.meta.dirname, "../../mobile/app.json"), "utf8")).expo.version;

const IMAGE_TYPES: Record<string, string> = { ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };

/** Build the Fastify app with all learning routes. */
export async function buildApp(options: BuildOptions): Promise<{ app: FastifyInstance; db: Db }> {
  const app = Fastify({ logger: false });
  const db = createDb(options.dbPath);
  const build = options.appVersion ?? appVersion();
  const material = openMaterial({ dir: options.materialDir, url: options.materialUrl, appVersion: build });
  // Every route works on `progress.db`: the real progress or the test one.
  const progress = openDeveloper({
    real: db,
    dbPath: options.dbPath,
    publicKey: options.developerKey,
    build,
    unlocked: options.developerUnlocked,
    now: options.now ?? (() => new Date()),
    material,
    adapt: (each) => {
      discardStaleExams(each, material.path);
      rememberOpened(each, material.path);
    }
  });
  app.addHook("onReady", async () => {
    // In the background: the app is used with the material it already has.
    void material.check();
  });
  app.addHook("onClose", async () => {
    material.close();
    progress.close();
  });

  app.addHook("onRequest", async (_req, reply) => {
    // CORS for the Expo dev client / web preview.
    reply.header("Access-Control-Allow-Origin", "*");
    reply.header("Access-Control-Allow-Methods", `GET,POST,PUT,OPTIONS${options.windowPages ? ",DELETE" : ""}`);
    reply.header("Access-Control-Allow-Headers", "content-type");
  });
  app.options("/*", async (_req, reply) => reply.send({}));

  app.get("/health", async () => ({ ok: true }));

  progress.addRoutes(app);
  addProjectRoutes(app, progress, material);
  if (options.nativeWindow) addNativeWindowRoutes(app, options.nativeWindow, options.windowPages);

  app.get("/material", async () => material.state());

  app.post("/material/apply", async () => {
    material.apply();
    progress.adapt();
    return material.state();
  });

  app.get("/material/images/:name", async (req, reply) => {
    const { name } = req.params as { name: string };
    const image = await material.image(name);
    if (!image) return reply.code(404).send({ error: "image not found" });
    // The same name may have another picture in the next version.
    return reply.header("Cache-Control", "no-cache").type(IMAGE_TYPES[extname(name)]!).send(image);
  });

  app.get("/path", async () => getPath(progress.db, material.path));

  app.get("/stages/:stageId", async (req, reply) => {
    const { stageId } = req.params as { stageId: string };
    const stage = material.path.stages.find((s) => s.id === stageId);
    if (!stage) return reply.code(404).send({ error: "stage not found" });
    const path = getPath(progress.db, material.path);
    return path.stages.find((s) => s.stageId === stageId);
  });

  app.get("/lessons/:lessonId", async (req, reply) => {
    const { lessonId } = req.params as { lessonId: string };
    const lesson = pathLessons(material.path).find((l) => l.id === lessonId);
    if (!lesson) return reply.code(404).send({ error: "lesson not found" });
    // Strip answer fields and internal teaching metadata: the client never
    // receives correct answers, `teaches` or `requires`.
    const exercises = lesson.exercises.map(stripExercise);
    const cards = lesson.cards?.map(({ teaches: _teaches, ...card }) => card);
    const scenes = Object.fromEntries(
      (cards ?? []).flatMap(({ visual }) =>
        visual && Object.hasOwn(material.scenes, visual) ? [[visual, material.scenes[visual]]] : []
      )
    );
    return {
      lessonId: lesson.id,
      title: lesson.title,
      summary: lesson.summary,
      ...(cards ? { cards } : {}),
      ...(lesson.soundscape ? { soundscape: lesson.soundscape } : {}),
      scenes,
      exercises
    };
  });

  app.post("/lessons/:lessonId/attempts", async (req, reply) => {
    const { lessonId } = req.params as { lessonId: string };
    const lesson = pathLessons(material.path).find((l) => l.id === lessonId);
    if (!lesson) return reply.code(404).send({ error: "lesson not found" });
    if (lessonUnlocked(progress.db, material.path, lessonId) !== true) {
      return reply.code(403).send({ error: "lesson locked" });
    }

    const body = AttemptRequest.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: "invalid attempt" });

    const exercise = lesson.exercises.find((e) => e.id === body.data.exerciseId);
    if (!exercise) return reply.code(404).send({ error: "exercise not in lesson" });

    touchStreak(progress.db, new Date());
    const result = gradeAnswer(progress.db, material.path, body.data.exerciseId, body.data.answer, new Date());
    if (!result) return reply.code(400).send({ error: "invalid answer" });

    // Accumulate XP: attempts carry their earned XP.
    const prev = getXp(progress.db);
    return reply.send({ ...result, xp: prev + result.xpEarned });
  });

  // Tries a program with the data of its example; nothing is graded or stored.
  app.post(
    "/exercises/:exerciseId/run",
    codeRoute,
    async (req, reply) => {
      const { exerciseId } = req.params as { exerciseId: string };
      const found = findExercise(material.path, exerciseId);
      if (found?.exercise.kind !== "write_code") return reply.code(404).send({ error: "exercise not found" });
      if (lessonUnlocked(progress.db, material.path, found.lesson.id) !== true) {
        return reply.code(403).send({ error: "lesson locked" });
      }
      const { tests } = found.exercise;
      // One with scenes opens a window, and that is played where it is seen.
      if (!tests) return reply.code(400).send({ error: "runs in the device" });
      const body = RunRequest.safeParse(req.body);
      if (!body.success) return reply.code(400).send({ error: "invalid code" });
      return runPseudocode(programLines(body.data.code), tests[0]!.inputs);
    }
  );

  app.post("/lessons/:lessonId/complete", async (req, reply) => {
    const { lessonId } = req.params as { lessonId: string };
    const lesson = pathLessons(material.path).find((l) => l.id === lessonId);
    if (!lesson) return reply.code(404).send({ error: "lesson not found" });
    if (lessonUnlocked(progress.db, material.path, lessonId) !== true) {
      return reply.code(403).send({ error: "lesson locked" });
    }
    const body = CompleteLessonRequest.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: "invalid body" });
    const result = completeLesson(progress.db, material.path, lessonId, new Date());
    if (!result) return reply.code(404).send({ error: "lesson not found" });
    return result;
  });

  app.get("/review", async () => ({ items: getReviewQueue(progress.db, material.path, new Date()) }));

  app.post("/review/attempts", async (req, reply) => {
    const body = ReviewAttemptRequest.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: "invalid body" });
    const graded = gradeReviewAttempt(
      progress.db,
      material.path,
      body.data.concept,
      body.data.exerciseId,
      body.data.answer,
      new Date()
    );
    if (!graded) return reply.code(404).send({ error: "concept not in review queue" });
    const updated = applyReviewAttempt(progress.db, body.data.concept, graded.correct, new Date());
    if (!updated) return reply.code(404).send({ error: "concept not in review queue" });
    return { ok: true, ...graded };
  });

  app.post("/stages/:stageId/exam", async (req, reply) => {
    const { stageId } = req.params as { stageId: string };
    const stageProgress = getStageProgress(progress.db, material.path, stageId);
    if (!stageProgress) return reply.code(404).send({ error: "stage not found" });
    if (!stageProgress.unlocked) {
      return reply.code(403).send({ error: "section locked" });
    }
    const body = ExamCreateRequest.safeParse(req.body ?? {});
    if (!body.success) return reply.code(400).send({ error: "invalid body" });
    const stageContent = material.path.stages.find((s) => s.id === stageId);
    if (!stageContent) return reply.code(404).send({ error: "stage not found" });

    let scope: ExamScope = "section";
    let coveredTopicIds = stageContent.topics.map((topic) => topic.id);
    let targetQuestionCount = EXAM_QUESTION_COUNT;
    const throughTopicId = body.data.throughTopicId;

    if (throughTopicId !== undefined) {
      const inStage = stageContent.topics.some((topic) => topic.id === throughTopicId);
      if (!inStage) {
        const inOtherStage = material.path.stages.some(
          (stage) =>
            stage.id !== stageId &&
            stage.topics.some((topic) => topic.id === throughTopicId)
        );
        if (inOtherStage) {
          return reply.code(400).send({ error: "topic not in section" });
        }
        return reply.code(404).send({ error: "topic not found" });
      }
      const range = partialExamCoveredTopics(
        stageProgress.topics.map((topic) => ({
          id: topic.topicId,
          completed: topic.completed
        })),
        throughTopicId
      );
      if (range.status === "empty") {
        return reply.code(409).send({ error: "topics already complete" });
      }
      if (range.status === "not_found") {
        return reply.code(404).send({ error: "topic not found" });
      }
      scope = "topics";
      coveredTopicIds = range.covered.map((topic) => topic.id);
      targetQuestionCount = partialExamQuestionCount(coveredTopicIds.length);
    } else if (stageProgress.completedLessons >= stageProgress.totalLessons) {
      return reply.code(409).send({ error: "section complete" });
    }

    const attempt = createOrResumeExam(progress.db, material.path, stageId, new Date(), {
      scope,
      topicIds: coveredTopicIds,
      targetQuestionCount,
      throughTopicId: throughTopicId ?? null
    });
    if (attempt.status === "conflict") {
      return reply.code(409).send(attempt.open);
    }
    return ExamCreateResponse.parse(attempt.response);
  });

  app.get("/exams/:examId", async (req, reply) => {
    const { examId } = req.params as { examId: string };
    const outcome = getExamState(progress.db, material.path, examId);
    if (outcome.status === "not_found") {
      return reply.code(404).send({ error: "exam not found" });
    }
    return outcome.state;
  });

  app.post("/exams/:examId/answers", async (req, reply) => {
    const { examId } = req.params as { examId: string };
    const body = ExamAnswerRequest.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: "invalid answer" });
    const outcome = answerExamQuestion(
      progress.db,
      material.path,
      examId,
      body.data.exerciseId,
      body.data.answer,
      new Date()
    );
    switch (outcome.status) {
      case "ok":
        return outcome.response;
      case "not_found":
        return reply.code(404).send({ error: "exam not found" });
      case "exercise_not_found":
        return reply.code(404).send({ error: "exercise not in exam" });
      case "not_current":
        return reply.code(409).send({ error: "not the current question" });
      case "finished":
        return reply.code(409).send({ error: "exam finished" });
      case "invalid_answer":
        return reply.code(400).send({ error: "invalid answer" });
    }
  });

  if (options.webDir) {
    await app.register(fastifyStatic, { root: options.webDir });
    // Screens have their own address, but there is a single page.
    app.setNotFoundHandler((req, reply) =>
      req.method === "GET" && req.headers.accept?.includes("text/html")
        ? reply.sendFile("index.html")
        : reply.code(404).send({ error: "not found" })
    );
  }

  return { app, db };
}

/** From the source, the window of Windows is for the one page that is being developed. */
export function sourceWindow(page: string | undefined): Pick<BuildOptions, "nativeWindow" | "windowPages"> {
  if (!page) return {};
  const port = /^http:\/\/(?:localhost|127\.0\.0\.1):([1-9]\d{0,4})$/.exec(page)?.[1];
  if (!port || Number(port) > 65_535) {
    throw new Error(`LEARN_NATIVE_WINDOW es la dirección de la app, como http://localhost:8081, y no ${JSON.stringify(page)}`);
  }
  return {
    nativeWindow: createNativeWindow({ script: join(import.meta.dirname, "../native/window.ps1") }),
    windowPages: [page]
  };
}

// CLI entry: build and listen when run directly (tsx watch src/server.ts).
const isMain = process.argv[1] && process.argv[1].replace(/\\/g, "/").endsWith("src/server.ts");
if (isMain) {
  const port = Number(process.env.PORT ?? 3000);
  const dbPath = process.env.DB_PATH ?? "data.db";
  // Whoever writes the content sees theirs, unless an address is given.
  const materialUrl = process.env.MATERIAL_URL;
  const { app } = await buildApp({
    dbPath,
    developerUnlocked: process.env.LEARN_DEVELOPER === "1",
    ...sourceWindow(process.env.LEARN_NATIVE_WINDOW),
    ...(materialUrl ? { materialUrl, materialDir: `${dbPath}-material` } : {})
  });
  await app.listen({ port, host: "0.0.0.0" });
  console.log(`learn API listening on http://localhost:${port}`);
}
