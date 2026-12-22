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

export const Lesson = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  /** Short theory shown before the exercises. */
  summary: z.string().min(1),
  /** Difficulty grows within a stage: 1 = easiest lesson. */
  difficulty: z.number().int().min(1),
  exercises: z.array(Exercise).min(1)
});
export type Lesson = z.infer<typeof Lesson>;

export const Stage = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  lessons: z.array(Lesson).min(1)
});
export type Stage = z.infer<typeof Stage>;

export const Path = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  version: z.string().min(1),
  stages: z.array(Stage).min(1)
});
export type Path = z.infer<typeof Path>;

// ---------------------------------------------------------------------------
// Answers and grading (server-side only; never sent to the client)
// ---------------------------------------------------------------------------

/** Learner answer for one exercise, tagged by kind. */
export const Answer = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("mc"), exerciseId: z.string(), selectedIndex: z.number().int().nonnegative() }),
  z.object({ kind: z.literal("fill_blank"), exerciseId: z.string(), selectedIndices: z.array(z.number().int().nonnegative()) }),
  z.object({ kind: z.literal("order_steps"), exerciseId: z.string(), stepOrder: z.array(z.number().int().nonnegative()) }),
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
