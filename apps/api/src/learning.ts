import { Db } from "./db.js";
import {
  Answer,
  Exercise,
  LessonProgress,
  MaterialLesson,
  MaterialPath,
  TopicProgress,
  PathResponse,
  StageProgress,
  GradeResult,
  ReviewItem,
  ClientExercise,
  xpForExercise,
  lessonCompleted,
  computeLessonUnlock,
  computeTopicUnlock,
  computeStageUnlock,
  applyReview,
  isDue,
  sortDue,
  SrsState,
  stageLessons,
  pathLessons,
  EXAM_QUESTION_COUNT,
  checkWritten,
  programLines,
  ProgramGrade,
  examMaxMistakes,
  LESSON_PASSING_THRESHOLD
} from "@learn/shared";
import { PLANNED_STAGES } from "@learn/content";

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
  if (exercise.kind === "write_code") {
    const { id, kind, prompt, starter, mustUse, avoid, tests, scenes } = exercise;
    return {
      id,
      kind,
      prompt,
      ...(starter && { starter }),
      ...(mustUse && { mustUse }),
      ...(avoid && { avoid }),
      example: (scenes ?? tests)![0]!
    };
  }
  // order_steps: the stored order IS the answer; send shuffled steps and
  // never serve them already in the correct order.
  const { requires: _requires, steps: storedSteps, ...rest } = exercise;
  const steps = [...storedSteps];
  for (let i = steps.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [steps[i], steps[j]] = [steps[j]!, steps[i]!];
  }
  if (steps.length > 1 && steps.every((step, i) => step === storedSteps[i])) {
    [steps[0], steps[1]] = [steps[1]!, steps[0]!];
  }
  return { ...rest, steps };
}

/**
 * Learning service: grading, progression and SRS on top of content + SQLite.
 * Correct answers never leave this module: clients get explanations and
 * verdicts, never `correctIndex` or accepted outputs.
 */

export const USER = "local";
const DAY_MS = 24 * 60 * 60 * 1000;

function todayIso(now: Date): string {
  return now.toISOString().slice(0, 10);
}

export function stateGet(db: Db, key: string): string | null {
  const row = db.prepare("SELECT value FROM state WHERE key = ?").get(key) as
    | { value: string }
    | undefined;
  return row?.value ?? null;
}

export function stateSet(db: Db, key: string, value: string): void {
  db.prepare(
    "INSERT INTO state (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
  ).run(key, value);
}

export function getXp(db: Db): number {
  return Number(stateGet(db, "xp") ?? 0);
}

export function addXp(db: Db, amount: number): void {
  if (amount <= 0) return;
  stateSet(db, "xp", String(getXp(db) + amount));
}

export function getStreak(db: Db): number {
  return Number(stateGet(db, "streakDays") ?? 0);
}

/** Total exercises in the whole path, to compute best scores consistently. */
export function lessonExerciseCount(lesson: MaterialLesson): number {
  return lesson.exercises.length;
}

export function findExercise(
  path: MaterialPath,
  exerciseId: string
): { exercise: Exercise; lesson: MaterialLesson } | null {
  for (const lesson of pathLessons(path)) {
    for (const exercise of lesson.exercises) {
      if (exercise.id === exerciseId) return { exercise, lesson };
    }
  }
  return null;
}

/** Number of questions in one exam attempt for a section. */
export function examQuestionCount(path: MaterialPath, stageId: string): number {
  const stage = path.stages.find((s) => s.id === stageId);
  if (!stage) return 0;
  const pool = stageLessons(stage).flatMap((lesson) => lesson.exercises);
  return Math.min(EXAM_QUESTION_COUNT, pool.length);
}

// ---------------------------------------------------------------------------
// Grading
// ---------------------------------------------------------------------------

/** Whether an answer is right; the grade of a program also tells why not. */
export function checkAnswer(exercise: Exercise, answer: Answer): { correct: boolean } & ProgramGrade {
  if (exercise.kind !== "write_code") return { correct: isAnswerCorrect(exercise, answer) };
  if (answer.kind !== "write_code") return { correct: false };
  const failure = checkWritten(programLines(answer.code), exercise);
  return { correct: !failure, solution: exercise.solution, ...(failure && { failure }) };
}

/** Pure correctness check for one exercise against a typed answer. */
export function isAnswerCorrect(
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
    case "write_code":
      return checkAnswer(exercise, answer).correct;
  }
}

