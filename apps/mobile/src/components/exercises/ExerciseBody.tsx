import React from "react";
import type { ClientExercise, ExamQuestion, ProgramFailure } from "@learn/shared";
import type { Answer } from "../../logic/types";
import { FillBlankExercise } from "./FillBlankExercise";
import { MultipleChoiceExercise } from "./MultipleChoiceExercise";
import { OrderStepsExercise } from "./OrderStepsExercise";
import { PredictOutputExercise } from "./PredictOutputExercise";
import { WriteCodeExercise } from "./WriteCodeExercise";

interface Props {
  exercise: ClientExercise | ExamQuestion;
  answer: Answer | null;
  onChange: (answer: Answer) => void;
  disabled: boolean;
  /** A program can be tried before grading; never in an exam. */
  canRun?: boolean;
  /** Why the program that was graded is wrong. */
  failure?: ProgramFailure;
}

/** Shared exercise renderer used by lessons, review and the section exam. */
export function ExerciseBody({ exercise, answer, onChange, disabled, canRun = false, failure }: Props) {
  switch (exercise.kind) {
    case "mc":
      return (
        <MultipleChoiceExercise
          exercise={exercise as Extract<ClientExercise, { kind: "mc" }>}
          answer={answer}
          onChange={onChange}
          disabled={disabled}
        />
      );
    case "fill_blank":
      return (
        <FillBlankExercise
          exercise={exercise as Extract<ClientExercise, { kind: "fill_blank" }>}
          answer={answer}
          onChange={onChange}
          disabled={disabled}
        />
      );
    case "predict_output":
      return (
        <PredictOutputExercise
          exercise={exercise as Extract<ClientExercise, { kind: "predict_output" }>}
          answer={answer}
          onChange={onChange}
          disabled={disabled}
        />
      );
    case "write_code":
      return (
        <WriteCodeExercise
          key={exercise.id}
          exercise={exercise}
          answer={answer}
          onChange={onChange}
          disabled={disabled}
          canRun={canRun}
          failure={failure}
        />
      );
    case "order_steps": {
      const currentSteps =
        answer?.kind === "order_steps" ? answer.steps : exercise.steps;
      return (
        <OrderStepsExercise
          steps={currentSteps}
          disabled={disabled}
          onChange={(steps) => onChange({ kind: "order_steps", steps })}
        />
      );
    }
  }
}
