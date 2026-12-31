import React, { useState, type ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../theme";

interface Props {
  title: string;
  startsOpen?: boolean;
  children: ReactNode;
}

/** A title that shows and hides what is under it. */
export function Fold({ title, startsOpen = false, children }: Props) {
  const [open, setOpen] = useState(startsOpen);
  return (
    <View>
      <Pressable
        onPress={() => setOpen(!open)}
        focusable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        style={({ pressed }) => [styles.header, pressed && styles.pressed]}
      >
        <Text style={styles.title}>{title}</Text>
        <Text aria-hidden style={styles.arrow}>
          {open ? "▴" : "▾"}
        </Text>
      </Pressable>
      {open ? children : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", minHeight: 44, gap: spacing.sm },
  pressed: { opacity: 0.7 },
  title: { ...typography.bodyStrong, color: colors.text, flex: 1, minWidth: 0 },
  arrow: { ...typography.body, color: colors.textMuted }
});
