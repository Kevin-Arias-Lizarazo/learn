import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming
} from "react-native-reanimated";
import { MAX_CONFETTI } from "../../logic/rewards";
import { colors } from "../../theme";

const PALETTE = [
  colors.accent,
  colors.warning,
  colors.planetA,
  colors.success,
  colors.planetE
] as const;

interface Props {
  /** Change this key to trigger a burst. */
  burstKey: number;
  count?: number;
  durationMs?: number;
}

/**
 * Bounded confetti: at most 40 pieces (MAX_CONFETTI), deterministic layout,
 * unmounted when the burst finishes. Reduced motion renders nothing.
 */
export function Confetti({ burstKey, count = 24, durationMs = 3200 }: Props) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);
  const bounded = Math.max(0, Math.min(Math.floor(count), MAX_CONFETTI));

  useEffect(() => {
    if (burstKey <= 0 || bounded <= 0 || reduced) {
      setActive(false);
      return;
    }
    setActive(true);
    const timer = setTimeout(() => setActive(false), Math.max(200, durationMs));
    return () => clearTimeout(timer);
  }, [burstKey, bounded, durationMs, reduced]);

  if (!active || reduced || bounded <= 0) return null;

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.root]}>
      {Array.from({ length: bounded }, (_, index) => (
        <Piece
          key={`${burstKey}-${index}`}
          index={index}
          total={bounded}
          durationMs={durationMs}
        />
      ))}
    </View>
  );
}

function Piece({
  index,
  total,
  durationMs
}: {
  index: number;
  total: number;
  durationMs: number;
}) {
  const progress = useSharedValue(0);
  const angle = (index / Math.max(total, 1)) * Math.PI * 2 + (index % 3) * 0.3;
  const distance = 60 + (index % 5) * 34 + (index % 4 === 0 ? 26 : 0);
  const color = PALETTE[index % PALETTE.length] ?? colors.accent;
  const isCircle = index % 4 === 0;
  const width = index % 3 === 0 ? 5 : 7;
  const height = index % 3 === 0 ? 10 : 6;
  const fall = 90 + (index % 7) * 16;
  const spin = (index % 2 === 0 ? 1 : -1) * (180 + (index % 5) * 90);

  useEffect(() => {
    progress.value = 0;
    progress.value = withTiming(1, {
      duration: Math.max(200, durationMs - 120),
      easing: Easing.out(Easing.cubic)
    });
  }, [durationMs, progress]);

  const animatedStyle = useAnimatedStyle(() => {
    const p = progress.value;
    const x = Math.cos(angle) * distance * p;
    const y = Math.sin(angle) * distance * p * 0.7 + fall * p * p;
    return {
      opacity: interpolate(p, [0, 0.1, 0.75, 1], [0, 1, 0.9, 0]),
      transform: [
        { translateX: x },
        { translateY: y },
        { rotate: `${spin * p}deg` },
        { scale: interpolate(p, [0, 0.15, 1], [0.5, 1, 0.75]) }
      ]
    };
  });

  return (
    <Animated.View
      style={[
        styles.piece,
        {
          backgroundColor: color,
          width,
          height,
          borderRadius: isCircle ? width : 2
        },
        animatedStyle
      ]}
    />
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "visible"
  },
  piece: {
    position: "absolute",
    left: "50%",
    top: "18%"
  }
});
