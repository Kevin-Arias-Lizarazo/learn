import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import Svg, { Circle, Ellipse, Path } from "react-native-svg";
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming
} from "react-native-reanimated";
import type { CelebrationKind } from "../../logic/rewards";
import { colors, motion } from "../../theme";

interface Props {
  lit: boolean;
  kind?: CelebrationKind;
}

const SIZES: Record<CelebrationKind, number> = {
  phase: 88,
  topic: 108,
  section: 128
};

/** Planet that lights up during the end-of-phase celebration. */
export function CelebrationPlanet({ lit, kind = "phase" }: Props) {
  const reduced = useReducedMotion();
  const size = SIZES[kind];
  const glow = useSharedValue(reduced ? 1 : 0);

  useEffect(() => {
    cancelAnimation(glow);
    if (reduced) {
      glow.value = 1;
      return;
    }
    if (!lit) {
      glow.value = 0;
      return;
    }
    glow.value = 0;
    glow.value = withTiming(1, {
      duration: motion.duration.celebration,
      easing: Easing.out(Easing.cubic)
    });
    return () => {
      cancelAnimation(glow);
    };
  }, [lit, reduced, glow]);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(glow.value, [0, 1], [0.08, 0.55]),
    transform: [{ scale: interpolate(glow.value, [0, 1], [0.75, 1.15]) }]
  }));

  const planetStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(glow.value, [0, 1], [0.9, 1]) }]
  }));

  return (
    <Animated.View
      aria-hidden
      style={[styles.root, { width: size, height: size }]}
    >
      <Animated.View
        pointerEvents="none"
        style={[
          styles.halo,
          {
            width: size * 0.94,
            height: size * 0.94,
            borderRadius: size * 0.47,
            backgroundColor: kind === "section" ? colors.warning : colors.accent
          },
          glowStyle
        ]}
      />
      <Animated.View style={planetStyle}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          <Ellipse
            cx={50}
            cy={54}
            rx={42}
            ry={13}
            fill="none"
            stroke={colors.primaryBright}
            strokeWidth={3}
            opacity={0.75}
            rotation={-18}
            origin={`50, 54`}
          />
          <Circle
            cx={50}
            cy={50}
            r={28}
            fill={kind === "section" ? colors.planetC : colors.planetA}
          />
          <Path
            d="M24 44 Q50 34 76 44"
            stroke={colors.primaryDeep}
            strokeWidth={4}
            strokeLinecap="round"
            fill="none"
            opacity={0.45}
          />
          <Path
            d="M26 58 Q50 68 74 58"
            stroke={colors.primaryDeep}
            strokeWidth={4}
            strokeLinecap="round"
            fill="none"
            opacity={0.35}
          />
          <Circle cx={40} cy={42} r={5} fill={colors.surface} opacity={0.25} />
          <Circle cx={62} cy={56} r={7} fill={colors.surface} opacity={0.2} />
          <Ellipse
            cx={50}
            cy={54}
            rx={42}
            ry={13}
            fill="none"
            stroke={colors.accent}
            strokeWidth={2}
            opacity={0.55}
            rotation={-18}
            origin={`50, 54`}
          />
        </Svg>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: "center",
    justifyContent: "center"
  },
  halo: {
    position: "absolute"
  }
});
