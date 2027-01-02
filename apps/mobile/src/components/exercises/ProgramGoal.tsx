import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { ProgramTest, Scene } from "@learn/shared";
import { shownLines, wordRules } from "../../logic/codeEditor";
import { sayStep, type Mark } from "../../studio/play";
import { colors, radii, spacing, typography } from "../../theme";
import { CodeLines } from "../CodeLines";

interface Props {
  asked: { example: ProgramTest | Scene; mustUse?: string[]; avoid?: string[] };
  /** How each step of a scene went. */
  marks?: Mark[];
}

/** What a program has to do with its example, and the words it has to use or avoid. */
export function ProgramGoal({ asked, marks }: Props) {
  const { example } = asked;
  return (
    <View style={styles.goal}>
      {"steps" in example ? <Steps steps={example.steps} marks={marks ?? []} /> : <Shown example={example} />}
      {wordRules(asked).map((rule) => (
        <Text key={rule} style={styles.wordRule}>
          {rule}
        </Text>
      ))}
    </View>
  );
}

const SIGN: Record<Mark, string> = { now: "▸", right: "✓", wrong: "✗" };
const SPOKEN: Record<Mark, string> = { now: ", ahora", right: ", salió bien", wrong: ", no salió" };

function Steps({ steps, marks }: { steps: Scene["steps"]; marks: Mark[] }) {
  return (
    <View role="list">
      <Text style={styles.label}>Qué tiene que pasar</Text>
      {steps.map((step, at) => {
        const mark = marks[at];
        const text = sayStep(step);
        return (
          <View
            key={at}
            role="listitem"
            accessible
            accessibilityLabel={`Paso ${at + 1}${mark ? SPOKEN[mark] : ""}: ${text}`}
            style={[styles.step, mark === "now" && styles.stepNow]}
          >
            <Text style={[styles.sign, mark && styles[mark]]}>{mark ? SIGN[mark] : at + 1}</Text>
            <Text style={[styles.stepText, mark === "wrong" && styles.wrong]}>{text}</Text>
          </View>
        );
      })}
    </View>
  );
}

function Shown({ example }: { example: ProgramTest }) {
  return (
    <>
      {example.inputs.length > 0 ? (
        <View>
          <Text style={styles.label}>Con estos datos</Text>
          <CodeLines lines={example.inputs} color={colors.text} />
        </View>
      ) : null}
      <View>
        <Text style={styles.label}>Tiene que mostrar</Text>
        <CodeLines lines={shownLines(example.output)} color={colors.text} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  goal: {
    backgroundColor: colors.bgGlow,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm
  },
  label: { ...typography.caption, color: colors.textMuted },
  step: { flexDirection: "row", gap: spacing.sm, paddingVertical: spacing.xxs, paddingHorizontal: spacing.xs, borderRadius: radii.sm },
  stepNow: { backgroundColor: colors.surfacePressed },
  sign: { ...typography.bodyStrong, width: 20, textAlign: "center", color: colors.textDim },
  stepText: { ...typography.body, flex: 1, minWidth: 0, color: colors.text },
  now: { color: colors.accent },
  right: { color: colors.success },
  wrong: { color: colors.danger },
  wordRule: { ...typography.bodyStrong, color: colors.accent }
});
