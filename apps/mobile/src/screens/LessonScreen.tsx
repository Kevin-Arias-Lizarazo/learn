import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  TextInput
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AttemptResponse, CompleteLessonResponse, LessonResponse } from "@learn/shared";
import { api } from "../api";
import type { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Lesson">;

type Answer =
  | { kind: "mc"; selectedIndex: number }
  | { kind: "fill_blank"; selectedIndices: number[] }
  | { kind: "order_steps"; steps: string[] }
  | { kind: "predict_output"; output: string };

export default function LessonScreen({ route, navigation }: Props) {
  const { lessonId } = route.params;
  const [lesson, setLesson] = useState<LessonResponse | null>(null);
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [result, setResult] = useState<AttemptResponse | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState<CompleteLessonResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLesson(await api.getLesson(lessonId));
      } catch {
        setError("No se pudo cargar la lección");
      } finally {
        setLoading(false);
      }
    })();
  }, [lessonId]);

  const exercise = lesson?.exercises[index];
  const isLast = lesson !== null && index === lesson.exercises.length - 1;

  const submit = useCallback(async () => {
    if (!lesson || !exercise || !answer) return;
    const res = await api.submitAttempt(lesson.lessonId, exercise.id, answer);
    setResult(res);
    if (res.correct) setCorrectCount((c) => c + 1);
  }, [lesson, exercise, answer]);

  const next = useCallback(async () => {
    setResult(null);
    setAnswer(null);
    if (!lesson) return;
    if (isLast) {
      const completion = await api.completeLesson(lesson.lessonId, {
        correctCount,
        totalExercises: lesson.exercises.length
      });
      setFinished(completion);
    } else {
      setIndex((i) => i + 1);
    }
  }, [lesson, isLast, correctCount]);

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#7c5cff" />
      </View>
    );
  }
  if (error || !lesson) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  // Phase 1: theory. The concept is presented before any question.
  if (!started) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.phaseLabel}>TEORÍA</Text>
        <Text style={styles.lessonTitle}>{lesson.title}</Text>
        <Text style={styles.summary}>{lesson.summary}</Text>
        <Pressable style={styles.primaryButton} onPress={() => setStarted(true)}>
          <Text style={styles.primaryButtonText}>A practicar</Text>
        </Pressable>
      </ScrollView>
    );
  }
  if (finished) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.bigEmoji}>{finished.lessonCompleted ? "🎉" : "💪"}</Text>
        <Text style={styles.resultTitle}>
          {finished.lessonCompleted ? "¡Lección completada!" : "Casi: repasá y volvé a intentar"}
        </Text>
        <Text style={styles.resultText}>
          {correctCount}/{lesson.exercises.length} correctas · +{finished.xpEarned} XP
        </Text>
        {finished.unlockedLessonId && (
          <Text style={styles.unlockedText}>🔓 Nueva lección desbloqueada</Text>
        )}
        <Pressable style={styles.primaryButton} onPress={() => navigation.goBack()}>
          <Text style={styles.primaryButtonText}>Volver al camino</Text>
        </Pressable>
      </View>
    );
  }
  if (!exercise) return null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.progress}>
        Ejercicio {index + 1} de {lesson.exercises.length}
      </Text>
      <Text style={styles.prompt}>{exercise.prompt}</Text>

      {exercise.kind === "mc" && (
        <View style={styles.options}>
          {exercise.options.map((option, i) => {
            const selected = answer !== null && answer.kind === "mc" && answer.selectedIndex === i;
            return (
              <Pressable
                key={i}
                disabled={result !== null}
                onPress={() => setAnswer({ kind: "mc", selectedIndex: i })}
                style={[styles.option, selected && styles.optionSelected]}
              >
                <Text style={styles.optionText}>{option}</Text>
              </Pressable>
            );
          })}
        </View>
      )}

      {exercise.kind === "predict_output" && (
        <View>
          <View style={styles.codeBlock}>
            {exercise.code.map((line, i) => (
              <Text key={i} style={styles.codeLine}>
                {line}
              </Text>
            ))}
          </View>
          <TextInput
            style={styles.input}
            placeholder="Salida…"
            placeholderTextColor="#666"
            editable={result === null}
            onChangeText={(t) => setAnswer({ kind: "predict_output", output: t })}
            value={answer !== null && answer.kind === "predict_output" ? answer.output : ""}
          />
        </View>
      )}

      {exercise.kind === "fill_blank" && (
        <View>
          <View style={styles.codeBlock}>
            {exercise.codeTemplate.map((line, i) => (
              <Text key={i} style={styles.codeLine}>
                {line.replace("___", "‹ ? ›")}
              </Text>
            ))}
          </View>
          {exercise.blanks.map((blank, bi) => (
            <View key={bi} style={styles.options}>
              <Text style={styles.blankLabel}>Espacio {bi + 1}:</Text>
              {blank.options.map((option, oi) => {
                const selected =
                  answer !== null &&
                  answer.kind === "fill_blank" &&
                  answer.selectedIndices[bi] === oi;
                return (
                  <Pressable
                    key={oi}
                    disabled={result !== null}
                    onPress={() => {
                      const prev =
                        answer !== null && answer.kind === "fill_blank"
                          ? answer.selectedIndices
                          : exercise.blanks.map(() => -1);
                      const nextIndices = [...prev];
                      nextIndices[bi] = oi;
                      setAnswer({ kind: "fill_blank", selectedIndices: nextIndices });
                    }}
                    style={[styles.option, selected && styles.optionSelected]}
                  >
                    <Text style={styles.optionText}>{option}</Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      )}

      {exercise.kind === "order_steps" && (
        <OrderStepsExercise
          steps={exercise.steps}
          disabled={result !== null}
          onChange={(steps) => setAnswer({ kind: "order_steps", steps })}
        />
      )}

      {result === null ? (
        <Pressable
          disabled={answer === null}
          onPress={() => void submit()}
          style={[styles.primaryButton, answer === null && styles.buttonDisabled]}
        >
          <Text style={styles.primaryButtonText}>Corregir</Text>
        </Pressable>
      ) : (
        <View style={styles.feedback}>
          <Text style={result.correct ? styles.correctText : styles.wrongText}>
            {result.correct ? "✅ ¡Correcto!" : "❌ No era eso"}
          </Text>
          <Text style={styles.explanation}>{result.explanation}</Text>
          <Pressable style={styles.primaryButton} onPress={() => void next()}>
            <Text style={styles.primaryButtonText}>{isLast ? "Terminar" : "Siguiente"}</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

/** Order-steps exercise: tap steps in the believed order. */
function OrderStepsExercise({
  steps,
  disabled,
  onChange
}: {
  steps: string[];
  disabled: boolean;
  onChange: (steps: string[]) => void;
}) {
  const [picked, setPicked] = useState<number[]>([]);
  useEffect(() => {
    setPicked([]);
  }, [steps]);

  const tap = (i: number) => {
    const next = [...picked, i];
    setPicked(next);
    if (next.length === steps.length) onChange(next.map((idx) => steps[idx]!));
  };
  const reset = () => {
    setPicked([]);
    onChange([]);
  };

  return (
    <View>
      <View style={styles.codeBlock}>
        {picked.map((i, pos) => (
          <Text key={pos} style={styles.codeLine}>
            {pos + 1}. {steps[i]}
          </Text>
        ))}
        {picked.length === 0 && <Text style={styles.codeLine}>Tocá los pasos en orden…</Text>}
      </View>
      {steps.map((step, i) =>
        picked.includes(i) ? null : (
          <Pressable
            key={i}
            disabled={disabled}
            onPress={() => tap(i)}
            style={[styles.option, disabled && styles.buttonDisabled]}
          >
            <Text style={styles.optionText}>{step}</Text>
          </Pressable>
        )
      )}
      <Pressable onPress={reset} disabled={disabled}>
        <Text style={styles.resetText}>Reiniciar orden</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0e0e14" },
  center: { alignItems: "center", justifyContent: "center", padding: 24 },
  content: { padding: 16, paddingBottom: 48 },
  progress: { color: "#9a9aad", fontSize: 13, marginBottom: 8 },
  phaseLabel: {
    color: "#7c5cff",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 8
  },
  lessonTitle: { color: "#fff", fontSize: 24, fontWeight: "800", marginBottom: 12 },
  summary: {
    color: "#c9c9d6",
    fontSize: 15,
    lineHeight: 23,
    backgroundColor: "#181822",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16
  },
  prompt: { color: "#fff", fontSize: 18, fontWeight: "600", marginBottom: 16 },
  options: { marginBottom: 12 },
  option: {
    backgroundColor: "#23232f",
    borderRadius: 10,
    padding: 14,
    marginBottom: 8
  },
  optionSelected: { backgroundColor: "#7c5cff", opacity: 0.85 },
  optionText: { color: "#fff", fontSize: 15 },
  codeBlock: {
    backgroundColor: "#111119",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12
  },
  codeLine: { color: "#a6e3a1", fontFamily: "monospace", fontSize: 14, lineHeight: 22 },
  blankLabel: { color: "#9a9aad", fontSize: 13, marginBottom: 4 },
  input: {
    backgroundColor: "#23232f",
    color: "#fff",
    borderRadius: 10,
    padding: 12,
    fontSize: 15
  },
  primaryButton: {
    backgroundColor: "#7c5cff",
    borderRadius: 10,
    padding: 14,
    alignItems: "center",
    marginTop: 8
  },
  buttonDisabled: { opacity: 0.4 },
  primaryButtonText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  feedback: { marginTop: 8 },
  correctText: { color: "#a6e3a1", fontSize: 17, fontWeight: "700" },
  wrongText: { color: "#ff6b6b", fontSize: 17, fontWeight: "700" },
  explanation: { color: "#c9c9d6", fontSize: 14, marginVertical: 10, lineHeight: 20 },
  unlockedText: { color: "#ffd166", marginVertical: 8, fontSize: 15 },
  resultTitle: { color: "#fff", fontSize: 20, fontWeight: "700", marginTop: 8 },
  resultText: { color: "#c9c9d6", fontSize: 15, marginVertical: 8 },
  bigEmoji: { fontSize: 56 },
  errorText: { color: "#ff6b6b", textAlign: "center" },
  resetText: { color: "#9a9aad", textAlign: "center", padding: 8 }
});
