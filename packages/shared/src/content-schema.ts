import { z } from "zod";
import { checkWritten, tryItProblem } from "./pseudocode/check-scenes.js";
import { ERROR_CODES } from "./pseudocode/codes.js";
import { ProgramCode, ProgramFailure, ProgramTest } from "./pseudocode/index.js";
import { Scene } from "./pseudocode/scenes.js";
import { projectProblem } from "./projects.js";

export { checkProject, type ProjectRules } from "./projects.js";

/**
 * Content schema: how the learning material is structured.
 * Content is authored as data (JSON validated with Zod); the API serves it
 * and grades attempts server-side without ever exposing correct answers.
 */

// ---------------------------------------------------------------------------
// Exercise kinds
// ---------------------------------------------------------------------------

/** Multiple choice: pick one option. */
export const MultipleChoiceExercise = z.object({
  kind: z.literal("mc"),
  id: z.string().min(1),
  prompt: z.string().min(1),
  options: z.array(z.string().min(1)).min(2),
  correctIndex: z.number().int().nonnegative(),
  explanation: z.string().min(1),
  /** Concept this exercise teaches/drills; feeds the SRS queue on failure. */
  concept: z.string().min(1),
  /** Concepts needed beyond `concept`; declared and validated for teaching order. */
  requires: z.array(z.string().min(1))
});
export type MultipleChoiceExercise = z.infer<typeof MultipleChoiceExercise>;

/** Fill in the blank: complete pseudocode lines, each blank accepts one option. */
export const FillBlankExercise = z.object({
  kind: z.literal("fill_blank"),
  id: z.string().min(1),
  prompt: z.string().min(1),
  /** Lines of pseudocode; "___" marks a blank. */
  codeTemplate: z.array(z.string().min(1)).min(1),
  /** One option list per blank, in order of appearance. */
  blanks: z
    .array(
      z.object({
        options: z.array(z.string().min(1)).min(2),
        correctIndex: z.number().int().nonnegative()
      })
    )
    .min(1),
  explanation: z.string().min(1),
  concept: z.string().min(1),
  requires: z.array(z.string().min(1))
});
export type FillBlankExercise = z.infer<typeof FillBlankExercise>;

/** Order the steps of an algorithm. */
export const OrderStepsExercise = z.object({
  kind: z.literal("order_steps"),
  id: z.string().min(1),
  prompt: z.string().min(1),
  /** Shown shuffled to the learner; stored in the correct order. */
  steps: z
    .array(z.string().min(1))
    .min(2)
    .refine((steps) => new Set(steps).size === steps.length, {
      message: "Order steps exercise must not repeat a step"
    }),
  explanation: z.string().min(1),
  concept: z.string().min(1),
  requires: z.array(z.string().min(1))
});
export type OrderStepsExercise = z.infer<typeof OrderStepsExercise>;

/** Predict the output of a pseudocode snippet. */
export const PredictOutputExercise = z.object({
  kind: z.literal("predict_output"),
  id: z.string().min(1),
  prompt: z.string().min(1),
  /** Pseudocode shown to the learner. */
  code: z.array(z.string().min(1)).min(1),
  /** Accepted outputs, trimmed and case-insensitive compared. */
  acceptedOutputs: z.array(z.string().min(1)).min(1),
  explanation: z.string().min(1),
  concept: z.string().min(1),
  requires: z.array(z.string().min(1))
});
export type PredictOutputExercise = z.infer<typeof PredictOutputExercise>;

