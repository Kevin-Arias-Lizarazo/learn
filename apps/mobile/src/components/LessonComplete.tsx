import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import type { CompleteLessonResponse } from "@learn/shared";
import { playFeedback, playSfx } from "../feedback";
import {
  buildCelebration,
  celebrationAt,
  celebrationKind,
  celebrationXpText,
  levelUp,
  streakMessage,
  type CelebrationStepId
} from "../logic/rewards";
import { moodForSituation } from "../logic/mascot";
import { colors, radii, spacing, typography } from "../theme";
import { AnimatedCard } from "./kit/AnimatedCard";
import { CountingNumber } from "./kit/CountingNumber";
import { Pressable3D } from "./kit/Pressable3D";
import { MascotLine, RobotMascot } from "./mascot/RobotMascot";
import { useMascotLine } from "./mascot/useMascotLine";
import { CelebrationPlanet } from "./rewards/CelebrationPlanet";
import { Confetti } from "./rewards/Confetti";
import { LevelUpScene } from "./rewards/LevelUpScene";
import { StreakFlame } from "./rewards/StreakFlame";

interface Props {
  result: CompleteLessonResponse;
  correctCount: number;
  totalExercises: number;
  onBack: () => void;
  /** Next phase unlocked by this completion, when there is one. */
  onNext?: () => void;
  /** Replay the phase after a result under the passing score. */
  onRetry?: () => void;
  streakDays?: number;
  topicCompleted?: boolean;
  sectionCompleted?: boolean;
  /** What this completion unlocked, already in plain language. */
  unlockedTitle?: string | null;
}

/**
 * End of phase: a 3-4 s step celebration (planet lights, stars, real XP,
 * streak, what unlocked, actions) skippable by tapping. Topic and section
 * completions get a bigger scene; a result under the passing score is calm
 * and states the next step.
 */
