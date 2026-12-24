import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { LessonCardVisual } from "@learn/shared";
import { markUserGesture } from "../../audio/service";
import { colors, radii, spacing, typography } from "../../theme";
import { AlgorithmStepsVisual, ScreenOutputVisual } from "./AlgorithmVisuals";
import { BoundaryEnvironmentVisual } from "./BoundaryEnvironmentVisual";
import { ConditionBranchVisual, RemainderVisual } from "./BranchVisuals";
import { FeedbackLoopVisual } from "./FeedbackLoopVisual";
import { InputProcessOutputVisual } from "./InputProcessOutputVisual";
import { KeyboardInputVisual, TrueFalseVisual } from "./InputVisuals";
import { AccumulatorVisual, LoopCountVisual, LoopWhileVisual } from "./LoopVisuals";
import { NestedSubsystemsVisual } from "./NestedSubsystemsVisual";
import { PartsToSystemVisual } from "./PartsToSystemVisual";
import { SoftwareSystemVisual } from "./SoftwareSystemVisual";
import {
  AssignmentUpdateVisual,
  SwapValuesVisual,
  VariableBoxVisual
} from "./VariableVisuals";

type VisualComponent = React.ComponentType<{ replayKey: number }>;

const VISUALS: Record<LessonCardVisual, VisualComponent> = {
  "parts-to-system": PartsToSystemVisual,
  "input-process-output": InputProcessOutputVisual,
  "feedback-loop": FeedbackLoopVisual,
  "boundary-environment": BoundaryEnvironmentVisual,
  "nested-subsystems": NestedSubsystemsVisual,
  "software-system": SoftwareSystemVisual,
  "algorithm-steps": AlgorithmStepsVisual,
  "screen-output": ScreenOutputVisual,
  "variable-box": VariableBoxVisual,
  "keyboard-input": KeyboardInputVisual,
  "assignment-update": AssignmentUpdateVisual,
  "swap-values": SwapValuesVisual,
  "true-false": TrueFalseVisual,
  "condition-branch": ConditionBranchVisual,
  remainder: RemainderVisual,
  "loop-while": LoopWhileVisual,
  "loop-count": LoopCountVisual,
  accumulator: AccumulatorVisual
};

/** Renders a card diagram story with replay; pause lives in the diagram frame. */
export function LessonVisual({ visual }: { visual: LessonCardVisual }) {
  const [replayKey, setReplayKey] = useState(0);
  const Visual = VISUALS[visual];
  return (
    <View style={styles.wrapper}>
      <Visual replayKey={replayKey} />
      <Pressable
        onPressIn={markUserGesture}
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
  wrapper: { gap: spacing.xs },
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
