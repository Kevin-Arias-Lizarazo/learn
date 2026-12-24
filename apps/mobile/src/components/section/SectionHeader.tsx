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
}

/** Fixed section header: diamond sidebar button, section name and progress, diamond quick menu. */
export function SectionHeader({ stage, onOpenSidebar, onOpenMenu }: Props) {
  const percent = progressPercent(stage.completedLessons, stage.totalLessons);
  const progressText = sectionProgressLabel(stage);

  return (
    <View style={styles.outer}>
      <View style={styles.inner}>
        <DiamondButton
          glyph="☰"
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
        <DiamondButton glyph="⋮" label="Abrir menú rápido" onPress={onOpenMenu} />
      </View>
    </View>
  );
}

function DiamondButton({
  glyph,
  label,
  onPress
}: {
  glyph: string;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      focusable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={6}
      style={styles.diamondHit}
    >
      <View style={styles.diamond}>
        <Text style={styles.diamondGlyph}>{glyph}</Text>
      </View>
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
  diamondHit: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center"
  },
  diamond: {
    width: 34,
    height: 34,
    borderRadius: radii.sm,
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1.5,
    borderColor: colors.primaryBright,
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "45deg" }]
  },
  diamondGlyph: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "800",
    transform: [{ rotate: "-45deg" }]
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
