import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { LevelInfo } from "../../logic/rewards";
import { colors, radii, spacing, typography } from "../../theme";
import { RobotMascot } from "../mascot/RobotMascot";
import { ProgressBar } from "../kit/ProgressBar";

interface Props {
  level: LevelInfo;
}

/** Level-up scene shown when a phase crosses a level threshold. */
export function LevelUpScene({ level }: Props) {
  const percent = Math.round(level.progress * 100);
  return (
    <View style={styles.card} accessibilityLiveRegion="polite">
      <View style={styles.row}>
        <RobotMascot mood="celebrating" size={54} />
        <View style={styles.textWrap}>
          <Text style={styles.kicker}>NIVEL {level.level}</Text>
          <Text style={styles.title}>¡Subiste de nivel!</Text>
          <Text style={styles.name}>{level.name}</Text>
        </View>
      </View>
      <ProgressBar
        value={level.progress}
        height={8}
        accessibilityLabel={`Progreso al nivel ${level.level + 1}`}
        accessibilityValue={{
          min: 0,
          max: 100,
          now: percent,
          text: level.isMax
            ? "Nivel máximo"
            : `${level.xpIntoLevel} de ${level.xpIntoLevel + (level.xpToNext ?? 0)} XP`
        }}
      />
      <Text style={styles.detail}>
        {level.isMax || level.xpToNext === null || !level.nextName
          ? "Llegaste al nivel máximo por ahora."
          : `Te faltan ${level.xpToNext} XP para ${level.nextName}.`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignSelf: "stretch",
    backgroundColor: colors.primaryDeep,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.primaryBright,
    padding: spacing.md,
    gap: spacing.sm
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  textWrap: { flex: 1 },
  kicker: {
    ...typography.label,
    color: colors.planetC
  },
  title: {
    ...typography.subtitle,
    color: colors.text
  },
  name: {
    ...typography.bodyStrong,
    color: colors.accent
  },
  detail: {
    ...typography.caption,
    color: colors.textSoft
  }
});
