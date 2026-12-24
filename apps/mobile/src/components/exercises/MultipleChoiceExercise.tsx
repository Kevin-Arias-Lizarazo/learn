import React from "react";
import { StyleSheet, View } from "react-native";
import type { ClientExercise } from "@learn/shared";
import type { Answer } from "../../logic/types";
import { spacing } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";

type McExercise = Extract<ClientExercise, { kind: "mc" }>;

interface Props {
  exercise: McExercise;
  answer: Answer | null;
  onChange: (answer: Answer) => void;
  disabled: boolean;
}

export function MultipleChoiceExercise({ exercise, answer, onChange, disabled }: Props) {
  const selectedIndex = answer?.kind === "mc" ? answer.selectedIndex : -1;
  return (
    <View style={styles.options}>
      {exercise.options.map((option, index) => (
        <Pressable3D
          key={index}
          label={option}
          variant={selectedIndex === index ? "primary" : "secondary"}
          onPress={() => onChange({ kind: "mc", selectedIndex: index })}
          disabled={disabled}
          accessibilityState={{ selected: selectedIndex === index }}
          style={styles.option}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  options: { gap: spacing.sm, marginBottom: spacing.lg },
  option: { marginBottom: 4 }
});
