import React from "react";
import type { ClientExercise, ExamQuestion } from "@learn/shared";
import type { Answer } from "../../logic/types";
import { FillBlankExercise } from "./FillBlankExercise";
import { MultipleChoiceExercise } from "./MultipleChoiceExercise";
import { OrderStepsExercise } from "./OrderStepsExercise";
import { PredictOutputExercise } from "./PredictOutputExercise";

interface Props {
  exercise: ClientExercise | ExamQuestion;
  answer: Answer | null;
  onChange: (answer: Answer) => void;
  disabled: boolean;
}

/** Shared exercise renderer used by lessons, review and the section exam. */
export function ExerciseBody({ exercise, answer, onChange, disabled }: Props) {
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