/** What a learner who knows it would answer. */
export function correctAnswer(exercise: Exercise): object {
  switch (exercise.kind) {
    case "mc":
      return { selectedIndex: exercise.correctIndex };
    case "fill_blank":
      return { selectedIndices: exercise.blanks.map((blank) => blank.correctIndex) };
    case "order_steps":
      return { steps: exercise.steps };
    case "predict_output":
      return { output: exercise.acceptedOutputs[0] };
    case "write_code":
      return { code: exercise.solution.join("\n") };
  }
}

/** Parse an answer against the exercise's kind; null when the shape mismatches. */
export function parseAnswer(exercise: Exercise, rawAnswer: unknown): Answer | null {
  const parsed = Answer.safeParse({ kind: exercise.kind, exerciseId: exercise.id, ...(rawAnswer as object) });
  return parsed.success ? parsed.data : null;
}

export function gradeAnswer(
  db: Db,
  path: MaterialPath,
  exerciseId: string,
  rawAnswer: unknown,
  now: Date
): GradeResult | null {
  const found = findExercise(path, exerciseId);
  if (!found) return null;
  const { exercise } = found;
  const answer = parseAnswer(exercise, rawAnswer);
  if (!answer) return null;
  const { correct, ...grade } = checkAnswer(exercise, answer);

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
  const runXpKey = `lessonRunXp:${found.lesson.id}`;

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
    addXp(db, xp);
    stateSet(db, runXpKey, String(Number(stateGet(db, runXpKey) ?? 0) + xp));
  }

  return { exerciseId, correct, explanation: exercise.explanation, concept: exercise.concept, xpEarned: xp, ...grade };
}

// ---------------------------------------------------------------------------
// Progress / path
// ---------------------------------------------------------------------------

interface LessonRow {
  lesson_id: string;
  completed: number;
  best_score: number;
  skipped: number;
}

/** Saved phases by id, read at once: the path has hundreds. */
function lessonRows(db: Db): Map<string, LessonRow> {
  const rows = db
    .prepare("SELECT lesson_id, completed, best_score, skipped FROM lesson_progress WHERE user_id = ?")
    .all(USER) as LessonRow[];
  return new Map(rows.map((row) => [row.lesson_id, row]));
}

function lessonProgress(
  row: LessonRow | undefined,
  lesson: MaterialLesson,
  unlocked: boolean
): LessonProgress {
  return {
    lessonId: lesson.id,
    title: lesson.title,
    unlocked,
    completed: (row?.completed ?? 0) === 1,
    skipped: (row?.skipped ?? 0) === 1,
    bestScore: row?.best_score ?? 0,
    totalExercises: lesson.exercises.length
  };
}

interface StageExamRow {
  result: string | null;
}

function getStageExamResults(db: Db, stageId: string): { passed: boolean; percent: number }[] {
  const rows = db
    .prepare(
      "SELECT result FROM exam_attempts WHERE user_id = ? AND stage_id = ? AND status <> 'open' AND result IS NOT NULL"
    )
    .all(USER, stageId) as StageExamRow[];
  const results: { passed: boolean; percent: number }[] = [];
  for (const row of rows) {
    try {
      const parsed = JSON.parse(row.result!) as {
        passed?: unknown;
        percent?: unknown;
        scope?: unknown;
      };
      // A partial exam pass skips topics, not the whole section exam: only a
      // section-scoped pass (or a legacy result without scope) marks it passed.
      const scope = parsed.scope === "topics" ? "topics" : "section";
      results.push({
        passed: parsed.passed === true && scope === "section",
        percent: typeof parsed.percent === "number" ? parsed.percent : 0
      });
    } catch {
      // Ignore unreadable legacy rows; they cannot mark anything passed.
    }
  }
  return results;
}

function hasOpenExamAttempt(db: Db, stageId: string): boolean {
  const row = db
    .prepare(
      "SELECT 1 AS open FROM exam_attempts WHERE user_id = ? AND stage_id = ? AND status = 'open' LIMIT 1"
    )
    .get(USER, stageId) as { open: number } | undefined;
  return row !== undefined;
}

/** Key of what the learner already had open; see `rememberOpened`. */
const OPENED_KEY = "opened";

export function openedIds(db: Db): Set<string> {
  return new Set(JSON.parse(stateGet(db, OPENED_KEY) ?? "[]") as string[]);
}

