import { describe, it, expect } from "vitest";
import { LEARN_PATH, PLANNED_STAGES, CONTENT_VERSION } from "../src/index.js";
import {
  Exercise,
  EXERCISE_KINDS,
  LESSON_CARD_VISUALS,
  LESSON_SOUNDSCAPES,
  validateStageGraph,
  validateLearningOrder,
  validateContentIds,
  validateDifficultyOrder,
  stageLessons,
  pathLessons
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

  it("groups phases into topics with an id, title, description and at least one lesson each", () => {
    for (const stage of LEARN_PATH.stages) {
      expect(stage.topics.length, stage.id).toBeGreaterThan(0);
      for (const topic of stage.topics) {
        expect(topic.id.length, `${stage.id} topic id`).toBeGreaterThan(0);
        expect(topic.title.length, topic.id).toBeGreaterThan(0);
        expect(topic.description.length, topic.id).toBeGreaterThan(0);
        expect(topic.lessons.length, topic.id).toBeGreaterThan(0);
      }
    }
    const tgsTopics = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!.topics.map((t) => t.title);
    const pseudocodeTopics = LEARN_PATH.stages
      .find((s) => s.id === "stage-pseudocode")!
      .topics.map((t) => t.title);
    expect(tgsTopics.some((t) => /sistema/i.test(t))).toBe(true);
    expect(pseudocodeTopics.some((t) => /algoritmo/i.test(t))).toBe(true);
  });

  it("has unique stage, topic, lesson and exercise ids", () => {
    const stageIds = [...LEARN_PATH.stages, ...PLANNED_STAGES].map((s) => s.id);
    expect(new Set(stageIds).size).toBe(stageIds.length);
    expect(() => validateContentIds(LEARN_PATH.stages)).not.toThrow();
    const topicIds = LEARN_PATH.stages.flatMap((s) => s.topics.map((t) => t.id));
    expect(new Set(topicIds).size).toBe(topicIds.length);
    const lessonIds = pathLessons(LEARN_PATH).map((l) => l.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    const exerciseIds = pathLessons(LEARN_PATH).flatMap((l) => l.exercises.map((e) => e.id));
    expect(new Set(exerciseIds).size).toBe(exerciseIds.length);
  });

  it("flattens each stage in topic and phase order", () => {
    for (const stage of LEARN_PATH.stages) {
      expect(stageLessons(stage).map((l) => l.id)).toEqual(
        stage.topics.flatMap((topic) => topic.lessons.map((lesson) => lesson.id))
      );
    }
    expect(pathLessons(LEARN_PATH).map((l) => l.id)).toEqual(
      LEARN_PATH.stages.flatMap((stage) => stageLessons(stage).map((l) => l.id))
    );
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
    const kinds = new Set(stageLessons(tgs).flatMap((l) => l.exercises.map((e) => e.kind)));
    expect([...kinds].sort()).toEqual(["fill_blank", "mc", "order_steps"]);
  });

  it("stage pseudocode covers the four exercise kinds across its lessons", () => {
    const stage = LEARN_PATH.stages.find((s) => s.id === "stage-pseudocode")!;
    const kinds = new Set(stageLessons(stage).flatMap((l) => l.exercises.map((e) => e.kind)));
    expect([...kinds].sort()).toEqual([...EXERCISE_KINDS].sort());
  });

  it("every exercise has a unique id across the whole path", () => {
    const ids = pathLessons(LEARN_PATH).flatMap((lesson) => lesson.exercises.map((e) => e.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("concept ids exist on every exercise and every card declares what it teaches (SRS feed)", () => {
    for (const lesson of pathLessons(LEARN_PATH)) {
      expect(lesson.cards, lesson.id).toBeDefined();
      for (const card of lesson.cards!) {
        expect(card.teaches.length).toBeGreaterThan(0);
      }
      for (const exercise of lesson.exercises) {
        expect(exercise.concept.length).toBeGreaterThan(0);
        expect(Array.isArray(exercise.requires)).toBe(true);
      }
    }
  });

  it("difficulty is non-decreasing along the path", () => {
    expect(() => validateDifficultyOrder(LEARN_PATH.stages)).not.toThrow();
    const lessons = pathLessons(LEARN_PATH);
    for (let i = 1; i < lessons.length; i++) {
      expect(
        lessons[i]!.difficulty,
        `${lessons[i]!.id} after ${lessons[i - 1]!.id}`
      ).toBeGreaterThanOrEqual(lessons[i - 1]!.difficulty);
    }
  });

  it("TGS lessons keep cards, visuals, a soundscape and 3-4 exercises each", () => {
    const tgs = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    const usedVisuals = new Set<string>();
    for (const lesson of stageLessons(tgs)) {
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

  it("pseudocode lessons keep cards, fitting visuals, a soundscape and 3-4 exercises each", () => {
    const stage = LEARN_PATH.stages.find((s) => s.id === "stage-pseudocode")!;
    const usedVisuals = new Set<string>();
    for (const lesson of stageLessons(stage)) {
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
      pathLessons(LEARN_PATH)
        .map((l) => l.soundscape)
        .filter(Boolean)
    );
    expect([...used].sort()).toEqual([...LESSON_SOUNDSCAPES].sort());
  });

  it("predict_output exercises have one exact accepted output", () => {
    for (const lesson of pathLessons(LEARN_PATH)) {
      for (const exercise of lesson.exercises) {
        if (exercise.kind === "predict_output") {
          expect(exercise.acceptedOutputs, exercise.id).toHaveLength(1);
          expect(exercise.acceptedOutputs[0]!.trim().length, exercise.id).toBeGreaterThan(0);
        }
        expect(() => Exercise.parse(exercise)).not.toThrow();
      }
    }
  });

  it("order_steps exercises never repeat a step", () => {
    for (const lesson of pathLessons(LEARN_PATH)) {
      for (const exercise of lesson.exercises) {
        if (exercise.kind === "order_steps") {
          expect(new Set(exercise.steps).size, exercise.id).toBe(exercise.steps.length);
        }
      }
    }
  });
});
