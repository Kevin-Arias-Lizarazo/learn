import { Db } from "./db.js";
import {
  Answer,
  Exercise,
  Lesson,
  LessonProgress,
  PathResponse,
  StageProgress,
  GradeResult,
  ReviewItem,
  ClientExercise,
  xpForExercise,
  lessonCompleted,
  computeLessonUnlock,
  computeStageUnlock,
  applyReview,
  isDue,
  sortDue,
  SrsState
} from "@learn/shared";
import { LEARN_PATH, PLANNED_STAGES, CONTENT_VERSION } from "@learn/content";

/** Client-facing exercise shape: answer fields stripped, order shuffled. */
export function stripExercise(exercise: Exercise): ClientExercise {
  if (exercise.kind === "mc") {
    const { correctIndex: _correctIndex, requires: _requires, ...rest } = exercise;
    return rest;
  }
  if (exercise.kind === "fill_blank") {
    const { blanks, requires: _requires, ...rest } = exercise;
    return { ...rest, blanks: blanks.map(({ correctIndex: _correctIndex, ...b }) => b) };
  }
  if (exercise.kind === "predict_output") {
    const { acceptedOutputs: _acceptedOutputs, requires: _requires, ...rest } = exercise;
    return rest;
  }
  // order_steps: the stored order IS the answer; send shuffled steps.
  const { requires: _requires, steps: storedSteps, ...rest } = exercise;
  const steps = [...storedSteps];
  for (let i = steps.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [steps[i], steps[j]] = [steps[j]!, steps[i]!];
  }
  return { ...rest, steps };
}

/**
 * Learning service: grading, progression and SRS on top of content + SQLite.
 * Correct answers never leave this module: clients get explanations and
 * verdicts, never `correctIndex` or accepted outputs.
 */

const USER = "local";
const DAY_MS = 24 * 60 * 60 * 1000;

function todayIso(now: Date): string {
  return now.toISOString().slice(0, 10);
}

function stateGet(db: Db, key: string): string | null {
  const row = db.prepare("SELECT value FROM state WHERE key = ?").get(key) as
    | { value: string }
    | undefined;
  return row?.value ?? null;
}

function stateSet(db: Db, key: string, value: string): void {
  db.prepare(
    "INSERT INTO state (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
  ).run(key, value);
}

export function getXp(db: Db): number {
  return Number(stateGet(db, "xp") ?? 0);
}

export function getStreak(db: Db): number {
  return Number(stateGet(db, "streakDays") ?? 0);
}

/** Total exercises in the whole path, to compute best scores consistently. */
export function lessonExerciseCount(lesson: Lesson): number {
  return lesson.exercises.length;
}

