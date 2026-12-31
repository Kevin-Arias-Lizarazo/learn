import React, { useEffect, useRef, type ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming
} from "react-native-reanimated";
import { colors, motion, radii, spacing, typography } from "../theme";
import { BounceView } from "./kit/BounceView";
import { ComboBadge } from "./kit/ComboBadge";
import { ParticleBurst } from "./kit/ParticleBurst";
import { Pressable3D } from "./kit/Pressable3D";
import { Reveal } from "./kit/Reveal";
import { ShakeView } from "./kit/ShakeView";
import { XPFloat } from "./kit/XPFloat";
import { MascotLine, RobotMascot } from "./mascot/RobotMascot";
import { useMascotLine } from "./mascot/useMascotLine";
import { moodForSituation } from "../logic/mascot";

interface Props {
  correct: boolean;
  explanation?: string;
  xpEarned?: number;
  combo: number;
  triggerKey: number;
  onNext: () => void;
  nextLabel: string;
  busy?: boolean;
  errorMessage?: string | null;
  correctTitle?: string;
  wrongTitle?: string;
  /** Why the answer is wrong, before the explanation. */
  children?: ReactNode;
  /** When provided, the XP token flies from the card to the progress bar. */
  onXPFly?: (amount: number, from: { x: number; y: number }) => void;
}

/** Shared correct/wrong feedback: pop + ring + particles + flying XP vs wobble. */
export function FeedbackPanel({
  correct,
  explanation,
  xpEarned = 0,
  combo,
  triggerKey,
  onNext,
  nextLabel,
  busy = false,
  errorMessage,
  correctTitle = "¡Correcto!",
  wrongTitle = "Casi: mirá por qué",
  children,
  onXPFly
}: Props) {
  const reduced = useReducedMotion();
  const anchorRef = useRef<React.ComponentRef<typeof View>>(null);
  const onFlyRef = useRef(onXPFly);
  onFlyRef.current = onXPFly;
  const situation = correct ? "correct" : "wrong";
  const mascotMood = moodForSituation(situation);
  const mascotLine = useMascotLine(situation, triggerKey);

  useEffect(() => {
    if (!correct || xpEarned <= 0 || triggerKey <= 0 || reduced) return;
    const handler = onFlyRef.current;
    if (!handler) return;
    const node = anchorRef.current;
    if (node && typeof node.measureInWindow === "function") {
      node.measureInWindow((x, y, width, height) => {
        handler(xpEarned, { x: x + width / 2, y: y + height / 2 });
      });
    } else {
      handler(xpEarned, { x: 160, y: 240 });
    }
  }, [correct, xpEarned, triggerKey, reduced]);

  const content = (
    <View
      accessibilityLiveRegion="polite"
      style={[styles.card, correct ? styles.cardCorrect : styles.cardWrong]}
    >
      {correct ? (
        <>
          <CorrectRing triggerKey={triggerKey} />
          <ParticleBurst burstKey={triggerKey} count={20} />
        </>
      ) : null}

      <View style={styles.headerRow}>
        <RobotMascot mood={mascotMood} size={52} />
        <View style={styles.headerText}>
          <Text style={[styles.title, correct ? styles.correctTitle : styles.wrongTitle]}>
            {correct ? correctTitle : wrongTitle}
          </Text>
          <MascotLine>{mascotLine}</MascotLine>
        </View>
        {correct ? <ComboBadge combo={combo} triggerKey={triggerKey} /> : null}
      </View>

      {children}

      {explanation ? (
        <Reveal delay={correct ? 40 : 90} slide={10}>
          <Text style={styles.explanation}>{explanation}</Text>
        </Reveal>
      ) : null}

      {correct && xpEarned > 0 ? (
        reduced ? (
          <View pointerEvents="none" style={styles.staticXpRow}>
            <Text style={styles.staticXpText}>+{xpEarned} XP</Text>
          </View>
        ) : (
          <View pointerEvents="none" ref={anchorRef} style={styles.xpAnchor}>
            {onXPFly ? null : <XPFloat amount={xpEarned} triggerKey={triggerKey} />}
          </View>
        )
      ) : null}

      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

      <Pressable3D
        label={busy ? "Guardando…" : errorMessage ? "Reintentar" : nextLabel}
        onPress={onNext}
        disabled={busy}
        variant={correct ? "primary" : "secondary"}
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

/** Expanding success ring around the feedback card. */
function CorrectRing({ triggerKey }: { triggerKey: number }) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    cancelAnimation(progress);
    if (triggerKey <= 0 || reduced) {
      progress.value = 0;
      return;
    }
    progress.value = 0;
    progress.value = withTiming(1, {
      duration: motion.duration.ring,
      easing: Easing.out(Easing.quad)
    });
    return () => {
      cancelAnimation(progress);
    };
  }, [triggerKey, reduced, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.1, 0.75, 1], [0, 0.65, 0.25, 0]),
    transform: [{ scale: interpolate(progress.value, [0, 1], [0.82, 1.16]) }]
  }));

  if (reduced) return null;

  return <Animated.View pointerEvents="none" style={[styles.ring, animatedStyle]} />;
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
  ring: {
    position: "absolute",
    top: -6,
    left: -6,
    right: -6,
    bottom: -6,
    borderRadius: radii.lg + 6,
    borderWidth: 3,
    borderColor: colors.success
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    flexWrap: "wrap"
  },
  headerText: {
    flex: 1,
    minWidth: 150,
    gap: spacing.xxs
  },
  title: { ...typography.subtitle },
  correctTitle: { color: colors.success },
  wrongTitle: { color: colors.text },
  explanation: {
    ...typography.body,
    color: colors.textSoft,
    marginTop: spacing.sm,
    marginBottom: spacing.xs
  },
  xpAnchor: {
    position: "absolute",
    top: spacing.xs,
    left: 0,
    right: 0,
    height: 12,
    alignItems: "center"
  },
  staticXpRow: {
    marginTop: spacing.sm,
    alignSelf: "center",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radii.pill,
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: colors.success
  },
  staticXpText: { ...typography.bodyStrong, color: colors.success },
  errorText: {
    ...typography.caption,
    color: colors.warning,
    marginTop: spacing.sm
  },
  nextButton: { marginTop: spacing.md }
});
