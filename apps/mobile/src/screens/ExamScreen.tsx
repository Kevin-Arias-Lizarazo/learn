import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  BackHandler,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type {
  ClientExercise,
  ExamCoveredTopic,
  ExamQuestion,
  ExamResult,
  ExamScope,
  ExamStateResponse,
  ExamStatus,
  PathResponse,
  StageProgress
} from "@learn/shared";
import { api, ApiError } from "../api";
import type { RootStackParamList } from "../../App";
import { markUserGesture, playFeedback, playSfx } from "../audio/service";
import { ExamIntro } from "../components/exam/ExamIntro";
import { ExamReaction } from "../components/exam/ExamReaction";
import { ExamResultView } from "../components/exam/ExamResultView";
import { LeaveExamDialog } from "../components/exam/LeaveExamDialog";
import { ExerciseBody } from "../components/exercises/ExerciseBody";
import { Pressable3D, ProgressBar, Starfield } from "../components/kit";
import { WritingScroll } from "../components/WritingScroll";
import { isAnswerComplete, initialAnswerFor, prepareAttemptPayload, programHint } from "../logic/completeness";
import { signsFor } from "../logic/codeEditor";
import {
  ACTIVE_EXAM_KEY,
  afterAnswerPhase,
  examActionLabel,
  examAttemptRangeTitle,
  examOpenAttemptNotice,
  examPlanFor,
  examQuestionLabel,
  examRangeTitle,
  examRulesText,
  mistakeCounterText,
  mistakeTone,
  mistakeWarning,
  openExamKey,
  openedTopicAfterCovered,
  sectionExamTitle,
  serializeActiveExam,
  sectionsUnlockedByPassing,
  throughTopicFromAttempt
} from "../logic/exam";
import type { Answer } from "../logic/types";
import { colors, radii, screenBottom, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Exam">;
type Phase = "loading" | "intro" | "question" | "result" | "error";

interface ExamSession {
  examId: string;
  stageId: string;
  status: ExamStatus;
  answered: number;
  total: number;
  mistakes: number;
  maxMistakes: number;
  scope?: ExamScope;
  coveredTopics?: ExamCoveredTopic[];
}

interface ReactionState {
  correct: boolean;
  status: ExamStatus;
  answered: number;
  total: number;
  mistakes: number;
  maxMistakes: number;
  nextQuestion: ExamQuestion | null;
}

const TOP_PADDING =
  Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + spacing.sm : spacing.lg;

function examLoadErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 403) return "Esta sección todavía no está desbloqueada.";
    if (error.status === 404) return "No se encontró el tema del examen.";
    if (error.status === 409) {
      return error.message === "topics already complete"
        ? "Todo hasta ese tema ya está completo."
        : "Esta sección ya está completada.";
    }
    return `Error de API (${error.status})`;
  }
  return "No se pudo conectar con la API. Revisá la conexión y volvé a intentar.";
}

function isOpenAttemptPayload(value: unknown): value is ExamStateResponse {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.examId === "string" &&
    typeof record.stageId === "string" &&
    record.status === "open" &&
    typeof record.total === "number"
  );
}

