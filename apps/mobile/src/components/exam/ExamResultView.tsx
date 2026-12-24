import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { ExamResult } from "@learn/shared";
import { practiceTopicLabel, weakestTopic } from "../../logic/exam";
import { colors, radii, spacing, typography } from "../../theme";
import { AnimatedCard } from "../kit/AnimatedCard";
import { BounceView } from "../kit/BounceView";
import { ParticleBurst } from "../kit/ParticleBurst";
import { Pressable3D } from "../kit/Pressable3D";
import { ProgressBar } from "../kit/ProgressBar";
import { MascotLine, RobotMascot } from "../mascot/RobotMascot";
import { useMascotLine } from "../mascot/useMascotLine";
import { moodForSituation } from "../../logic/mascot";

interface Props {
  result: ExamResult;
  stageTitle: string;
  rangeTitle: string;
  unlockedTitles: string[];
  openedTopic: { topicId: string; title: string } | null;
  onGoTopic: (topicId: string) => void;
  onPractice: (topicId: string) => void;
  onRetry: () => void;
  onBack: () => void;
  retrying: boolean;
  error: string | null;
}

/** Passed: calm celebration with what unlocked. Failed: calm result by topic. */
export function ExamResultView({
  result,
  stageTitle,
  rangeTitle,
  unlockedTitles,
  openedTopic,
  onGoTopic,
  onPractice,
  onRetry,
  onBack,
  retrying,
  error
}: Props) {
  const passed = result.passed;
  const partial = result.scope === "topics";
  const completedTitles =
    result.coveredTopics?.map((topic) => topic.title) ??
    (partial ? result.topics.map((topic) => topic.title) : []);
  const weak = weakestTopic(result.topics);
  const situation = passed ? "examPassed" : "examFailed";
  const mascotLine = useMascotLine(situation, 1);
  const mascotMood = moodForSituation(situation);

  const body = (
    <View style={[styles.card, passed ? styles.cardPassed : styles.cardFailed]}>
      {passed ? <ParticleBurst burstKey={1} count={22} /> : null}
      <View style={styles.mascotRow}>
        <RobotMascot mood={mascotMood} size={58} />
        <MascotLine style={styles.mascotLine}>{mascotLine}</MascotLine>
      </View>
      <Text style={styles.emoji}>{passed ? "🪐" : "🌙"}</Text>
      <Text style={styles.title}>
        {passed ? "¡Aprobaste el examen!" : "El examen terminó acá"}
      </Text>
      <Text style={styles.rangeTitle}>{rangeTitle}</Text>
      <Text style={styles.subtitle}>
        {passed
          ? `${result.percent}% · ${result.correctCount} de ${result.total} correctas`
          : "No pasa nada: tus fases quedaron como estaban. Practicá el tema más flojo y volvé a intentarlo."}
      </Text>

      {passed ? (
        <View style={styles.unlockedBlock}>
          {partial && completedTitles.length > 0 ? (
            <>
              <Text style={styles.badge}>Temas completados</Text>
              {completedTitles.map((title) => (
                <Text key={title} style={styles.completedItem}>
                  ✓ {title}
                </Text>
              ))}
            </>
          ) : (
            <Text style={styles.badge}>Sección completada</Text>
          )}
          {openedTopic ? (
            <>
              <Text style={styles.unlockedTitle}>Se abrió</Text>
              <Text style={styles.openedTopic}>{openedTopic.title}</Text>
              <Pressable3D
                label={`Ir a ${openedTopic.title}`}
                size="lg"
                onPress={() => onGoTopic(openedTopic.topicId)}
                style={styles.action}
              />
            </>
          ) : null}
          {!partial || unlockedTitles.length > 0 ? (
            <>
              <Text style={styles.unlockedTitle}>
                {unlockedTitles.length > 0 ? "Se desbloqueó" : "Hoja de ruta"}
              </Text>
              {unlockedTitles.length > 0 ? (
                unlockedTitles.map((title) => (
                  <Text key={title} style={styles.unlockedItem}>
                    🔓 {title}
                  </Text>
                ))
              ) : (
                <Text style={styles.unlockedEmpty}>
                  No se desbloqueó otra sección en este momento.
                </Text>
              )}
            </>
          ) : null}
        </View>
      ) : (
        <Text style={styles.sectionNote}>
          {stageTitle}: resultado por tema
        </Text>
      )}

      <View style={styles.topics}>
        {result.topics.map((topic) => {
          const ratio = topic.answered > 0 ? topic.correct / topic.answered : 0;
          const percent = Math.round(ratio * 100);
          return (
            <View key={topic.topicId} style={styles.topicRow}>
              <View style={styles.topicHeader}>
                <Text style={styles.topicTitle}>{topic.title}</Text>
                <Text style={styles.topicScore}>
                  {topic.correct}/{topic.answered}
                </Text>
              </View>
              <ProgressBar
                value={ratio}
                height={7}
                accessibilityLabel={`${topic.title}: ${topic.correct} de ${topic.answered} correctas`}
                accessibilityValue={{
                  min: 0,
                  max: 100,
                  now: percent,
                  text: `${topic.correct}/${topic.answered}`
                }}
              />
            </View>
          );
        })}
      </View>

      {error ? (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}

      {!passed && weak ? (
        <Pressable3D
          label={practiceTopicLabel(weak)}
          size="lg"
          onPress={() => onPractice(weak.topicId)}
          style={styles.action}
        />
      ) : null}
      {!passed ? (
        <Pressable3D
          label={retrying ? "Preparando…" : "Intentar de nuevo"}
          variant="secondary"
          onPress={onRetry}
          disabled={retrying}
          accessibilityState={{ disabled: retrying }}
          style={styles.action}
        />
      ) : null}
      <Pressable3D
        label="Volver a la sección"
        variant={passed ? "primary" : "ghost"}
        onPress={onBack}
        style={styles.action}
      />
    </View>
  );

  return (
    <View style={styles.wrapper}>
      {passed ? (
        <BounceView triggerKey={1}>{body}</BounceView>
      ) : (
        <AnimatedCard>{body}</AnimatedCard>
      )}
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
    borderWidth: 1.5,
    padding: spacing.xl,
    overflow: "visible"
  },
  cardPassed: {
    borderColor: colors.success
  },
  cardFailed: {
    borderColor: colors.border
  },
  mascotRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.sm
  },
  mascotLine: {
    flex: 1
  },
  emoji: {
    fontSize: 46,
    textAlign: "center"
  },
  title: {
    ...typography.title,
    color: colors.text,
    textAlign: "center",
    marginTop: spacing.sm
  },
  rangeTitle: {
    ...typography.bodyStrong,
    color: colors.accent,
    textAlign: "center",
    marginTop: spacing.xs
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: "center",
    marginTop: spacing.sm,
    marginBottom: spacing.lg
  },
  unlockedBlock: {
    backgroundColor: colors.successSoft,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.successDeep,
    padding: spacing.md,
    alignItems: "center",
    gap: spacing.xs,
    marginBottom: spacing.lg
  },
  badge: {
    ...typography.label,
    color: colors.success,
    textAlign: "center"
  },
  unlockedTitle: {
    ...typography.bodyStrong,
    color: colors.text,
    marginTop: spacing.xs
  },
  unlockedItem: {
    ...typography.bodyStrong,
    color: colors.warning,
    textAlign: "center"
  },
  completedItem: {
    ...typography.bodyStrong,
    color: colors.success,
    textAlign: "center"
  },
  openedTopic: {
    ...typography.bodyStrong,
    color: colors.text,
    textAlign: "center"
  },
  unlockedEmpty: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: "center"
  },
  sectionNote: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: "center",
    marginBottom: spacing.md
  },
  topics: {
    gap: spacing.md,
    marginBottom: spacing.lg
  },
  topicRow: { gap: spacing.xs },
  topicHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm
  },
  topicTitle: {
    ...typography.bodyStrong,
    fontSize: 14,
    color: colors.textSoft,
    flex: 1
  },
  topicScore: {
    ...typography.caption,
    color: colors.textMuted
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
  action: { marginTop: spacing.sm }
});
