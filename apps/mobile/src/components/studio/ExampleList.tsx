import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { EXAMPLES, type StudioExample } from "../../studio/examples";
import { colors, radii, spacing, typography } from "../../theme";

interface Props {
  onPick: (example: StudioExample) => void;
  /** Why one of them could not be opened, said under it. */
  problem?: { id: string; text: string };
}

/** The programs that one can start from. */
export function ExampleList({ onPick, problem }: Props) {
  return (
    <View style={styles.list}>
      {EXAMPLES.map((example) => (
        <View key={example.id} style={styles.place}>
          <Pressable
            onPress={() => onPick(example)}
            focusable
            accessibilityRole="button"
            accessibilityLabel={`Empezar desde ${example.title}`}
            accessibilityHint={example.prompt}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
          >
            <Text style={styles.title}>{example.title}</Text>
            <Text style={styles.detail}>{example.prompt.split(". ")[0]}.</Text>
          </Pressable>
          {problem?.id === example.id ? (
            <Text role="alert" accessibilityLiveRegion="polite" style={styles.problem}>
              {problem.text}
            </Text>
          ) : null}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  place: { flexGrow: 1, flexBasis: 200, gap: spacing.xs },
  problem: { ...typography.caption, color: colors.danger },
  card: {
    flexGrow: 1,
    minHeight: 56,
    padding: spacing.md,
    gap: spacing.xxs,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    backgroundColor: colors.surface
  },
  pressed: { backgroundColor: colors.surfacePressed },
  title: { ...typography.bodyStrong, color: colors.text },
  detail: { ...typography.caption, color: colors.textMuted }
});
