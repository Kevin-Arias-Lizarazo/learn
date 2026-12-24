import React, { useCallback, useEffect, useRef } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming
} from "react-native-reanimated";
import { colors, motion, spacing, typography } from "../theme";

interface Props {
  onDone: () => void;
}

/**
 * Theory -> practice section transition (~1.5s). Tapping anywhere skips it;
 * animation never blocks input. Reduced motion completes immediately.
 */
export function PhaseTransition({ onDone }: Props) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(0);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  }, [onDone]);

  useEffect(() => {
    cancelAnimation(progress);
    if (reduced) {
      finish();
      return;
    }
    progress.value = 0;
    progress.value = withTiming(1, {
      duration: motion.duration.transition,
      easing: Easing.inOut(Easing.cubic)
    });
    const timer = setTimeout(finish, motion.duration.transition);
    return () => {
      clearTimeout(timer);
      cancelAnimation(progress);
    };
  }, [reduced, progress, finish]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.18, 0.85, 1], [0, 1, 1, 0])
  }));
  const rocketStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(progress.value, [0, 1], [-96, 96]) },
      { translateY: interpolate(progress.value, [0, 0.5, 1], [12, -12, 0]) },
      { rotate: `${interpolate(progress.value, [0, 0.5, 1], [-8, 4, 0])}deg` },
      { scale: interpolate(progress.value, [0, 0.5, 1], [0.8, 1.15, 0.9]) }
    ]
  }));

  if (reduced) return null;

  return (
    <Pressable
      onPress={finish}
      accessibilityRole="button"
      accessibilityLabel="Saltar la transición a práctica"
      style={StyleSheet.absoluteFill}
    >
      <Animated.View pointerEvents="none" style={[styles.backdrop, backdropStyle]}>
        <Text style={styles.label}>A PRACTICAR</Text>
        <Animated.Text style={[styles.rocket, rocketStyle]}>🚀</Animated.Text>
        <Text style={styles.skip}>Tocá para saltar</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.overlay,
    gap: spacing.md,
    zIndex: 100
  },
  label: { ...typography.label, color: colors.primaryBright },
  rocket: { fontSize: 54 },
  skip: { ...typography.caption, color: colors.textMuted }
});
