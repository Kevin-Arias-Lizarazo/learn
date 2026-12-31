/**
 * Progression engine: pure rules for XP, lesson completion, unlocking and streaks.
 * No I/O: the API applies these rules and persists the results.
 */
import type { LessonProgress, StageProgress } from "./protocol.js";

/** Percentage of correct answers a lesson run needs to mark it completed. */
export const LESSON_PASSING_THRESHOLD = 70;

export const XP_PER_EXERCISE_FIRST_TRY = 10;
export const XP_PER_EXERCISE_RETRY = 3;

/** Section exam rules: 40 questions sampled evenly over topics. */
export const EXAM_QUESTION_COUNT = 40;
/** Fixed XP reward for solving a project, given once per project. */
export const PROJECT_XP = 100;
/** Fixed XP reward for passing a section exam, given once per section. */
export const EXAM_PASS_XP = 200;
/** Partial exam: 10 questions per covered topic, capped at 40. */
export const EXAM_PARTIAL_QUESTIONS_PER_TOPIC = 10;
/** Partial exam reward: 20 XP per topic skipped, given once. */
export const EXAM_PARTIAL_XP_PER_TOPIC = 20;

/**
 * Mistakes allowed in an exam: floor(total * 0.2). One more mistake than
 * this ends the attempt immediately as failed (9th mistake out of 40).
 */
export function examMaxMistakes(questionCount: number): number {
  if (questionCount <= 0) return 0;
  return Math.floor(questionCount * 0.2);
}

/** Number of questions for a partial exam covering `topicCount` topics. */
export function partialExamQuestionCount(topicCount: number): number {
  if (topicCount <= 0) return 0;
  return Math.min(EXAM_QUESTION_COUNT, topicCount * EXAM_PARTIAL_QUESTIONS_PER_TOPIC);
}

/** XP reward for a partial exam that skips `topicCount` topics. */
export function partialExamXp(topicCount: number): number {
  if (topicCount <= 0) return 0;
  return topicCount * EXAM_PARTIAL_XP_PER_TOPIC;
}

export interface PartialExamTopic {
  id: string;
  completed: boolean;
}

/**
 * Partial exam range: every incomplete topic from the first one through
 * `throughTopicId` (inclusive), in path order.
 */
export function partialExamCoveredTopics<T extends PartialExamTopic>(
  topics: ReadonlyArray<T>,
  throughTopicId: string
):
  | { status: "ok"; covered: T[] }
  | { status: "empty" }
  | { status: "not_found" } {
  const targetIndex = topics.findIndex((topic) => topic.id === throughTopicId);
  if (targetIndex < 0) return { status: "not_found" };
  const covered = topics.slice(0, targetIndex + 1).filter((topic) => !topic.completed);
  if (covered.length === 0) return { status: "empty" };
  return { status: "ok", covered: [...covered] };
}

export type ExamTallyStatus = "open" | "passed" | "failed";

export interface ExamTally {
  total: number;
  answered: number;
  correctCount: number;
  mistakes: number;
}

/**
 * Advance an exam after one final answer. The mistake past maxMistakes ends
 * the attempt at once as failed; answering every question without exceeding
 * maxMistakes passes.
 */
export function advanceExamTally(
  tally: ExamTally,
  correct: boolean
): ExamTally & { status: ExamTallyStatus } {
  const answered = tally.answered + 1;
  const correctCount = tally.correctCount + (correct ? 1 : 0);
  const mistakes = tally.mistakes + (correct ? 0 : 1);
  const maxMistakes = examMaxMistakes(tally.total);
  let status: ExamTallyStatus = "open";
  if (mistakes > maxMistakes) {
    status = "failed";
  } else if (answered >= tally.total) {
    status = "passed";
  }
  return {
    total: tally.total,
    answered,
    correctCount,
    mistakes,
    status
  };
}

export function xpForExercise(wasCorrect: boolean, firstAttempt: boolean): number {
  if (!wasCorrect) return 0;
  return firstAttempt ? XP_PER_EXERCISE_FIRST_TRY : XP_PER_EXERCISE_RETRY;
}

export function lessonCompleted(correctCount: number, totalExercises: number): boolean {
  if (totalExercises <= 0) return false;
  return (correctCount / totalExercises) * 100 >= LESSON_PASSING_THRESHOLD;
}

/**
 * Topics unlock in order inside a section: the first topic opens when the
 * section opens, and each next topic opens when the previous topic is fully
 * complete (every phase completed).
 */
export function computeTopicUnlock(
  stageUnlocked: boolean,
  topics: ReadonlyArray<{ lessons: ReadonlyArray<Pick<LessonProgress, "completed">> }>
): boolean[] {
  return topics.map((topic, i) => {
    if (!stageUnlocked) return false;
    if (i === 0) return true;
    const previous = topics[i - 1]!;
    return previous.lessons.length > 0 && previous.lessons.every((lesson) => lesson.completed);
  });
}

/**
 * Phases unlock in order inside a topic: the first phase opens when its topic
 * opens, and each next phase opens when the previous phase is completed.
 */
export function computeLessonUnlock(topicUnlocked: boolean, progress: LessonProgress[]): boolean[] {
  return progress.map((lesson, i) => {
    if (!topicUnlocked) return false;
    if (i === 0) return true;
    return progress[i - 1] !== undefined && progress[i - 1]!.completed;
  });
}

/**
 * A stage is unlocked when every dependency it names is complete (all its
 * lessons completed). No dependencies means unlocked. XP is a reward, not a
 * lock. An unknown dependency id keeps the stage locked.
 */
export function computeStageUnlock(stages: StageProgress[]): boolean[] {
  const byId = new Map(stages.map((stage) => [stage.stageId, stage]));
  const isComplete = (stage: StageProgress): boolean =>
    stage.lessons.length > 0 && stage.lessons.every((lesson) => lesson.completed);
  return stages.map((stage) => {
    if (stage.dependsOn.length === 0) return true;
    return stage.dependsOn.every((depId) => {
      const dep = byId.get(depId);
      return dep !== undefined && isComplete(dep);
    });
  });
}

/**
 * Streak: consecutive days with at least one lesson run attempted.
 * `today` and `lastDay` are ISO dates (YYYY-MM-DD).
 */
export function computeStreak(
  currentStreak: number,
  lastActiveDay: string | null,
  today: string
): number {
  if (lastActiveDay === null) return 1;
  if (lastActiveDay === today) return currentStreak;
  const last = new Date(`${lastActiveDay}T00:00:00Z`).getTime();
  const now = new Date(`${today}T00:00:00Z`).getTime();
  const dayMs = 24 * 60 * 60 * 1000;
  const gapDays = Math.round((now - last) / dayMs);
  if (gapDays === 1) return currentStreak + 1;
  return 1; // gap broke the streak
}
