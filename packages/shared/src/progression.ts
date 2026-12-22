/**
 * Progression engine: pure rules for XP, lesson completion, unlocking and streaks.
 * No I/O: the API applies these rules and persists the results.
 */
import type { LessonProgress, StageProgress } from "./protocol.js";

/** Percentage of correct answers a lesson run needs to mark it completed. */
export const LESSON_PASSING_THRESHOLD = 70;

export const XP_PER_EXERCISE_FIRST_TRY = 10;
export const XP_PER_EXERCISE_RETRY = 3;

/** Stage unlock gates: XP needed to open each stage beyond the first. */
export const STAGE_XP_GATES = [0, 60, 150, 280, 450, 650] as const;

export function xpForExercise(wasCorrect: boolean, firstAttempt: boolean): number {
  if (!wasCorrect) return 0;
  return firstAttempt ? XP_PER_EXERCISE_FIRST_TRY : XP_PER_EXERCISE_RETRY;
}

export function lessonCompleted(correctCount: number, totalExercises: number): boolean {
  if (totalExercises <= 0) return false;
  return (correctCount / totalExercises) * 100 >= LESSON_PASSING_THRESHOLD;
}

/**
 * A lesson is unlocked when it is the first lesson of the first unlocked
 * stage, or the previous lesson in the same stage is completed, or the stage
 * just opened (first lesson of an unlocked stage).
 */
export function computeLessonUnlock(stageUnlocked: boolean, progress: LessonProgress[]): boolean[] {
  return progress.map((lesson, i) => {
    if (!stageUnlocked) return false;
    if (i === 0) return true;
    return progress[i - 1] !== undefined && progress[i - 1]!.completed;
  });
}

/** A stage is unlocked when every lesson of the previous stage is completed. */
export function computeStageUnlock(stages: StageProgress[], xp: number): boolean[] {
  return stages.map((stage, i) => {
    if (i === 0) return true;
    const gate = STAGE_XP_GATES[i] ?? Number.MAX_SAFE_INTEGER;
    const previousComplete = stages[i - 1]!.lessons.every((l) => l.completed);
    return previousComplete && xp >= gate;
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
