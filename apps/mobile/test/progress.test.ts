import { describe, expect, it } from "vitest";
import { lessonProgress, theoryStepCount } from "../src/logic/progress";

describe("theoryStepCount", () => {
  it("uses one fallback summary step when there are no cards", () => {
    expect(theoryStepCount(undefined)).toBe(1);
    expect(theoryStepCount([])).toBe(1);
  });

  it("counts every card when cards exist", () => {
    expect(theoryStepCount([{ title: "a" }, { title: "b" }, { title: "c" }])).toBe(3);
  });
});

describe("lessonProgress", () => {
  it("covers cards plus exercises in one scale", () => {
    const first = lessonProgress({
      cardCount: 4,
      exerciseCount: 4,
      phase: "theory",
      cardIndex: 0
    });
    expect(first.totalSteps).toBe(8);
    expect(first.currentStep).toBe(1);
    expect(first.fraction).toBeCloseTo(1 / 8);
    expect(first.percent).toBe(13);
    expect(first.label).toBe("Paso 1 de 8");

    const lastCard = lessonProgress({
      cardCount: 4,
      exerciseCount: 4,
      phase: "theory",
      cardIndex: 3
    });
    expect(lastCard.currentStep).toBe(4);

    const firstExercise = lessonProgress({
      cardCount: 4,
      exerciseCount: 4,
      phase: "exercise",
      exerciseIndex: 0
    });
    expect(firstExercise.currentStep).toBe(5);

    const lastExercise = lessonProgress({
      cardCount: 4,
      exerciseCount: 4,
      phase: "exercise",
      exerciseIndex: 3
    });
    expect(lastExercise.currentStep).toBe(8);
    expect(lastExercise.fraction).toBe(1);
    expect(lastExercise.percent).toBe(100);
  });

  it("falls back to a single summary step when there are no cards", () => {
    const summary = lessonProgress({
      cardCount: 0,
      exerciseCount: 4,
      phase: "theory",
      cardIndex: 0
    });
    expect(summary.totalSteps).toBe(5);
    expect(summary.currentStep).toBe(1);

    const firstExercise = lessonProgress({
      cardCount: 0,
      exerciseCount: 4,
      phase: "exercise",
      exerciseIndex: 0
    });
    expect(firstExercise.currentStep).toBe(2);
  });

  it("clamps out-of-range indexes and finishes at 100%", () => {
    const clamped = lessonProgress({
      cardCount: 3,
      exerciseCount: 2,
      phase: "exercise",
      exerciseIndex: 99
    });
    expect(clamped.currentStep).toBe(5);
    expect(clamped.fraction).toBe(1);

    const done = lessonProgress({
      cardCount: 3,
      exerciseCount: 2,
      phase: "done"
    });
    expect(done.currentStep).toBe(5);
    expect(done.percent).toBe(100);
  });
});
