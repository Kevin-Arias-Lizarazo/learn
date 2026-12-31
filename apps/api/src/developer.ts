import { randomBytes } from "node:crypto";
import { rmSync } from "node:fs";
import type { FastifyInstance } from "fastify";
import {
  DeveloperGoRequest,
  DeveloperProgressRequest,
  pathLessons,
  stageLessons,
  type DeveloperResponse,
  type MaterialLesson,
  type MaterialPath,
  type MaterialStage
} from "@learn/shared";
import { clearDb, createDb, type Db } from "./db.js";
import { isDeveloperCode } from "./developer-code.js";
import {
  completeLesson,
  correctAnswer,
  getPath,
  getStageProgress,
  gradeAnswer,
  rememberOpened,
  stateGet,
  stateSet,
  touchStreak
} from "./learning.js";

export interface DeveloperOptions {
  real: Db;
  dbPath: string;
  /** Public key of the codes; without it the mode cannot be unlocked. */
  publicKey?: string;
  build: string;
  /** Unlocked without a code, only for this run. */
  unlocked?: boolean;
  now: () => Date;
  material: { readonly path: MaterialPath };
  /** Fits a progress to the material in use. */
  adapt: (db: Db) => void;
}

/** Mark of the real progress; nothing removes it. */
const UNLOCKED_KEY = "developer";
/** Kept in the test progress, so the real one never changes. */
const TESTING_KEY = "testing";

/** 16 characters from A-Z2-7. */
const newChallenge = () =>
  [...randomBytes(16)].map((byte) => "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"[byte & 31]).join("");

/**
 * The developer mode: which progress is in use, the real one or a separate one
 * that can be put at any phase.
 */
export function openDeveloper(options: DeveloperOptions) {
  const { real, dbPath, publicKey, build, now, material, adapt } = options;
  let test: Db | undefined;
  let testing = false;
  let challenge: string | undefined;

  function openAt(path: string): Db {
    const db = createDb(path);
    try {
      adapt(db);
    } catch (error) {
      db.close();
      throw error;
    }
    return db;
  }

  /** A damaged test progress starts again: it must never keep the real one from opening. */
  function openTest(): Db {
    if (dbPath === ":memory:") return openAt(dbPath);
    const file = `${dbPath}.test.db`;
    try {
      return openAt(file);
    } catch {
      try {
        for (const end of ["", "-wal", "-shm"]) rmSync(file + end, { recursive: true, force: true });
        return openAt(file);
      } catch {
        return openAt(":memory:");
      }
    }
  }
  adapt(real);
  if (options.unlocked || stateGet(real, UNLOCKED_KEY) !== null) {
    test = openTest();
    testing = stateGet(test, TESTING_KEY) === "1";
  }

  const state = (): DeveloperResponse => ({
    available: test !== undefined || publicKey !== undefined,
    unlocked: test !== undefined,
    testing
  });

  return {
    /** The progress in use. */
    get db(): Db {
      return test && testing ? test : real;
    },
    adapt() {
      adapt(real);
      if (test) adapt(test);
    },
    close: () => void test?.close(),

    addRoutes(app: FastifyInstance) {
      app.get("/developer", async (): Promise<DeveloperResponse> => {
        if (test || !publicKey) return state();
        challenge = newChallenge();
        return { ...state(), challenge };
      });

      app.post(
        "/developer/unlock",
        {
          // A body that cannot be read or is too big is one more wrong code.
          errorHandler: (error, _req, reply) =>
            error.statusCode ? reply.code(403).send({ error: "invalid code" }) : reply.send(error)
        },
        async (req, reply) => {
          const code = (req.body as { code?: unknown } | null | undefined)?.code;
          if (test || !publicKey || !challenge || !isDeveloperCode({ code, challenge, build, publicKey, now: now() })) {
            return reply.code(403).send({ error: "invalid code" });
          }
          challenge = undefined;
          const opened = openTest();
          stateSet(opened, TESTING_KEY, "0");
          stateSet(real, UNLOCKED_KEY, "1");
          test = opened;
          return state();
        }
      );

      app.post("/developer/go", async (req, reply) => {
        if (!test) return reply.code(403).send({ error: "locked" });
        const body = DeveloperGoRequest.safeParse(req.body);
        if (!body.success) return reply.code(400).send({ error: "invalid body" });
        if ("lessonId" in body.data) {
          const { lessonId } = body.data;
          if (!pathLessons(material.path).some((lesson) => lesson.id === lessonId)) {
            return reply.code(404).send({ error: "lesson not found" });
          }
          goTo(test, material.path, lessonId, now());
        } else {
          const { stageId } = body.data;
          const stage = material.path.stages.find((item) => item.id === stageId);
          if (!stage) return reply.code(404).send({ error: "stage not found" });
          finishStage(test, material.path, stage, now());
        }
        testing = true;
        return state();
      });

      app.post("/developer/progress", async (req, reply) => {
        if (!test) return reply.code(403).send({ error: "locked" });
        const body = DeveloperProgressRequest.safeParse(req.body);
        if (!body.success) return reply.code(400).send({ error: "invalid body" });
        stateSet(test, TESTING_KEY, body.data.testing ? "1" : "0");
        testing = body.data.testing;
        return state();
      });
    }
  };
}

