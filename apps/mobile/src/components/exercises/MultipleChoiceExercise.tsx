import React from "react";
import { StyleSheet, View } from "react-native";
import type { ClientExercise } from "@learn/shared";
import type { Answer } from "../../logic/types";
import { motion, spacing } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";
import { Reveal } from "../kit/Reveal";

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
        <Reveal
          key={`${exercise.id}-${index}`}
          delay={80 + index * motion.stagger.fast}
          slide={14}
          scale={0.97}
        >
          <Pressable3D
            label={option}
            variant={selectedIndex === index ? "primary" : "secondary"}
            selected={selectedIndex === index}
            onPress={() => onChange({ kind: "mc", selectedIndex: index })}
            disabled={disabled}
            accessibilityState={{ selected: selectedIndex === index }}
            style={styles.option}
          />
        </Reveal>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  options: { gap: spacing.sm, marginBottom: spacing.lg },
  option: { marginBottom: 4 }
});
