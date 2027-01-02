import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View
} from "react-native";
import type { ClientExercise, ReviewAttemptResponse, ReviewItem } from "@learn/shared";
import { api } from "../api";
import { ExerciseBody } from "../components/exercises/ExerciseBody";
import { ProgramFeedback } from "../components/exercises/ProgramFeedback";
import { FeedbackPanel } from "../components/FeedbackPanel";
import {
  AnimatedCard,
  Pressable3D,
  ProgressBar,
  SoundControls,
  Starfield
} from "../components/kit";
import { WritingScroll } from "../components/WritingScroll";
import { markUserGesture } from "../audio/service";
import { playFeedback } from "../feedback";
import { isAnswerComplete, initialAnswerFor, prepareAttemptPayload, programHint } from "../logic/completeness";
import { signsFor } from "../logic/codeEditor";
import { nextCombo, showComboBadge } from "../logic/combo";
import { moodForSituation } from "../logic/mascot";
import type { Answer } from "../logic/types";
import { MascotLine, RobotMascot } from "../components/mascot/RobotMascot";
import { useMascotLine } from "../components/mascot/useMascotLine";
import { colors, radii, screenBottom, spacing, typography } from "../theme";

export default function ReviewScreen() {
  const [items, setItems] = useState<ReviewItem[]>([]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [result, setResult] = useState<ReviewAttemptResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [feedbackKey, setFeedbackKey] = useState(0);
  const [combo, setCombo] = useState(0);
  const submitLock = useRef(false);
  const comboTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const emptyMascotLine = useMascotLine("reviewEmpty", items.length === 0 ? 0 : 1);

  useEffect(() => {
    return () => {
      if (comboTimer.current !== null) clearTimeout(comboTimer.current);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.getReview();
        if (!cancelled) setItems(res.items);
      } catch {
        // Empty review on failure: nothing due is a fine state.
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const item = items[index];
  const exercise: ClientExercise | null = item ? item.exercise : null;

  useEffect(() => {
    if (!exercise) return;
    setAnswer(initialAnswerFor(exercise));
    setResult(null);
    setSubmitError(null);
  }, [exercise?.id]);

  const submit = useCallback(async () => {
    if (!item || !exercise || submitLock.current) return;
    const payload = prepareAttemptPayload(exercise, answer);
    if (!payload) return;

    submitLock.current = true;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await api.submitReviewAttempt({
        concept: item.concept,
        exerciseId: exercise.id,
        answer: payload
      });
      setResult(res);
      setFeedbackKey((key) => key + 1);
      if (res.correct) {
        const newCombo = nextCombo(combo, true);
        setCombo(newCombo);
        playFeedback("correct");
        if (showComboBadge(newCombo)) {
          if (comboTimer.current !== null) clearTimeout(comboTimer.current);
          comboTimer.current = setTimeout(() => playFeedback("combo"), 220);
        }
      } else {
        setCombo(0);
        playFeedback("wrong");
      }
    } catch {
      setSubmitError("No se pudo corregir. Revisá la conexión y probá de nuevo.");
    } finally {
      submitLock.current = false;
      setSubmitting(false);
    }
  }, [item, exercise, answer, combo]);

  const next = () => {
    playFeedback("tap");
    if (index + 1 < items.length) {
      const nextItem = items[index + 1];
      if (nextItem) setAnswer(initialAnswerFor(nextItem.exercise));
      setResult(null);
      setSubmitError(null);
      setIndex((i) => i + 1);
    } else {
      setDone(true);
    }
  };

  if (loading) {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield />
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (items.length === 0 || done || !item || !exercise) {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield />
        <AnimatedCard style={styles.emptyCard}>
          <RobotMascot mood={moodForSituation("reviewEmpty")} size={72} />
          <MascotLine style={styles.emptyLine}>{emptyMascotLine}</MascotLine>
          <Text style={styles.resultTitle}>Nada para repasar ahora</Text>
          <Text style={styles.resultText}>
            Los conceptos que falles en las lecciones aparecen acá para repasarlos.
          </Text>
        </AnimatedCard>
      </View>
    );
  }

  const complete = isAnswerComplete(exercise, answer);
  const progressValue = items.length > 0 ? (index + 1) / items.length : 1;
  const progressPercent = Math.round(progressValue * 100);

  return (
    <View style={styles.root} onTouchStart={markUserGesture}>
      <Starfield />
      <View style={styles.topBar}>
        <View style={styles.topRow}>
          <Text style={styles.progressText} numberOfLines={1}>
            Repaso {index + 1} de {items.length}
          </Text>
          <SoundControls />
        </View>
        <ProgressBar
          value={progressValue}
          accessibilityLabel="Progreso del repaso"
          accessibilityValue={{
            min: 0,
            max: 100,
            now: progressPercent,
            text: `Repaso ${index + 1} de ${items.length}`
          }}
        />
      </View>
      <WritingScroll signs={signsFor(exercise)} contentContainerStyle={styles.content}>
        <Text style={styles.concept}>Concepto: {item.concept}</Text>
        <Text style={styles.prompt}>{exercise.prompt}</Text>
        <ExerciseBody
          exercise={exercise}
          answer={answer}
          onChange={setAnswer}
          disabled={result !== null || submitting}
          failure={result?.failure}
          canRun
        />

        {result === null ? (
          <View>
            {submitError ? <Text style={styles.errorText}>{submitError}</Text> : null}
            <Pressable3D
              label={submitting ? "Corrigiendo…" : submitError ? "Reintentar" : "Responder"}
              onPress={() => void submit()}
              disabled={!complete || submitting}
              accessibilityState={{ disabled: !complete || submitting }}
            />
            {!complete ? (
              <Text style={styles.hint}>
                {exercise.kind === "fill_blank"
                  ? "Elegí una opción para cada espacio antes de responder."
                  : exercise.kind === "write_code"
                    ? programHint(answer)
                    : "Elegí una respuesta para responder."}
              </Text>
            ) : null}
          </View>
        ) : (
          <FeedbackPanel
            correct={result.correct}
            combo={combo}
            triggerKey={feedbackKey}
            onNext={next}
            nextLabel={index + 1 < items.length ? "Siguiente" : "Terminar"}
            correctTitle="¡Bien!"
            wrongTitle="Lo repasamos de nuevo"
          >
            <ProgramFeedback grade={result} />
          </FeedbackPanel>
        )}
      </WritingScroll>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: {
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xxl
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: "center"
  },
  topBar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: colors.bgGlow,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.sm
  },
  progressText: {
    ...typography.caption,
    color: colors.textMuted,
    flex: 1
  },
  content: { padding: spacing.lg, paddingBottom: screenBottom },
  concept: {
    ...typography.label,
    color: colors.primaryBright,
    marginBottom: spacing.sm
  },
  prompt: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: spacing.lg
  },
  errorText: {
    ...typography.caption,
    color: colors.warning,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.warning,
    padding: spacing.md,
    marginBottom: spacing.sm
  },
  hint: {
    ...typography.caption,
    color: colors.textDim,
    marginTop: spacing.sm,
    textAlign: "center"
  },
  resultTitle: {
    ...typography.title,
    color: colors.text,
    marginTop: spacing.sm,
    textAlign: "center"
  },
  emptyLine: {
    textAlign: "center",
    marginTop: spacing.sm
  },
  resultText: {
    ...typography.body,
    color: colors.textMuted,
    marginVertical: spacing.md,
    textAlign: "center"
  },
  bigEmoji: { fontSize: 52 }
});
