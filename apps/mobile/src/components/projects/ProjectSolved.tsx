import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import type { ProjectCheckResponse } from "@learn/shared";
import { playSfx } from "../../feedback";
import { levelUp } from "../../logic/rewards";
import { colors, radii, spacing, typography } from "../../theme";
import { ProgramSolution } from "../exercises/ProgramFeedback";
import { AnimatedCard, CountingNumber, Pressable3D } from "../kit";
import { Confetti } from "../rewards/Confetti";
import { LevelUpScene } from "../rewards/LevelUpScene";
import { ProjectMedal } from "./ProjectMedal";

interface Props {
  title: string;
  grade: ProjectCheckResponse;
  onList: () => void;
  onStay: () => void;
}

/** Celebration of the first time that a project is solved. */
export function ProjectSolved({ title, grade, onList, onStay }: Props) {
  const level = levelUp(grade.xp - grade.xpEarned, grade.xp);

  useEffect(() => playSfx("unlock"), []);

  return (
    <View style={styles.root}>
      <AnimatedCard style={styles.card}>
        <Confetti burstKey={1} count={36} />
        <ProjectMedal size={104} />
        <View accessible accessibilityLiveRegion="polite" accessibilityLabel={`¡Proyecto resuelto! Ganaste la medalla ${title} y ${grade.xpEarned} XP.`} style={styles.texts}>
          <Text style={styles.title}>¡Proyecto resuelto!</Text>
          <Text style={styles.name}>{title}</Text>
          <CountingNumber value={grade.xpEarned} duration={700} prefix="+" suffix=" XP" style={styles.xp} />
        </View>
        {level ? <LevelUpScene level={level} /> : null}
      </AnimatedCard>
      {grade.solution ? <ProgramSolution lines={grade.solution} /> : null}
      <Pressable3D label="Volver a los proyectos" size="lg" onPress={onList} />
      <Pressable3D label="Seguir con este programa" variant="secondary" onPress={onStay} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { width: "100%", maxWidth: 560, alignSelf: "center", gap: spacing.md },
  card: {
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.xl,
    borderRadius: radii.xl,
    borderWidth: 1.5,
    borderColor: colors.warning,
    backgroundColor: colors.bgGlow
  },
  texts: { alignItems: "center", gap: spacing.xs },
  title: { ...typography.title, color: colors.text, textAlign: "center" },
  name: { ...typography.bodyStrong, color: colors.primaryBright, textAlign: "center" },
  xp: { ...typography.subtitle, color: colors.warning }
});
