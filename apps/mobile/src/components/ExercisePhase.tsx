import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { AttemptResponse, ClientExercise } from "@learn/shared";
import { programHint } from "../logic/completeness";
import type { Answer } from "../logic/types";
import { colors, radii, spacing, typography } from "../theme";
import { ExerciseBody } from "./exercises/ExerciseBody";
import { ProgramFeedback } from "./exercises/ProgramFeedback";
import { FeedbackPanel } from "./FeedbackPanel";
import { Pressable3D } from "./kit/Pressable3D";
import { Reveal } from "./kit/Reveal";

interface Props {
  exercise: ClientExercise;
  answer: Answer | null;
  onChange: (answer: Answer) => void;
  complete: boolean;
  submitting: boolean;
  submitError: string | null;
  result: AttemptResponse | null;
  onSubmit: () => void;
  feedbackKey: number;
  combo: number;
  completing: boolean;
  completeError: string | null;
  onNext: () => void;
  isLast: boolean;
  onXPFly?: (amount: number, from: { x: number; y: number }) => void;
}

/** One exercise step: prompt, shared exercise body, grade action and feedback. */
export function ExercisePhase({
  exercise,
  answer,
  onChange,
  complete,
  submitting,
  submitError,
  result,
  onSubmit,
  feedbackKey,
  combo,
  completing,
  completeError,
  onNext,
  isLast,
  onXPFly
}: Props) {
  return (
    <View>
      <Reveal key={`prompt-${exercise.id}`} delay={0} slide={10}>
        <Text style={styles.prompt}>{exercise.prompt}</Text>
      </Reveal>
      <ExerciseBody
        exercise={exercise}
        answer={answer}
        onChange={onChange}
        disabled={result !== null || submitting}
        failure={result?.failure}
        canRun
      />

      {result === null ? (
        <View>
          {submitError ? <Text style={styles.errorText}>{submitError}</Text> : null}
          <Pressable3D
            label={submitting ? "Corrigiendo…" : submitError ? "Reintentar" : "Corregir"}
            onPress={onSubmit}
            disabled={!complete || submitting}
            accessibilityState={{ disabled: !complete || submitting }}
            style={styles.submitButton}
          />
          {!complete ? (
            <Text style={styles.hint}>
              {exercise.kind === "fill_blank"
                ? "Elegí una opción para cada espacio antes de corregir."
                : exercise.kind === "predict_output"
                  ? "Escribí una salida para corregir."
                  : exercise.kind === "write_code"
                    ? programHint(answer)
                    : "Elegí una respuesta para corregir."}
            </Text>
          ) : null}
        </View>
      ) : (
        <FeedbackPanel
          correct={result.correct}
          explanation={result.explanation}
          xpEarned={result.xpEarned}
          combo={combo}
          triggerKey={feedbackKey}
          onNext={onNext}
          nextLabel={isLast ? "Terminar" : "Siguiente"}
          busy={completing}
          errorMessage={completeError}
          onXPFly={onXPFly}
        >
          <ProgramFeedback grade={result} />
        </FeedbackPanel>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  prompt: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: spacing.lg
  },
  submitButton: { marginTop: spacing.xs },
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
  }
});
