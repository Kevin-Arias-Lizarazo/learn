import React, { useEffect, type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming
} from "react-native-reanimated";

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
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (shakeKey <= 0) return;
    if (reduced) {
      opacity.value = withSequence(
        withTiming(0.65, { duration: 120 }),
        withTiming(1, { duration: 240 })
      );
      return;
    }
    offset.value = withSequence(
      withTiming(-6, { duration: 45 }),
      withTiming(5, { duration: 45 }),
      withTiming(-4, { duration: 45 }),
      withTiming(3, { duration: 45 }),
      withTiming(0, { duration: 55 })
    );
  }, [shakeKey, reduced, offset, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: reduced ? [] : [{ translateX: offset.value }]
  }));

  return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
}
