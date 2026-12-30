import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { MaterialNotice } from "../../logic/material";
import { colors, spacing, typography } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";

interface Props {
  /** Name of the bar for screen readers. */
  label?: string;
  notice: MaterialNotice;
  busy: boolean;
  onApply: () => void;
}

/** Calm bar under the section header: news about the material, or the test progress in use. */
export function MaterialBar({ label = "Novedades del material", notice, busy, onApply }: Props) {
  return (
    <View role="region" aria-label={label} accessibilityLiveRegion="polite" style={styles.outer}>
      <View style={styles.inner}>
        <View style={styles.texts}>
          <Text style={styles.title}>{notice.title}</Text>
          {notice.notes ? <Text style={styles.notes}>{notice.notes}</Text> : null}
        </View>
        {notice.action ? (
          <Pressable3D label={notice.action} size="sm" variant="secondary" disabled={busy} onPress={onApply} />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft
  },
  inner: {
    width: "100%",
    maxWidth: 680,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  texts: { flex: 1, minWidth: 0 },
  title: { ...typography.bodyStrong, fontSize: 15, color: colors.text },
  notes: { ...typography.caption, color: colors.textMuted }
});