/** Write a program, checked by what it does. */
export const WriteCodeExercise = z.object({
  kind: z.literal("write_code"),
  id: z.string().min(1),
  prompt: z.string().min(1),
  /** Lines the editor starts with. */
  starter: z.array(z.string()).min(1).optional(),
  /** Words of the language the program has to use, such as PARA. */
  mustUse: z.array(z.string().min(1)).min(1).optional(),
  /** Words of the language the program must not use. */
  avoid: z.array(z.string().min(1)).min(1).optional(),
  /** Either `tests` or, when it opens a window, `scenes`. The first one is shown as an example; the others stay in the server. */
  tests: z.array(ProgramTest).min(1).max(5).optional(),
  scenes: z.array(Scene).min(1).max(5).optional(),
  /** One way to do it, shown after grading. */
  solution: z.array(z.string()).min(1).max(30),
  explanation: z.string().min(1),
  concept: z.string().min(1),
  requires: z.array(z.string().min(1))
});
export type WriteCodeExercise = z.infer<typeof WriteCodeExercise>;

export const Exercise = z
  .discriminatedUnion("kind", [
    MultipleChoiceExercise,
    FillBlankExercise,
    OrderStepsExercise,
    PredictOutputExercise,
    WriteCodeExercise
  ])
  .superRefine((exercise, ctx) => {
    if (exercise.kind !== "write_code") return;
    const refuse = (message: string) =>
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Exercise "${exercise.id}": ${message}` });
    if (Boolean(exercise.tests) === Boolean(exercise.scenes)) return refuse("it needs tests or scenes, one of the two");
    const failure = checkWritten(exercise.solution, exercise);
    if (failure) refuse(`the solution is not right: ${JSON.stringify(failure)}`);
    if (exercise.starter && !checkWritten(exercise.starter, exercise)) refuse("the starter is already right");
  });
export type Exercise = z.infer<typeof Exercise>;

/** The five kinds, in a fixed order for tests and UI mapping. */
export const EXERCISE_KINDS = ["mc", "fill_blank", "order_steps", "predict_output", "write_code"] as const;
export type ExerciseKind = (typeof EXERCISE_KINDS)[number];

// ---------------------------------------------------------------------------
// Lesson / Stage / Path
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Theory cards
// ---------------------------------------------------------------------------

/** Diagrams the app draws from data (a scene), listed by section. */
export const SCENE_VISUALS = [
  // Data structures
  "vector-access",
  "vector-shift",
  "matrix-cell",
  "array-grow",
  "linked-nodes",
  "linked-insert",
  "stack-lifo",
  "queue-fifo",
  "map-lookup",
  "hash-buckets",
  "set-unique",
  "tree-search",
  "graph-walk",
  "structure-choice",
  // Functional programming
  "pure-substitute",
  "pure-core",
  "immutable-copy",
  "version-history",
  "function-value",
  "function-factory",
  "map-each",
  "filter-gate",
  "reduce-fold",
  "compose-pipe",
  "head-tail",
  "maybe-value",
  "two-tracks",
  "lazy-take",
  "parallel-split",
  // Requirements and processes
  "need-to-feature",
  "five-whys",
  "vague-to-clear",
  "story-card",
  "given-when-then",
  "process-shapes",
  "priority-groups",
  "happy-and-other",
  "swim-lanes",
  "bottleneck",
  "as-is-to-be",
  "one-to-many",
  "order-states",
  "value-effort",
  "minimum-slice",
  "trace-links",
  // Architecture
  "quality-tradeoff",
  "coupling-change",
  "dependency-cycle",
  "layers-call",
  "layer-swap",
  "invert-dependency",
  "ports-adapters",
  "client-server",
  "keys-link",
  "transaction-undo",
  "cache-hit",
  "monolith-split",
  "message-queue",
  "publish-subscribe",
  "retry-wait",
  "load-balance",
  // Design patterns
  "factory-make",
  "builder-steps",
  "single-instance",
  "strategy-swap",
  "observer-notify",
  "adapter-plug",
  "facade-door",
  "decorator-wrap",
  "proxy-guard",
  "command-undo",
  "state-switch",
  "pattern-parts",
  "pattern-worth",
  "offline-commands",
  "composite-tree",
  "template-steps",
  "chain-pass",
  "iterator-walk"
] as const;
export type SceneVisualId = (typeof SCENE_VISUALS)[number];

/** The closed set of animated diagrams a theory card may request. */
export const LESSON_CARD_VISUALS = [
  "parts-to-system",
  "input-process-output",
  "feedback-loop",
  "boundary-environment",
  "nested-subsystems",
  "software-system",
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
  "synergy",
  "emergence",
  "entropy-order",
  "homeostasis",
  "equifinality",
  "open-closed-system",
  "black-box",
  "process-map",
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
  "problem-breakdown",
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
  "algorithm-properties",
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
  "paradigm-mix",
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
  "composition-swap",
  ...SCENE_VISUALS
] as const;
export type LessonCardVisual = (typeof LESSON_CARD_VISUALS)[number];

/** Ambient sound theme of a lesson; the app maps each one to its own audio. */
export const LESSON_SOUNDSCAPES = [
  "orbit",
  "machine",
  "network",
  "terminal",
  "memory",
  "crossroads",
  "engine"
] as const;
export type LessonSoundscape = (typeof LESSON_SOUNDSCAPES)[number];

/** File name of a published image: no folders and no svg, which can run code. */
export const ImageName = z.string().regex(/^[a-z0-9-]+\.(png|jpg|webp)$/);

/** A program to run right in the card, also one that fails on purpose. */
const TryIt = z
  .object({
    code: z.array(z.string()).min(1).max(30),
    /** What to do or to look at. */
    hint: z.string().min(1).optional(),
    /** The error it has to end with, at the start or when something happens. */
    fails: z.enum(ERROR_CODES).optional()
  })
  .superRefine((tryIt, ctx) => {
    const problem = tryItProblem(tryIt);
    if (problem) ctx.addIssue({ code: z.ZodIssueCode.custom, message: `To try: ${problem}` });
  });

/** Short theory card: one idea, about 40 words maximum. */
export const LessonCard = z.object({
  title: z.string().min(1),
  text: z
    .string()
    .min(1)
    .refine((value) => value.trim().split(/\s+/).length <= 40, {
      message: "Lesson card text must be 40 words or fewer"
    }),
  /** Example program, one instruction per line; not counted as card text. */
  code: z.array(z.string().min(1)).min(1).max(25).optional(),
  /** What the example program shows, one entry per ESCRIBIR. */
  output: z.array(z.string()).min(1).optional(),
  tryIt: TryIt.optional(),
  visual: z.enum(LESSON_CARD_VISUALS).optional(),
  /** Picture besides or instead of the drawing; `alt` is read aloud. */
  image: z.object({ name: ImageName, alt: z.string().min(1) }).optional(),
  /** Concept ids this card teaches; used to validate learning order. */
  teaches: z.array(z.string().min(1)).min(1)
});
export type LessonCard = z.infer<typeof LessonCard>;

export const Lesson = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  /** Short theory shown before the exercises; fallback when no cards exist. */
  summary: z.string().min(1),
  /** Optional guided theory cards; lessons without them use `summary`. */
  cards: z.array(LessonCard).min(1).optional(),
  /** Ambient sound theme; lessons without one stay silent. */
  soundscape: z.enum(LESSON_SOUNDSCAPES).optional(),
  /** Difficulty grows within a stage: 1 = easiest lesson. */
  difficulty: z.number().int().min(1),
  exercises: z.array(Exercise).min(1)
});
export type Lesson = z.infer<typeof Lesson>;

export const Topic = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  /** Phases of this topic, in learning order. */
  lessons: z.array(Lesson).min(1)
});
export type Topic = z.infer<typeof Topic>;

/** One problem to solve with a whole program, with almost no help. */
export const Project = z
  .object({
    id: z.string().min(1),
    /** It opens when this section is finished. */
    stageId: z.string().min(1),
    title: z.string().min(1),
    /** Paragraphs. */
    statement: z.array(z.string().min(1)).min(1),
    mustUse: z.array(z.string().min(1)).min(1).optional(),
    avoid: z.array(z.string().min(1)).min(1).optional(),
    /** Either `tests` or, when it opens a window, `scenes`. The first one is shown as an example; the others stay in the server. */
    tests: z.array(ProgramTest).min(2).max(6).optional(),
    scenes: z.array(Scene).min(2).max(6).optional(),
    /** One way to do it, never shown before it is solved. */
    solution: z.array(z.string()).min(1).max(60),
    /** Paragraphs for whoever solved it. */
    ending: z.array(z.string().min(1)).min(1).optional(),
    requires: z.array(z.string().min(1))
  })
  .superRefine((project, ctx) => {
    const problem = projectProblem(project);
    if (problem) ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Project "${project.id}": ${problem}` });
  });
