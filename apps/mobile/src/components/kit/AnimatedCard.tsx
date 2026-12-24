import React, { useEffect, type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming
} from "react-native-reanimated";
import { motion } from "../../theme";

interface Props {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  delay?: number;
}

/** Card entrance: opacity + translateY (fade-only static state when reduced motion). */
export function AnimatedCard({ children, style, delay = 0 }: Props) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced) {
      progress.value = 1;
      return;
    }
    progress.value = 0;
    progress.value = withDelay(
      delay,
      withTiming(1, { duration: motion.duration.normal, easing: Easing.out(Easing.cubic) })
    );
  }, [delay, reduced, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: reduced
      ? []
      : [{ translateY: interpolate(progress.value, [0, 1], [18, 0]) }]
  }));

  return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
}
