import React, { useEffect, type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, {
  cancelAnimation,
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
  delay?: number;
  slide?: number;
  scale?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Staggered entrance (opacity + translateY + subtle scale). Never blocks
 * touches; reduced motion renders the final composed state immediately.
 */
export function Reveal({ children, delay = 0, slide = 16, scale = 1, style }: Props) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(reduced ? 1 : 0);

  useEffect(() => {
    cancelAnimation(progress);
    if (reduced) {
      progress.value = 1;
      return;
    }
    progress.value = 0;
    progress.value = withDelay(
      delay,
      withTiming(1, { duration: motion.duration.slow, easing: Easing.out(Easing.cubic) })
    );
    return () => {
      cancelAnimation(progress);
    };
  }, [delay, reduced, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: reduced
      ? []
      : [
          { translateY: interpolate(progress.value, [0, 1], [slide, 0]) },
          { scale: interpolate(progress.value, [0, 1], [scale, 1]) }
        ]
  }));

  return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
}