/**
 * Saves every section, topic, phase and project that is open, so new material
 * never closes it. A project opens when its section is finished. Called whenever
 * something can open: when the material in use changes and when phases are
 * completed.
 */
export function rememberOpened(db: Db, path: MaterialPath): void {
  const opened = openedIds(db);
  for (const stage of getPath(db, path).stages) {
    if (stage.unlocked) opened.add(`stage:${stage.stageId}`);
    for (const topic of stage.topics) {
      if (topic.unlocked) opened.add(`topic:${topic.topicId}`);
      for (const lesson of topic.lessons) {
        if (lesson.unlocked) opened.add(`lesson:${lesson.lessonId}`);
      }
    }
    if (stage.completedLessons < stage.totalLessons) continue;
    for (const project of path.projects) {
      if (project.stageId === stage.stageId) opened.add(`project:${project.id}`);
    }
  }
  stateSet(db, OPENED_KEY, JSON.stringify([...opened]));
}

export function getPath(db: Db, path: MaterialPath): PathResponse {
  const xp = getXp(db);
  const opened = openedIds(db);
  const saved = lessonRows(db);
  const anyCompleted = (lessons: LessonProgress[]) => lessons.some((lesson) => lesson.completed);
  const stageRows = path.stages.map((stage) => {
    const topics = stage.topics.map((topic) => ({
      topic,
      lessons: topic.lessons.map((lesson) =>
        lessonProgress(saved.get(lesson.id), lesson, false)
      )
    }));
    const flatLessons = topics.flatMap((t) => t.lessons);
    return { stage, topics, flatLessons };
  });

  const stageProgresses: StageProgress[] = stageRows.map(
    ({ stage, flatLessons }) => {
      const completedLessons = flatLessons.filter((lesson) => lesson.completed).length;
      return {
        stageId: stage.id,
        title: stage.title,
        description: stage.description,
        dependsOn: stage.dependsOn,
        unlocked: false,
        completedLessons,
        totalLessons: flatLessons.length,
        exam: {
          available: false,
          passed: false,
          questionCount: examQuestionCount(path, stage.id),
          maxMistakes: examMaxMistakes(examQuestionCount(path, stage.id)),
          bestPercent: 0,
          openAttempt: false
        },
        topics: [],
        lessons: flatLessons
      };
    }
  );
  const stageUnlocks = computeStageUnlock(stageProgresses);

  const stages: StageProgress[] = stageRows.map(({ stage, topics, flatLessons }, i) => {
    const unlocked =
      (stageUnlocks[i] ?? false) || opened.has(`stage:${stage.id}`) || anyCompleted(flatLessons);
    const topicUnlocks = computeTopicUnlock(
      unlocked,
      topics.map((topicData) => ({ lessons: topicData.lessons }))
    );
    const topicProgresses: TopicProgress[] = topics.map((topicData, ti) => {
      const topicUnlocked =
        (topicUnlocks[ti] ?? false) ||
        opened.has(`topic:${topicData.topic.id}`) ||
        anyCompleted(topicData.lessons);
      const lessonUnlocks = computeLessonUnlock(topicUnlocked, topicData.lessons);
      const lessons = topicData.lessons.map((progress, li) => ({
        ...progress,
        unlocked:
          (lessonUnlocks[li] ?? false) || opened.has(`lesson:${progress.lessonId}`) || progress.completed
      }));
      const completedLessons = lessons.filter((lesson) => lesson.completed).length;
      return {
        topicId: topicData.topic.id,
        title: topicData.topic.title,
        description: topicData.topic.description,
        unlocked: topicUnlocked,
        completed: lessons.length > 0 && completedLessons === lessons.length,
        completedLessons,
        totalLessons: lessons.length,
        lessons
      };
    });
    const lessons = topicProgresses.flatMap((topic) => topic.lessons);
    const completedLessons = lessons.filter((lesson) => lesson.completed).length;
    const totalLessons = lessons.length;
    const questionCount = examQuestionCount(path, stage.id);
    const examResults = getStageExamResults(db, stage.id);
    const passed = examResults.some((result) => result.passed);
    const bestPercent = examResults.reduce(
      (best, result) => Math.max(best, result.percent),
      0
    );
    return {
      ...stageProgresses[i]!,
      unlocked,
      completedLessons,
      totalLessons,
      exam: {
        available: unlocked && completedLessons < totalLessons,
        passed,
        questionCount,
        maxMistakes: examMaxMistakes(questionCount),
        bestPercent,
        openAttempt: hasOpenExamAttempt(db, stage.id)
      },
      topics: topicProgresses,
      lessons
    };
  });

  return {
    contentVersion: path.version,
    xp,
    streakDays: getStreak(db),
    stages,
    planned: PLANNED_STAGES
  };
}

