import React, { useEffect, useState } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming
} from "react-native-reanimated";
import { colors, motion, radii } from "../../theme";

export interface ProgressBarProps {
  /** 0..1 fill fraction. */
  value: number;
  accessibilityLabel: string;
  accessibilityValue: { min: number; max: number; now: number; text?: string };
  height?: number;
  /** Change to pulse the leading spark when flying XP lands on the bar. */
  landKey?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Animated progress bar: fill springs, a one-shot shine sweeps on change, a
 * slow glint loops across the track and a leading spark rides the fill edge.
 * Reduced motion shows a static bar.
 */
export function ProgressBar({
  value,
  accessibilityLabel,
  accessibilityValue,
  height = 12,
  landKey = 0,
  style
}: ProgressBarProps) {
  const reduced = useReducedMotion();
  const clamped = Math.max(0, Math.min(1, value));
  const fill = useSharedValue(reduced ? clamped : 0);
  const shine = useSharedValue(1);
  const glint = useSharedValue(0);
  const land = useSharedValue(1);
  const [trackWidth, setTrackWidth] = useState(0);

  useEffect(() => {
    cancelAnimation(fill);
    cancelAnimation(shine);
    if (reduced) {
      fill.value = clamped;
      shine.value = 1;
      return;
    }
    fill.value = withSpring(clamped, motion.spring.gentle);
    shine.value = 0;
    shine.value = withDelay(
      140,
      withTiming(1, { duration: motion.duration.celebration, easing: Easing.out(Easing.quad) })
    );
    return () => {
      cancelAnimation(fill);
      cancelAnimation(shine);
    };
  }, [clamped, reduced, fill, shine]);

  useEffect(() => {
    cancelAnimation(glint);
    if (reduced) {
      glint.value = 0;
      return;
    }
    glint.value = 0;
    glint.value = withRepeat(
      withTiming(1, { duration: motion.visual.ambientCycle, easing: Easing.linear }),
      -1,
      false
    );
    return () => {
      cancelAnimation(glint);
    };
  }, [reduced, glint]);

  useEffect(() => {
    cancelAnimation(land);
    if (reduced || landKey <= 0) {
      land.value = 1;
      return;
    }
    land.value = 1;
    land.value = withSequence(
      withSpring(1.9, motion.spring.bouncy),
      withSpring(1, motion.spring.snappy)
    );
    return () => {
      cancelAnimation(land);
    };
  }, [landKey, reduced, land]);

  const fillStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: fill.value }]
  }));

  const shineStyle = useAnimatedStyle(() => {
    const width = Math.max(trackWidth, 80);
    return {
      opacity: interpolate(shine.value, [0, 0.15, 0.8, 1], [0, 0.55, 0.35, 0]),
      transform: [{ translateX: interpolate(shine.value, [0, 1], [-60, width + 20]) }]
    };
  });

  const glintStyle = useAnimatedStyle(() => {
    const width = Math.max(trackWidth, 80);
    return {
      opacity: interpolate(glint.value, [0, 0.15, 0.85, 1], [0, 0.35, 0.3, 0]),
      transform: [{ translateX: interpolate(glint.value, [0, 1], [-36, width + 20]) }]
    };
  });

  const sparkStyle = useAnimatedStyle(() => {
    const width = Math.max(trackWidth, 80);
    return {
      opacity: fill.value > 0.02 ? 1 : 0,
      transform: [
        { translateX: fill.value * width - 5 },
        { scale: land.value }
      ]
    };
  });

  return (
    <View
      onLayout={(event) => setTrackWidth(event.nativeEvent.layout.width)}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={accessibilityValue}
      style={[styles.track, { height, borderRadius: height / 2 }, style]}
    >
      <Animated.View style={[styles.fill, { borderRadius: height / 2 }, fillStyle]} />
      {reduced ? (
        <>
          <View
            pointerEvents="none"
            style={[
              styles.staticShine,
              { height: Math.max(3, height - 6), borderRadius: radii.pill }
            ]}
          />
          <View
            pointerEvents="none"
            style={[
              styles.staticSpark,
              {
                left: `${Math.round(clamped * 96)}%`,
                height: Math.max(8, height + 2),
                width: Math.max(8, height + 2),
                borderRadius: height
              }
            ]}
          />
        </>
      ) : (
        <>
          <Animated.View
            pointerEvents="none"
            style={[
              styles.shine,
              { width: 34, height: Math.max(4, height - 4), borderRadius: radii.pill },
              shineStyle
            ]}
          />
          <Animated.View
            pointerEvents="none"
            style={[
              styles.shine,
              { width: 22, height: Math.max(3, height - 6), borderRadius: radii.pill },
              glintStyle
            ]}
          />
          <Animated.View
            pointerEvents="none"
            style={[
              styles.spark,
              { height: Math.max(10, height + 2), width: Math.max(10, height + 2), borderRadius: height },
              sparkStyle
            ]}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    overflow: "hidden"
  },
  fill: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: colors.primary,
    transformOrigin: "left"
  },
  shine: {
    position: "absolute",
    top: 2,
    left: 0,
    backgroundColor: colors.accent,
    opacity: 0
  },
  spark: {
    position: "absolute",
    left: 0,
    top: -1,
    backgroundColor: colors.accent,
    shadowColor: colors.accent,
    shadowOpacity: 0.8,
    shadowRadius: 6
  },
  staticShine: {
    position: "absolute",
    left: 4,
    top: 3,
    width: 12,
    backgroundColor: colors.accent,
    opacity: 0.45
  },
  staticSpark: {
    position: "absolute",
    top: -1,
    backgroundColor: colors.accent
  }
});
