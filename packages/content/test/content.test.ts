import { describe, it, expect } from "vitest";
import { LEARN_PATH, CONTENT_VERSION } from "../src/index.js";
import { Exercise, EXERCISE_KINDS } from "@learn/shared";

describe("seed content", () => {
  it("is schema-valid (Path.parse threw otherwise)", () => {
    expect(LEARN_PATH.stages.length).toBeGreaterThanOrEqual(3);
    expect(LEARN_PATH.version).toBe(CONTENT_VERSION);
  });

  it("stage TGS covers the four exercise kinds across its lessons", () => {
    const tgs = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    const kinds = new Set(tgs.lessons.flatMap((l) => l.exercises.map((e) => e.kind)));
    expect([...kinds].sort()).toEqual([...EXERCISE_KINDS].sort());
  });

  it("stage pseudocode covers the four exercise kinds across its lessons", () => {
    const stage = LEARN_PATH.stages.find((s) => s.id === "stage-2")!;
    const kinds = new Set(stage.lessons.flatMap((l) => l.exercises.map((e) => e.kind)));
    expect([...kinds].sort()).toEqual([...EXERCISE_KINDS].sort());
  });

  it("every exercise has a unique id across the whole path", () => {
    const ids: string[] = [];
    for (const stage of LEARN_PATH.stages) {
      for (const lesson of stage.lessons) {
        for (const exercise of lesson.exercises) {
          ids.push(exercise.id);
        }
      }
    }
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("concept ids exist on every exercise (SRS feed)", () => {
    for (const stage of LEARN_PATH.stages) {
      for (const lesson of stage.lessons) {
        for (const exercise of lesson.exercises) {
          expect(exercise.concept.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("difficulty grows across stages", () => {
    const firsts = LEARN_PATH.stages.map((s) => s.lessons[0]!.difficulty);
    for (let i = 1; i < firsts.length; i++) {
      expect(firsts[i]!).toBeGreaterThan(firsts[i - 1]!);
    }
  });

  it("predict_output exercises have at least one accepted output", () => {
    for (const stage of LEARN_PATH.stages) {
      for (const lesson of stage.lessons) {
        for (const exercise of lesson.exercises) {
          if (exercise.kind === "predict_output") {
            expect(exercise.acceptedOutputs.length).toBeGreaterThanOrEqual(1);
          }
          expect(() => Exercise.parse(exercise)).not.toThrow();
        }
      }
    }
  });
});
