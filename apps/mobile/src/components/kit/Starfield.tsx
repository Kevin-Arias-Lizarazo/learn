import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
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
import { colors, motion } from "../../theme";

/** Deterministic star positions. */
const STARS = Array.from({ length: 46 }, (_, index) => ({
  x: (index * 73 + 19) % 320,
  y: (index * 137 + 41) % 640,
  r: index % 11 === 0 ? 1.7 : index % 5 === 0 ? 1.2 : 0.8,
  opacity: 0.22 + (index % 5) * 0.09,
  bright: index % 7 === 0,
  near: index % 2 === 0
}));

const FAR_STARS = STARS.filter((star) => !star.near);
const NEAR_STARS = STARS.filter((star) => star.near);

interface Props {
  /** Slow two-layer parallax drift for non-reading areas (welcome, path). */
  drift?: boolean;
}

/** Starfield background; static while reading, slow parallax outside reading areas. */
export function Starfield({ drift = false }: Props) {
  const reduced = useReducedMotion();
  const move = useSharedValue(0);

  useEffect(() => {
    cancelAnimation(move);
    if (!drift || reduced) {
      move.value = 0;
      return;
    }
    move.value = 0;
    move.value = withRepeat(
      withTiming(1, { duration: motion.starfield.drift, easing: Easing.linear }),
      -1,
      true
    );
    return () => {
      cancelAnimation(move);
    };
  }, [drift, reduced, move]);

  const farStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: drift && !reduced ? interpolate(move.value, [0, 1], [0, -9]) : 0 }
    ]
  }));
  const nearStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: drift && !reduced ? interpolate(move.value, [0, 1], [0, -24]) : 0 }
    ]
  }));

  return (
    <View
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={[StyleSheet.absoluteFill, styles.frame]}
    >
      <Animated.View style={[styles.layer, farStyle]}>
        <Svg width="100%" height="100%" viewBox="0 0 320 640" preserveAspectRatio="xMidYMid slice">
          <Circle cx="282" cy="118" r="48" fill={colors.primaryDeep} opacity={0.16} />
          <Circle cx="34" cy="512" r="66" fill={colors.accentDeep} opacity={0.11} />
          {FAR_STARS.map((star, index) => (
            <Circle
              key={index}
              cx={star.x}
              cy={star.y}
              r={star.r * 0.8}
              fill={colors.star}
              opacity={star.opacity}
            />
          ))}
        </Svg>
      </Animated.View>
      <Animated.View style={[styles.layer, nearStyle]}>
        <Svg width="100%" height="100%" viewBox="0 0 320 640" preserveAspectRatio="xMidYMid slice">
          {NEAR_STARS.map((star, index) => (
            <Circle
              key={index}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill={star.bright ? colors.primaryBright : colors.star}
              opacity={star.opacity}
            />
          ))}
        </Svg>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  // The layers are taller, to move: without this the whole page could scroll.
  frame: { overflow: "hidden" },
  layer: {
    position: "absolute",
    left: 0,
    right: 0,
    top: -26,
    bottom: -26
  }
});
