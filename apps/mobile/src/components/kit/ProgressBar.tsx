import React, { useEffect, useState } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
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
  style?: StyleProp<ViewStyle>;
}

/** Animated progress bar: fill scales (transform), a one-shot shine sweeps on change. */
export function ProgressBar({
  value,
  accessibilityLabel,
  accessibilityValue,
  height = 12,
  style
}: ProgressBarProps) {
  const reduced = useReducedMotion();
  const clamped = Math.max(0, Math.min(1, value));
  const fill = useSharedValue(reduced ? clamped : 0);
  const shine = useSharedValue(1);
  const [trackWidth, setTrackWidth] = useState(0);

  useEffect(() => {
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
  }, [clamped, reduced, fill, shine]);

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

  return (
    <View
      onLayout={(event) => setTrackWidth(event.nativeEvent.layout.width)}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={accessibilityValue}
      style={[
        styles.track,
        { height, borderRadius: height / 2 },
        style
      ]}
    >
      <Animated.View
        style={[
          styles.fill,
          { borderRadius: height / 2 },
          fillStyle
        ]}
      />
      {reduced ? (
        <View
          pointerEvents="none"
          style={[
            styles.staticShine,
            { height: Math.max(3, height - 6), borderRadius: radii.pill }
          ]}
        />
      ) : (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.shine,
            { width: 34, height: Math.max(4, height - 4), borderRadius: radii.pill },
            shineStyle
          ]}
        />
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
  staticShine: {
    position: "absolute",
    left: 4,
    top: 3,
    width: 12,
    backgroundColor: colors.accent,
    opacity: 0.45
  }
});
