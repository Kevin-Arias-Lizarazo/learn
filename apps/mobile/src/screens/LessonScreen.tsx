import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type {
  AttemptResponse,
  CompleteLessonResponse,
  LessonResponse,
  PathResponse
} from "@learn/shared";
import { api, ApiError } from "../api";
import type { RootStackParamList } from "../../App";
import { markUserGesture, useLessonAudio } from "../audio/service";
import { ExercisePhase } from "../components/ExercisePhase";
import { LessonComplete } from "../components/LessonComplete";
import { PhaseTransition } from "../components/PhaseTransition";
import {
  Pressable3D,
  ProgressBar,
  RewardFlight,
  SoundControls,
  Starfield,
  type FlightPoint,
  type FlightRequest
} from "../components/kit";
import { TheoryPhase } from "../components/TheoryPhase";
import { playFeedback } from "../feedback";
import { isAnswerComplete, initialAnswerFor, prepareAttemptPayload } from "../logic/completeness";
import { nextCombo, showComboBadge } from "../logic/combo";
import { lessonProgress } from "../logic/progress";
import { sectionsUnlockedByPassing } from "../logic/exam";
import { locateLesson, type LessonLocation } from "../logic/section";
import type { Answer } from "../logic/types";
import { colors, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Lesson">;
type Phase = "theory" | "exercise" | "done";

interface CompletionContext {
  streakDays?: number;
  topicCompleted: boolean;
  sectionCompleted: boolean;
  unlockedTitle: string | null;
}

function findProgress(pathData: PathResponse | null, lessonId: string) {
  if (!pathData) return null;
  for (const stage of pathData.stages) {
    for (const topic of stage.topics) {
      const lesson = topic.lessons.find((item) => item.lessonId === lessonId);
      if (lesson) return { stage, topic, lesson };
    }
  }
  return null;
}

function completionContextFromPath(
  pathData: PathResponse,
  previousPath: PathResponse | null,
  lessonId: string,
  unlockedLessonId: string | null
): CompletionContext {
  const current = locateLesson(pathData, lessonId);
  const found = findProgress(pathData, lessonId);
  const before = findProgress(previousPath, lessonId);
  const stage = found?.stage ?? null;
  const topic = found?.topic ?? null;
  const sectionDoneNow = Boolean(
    stage && stage.totalLessons > 0 && stage.completedLessons >= stage.totalLessons
  );
  const sectionDoneBefore = Boolean(
    before &&
      before.stage.totalLessons > 0 &&
      before.stage.completedLessons >= before.stage.totalLessons
  );
  const topicDoneNow = topic?.completed ?? false;
  const sectionCompleted = sectionDoneNow && !sectionDoneBefore;
  const topicCompleted = topicDoneNow && !(before?.topic.completed ?? false);
  let unlockedTitle: string | null = null;

  if (sectionCompleted && current && stage) {
    const unlockedSections = sectionsUnlockedByPassing(pathData.stages, current.stageId);
    if (unlockedSections.length > 0) {
      unlockedTitle = `Se desbloqueó la sección «${unlockedSections.join(" y ")}»`;
    } else {
      unlockedTitle = `Se completó la sección «${stage.title}»`;
    }
  } else if (topicCompleted && topic) {
    unlockedTitle = `Se completó el tema «${topic.title}»`;
  } else if (unlockedLessonId) {
    const next = locateLesson(pathData, unlockedLessonId);
    if (next) {
      const nextStage = pathData.stages.find((item) => item.stageId === next.stageId);
      const nextTopic = nextStage?.topics.find((item) => item.topicId === next.topicId);
      const firstInTopic = nextTopic?.lessons[0]?.lessonId === unlockedLessonId;
      const nextWasUnlocked = findProgress(previousPath, unlockedLessonId)?.lesson.unlocked;
      const verb = nextWasUnlocked ? "Siguiente fase" : "Se desbloqueó";
      if (nextTopic && firstInTopic && next.topicId !== current?.topicId) {
        unlockedTitle = nextWasUnlocked
          ? `Siguiente tema: «${nextTopic.title}»`
          : `Se desbloqueó el tema «${nextTopic.title}»`;
      } else {
        unlockedTitle = `${verb === "Se desbloqueó" ? "Se desbloqueó la fase" : "Siguiente fase"} «${next.lessonTitle}»`;
      }
    } else {
      unlockedTitle = "Se desbloqueó la siguiente fase";
    }
  }

  return {
    streakDays: pathData.streakDays,
    topicCompleted,
    sectionCompleted,
    unlockedTitle
  };
}

export default function LessonScreen({ route, navigation }: Props) {
  const { lessonId } = route.params;
  const reduced = useReducedMotion();
  const [lesson, setLesson] = useState<LessonResponse | null>(null);
  const [location, setLocation] = useState<LessonLocation | null>(null);
  const [phase, setPhase] = useState<Phase>("theory");
  const [cardIndex, setCardIndex] = useState(0);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [result, setResult] = useState<AttemptResponse | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [feedbackKey, setFeedbackKey] = useState(0);
  const [finished, setFinished] = useState<CompleteLessonResponse | null>(null);
  const [completionContext, setCompletionContext] = useState<CompletionContext | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [completing, setCompleting] = useState(false);
  const [completeError, setCompleteError] = useState<string | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const [landKey, setLandKey] = useState(0);
  const [flight, setFlight] = useState<FlightRequest | null>(null);
  const [origin, setOrigin] = useState<FlightPoint>({ x: 0, y: 0 });
  const [progressAnchor, setProgressAnchor] = useState<FlightPoint | null>(null);

  const submitLock = useRef(false);
  const completeLock = useRef(false);
  const advanceLock = useRef(false);
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const rootRef = useRef<React.ComponentRef<typeof View>>(null);
  const progressWrapRef = useRef<React.ComponentRef<typeof View>>(null);
  const flightKeyRef = useRef(0);
  const initialPathRef = useRef<PathResponse | null>(null);
  const comboTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Ambient soundscape follows the loaded lesson; stops on unmount/leave.
  useLessonAudio(lesson?.soundscape ?? null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(null);
    (async () => {
      try {
        const [data, pathData] = await Promise.all([
          api.getLesson(lessonId),
          api.getPath().catch(() => null)
        ]);
        if (cancelled) return;
        setLesson(data);
        initialPathRef.current = pathData;
        setLocation(pathData ? locateLesson(pathData, lessonId) : null);
        setPhase("theory");
        setCardIndex(0);
        setIndex(0);
        setAnswer(null);
        setResult(null);
        setCorrectCount(0);
        setCombo(0);
        setFinished(null);
        setCompletionContext(null);
        setTransitioning(false);
        setFlight(null);
      } catch (e) {
        if (!cancelled) {
          setLoadError(
            e instanceof ApiError && e.status === 403
              ? "Esta fase está bloqueada. Completá la fase anterior para desbloquearla."
              : "No se pudo cargar la lección. Revisá la conexión y volvé a intentar."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [lessonId]);

  useEffect(() => {
    advanceLock.current = false;
  }, [index, phase]);

  useEffect(() => {
    return () => {
      if (comboTimer.current !== null) clearTimeout(comboTimer.current);
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [phase, cardIndex, index]);

  const measureRoot = useCallback(() => {
    const node = rootRef.current;
    if (!node || typeof node.measureInWindow !== "function") return;
    node.measureInWindow((x, y) => {
      setOrigin((prev) => (prev.x === x && prev.y === y ? prev : { x, y }));
    });
  }, []);

  const measureProgress = useCallback(() => {
    const node = progressWrapRef.current;
    if (!node || typeof node.measureInWindow !== "function") return;
    node.measureInWindow((x, y, width, height) => {
      const next = { x: x + width / 2, y: y + Math.max(height / 2, 6) };
      setProgressAnchor((prev) =>
        prev && prev.x === next.x && prev.y === next.y ? prev : next
      );
    });
  }, []);

  const exercise = lesson?.exercises[index];
  const isLast = lesson !== null && index === lesson.exercises.length - 1;

  const beginPractice = useCallback(() => {
    if (!lesson) return;
    const first = lesson.exercises[0];
    if (!first) return;
    setTransitioning(false);
    setPhase("exercise");
    setIndex(0);
    setAnswer(initialAnswerFor(first));
    setResult(null);
    setSubmitError(null);
    setCompleteError(null);
  }, [lesson]);

  const startPractice = useCallback(() => {
    if (!lesson) return;
    const first = lesson.exercises[0];
    if (!first) return;
    // ~1.5s section transition, skippable by tapping (PhaseTransition).
    setTransitioning(true);
  }, [lesson]);

  const handleXPFly = useCallback(
    (amount: number, from: FlightPoint) => {
      if (reduced || !progressAnchor) {
        setLandKey((key) => key + 1);
        return;
      }
      flightKeyRef.current += 1;
      setFlight({ key: flightKeyRef.current, amount, from, to: progressAnchor });
    },
    [reduced, progressAnchor]
  );

  const handleFlightLanded = useCallback((_key: number) => {
    setLandKey((key) => key + 1);
  }, []);

  const submit = useCallback(async () => {
    if (!lesson || !exercise || submitLock.current) return;
    const payload = prepareAttemptPayload(exercise, answer);
    if (!payload) return;

    submitLock.current = true;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await api.submitAttempt(lesson.lessonId, exercise.id, payload);
      setResult(res);
      setFeedbackKey((key) => key + 1);
      if (res.correct) {
        setCorrectCount((count) => count + 1);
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
    } catch (e) {
      // Keep the learner's answer intact so they can retry.
      setSubmitError(
        e instanceof ApiError && e.status === 403
          ? "Esta fase está bloqueada. Completá la fase anterior para desbloquearla."
          : "No se pudo corregir. Revisá la conexión y probá de nuevo."
      );
    } finally {
      submitLock.current = false;
      setSubmitting(false);
    }
  }, [lesson, exercise, answer, combo]);

  const next = useCallback(async () => {
    if (!lesson || !exercise) return;
    if (!isLast) {
      if (advanceLock.current) return;
      advanceLock.current = true;
      const nextIndex = index + 1;
      const nextExercise = lesson.exercises[nextIndex];
      if (!nextExercise) {
        advanceLock.current = false;
        return;
      }
      playFeedback("tap");
      setIndex(nextIndex);
      setAnswer(initialAnswerFor(nextExercise));
      setResult(null);
      setSubmitError(null);
      setCompleteError(null);
      return;
    }

    if (completeLock.current) return;
    completeLock.current = true;
    setCompleting(true);
    setCompleteError(null);
    try {
      const [completion, pathData] = await Promise.all([
        api.completeLesson(lesson.lessonId, {
          correctCount,
          totalExercises: lesson.exercises.length
        }),
        api.getPath().catch(() => null)
      ]);
      setFinished(completion);
      setCompletionContext(
        pathData
          ? completionContextFromPath(
              pathData,
              initialPathRef.current,
              lesson.lessonId,
              completion.unlockedLessonId
            )
          : {
              topicCompleted: false,
              sectionCompleted: false,
              unlockedTitle: completion.unlockedLessonId
                ? "Siguiente fase disponible"
                : null
            }
      );
      setPhase("done");
    } catch (e) {
      // Keep result and answer so the retry button resubmits completion.
      setCompleteError(
        e instanceof ApiError && e.status === 403
          ? "Esta fase está bloqueada. Completá la fase anterior para desbloquearla."
          : "No se pudo completar la lección. Revisá la conexión y reintentá."
      );
    } finally {
      completeLock.current = false;
      setCompleting(false);
    }
  }, [lesson, exercise, isLast, index, correctCount]);

  const retryPhase = useCallback(() => {
    if (!lesson) return;
    advanceLock.current = false;
    setPhase("theory");
    setCardIndex(0);
    setIndex(0);
    setAnswer(null);
    setResult(null);
    setCorrectCount(0);
    setCombo(0);
    setFeedbackKey(0);
    setFinished(null);
    setCompletionContext(null);
    setSubmitError(null);
    setCompleteError(null);
    setTransitioning(false);
    setFlight(null);
  }, [lesson]);

  if (loading) {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield />
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (loadError || !lesson) {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield />
        <Text style={styles.errorText}>{loadError ?? "Error desconocido"}</Text>
        <Pressable3D
          label="Volver al camino"
          onPress={() => navigation.goBack()}
          style={styles.errorButton}
        />
      </View>
    );
  }

  const progress = lessonProgress({
    cardCount: lesson.cards?.length ?? 0,
    exerciseCount: lesson.exercises.length,
    phase,
    cardIndex,
    exerciseIndex: index
  });
  const complete = exercise ? isAnswerComplete(exercise, answer) : false;

  return (
    <View
      ref={rootRef}
      onLayout={measureRoot}
      onTouchStart={markUserGesture}
      style={styles.root}
    >
      <Starfield />
      <View style={styles.topBar}>
        {location ? (
          <Text style={styles.locationText} numberOfLines={2}>
            {location.topicTitle} · Fase {location.phaseIndex + 1} de {location.phaseCount}
          </Text>
        ) : null}
        <Text style={styles.lessonTitle} numberOfLines={2}>
          {lesson.title}
        </Text>
        <View style={styles.topRow}>
          <Text style={styles.stepText}>{progress.label}</Text>
          <SoundControls />
        </View>
        <View ref={progressWrapRef} onLayout={measureProgress}>
          <ProgressBar
            value={progress.fraction}
            landKey={landKey}
            accessibilityLabel="Progreso de la lección"
            accessibilityValue={{
              min: 0,
              max: 100,
              now: progress.percent,
              text: progress.label
            }}
            style={styles.progressBar}
          />
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {phase === "theory" ? (
          <TheoryPhase
            lessonTitle={lesson.title}
            summary={lesson.summary}
            cards={lesson.cards}
            cardIndex={cardIndex}
            onCardIndexChange={setCardIndex}
            onStartPractice={startPractice}
          />
        ) : null}

        {phase === "exercise" && exercise ? (
          <ExercisePhase
            exercise={exercise}
            answer={answer}
            onChange={setAnswer}
            complete={complete}
            submitting={submitting}
            submitError={submitError}
            result={result}
            onSubmit={() => void submit()}
            feedbackKey={feedbackKey}
            combo={combo}
            completing={completing}
            completeError={completeError}
            onNext={() => void next()}
            isLast={isLast}
            onXPFly={handleXPFly}
          />
        ) : null}

        {phase === "done" && finished ? (
          <LessonComplete
            result={finished}
            correctCount={correctCount}
            totalExercises={lesson.exercises.length}
            onBack={() => navigation.goBack()}
            onNext={
              finished.unlockedLessonId
                ? () =>
                    navigation.replace("Lesson", {
                      lessonId: finished.unlockedLessonId as string
                    })
                : undefined
            }
            onRetry={retryPhase}
            streakDays={completionContext?.streakDays}
            topicCompleted={completionContext?.topicCompleted}
            sectionCompleted={completionContext?.sectionCompleted}
            unlockedTitle={completionContext?.unlockedTitle}
          />
        ) : null}
      </ScrollView>

      {transitioning ? <PhaseTransition onDone={beginPractice} /> : null}

      <RewardFlight flight={flight} origin={origin} onLanded={handleFlightLanded} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xxl,
    gap: spacing.lg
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
    justifyContent: "space-between",
    gap: spacing.md,
    marginBottom: spacing.sm
  },
  locationText: {
    ...typography.caption,
    color: colors.primaryBright,
    marginBottom: spacing.xxs
  },
  lessonTitle: {
    ...typography.subtitle,
    color: colors.text
  },
  stepText: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xxs
  },
  progressBar: { marginBottom: spacing.xs },
  scroll: { flex: 1 },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl
  },
  errorText: {
    ...typography.body,
    color: colors.danger,
    textAlign: "center"
  },
  errorButton: { alignSelf: "stretch" }
});
