import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import type { ClientExercise } from "@learn/shared";
import type { Answer } from "../../logic/types";
import { colors, radii, spacing, typography } from "../../theme";
import { CodeLines } from "../CodeLines";
import { Reveal } from "../kit/Reveal";

type PredictExercise = Extract<ClientExercise, { kind: "predict_output" }>;

interface Props {
  exercise: PredictExercise;
  answer: Answer | null;
  onChange: (answer: Answer) => void;
  disabled: boolean;
}

export function PredictOutputExercise({ exercise, answer, onChange, disabled }: Props) {
  const value = answer?.kind === "predict_output" ? answer.output : "";
  return (
    <View>
      <Reveal key={`code-${exercise.id}`} delay={40} slide={12}>
      <View style={styles.codeBlock}>
        <CodeLines lines={exercise.code} />
      </View>
      </Reveal>
      <Reveal key={`input-${exercise.id}`} delay={130} slide={10}>
      <TextInput
        style={styles.input}
        placeholder="Salida…"
        placeholderTextColor={colors.textDim}
        editable={!disabled}
        value={value}
        onChangeText={(text) => onChange({ kind: "predict_output", output: text })}
        accessibilityLabel="Respuesta: salida del código"
      />
      </Reveal>
    </View>
  );
}

const styles = StyleSheet.create({
  codeBlock: {
    backgroundColor: colors.bgGlow,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    padding: spacing.md,
    marginBottom: spacing.md
  },
  input: {
    backgroundColor: colors.surfaceRaised,
    color: colors.text,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    fontSize: 16,
    marginBottom: spacing.md
  }
});