export type Project = z.infer<typeof Project>;

export const Stage = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  /** Stage ids that must be complete before this stage unlocks; empty means open. */
  dependsOn: z.array(z.string().min(1)).default([]),
  /** Topic circles on the section path, in unlock order. */
  topics: z.array(Topic).min(1)
});
export type Stage = z.infer<typeof Stage>;

/** Flat ordered list of a stage's phases (topic order, phase order inside). */
export function stageLessons<L>(stage: {
  topics: ReadonlyArray<{ lessons: ReadonlyArray<L> }>;
}): L[] {
  return stage.topics.flatMap((topic) => [...topic.lessons]);
}

/** Flat ordered list of every phase in the path. */
export function pathLessons<L>(path: {
  stages: ReadonlyArray<{ topics: ReadonlyArray<{ lessons: ReadonlyArray<L> }> }>;
}): L[] {
  return path.stages.flatMap((stage) => stageLessons(stage));
}

/** A future section shown on the roadmap; not playable yet. */
export const PlannedStage = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  dependsOn: z.array(z.string().min(1)).default([])
});
export type PlannedStage = z.infer<typeof PlannedStage>;

/**
 * Validate a stage dependency graph: unique ids, known dependencies and no
 * cycles. Throws with a descriptive message on the first problem found.
 */
