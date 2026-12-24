import React, { useEffect, type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming
} from "react-native-reanimated";
import { motion } from "../../theme";

interface Props {
  children: ReactNode;
  /** Change this key to trigger the bounce. */
  triggerKey?: number;
  style?: StyleProp<ViewStyle>;
}

/** Celebratory bounce on correct answers; reduced motion fades instead of moving. */
export function BounceView({ children, triggerKey = 0, style }: Props) {
  const reduced = useReducedMotion();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (triggerKey <= 0) return;
    if (reduced) {
      opacity.value = withSequence(
        withTiming(0.65, { duration: 110 }),
        withTiming(1, { duration: 240 })
      );
      return;
    }
    scale.value = 0.92;
    scale.value = withSequence(
      withSpring(1.05, motion.spring.bouncy),
      withSpring(1, motion.spring.snappy)
    );
  }, [triggerKey, reduced, scale, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: reduced ? [] : [{ scale: scale.value }]
  }));

  return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
}
