import { ProgramCode, type ClientExercise } from "@learn/shared";
import type { Answer, AttemptPayload } from "./types";

/** Order steps and programs start with what the learner sees; other kinds start empty. */
export function initialAnswerFor(exercise: ClientExercise): Answer | null {
  if (exercise.kind === "order_steps") {
    return { kind: "order_steps", steps: [...exercise.steps] };
  }
  if (exercise.kind === "write_code") {
    return { kind: "write_code", code: (exercise.starter ?? []).join("\n") };
  }
  return null;
}

export function isAnswerComplete(
  exercise: ClientExercise,
  answer: Answer | null
): boolean {
  if (!answer) return false;
  switch (exercise.kind) {
    case "mc":
      return (
        answer.kind === "mc" &&
        Number.isInteger(answer.selectedIndex) &&
        answer.selectedIndex >= 0 &&
        answer.selectedIndex < exercise.options.length
      );
    case "fill_blank":
      return (
        answer.kind === "fill_blank" &&
        answer.selectedIndices.length === exercise.blanks.length &&
        exercise.blanks.every((blank, i) => {
          const selected = answer.selectedIndices[i];
          return (
            typeof selected === "number" &&
            Number.isInteger(selected) &&
            selected >= 0 &&
            selected < blank.options.length
          );
        })
      );
    case "order_steps":
      return (
        answer.kind === "order_steps" &&
        answer.steps.length === exercise.steps.length &&
        sameSteps(answer.steps, exercise.steps)
      );
    case "predict_output":
      return answer.kind === "predict_output" && answer.output.trim().length > 0;
    case "write_code":
      return answer.kind === "write_code" && isProgramReady(answer.code);
  }
}

/** There is something written and it fits. */
export const isProgramReady = (code: string) => code.trim().length > 0 && ProgramCode.safeParse(code).success;

export const PROGRAM_TOO_LONG = "El programa es demasiado largo: entran 200 líneas y 8.000 caracteres.";

/** What is missing to grade a program. */
export function programHint(answer: Answer | null): string {
  return answer?.kind === "write_code" && answer.code.trim().length > 0
    ? PROGRAM_TOO_LONG
    : "Escribí el programa para corregirlo.";
}

/** Clean payload for POST /attempts; null when incomplete, never containing -1. */
export function prepareAttemptPayload(
  exercise: ClientExercise,
  answer: Answer | null
): AttemptPayload | null {
  if (!answer || !isAnswerComplete(exercise, answer)) return null;
  switch (exercise.kind) {
    case "mc":
      return answer.kind === "mc"
        ? { kind: "mc", selectedIndex: answer.selectedIndex }
        : null;
    case "fill_blank":
      return answer.kind === "fill_blank"
        ? {
            kind: "fill_blank",
            selectedIndices: answer.selectedIndices.slice(0, exercise.blanks.length)
          }
        : null;
    case "order_steps":
      return answer.kind === "order_steps"
        ? { kind: "order_steps", steps: [...answer.steps] }
        : null;
    case "predict_output":
      return answer.kind === "predict_output"
        ? { kind: "predict_output", output: answer.output }
        : null;
    case "write_code":
      return answer.kind === "write_code" ? { kind: "write_code", code: answer.code } : null;
  }
}

function sameSteps(a: readonly string[], b: readonly string[]): boolean {
  const left = [...a].sort();
  const right = [...b].sort();
  return left.every((step, i) => step === right[i]);
}
