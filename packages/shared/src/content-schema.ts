import { z } from "zod";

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
  concept: z.string().min(1)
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
  concept: z.string().min(1)
});
export type FillBlankExercise = z.infer<typeof FillBlankExercise>;

/** Order the steps of an algorithm. */
export const OrderStepsExercise = z.object({
  kind: z.literal("order_steps"),
  id: z.string().min(1),
  prompt: z.string().min(1),
  /** Shown shuffled to the learner; stored in the correct order. */
  steps: z.array(z.string().min(1)).min(2),
  explanation: z.string().min(1),
  concept: z.string().min(1)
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
  concept: z.string().min(1)
});
export type PredictOutputExercise = z.infer<typeof PredictOutputExercise>;

export const Exercise = z.discriminatedUnion("kind", [
  MultipleChoiceExercise,
  FillBlankExercise,
  OrderStepsExercise,
  PredictOutputExercise
]);
export type Exercise = z.infer<typeof Exercise>;

/** The four kinds, in a fixed order for tests and UI mapping. */
export const EXERCISE_KINDS = ["mc", "fill_blank", "order_steps", "predict_output"] as const;
export type ExerciseKind = (typeof EXERCISE_KINDS)[number];

// ---------------------------------------------------------------------------
// Lesson / Stage / Path
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Theory cards
// ---------------------------------------------------------------------------

/** The closed set of animated diagrams a theory card may request. */
export const LESSON_CARD_VISUALS = [
  "parts-to-system",
  "input-process-output",
  "feedback-loop",
  "boundary-environment",
  "nested-subsystems",
  "software-system"
] as const;
export type LessonCardVisual = (typeof LESSON_CARD_VISUALS)[number];

/** Short theory card: one idea, about 40 words maximum. */
export const LessonCard = z.object({
  title: z.string().min(1),
  text: z
    .string()
    .min(1)
    .refine((value) => value.trim().split(/\s+/).length <= 40, {
      message: "Lesson card text must be 40 words or fewer"
    }),
  visual: z.enum(LESSON_CARD_VISUALS).optional()
});
export type LessonCard = z.infer<typeof LessonCard>;

export const Lesson = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  /** Short theory shown before the exercises; fallback when no cards exist. */
  summary: z.string().min(1),
  /** Optional guided theory cards; lessons without them use `summary`. */
  cards: z.array(LessonCard).min(1).optional(),
  /** Difficulty grows within a stage: 1 = easiest lesson. */
  difficulty: z.number().int().min(1),
  exercises: z.array(Exercise).min(1)
});
export type Lesson = z.infer<typeof Lesson>;

export const Stage = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  /** Stage ids that must be complete before this stage unlocks; empty means open. */
  dependsOn: z.array(z.string().min(1)).default([]),
  lessons: z.array(Lesson).min(1)
});
export type Stage = z.infer<typeof Stage>;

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

export const Path = z
  .object({
    id: z.string().min(1),
    title: z.string().min(1),
    version: z.string().min(1),
    stages: z.array(Stage).min(1)
  })
  .superRefine((path, ctx) => {
    try {
      validateStageGraph(path.stages);
    } catch (err) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: err instanceof Error ? err.message : String(err)
      });
    }
  });
export type Path = z.infer<typeof Path>;

// ---------------------------------------------------------------------------
// Answers and grading (server-side only; never sent to the client)
// ---------------------------------------------------------------------------

/** Learner answer for one exercise, tagged by kind. */
export const Answer = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("mc"), exerciseId: z.string(), selectedIndex: z.number().int().nonnegative() }),
  z.object({ kind: z.literal("fill_blank"), exerciseId: z.string(), selectedIndices: z.array(z.number().int().nonnegative()) }),
  z.object({ kind: z.literal("order_steps"), exerciseId: z.string(), steps: z.array(z.string().min(1)) }),
  z.object({ kind: z.literal("predict_output"), exerciseId: z.string(), output: z.string() })
]);
export type Answer = z.infer<typeof Answer>;

/** Server-side grading result for one exercise. */
export const GradeResult = z.object({
  exerciseId: z.string(),
  correct: z.boolean(),
  /** Always present, even when wrong: how the app teaches. */
  explanation: z.string().min(1),
  concept: z.string().min(1),
  xpEarned: z.number().int().nonnegative()
});
export type GradeResult = z.infer<typeof GradeResult>;
