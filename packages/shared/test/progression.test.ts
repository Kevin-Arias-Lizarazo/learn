import { describe, it, expect } from "vitest";
import {
  xpForExercise,
  lessonCompleted,
  computeLessonUnlock,
  computeTopicUnlock,
  computeStageUnlock,
  computeStreak,
  LESSON_PASSING_THRESHOLD,
  EXAM_QUESTION_COUNT,
  EXAM_PARTIAL_QUESTIONS_PER_TOPIC,
  EXAM_PARTIAL_XP_PER_TOPIC,
  examMaxMistakes,
  advanceExamTally,
  partialExamQuestionCount,
  partialExamCoveredTopics,
  partialExamXp
} from "../src/index.js";
import type { LessonProgress, StageProgress } from "../src/index.js";

function lessonProgress(overrides: Partial<LessonProgress> = {}): LessonProgress {
  return {
    lessonId: "l1",
    title: "Lección",
    unlocked: false,
    completed: false,
    skipped: false,
    bestScore: 0,
    totalExercises: 4,
    ...overrides
  };
}

function stageProgress(
  stageId: string,
  lessons: LessonProgress[],
  dependsOn: string[] = []
): StageProgress {
  return {
    stageId,
    title: stageId,
    description: "d",
    dependsOn,
    unlocked: false,
    completedLessons: lessons.filter((l) => l.completed).length,
    totalLessons: lessons.length,
    exam: {
      available: false,
      passed: false,
      questionCount: EXAM_QUESTION_COUNT,
      maxMistakes: examMaxMistakes(EXAM_QUESTION_COUNT),
      bestPercent: 0,
      openAttempt: false
    },
    topics: [],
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

describe("exam rules", () => {
  it("uses 40 questions and floor(total * 0.2) max mistakes", () => {
    expect(EXAM_QUESTION_COUNT).toBe(40);
    expect(examMaxMistakes(40)).toBe(8);
    expect(examMaxMistakes(17)).toBe(3);
    expect(examMaxMistakes(39)).toBe(7);
  });

  it("allows maxMistakes 0 on small pools", () => {
    expect(examMaxMistakes(1)).toBe(0);
    expect(examMaxMistakes(3)).toBe(0);
    expect(examMaxMistakes(4)).toBe(0);
    expect(examMaxMistakes(5)).toBe(1);
  });

  it("passes with exactly 8 mistakes of 40 and fails at the 9th mistake immediately", () => {
    let tally = { total: 40, answered: 0, correctCount: 0, mistakes: 0 };
    // 8 mistakes, then all remaining answers correct.
    for (let i = 0; i < 8; i++) {
      const next = advanceExamTally(tally, false);
      expect(next.status).toBe("open");
      tally = { ...next };
    }
    for (let i = 0; i < 32; i++) {
      const next = advanceExamTally(tally, true);
      tally = { ...next };
      if (i < 31) expect(next.status).toBe("open");
    }
    expect(tally.status).toBe("passed");
    expect(tally.answered).toBe(40);
    expect(tally.mistakes).toBe(8);
    expect(tally.correctCount).toBe(32);

    let nine = { total: 40, answered: 0, correctCount: 0, mistakes: 0 };
    let lastStatus = "open";
    for (let i = 0; i < 9; i++) {
      const next = advanceExamTally(nine, false);
      nine = { ...next };
      lastStatus = next.status;
    }
    expect(lastStatus).toBe("failed");
    expect(nine.answered).toBe(9);
    expect(nine.mistakes).toBe(9);
  });

  it("with maxMistakes 0 the first mistake ends the attempt at once", () => {
    const first = advanceExamTally(
      { total: 3, answered: 0, correctCount: 0, mistakes: 0 },
      false
    );
    expect(first.status).toBe("failed");
    expect(first.answered).toBe(1);
    const allCorrect = [true, true, true].reduce(
      (tally, correct) => ({ ...advanceExamTally(tally, correct) }),
      { total: 3, answered: 0, correctCount: 0, mistakes: 0 }
    );
    expect(allCorrect.status).toBe("passed");
  });
});

describe("partial exam rules", () => {
  it("asks 10 questions per topic, capped at 40, spread evenly", () => {
    expect(EXAM_PARTIAL_QUESTIONS_PER_TOPIC).toBe(10);
    expect(partialExamQuestionCount(0)).toBe(0);
    expect(partialExamQuestionCount(1)).toBe(10);
    expect(partialExamQuestionCount(3)).toBe(30);
    expect(partialExamQuestionCount(4)).toBe(40);
    expect(partialExamQuestionCount(10)).toBe(40);
  });

  it("allows 2 mistakes out of 10; the 3rd ends the attempt immediately", () => {
    const total = 10;
    expect(examMaxMistakes(partialExamQuestionCount(1))).toBe(2);
    let tally = { total, answered: 0, correctCount: 0, mistakes: 0 };
    for (let i = 0; i < 2; i++) {
      const next = advanceExamTally(tally, false);
      expect(next.status).toBe("open");
      tally = { ...next };
    }
    const third = advanceExamTally(tally, false);
    expect(third.status).toBe("failed");
    expect(third.mistakes).toBe(3);
    expect(third.answered).toBe(3);
  });

  it("covers every incomplete topic from the first one through the chosen topic", () => {
    const topics = [
      { id: "t1", title: "Uno", completed: true },
      { id: "t2", title: "Dos", completed: false },
      { id: "t3", title: "Tres", completed: false },
      { id: "t4", title: "Cuatro", completed: false }
    ];
    const range = partialExamCoveredTopics(topics, "t3");
    expect(range.status).toBe("ok");
    if (range.status === "ok") {
      expect(range.covered.map((topic) => topic.id)).toEqual(["t2", "t3"]);
    }
    expect(partialExamCoveredTopics(topics, "t1")).toEqual({ status: "empty" });
    expect(partialExamCoveredTopics(topics, "nope")).toEqual({ status: "not_found" });
  });

  it("gives 20 XP per skipped topic, once", () => {
    expect(EXAM_PARTIAL_XP_PER_TOPIC).toBe(20);
    expect(partialExamXp(1)).toBe(20);
    expect(partialExamXp(3)).toBe(60);
    expect(partialExamXp(0)).toBe(0);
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

describe("computeTopicUnlock", () => {
  const topic = (completed: boolean) => [
    lessonProgress({ lessonId: "l", completed })
  ];

  it("locks every topic when the stage is locked", () => {
    expect(
      computeTopicUnlock(false, [
        { lessons: topic(true) },
        { lessons: topic(true) }
      ])
    ).toEqual([false, false]);
  });

  it("opens the first topic and gates the rest on full completion of the previous topic", () => {
    expect(
      computeTopicUnlock(true, [
        { lessons: topic(true) },
        { lessons: [lessonProgress({ lessonId: "a", completed: true }), lessonProgress({ lessonId: "b", completed: false })] },
        { lessons: topic(false) }
      ])
    ).toEqual([true, true, false]);
  });

  it("opens only the first topic of a fresh stage", () => {
    expect(
      computeTopicUnlock(true, [{ lessons: topic(false) }, { lessons: topic(false) }])
    ).toEqual([true, false]);
  });
});

describe("computeStageUnlock", () => {
  it("unlocks a stage with no dependencies", () => {
    const stages = [stageProgress("stage-tgs", [lessonProgress()], [])];
    expect(computeStageUnlock(stages)).toEqual([true]);
  });

  it("unlocks a stage when its only dependency is complete", () => {
    const stages = [
      stageProgress("stage-tgs", [lessonProgress({ completed: true })], []),
      stageProgress("stage-pseudocode", [lessonProgress()], ["stage-tgs"])
    ];
    expect(computeStageUnlock(stages)).toEqual([true, true]);
  });

  it("keeps a stage locked while its dependency is incomplete", () => {
    const stages = [
      stageProgress("stage-tgs", [lessonProgress({ completed: false })], []),
      stageProgress("stage-pseudocode", [lessonProgress()], ["stage-tgs"])
    ];
    expect(computeStageUnlock(stages)).toEqual([true, false]);
  });

  it("keeps a stage locked when any of several dependencies is incomplete", () => {
    const stages = [
      stageProgress("a", [lessonProgress({ completed: true })], []),
      stageProgress("b", [lessonProgress({ completed: false })], []),
      stageProgress("c", [lessonProgress()], ["a", "b"])
    ];
    expect(computeStageUnlock(stages)).toEqual([true, true, false]);
  });

  it("unlocks a stage when every one of several dependencies is complete", () => {
    const done = [lessonProgress({ completed: true })];
    const stages = [
      stageProgress("a", done, []),
      stageProgress("b", done, []),
      stageProgress("c", [lessonProgress()], ["a", "b"])
    ];
    expect(computeStageUnlock(stages)).toEqual([true, true, true]);
  });

  it("stays locked when a dependency id is unknown", () => {
    const stages = [
      stageProgress("stage-pseudocode", [lessonProgress({ completed: true })], ["stage-missing"])
    ];
    expect(computeStageUnlock(stages)).toEqual([false]);
  });

  it("unlocks by dependencies regardless of XP", () => {
    const done = [lessonProgress({ completed: true })];
    const stages = [
      stageProgress("stage-tgs", done, []),
      stageProgress("stage-pseudocode", [lessonProgress()], ["stage-tgs"])
    ];
    expect(computeStageUnlock(stages)).toEqual([true, true]);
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
