import { describe, it, expect } from "vitest";
import { LEARN_PATH, PLANNED_STAGES, CONTENT_VERSION } from "../src/index.js";
import { Exercise, EXERCISE_KINDS, LESSON_CARD_VISUALS, validateStageGraph } from "@learn/shared";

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

  it("stage TGS covers the four exercise kinds across its lessons", () => {
    const tgs = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    const kinds = new Set(tgs.lessons.flatMap((l) => l.exercises.map((e) => e.kind)));
    expect([...kinds].sort()).toEqual([...EXERCISE_KINDS].sort());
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

  it("every TGS lesson has 4-6 short Spanish theory cards using visuals from the closed enum", () => {
    const tgs = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    const usedVisuals = new Set<string>();
    for (const lesson of tgs.lessons) {
      expect(lesson.cards, lesson.id).toBeDefined();
      expect(lesson.cards!.length).toBeGreaterThanOrEqual(4);
      expect(lesson.cards!.length).toBeLessThanOrEqual(6);
      for (const card of lesson.cards!) {
        expect(card.title.trim().length).toBeGreaterThan(0);
        expect(card.text.trim().length).toBeGreaterThan(0);
        const words = card.text.trim().split(/\s+/);
        expect(words.length, `${lesson.id}: ${card.title}`).toBeLessThanOrEqual(40);
        if (card.visual) {
          expect(LESSON_CARD_VISUALS).toContain(card.visual);
          usedVisuals.add(card.visual);
        }
      }
    }
    expect([...usedVisuals].sort()).toEqual([...LESSON_CARD_VISUALS].sort());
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