/** Unlock state of a phase, or null when the lesson id is unknown. */
export function lessonUnlocked(db: Db, path: MaterialPath, lessonId: string): boolean | null {
  for (const stage of getPath(db, path).stages) {
    for (const lesson of stage.lessons) {
      if (lesson.lessonId === lessonId) return lesson.unlocked;
    }
  }
  return null;
}

/** Path progress for one stage, or null when the stage id is unknown. */
export function getStageProgress(db: Db, path: MaterialPath, stageId: string): StageProgress | null {
  return getPath(db, path).stages.find((stage) => stage.stageId === stageId) ?? null;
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
  path: MaterialPath,
  lessonId: string,
  _now: Date
): {
  completed: boolean;
  lessonCompleted: boolean;
  passingThreshold: number;
  xpEarned: number;
  xp: number;
  unlockedLessonId: string | null;
} | null {
  const lesson = pathLessons(path).find((l) => l.id === lessonId);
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
  const runXpKey = `lessonRunXp:${lessonId}`;
  // XP actually earned during this run (attempts award XP immediately; a
  // replay that earned nothing reports 0 instead of correctCount * 10).
  const xpEarned = Number(stateGet(db, runXpKey) ?? 0);

  const apply = db.transaction(() => {
    if (done) {
      db.prepare(
        `INSERT INTO lesson_progress (user_id, lesson_id, completed, best_score) VALUES (?, ?, 1, ?)
         ON CONFLICT(user_id, lesson_id) DO UPDATE SET completed = 1, best_score = MAX(best_score, excluded.best_score)`
      ).run(USER, lessonId, correctCount);
    }
    stateSet(db, runXpKey, "0");
    if (done) rememberOpened(db, path);
  });
  apply();

  // Next phase unlocked by this completion.
  let unlockedLessonId: string | null = null;
  if (done) {
    outer: for (const stage of path.stages) {
      const lessons = stageLessons(stage);
      for (let i = 0; i < lessons.length; i++) {
        if (lessons[i]!.id === lessonId) {
          const next = lessons[i + 1];
          if (next) unlockedLessonId = next.id;
          break outer;
        }
      }
    }
  }

  return {
    completed: true,
    lessonCompleted: done,
    passingThreshold: LESSON_PASSING_THRESHOLD,
    xpEarned,
    xp,
    unlockedLessonId
  };
}

// ---------------------------------------------------------------------------
// Review queue
// ---------------------------------------------------------------------------

/** A due concept gets a fresh exercise of the same concept from content. */
export function getReviewQueue(db: Db, path: MaterialPath, now: Date, limit = 10): ReviewItem[] {
  const rows = db
    .prepare("SELECT concept, level, due_at FROM review_queue WHERE user_id = ?")
    .all(USER) as { concept: string; level: number; due_at: string }[];
  const states: SrsState[] = rows.map((r) => ({ concept: r.concept, level: r.level, dueAt: r.due_at }));
  const due = sortDue(states.filter((s) => isDue(s, now)));

  const items: ReviewItem[] = [];
  for (const state of due) {
    // Counted here: concepts that left the material must not fill the queue.
    if (items.length === limit) break;
    const exercise = pathLessons(path)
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
  path: MaterialPath,
  concept: string,
  exerciseId: string,
  rawAnswer: unknown,
  now: Date
): ({ correct: boolean } & ProgramGrade) | null {
  const queued = db
    .prepare("SELECT concept, level, due_at FROM review_queue WHERE user_id = ? AND concept = ?")
    .get(USER, concept) as { concept: string; level: number; due_at: string } | undefined;
  if (!queued) return null;
  const exercise = pathLessons(path)
    .flatMap((l) => l.exercises)
    .find((e) => e.id === exerciseId && e.concept === concept);
  if (!exercise) return null;
  const answer = parseAnswer(exercise, rawAnswer);
  if (!answer) return null;
  return checkAnswer(exercise, answer);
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