export function validateStageGraph(
  stages: ReadonlyArray<{ id: string; dependsOn: readonly string[] }>
): void {
  const ids = new Set<string>();
  for (const stage of stages) {
    if (ids.has(stage.id)) throw new Error(`Duplicate stage id: ${stage.id}`);
    ids.add(stage.id);
  }
  for (const stage of stages) {
    for (const dep of stage.dependsOn) {
      if (!ids.has(dep)) {
        throw new Error(`Unknown dependency "${dep}" in stage "${stage.id}"`);
      }
    }
  }
  const byId = new Map(stages.map((stage) => [stage.id, stage]));
  const state = new Map<string, "visiting" | "done">();
  const visit = (id: string, trail: string[]): void => {
    const mark = state.get(id);
    if (mark === "done") return;
    if (mark === "visiting") {
      const cycle = [...trail.slice(trail.indexOf(id)), id].join(" -> ");
      throw new Error(`Stage dependency cycle detected: ${cycle}`);
    }
    state.set(id, "visiting");
    const stage = byId.get(id);
    if (stage) {
      for (const dep of stage.dependsOn) visit(dep, [...trail, id]);
    }
    state.set(id, "done");
  };
  for (const stage of stages) visit(stage.id, []);
}

/** Concepts that the cards of a section and of every section it depends on teach; the graph has to be valid. */
function taughtWithDependencies(
  stages: ReadonlyArray<{
    id: string;
    dependsOn: readonly string[];
    topics: ReadonlyArray<{ lessons: ReadonlyArray<{ cards?: ReadonlyArray<{ teaches: readonly string[] }> }> }>;
  }>
): (stageId: string) => Set<string> {
  const byId = new Map(stages.map((stage) => [stage.id, stage]));
  const known = new Map<string, Set<string>>();
  const taughtBy = (stageId: string): Set<string> => {
    const cached = known.get(stageId);
    if (cached) return cached;
    const stage = byId.get(stageId)!;
    const taught = new Set(stageLessons(stage).flatMap((lesson) => (lesson.cards ?? []).flatMap((card) => card.teaches)));
    for (const dep of stage.dependsOn) {
      for (const concept of taughtBy(dep)) taught.add(concept);
    }
    known.set(stageId, taught);
    return taught;
  };
  return taughtBy;
}

