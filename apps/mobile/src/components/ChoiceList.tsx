import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing, typography } from "../theme";

interface Props {
  label: string;
  options: { id: string; title: string }[];
  selectedId: string;
  open: boolean;
  onToggle: () => void;
  onSelect: (id: string) => void;
}

/** A labelled list that shows its choice and unfolds in place. */
export function ChoiceList({ label, options, selectedId, open, onToggle, onSelect }: Props) {
  const selected = options.find((option) => option.id === selectedId)?.title ?? "";
  return (
    <View style={styles.root}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        onPress={onToggle}
        focusable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${selected}`}
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        style={({ pressed }) => [styles.field, pressed && styles.pressed]}
      >
        <Text style={styles.title}>{selected}</Text>
        <Text style={styles.arrow}>{open ? "▴" : "▾"}</Text>
      </Pressable>
      {open ? (
        <View accessibilityRole="radiogroup" accessibilityLabel={label} style={styles.options}>
          {options.map((option) => {
            const checked = option.id === selectedId;
            return (
              <Pressable
                key={option.id}
                onPress={() => onSelect(option.id)}
                focusable
                accessibilityRole="radio"
                accessibilityLabel={option.title}
                accessibilityState={{ checked }}
                aria-checked={checked}
                style={({ pressed }) => [styles.option, checked && styles.checked, pressed && styles.pressed]}
              >
                <Text style={styles.title}>{option.title}</Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: spacing.xs },
  label: { ...typography.caption, color: colors.textMuted },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceRaised
  },
  pressed: { backgroundColor: colors.surfacePressed },
  title: { ...typography.body, fontSize: 15, lineHeight: 21, color: colors.text, flex: 1, minWidth: 0 },
  arrow: { color: colors.textMuted, fontSize: 16 },
  options: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    backgroundColor: colors.surface,
    overflow: "hidden"
  },
  option: { flexDirection: "row", alignItems: "center", minHeight: 44, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  checked: { backgroundColor: colors.surfaceSoft }
});
