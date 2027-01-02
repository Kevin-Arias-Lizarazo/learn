import React, { useEffect } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
  type AccessibilityState
} from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming
} from "react-native-reanimated";
import { markUserGesture } from "../../audio/service";
import { colors, motion, radii, spacing, typography } from "../../theme";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface Props {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: Variant;
  size?: Size;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityState?: AccessibilityState;
  /** Selected state; a springy pulse plays when it becomes true. */
  selected?: boolean;
  testID?: string;
  /** To give it the focus. */
  ref?: React.Ref<React.ComponentRef<typeof View>>;
}

/** Chunky 3D press button: face translates onto a darker edge while pressed. */
export function Pressable3D({
  label,
  onPress,
  disabled = false,
  variant = "primary",
  size = "md",
  style,
  textStyle,
  accessibilityLabel,
  accessibilityHint,
  accessibilityState,
  selected = false,
  testID,
  ref
}: Props) {
  const reduced = useReducedMotion();
  const pressed = useSharedValue(0);
  const bump = useSharedValue(1);

  useEffect(() => {
    cancelAnimation(bump);
    if (!selected || reduced) {
      bump.value = 1;
      return;
    }
    bump.value = 0.94;
    bump.value = withSequence(
      withSpring(1.06, motion.spring.bouncy),
      withSpring(1, motion.spring.snappy)
    );
    return () => {
      cancelAnimation(bump);
    };
  }, [selected, reduced, bump]);

  const animate = (to: number) => {
    if (reduced) {
      pressed.value = withTiming(to, { duration: motion.duration.fast });
    } else {
      pressed.value = withSpring(to, motion.spring.snappy);
    }
  };

  const faceStyle = useAnimatedStyle(() => {
    const p = pressed.value;
    return {
      opacity: reduced ? 1 - p * 0.28 : 1,
      transform: reduced
        ? []
        : [{ translateY: p * 4 }, { scale: (1 - p * 0.02) * bump.value }]
    };
  });

  const variantColors: Record<Variant, { face: string; edge: string; text: string }> = {
    primary: { face: colors.primary, edge: colors.primaryDeep, text: colors.textOnPrimary },
    secondary: { face: colors.surfaceSoft, edge: colors.borderSoft, text: colors.text },
    ghost: { face: colors.transparent, edge: colors.transparent, text: colors.primaryBright }
  };
  const palette = variantColors[variant];
  const sizeStyle =
    size === "sm"
      ? styles.sizeSm
      : size === "lg"
        ? styles.sizeLg
        : styles.sizeMd;
  const textSize =
    size === "sm" ? styles.textSm : size === "lg" ? styles.textLg : styles.textMd;

  return (
    <Pressable
      ref={ref}
      testID={testID}
      onPress={onPress}
      onPressIn={() => {
        markUserGesture();
        animate(1);
      }}
      onPressOut={() => animate(0)}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled, ...accessibilityState }}
      // Faded as one piece: on Android the edge would show through the face.
      needsOffscreenAlphaCompositing={disabled}
      style={[style, disabled && styles.disabled]}
    >
      {variant !== "ghost" && (
        <View
          pointerEvents="none"
          style={[styles.edge, { backgroundColor: palette.edge }, sizeStyle]}
        />
      )}
      <Animated.View
        style={[
          styles.face,
          sizeStyle,
          { backgroundColor: palette.face },
          faceStyle
        ]}
      >
        <Text style={[styles.text, textSize, { color: palette.text }, textStyle]}>
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  edge: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: radii.lg,
    transform: [{ translateY: 4 }]
  },
  disabled: { opacity: 0.6 },
  face: {
    borderRadius: radii.lg,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border
  },
  sizeSm: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, minHeight: 38 },
  sizeMd: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, minHeight: 52 },
  sizeLg: { paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, minHeight: 58 },
  text: { textAlign: "center", ...typography.bodyStrong },
  textSm: { fontSize: 13, lineHeight: 17 },
  textMd: { fontSize: 16, lineHeight: 21 },
  textLg: { fontSize: 18, lineHeight: 24 }
});
