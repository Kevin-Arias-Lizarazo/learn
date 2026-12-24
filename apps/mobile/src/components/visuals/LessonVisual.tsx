import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { LessonCardVisual } from "@learn/shared";
import { colors, radii, spacing, typography } from "../../theme";
import { BoundaryEnvironmentVisual } from "./BoundaryEnvironmentVisual";
import { FeedbackLoopVisual } from "./FeedbackLoopVisual";
import { InputProcessOutputVisual } from "./InputProcessOutputVisual";
import { NestedSubsystemsVisual } from "./NestedSubsystemsVisual";
import { PartsToSystemVisual } from "./PartsToSystemVisual";
import { SoftwareSystemVisual } from "./SoftwareSystemVisual";

const VISUALS: Record<LessonCardVisual, React.ComponentType<{ replayKey: number }>> = {
  "parts-to-system": PartsToSystemVisual,
  "input-process-output": InputProcessOutputVisual,
  "feedback-loop": FeedbackLoopVisual,
  "boundary-environment": BoundaryEnvironmentVisual,
  "nested-subsystems": NestedSubsystemsVisual,
  "software-system": SoftwareSystemVisual
};

/** Renders a card diagram; it plays once on entry and can be replayed on demand. */
export function LessonVisual({ visual }: { visual: LessonCardVisual }) {
  const [replayKey, setReplayKey] = useState(0);
  const Visual = VISUALS[visual];
  return (
    <View style={styles.wrapper}>
      <Visual replayKey={replayKey} />
      <Pressable
        onPress={() => setReplayKey((key) => key + 1)}
        accessibilityRole="button"
        accessibilityLabel="Repetir animación"
        style={styles.replay}
      >
        <Text style={styles.replayText}>↻ Repetir</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.sm },
  replay: {
    alignSelf: "flex-end",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    minHeight: 32,
    justifyContent: "center"
  },
  replayText: { ...typography.caption, color: colors.primaryBright }
});
