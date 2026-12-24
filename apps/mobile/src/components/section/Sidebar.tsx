import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { PathResponse } from "@learn/shared";
import { buildSidebar } from "../../logic/section";
import { levelForXp, streakMessage } from "../../logic/rewards";
import { colors, radii, spacing, typography } from "../../theme";
import { CountingNumber } from "../kit/CountingNumber";
import { ProgressBar } from "../kit/ProgressBar";
import { StreakFlame } from "../rewards/StreakFlame";
import { Sheet } from "./Sheet";

interface Props {
  visible: boolean;
  onClose: () => void;
  path: PathResponse;
  selectedStageId: string;
  onSelectStage: (stageId: string) => void;
}

/** Sidebar with XP, streak, playable sections with progress and planned ones. */
export function Sidebar({
  visible,
  onClose,
  path,
  selectedStageId,
  onSelectStage
}: Props) {
  const entries = buildSidebar(path);
  const level = levelForXp(path.xp);
  const levelPercent = Math.round(level.progress * 100);

  return (
    <Sheet visible={visible} onClose={onClose} side="left" title="Secciones">
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.levelCard}>
          <View style={styles.levelHeader}>
            <Text style={styles.levelBadge}>NIVEL {level.level}</Text>
            <Text style={styles.levelName}>{level.name}</Text>
          </View>
          <ProgressBar
            value={level.progress}
            height={7}
            accessibilityLabel={`Progreso al nivel ${level.level + 1}`}
            accessibilityValue={{
              min: 0,
              max: 100,
              now: levelPercent,
              text: level.isMax
                ? "Nivel máximo"
                : `${level.xpIntoLevel} XP de ${level.xpIntoLevel + (level.xpToNext ?? 0)} XP`
            }}
          />
          <Text style={styles.levelDetail}>
            {level.isMax || level.xpToNext === null || !level.nextName
              ? "Nivel máximo alcanzado"
              : `Faltan ${level.xpToNext} XP para ${level.nextName}`}
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statPill}>
            <Text style={styles.statText}>
              ⭐ <CountingNumber value={path.xp} suffix=" XP" style={styles.statText} />
            </Text>
          </View>
          <View
            style={styles.statPill}
            accessible
            accessibilityLabel={streakMessage(path.streakDays)}
          >
            <StreakFlame days={path.streakDays} size={18} />
            <Text style={styles.streakStatText}>{streakMessage(path.streakDays)}</Text>
          </View>
        </View>

        {entries.map((entry) => {
          if (entry.kind === "planned") {
            return (
              <View key={entry.id} style={[styles.entry, styles.entryPlanned]}>
                <View style={styles.entryHeader}>
                  <Text style={styles.entryTitle}>{entry.title}</Text>
                  <Text style={styles.plannedBadge}>{entry.label}</Text>
                </View>
                <Text style={styles.entryDetail}>{entry.description}</Text>
              </View>
            );
          }
          const selected = entry.id === selectedStageId;
          return (
            <Pressable
              key={entry.id}
              onPress={() => onSelectStage(entry.id)}
              disabled={!entry.unlocked}
              focusable
              accessibilityRole="button"
              accessibilityLabel={`${entry.title}, ${entry.progressLabel}${
                entry.state === "locked" ? ", bloqueada" : ""
              }${selected ? ", sección actual" : ""}`}
              accessibilityState={{ disabled: !entry.unlocked, selected }}
              style={[
                styles.entry,
                selected && styles.entrySelected,
                entry.state === "locked" && styles.entryLocked
              ]}
            >
              <View style={styles.entryHeader}>
                <Text style={styles.entryTitle}>
                  {entry.state === "locked"
                    ? "🔒 "
                    : entry.state === "complete"
                      ? "✅ "
                      : ""}
                  {entry.title}
                </Text>
                <Text style={styles.entryProgress}>{entry.progressLabel}</Text>
              </View>
              <ProgressBar
                value={entry.percent / 100}
                height={8}
                accessibilityLabel={`Progreso de ${entry.title}`}
                accessibilityValue={{
                  min: 0,
                  max: 100,
                  now: entry.percent,
                  text: entry.progressLabel
                }}
              />
              {selected ? <Text style={styles.currentLabel}>Estás acá</Text> : null}
            </Pressable>
          );
        })}
      </ScrollView>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  scroll: { flexShrink: 1, minHeight: 0 },
  content: { paddingBottom: spacing.xxl, gap: spacing.md },
  levelCard: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.xs
  },
  levelHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    flexWrap: "wrap"
  },
  levelBadge: {
    ...typography.label,
    color: colors.accent
  },
  levelName: {
    ...typography.bodyStrong,
    fontSize: 15,
    color: colors.text,
    flex: 1
  },
  levelDetail: {
    ...typography.caption,
    color: colors.textMuted
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginBottom: spacing.xs
  },
  statPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs
  },
  statText: {
    ...typography.caption,
    color: colors.warning
  },
  streakStatText: {
    ...typography.caption,
    color: colors.textSoft
  },
  entry: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm
  },
  entrySelected: {
    borderColor: colors.primaryBright,
    backgroundColor: colors.surfaceSoft
  },
  entryLocked: {
    opacity: 0.6
  },
  entryPlanned: {
    borderStyle: "dashed",
    backgroundColor: colors.bgGlow
  },
  entryHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm
  },
  entryTitle: {
    ...typography.bodyStrong,
    fontSize: 15,
    color: colors.text,
    flex: 1
  },
  entryProgress: {
    ...typography.caption,
    color: colors.textMuted
  },
  entryDetail: {
    ...typography.caption,
    color: colors.textDim
  },
  plannedBadge: {
    ...typography.caption,
    fontSize: 11,
    color: colors.accent,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.accentDeep,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    overflow: "hidden"
  },
  currentLabel: {
    ...typography.caption,
    fontSize: 11,
    color: colors.primaryBright
  }
});
