import React, { useEffect, type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming
} from "react-native-reanimated";
import { motion } from "../../theme";

interface Props {
  children: ReactNode;
  /** Change this key to trigger a gentle shake. */
  shakeKey?: number;
  style?: StyleProp<ViewStyle>;
}

/** Gentle horizontal shake for wrong answers; reduced motion fades instead. */
export function ShakeView({ children, shakeKey = 0, style }: Props) {
  const reduced = useReducedMotion();
  const offset = useSharedValue(0);

  useEffect(() => {
    cancelAnimation(offset);
    if (shakeKey <= 0) return;
    if (reduced) {
      offset.value = 0;
      return;
    }
    const step = Math.round(motion.duration.wrong / 6);
    offset.value = 0;
    offset.value = withSequence(
      withTiming(-5, { duration: step }),
      withTiming(4, { duration: step }),
      withTiming(-3, { duration: step }),
      withTiming(2, { duration: step }),
      withTiming(-1, { duration: step }),
      withTiming(0, { duration: step })
    );
    return () => {
      cancelAnimation(offset);
    };
  }, [shakeKey, reduced, offset]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: reduced ? [] : [{ translateX: offset.value }]
  }));

  return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
}
