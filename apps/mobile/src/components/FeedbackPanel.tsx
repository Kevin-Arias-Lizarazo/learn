import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { comboLabel } from "../logic/combo";
import { colors, radii, spacing, typography } from "../theme";
import { BounceView } from "./kit/BounceView";
import { ParticleBurst } from "./kit/ParticleBurst";
import { Pressable3D } from "./kit/Pressable3D";
import { ShakeView } from "./kit/ShakeView";
import { XPFloat } from "./kit/XPFloat";

interface Props {
  correct: boolean;
  explanation?: string;
  xpEarned?: number;
  combo: number;
  triggerKey: number;
  onNext: () => void;
  nextLabel: string;
  busy?: boolean;
  errorMessage?: string | null;
  correctTitle?: string;
  wrongTitle?: string;
}

/** Shared correct/wrong feedback: bounce + particles + XP vs gentle shake. */
export function FeedbackPanel({
  correct,
  explanation,
  xpEarned = 0,
  combo,
  triggerKey,
  onNext,
  nextLabel,
  busy = false,
  errorMessage,
  correctTitle = "¡Correcto!",
  wrongTitle = "Casi: mirá por qué"
}: Props) {
  const badge = correct ? comboLabel(combo) : null;

  const content = (
    <View
      accessibilityLiveRegion="polite"
      style={[styles.card, correct ? styles.cardCorrect : styles.cardWrong]}
    >
      {correct && <ParticleBurst burstKey={triggerKey} count={18} />}
      <View style={styles.headerRow}>
        <Text style={[styles.title, correct ? styles.correctTitle : styles.wrongTitle]}>
          {correct ? correctTitle : wrongTitle}
        </Text>
        {badge ? (
          <View style={styles.comboBadge}>
            <Text style={styles.comboText}>★ {badge}</Text>
          </View>
        ) : null}
      </View>

      {explanation ? <Text style={styles.explanation}>{explanation}</Text> : null}

      {correct && xpEarned > 0 ? (
        <View pointerEvents="none" style={styles.xpAnchor}>
          <XPFloat amount={xpEarned} triggerKey={triggerKey} />
        </View>
      ) : null}

      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

      <Pressable3D
        label={busy ? "Guardando…" : errorMessage ? "Reintentar" : nextLabel}
        onPress={onNext}
        disabled={busy}
        variant={correct ? "primary" : "secondary"}
        style={styles.nextButton}
      />
    </View>
  );

  if (correct) {
    return (
      <BounceView triggerKey={triggerKey} style={styles.wrapper}>
        {content}
      </BounceView>
    );
  }
  return (
    <ShakeView shakeKey={triggerKey} style={styles.wrapper}>
      {content}
    </ShakeView>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginTop: spacing.md },
  card: {
    borderRadius: radii.lg,
    borderWidth: 1.5,
    padding: spacing.lg,
    overflow: "visible"
  },
  cardCorrect: {
    backgroundColor: colors.successSoft,
    borderColor: colors.success
  },
  cardWrong: {
    backgroundColor: colors.dangerSoft,
    borderColor: colors.danger
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
    flexWrap: "wrap"
  },
  title: { ...typography.subtitle },
  correctTitle: { color: colors.success },
  wrongTitle: { color: colors.text },
  comboBadge: {
    borderRadius: radii.pill,
    backgroundColor: colors.warning,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xxs
  },
  comboText: { ...typography.caption, color: colors.bg, fontWeight: "800" },
  explanation: {
    ...typography.body,
    color: colors.textSoft,
    marginTop: spacing.sm,
    marginBottom: spacing.xs
  },
  xpAnchor: {
    position: "absolute",
    top: spacing.xs,
    left: 0,
    right: 0,
    alignItems: "center"
  },
  errorText: {
    ...typography.caption,
    color: colors.warning,
    marginTop: spacing.sm
  },
  nextButton: { marginTop: spacing.md }
});
