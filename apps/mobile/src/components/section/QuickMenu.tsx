import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { PathResponse, StageProgress } from "@learn/shared";
import { buildRoadmap } from "../../logic/section";
import { colors, radii, spacing, typography } from "../../theme";
import * as SoundModule from "../sound/SoundPicker";
import { Sheet } from "./Sheet";

const SoundPicker: React.ComponentType =
  (SoundModule as { SoundPicker?: React.ComponentType }).SoundPicker ??
  (SoundModule as { default?: React.ComponentType }).default ??
  (() => null);

interface Props {
  visible: boolean;
  onClose: () => void;
  path: PathResponse;
  stage: StageProgress;
  onOpenReview: () => void;
  onOpenExam: () => void;
}

type MenuView = "menu" | "roadmap";

function examMenuDetail(stage: StageProgress): { detail: string; enabled: boolean } {
  const { exam } = stage;
  if (exam.passed) {
    return { detail: `Aprobado · mejor ${exam.bestPercent}%`, enabled: false };
  }
  if (exam.openAttempt) {
    return { detail: "En curso · podés continuarlo", enabled: true };
  }
  if (!stage.unlocked) {
    return { detail: "Sección bloqueada", enabled: false };
  }
  if (stage.totalLessons > 0 && stage.completedLessons >= stage.totalLessons) {
    return { detail: "Sección completada", enabled: false };
  }
  if (exam.available) {
    return {
      detail: `Disponible · ${exam.questionCount} preguntas, hasta ${exam.maxMistakes} faltas`,
      enabled: true
    };
  }
  return { detail: "No disponible por ahora", enabled: false };
}

/** Quick menu: review, skip exam, sound picker and simple roadmap. */
export function QuickMenu({
  visible,
  onClose,
  path,
  stage,
  onOpenReview,
  onOpenExam
}: Props) {
  const [view, setView] = useState<MenuView>("menu");

  useEffect(() => {
    if (!visible) setView("menu");
  }, [visible]);

  const exam = examMenuDetail(stage);
  const roadmap = buildRoadmap(path);

  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      side="bottom"
      title={view === "roadmap" ? "Hoja de ruta" : "Menú rápido"}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {view === "menu" ? (
          <>
            <MenuRow
              title="Repasar conceptos"
              detail="Los conceptos que fallaste vuelven cuando toca."
              onPress={() => {
                onOpenReview();
              }}
            />
            <MenuRow
              title="Examen para saltar la sección"
              detail={exam.detail}
              disabled={!exam.enabled}
              onPress={() => {
                if (!exam.enabled) return;
                onOpenExam();
              }}
            />
            <View style={styles.soundBlock}>
              <SoundPicker />
            </View>
            <MenuRow
              title="Hoja de ruta"
              detail="Qué secciones hay y qué desbloquea cada una."
              onPress={() => setView("roadmap")}
            />
          </>
        ) : (
          <>
            <Pressable
              onPress={() => setView("menu")}
              focusable
              accessibilityRole="button"
              accessibilityLabel="Volver al menú rápido"
              style={styles.backButton}
            >
              <Text style={styles.backText}>← Volver al menú</Text>
            </Pressable>
            {roadmap.map((entry) => (
              <View key={entry.id} style={styles.roadmapRow}>
                <View style={styles.roadmapHeader}>
                  <Text style={styles.roadmapTitle}>{entry.title}</Text>
                  <Text
                    style={[
                      styles.roadmapBadge,
                      entry.status === "available" && styles.roadmapBadgeOpen,
                      entry.status === "complete" && styles.roadmapBadgeDone
                    ]}
                  >
                    {entry.status === "available"
                      ? "Disponible"
                      : entry.status === "complete"
                        ? "Completada"
                        : entry.status === "locked"
                          ? "Bloqueada"
                          : "Próximamente"}
                  </Text>
                </View>
                <Text style={styles.roadmapUnlock}>{entry.unlockText}</Text>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </Sheet>
  );
}

function MenuRow({
  title,
  detail,
  onPress,
  disabled = false
}: {
  title: string;
  detail: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      focusable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${detail}`}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.menuRow,
        disabled && styles.menuRowDisabled,
        pressed && !disabled && styles.menuRowPressed
      ]}
    >
      <Text style={styles.menuTitle}>{title}</Text>
      <Text style={styles.menuDetail}>{detail}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scroll: { flexShrink: 1, minHeight: 0 },
  content: { paddingBottom: spacing.xxl, gap: spacing.sm },
  menuRow: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    minHeight: 56,
    justifyContent: "center"
  },
  menuRowPressed: {
    backgroundColor: colors.surfaceSoft,
    borderColor: colors.primary
  },
  menuRowDisabled: {
    opacity: 0.55
  },
  menuTitle: {
    ...typography.bodyStrong,
    fontSize: 15,
    color: colors.text
  },
  menuDetail: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xxs
  },
  soundBlock: {
    marginTop: spacing.xs
  },
  backButton: {
    alignSelf: "flex-start",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xs
  },
  backText: {
    ...typography.caption,
    color: colors.textSoft
  },
  roadmapRow: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.xs
  },
  roadmapHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm
  },
  roadmapTitle: {
    ...typography.bodyStrong,
    fontSize: 15,
    color: colors.text,
    flex: 1
  },
  roadmapBadge: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textDim,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    overflow: "hidden"
  },
  roadmapBadgeOpen: {
    color: colors.accent,
    borderColor: colors.accentDeep
  },
  roadmapBadgeDone: {
    color: colors.success,
    borderColor: colors.successDeep
  },
  roadmapUnlock: {
    ...typography.caption,
    color: colors.textMuted
  }
});
