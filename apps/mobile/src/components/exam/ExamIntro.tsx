import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing, typography } from "../../theme";
import { AnimatedCard } from "../kit/AnimatedCard";
import { Pressable3D } from "../kit/Pressable3D";
import { Reveal } from "../kit/Reveal";

interface Props {
  stageTitle: string;
  rules: string[];
  actionLabel: string;
  onStart: () => void;
  onBack: () => void;
  starting: boolean;
  error: string | null;
}

/** Exam intro: plain rules with real numbers, then Empezar/Continuar examen. */
export function ExamIntro({
  stageTitle,
  rules,
  actionLabel,
  onStart,
  onBack,
  starting,
  error
}: Props) {
  return (
    <View style={styles.wrapper}>
      <AnimatedCard style={styles.card}>
        <Text style={styles.kicker}>Examen para saltar la sección</Text>
        <Text style={styles.title}>{stageTitle}</Text>
        <Text style={styles.intro}>
          Si aprobás, todas las fases de esta sección quedan completas.
        </Text>

        <View style={styles.rules}>
          {rules.map((rule, index) => (
            <Reveal key={rule} delay={index * 70} slide={10}>
              <View style={styles.ruleRow}>
                <View style={styles.bullet}>
                  <Text style={styles.bulletText}>{index + 1}</Text>
                </View>
                <Text style={styles.ruleText}>{rule}</Text>
              </View>
            </Reveal>
          ))}
        </View>

        {error ? (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            {error}
          </Text>
        ) : null}

        <Pressable3D
          label={starting ? "Preparando…" : actionLabel}
          size="lg"
          onPress={onStart}
          disabled={starting}
          accessibilityState={{ disabled: starting }}
          style={styles.startButton}
        />
        <Pressable3D
          label="Volver a la sección"
          variant="ghost"
          onPress={onBack}
          style={styles.backButton}
        />
      </AnimatedCard>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    padding: spacing.lg,
    paddingBottom: spacing.xxxl
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl
  },
  kicker: {
    ...typography.label,
    color: colors.accent,
    textAlign: "center"
  },
  title: {
    ...typography.title,
    color: colors.text,
    textAlign: "center",
    marginTop: spacing.sm
  },
  intro: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: "center",
    marginTop: spacing.sm,
    marginBottom: spacing.lg
  },
  rules: {
    gap: spacing.md,
    marginBottom: spacing.lg
  },
  ruleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md
  },
  bullet: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primaryDeep,
    borderWidth: 1,
    borderColor: colors.primary
  },
  bulletText: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textOnPrimary
  },
  ruleText: {
    ...typography.body,
    color: colors.textSoft,
    flex: 1
  },
  error: {
    ...typography.caption,
    color: colors.warning,
    backgroundColor: colors.bgGlow,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warning,
    padding: spacing.md,
    marginBottom: spacing.md
  },
  startButton: { marginBottom: spacing.sm },
  backButton: { marginTop: spacing.xs }
});