/** Every phase of the sections that this one needs, in order. */
function lessonsNeeded(path: MaterialPath, stage: MaterialStage): MaterialLesson[] {
  const byId = new Map(path.stages.map((stage) => [stage.id, stage]));
  const needed = new Set<string>();
  const need = (stageId: string) => {
    for (const id of byId.get(stageId)!.dependsOn) {
      if (needed.has(id)) continue;
      need(id);
      needed.add(id);
    }
  };
  need(stage.id);
  return [...needed].flatMap((id) => stageLessons(byId.get(id)!));
}

/** Leaves a phase as the next one to play. */
function goTo(db: Db, path: MaterialPath, lessonId: string, now: Date): void {
  const stage = path.stages.find((item) => stageLessons(item).some((lesson) => lesson.id === lessonId))!;
  const own = stageLessons(stage);
  const before = own.slice(0, own.findIndex((lesson) => lesson.id === lessonId));
  playAgain(db, path, [...lessonsNeeded(path, stage), ...before], now, () => {
    for (const { lessons } of getPath(db, path).stages) {
      const index = lessons.findIndex((lesson) => lesson.lessonId === lessonId);
      if (index < 0) continue;
      const next = lessons[index + 1];
      if (!lessons[index]!.unlocked || lessons[index]!.completed || next?.unlocked) {
        throw new Error(`Could not go to ${lessonId}`);
      }
    }
  });
}

/** Leaves a whole section completed. */
function finishStage(db: Db, path: MaterialPath, stage: MaterialStage, now: Date): void {
  playAgain(db, path, [...lessonsNeeded(path, stage), ...stageLessons(stage)], now, () => {
    const { completedLessons, totalLessons } = getStageProgress(db, path, stage.id)!;
    if (completedLessons < totalLessons) throw new Error(`Could not finish ${stage.id}`);
  });
}

/** Starts the test progress again and plays these phases perfectly; all or nothing. */
function playAgain(db: Db, path: MaterialPath, lessons: MaterialLesson[], now: Date, verify: () => void): void {
  db.transaction(() => {
    clearDb(db);
    // As in a new progress, before anything is played.
    rememberOpened(db, path);
    for (const lesson of lessons) {
      for (const exercise of lesson.exercises) {
        touchStreak(db, now);
        gradeAnswer(db, path, exercise.id, correctAnswer(exercise), now);
      }
      completeLesson(db, path, lesson.id, now);
    }
    verify();
    stateSet(db, TESTING_KEY, "1");
  })();
}