/**
 * Validate that every exercise concept and requirement is taught by a card
 * in the same lesson or earlier, along stages in dependency order and lessons
 * in order. A dependency stage is guaranteed complete before this one unlocks;
 * an unrelated sibling stage is not.
 */
export function validateLearningOrder(
  stages: ReadonlyArray<{
    id: string;
    dependsOn: readonly string[];
    topics: ReadonlyArray<{
      lessons: ReadonlyArray<{
        id: string;
        cards?: ReadonlyArray<{ teaches: readonly string[] }>;
        exercises: ReadonlyArray<{
          id: string;
          concept: string;
          requires?: readonly string[];
        }>;
      }>;
    }>;
  }>
): void {
  validateStageGraph(stages);
  const byId = new Map(stages.map((stage) => [stage.id, stage]));
  const taughtBy = taughtWithDependencies(stages);

  const order: string[] = [];
  const visited = new Set<string>();
  const visit = (id: string): void => {
    if (visited.has(id)) return;
    visited.add(id);
    for (const dep of byId.get(id)?.dependsOn ?? []) visit(dep);
    order.push(id);
  };
  for (const stage of stages) visit(stage.id);

  for (const stageId of order) {
    const stage = byId.get(stageId)!;
    const taught = new Set<string>();
    for (const dep of stage.dependsOn) {
      for (const concept of taughtBy(dep)) taught.add(concept);
    }
    for (const topic of stage.topics) {
      for (const lesson of topic.lessons) {
        for (const card of lesson.cards ?? []) {
          for (const concept of card.teaches) taught.add(concept);
        }
        for (const exercise of lesson.exercises) {
          for (const concept of [exercise.concept, ...(exercise.requires ?? [])]) {
            if (!taught.has(concept)) {
              throw new Error(
                `Lesson "${lesson.id}" exercise "${exercise.id}" uses concept "${concept}" before any card teaches it`
              );
            }
          }
        }
      }
    }
  }
}

/**
 * Validate that topic, lesson and exercise ids are unique across the path.
 * Stage ids are checked by `validateStageGraph`.
 */
export function validateContentIds(
  stages: ReadonlyArray<{
    id: string;
    topics: ReadonlyArray<{
      id: string;
      lessons: ReadonlyArray<{ id: string; exercises: ReadonlyArray<{ id: string }> }>;
    }>;
  }>
): void {
  const topicIds = new Set<string>();
  const lessonIds = new Set<string>();
  const exerciseIds = new Set<string>();
  for (const stage of stages) {
    for (const topic of stage.topics) {
      if (topicIds.has(topic.id)) throw new Error(`Duplicate topic id: ${topic.id}`);
      topicIds.add(topic.id);
      for (const lesson of topic.lessons) {
        if (lessonIds.has(lesson.id)) throw new Error(`Duplicate lesson id: ${lesson.id}`);
        lessonIds.add(lesson.id);
        for (const exercise of lesson.exercises) {
          if (exerciseIds.has(exercise.id)) {
            throw new Error(`Duplicate exercise id: ${exercise.id}`);
          }
          exerciseIds.add(exercise.id);
        }
      }
    }
  }
}

/**
 * Validate that lesson difficulty never decreases along the path (stages in
 * order, topics in order, phases in order).
 */
export function validateDifficultyOrder(
  stages: ReadonlyArray<{
    topics: ReadonlyArray<{
      lessons: ReadonlyArray<{ id: string; difficulty: number }>;
    }>;
  }>
): void {
  let previous: { id: string; difficulty: number } | null = null;
  for (const stage of stages) {
    for (const topic of stage.topics) {
      for (const lesson of topic.lessons) {
        if (previous && lesson.difficulty < previous.difficulty) {
          throw new Error(
            `Lesson "${lesson.id}" has difficulty ${lesson.difficulty}, lower than lesson "${previous.id}" (${previous.difficulty}) along the path`
          );
        }
        previous = lesson;
      }
    }
  }
}

