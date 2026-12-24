import React, { useEffect } from "react";
import { StyleSheet, Text, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming
} from "react-native-reanimated";
import { colors, motion, typography } from "../../theme";

interface Props {
  amount: number;
  triggerKey: number;
  style?: StyleProp<ViewStyle>;
}

/** Floating "+N XP" reward for a correct answer; fades only with reduced motion. */
export function XPFloat({ amount, triggerKey, style }: Props) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    cancelAnimation(progress);
    if (triggerKey <= 0) return;
    progress.value = 0;
    if (reduced) {
      progress.value = withSequence(
        withTiming(1, { duration: 120 }),
        withTiming(1, { duration: 420 }),
        withTiming(0, { duration: 220 })
      );
    } else {
      progress.value = withTiming(1, {
        duration: motion.duration.celebration,
        easing: Easing.out(Easing.cubic)
      });
    }
    return () => {
      cancelAnimation(progress);
    };
  }, [triggerKey, reduced, progress]);

  const animatedStyle = useAnimatedStyle(() => {
    const p = progress.value;
    return {
      opacity: interpolate(p, [0, 0.12, 0.72, 1], [0, 1, 1, 0]),
      transform: reduced
        ? []
        : [
            { translateY: interpolate(p, [0, 1], [0, -34]) },
            { scale: interpolate(p, [0, 0.2, 1], [0.8, 1.08, 1]) }
          ]
    };
  });

  if (triggerKey <= 0 || amount <= 0) return null;

  return (
    <Animated.View pointerEvents="none" style={[styles.container, style, animatedStyle]}>
      <Text style={styles.text}>+{amount} XP</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: colors.success
  },
  text: { ...typography.bodyStrong, color: colors.success }
});
