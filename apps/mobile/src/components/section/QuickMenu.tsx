import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { StageProgress } from "@learn/shared";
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
  stage: StageProgress;
  /** Version of the learning material in use. */
  materialVersion: string;
  onOpenReview: () => void;
  onOpenRoadmap: () => void;
  onOpenExam: () => void;
  /** How many projects are solved; only when the material has any. */
  projects?: string;
  onOpenProjects: () => void;
  onOpenStudio: () => void;
  /** Only when this build has the developer mode. */
  onOpenDeveloper?: () => void;
}

function examMenuDetail(stage: StageProgress): { detail: string; enabled: boolean } {
  const { exam } = stage;
  // New material can add phases to a section whose exam was passed before.
  if (exam.passed && !exam.available) {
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

/** Quick menu: review, skip exam, sound picker and the roadmap entry. */
export function QuickMenu({
  visible,
  onClose,
  stage,
  materialVersion,
  onOpenReview,
  onOpenRoadmap,
  onOpenExam,
  projects,
  onOpenProjects,
  onOpenStudio,
  onOpenDeveloper
}: Props) {
  const exam = examMenuDetail(stage);

  return (
    <Sheet visible={visible} onClose={onClose} side="bottom" title="Menú rápido">
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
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
        {projects ? <MenuRow title="Proyectos" detail={projects} onPress={onOpenProjects} /> : null}
        <MenuRow title="Estudio" detail="Hacé tus propias ventanas, con botones y dibujos." onPress={onOpenStudio} />
        <View style={styles.soundBlock}>
          <SoundPicker />
        </View>
        <MenuRow
          title="Hoja de ruta"
          detail="El mapa de la galaxia: qué secciones hay y qué desbloquea cada una."
          onPress={onOpenRoadmap}
        />
        {onOpenDeveloper ? <MenuRow title="Desarrollador" onPress={onOpenDeveloper} /> : null}
        <Text style={styles.version}>Material {materialVersion}</Text>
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
  detail?: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      focusable
      accessibilityRole="button"
      accessibilityLabel={detail ? `${title}. ${detail}` : title}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.menuRow,
        disabled && styles.menuRowDisabled,
        pressed && !disabled && styles.menuRowPressed
      ]}
    >
      <Text style={styles.menuTitle}>{title}</Text>
      {detail ? <Text style={styles.menuDetail}>{detail}</Text> : null}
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
  version: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: "center",
    marginTop: spacing.xs
  }
});