/**
 * Validate that every project has its own id, a section that exists and only
 * asks for what that section and the ones it depends on teach.
 */
function validateProjects(stages: Parameters<typeof validateLearningOrder>[0], projects: readonly Project[]): void {
  // Its problems are told once, by the check of the sections.
  if (projects.length === 0) return;
  validateStageGraph(stages);
  const taughtBy = taughtWithDependencies(stages);
  const stageIds = new Set(stages.map((stage) => stage.id));
  const ids = new Set(pathLessons({ stages }).flatMap((lesson) => [lesson.id, ...lesson.exercises.map((exercise) => exercise.id)]));
  for (const { id, stageId, requires } of projects) {
    if (ids.has(id)) throw new Error(`Duplicate project id: ${id}`);
    ids.add(id);
    if (!stageIds.has(stageId)) throw new Error(`Project "${id}" is in the unknown stage "${stageId}"`);
    const missing = requires.find((concept) => !taughtBy(stageId).has(concept));
    if (missing !== undefined) throw new Error(`Project "${id}" uses concept "${missing}" that its section does not teach`);
  }
}

type CheckedStages = Parameters<typeof validateLearningOrder>[0] &
  Parameters<typeof validateContentIds>[0] &
  Parameters<typeof validateDifficultyOrder>[0];

/** Everything a path has to fulfil beyond its shape, as schema issues. */
export function checkPath(path: { stages: CheckedStages; projects: readonly Project[] }, ctx: z.RefinementCtx): void {
  for (const validate of [
    validateStageGraph,
    validateContentIds,
    validateLearningOrder,
    validateDifficultyOrder,
    (stages: CheckedStages) => validateProjects(stages, path.projects)
  ]) {
    try {
      validate(path.stages);
    } catch (err) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: err instanceof Error ? err.message : String(err)
      });
    }
  }
}

export const Path = z
  .object({
    id: z.string().min(1),
    title: z.string().min(1),
    version: z.string().min(1),
    stages: z.array(Stage).min(1),
    /** Any number in each section; older material has none. */
    projects: z.array(Project).default([])
  })
  .superRefine(checkPath);
export type Path = z.infer<typeof Path>;

// ---------------------------------------------------------------------------
// Answers and grading (server-side only; never sent to the client)
// ---------------------------------------------------------------------------

/** Learner answer for one exercise, tagged by kind. */
export const Answer = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("mc"), exerciseId: z.string(), selectedIndex: z.number().int().nonnegative() }),
  z.object({ kind: z.literal("fill_blank"), exerciseId: z.string(), selectedIndices: z.array(z.number().int().nonnegative()) }),
  z.object({ kind: z.literal("order_steps"), exerciseId: z.string(), steps: z.array(z.string().min(1)) }),
  z.object({ kind: z.literal("predict_output"), exerciseId: z.string(), output: z.string() }),
  z.object({ kind: z.literal("write_code"), exerciseId: z.string(), code: ProgramCode })
]);
export type Answer = z.infer<typeof Answer>;

/** What the grade of a program adds: one way to do it and, when it is wrong, why. */
export const ProgramGrade = z.object({
  solution: z.array(z.string()).optional(),
  failure: ProgramFailure.optional()
});
export type ProgramGrade = z.infer<typeof ProgramGrade>;

/** Server-side grading result for one exercise. */
export const GradeResult = ProgramGrade.extend({
  exerciseId: z.string(),
  correct: z.boolean(),
  /** Always present, even when wrong: how the app teaches. */
  explanation: z.string().min(1),
  concept: z.string().min(1),
  xpEarned: z.number().int().nonnegative()
});
export type GradeResult = z.infer<typeof GradeResult>;
