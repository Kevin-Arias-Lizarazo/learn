import { useEffect } from "react";
import {
  Easing,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
  type SharedValue
} from "react-native-reanimated";
import { motion } from "../../theme";

/**
 * One-shot animation progress for a diagram. Starts on mount/replay, reaches 1
 * and stays there (the screen is still while reading). Reduced motion jumps to
 * the final static state.
 */
export function useVisualProgress(
  replayKey: number,
  reduced: boolean,
  duration: number,
  delay = 0,
  spring = false
): SharedValue<number> {
  const progress = useSharedValue(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced) {
      progress.value = 1;
      return;
    }
    progress.value = 0;
    progress.value = withDelay(
      delay,
      spring
        ? withSpring(1, motion.spring.bouncy)
        : withTiming(1, { duration, easing: Easing.out(Easing.cubic) })
    );
  }, [replayKey, reduced, duration, delay, spring, progress]);

  return progress;
}