export default function ExamScreen({ route, navigation }: Props) {
  const { stageId, throughTopicId } = route.params;
  const resume = route.params.resume === true;
  const resumeExamId = route.params.examId;

  const [path, setPath] = useState<PathResponse | null>(null);
  const [stage, setStage] = useState<StageProgress | null>(null);
  const [phase, setPhase] = useState<Phase>("loading");
  const [bootError, setBootError] = useState<string | null>(null);
  const [bootKey, setBootKey] = useState(0);

  const [session, setSession] = useState<ExamSession | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<ExamQuestion | null>(null);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [reaction, setReaction] = useState<ReactionState | null>(null);
  const [feedbackKey, setFeedbackKey] = useState(0);
  const [answerLocked, setAnswerLocked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [result, setResult] = useState<ExamResult | null>(null);
  const [resultStageTitle, setResultStageTitle] = useState("");
  const [resultRangeTitle, setResultRangeTitle] = useState("");
  const [openedTopic, setOpenedTopic] = useState<{ topicId: string; title: string } | null>(
    null
  );
  const [unlockedTitles, setUnlockedTitles] = useState<string[]>([]);
  const [retrying, setRetrying] = useState(false);
  const [resultError, setResultError] = useState<string | null>(null);

  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const [openAttempt, setOpenAttempt] = useState<ExamStateResponse | null>(null);
  const [rangeThroughTopicId, setRangeThroughTopicId] = useState<string | null>(
    throughTopicId ?? null
  );
  const [leaveDialog, setLeaveDialog] = useState(false);

  const aliveRef = useRef(true);
  const submitLock = useRef(false);
  const startLock = useRef(false);
  const leavingRef = useRef(false);

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);

  const rememberActiveExam = useCallback((examId: string, stageForExam: string) => {
    AsyncStorage.setItem(
      ACTIVE_EXAM_KEY,
      serializeActiveExam({ examId, stageId: stageForExam })
    ).catch(() => {
      // Best-effort persistence.
    });
    AsyncStorage.setItem(openExamKey(stageForExam), examId).catch(() => {
      // Best-effort persistence.
    });
  }, []);

  const clearActiveExam = useCallback(() => {
    AsyncStorage.removeItem(ACTIVE_EXAM_KEY).catch(() => {
      // Best-effort persistence.
    });
  }, []);

  const clearOpenExam = useCallback((stageForExam: string) => {
    AsyncStorage.removeItem(openExamKey(stageForExam)).catch(() => {
      // Best-effort persistence.
    });
  }, []);

  const applyResult = useCallback(
    (examResult: ExamResult, stageForResult: string, stages: readonly StageProgress[]) => {
      const found = stages.find((item) => item.stageId === stageForResult);
      const partial = examResult.scope === "topics";
      const coveredIds =
        examResult.coveredTopics?.map((topic) => topic.topicId) ??
        (partial ? examResult.topics.map((topic) => topic.topicId) : []);
      const sectionCompleteAfterPass =
        !partial ||
        (found !== undefined &&
          found.topics.every(
            (topic) => topic.completed || coveredIds.includes(topic.topicId)
          ));
      setResult(examResult);
      setResultStageTitle(found?.title ?? stageForResult);
      setResultRangeTitle(
        partial && examResult.coveredTopics && examResult.coveredTopics.length > 0
          ? examRangeTitle(examResult.coveredTopics.map((topic) => topic.title))
          : found
            ? sectionExamTitle(found.title)
            : "Examen"
      );
      setOpenedTopic(
        examResult.passed && partial && found
          ? openedTopicAfterCovered(found, coveredIds)
          : null
      );
      setUnlockedTitles(
        examResult.passed && sectionCompleteAfterPass
          ? sectionsUnlockedByPassing(stages, stageForResult)
          : []
      );
      setRangeThroughTopicId(throughTopicFromAttempt(examResult));
      setOpenAttempt(null);
      setResultError(null);
      setReaction(null);
      setLeaveDialog(false);
      setSubmitError(null);
      setAnswerLocked(false);
      setPhase("result");
      clearActiveExam();
      clearOpenExam(stageForResult);
      if (examResult.passed) playSfx("unlock");
    },
    [clearActiveExam, clearOpenExam]
  );

  const enterQuestion = useCallback(
    (response: {
      examId: string;
      stageId: string;
      status: ExamStatus;
      answered: number;
      total: number;
      mistakes: number;
      maxMistakes: number;
      question: ExamQuestion | null;
      scope?: ExamScope;
      coveredTopics?: ExamCoveredTopic[];
    }) => {
      if (response.status !== "open" || !response.question) {
        return false;
      }
      const question = response.question;
      setSession({
        examId: response.examId,
        stageId: response.stageId,
        status: response.status,
        answered: response.answered,
        total: response.total,
        mistakes: response.mistakes,
        maxMistakes: response.maxMistakes,
        scope: response.scope,
        coveredTopics: response.coveredTopics
      });
      setRangeThroughTopicId(throughTopicFromAttempt(response));
      setOpenAttempt(null);
      setCurrentQuestion(question);
      setAnswer(initialAnswerFor(question as unknown as ClientExercise));
      setReaction(null);
      setResult(null);
      setSubmitError(null);
      setAnswerLocked(false);
      setLeaveDialog(false);
      setPhase("question");
      rememberActiveExam(response.examId, response.stageId);
      return true;
    },
    [rememberActiveExam]
  );

  useEffect(() => {
    let cancelled = false;
    setPhase("loading");
    setBootError(null);
    (async () => {
      try {
        const data = await api.getPath();
        if (cancelled) return;
        setPath(data);
        const found = data.stages.find((item) => item.stageId === stageId) ?? null;
        if (!found) {
          setBootError("No se encontró la sección.");
          setPhase("error");
          return;
        }
        setStage(found);
        setResultStageTitle(found.title);

        if (resumeExamId) {
          try {
            const state = await api.getExam(resumeExamId);
            if (cancelled) return;
            if (state.status === "open" && state.question) {
              enterQuestion(state);
              return;
            }
            if (state.status !== "open" && state.result) {
              applyResult(state.result, state.stageId, data.stages);
              return;
            }
          } catch {
            // Fall through to start/resume by stage below.
          }
        }

        // Resuming never starts a new exam: ask only when the server says one is
        // open. Otherwise the stored id is stale and the learner sees the intro.
        if (resume && !found.exam.openAttempt) {
          clearActiveExam();
          clearOpenExam(stageId);
        }

        if (resume && found.exam.openAttempt) {
          try {
            const resumed = await api.startExam(stageId, throughTopicId);
            if (cancelled) return;
            if (resumed.status === "open" && resumed.question) {
              enterQuestion(resumed);
              return;
            }
            setBootError("No se pudo retomar el examen.");
            setPhase("error");
          } catch (error) {
            if (cancelled) return;
            if (
              error instanceof ApiError &&
              error.status === 409 &&
              isOpenAttemptPayload(error.data) &&
              error.data.question
            ) {
              // The open attempt covers another range: that is the one to resume.
              enterQuestion(error.data);
              return;
            }
            setBootError(examLoadErrorMessage(error));
            setPhase("error");
          }
          return;
        }

        // Remember which attempt is open to name it before starting another.
        let openState: ExamStateResponse | null = null;
        try {
          const storedId = await AsyncStorage.getItem(openExamKey(stageId));
          if (storedId) {
            try {
              const state = await api.getExam(storedId);
              if (state.status === "open") openState = state;
              else await AsyncStorage.removeItem(openExamKey(stageId));
            } catch {
              // Stored attempt no longer available; ignore.
            }
          }
        } catch {
          // Best-effort lookup; starting still reports conflicts from the API.
        }
        if (cancelled) return;
        setOpenAttempt(openState);
        setPhase("intro");
      } catch (error) {
        if (cancelled) return;
        setBootError(examLoadErrorMessage(error));
        setPhase("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [
    stageId,
    throughTopicId,
    resume,
    resumeExamId,
    bootKey,
    enterQuestion,
    applyResult,
    clearActiveExam,
    clearOpenExam
  ]);

  const startFromIntro = useCallback(async () => {
    if (startLock.current) return;
    startLock.current = true;
    setStarting(true);
    setStartError(null);
    try {
      if (openAttempt && openAttempt.status === "open" && openAttempt.question) {
        if (aliveRef.current) enterQuestion(openAttempt);
        return;
      }
      const res = await api.startExam(stageId, throughTopicId);
      if (!aliveRef.current) return;
      if (!enterQuestion(res)) {
        setStartError("No se pudo iniciar el examen. Probá de nuevo.");
      }
    } catch (error) {
      if (!aliveRef.current) return;
      if (error instanceof ApiError && error.status === 409 && isOpenAttemptPayload(error.data)) {
        // Never discard the open attempt silently: name it and offer to continue it.
        setOpenAttempt(error.data);
      } else {
        setStartError(examLoadErrorMessage(error));
      }
    } finally {
      startLock.current = false;
      if (aliveRef.current) setStarting(false);
    }
  }, [stageId, throughTopicId, openAttempt, enterQuestion]);

  const resyncExam = useCallback(
    async (activeSession: ExamSession) => {
      try {
        const state = await api.getExam(activeSession.examId);
        if (!aliveRef.current) return;
        if (state.status === "open" && state.question) {
          setSession({
            examId: state.examId,
            stageId: state.stageId,
            status: state.status,
            answered: state.answered,
            total: state.total,
            mistakes: state.mistakes,
            maxMistakes: state.maxMistakes,
            scope: state.scope,
            coveredTopics: state.coveredTopics
          });
          setRangeThroughTopicId(throughTopicFromAttempt(state));
          setCurrentQuestion(state.question);
          setAnswer(initialAnswerFor(state.question as unknown as ClientExercise));
          setReaction(null);
          setAnswerLocked(false);
          setSubmitError(null);
        } else if (state.result) {
          applyResult(state.result, state.stageId, path?.stages ?? []);
        } else {
          setSubmitError("No se pudo consultar el estado del examen. Probá de nuevo.");
        }
      } catch {
        if (aliveRef.current) {
          setSubmitError(
            "No se pudo consultar el estado del examen. Revisá la conexión y reintentá."
          );
        }
      }
    },
    [path, applyResult]
  );

  const submitAnswer = useCallback(async () => {
    if (!session || !currentQuestion || submitLock.current) return;
    const payload = prepareAttemptPayload(
      currentQuestion as unknown as ClientExercise,
      answer
    );
    if (!payload) return;

    submitLock.current = true;
    setAnswerLocked(true);
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await api.submitExamAnswer(session.examId, currentQuestion.id, payload);
      if (!aliveRef.current) return;
      playFeedback(res.correct ? "correct" : "wrong");
      setSession({
        ...session,
        status: res.status,
        answered: res.answered,
        total: res.total,
        mistakes: res.mistakes,
        maxMistakes: res.maxMistakes
      });

      if (afterAnswerPhase(res.status) === "result") {
        if (res.result) {
          applyResult(res.result, session.stageId, path?.stages ?? []);
        } else {
          const state = await api.getExam(session.examId);
          if (!aliveRef.current) return;
          if (state.result) {
            applyResult(state.result, session.stageId, path?.stages ?? []);
          } else {
            setSubmitError("No se pudo obtener el resultado del examen.");
          }
        }
      } else {
        setReaction({
          correct: res.correct,
          status: res.status,
          answered: res.answered,
          total: res.total,
          mistakes: res.mistakes,
          maxMistakes: res.maxMistakes,
          nextQuestion: res.question
        });
        setFeedbackKey((key) => key + 1);
      }
    } catch (error) {
      if (!aliveRef.current) return;
      if (error instanceof ApiError && error.status === 409) {
        await resyncExam(session);
      } else {
        setSubmitError(
          "No se pudo enviar la respuesta. Revisá la conexión y reintentá: tu respuesta queda elegida."
        );
      }
    } finally {
      submitLock.current = false;
      if (aliveRef.current) setSubmitting(false);
    }
  }, [session, currentQuestion, answer, path, applyResult, resyncExam]);

  const goNextQuestion = useCallback(() => {
    if (!reaction) return;
    if (!reaction.nextQuestion) {
      if (session) void resyncExam(session);
      return;
    }
    const next = reaction.nextQuestion;
    setCurrentQuestion(next);
    setAnswer(initialAnswerFor(next as unknown as ClientExercise));
    setReaction(null);
    setFeedbackKey(0);
    setSubmitError(null);
    setAnswerLocked(false);
  }, [reaction, session, resyncExam]);

  const retryExam = useCallback(async () => {
    if (startLock.current) return;
    startLock.current = true;
    setRetrying(true);
    setResultError(null);
    try {
      const res = await api.startExam(stageId, rangeThroughTopicId ?? undefined);
      if (!aliveRef.current) return;
      if (!enterQuestion(res)) {
        setResultError("No se pudo iniciar otro intento. Probá de nuevo.");
      }
    } catch (error) {
      if (aliveRef.current) setResultError(examLoadErrorMessage(error));
    } finally {
      startLock.current = false;
      if (aliveRef.current) setRetrying(false);
    }
  }, [stageId, rangeThroughTopicId, enterQuestion]);

  // No back inside the exam: leaving asks first and keeps the attempt open.
  useEffect(() => {
    if (phase !== "question") return;
    const backSub = Platform.OS === "web" ? null : BackHandler.addEventListener("hardwareBackPress", () => {
      setLeaveDialog((open) => !open);
      return true;
    });
    const unsub = navigation.addListener("beforeRemove", (event) => {
      if (leavingRef.current) return;
      event.preventDefault();
      setLeaveDialog(true);
    });
    let onPop: (() => void) | null = null;
    if (Platform.OS === "web" && typeof window !== "undefined") {
      onPop = () => {
        if (!leavingRef.current) setLeaveDialog(true);
      };
      window.addEventListener("popstate", onPop);
    }
    return () => {
      backSub?.remove();
      unsub();
      if (onPop) window.removeEventListener("popstate", onPop);
    };
  }, [phase, navigation]);

  const goToPath = useCallback(
    (params: NonNullable<RootStackParamList["Path"]>) => {
      const state = navigation.getState();
      const hasPath = state.routes.some((route) => route.name === "Path");
      if (hasPath) navigation.navigate("Path", params);
      else navigation.replace("Path", params);
    },
    [navigation]
  );

  const confirmLeave = () => {
    leavingRef.current = true;
    clearActiveExam();
    setLeaveDialog(false);
    goToPath({ stageId });
  };

  const goToSection = () => {
    goToPath({ stageId });
  };

  const practiceTopic = (topicId: string) => {
    goToPath({ stageId, focusTopicId: topicId });
  };

  if (phase === "loading") {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield drift />
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (phase === "error" || !stage) {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield drift />
        <Text style={styles.errorText}>{bootError ?? "No se pudo cargar el examen."}</Text>
        <Pressable3D
          label="Reintentar"
          onPress={() => setBootKey((key) => key + 1)}
          style={styles.errorButton}
        />
        <Pressable3D
          label="Volver a la sección"
          variant="ghost"
          onPress={goToSection}
        />
      </View>
    );
  }

  if (phase === "intro") {
    const requestedPlan = examPlanFor(stage, throughTopicId) ?? examPlanFor(stage);
    const plan = openAttempt
      ? {
          title: examAttemptRangeTitle(openAttempt, stage.title),
          scope: (openAttempt.scope ?? "section") as ExamScope,
          coveredTopicTitles:
            openAttempt.coveredTopics && openAttempt.coveredTopics.length > 0
              ? openAttempt.coveredTopics.map((topic) => topic.title)
              : stage.topics.map((topic) => topic.title),
          questionCount: openAttempt.total,
          maxMistakes: openAttempt.maxMistakes
        }
      : requestedPlan!;
    const rules = examRulesText({
      questionCount: plan.questionCount,
      maxMistakes: plan.maxMistakes
    });
    return (
      <View style={styles.root} onTouchStart={markUserGesture}>
        <Starfield drift />
        <ScrollView contentContainerStyle={styles.introScroll}>
          <ExamIntro
            rangeTitle={plan.title}
            scope={plan.scope}
            coveredTopics={plan.coveredTopicTitles}
            rules={rules}
            actionLabel={examActionLabel(Boolean(openAttempt) || stage.exam.openAttempt)}
            onStart={() => void startFromIntro()}
            onBack={goToSection}
            starting={starting}
            error={startError}
            openAttemptNotice={
              openAttempt ? examOpenAttemptNotice(openAttempt, stage.title) : null
            }
          />
        </ScrollView>
      </View>
    );
  }

  if (phase === "result" && result) {
    return (
      <View style={styles.root} onTouchStart={markUserGesture}>
        <Starfield drift />
        <ScrollView contentContainerStyle={styles.introScroll}>
          <ExamResultView
            result={result}
            stageTitle={resultStageTitle || stage.title}
            rangeTitle={
              resultRangeTitle || examAttemptRangeTitle(result, stage.title)
            }
            unlockedTitles={unlockedTitles}
            openedTopic={openedTopic}
            onGoTopic={(topicId) => goToPath({ stageId, focusTopicId: topicId })}
            onPractice={practiceTopic}
            onRetry={() => void retryExam()}
            onBack={goToSection}
            retrying={retrying}
            error={resultError}
          />
        </ScrollView>
      </View>
    );
  }

  if (!session || !currentQuestion) {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield drift />
        <Text style={styles.errorText}>No se pudo cargar la pregunta del examen.</Text>
        <Pressable3D label="Volver a la sección" onPress={goToSection} />
      </View>
    );
  }

  const exercise = currentQuestion as unknown as ClientExercise;
  const complete = isAnswerComplete(exercise, answer);
  const mistakeInput = {
    mistakes: session.mistakes,
    maxMistakes: session.maxMistakes
  };
  const warning = mistakeWarning(mistakeInput);
  const tone = mistakeTone(mistakeInput);
  const questionLabel = examQuestionLabel({
    answered: session.answered,
    total: session.total,
    showingReaction: reaction !== null
  });
  const counterLabel = mistakeCounterText(mistakeInput);
  const progressValue = session.total > 0 ? session.answered / session.total : 0;
  const progressPercent = Math.round(progressValue * 100);

  return (
    <View style={styles.root} onTouchStart={markUserGesture}>
      <Starfield />
      <View style={styles.topBar}>
        <View style={styles.topRow}>
          <Text style={styles.sectionName} numberOfLines={1}>
            {examAttemptRangeTitle(session, stage.title)}
          </Text>
          <Pressable
            onPress={() => setLeaveDialog(true)}
            focusable
            accessibilityRole="button"
            accessibilityLabel="Salir del examen"
            hitSlop={8}
            style={styles.leaveButton}
          >
            <Text style={styles.leaveText}>Salir</Text>
          </Pressable>
        </View>
        <View style={styles.countersRow}>
          <Text style={styles.counter}>{questionLabel}</Text>
          <Text
            style={[
              styles.counter,
              tone === "near" && styles.counterNear,
              tone === "critical" && styles.counterCritical
            ]}
          >
            {counterLabel}
          </Text>
        </View>
        <ProgressBar
          value={progressValue}
          height={8}
          accessibilityLabel="Progreso del examen"
          accessibilityValue={{
            min: 0,
            max: 100,
            now: progressPercent,
            text: `${questionLabel} · ${counterLabel}`
          }}
        />
        {warning ? (
          <Text
            style={[
              styles.warning,
              tone === "critical" ? styles.warningCritical : styles.warningNear
            ]}
            accessibilityLiveRegion="polite"
          >
            {warning}
          </Text>
        ) : null}
      </View>

      <WritingScroll signs={signsFor(currentQuestion)} contentContainerStyle={styles.content}>
        <Text style={styles.prompt}>{currentQuestion.prompt}</Text>
        <ExerciseBody
          exercise={currentQuestion}
          answer={answer}
          onChange={setAnswer}
          disabled={answerLocked || submitting || reaction !== null}
        />

        {reaction ? (
          <ExamReaction
            correct={reaction.correct}
            mistakes={reaction.mistakes}
            maxMistakes={reaction.maxMistakes}
            triggerKey={feedbackKey}
            onNext={goNextQuestion}
          />
        ) : (
          <View>
            {submitError ? (
              <Text style={styles.errorBox} accessibilityLiveRegion="polite">
                {submitError}
              </Text>
            ) : null}
            <Pressable3D
              label={submitting ? "Enviando…" : submitError ? "Reintentar" : "Responder"}
              size="lg"
              onPress={() => void submitAnswer()}
              disabled={!complete || submitting}
              accessibilityState={{ disabled: !complete || submitting }}
            />
            {!complete ? (
              <Text style={styles.hint}>
                {currentQuestion.kind === "fill_blank"
                  ? "Elegí una opción para cada espacio antes de responder."
                  : currentQuestion.kind === "predict_output"
                    ? "Escribí una salida para responder."
                    : currentQuestion.kind === "order_steps"
                      ? "Ordená los pasos y respondé."
                      : currentQuestion.kind === "write_code"
                        ? programHint(answer)
                        : "Elegí una respuesta para responder."}
              </Text>
            ) : null}
          </View>
        )}
      </WritingScroll>

      <LeaveExamDialog
        visible={leaveDialog}
        onStay={() => setLeaveDialog(false)}
        onLeave={confirmLeave}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: {
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xxl,
    gap: spacing.lg
  },
  errorText: {
    ...typography.body,
    color: colors.danger,
    textAlign: "center"
  },
  errorButton: { alignSelf: "stretch", maxWidth: 420, width: "100%" },
  introScroll: { flexGrow: 1, justifyContent: "center" },
  topBar: {
    paddingHorizontal: spacing.lg,
    paddingTop: TOP_PADDING,
    paddingBottom: spacing.md,
    backgroundColor: colors.bgGlow,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft,
    gap: spacing.sm
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md
  },
  sectionName: {
    ...typography.bodyStrong,
    color: colors.textSoft,
    flex: 1
  },
  leaveButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 36,
    justifyContent: "center"
  },
  leaveText: {
    ...typography.caption,
    color: colors.textSoft
  },
  countersRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    flexWrap: "wrap"
  },
  counter: {
    ...typography.bodyStrong,
    color: colors.text
  },
  counterNear: { color: colors.warning },
  counterCritical: { color: colors.danger },
  warning: {
    ...typography.caption,
    marginTop: spacing.xs
  },
  warningNear: { color: colors.warning },
  warningCritical: { color: colors.danger },
  content: {
    padding: spacing.lg,
    paddingBottom: screenBottom,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center"
  },
  prompt: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: spacing.lg
  },
  errorBox: {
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
  }
});
