import {
  Answer,
  type Exercise,
  type ProgramGrade
} from "./content-schema.js";
import { pathLessons, stageLessons } from "./content-schema.js";
import type { MaterialLesson, MaterialPath } from "./material.js";
import type { ClientExercise } from "./protocol.js";
import { EXAM_QUESTION_COUNT } from "./progression.js";
import { checkWritten } from "./pseudocode/check-scenes.js";
import { programLines } from "./pseudocode/index.js";

/** Client-facing exercise shape: answer fields stripped, order shuffled. */
export function stripExercise(exercise: Exercise): ClientExercise {
  if (exercise.kind === "mc") {
    const { correctIndex: _correctIndex, requires: _requires, ...rest } = exercise;
    return rest;
  }
  if (exercise.kind === "fill_blank") {
    const { blanks, requires: _requires, ...rest } = exercise;
    return { ...rest, blanks: blanks.map(({ correctIndex: _correctIndex, ...b }) => b) };
  }
  if (exercise.kind === "predict_output") {
    const { acceptedOutputs: _acceptedOutputs, requires: _requires, ...rest } = exercise;
    return rest;
  }
  if (exercise.kind === "write_code") {
    const { id, kind, prompt, starter, mustUse, avoid, tests, scenes } = exercise;
    return {
      id,
      kind,
      prompt,
      ...(starter && { starter }),
      ...(mustUse && { mustUse }),
      ...(avoid && { avoid }),
      example: (scenes ?? tests)![0]!
    };
  }
  // order_steps: the stored order IS the answer; send shuffled steps and
  // never serve them already in the correct order.
  const { requires: _requires, steps: storedSteps, ...rest } = exercise;
  const steps = [...storedSteps];
  for (let i = steps.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [steps[i], steps[j]] = [steps[j]!, steps[i]!];
  }
  if (steps.length > 1 && steps.every((step, i) => step === storedSteps[i])) {
    [steps[0], steps[1]] = [steps[1]!, steps[0]!];
  }
  return { ...rest, steps };
}

/** Total exercises in the whole path, to compute best scores consistently. */
export function lessonExerciseCount(lesson: MaterialLesson): number {
  return lesson.exercises.length;
}

export function findExercise(
  path: MaterialPath,
  exerciseId: string
): { exercise: Exercise; lesson: MaterialLesson } | null {
  for (const lesson of pathLessons(path)) {
    for (const exercise of lesson.exercises) {
      if (exercise.id === exerciseId) return { exercise, lesson };
    }
  }
  return null;
}

/** Number of questions in one exam attempt for a section. */
export function examQuestionCount(path: MaterialPath, stageId: string): number {
  const stage = path.stages.find((s) => s.id === stageId);
  if (!stage) return 0;
  const pool = stageLessons(stage).flatMap((lesson) => lesson.exercises);
  return Math.min(EXAM_QUESTION_COUNT, pool.length);
}

/** Whether an answer is right; the grade of a program also tells why not. */
export function checkAnswer(exercise: Exercise, answer: Answer): { correct: boolean } & ProgramGrade {
  if (exercise.kind !== "write_code") return { correct: isAnswerCorrect(exercise, answer) };
  if (answer.kind !== "write_code") return { correct: false };
  const failure = checkWritten(programLines(answer.code), exercise);
  return { correct: !failure, solution: exercise.solution, ...(failure && { failure }) };
}

/** Pure correctness check for one exercise against a typed answer. */
export function isAnswerCorrect(exercise: Exercise, answer: Answer): boolean {
  switch (exercise.kind) {
    case "mc":
      return answer.kind === "mc" && answer.selectedIndex === exercise.correctIndex;
    case "fill_blank":
      return (
        answer.kind === "fill_blank" &&
        answer.selectedIndices.length === exercise.blanks.length &&
        exercise.blanks.every((blank, i) => answer.selectedIndices[i] === blank.correctIndex)
      );
    case "order_steps":
      // The answer is the chosen sequence of step TEXTS (steps arrive
      // shuffled to the client, so indices would be meaningless there).
      return (
        answer.kind === "order_steps" &&
        answer.steps != null &&
        answer.steps.length === exercise.steps.length &&
        answer.steps.every((step, position) => step === exercise.steps[position])
      );
    case "predict_output":
      return (
        answer.kind === "predict_output" &&
        exercise.acceptedOutputs.some(
          (accepted) => accepted.trim().toLowerCase() === answer.output.trim().toLowerCase()
        )
      );
    case "write_code":
      return checkAnswer(exercise, answer).correct;
  }
}

/** What a learner who knows it would answer. */
export function correctAnswer(exercise: Exercise): object {
  switch (exercise.kind) {
    case "mc":
      return { selectedIndex: exercise.correctIndex };
    case "fill_blank":
      return { selectedIndices: exercise.blanks.map((blank) => blank.correctIndex) };
    case "order_steps":
      return { steps: exercise.steps };
    case "predict_output":
      return { output: exercise.acceptedOutputs[0] };
    case "write_code":
      return { code: exercise.solution.join("\n") };
  }
}

/** Parse an answer against the exercise's kind; null when the shape mismatches. */
export function parseAnswer(exercise: Exercise, rawAnswer: unknown): Answer | null {
  const parsed = Answer.safeParse({ kind: exercise.kind, exerciseId: exercise.id, ...(rawAnswer as object) });
  return parsed.success ? parsed.data : null;
}
