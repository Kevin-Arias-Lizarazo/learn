import React, { useRef, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent
} from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring
} from "react-native-reanimated";
import { playFeedback } from "../../feedback";
import { dropTargetIndex, moveStep, reorderSteps } from "../../logic/order";
import { colors, motion, radii, spacing, typography } from "../../theme";
import { Reveal } from "../kit/Reveal";

interface Props {
  /** Full list currently shown; the answer is always this complete list. */
  steps: string[];
  disabled: boolean;
  onChange: (steps: string[]) => void;
}

export function OrderStepsExercise({ steps, disabled, onChange }: Props) {
  const heights = useRef<number[]>([]);

  const setHeight = (index: number, height: number) => {
    heights.current[index] = height;
  };

  const move = (from: number, to: number) => {
    if (disabled) return;
    const next = reorderSteps(steps, from, to);
    if (next.every((step, i) => step === steps[i])) return;
    playFeedback("tap");
    onChange(next);
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.hint}>
        Arrastrá desde ≡ o usá las flechas para ordenar.
      </Text>
      {steps.map((step, index) => (
        <Reveal
          key={`${index}-${step}`}
          delay={80 + index * motion.stagger.fast}
          slide={12}
        >
          <DraggableStepRow
            step={step}
            index={index}
            total={steps.length}
            disabled={disabled}
            heightsRef={heights}
            onHeight={setHeight}
            onMove={move}
          />
        </Reveal>
      ))}
    </View>
  );
}

function DraggableStepRow({
  step,
  index,
  total,
  disabled,
  heightsRef,
  onHeight,
  onMove
}: {
  step: string;
  index: number;
  total: number;
  disabled: boolean;
  heightsRef: React.MutableRefObject<number[]>;
  onHeight: (index: number, height: number) => void;
  onMove: (from: number, to: number) => void;
}) {
  const reduced = useReducedMotion();
  const dragY = useSharedValue(0);
  const [dragging, setDragging] = useState(false);

  const pan = usePanGesture({
    enabled: !disabled && !reduced,
    minDistance: 4,
    // Callbacks set React state and read refs, so they must run on the JS
    // thread; by default gesture-handler runs them as worklets on the UI thread.
    runOnJS: true,
    onActivate: () => {
      setDragging(true);
    },
    onUpdate: (event) => {
      dragY.value = event.translationY;
    },
    onDeactivate: (event) => {
      setDragging(false);
      const target = dropTargetIndex(heightsRef.current, index, event.translationY);
      dragY.value = withSpring(0, motion.spring.snappy);
      if (target !== index) onMove(index, target);
    },
    onFinalize: () => {
      setDragging(false);
    }
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: dragY.value }]
  }));

  const onLayout = (event: LayoutChangeEvent) => {
    onHeight(index, event.nativeEvent.layout.height);
  };

  const canMoveUp = !disabled && index > 0;
  const canMoveDown = !disabled && index < total - 1;

  return (
    <Animated.View
      onLayout={onLayout}
      style={[
        styles.row,
        dragging && styles.rowDragging,
        disabled && styles.rowDisabled,
        animatedStyle
      ]}
    >
      <GestureDetector gesture={pan} userSelect="none" touchAction="none">
        <View
          accessible={false}
          style={styles.handle}
          accessibilityLabel={`Arrastrar para reordenar: ${step}`}
        >
          <Text style={styles.handleText}>≡</Text>
        </View>
      </GestureDetector>

      <View style={styles.numberBadge}>
        <Text style={styles.numberText}>{index + 1}</Text>
      </View>
      <Text style={styles.stepText}>{step}</Text>

      <View style={styles.actions}>
        <Pressable
          onPress={() => {
            if (canMoveUp) {
              playFeedback("tap");
              onMove(index, index - 1);
            }
          }}
          disabled={!canMoveUp}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={`Subir paso ${index + 1}: ${step}`}
          accessibilityState={{ disabled: !canMoveUp }}
          style={[styles.moveButton, !canMoveUp && styles.moveButtonDisabled]}
        >
          <Text style={styles.moveText}>↑</Text>
        </Pressable>
        <Pressable
          onPress={() => {
            if (canMoveDown) {
              playFeedback("tap");
              onMove(index, index + 1);
            }
          }}
          disabled={!canMoveDown}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={`Bajar paso ${index + 1}: ${step}`}
          accessibilityState={{ disabled: !canMoveDown }}
          style={[styles.moveButton, !canMoveDown && styles.moveButtonDisabled]}
        >
          <Text style={styles.moveText}>↓</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.lg },
  hint: {
    ...typography.caption,
    color: colors.textMuted,
    marginBottom: spacing.sm
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    zIndex: 0
  },
  rowDragging: {
    zIndex: 20,
    borderColor: colors.primaryBright,
    backgroundColor: colors.surfaceSoft
  },
  rowDisabled: { opacity: 0.65 },
  handle: {
    width: 36,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.sm,
    backgroundColor: colors.surface
  },
  handleText: { color: colors.primaryBright, fontSize: 20, fontWeight: "800" },
  numberBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primaryDeep
  },
  numberText: { ...typography.caption, color: colors.textOnPrimary },
  stepText: { ...typography.body, color: colors.text, flex: 1 },
  actions: { flexDirection: "row", gap: spacing.xs },
  moveButton: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border
  },
  moveButtonDisabled: { opacity: 0.35 },
  moveText: { color: colors.text, fontSize: 18, fontWeight: "800" }
});
