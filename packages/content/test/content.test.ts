import { describe, it, expect } from "vitest";
import { LEARN_PATH, PLANNED_STAGES, CONTENT_VERSION } from "../src/index.js";
import {
  Exercise,
  EXERCISE_KINDS,
  LESSON_CARD_VISUALS,
  SCENE_VISUALS,
  LESSON_SOUNDSCAPES,
  validateStageGraph,
  validateLearningOrder,
  validateContentIds,
  validateDifficultyOrder,
  stageLessons,
  pathLessons
} from "@learn/shared";

/** Visuals about systems thinking: the systems section may use these. */
const SYSTEM_VISUALS = [
  "parts-to-system",
  "input-process-output",
  "feedback-loop",
  "boundary-environment",
  "nested-subsystems",
  "software-system",
  "synergy",
  "emergence",
  "entropy-order",
  "homeostasis",
  "equifinality",
  "open-closed-system",
  "black-box",
  "process-map"
];
/** Explicit list of code visuals the systems section must not use. */
const ALGORITHM_VISUALS = [
  "list-boxes",
  "list-traverse",
  "list-maximum",
  "linear-search",
  "binary-search",
  "selection-sort",
  "bubble-sort",
  "insertion-sort",
  "growth-curves",
  "step-counter",
  "recursion-stack",
  "divide-conquer",
  "test-cases",
  "algorithm-properties"
];
const OBJECT_VISUALS = [
  "class-mold",
  "own-state",
  "method-call",
  "constructor-build",
  "capsule-guard",
  "has-a",
  "inherit-tree",
  "override-action",
  "same-message",
  "contract-check",
  "responsibility-split",
  "composition-swap"
];
const PARADIGM_VISUALS = [
  "paradigm-lenses",
  "state-changes",
  "structured-blocks",
  "procedure-reuse",
  "how-vs-what",
  "query-filter",
  "object-message",
  "objects-collaborate",
  "pure-function",
  "function-pipeline",
  "facts-rules",
  "event-flow",
  "reactive-cells",
  "paradigm-mix"
];
const CODE_VISUALS = [
  "algorithm-steps",
  "screen-output",
  "variable-box",
  "keyboard-input",
  "assignment-update",
  "swap-values",
  "true-false",
  "condition-branch",
  "remainder",
  "loop-while",
  "loop-count",
  "accumulator",
  "arithmetic-operators",
  "operator-precedence",
  "logic-gates",
  "nested-condition",
  "nested-loops",
  "function-machine",
  "function-parameters",
  "function-return",
  "counter",
  "trace-table",
  "problem-breakdown"
];

