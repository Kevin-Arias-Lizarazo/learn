import React, { useEffect, useState } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming
} from "react-native-reanimated";
import { colors, motion } from "../../theme";

const MAX_PARTICLES = 24;
const PALETTE = [colors.accent, colors.warning, colors.planetA, colors.success];

interface Props {
  /** Change this key to trigger a burst. */
  burstKey: number;
  count?: number;
  style?: StyleProp<ViewStyle>;
}

/** Bounded particle burst: at most 24 particles, removed when the animation ends. */
export function ParticleBurst({ burstKey, count = 18, style }: Props) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (burstKey <= 0) return;
    setActive(true);
    const timer = setTimeout(
      () => setActive(false),
      reduced ? 460 : motion.duration.correct
    );
    return () => clearTimeout(timer);
  }, [burstKey, reduced]);

  if (!active) return null;

  if (reduced) {
    return (
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.center, style]}>
        <ReducedGlow />
      </View>
    );
  }

  const bounded = Math.max(1, Math.min(count, MAX_PARTICLES));
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.center, style]}>
      <View style={styles.anchor}>
        {Array.from({ length: bounded }, (_, index) => (
          <Particle
            key={`${burstKey}-${index}`}
            index={index}
            count={bounded}
            color={PALETTE[index % PALETTE.length] ?? colors.accent}
          />
        ))}
      </View>
    </View>
  );
}

function Particle({
  index,
  count,
  color
}: {
  index: number;
  count: number;
  color: string;
}) {
  const progress = useSharedValue(0);
  const angle = (index / count) * Math.PI * 2 + (index % 3) * 0.4;
  const distance = 44 + (index % 4) * 18;

  useEffect(() => {
    progress.value = 0;
    progress.value = withTiming(1, {
      duration: motion.duration.correct - 100,
      easing: Easing.out(Easing.cubic)
    });
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => {
    const p = progress.value;
    return {
      opacity: interpolate(p, [0, 0.12, 0.7, 1], [1, 1, 0.75, 0]),
      transform: [
        { translateX: Math.cos(angle) * distance * p },
        { translateY: Math.sin(angle) * distance * p + 22 * p * p },
        { scale: interpolate(p, [0, 0.2, 1], [0.5, 1.1, 0.55]) }
      ]
    };
  });

  return (
    <Animated.View
      style={[styles.particle, { backgroundColor: color }, animatedStyle]}
    />
  );
}

function ReducedGlow() {
  const opacity = useSharedValue(0);
  useEffect(() => {
    opacity.value = withSequence(
      withTiming(0.9, { duration: 140 }),
      withTiming(0, { duration: 320 })
    );
  }, [opacity]);
  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return <Animated.View style={[styles.glow, animatedStyle]} />;
}

const styles = StyleSheet.create({
  center: { alignItems: "center", justifyContent: "center" },
  anchor: { width: 0, height: 0 },
  particle: {
    position: "absolute",
    left: -4,
    top: -4,
    width: 8,
    height: 8,
    borderRadius: 4
  },
  glow: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.success,
    opacity: 0.65
  }
});
