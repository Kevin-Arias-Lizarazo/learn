import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { ProgramTest } from "@learn/shared";
import { shownLines, wordRules } from "../../logic/codeEditor";
import { colors, radii, spacing, typography } from "../../theme";
import { CodeLines } from "../CodeLines";

/** What a program has to show with its example, and the words it has to use or avoid. */
export function ProgramGoal({ asked }: { asked: { example: ProgramTest; mustUse?: string[]; avoid?: string[] } }) {
  const { example } = asked;
  return (
    <View style={styles.goal}>
      {example.inputs.length > 0 ? (
        <View>
          <Text style={styles.label}>Con estos datos</Text>
          <CodeLines lines={example.inputs} color={colors.text} />
        </View>
      ) : null}
      <View>
        <Text style={styles.label}>Tiene que mostrar</Text>
        <CodeLines lines={shownLines(example.output)} color={colors.text} />
      </View>
      {wordRules(asked).map((rule) => (
        <Text key={rule} style={styles.wordRule}>
          {rule}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  goal: {
    backgroundColor: colors.bgGlow,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm
  },
  label: { ...typography.caption, color: colors.textMuted },
  wordRule: { ...typography.bodyStrong, color: colors.accent }
});