function findExercise(exerciseId: string): { exercise: Exercise; lesson: Lesson } | null {
  for (const stage of LEARN_PATH.stages) {
    for (const lesson of stage.lessons) {
      for (const exercise of lesson.exercises) {
        if (exercise.id === exerciseId) return { exercise, lesson };
      }
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Grading
// ---------------------------------------------------------------------------

/** Pure correctness check for one exercise against a typed answer. */
function isAnswerCorrect(
  exercise: Exercise,
  answer: Answer
): boolean {
  switch (exercise.kind) {
    case "mc":
      return answer.kind === "mc" && answer.selectedIndex === exercise.correctIndex;
    case "fill_blank":
      return (
        answer.kind === "fill_blank" &&
        answer.selectedIndices.length === exercise.blanks.length &&
        exercise.blanks.every((blank, i) => answer.selectedIndices[i] === blank.correctIndex)
      );
    case "order_steps":
      // The answer is the chosen sequence of step TEXTS (steps arrive
      // shuffled to the client, so indices would be meaningless there).
      return (
        answer.kind === "order_steps" &&
        answer.steps != null &&
        answer.steps.length === exercise.steps.length &&
        answer.steps.every((step, position) => step === exercise.steps[position])
      );
    case "predict_output":
      return (
        answer.kind === "predict_output" &&
        exercise.acceptedOutputs.some(
          (accepted) => accepted.trim().toLowerCase() === answer.output.trim().toLowerCase()
        )
      );
  }
}

/** Parse an answer against the exercise's kind; null when the shape mismatches. */
function parseAnswer(exercise: Exercise, rawAnswer: unknown): Answer | null {
  const parsed = Answer.safeParse({ kind: exercise.kind, exerciseId: exercise.id, ...(rawAnswer as object) });
  return parsed.success ? parsed.data : null;
}

export function gradeAnswer(
  db: Db,
  exerciseId: string,
  rawAnswer: unknown,
  now: Date
): GradeResult | null {
  const found = findExercise(exerciseId);
  if (!found) return null;
  const { exercise } = found;
  const answer = parseAnswer(exercise, rawAnswer);
  if (!answer) return null;
  const correct = isAnswerCorrect(exercise, answer);

  // Attempts bookkeeping (first-attempt detection for XP).
  const attemptRow = db
    .prepare("SELECT attempt_count, correct_count FROM exercise_attempts WHERE user_id = ? AND exercise_id = ?")
    .get(USER, exerciseId) as { attempt_count: number; correct_count: number } | undefined;
  const attemptCount = (attemptRow?.attempt_count ?? 0) + 1;
  const correctCount = (attemptRow?.correct_count ?? 0) + (correct ? 1 : 0);
  db.prepare(
    `INSERT INTO exercise_attempts (user_id, exercise_id, attempt_count, correct_count)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(user_id, exercise_id) DO UPDATE SET
       attempt_count = excluded.attempt_count, correct_count = excluded.correct_count`
  ).run(USER, exerciseId, attemptCount, correctCount);

  const xp = xpForExercise(correct, attemptCount === 1);

  // SRS: wrong answer enqueues the concept for review; right answer on a
  // queued concept advances it.
  const queued = db
    .prepare("SELECT concept, level, due_at FROM review_queue WHERE user_id = ? AND concept = ?")
    .get(USER, exercise.concept) as { concept: string; level: number; due_at: string } | undefined;
  if (!correct) {
    const next = applyReview({ concept: exercise.concept, level: queued?.level ?? 0 }, false, now)!;
    // A failed concept is reviewable immediately: the same-session review
    // loop (lesson -> review) must offer it now, not tomorrow.
    db.prepare(
      `INSERT INTO review_queue (user_id, concept, level, due_at) VALUES (?, ?, ?, ?)
       ON CONFLICT(user_id, concept) DO UPDATE SET level = excluded.level, due_at = excluded.due_at`
    ).run(USER, exercise.concept, next.level, now.toISOString());
  } else if (queued) {
    const next = applyReview({ concept: queued.concept, level: queued.level }, true, now);
    if (next === null) {
      db.prepare("DELETE FROM review_queue WHERE user_id = ? AND concept = ?").run(USER, exercise.concept);
    } else {
      db.prepare("UPDATE review_queue SET level = ?, due_at = ? WHERE user_id = ? AND concept = ?")
        .run(next.level, next.dueAt, USER, exercise.concept);
    }
  }

  if (xp > 0) {
    const prevXp = getXp(db);
    stateSet(db, "xp", String(prevXp + xp));
  }

  return { exerciseId, correct, explanation: exercise.explanation, concept: exercise.concept, xpEarned: xp };
}

// ---------------------------------------------------------------------------
// Progress / path
// ---------------------------------------------------------------------------

function lessonProgressFromDb(db: Db, lesson: Lesson, unlocked: boolean): LessonProgress {
  const row = db
    .prepare("SELECT completed, best_score FROM lesson_progress WHERE user_id = ? AND lesson_id = ?")
    .get(USER, lesson.id) as { completed: number; best_score: number } | undefined;
  return {
    lessonId: lesson.id,
    title: lesson.title,
    unlocked,
    completed: (row?.completed ?? 0) === 1,
    bestScore: row?.best_score ?? 0,
    totalExercises: lesson.exercises.length
  };
}

export function getPath(db: Db): PathResponse {
  const xp = getXp(db);
  const stageRows = LEARN_PATH.stages.map((stage) => {
    const lessonRows = stage.lessons.map((lesson) =>
      db
        .prepare("SELECT completed, best_score FROM lesson_progress WHERE user_id = ? AND lesson_id = ?")
        .get(USER, lesson.id) as { completed: number; best_score: number } | undefined
    );
    const previews: LessonProgress[] = stage.lessons.map((lesson, i) => ({
      lessonId: lesson.id,
      title: lesson.title,
      unlocked: false,
      completed: (lessonRows[i]?.completed ?? 0) === 1,
      bestScore: lessonRows[i]?.best_score ?? 0,
      totalExercises: lesson.exercises.length
    }));
    return { stage, previews };
  });

  const stageProgresses: StageProgress[] = stageRows.map(({ stage, previews }) => ({
    stageId: stage.id,
    title: stage.title,
    description: stage.description,
    dependsOn: stage.dependsOn,
    unlocked: false,
    lessons: previews
  }));
  const stageUnlocks = computeStageUnlock(stageProgresses);

  const stages: StageProgress[] = stageRows.map(({ stage, previews }, i) => {
    const unlocked = stageUnlocks[i] ?? false;
    const unlockFlags = computeLessonUnlock(unlocked, previews);
    return {
      ...stageProgresses[i]!,
      unlocked,
      lessons: previews.map((p, j) => ({ ...p, unlocked: unlockFlags[j] ?? false }))
    };
  });

  return {
    contentVersion: CONTENT_VERSION,
    xp,
    streakDays: getStreak(db),
    stages,
    planned: PLANNED_STAGES
  };
}

/** Mark the streak for today (called when a lesson attempt happens). */
export function touchStreak(db: Db, now: Date): void {
  const lastDay = stateGet(db, "lastActiveDay");
  const today = todayIso(now);
  const current = Number(stateGet(db, "streakDays") ?? 0);
  const next = computeStreakFromRules(current, lastDay, today);
  stateSet(db, "streakDays", String(next));
  stateSet(db, "lastActiveDay", today);
}

function computeStreakFromRules(current: number, lastDay: string | null, today: string): number {
  if (lastDay === null) return 1;
  if (lastDay === today) return current;
  const gapDays = Math.round((new Date(`${today}T00:00:00Z`).getTime() - new Date(`${lastDay}T00:00:00Z`).getTime()) / DAY_MS);
  return gapDays === 1 ? current + 1 : 1;
}

export function completeLesson(
  db: Db,
  lessonId: string,
  now: Date
): {
  completed: boolean;
  lessonCompleted: boolean;
  passingThreshold: number;
  xpEarned: number;
  xp: number;
  unlockedLessonId: string | null;
} | null {
  const lesson = LEARN_PATH.stages.flatMap((s) => s.lessons).find((l) => l.id === lessonId);
  if (!lesson) return null;

  // Server-derived correct count: exercises of this lesson whose attempts
  // recorded at least one correct answer during this run.
  const rows = db
    .prepare(
      `SELECT exercise_id, correct_count FROM exercise_attempts
       WHERE user_id = ? AND exercise_id IN (${lesson.exercises.map(() => "?").join(",")})`
    )
    .all(USER, ...lesson.exercises.map((e) => e.id)) as { exercise_id: string; correct_count: number }[];
  const solvedIds = new Set(rows.filter((r) => r.correct_count > 0).map((r) => r.exercise_id));
  const correctCount = lesson.exercises.filter((e) => solvedIds.has(e.id)).length;
  const total = lesson.exercises.length;

  const done = lessonCompleted(correctCount, total);
  const xp = getXp(db);

  if (done) {
    db.prepare(
      `INSERT INTO lesson_progress (user_id, lesson_id, completed, best_score) VALUES (?, ?, 1, ?)
       ON CONFLICT(user_id, lesson_id) DO UPDATE SET completed = 1, best_score = MAX(best_score, excluded.best_score)`
    ).run(USER, lessonId, correctCount);
  }

  // Next lesson unlocked by this completion.
  let unlockedLessonId: string | null = null;
  if (done) {
    outer: for (const stage of LEARN_PATH.stages) {
      for (let i = 0; i < stage.lessons.length; i++) {
        if (stage.lessons[i]!.id === lessonId) {
          const next = stage.lessons[i + 1];
          if (next) unlockedLessonId = next.id;
          break outer;
        }
      }
    }
  }

  return {
    completed: true,
    lessonCompleted: done,
    passingThreshold: 70,
    xpEarned: correctCount * 10,
    xp,
    unlockedLessonId
  };
}

// ---------------------------------------------------------------------------
// Review queue
// ---------------------------------------------------------------------------

/** A due concept gets a fresh exercise of the same concept from content. */
export function getReviewQueue(db: Db, now: Date, limit = 10): ReviewItem[] {
  const rows = db
    .prepare("SELECT concept, level, due_at FROM review_queue WHERE user_id = ?")
    .all(USER) as { concept: string; level: number; due_at: string }[];
  const states: SrsState[] = rows.map((r) => ({ concept: r.concept, level: r.level, dueAt: r.due_at }));
  const due = sortDue(states.filter((s) => isDue(s, now))).slice(0, limit);

  const items: ReviewItem[] = [];
  for (const state of due) {
    const exercise = LEARN_PATH.stages
      .flatMap((s) => s.lessons)
      .flatMap((l) => l.exercises)
      .find((e) => e.concept === state.concept);
    if (exercise) {
      items.push({ concept: state.concept, dueAt: state.dueAt, exercise: stripExercise(exercise) });
    }
  }
  return items;
}

/** Grade a review attempt server-side; no XP or attempt bookkeeping. */
export function gradeReviewAttempt(
  db: Db,
  concept: string,
  exerciseId: string,
  rawAnswer: unknown,
  now: Date
): { correct: boolean } | null {
  const queued = db
    .prepare("SELECT concept, level, due_at FROM review_queue WHERE user_id = ? AND concept = ?")
    .get(USER, concept) as { concept: string; level: number; due_at: string } | undefined;
  if (!queued) return null;
  const exercise = LEARN_PATH.stages
    .flatMap((s) => s.lessons)
    .flatMap((l) => l.exercises)
    .find((e) => e.id === exerciseId && e.concept === concept);
  if (!exercise) return null;
  const answer = parseAnswer(exercise, rawAnswer);
  if (!answer) return null;
  return { correct: isAnswerCorrect(exercise, answer) };
}

export function applyReviewAttempt(db: Db, concept: string, correct: boolean, now: Date): boolean {
  const queued = db
    .prepare("SELECT concept, level, due_at FROM review_queue WHERE user_id = ? AND concept = ?")
    .get(USER, concept) as { concept: string; level: number; due_at: string } | undefined;
  if (!queued) return false;
  const next = applyReview({ concept: queued.concept, level: queued.level }, correct, now);
  if (next === null) {
    db.prepare("DELETE FROM review_queue WHERE user_id = ? AND concept = ?").run(USER, concept);
  } else {
    db.prepare("UPDATE review_queue SET level = ?, due_at = ? WHERE user_id = ? AND concept = ?")
      .run(next.level, next.dueAt, USER, concept);
  }
  return true;
}
