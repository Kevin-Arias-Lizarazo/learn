import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  TextInput
} from "react-native";
import type { ReviewItem, ClientExercise } from "@learn/shared";
import { api } from "../api";

type Answer =
  | { kind: "mc"; selectedIndex: number }
  | { kind: "fill_blank"; selectedIndices: number[] }
  | { kind: "order_steps"; steps: string[] }
  | { kind: "predict_output"; output: string };

export default function ReviewScreen() {
  const [items, setItems] = useState<ReviewItem[]>([]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [result, setResult] = useState<{ correct: boolean } | null>(null);
  const [loading, setLoading] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.getReview();
        setItems(res.items);
      } catch {
        // Empty review on failure: nothing due is a fine state.
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const item = items[index];
  const exercise: ClientExercise | null = item ? item.exercise : null;

  const submit = async () => {
    if (!item || !answer) return;
    const res = await api.submitReviewAttempt({
      concept: item.concept,
      exerciseId: exercise!.id,
      answer
    });
    setResult({ correct: res.correct });
  };

  const next = () => {
    setResult(null);
    setAnswer(null);
    if (index + 1 < items.length) {
      setIndex((i) => i + 1);
    } else {
      setDone(true);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#7c5cff" />
      </View>
    );
  }

  if (items.length === 0 || done || !item || !exercise) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.bigEmoji}>🌙</Text>
        <Text style={styles.resultTitle}>Nada para repasar ahora</Text>
        <Text style={styles.resultText}>
          Los conceptos que falles en las lecciones aparecen acá para repasarlos.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.progress}>
        Repaso {index + 1} de {items.length} · concepto: {item.concept}
      </Text>
      <Text style={styles.prompt}>{exercise.prompt}</Text>

      {exercise.kind === "mc" &&
        exercise.options.map((option, i) => (
          <Pressable
            key={i}
            disabled={result !== null}
            onPress={() => setAnswer({ kind: "mc", selectedIndex: i })}
            style={[styles.option, answer?.kind === "mc" && answer.selectedIndex === i && styles.optionSelected]}
          >
            <Text style={styles.optionText}>{option}</Text>
          </Pressable>
        ))}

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
            value={answer?.kind === "predict_output" ? answer.output : ""}
            onChangeText={(t) => setAnswer({ kind: "predict_output", output: t })}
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
              {blank.options.map((option, oi) => {
                const selected =
                  answer?.kind === "fill_blank" && answer.selectedIndices[bi] === oi;
                return (
                  <Pressable
                    key={oi}
                    disabled={result !== null}
                    onPress={() => {
                      const prev =
                        answer?.kind === "fill_blank"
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
        <View>
          <View style={styles.codeBlock}>
            {(answer?.kind === "order_steps" ? answer.steps.map((i) => exercise.steps.indexOf(i)) : []).map((i, pos) => (
              <Text key={pos} style={styles.codeLine}>
                {pos + 1}. {exercise.steps[i]}
              </Text>
            ))}
          </View>
          {exercise.steps.map((step, i) =>
            answer?.kind === "order_steps" && answer.steps.includes(step) ? null : (
              <Pressable
                key={i}
                disabled={result !== null}
                onPress={() => {
                  const prev =
                    answer?.kind === "order_steps" ? answer.steps : [];
                  setAnswer({ kind: "order_steps", steps: [...prev, step] });
                }}
                style={styles.option}
              >
                <Text style={styles.optionText}>{step}</Text>
              </Pressable>
            )
          )}
          <Pressable onPress={() => setAnswer({ kind: "order_steps", steps: [] })} disabled={result !== null}>
            <Text style={styles.resetText}>Reiniciar orden</Text>
          </Pressable>
        </View>
      )}

      {result === null ? (
        <Pressable
          disabled={answer === null}
          onPress={() => void submit()}
          style={[styles.primaryButton, answer === null && styles.buttonDisabled]}
        >
          <Text style={styles.primaryButtonText}>Responder</Text>
        </Pressable>
      ) : (
        <View style={styles.feedback}>
          <Text style={result.correct ? styles.correctText : styles.wrongText}>
            {result.correct ? "✅ ¡Bien!" : "❌ Lo repasamos de nuevo"}
          </Text>
          <Pressable style={styles.primaryButton} onPress={next}>
            <Text style={styles.primaryButtonText}>
              {index + 1 < items.length ? "Siguiente" : "Terminar"}
            </Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0e0e14" },
  center: { alignItems: "center", justifyContent: "center", padding: 24 },
  content: { padding: 16, paddingBottom: 48 },
  progress: { color: "#9a9aad", fontSize: 13, marginBottom: 8 },
  prompt: { color: "#fff", fontSize: 18, fontWeight: "600", marginBottom: 16 },
  options: { marginBottom: 8 },
  option: { backgroundColor: "#23232f", borderRadius: 10, padding: 14, marginBottom: 8 },
  optionSelected: { backgroundColor: "#7c5cff", opacity: 0.85 },
  optionText: { color: "#fff", fontSize: 15 },
  codeBlock: { backgroundColor: "#111119", borderRadius: 10, padding: 12, marginBottom: 12 },
  codeLine: { color: "#a6e3a1", fontFamily: "monospace", fontSize: 14, lineHeight: 22 },
  input: { backgroundColor: "#23232f", color: "#fff", borderRadius: 10, padding: 12, fontSize: 15 },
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
  resultTitle: { color: "#fff", fontSize: 20, fontWeight: "700", marginTop: 8 },
  resultText: { color: "#c9c9d6", fontSize: 15, marginVertical: 8, textAlign: "center" },
  bigEmoji: { fontSize: 56 },
  resetText: { color: "#9a9aad", textAlign: "center", padding: 8 }
});
