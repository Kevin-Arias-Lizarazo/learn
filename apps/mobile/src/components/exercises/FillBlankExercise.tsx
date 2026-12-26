import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { ClientExercise } from "@learn/shared";
import { CODE_CHAR_RATIO, splitIndent } from "../../logic/codeLayout";
import { splitBlankTemplate } from "../../logic/blank";
import type { Answer } from "../../logic/types";
import { colors, motion, radii, spacing, typography } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";
import { Reveal } from "../kit/Reveal";

type FillBlank = Extract<ClientExercise, { kind: "fill_blank" }>;

interface Props {
  exercise: FillBlank;
  answer: Answer | null;
  onChange: (answer: Answer) => void;
  disabled: boolean;
}

/** Renders every `___` as its own inline blank and shows the chosen option in place. */
/** Indentation as padding, so a wrapped line keeps it. */
function lineIndent(first: { type: string; text?: string } | undefined): number {
  const text = first?.type === "text" ? (first.text ?? "") : "";
  return splitIndent(text).indent * typography.code.fontSize * CODE_CHAR_RATIO;
}

export function FillBlankExercise({ exercise, answer, onChange, disabled }: Props) {
  const parsed = splitBlankTemplate(exercise.codeTemplate);
  const selectedIndices =
    answer?.kind === "fill_blank"
      ? answer.selectedIndices
      : exercise.blanks.map(() => -1);

  const choose = (blankIndex: number, optionIndex: number) => {
    const next = exercise.blanks.map((_, i) => selectedIndices[i] ?? -1);
    next[blankIndex] = optionIndex;
    onChange({ kind: "fill_blank", selectedIndices: next });
  };

  return (
    <View style={styles.wrapper}>
      <Reveal key={`code-${exercise.id}`} delay={40} slide={12}>
      <View style={styles.codeBlock}>
        {parsed.lines.map((tokens, lineIndex) => (
          <View
            key={lineIndex}
            style={[styles.codeLineRow, { paddingLeft: lineIndent(tokens[0]) }]}
          >
            {tokens.map((token, tokenIndex) => {
              if (token.type === "text") {
                return (
                  <Text key={tokenIndex} style={styles.codeText}>
                    {tokenIndex === 0 ? splitIndent(token.text).text : token.text}
                  </Text>
                );
              }
              const selected = selectedIndices[token.blankIndex];
              const chosen =
                typeof selected === "number" && selected >= 0
                  ? exercise.blanks[token.blankIndex]?.options[selected]
                  : undefined;
              return (
                <View
                  key={tokenIndex}
                  accessible
                  accessibilityLabel={`Espacio ${token.blankIndex + 1}: ${
                    chosen ?? "sin completar"
                  }`}
                  style={[styles.inlineBlank, chosen !== undefined && styles.inlineBlankFilled]}
                >
                  <Text
                    style={[
                      styles.inlineBlankText,
                      chosen !== undefined && styles.inlineBlankTextFilled
                    ]}
                  >
                    {chosen ?? "___"}
                  </Text>
                </View>
              );
            })}
          </View>
        ))}
      </View>
      </Reveal>

      {exercise.blanks.map((blank, blankIndex) => (
        <Reveal
          key={`${exercise.id}-blank-${blankIndex}`}
          delay={120 + blankIndex * motion.stagger.normal}
          slide={12}
        >
        <View style={styles.blankGroup}>
          <Text style={styles.blankLabel}>Espacio {blankIndex + 1}</Text>
          <View style={styles.optionRow}>
            {blank.options.map((option, optionIndex) => (
              <Pressable3D
                key={optionIndex}
                label={option}
                size="sm"
                variant={
                  selectedIndices[blankIndex] === optionIndex ? "primary" : "secondary"
                }
                selected={selectedIndices[blankIndex] === optionIndex}
                onPress={() => choose(blankIndex, optionIndex)}
                disabled={disabled}
                accessibilityLabel={`Espacio ${blankIndex + 1}: ${option}`}
                accessibilityState={{ selected: selectedIndices[blankIndex] === optionIndex }}
                style={styles.option}
              />
            ))}
          </View>
        </View>
        </Reveal>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.lg },
  codeBlock: {
    backgroundColor: colors.bgGlow,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    padding: spacing.md,
    marginBottom: spacing.md
  },
  codeLineRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    marginBottom: spacing.xs
  },
  codeText: { ...typography.code, color: colors.success, fontFamily: "monospace" },
  inlineBlank: {
    minWidth: 48,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    marginHorizontal: 2,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.primaryBright,
    backgroundColor: colors.surface
  },
  inlineBlankFilled: {
    borderStyle: "solid",
    borderColor: colors.accent,
    backgroundColor: colors.surfaceSoft
  },
  inlineBlankText: {
    ...typography.code,
    color: colors.primaryBright,
    fontFamily: "monospace",
    textAlign: "center"
  },
  inlineBlankTextFilled: { color: colors.text },
  blankGroup: { marginBottom: spacing.sm },
  blankLabel: { ...typography.caption, color: colors.textMuted, marginBottom: spacing.xs },
  optionRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  option: { marginBottom: 4 }
});
