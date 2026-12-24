import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { playFeedback, useMuted } from "../../feedback";
import { colors, radii, spacing, typography } from "../../theme";

/** Visible mute switch for the lesson; persisted via the feedback service. */
export function MuteToggle() {
  const [muted, setMuted] = useMuted();
  const onPress = () => {
    const next = !muted;
    setMuted(next);
    if (!next) playFeedback("tap");
  };

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="switch"
      accessibilityLabel="Sonido de la lección"
      accessibilityState={{ checked: !muted }}
      style={[styles.button, muted ? styles.muted : styles.unmuted]}
    >
      <Text style={styles.label}>{muted ? "🔇 Silencio" : "🔊 Sonido"}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radii.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    minHeight: 32,
    justifyContent: "center"
  },
  unmuted: {
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.border
  },
  muted: {
    backgroundColor: colors.dangerSoft,
    borderColor: colors.dangerDeep
  },
  label: { ...typography.caption, color: colors.text }
});
