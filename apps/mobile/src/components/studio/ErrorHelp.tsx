import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import type { ErrorCode } from "@learn/shared";
import { helpParts } from "../../logic/errorHelp";
import { colors, radii, spacing, typography } from "../../theme";
import { CodeLines } from "../CodeLines";

const BULB = [
  "M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3Z",
  "M9.5 19h5",
  "M10.5 21.5h3"
];

/** A light bulb beside an error that opens why that kind of error happens; never how to solve this one. */
export function ErrorHelp({ code }: { code?: ErrorCode }) {
  // The help of one error does not stay open for the next one.
  const [opened, setOpened] = useState<ErrorCode | undefined>();
  if (!code) return null;
  const isOpen = opened === code;
  const { why, how, example } = helpParts(code);
  return (
    <View style={styles.box}>
      <Pressable
        onPress={() => setOpened(isOpen ? undefined : code)}
        focusable
        accessibilityRole="button"
        accessibilityLabel="Por qué pasa"
        accessibilityState={{ expanded: isOpen }}
        aria-expanded={isOpen}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Svg width={22} height={22} viewBox="0 0 24 24">
          {BULB.map((d) => (
            <Path key={d} d={d} stroke={colors.warning} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          ))}
        </Svg>
        <Text style={styles.buttonText}>Por qué pasa</Text>
      </Pressable>
      {isOpen ? (
        <View accessibilityLiveRegion="polite" style={styles.help}>
          <Text style={styles.text}>{why}</Text>
          <Text style={styles.title}>Cómo se resuelve</Text>
          <Text style={styles.text}>{how}</Text>
          {example.length > 0 ? <CodeLines lines={example} /> : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { marginTop: spacing.sm, gap: spacing.sm },
  button: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: spacing.sm,
    minHeight: 44,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warning,
    backgroundColor: colors.surface
  },
  pressed: { backgroundColor: colors.surfacePressed },
  buttonText: { ...typography.caption, color: colors.text },
  help: {
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface
  },
  title: { ...typography.caption, color: colors.textMuted },
  text: { ...typography.body, color: colors.text }
});
