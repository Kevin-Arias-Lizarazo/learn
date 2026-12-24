import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { CompleteLessonResponse } from "@learn/shared";
import { colors, radii, spacing, typography } from "../theme";
import { AnimatedCard } from "./kit/AnimatedCard";
import { CountingNumber } from "./kit/CountingNumber";
import { Pressable3D } from "./kit/Pressable3D";

interface Props {
  result: CompleteLessonResponse;
  correctCount: number;
  totalExercises: number;
  onBack: () => void;
}

/** Simple lesson completion summary (no roadmap/confetti in T3-T4). */
export function LessonComplete({ result, correctCount, totalExercises, onBack }: Props) {
  return (
    <AnimatedCard style={styles.card}>
      <Text style={styles.emoji}>{result.lessonCompleted ? "🪐" : "💫"}</Text>
      <Text style={styles.title}>
        {result.lessonCompleted ? "¡Lección completada!" : "Casi: repasá y volvé a intentar"}
      </Text>
      <Text style={styles.text}>
        {correctCount}/{totalExercises} correctas ·{" "}
        <CountingNumber value={result.xpEarned} prefix="+" suffix=" XP" style={styles.xp} />
      </Text>
      {result.unlockedLessonId ? (
        <Text style={styles.unlocked}>🔓 Nueva lección desbloqueada</Text>
      ) : null}
      <Pressable3D label="Volver al camino" onPress={onBack} style={styles.button} />
    </AnimatedCard>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: "center"
  },
  emoji: { fontSize: 52 },
  title: {
    ...typography.title,
    color: colors.text,
    textAlign: "center",
    marginTop: spacing.sm
  },
  text: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: "center",
    marginVertical: spacing.md
  },
  xp: { ...typography.bodyStrong, color: colors.warning },
  unlocked: {
    ...typography.bodyStrong,
    color: colors.warning,
    marginBottom: spacing.md
  },
  button: { alignSelf: "stretch" }
});