describe("seed content", () => {
  it("is schema-valid (Path.parse threw otherwise)", () => {
    expect(LEARN_PATH.stages.length).toBeGreaterThanOrEqual(3);
    expect(LEARN_PATH.version).toBe(CONTENT_VERSION);
    expect(CONTENT_VERSION).toBe("0.16.0");
  });

  it("puts each section after the ones it needs", () => {
    expect(LEARN_PATH.stages.map((s) => s.id)).toEqual([
      "stage-tgs",
      "stage-pseudocode",
      "stage-algorithms",
      "stage-structures",
      "stage-paradigms",
      "stage-objects",
      "stage-functional",
      "stage-patterns",
      "stage-interfaces",
      "stage-requirements",
      "stage-architecture"
    ]);
    const tgs = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    const pseudocode = LEARN_PATH.stages.find((s) => s.id === "stage-pseudocode")!;
    const algorithms = LEARN_PATH.stages.find((s) => s.id === "stage-algorithms")!;
    const paradigms = LEARN_PATH.stages.find((s) => s.id === "stage-paradigms")!;
    expect(tgs.dependsOn).toEqual([]);
    expect(pseudocode.dependsOn).toEqual(["stage-tgs"]);
    expect(algorithms.dependsOn).toEqual(["stage-pseudocode"]);
    expect(paradigms.dependsOn).toEqual(["stage-algorithms"]);
    expect(LEARN_PATH.stages.find((s) => s.id === "stage-objects")!.dependsOn).toEqual(["stage-paradigms"]);
    const needs = Object.fromEntries(LEARN_PATH.stages.map((s) => [s.id, s.dependsOn]));
    expect(needs["stage-structures"]).toEqual(["stage-algorithms"]);
    expect(needs["stage-functional"]).toEqual(["stage-paradigms"]);
    expect(needs["stage-patterns"]).toEqual(["stage-objects", "stage-structures"]);
    expect(needs["stage-interfaces"]).toEqual(["stage-patterns", "stage-functional"]);
    expect(needs["stage-requirements"]).toEqual(["stage-pseudocode"]);
    expect(needs["stage-architecture"]).toEqual(["stage-patterns", "stage-requirements"]);
  });

  it("numbers the difficulty from 1 to 550 along the path", () => {
    const lessons = LEARN_PATH.stages.flatMap((s) => s.topics.flatMap((t) => t.lessons));
    // 421 to 425 wait for the topic of Interfaces that is still to be written.
    expect(lessons.map((l) => l.difficulty)).toEqual(Array.from({ length: 550 }, (_, i) => i + 1).filter((n) => n < 421 || n > 425));
  });

  it("design patterns never lean on architecture, which comes later", () => {
    const patterns = LEARN_PATH.stages.find((s) => s.id === "stage-patterns")!;
    expect(JSON.stringify(patterns)).not.toMatch(/arquitectura|servidor|puerto/i);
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

  it("has built the whole roadmap: nothing is only planned", () => {
    expect(PLANNED_STAGES).toEqual([]);
    expect(LEARN_PATH.stages.every((stage) => stage.topics.length > 0 && stageLessons(stage).length >= (stage.id === "stage-interfaces" ? 45 : 50))).toBe(true);
  });

  it("every section after systems ultimately depends on pseudocode", () => {
    const byId = new Map(LEARN_PATH.stages.map((stage) => [stage.id, stage]));
    const reaches = (id: string): boolean =>
      id === "stage-pseudocode" || (byId.get(id)?.dependsOn ?? []).some(reaches);
    for (const stage of LEARN_PATH.stages.slice(2)) expect(reaches(stage.id), stage.id).toBe(true);
  });

  it("the whole roadmap branches instead of being a line", () => {
    const dependents = new Map<string, number>();
    for (const stage of [...LEARN_PATH.stages, ...PLANNED_STAGES]) {
      for (const dep of stage.dependsOn) {
        dependents.set(dep, (dependents.get(dep) ?? 0) + 1);
      }
    }
    expect(Math.max(...dependents.values())).toBeGreaterThan(1);
    expect([...LEARN_PATH.stages, ...PLANNED_STAGES].some((s) => s.dependsOn.length > 1)).toBe(true);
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

  it("classifies every card visual for exactly one section", () => {
    const classified = [...SYSTEM_VISUALS, ...CODE_VISUALS, ...ALGORITHM_VISUALS, ...PARADIGM_VISUALS, ...OBJECT_VISUALS, ...SCENE_VISUALS].sort();
    expect(new Set(classified).size).toBe(classified.length);
    expect(classified).toEqual([...LESSON_CARD_VISUALS].sort());
  });

  it("each section mixes several exercise kinds instead of pinning one set", () => {
    const allKinds = new Set<string>();
    for (const stage of LEARN_PATH.stages) {
      const kinds = new Set(stageLessons(stage).flatMap((l) => l.exercises.map((e) => e.kind)));
      for (const kind of kinds) {
        expect(EXERCISE_KINDS, stage.id).toContain(kind);
        allKinds.add(kind);
      }
      expect(kinds.size, stage.id).toBeGreaterThanOrEqual(3);
    }
    expect([...allKinds].sort()).toEqual([...EXERCISE_KINDS].sort());
  });

  it("asks to write a program at the end of the topics with code, once per topic", () => {
    const written = (id: string) =>
      LEARN_PATH.stages.find((s) => s.id === id)!.topics.map((topic) =>
        topic.lessons.map((lesson) => lesson.exercises.findIndex((e) => e.kind === "write_code")).join()
      );
    const total = { pseudocode: 10, algorithms: 10, structures: 9, paradigms: 3, objects: 10, functional: 10, patterns: 9 };
    for (const [name, count] of Object.entries(total)) {
      const topics = written(`stage-${name}`).filter((places) => places !== "-1,-1,-1,-1,-1");
      expect(topics, name).toHaveLength(count);
      // Only in the last phase, after its other exercises.
      for (const places of topics) expect(places, name).toMatch(/^-1,-1,-1,-1,[34]$/);
    }
  });

  it("asks to write a window in the last phase of each topic of Interfaces, and in the fourth where something is added", () => {
    const stage = LEARN_PATH.stages.find((s) => s.id === "stage-interfaces")!;
    const phases = Object.fromEntries(
      stage.topics.map((topic) => [
        topic.id,
        topic.lessons.flatMap(({ exercises }, at) => {
          const written = exercises.filter((e) => e.kind === "write_code");
          if (written.length === 0) return [];
          // Always one, after the other exercises and with what has to be seen.
          expect(written, topic.id).toEqual([exercises.at(-1)]);
          expect(written[0]!.scenes, written[0]!.id).toBeDefined();
          return [at + 1];
        })
      ])
    );
    expect(phases).toEqual({
      "int-primera-ventana": [4, 5],
      "int-cuando-tocan": [5],
      "int-cambiar": [4, 5],
      "int-evento": [4, 5],
      "int-azar": [5],
      "int-tiempo": [5],
      "int-moverse": [5],
      "int-olvidar": [4, 5],
      "int-dibujar": [4, 5]
    });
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
      expect(lesson.exercises.filter((e) => e.kind !== "write_code").length, lesson.id).toBeLessThanOrEqual(4);
      expect(LESSON_SOUNDSCAPES).toContain(lesson.soundscape);
      for (const card of lesson.cards!) {
        expect(card.title.trim().length).toBeGreaterThan(0);
        expect(card.text.trim().length).toBeGreaterThan(0);
        const words = card.text.trim().split(/\s+/);
        expect(words.length, `${lesson.id}: ${card.title}`).toBeLessThanOrEqual(40);
        expect(card.visual, `${lesson.id}: ${card.title}`).toBeDefined();
        expect(LESSON_CARD_VISUALS).toContain(card.visual);
        expect(CODE_VISUALS).not.toContain(card.visual);
        expect(ALGORITHM_VISUALS).not.toContain(card.visual);
        usedVisuals.add(card.visual!);
      }
    }
    expect(usedVisuals.size, "systems section uses varied visuals").toBeGreaterThanOrEqual(6);
  });

  it("pseudocode lessons keep cards, fitting visuals, a soundscape and 3-4 exercises each", () => {
    const stage = LEARN_PATH.stages.find((s) => s.id === "stage-pseudocode")!;
    const usedVisuals = new Set<string>();
    for (const lesson of stageLessons(stage)) {
      expect(lesson.cards, lesson.id).toBeDefined();
      expect(lesson.cards!.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.cards!.length, lesson.id).toBeLessThanOrEqual(4);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.exercises.filter((e) => e.kind !== "write_code").length, lesson.id).toBeLessThanOrEqual(4);
      expect(LESSON_SOUNDSCAPES).toContain(lesson.soundscape);
      for (const card of lesson.cards!) {
        expect(card.title.trim().length).toBeGreaterThan(0);
        expect(card.text.trim().length).toBeGreaterThan(0);
        const words = card.text.trim().split(/\s+/);
        expect(words.length, `${lesson.id}: ${card.title}`).toBeLessThanOrEqual(40);
        expect(card.visual, `${lesson.id}: ${card.title}`).toBeDefined();
        expect(LESSON_CARD_VISUALS).toContain(card.visual);
        expect(CODE_VISUALS).toContain(card.visual);
        expect(SYSTEM_VISUALS).not.toContain(card.visual);
        usedVisuals.add(card.visual!);
      }
    }
    expect(usedVisuals.size, "pseudocode section uses varied visuals").toBeGreaterThanOrEqual(6);
  });

  it("paradigm lessons keep cards, fitting visuals, a soundscape and 3-4 exercises each", () => {
    const stage = LEARN_PATH.stages.find((s) => s.id === "stage-paradigms")!;
    const usedVisuals = new Set<string>();
    for (const lesson of stageLessons(stage)) {
      expect(lesson.cards, lesson.id).toBeDefined();
      expect(lesson.cards!.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.cards!.length, lesson.id).toBeLessThanOrEqual(4);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.exercises.filter((e) => e.kind !== "write_code").length, lesson.id).toBeLessThanOrEqual(4);
      expect(LESSON_SOUNDSCAPES).toContain(lesson.soundscape);
      for (const card of lesson.cards!) {
        expect(card.title.trim().length).toBeGreaterThan(0);
        expect(card.text.trim().length).toBeGreaterThan(0);
        const words = card.text.trim().split(/\s+/);
        expect(words.length, `${lesson.id}: ${card.title}`).toBeLessThanOrEqual(40);
        if (card.visual) usedVisuals.add(card.visual);
      }
    }
    expect(usedVisuals.size, "paradigm section uses varied visuals").toBeGreaterThanOrEqual(6);
  });

  it("algorithm lessons keep cards, fitting visuals, a soundscape and 3-4 exercises each", () => {
    const stage = LEARN_PATH.stages.find((s) => s.id === "stage-algorithms")!;
    const usedVisuals = new Set<string>();
    for (const lesson of stageLessons(stage)) {
      expect(lesson.cards, lesson.id).toBeDefined();
      expect(lesson.cards!.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.cards!.length, lesson.id).toBeLessThanOrEqual(4);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.exercises.filter((e) => e.kind !== "write_code").length, lesson.id).toBeLessThanOrEqual(4);
      expect(LESSON_SOUNDSCAPES).toContain(lesson.soundscape);
      for (const card of lesson.cards!) {
        expect(card.title.trim().length).toBeGreaterThan(0);
        expect(card.text.trim().length).toBeGreaterThan(0);
        const words = card.text.trim().split(/\s+/);
        expect(words.length, `${lesson.id}: ${card.title}`).toBeLessThanOrEqual(40);
        expect(card.visual, `${lesson.id}: ${card.title}`).toBeDefined();
        expect(LESSON_CARD_VISUALS).toContain(card.visual);
        expect(ALGORITHM_VISUALS).toContain(card.visual);
        expect(SYSTEM_VISUALS).not.toContain(card.visual);
        usedVisuals.add(card.visual!);
      }
    }
    expect(usedVisuals.size, "algorithm section uses varied visuals").toBeGreaterThanOrEqual(6);
  });

  it("uses every soundscape across the playable lessons", () => {
    const used = new Set(
      pathLessons(LEARN_PATH)
        .map((l) => l.soundscape)
        .filter(Boolean)
    );
    expect([...used].sort()).toEqual([...LESSON_SOUNDSCAPES].sort());
  });

  it("predict_output accepts one answer: strict for program outputs, synonyms/variants for systems word answers", () => {
    const stripAccents = (value: string) =>
      value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
    const tgs = LEARN_PATH.stages.find((s) => s.id === "stage-tgs")!;
    const pseudo = LEARN_PATH.stages.find((s) => s.id === "stage-pseudocode")!;
    // Systems word answers may list real synonyms and singular/plural or
    // accent variants of one concept: short, no duplicates after normalization.
    for (const lesson of stageLessons(tgs)) {
      for (const exercise of lesson.exercises) {
        if (exercise.kind === "predict_output") {
          expect(exercise.acceptedOutputs.length, exercise.id).toBeGreaterThan(0);
          expect(exercise.acceptedOutputs.length, exercise.id).toBeLessThanOrEqual(6);
          const seen = new Set<string>();
          for (const accepted of exercise.acceptedOutputs) {
            const trimmed = accepted.trim();
            expect(trimmed.length, exercise.id).toBeGreaterThan(0);
            expect(trimmed.split(/\s+/).length, exercise.id).toBeLessThanOrEqual(2);
            expect(trimmed, exercise.id).toMatch(/^[\p{L} ]+$/u);
            // Normalization is case and spacing only: accent variants are allowed.
            const normalized = trimmed.toLowerCase().replace(/\s+/g, " ");
            expect(seen.has(normalized), `${exercise.id} repeats "${accepted}"`).toBe(false);
            seen.add(normalized);
          }
        }
        expect(() => Exercise.parse(exercise)).not.toThrow();
      }
    }
    // Program outputs in pseudocode, algorithms and paradigms keep the strict single-answer rule.
    const algorithms = LEARN_PATH.stages.find((s) => s.id === "stage-algorithms")!;
    const paradigms = LEARN_PATH.stages.find((s) => s.id === "stage-paradigms")!;
    for (const lesson of [
      ...stageLessons(pseudo),
      ...stageLessons(algorithms),
      ...stageLessons(paradigms)
    ]) {
      for (const exercise of lesson.exercises) {
        if (exercise.kind === "predict_output") {
          expect(exercise.acceptedOutputs.length, exercise.id).toBeGreaterThan(0);
          expect(exercise.acceptedOutputs.length, exercise.id).toBeLessThanOrEqual(2);
          const base = stripAccents(exercise.acceptedOutputs[0]!);
          for (const accepted of exercise.acceptedOutputs) {
            expect(accepted.trim().length, exercise.id).toBeGreaterThan(0);
            expect(stripAccents(accepted), exercise.id).toBe(base);
          }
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