export function LessonComplete({
  result,
  correctCount,
  totalExercises,
  onBack,
  onNext,
  onRetry,
  streakDays = 0,
  topicCompleted = false,
  sectionCompleted = false,
  unlockedTitle = null
}: Props) {
  const reduced = useReducedMotion();
  const kind = celebrationKind({ topicCompleted, sectionCompleted });
  const plan = useMemo(
    () =>
      buildCelebration({
        kind,
        passed: result.lessonCompleted,
        correctCount,
        totalExercises,
        xpEarned: result.xpEarned,
        streakDays,
        unlocked: unlockedTitle
      }),
    [
      kind,
      result.lessonCompleted,
      result.xpEarned,
      correctCount,
      totalExercises,
      streakDays,
      unlockedTitle
    ]
  );

  const situation = !plan.passed
    ? "wrong"
    : kind === "section"
      ? "sectionComplete"
      : kind === "topic"
        ? "topicComplete"
        : "phaseComplete";
  const mood = moodForSituation(situation);
  const line = useMascotLine(situation, 1);

  const [elapsed, setElapsed] = useState(() => (reduced || !plan.passed ? plan.total : 0));
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const seenRef = useRef<Set<CelebrationStepId>>(new Set());

  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (reduced || !plan.passed) {
      setElapsed(plan.total);
      return;
    }
    setElapsed(0);
    const start = Date.now();
    timerRef.current = setInterval(() => {
      const value = Date.now() - start;
      setElapsed((previous) => (previous >= plan.total ? previous : Math.min(value, plan.total)));
      if (value >= plan.total && timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }, 60);
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [plan.passed, plan.total, reduced, result.lessonCompleted, result.xpEarned]);

  const state = celebrationAt(plan, elapsed);
  const visible = state.visible;
  const has = (id: CelebrationStepId) => visible.includes(id);

  useEffect(() => {
    if (!plan.passed) return;
    for (const id of state.visible) {
      if (seenRef.current.has(id)) continue;
      seenRef.current.add(id);
      if (id === "planet") playSfx("arrive");
      else if (id === "stars") playFeedback("correct");
      else if (id === "achievement") playSfx("unlock");
      else if (id === "unlocked" && plan.unlocked) playSfx("unlock");
    }
  }, [state.visible, plan.passed, plan.unlocked]);

  const skip = useCallback(() => {
    if (state.done) return;
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setElapsed(plan.total);
  }, [plan.total, state.done]);

  const previousXp = Math.max(0, result.xp - result.xpEarned);
  const newLevel = plan.passed ? levelUp(previousXp, result.xp) : null;

  if (!plan.passed) {
    return (
      <AnimatedCard style={[styles.card, styles.cardCalm]}>
        <View style={styles.heroRow}>
          <RobotMascot mood={mood} size={64} />
          <View style={styles.heroText}>
            <Text style={styles.calmTitle}>Casi: todavía no alcanza</Text>
            <MascotLine>{line}</MascotLine>
          </View>
        </View>
        <Text style={styles.calmBody}>
          Necesitás {result.passingThreshold}% de respuestas correctas para completar la
          fase. En esta corrida acertaste {correctCount} de {totalExercises}.
        </Text>
        <Text style={styles.calmNext}>
          Repetí la fase con calma y volvé a intentarlo cuando quieras.
        </Text>
        {result.xpEarned > 0 ? (
          <Text style={styles.calmXp}>
            Igual sumaste {result.xpEarned} XP por tus aciertos.
          </Text>
        ) : null}
        <View style={styles.actions}>
          {onRetry ? (
            <Pressable3D
              label="Repetir la fase"
              size="lg"
              onPress={onRetry}
              style={styles.action}
            />
          ) : null}
          <Pressable3D
            label="Volver al camino"
            variant={onRetry ? "secondary" : "primary"}
            onPress={onBack}
            style={styles.action}
          />
        </View>
      </AnimatedCard>
    );
  }

  const title =
    kind === "section"
      ? "¡Sección completada!"
      : kind === "topic"
        ? "¡Tema completado!"
        : "¡Fase completada!";

  const unlockedCopy =
    unlockedTitle ??
    (kind === "section"
      ? "Cerraste toda esta sección del camino."
      : kind === "topic"
        ? "Cerraste este tema completo."
        : "No hay una fase nueva para desbloquear.");

  return (
    <Pressable
      accessible={false}
      onPress={state.done ? undefined : skip}
      style={styles.wrapper}
    >
      <AnimatedCard
        style={[
          styles.card,
          kind !== "phase" && styles.cardBig,
          kind === "section" && styles.cardSection
        ]}
      >
        {plan.confetti > 0 ? (
          <Confetti burstKey={1} count={plan.confetti} durationMs={plan.total} />
        ) : null}

        <View style={styles.heroRow}>
          <CelebrationPlanet lit={has("planet")} kind={kind} />
          <RobotMascot mood={mood} size={kind === "phase" ? 58 : 70} />
        </View>

        <Text style={[styles.title, kind !== "phase" && styles.titleBig]}>{title}</Text>
        <MascotLine style={styles.centered}>{line}</MascotLine>

        {has("achievement") ? (
          <View style={styles.achievement}>
            <Text style={styles.achievementText}>
              {kind === "section" ? "¡Recorriste todo el planeta!" : "¡Tema completo!"}
            </Text>
          </View>
        ) : null}

        {has("stars") ? (
          <View
            style={styles.starsRow}
            accessible
            accessibilityLabel={`${plan.stars} de 3 estrellas`}
          >
            {[1, 2, 3].map((star) => (
              <Text
                key={star}
                style={[styles.star, star <= plan.stars ? styles.starOn : styles.starOff]}
              >
                ★
              </Text>
            ))}
            <Text style={styles.scoreText}>
              {correctCount} de {totalExercises} correctas
            </Text>
          </View>
        ) : null}

        {has("xp") ? (
          <View style={styles.xpRow}>
            {plan.xpEarned > 0 ? (
              <CountingNumber
                value={plan.xpEarned}
                duration={700}
                prefix="+"
                suffix=" XP"
                style={styles.xp}
              />
            ) : (
              <Text style={styles.xpZero}>{celebrationXpText(0)}</Text>
            )}
            <Text style={styles.totalXp}>Total: {result.xp} XP</Text>
          </View>
        ) : null}

        {newLevel ? <LevelUpScene level={newLevel} /> : null}

        {has("streak") ? (
          <View style={styles.streakRow}>
            <StreakFlame days={plan.streakDays} size={24} />
            <Text style={styles.streakText}>{streakMessage(plan.streakDays)}</Text>
          </View>
        ) : null}

        {has("unlocked") ? (
          <View style={styles.unlockedBlock}>
            <Text style={styles.unlockedLabel}>DESBLOQUEADO</Text>
            <Text style={styles.unlockedText}>{unlockedCopy}</Text>
          </View>
        ) : null}

        {has("actions") ? (
          <View style={styles.actions}>
            {onNext ? (
              <Pressable3D
                label="Siguiente fase"
                size="lg"
                onPress={onNext}
                style={styles.action}
              />
            ) : null}
            <Pressable3D
              label="Volver al camino"
              variant={onNext ? "secondary" : "primary"}
              onPress={onBack}
              style={styles.action}
            />
          </View>
        ) : (
          <Text style={styles.skipHint}>Tocá en cualquier lado para saltar</Text>
        )}
      </AnimatedCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: "stretch"
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: "center",
    overflow: "visible"
  },
  cardBig: {
    borderColor: colors.primaryBright,
    borderWidth: 1.5,
    paddingVertical: spacing.xxl
  },
  cardSection: {
    borderColor: colors.warning,
    backgroundColor: colors.bgGlow
  },
  cardCalm: {
    borderColor: colors.border,
    alignItems: "stretch"
  },
  heroRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
    flexWrap: "wrap"
  },
  heroText: {
    flex: 1,
    minWidth: 180,
    gap: spacing.xs
  },
  title: {
    ...typography.title,
    color: colors.text,
    textAlign: "center",
    marginTop: spacing.md
  },
  titleBig: {
    ...typography.display,
    fontSize: 28,
    lineHeight: 34
  },
  centered: {
    textAlign: "center",
    marginTop: spacing.xs
  },
  calmTitle: {
    ...typography.subtitle,
    color: colors.text
  },
  calmBody: {
    ...typography.body,
    color: colors.textSoft,
    marginTop: spacing.md
  },
  calmNext: {
    ...typography.bodyStrong,
    color: colors.text,
    marginTop: spacing.sm
  },
  calmXp: {
    ...typography.caption,
    color: colors.warning,
    marginTop: spacing.sm
  },
  achievement: {
    marginTop: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: colors.primaryDeep,
    borderWidth: 1,
    borderColor: colors.primaryBright
  },
  achievementText: {
    ...typography.caption,
    color: colors.text,
    fontWeight: "800"
  },
  starsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: spacing.xs,
    marginTop: spacing.md
  },
  star: {
    fontSize: 32,
    lineHeight: 38
  },
  starOn: {
    color: colors.warning
  },
  starOff: {
    color: colors.surfaceSoft
  },
  scoreText: {
    ...typography.caption,
    color: colors.textMuted,
    marginLeft: spacing.sm
  },
  xpRow: {
    alignItems: "center",
    marginTop: spacing.md,
    gap: spacing.xs
  },
  xp: {
    ...typography.subtitle,
    color: colors.warning
  },
  xpZero: {
    ...typography.bodyStrong,
    color: colors.textMuted
  },
  totalXp: {
    ...typography.caption,
    color: colors.textDim
  },
  streakRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.md
  },
  streakText: {
    ...typography.bodyStrong,
    color: colors.textSoft
  },
  unlockedBlock: {
    alignSelf: "stretch",
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radii.lg,
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: colors.successDeep,
    alignItems: "center",
    gap: spacing.xs
  },
  unlockedLabel: {
    ...typography.label,
    color: colors.success
  },
  unlockedText: {
    ...typography.bodyStrong,
    color: colors.text,
    textAlign: "center"
  },
  actions: {
    alignSelf: "stretch",
    marginTop: spacing.lg,
    gap: spacing.sm
  },
  action: {
    alignSelf: "stretch"
  },
  skipHint: {
    ...typography.caption,
    color: colors.textDim,
    marginTop: spacing.md
  }
});
