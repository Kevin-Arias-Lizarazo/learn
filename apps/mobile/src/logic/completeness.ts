import type { ClientExercise } from "@learn/shared";
import type { Answer, AttemptPayload } from "./types";

/** Order steps start as the full list the learner sees; other kinds start empty. */
export function initialAnswerFor(exercise: ClientExercise): Answer | null {
  if (exercise.kind === "order_steps") {
    return { kind: "order_steps", steps: [...exercise.steps] };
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
  }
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
  }
}

function sameSteps(a: readonly string[], b: readonly string[]): boolean {
  const left = [...a].sort();
  const right = [...b].sort();
  return left.every((step, i) => step === right[i]);
}
