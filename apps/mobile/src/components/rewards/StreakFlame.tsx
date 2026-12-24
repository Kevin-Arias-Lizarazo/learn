import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming
} from "react-native-reanimated";
import { streakStage } from "../../logic/rewards";
import { colors, motion } from "../../theme";

interface Props {
  days: number;
  size?: number;
}

/**
 * Animated streak flame that grows at 3, 7, 14 and 30 days. At 0 days it is a
 * quiet ember: losing the streak is never shamed.
 */
export function StreakFlame({ days, size = 20 }: Props) {
  const reduced = useReducedMotion();
  const info = streakStage(days);
  const alive = info.stage > 0;

  const flicker = useSharedValue(0);
  const grow = useSharedValue(info.growth);

  useEffect(() => {
    cancelAnimation(grow);
    if (reduced) {
      grow.value = info.growth;
      return;
    }
    grow.value = withTiming(info.growth, {
      duration: motion.duration.slow,
      easing: Easing.out(Easing.cubic)
    });
    return () => {
      cancelAnimation(grow);
    };
  }, [info.growth, reduced, grow]);

  useEffect(() => {
    cancelAnimation(flicker);
    if (reduced || !alive) {
      flicker.value = 0;
      return;
    }
    flicker.value = 0;
    flicker.value = withRepeat(
      withTiming(1, { duration: 900, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
    return () => {
      cancelAnimation(flicker);
    };
  }, [alive, reduced, flicker]);

  const animatedStyle = useAnimatedStyle(() => {
    const scale = alive ? 0.62 + grow.value * 0.38 : 0.58;
    const pulse = reduced || !alive ? 1 : interpolate(flicker.value, [0, 1], [0.96, 1.05]);
    return {
      transform: [{ scale: scale * pulse }, { scaleY: alive ? pulse : 1 }],
      opacity: alive ? 1 : 0.55
    };
  });

  return (
    <Animated.View
      aria-hidden
      style={[styles.root, { width: size, height: size }, animatedStyle]}
    >
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          d="M12 2.2 C15 6.2 18.8 8.4 18 14.2 C17.2 19.2 14.6 21.8 12 21.8 C9.4 21.8 6.8 19.2 6 14.2 C5.2 9 9 6.8 12 2.2 Z"
          fill={alive ? colors.warning : colors.starDim}
          opacity={alive ? 1 : 0.45}
        />
        <Path
          d="M12 10.2 C13.7 12.2 14.9 13.7 14.4 16.6 C13.9 19 12.9 19.9 12 19.9 C11.1 19.9 10.1 19 9.6 16.6 C9.1 13.7 10.3 12.2 12 10.2 Z"
          fill={alive ? colors.planetC : colors.star}
          opacity={alive ? 0.95 : 0.35}
        />
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: "center",
    justifyContent: "center"
  }
});
