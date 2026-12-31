import React, { type ReactNode } from "react";
import { Platform, Pressable, StatusBar, StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing, typography } from "../theme";

interface Props {
  title: string;
  onBack: () => void;
  /** Small news under the title. */
  children?: ReactNode;
}

/** Top of a screen that is opened from the menu: a way back and its name. */
export function BackHeader({ title, onBack, children }: Props) {
  return (
    <View style={styles.header}>
      <View style={styles.inner}>
        <Pressable
          onPress={onBack}
          focusable
          accessibilityRole="button"
          accessibilityLabel="Volver"
          style={({ pressed }) => [styles.back, pressed && styles.backPressed]}
        >
          <Text style={styles.backText}>← Volver</Text>
        </Pressable>
        <View style={styles.texts}>
          <Text accessibilityRole="header" style={styles.title} numberOfLines={2}>
            {title}
          </Text>
          {children}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + spacing.sm : spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: colors.bgGlow,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft
  },
  inner: {
    width: "100%",
    maxWidth: 1280,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  back: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.primaryBright,
    backgroundColor: colors.surfaceRaised
  },
  backPressed: { backgroundColor: colors.surfacePressed },
  backText: { ...typography.caption, color: colors.text },
  texts: { flex: 1, minWidth: 0 },
  title: { ...typography.subtitle, color: colors.text }
});
