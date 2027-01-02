import React from "react";
import { View } from "react-native";
import type { ClientExercise, ProgramFailure } from "@learn/shared";
import { api } from "../../api";
import type { Answer } from "../../logic/types";
import { ProgramEditor } from "./ProgramEditor";
import { ProgramGoal } from "./ProgramGoal";
import { WindowExercise } from "./WindowExercise";

interface Props {
  exercise: Extract<ClientExercise, { kind: "write_code" }>;
  answer: Answer | null;
  onChange: (answer: Answer) => void;
  disabled: boolean;
  canRun: boolean;
  failure?: ProgramFailure;
}

/** A program to write: what it has to do and the editor. */
export function WriteCodeExercise({ exercise, answer, onChange, disabled, canRun, failure }: Props) {
  const { example } = exercise;
  const code = answer?.kind === "write_code" ? answer.code : "";
  const write = (next: string) => onChange({ kind: "write_code", code: next });
  if ("steps" in example) {
    return <WindowExercise asked={{ ...exercise, example }} code={code} onChange={write} disabled={disabled} canRun={canRun} failure={failure} />;
  }
  return (
    <View>
      <ProgramGoal asked={{ ...exercise, example }} />
      <ProgramEditor
        value={code}
        onChange={write}
        disabled={disabled}
        onRun={canRun ? (code) => api.runProgram(exercise.id, code) : undefined}
        lockedMessage="Esta fase está bloqueada. Completá la fase anterior para desbloquearla."
        failure={failure}
      />
    </View>
  );
}
