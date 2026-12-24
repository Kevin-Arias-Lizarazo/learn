import { describe, it, expect } from "vitest";
import { LEARN_PATH, PLANNED_STAGES, CONTENT_VERSION } from "../src/index.js";
import {
  Exercise,
  EXERCISE_KINDS,
  LESSON_CARD_VISUALS,
  LESSON_SOUNDSCAPES,
  validateStageGraph,
  validateLearningOrder
} from "@learn/shared";

const SYSTEM_VISUALS = [
  "parts-to-system",
  "input-process-output",
  "feedback-loop",
  "boundary-environment",
  "nested-subsystems",
  "software-system"
];
const PSEUDOCODE_VISUALS = LESSON_CARD_VISUALS.filter(
  (visual) => !SYSTEM_VISUALS.includes(visual)
);

describe("seed content", () => {
  it("is schema-valid (Path.parse threw otherwise)", () => {
    expect(LEARN_PATH.stages).toHaveLength(2);
    expect(LEARN_PATH.version).toBe(CONTENT_VERSION);
  });

  it("only TGS and pseudocode are playable, with pseudocode depending on TGS", () => {
    expect(LEARN_PATH.stages.map((s) => s.id)).toEqual(["stage-tgs", "stage-pseudocode"]);
    const tgs = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    const pseudocode = LEARN_PATH.stages.find((s) => s.id === "stage-pseudocode")!;
    expect(tgs.dependsOn).toEqual([]);
    expect(pseudocode.dependsOn).toEqual(["stage-tgs"]);
  });

  it("has unique stage ids across playable and planned stages", () => {
    const ids = [...LEARN_PATH.stages, ...PLANNED_STAGES].map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has unique lesson ids across playable stages", () => {
    const ids = LEARN_PATH.stages.flatMap((s) => s.lessons.map((l) => l.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("planned sections cover every S5 topic with id, title, description and dependsOn", () => {
    expect(PLANNED_STAGES).toHaveLength(8);
    for (const stage of PLANNED_STAGES) {
      expect(stage.id.length).toBeGreaterThan(0);
      expect(stage.title.length).toBeGreaterThan(0);
      expect(stage.description.length).toBeGreaterThan(0);
      expect(Array.isArray(stage.dependsOn)).toBe(true);
    }
    const titles = PLANNED_STAGES.map((s) => s.title.toLowerCase()).join(" | ");
    for (const keyword of [
      "algoritmo",
      "paradigmas",
      "objetos",
      "funcional",
      "estructuras de datos",
      "requerimientos",
      "arquitecturas",
      "patrones de diseño"
    ]) {
      expect(titles).toContain(keyword);
    }
  });

  it("every planned section ultimately depends on pseudocode", () => {
    const byId = new Map(PLANNED_STAGES.map((s) => [s.id, s]));
    for (const stage of PLANNED_STAGES) {
      const seen = new Set<string>();
      const stack = [...stage.dependsOn];
      let reachesPseudocode = false;
      while (stack.length > 0) {
        const id = stack.pop()!;
        if (id === "stage-pseudocode") {
          reachesPseudocode = true;
          break;
        }
        if (seen.has(id)) continue;
        seen.add(id);
        const dep = byId.get(id);
        if (dep) stack.push(...dep.dependsOn);
      }
      expect(reachesPseudocode).toBe(true);
    }
  });

  it("planned graph branches instead of being a line", () => {
    const dependents = new Map<string, number>();
    for (const stage of PLANNED_STAGES) {
      for (const dep of stage.dependsOn) {
        dependents.set(dep, (dependents.get(dep) ?? 0) + 1);
      }
    }
    expect(Math.max(...dependents.values())).toBeGreaterThan(1);
    expect(PLANNED_STAGES.some((s) => s.dependsOn.length > 1)).toBe(true);
  });

  it("accepts the authored playable and planned dependency graph", () => {
    expect(() => validateStageGraph([...LEARN_PATH.stages, ...PLANNED_STAGES])).not.toThrow();
  });

  it("accepts the authored learning order", () => {
    expect(() => validateLearningOrder(LEARN_PATH.stages)).not.toThrow();
  });

  it("rejects an unknown dependency id", () => {
    expect(() => validateStageGraph([{ id: "a", dependsOn: ["missing"] }])).toThrow();
  });

  it("rejects a dependency cycle", () => {
    expect(() =>
      validateStageGraph([
        { id: "a", dependsOn: ["b"] },
        { id: "b", dependsOn: ["a"] }
      ])
    ).toThrow();
  });

  it("stage TGS covers mc, fill_blank and order_steps without pseudocode", () => {
    const tgs = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    const kinds = new Set(tgs.lessons.flatMap((l) => l.exercises.map((e) => e.kind)));
    expect([...kinds].sort()).toEqual(["fill_blank", "mc", "order_steps"]);
  });

  it("stage pseudocode covers the four exercise kinds across its lessons", () => {
    const stage = LEARN_PATH.stages.find((s) => s.id === "stage-pseudocode")!;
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

  it("concept ids exist on every exercise and every card declares what it teaches (SRS feed)", () => {
    for (const stage of LEARN_PATH.stages) {
      for (const lesson of stage.lessons) {
        expect(lesson.cards, lesson.id).toBeDefined();
        for (const card of lesson.cards!) {
          expect(card.teaches.length).toBeGreaterThan(0);
        }
        for (const exercise of lesson.exercises) {
          expect(exercise.concept.length).toBeGreaterThan(0);
          expect(Array.isArray(exercise.requires)).toBe(true);
        }
      }
    }
  });

  it("difficulty strictly increases along the path", () => {
    const lessons = LEARN_PATH.stages.flatMap((s) => s.lessons);
    for (let i = 1; i < lessons.length; i++) {
      expect(lessons[i]!.difficulty, `${lessons[i]!.id} after ${lessons[i - 1]!.id}`).toBeGreaterThan(
        lessons[i - 1]!.difficulty
      );
    }
  });

  it("TGS has 5-6 short lessons with 3-4 cards, 3-4 exercises and one soundscape each", () => {
    const tgs = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    expect(tgs.lessons.length).toBeGreaterThanOrEqual(5);
    expect(tgs.lessons.length).toBeLessThanOrEqual(6);
    const usedVisuals = new Set<string>();
    for (const lesson of tgs.lessons) {
      expect(lesson.cards, lesson.id).toBeDefined();
      expect(lesson.cards!.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.cards!.length, lesson.id).toBeLessThanOrEqual(4);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.exercises.length, lesson.id).toBeLessThanOrEqual(4);
      expect(LESSON_SOUNDSCAPES).toContain(lesson.soundscape);
      for (const card of lesson.cards!) {
        expect(card.title.trim().length).toBeGreaterThan(0);
        expect(card.text.trim().length).toBeGreaterThan(0);
        const words = card.text.trim().split(/\s+/);
        expect(words.length, `${lesson.id}: ${card.title}`).toBeLessThanOrEqual(40);
        expect(card.visual, `${lesson.id}: ${card.title}`).toBeDefined();
        expect(LESSON_CARD_VISUALS).toContain(card.visual);
        expect(SYSTEM_VISUALS).toContain(card.visual);
        usedVisuals.add(card.visual!);
      }
    }
    expect([...usedVisuals].sort()).toEqual([...SYSTEM_VISUALS].sort());
  });

  it("pseudocode has 9-11 short lessons with cards, fitting visuals, a soundscape and 3-4 exercises each", () => {
    const stage = LEARN_PATH.stages.find((s) => s.id === "stage-pseudocode")!;
    expect(stage.lessons.length).toBeGreaterThanOrEqual(9);
    expect(stage.lessons.length).toBeLessThanOrEqual(11);
    const usedVisuals = new Set<string>();
    for (const lesson of stage.lessons) {
      expect(lesson.cards, lesson.id).toBeDefined();
      expect(lesson.cards!.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.cards!.length, lesson.id).toBeLessThanOrEqual(4);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.exercises.length, lesson.id).toBeLessThanOrEqual(4);
      expect(LESSON_SOUNDSCAPES).toContain(lesson.soundscape);
      for (const card of lesson.cards!) {
        expect(card.title.trim().length).toBeGreaterThan(0);
        expect(card.text.trim().length).toBeGreaterThan(0);
        const words = card.text.trim().split(/\s+/);
        expect(words.length, `${lesson.id}: ${card.title}`).toBeLessThanOrEqual(40);
        expect(card.visual, `${lesson.id}: ${card.title}`).toBeDefined();
        expect(LESSON_CARD_VISUALS).toContain(card.visual);
        expect(PSEUDOCODE_VISUALS).toContain(card.visual);
        usedVisuals.add(card.visual!);
      }
    }
    expect([...usedVisuals].sort()).toEqual([...PSEUDOCODE_VISUALS].sort());
  });

  it("uses every soundscape across the playable lessons", () => {
    const used = new Set(
      LEARN_PATH.stages.flatMap((s) => s.lessons.map((l) => l.soundscape)).filter(Boolean)
    );
    expect([...used].sort()).toEqual([...LESSON_SOUNDSCAPES].sort());
  });

  it("predict_output exercises have one exact accepted output", () => {
    for (const stage of LEARN_PATH.stages) {
      for (const lesson of stage.lessons) {
        for (const exercise of lesson.exercises) {
          if (exercise.kind === "predict_output") {
            expect(exercise.acceptedOutputs, exercise.id).toHaveLength(1);
            expect(exercise.acceptedOutputs[0]!.trim().length, exercise.id).toBeGreaterThan(0);
          }
          expect(() => Exercise.parse(exercise)).not.toThrow();
        }
      }
    }
  });

  it("order_steps exercises never repeat a step", () => {
    for (const stage of LEARN_PATH.stages) {
      for (const lesson of stage.lessons) {
        for (const exercise of lesson.exercises) {
          if (exercise.kind === "order_steps") {
            expect(new Set(exercise.steps).size, exercise.id).toBe(exercise.steps.length);
          }
        }
      }
    }
  });
});
