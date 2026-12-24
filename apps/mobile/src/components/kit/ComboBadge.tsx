import React, { useEffect } from "react";
import { StyleSheet, Text } from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring
} from "react-native-reanimated";
import { comboLabel } from "../../logic/combo";
import { colors, motion, radii, spacing, typography } from "../../theme";

interface Props {
  combo: number;
  triggerKey: number;
}

/** Combo badge that grows visibly at x2, x3 and x5 with a spring pop. */
export function ComboBadge({ combo, triggerKey }: Props) {
  const reduced = useReducedMotion();
  const scale = useSharedValue(1);
  const label = comboLabel(combo);

  useEffect(() => {
    cancelAnimation(scale);
    if (!label) {
      scale.value = 1;
      return;
    }
    if (reduced) {
      scale.value = 1;
      return;
    }
    scale.value = 0.7;
    scale.value = withSequence(
      withSpring(1.1, motion.spring.bouncy),
      withSpring(1, motion.spring.snappy)
    );
    return () => {
      cancelAnimation(scale);
    };
  }, [triggerKey, label, reduced, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: reduced ? [] : [{ scale: scale.value }]
  }));

  if (!label) return null;

  const tier = combo >= 5 ? 3 : combo >= 3 ? 2 : 1;
  return (
    <Animated.View
      style={[
        styles.badge,
        tier === 3 ? styles.tier3 : tier === 2 ? styles.tier2 : styles.tier1,
        animatedStyle
      ]}
    >
      <Text style={[styles.text, tier === 3 && styles.textTier3]}>★ {label}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: radii.pill,
    backgroundColor: colors.warning,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xxs,
    borderWidth: 1,
    borderColor: colors.warning
  },
  tier1: { minWidth: 76 },
  tier2: {
    minWidth: 92,
    backgroundColor: colors.warning,
    borderColor: colors.text,
    paddingHorizontal: spacing.lg
  },
  tier3: {
    minWidth: 112,
    backgroundColor: colors.primaryBright,
    borderColor: colors.warning
  },
  text: { ...typography.caption, color: colors.bg, fontWeight: "800" },
  textTier3: { color: colors.bg, fontSize: 15, lineHeight: 20 }
});
