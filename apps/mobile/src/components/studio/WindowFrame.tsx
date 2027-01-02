import React, { type ReactNode } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { colors, radii, spacing, typography } from "../../theme";

/** The window of a program inside another screen, with its title. */
export function WindowFrame({ title, children }: { title?: string; children: ReactNode }) {
  const { height } = useWindowDimensions();
  return (
    <View style={styles.box}>
      {title === undefined ? null : (
        <Text accessibilityRole="header" style={styles.title} numberOfLines={2}>
          {title || "Tu ventana"}
        </Text>
      )}
      <View style={[styles.window, { height: Math.round(Math.min(440, height * 0.5)) }]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.sm, marginTop: spacing.md },
  title: { ...typography.subtitle, color: colors.text },
  window: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    overflow: "hidden"
  }
});
