/**
 * Progression engine: pure rules for XP, lesson completion, unlocking and streaks.
 * No I/O: the API applies these rules and persists the results.
 */
import type { LessonProgress, StageProgress } from "./protocol.js";

/** Percentage of correct answers a lesson run needs to mark it completed. */
export const LESSON_PASSING_THRESHOLD = 70;

export const XP_PER_EXERCISE_FIRST_TRY = 10;
export const XP_PER_EXERCISE_RETRY = 3;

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
