import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { EXAMPLES, type StudioExample } from "../../studio/examples";
import { colors, radii, spacing, typography } from "../../theme";

/** The programs that one can start from. */
export function ExampleList({ onPick }: { onPick: (example: StudioExample) => void }) {
  return (
    <View style={styles.list}>
      {EXAMPLES.map((example) => (
        <Pressable
          key={example.id}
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
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  card: {
    flexGrow: 1,
    flexBasis: 200,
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
