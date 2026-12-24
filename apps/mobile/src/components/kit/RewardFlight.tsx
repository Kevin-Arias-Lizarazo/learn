import React, { useEffect } from "react";
import { StyleSheet, Text } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming
} from "react-native-reanimated";
import { colors, motion, radii, typography } from "../../theme";

export interface FlightPoint {
  x: number;
  y: number;
}

export interface FlightRequest {
  key: number;
  amount: number;
  from: FlightPoint;
  to: FlightPoint;
}

interface Props {
  flight: FlightRequest | null;
  /** Window-space top-left of the overlay's parent (the lesson root). */
  origin: FlightPoint;
  onLanded: (key: number) => void;
}

/**
 * Flying "+N XP" token anchored over the whole screen: the reward starts at the
 * feedback card and lands on the progress bar, then notifies the bar.
 */
export function RewardFlight({ flight, origin, onLanded }: Props) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(1);

  useEffect(() => {
    cancelAnimation(progress);
    if (!flight) {
      progress.value = 1;
      return;
    }
    if (reduced) {
      progress.value = 1;
      onLanded(flight.key);
      return;
    }
    progress.value = 0;
    progress.value = withTiming(
      1,
      { duration: motion.duration.xpFlight, easing: Easing.inOut(Easing.cubic) },
      (finished) => {
        "worklet";
        if (finished) runOnJS(onLanded)(flight.key);
      }
    );
    return () => {
      cancelAnimation(progress);
    };
  }, [flight, reduced, progress, onLanded]);

  const style = useAnimatedStyle(() => {
    if (!flight) return { opacity: 0 };
    const startX = flight.from.x - origin.x;
    const startY = flight.from.y - origin.y;
    const endX = flight.to.x - origin.x;
    const endY = flight.to.y - origin.y;
    const p = progress.value;
    const x = startX + (endX - startX) * p;
    const arc = Math.sin(p * Math.PI) * -46;
    const y = startY + (endY - startY) * p + arc;
    return {
      opacity: interpolate(p, [0, 0.08, 0.86, 1], [0, 1, 1, 0]),
      transform: [
        { translateX: x - 34 },
        { translateY: y - 15 },
        { scale: interpolate(p, [0, 0.2, 0.85, 1], [0.85, 1.08, 0.85, 0.55]) }
      ]
    };
  });

  if (!flight) return null;

  return (
    <Animated.View pointerEvents="none" style={[styles.token, style]}>
      <Text style={styles.text}>+{flight.amount} XP</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  token: {
    position: "absolute",
    left: 0,
    top: 0,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radii.pill,
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: colors.success,
    zIndex: 50
  },
  text: { ...typography.bodyStrong, color: colors.success }
});
