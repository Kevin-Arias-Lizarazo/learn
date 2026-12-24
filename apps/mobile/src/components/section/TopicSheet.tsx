import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { TopicProgress } from "@learn/shared";
import {
  lockedPhaseReason,
  phaseStateLabel,
  phaseStates,
  topicActionLabel,
  topicActionTarget,
  type TopicState
} from "../../logic/section";
import { playFeedback } from "../../feedback";
import { colors, radii, spacing, typography } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";
import { Sheet } from "./Sheet";

interface Props {
  visible: boolean;
  topic: TopicProgress | null;
  topicState: TopicState;
  onClose: () => void;
  onOpenLesson: (lessonId: string) => void;
}

/** Bottom sheet with the numbered phases of one topic and its main action. */
export function TopicSheet({
  visible,
  topic,
  topicState,
  onClose,
  onOpenLesson
}: Props) {
  if (!topic) {
    return (
      <Sheet visible={visible} onClose={onClose} title="Tema">
        <View />
      </Sheet>
    );
  }

  const states = phaseStates(topic, topicState);
  const target = topicActionTarget(topic);
  const actionLabel = topicActionLabel(topic);
  const actionDisabled = !target || !target.unlocked;

  return (
    <Sheet visible={visible} onClose={onClose} side="bottom" title={topic.title}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.description}>{topic.description}</Text>
        {topic.lessons.map((lesson, index) => {
          const state = states[index] ?? "locked";
          const locked = state === "locked";
          const reason = locked ? lockedPhaseReason(topic, index) : null;
          return (
            <Pressable
              key={lesson.lessonId}
              onPress={() => {
                if (locked) return;
                playFeedback("tap");
                onOpenLesson(lesson.lessonId);
              }}
              disabled={locked}
              focusable
              accessibilityRole="button"
              accessibilityLabel={`Fase ${index + 1}: ${lesson.title}. ${phaseStateLabel(
                state
              )}. Mejor resultado: ${lesson.bestScore} de ${lesson.totalExercises}.`}
              accessibilityHint={reason ?? undefined}
              accessibilityState={{ disabled: locked }}
              style={[
                styles.phaseRow,
                state === "current" && styles.phaseRowCurrent,
                state === "complete" && styles.phaseRowComplete,
                locked && styles.phaseRowLocked
              ]}
            >
              <View
                style={[
                  styles.number,
                  state === "current" && styles.numberCurrent,
                  state === "complete" && styles.numberComplete
                ]}
              >
                <Text style={styles.numberText}>{index + 1}</Text>
              </View>
              <View style={styles.phaseText}>
                <Text style={styles.phaseTitle}>{lesson.title}</Text>
                <View style={styles.phaseMetaRow}>
                  <Text
                    style={[
                      styles.phaseState,
                      state === "current" && styles.phaseStateCurrent,
                      state === "complete" && styles.phaseStateComplete,
                      locked && styles.phaseStateLocked
                    ]}
                  >
                    {phaseStateLabel(state)}
                  </Text>
                  <Text style={styles.phaseScore}>
                    Mejor: {lesson.bestScore}/{lesson.totalExercises}
                  </Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      <Pressable3D
        label={actionLabel}
        size="lg"
        onPress={() => {
          if (!target || actionDisabled) return;
          playFeedback("tap");
          onOpenLesson(target.lessonId);
        }}
        disabled={actionDisabled}
        accessibilityState={{ disabled: actionDisabled }}
        style={styles.action}
      />
    </Sheet>
  );
}

const styles = StyleSheet.create({
  scroll: { flexShrink: 1, minHeight: 0 },
  content: { paddingBottom: spacing.md, gap: spacing.sm },
  description: {
    ...typography.caption,
    color: colors.textMuted,
    marginBottom: spacing.xs
  },
  phaseRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md
  },
  phaseRowCurrent: {
    borderColor: colors.accent,
    backgroundColor: colors.surfaceSoft
  },
  phaseRowComplete: {
    borderColor: colors.successDeep
  },
  phaseRowLocked: {
    opacity: 0.55
  },
  number: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primaryDeep,
    borderWidth: 1,
    borderColor: colors.primary
  },
  numberCurrent: {
    backgroundColor: colors.accentDeep,
    borderColor: colors.accent
  },
  numberComplete: {
    backgroundColor: colors.successDeep,
    borderColor: colors.success
  },
  numberText: {
    ...typography.caption,
    color: colors.textOnPrimary
  },
  phaseText: { flex: 1, minWidth: 0 },
  phaseTitle: {
    ...typography.bodyStrong,
    fontSize: 15,
    color: colors.text
  },
  phaseMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginTop: spacing.xxs
  },
  phaseState: {
    ...typography.caption,
    fontSize: 11,
    color: colors.primaryBright
  },
  phaseStateCurrent: { color: colors.accent },
  phaseStateComplete: { color: colors.success },
  phaseStateLocked: { color: colors.textDim },
  phaseScore: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textMuted
  },
  action: { marginTop: spacing.sm }
});
