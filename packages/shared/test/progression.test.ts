import { describe, it, expect } from "vitest";
import {
  xpForExercise,
  lessonCompleted,
  computeLessonUnlock,
  computeStageUnlock,
  computeStreak,
  LESSON_PASSING_THRESHOLD
} from "../src/index.js";
import type { LessonProgress, StageProgress } from "../src/index.js";

function lessonProgress(overrides: Partial<LessonProgress> = {}): LessonProgress {
  return {
    lessonId: "l1",
    unlocked: false,
    completed: false,
    bestScore: 0,
    totalExercises: 4,
    ...overrides
  };
}

function stageProgress(lessons: LessonProgress[], unlocked = true): StageProgress {
  return {
    stageId: "s1",
    title: "Pseudocódigo",
    description: "d",
    unlocked,
    lessons
  };
}

describe("xpForExercise", () => {
  it("gives full XP for a correct first attempt", () => {
    expect(xpForExercise(true, true)).toBe(10);
  });

  it("gives reduced XP for a correct retry", () => {
    expect(xpForExercise(true, false)).toBe(3);
  });

  it("gives no XP for a wrong answer", () => {
    expect(xpForExercise(false, true)).toBe(0);
    expect(xpForExercise(false, false)).toBe(0);
  });
});

describe("lessonCompleted", () => {
  it("passes at or above the 70% threshold", () => {
    expect(lessonCompleted(3, 4)).toBe(true);
  });

  it("fails below the threshold", () => {
    expect(lessonCompleted(2, 4)).toBe(false);
  });

  it("handles empty runs", () => {
    expect(lessonCompleted(0, 0)).toBe(false);
  });

  it("uses the exported threshold consistently", () => {
    expect(LESSON_PASSING_THRESHOLD).toBe(70);
  });
});

describe("computeLessonUnlock", () => {
  it("locks everything when the stage is locked", () => {
    const progress = [lessonProgress(), lessonProgress()];
    expect(computeLessonUnlock(false, progress)).toEqual([false, false]);
  });

  it("opens the first lesson and gates the rest on completion", () => {
    const progress = [
      lessonProgress({ lessonId: "l1", completed: true }),
      lessonProgress({ lessonId: "l2" }),
      lessonProgress({ lessonId: "l3" })
    ];
    expect(computeLessonUnlock(true, progress)).toEqual([true, true, false]);
  });

  it("opens only the first lesson of a fresh stage", () => {
    const progress = [lessonProgress(), lessonProgress(), lessonProgress()];
    expect(computeLessonUnlock(true, progress)).toEqual([true, false, false]);
  });
});

describe("computeStageUnlock", () => {
  it("first stage is always unlocked", () => {
    const stages = [stageProgress([lessonProgress()], false)];
    expect(computeStageUnlock(stages, 0)).toEqual([true]);
  });

  it("second stage opens when all first-stage lessons are done and XP gate is met", () => {
    const done = stageProgress([lessonProgress({ completed: true })]);
    const stages = [done, stageProgress([lessonProgress()], false)];
    expect(computeStageUnlock(stages, 60)).toEqual([true, true]);
  });

  it("second stage stays locked below the XP gate even with lessons done", () => {
    const done = stageProgress([lessonProgress({ completed: true })]);
    const stages = [done, stageProgress([lessonProgress()], false)];
    expect(computeStageUnlock(stages, 59)).toEqual([true, false]);
  });

  it("second stage stays locked with XP but unfinished lessons", () => {
    const open = stageProgress([lessonProgress({ completed: false })]);
    const stages = [open, stageProgress([lessonProgress()], false)];
    expect(computeStageUnlock(stages, 500)).toEqual([true, false]);
  });
});

describe("computeStreak", () => {
  it("starts at 1 on the first active day", () => {
    expect(computeStreak(0, null, "2026-01-05")).toBe(1);
  });

  it("keeps the streak when the last day is today", () => {
    expect(computeStreak(4, "2026-01-05", "2026-01-05")).toBe(4);
  });

  it("increments when exactly one day passed", () => {
    expect(computeStreak(4, "2026-01-04", "2026-01-05")).toBe(5);
  });

  it("resets after a gap of two or more days", () => {
    expect(computeStreak(4, "2026-01-01", "2026-01-05")).toBe(1);
  });
});
