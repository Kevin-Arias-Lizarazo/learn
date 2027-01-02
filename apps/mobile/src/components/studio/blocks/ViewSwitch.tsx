import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { travel } from "../../../studio/bench";
import { colors, radii, spacing, typography } from "../../../theme";
import type { BenchView } from "./useBench";

export type ProgramLook = "text" | "blocks";

const LOOKS: readonly { id: ProgramLook; name: string }[] = [
  { id: "text", name: "Texto" },
  { id: "blocks", name: "Bloques" }
];
const WAYS = [
  { way: "undo", name: "Deshacer", sign: "↶" },
  { way: "redo", name: "Rehacer", sign: "↷" }
] as const;

interface Props {
  look: ProgramLook;
  onChange: (look: ProgramLook) => void;
  view: BenchView;
}

/** How the program is seen and, as blocks, the way back. */
export function ViewSwitch({ look, onChange, view }: Props) {
  const { past, future } = view.bench.history;
  return (
    <View style={styles.row}>
      <View role="tablist" accessibilityRole="tablist" aria-label="Cómo ver el programa" style={styles.tabs}>
        {LOOKS.map(({ id, name }) => (
          <Pressable
            key={id}
            onPress={() => onChange(id)}
            focusable
            accessibilityRole="tab"
            accessibilityLabel={name}
            accessibilityState={{ selected: look === id }}
            aria-selected={look === id}
            style={[styles.tab, look === id && styles.tabNow]}
          >
            <Text style={[styles.tabText, look === id && styles.tabTextNow]}>{name}</Text>
          </Pressable>
        ))}
      </View>
      {look === "blocks"
        ? WAYS.map(({ way, name, sign }) => {
            const disabled = (way === "undo" ? past : future).length === 0;
            return (
              <Pressable
                key={way}
                onPress={() => view.done(travel(view.latest(), way))}
                disabled={disabled}
                accessibilityRole="button"
                accessibilityLabel={name}
                accessibilityState={{ disabled }}
                style={({ pressed }) => [styles.way, pressed && styles.pressed, disabled && styles.disabled]}
              >
                <Text style={styles.sign}>{sign}</Text>
              </Pressable>
            );
          })
        : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.sm },
  tabs: {
    flex: 1,
    flexDirection: "row",
    maxWidth: 320,
    marginRight: "auto",
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    overflow: "hidden"
  },
  tab: { flex: 1, minHeight: 44, alignItems: "center", justifyContent: "center" },
  tabNow: { backgroundColor: colors.accent },
  tabText: { ...typography.bodyStrong, color: colors.textSoft },
  tabTextNow: { color: "#04222e" },
  way: {
    width: 48,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceRaised
  },
  pressed: { backgroundColor: colors.surfacePressed },
  disabled: { opacity: 0.45 },
  sign: { ...typography.title, color: colors.text }
});
