import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { CodeLines } from "./CodeLines";
import { colors, radii, spacing, typography } from "../theme";

interface Props {
  code: string[];
  output?: string[];
}

/** Example program of a theory card, with what it shows on screen. */
export function CardCode({ code, output }: Props) {
  return (
    <View style={styles.block}>
      <CodeLines lines={code} />
      {output ? (
        <View style={styles.output}>
          <Text style={styles.outputLabel}>MUESTRA</Text>
          <CodeLines lines={output} color={colors.text} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    backgroundColor: colors.bgGlow,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    padding: spacing.md
  },
  output: {
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.borderSoft
  },
  outputLabel: { ...typography.label, color: colors.textMuted }
});
