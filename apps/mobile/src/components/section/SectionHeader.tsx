import React from "react";
import { Platform, Pressable, StatusBar, StyleSheet, Text, View } from "react-native";
import type { StageProgress } from "@learn/shared";
import { progressPercent, sectionProgressLabel } from "../../logic/section";
import { colors, radii, spacing, typography } from "../../theme";
import { ProgressBar } from "../kit/ProgressBar";

interface Props {
  stage: StageProgress;
  onOpenSidebar: () => void;
  onOpenMenu: () => void;
  /** A project opened and the list was not seen yet. */
  newProjects: boolean;
}

/** Fixed section header: sidebar button, section name and progress, quick menu button. */
export function SectionHeader({ stage, onOpenSidebar, onOpenMenu, newProjects }: Props) {
  const percent = progressPercent(stage.completedLessons, stage.totalLessons);
  const progressText = sectionProgressLabel(stage);

  return (
    <View style={styles.outer}>
      <View style={styles.inner}>
        <HeaderButton
          glyph="☰"
          text="Secciones"
          label="Abrir secciones"
          onPress={onOpenSidebar}
        />
        <View style={styles.centerBox}>
          <Text style={styles.sectionTitle} numberOfLines={2}>
            {stage.unlocked ? stage.title : `🔒 ${stage.title}`}
          </Text>
          <Text style={styles.progressText} numberOfLines={1}>
            {progressText}
          </Text>
          <ProgressBar
            value={percent / 100}
            height={8}
            accessibilityLabel={`Progreso de ${stage.title}`}
            accessibilityValue={{
              min: 0,
              max: 100,
              now: percent,
              text: progressText
            }}
          />
        </View>
        <HeaderButton
          glyph="⋮"
          text="Menú"
          label={newProjects ? "Abrir menú rápido. Hay proyectos nuevos" : "Abrir menú rápido"}
          dot={newProjects}
          onPress={onOpenMenu}
        />
      </View>
    </View>
  );
}

function HeaderButton({
  glyph,
  text,
  label,
  dot = false,
  onPress
}: {
  glyph: string;
  text: string;
  label: string;
  dot?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      focusable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={4}
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
    >
      {dot ? <View style={styles.dot} /> : null}
      <Text style={styles.buttonGlyph}>{glyph}</Text>
      <Text style={styles.buttonText} numberOfLines={1}>
        {text}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  outer: {
    paddingHorizontal: spacing.md,
    paddingTop:
      Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + spacing.sm : spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: colors.bgGlow,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft
  },
  inner: {
    width: "100%",
    maxWidth: 680,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm
  },
  button: {
    width: 66,
    minHeight: 56,
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xxs,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.primaryBright,
    backgroundColor: colors.surfaceRaised
  },
  buttonPressed: {
    backgroundColor: colors.surfacePressed,
    transform: [{ scale: 0.96 }]
  },
  dot: {
    position: "absolute",
    top: spacing.xs,
    right: spacing.xs,
    width: 10,
    height: 10,
    borderRadius: radii.pill,
    backgroundColor: colors.warning
  },
  buttonGlyph: {
    color: colors.text,
    fontSize: 20,
    lineHeight: 22,
    fontWeight: "800"
  },
  buttonText: {
    ...typography.caption,
    fontSize: 11,
    lineHeight: 14,
    color: colors.text
  },
  centerBox: {
    flex: 1,
    minWidth: 0,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xxs
  },
  sectionTitle: {
    ...typography.bodyStrong,
    fontSize: 16,
    lineHeight: 20,
    color: colors.text,
    textAlign: "center"
  },
  progressText: {
    ...typography.caption,
    fontSize: 11,
    lineHeight: 15,
    color: colors.textMuted,
    textAlign: "center"
  }
});
