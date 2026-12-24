import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { playFeedback } from "../../feedback";
import { useAudioPrefs } from "../../audio/service";
import { colors, radii, spacing, typography } from "../../theme";

interface SwitchProps {
  label: string;
  enabled: boolean;
  onToggle: () => void;
}

/**
 * Accessible on/off switch: exposes checked state through both the RN
 * accessibilityState and the web ARIA attribute so web screen readers and
 * tests see the real state.
 */
function SoundSwitch({ label, enabled, onToggle }: SwitchProps) {
  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: enabled }}
      aria-checked={enabled}
      role="switch"
      style={[styles.switch, enabled ? styles.on : styles.off]}
    >
      <View style={[styles.track, enabled ? styles.trackOn : styles.trackOff]}>
        <View style={[styles.knob, enabled ? styles.knobOn : styles.knobOff]} />
      </View>
      <Text style={styles.switchLabel}>
        {label}: {enabled ? "Sí" : "No"}
      </Text>
    </Pressable>
  );
}

/** Separate persisted switches for ambient music and short effects. */
export function SoundControls() {
  const { music, effects, setMusic, setEffects } = useAudioPrefs();

  return (
    <View style={styles.row}>
      <SoundSwitch
        label="Música"
        enabled={music}
        onToggle={() => {
          const next = !music;
          setMusic(next);
          if (next) playFeedback("tap");
        }}
      />
      <SoundSwitch
        label="Efectos"
        enabled={effects}
        onToggle={() => {
          const next = !effects;
          setEffects(next);
          if (next) playFeedback("tap");
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    flexWrap: "wrap"
  },
  switch: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    borderRadius: radii.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    minHeight: 32
  },
  on: {
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.primary
  },
  off: {
    backgroundColor: colors.surface,
    borderColor: colors.borderSoft
  },
  track: {
    width: 26,
    height: 15,
    borderRadius: radii.pill,
    justifyContent: "center",
    paddingHorizontal: 2
  },
  trackOn: { backgroundColor: colors.success },
  trackOff: { backgroundColor: colors.border },
  knob: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: colors.text
  },
  knobOn: { alignSelf: "flex-end" },
  knobOff: { alignSelf: "flex-start" },
  switchLabel: { ...typography.caption, fontSize: 11, lineHeight: 14, color: colors.text }
});
