import React, { useEffect, type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring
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

  useEffect(() => {
    cancelAnimation(scale);
    if (triggerKey <= 0) return;
    if (reduced) {
      scale.value = 1;
      return;
    }
    scale.value = 0.92;
    scale.value = withSequence(
      withSpring(1.06, motion.spring.bouncy),
      withSpring(1, motion.spring.snappy)
    );
    return () => {
      cancelAnimation(scale);
    };
  }, [triggerKey, reduced, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: reduced ? [] : [{ scale: scale.value }]
  }));

  return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
}
