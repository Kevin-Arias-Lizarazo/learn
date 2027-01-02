import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { ProgramGrade } from "@learn/shared";
import { failureBlocks, type FailureBlock } from "../../logic/codeEditor";
import { colors, radii, spacing, typography } from "../../theme";
import { CodeLines } from "../CodeLines";

/** Titles with a message or with the lines of a program or a result. */
export function ProgramBlocks({ blocks, tone }: { blocks: FailureBlock[]; tone?: "danger" }) {
  return (
    <View style={[styles.box, tone === "danger" && styles.danger]}>
      {blocks.map(({ title, text, lines }) => (
        <View key={title}>
          <Text style={styles.title}>{title}</Text>
          {text ? <Text style={styles.text}>{text}</Text> : null}
          {lines ? <CodeLines lines={lines} color={colors.text} /> : null}
        </View>
      ))}
    </View>
  );
}

/** What a wrong program did and one way to do it; nothing for the other answers. */
export function ProgramFeedback({ grade }: { grade: ProgramGrade & { correct: boolean } }) {
  if (grade.correct || !grade.solution) return null;
  return (
    <>
      {grade.failure ? <ProgramBlocks blocks={failureBlocks(grade.failure)} /> : null}
      <ProgramSolution lines={grade.solution} />
    </>
  );
}

export function ProgramSolution({ lines }: { lines: string[] }) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>Una forma de hacerlo</Text>
      <CodeLines lines={lines} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.bgGlow,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    padding: spacing.md,
    marginTop: spacing.sm,
    gap: spacing.sm
  },
  danger: { backgroundColor: colors.dangerSoft, borderWidth: 1.5, borderColor: colors.danger },
  title: { ...typography.caption, color: colors.textMuted },
  text: { ...typography.body, color: colors.text }
});
