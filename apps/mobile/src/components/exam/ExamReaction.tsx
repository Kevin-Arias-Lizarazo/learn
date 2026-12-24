import React from "react";
import { StyleSheet, Text, View } from "react-native";
import {
  answerReactionTitle,
  mistakeCounterText,
  mistakeTone,
  mistakeWarning
} from "../../logic/exam";
import { colors, radii, spacing, typography } from "../../theme";
import { BounceView } from "../kit/BounceView";
import { ParticleBurst } from "../kit/ParticleBurst";
import { Pressable3D } from "../kit/Pressable3D";
import { ShakeView } from "../kit/ShakeView";

interface Props {
  correct: boolean;
  mistakes: number;
  maxMistakes: number;
  triggerKey: number;
  onNext: () => void;
}

/** Short right/wrong exam reaction: no answer, no explanation, no combo or XP. */
export function ExamReaction({
  correct,
  mistakes,
  maxMistakes,
  triggerKey,
  onNext
}: Props) {
  const warning = mistakeWarning({ mistakes, maxMistakes });
  const tone = mistakeTone({ mistakes, maxMistakes });
  const content = (
    <View
      accessibilityLiveRegion="polite"
      style={[styles.card, correct ? styles.cardCorrect : styles.cardWrong]}
    >
      {correct ? <ParticleBurst burstKey={triggerKey} count={16} /> : null}
      <Text style={[styles.title, correct ? styles.correct : styles.wrong]}>
        {answerReactionTitle(correct)}
      </Text>
      <Text style={styles.count}>
        {mistakeCounterText({ mistakes, maxMistakes })}
      </Text>
      {warning ? (
        <Text
          style={[
            styles.warning,
            tone === "critical" ? styles.warningCritical : styles.warningNear
          ]}
        >
          {warning}
        </Text>
      ) : null}
      <Pressable3D
        label="Siguiente"
        variant={correct ? "primary" : "secondary"}
        onPress={onNext}
        style={styles.nextButton}
      />
    </View>
  );

  if (correct) {
    return (
      <BounceView triggerKey={triggerKey} style={styles.wrapper}>
        {content}
      </BounceView>
    );
  }
  return (
    <ShakeView shakeKey={triggerKey} style={styles.wrapper}>
      {content}
    </ShakeView>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginTop: spacing.md },
  card: {
    borderRadius: radii.lg,
    borderWidth: 1.5,
    padding: spacing.lg,
    overflow: "visible"
  },
  cardCorrect: {
    backgroundColor: colors.successSoft,
    borderColor: colors.success
  },
  cardWrong: {
    backgroundColor: colors.dangerSoft,
    borderColor: colors.danger
  },
  title: {
    ...typography.subtitle,
    textAlign: "center"
  },
  correct: { color: colors.success },
  wrong: { color: colors.text },
  count: {
    ...typography.bodyStrong,
    color: colors.textSoft,
    textAlign: "center",
    marginTop: spacing.xs
  },
  warning: {
    ...typography.caption,
    textAlign: "center",
    marginTop: spacing.sm
  },
  warningNear: { color: colors.warning },
  warningCritical: { color: colors.danger },
  nextButton: { marginTop: spacing.md }
});
