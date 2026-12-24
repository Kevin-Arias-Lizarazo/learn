import React, { useEffect, useRef, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type LayoutChangeEvent
} from "react-native";
import type { StageProgress, TopicProgress } from "@learn/shared";
import {
  lockedTopicReason,
  nextPhaseLabel,
  topicStates,
  type TopicState
} from "../../logic/section";
import { playFeedback } from "../../feedback";
import { colors, motion, radii, spacing, typography } from "../../theme";
import { Reveal } from "../kit/Reveal";
import { ShakeView } from "../kit/ShakeView";
import { TOPIC_CIRCLE_SIZE, TopicCircle } from "./TopicCircle";

const CIRCLE_COLUMN = 92;
const CIRCLE_CENTER = CIRCLE_COLUMN / 2;
// The line joins the circle edges; it must not cross the planets.
const CIRCLE_BOTTOM_Y = TOPIC_CIRCLE_SIZE;
const ROW_GAP = 28;
const REASON_MS = 3200;
const PATH_MAX_WIDTH = 560;

interface Props {
  stage: StageProgress;
  pulseKeys: Record<string, number>;
  onOpenTopic: (topic: TopicProgress) => void;
  onRowLayout?: (index: number, y: number) => void;
}

/** Vertical path of topic planets with labels, glowing line and lock feedback. */
export function TopicPath({ stage, pulseKeys, onOpenTopic, onRowLayout }: Props) {
  const states = topicStates(stage);
  const { width } = useWindowDimensions();
  const pathWidth = Math.min(
    Math.max(width - spacing.lg * 2, 0),
    PATH_MAX_WIDTH
  );
  const extraLeft = Math.max(0, Math.min(90, (pathWidth - 360) / 3));
  return (
    <View style={styles.path}>
      {stage.topics.map((topic, index) => (
        <Reveal key={topic.topicId} delay={index * motion.stagger.normal} slide={14}>
          <TopicRow
            stage={stage}
            topic={topic}
            index={index}
            total={stage.topics.length}
            state={states[index] ?? "locked"}
            pulseKey={pulseKeys[topic.topicId] ?? 0}
            extraLeft={extraLeft}
            onOpenTopic={onOpenTopic}
            onLayoutRow={(y) => onRowLayout?.(index, y)}
          />
        </Reveal>
      ))}
    </View>
  );
}

function TopicRow({
  stage,
  topic,
  index,
  total,
  state,
  pulseKey,
  extraLeft,
  onOpenTopic,
  onLayoutRow
}: {
  stage: StageProgress;
  topic: TopicProgress;
  index: number;
  total: number;
  state: TopicState;
  pulseKey: number;
  extraLeft: number;
  onOpenTopic: (topic: TopicProgress) => void;
  onLayoutRow: (y: number) => void;
}) {
  const [shakeKey, setShakeKey] = useState(0);
  const [reason, setReason] = useState<string | null>(null);
  const reasonTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (reasonTimer.current !== null) clearTimeout(reasonTimer.current);
    };
  }, []);

  const locked = state === "locked";
  const lockReason = locked ? lockedTopicReason(stage, index) : null;
  const phaseLabel = nextPhaseLabel(topic);
  const stateWord =
    state === "locked"
      ? "Tema bloqueado"
      : state === "complete"
        ? "Tema completo"
        : state === "current"
          ? "Tema actual"
          : "Tema disponible";
  const accessibilityLabel = `${stateWord}: ${topic.title}. ${phaseLabel}. ${topic.completedLessons} de ${topic.totalLessons} fases completadas`;

  const onPress = () => {
    playFeedback("tap");
    if (locked) {
      setShakeKey((key) => key + 1);
      setReason(lockReason);
      if (reasonTimer.current !== null) clearTimeout(reasonTimer.current);
      reasonTimer.current = setTimeout(() => setReason(null), REASON_MS);
      // Keep the lock shake, and open the sheet with what is missing and
      // the exam skip action.
      onOpenTopic(topic);
      return;
    }
    onOpenTopic(topic);
  };

  const onLayout = (event: LayoutChangeEvent) => {
    onLayoutRow(event.nativeEvent.layout.y);
  };

  return (
    <View style={styles.row} onLayout={onLayout}>
      {index < total - 1 ? (
        <>
          <View
            pointerEvents="none"
            style={[
              styles.lineGlow,
              {
                top: CIRCLE_BOTTOM_Y,
                bottom: 0,
                left: CIRCLE_CENTER + extraLeft - 5
              }
            ]}
          />
          <View
            pointerEvents="none"
            style={[
              styles.lineCore,
              {
                top: CIRCLE_BOTTOM_Y,
                bottom: 0,
                left: CIRCLE_CENTER + extraLeft - 1
              }
            ]}
          />
        </>
      ) : null}

      <ShakeView shakeKey={shakeKey}>
        <Pressable
          onPress={onPress}
          focusable
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          accessibilityHint={locked ? (lockReason ?? undefined) : "Abrí las fases del tema"}
          style={({ pressed }) => [
            styles.pressable,
            { paddingLeft: extraLeft },
            pressed && styles.pressablePressed
          ]}
        >
          <View style={styles.circleColumn}>
            <TopicCircle
              topicId={topic.topicId}
              title={topic.title}
              state={state}
              index={index}
              completed={topic.completedLessons}
              total={topic.totalLessons}
              pulseKey={pulseKey}
            />
          </View>
          <View style={styles.labelColumn}>
            <Text style={styles.topicTitle}>{topic.title}</Text>
            <Text style={[styles.topicPhase, locked && styles.topicPhaseLocked]}>
              {phaseLabel}
            </Text>
            {reason ? (
              <Text style={styles.reason} accessibilityLiveRegion="polite">
                {reason}
              </Text>
            ) : null}
          </View>
        </Pressable>
      </ShakeView>
    </View>
  );
}

const styles = StyleSheet.create({
  path: {
    width: "100%",
    maxWidth: PATH_MAX_WIDTH,
    alignSelf: "center",
    paddingTop: spacing.sm
  },
  row: {
    position: "relative",
    paddingBottom: ROW_GAP,
    zIndex: 1
  },
  lineGlow: {
    position: "absolute",
    left: CIRCLE_CENTER - 5,
    width: 10,
    borderRadius: 5,
    backgroundColor: colors.accent,
    opacity: 0.12,
    zIndex: 0
  },
  lineCore: {
    position: "absolute",
    left: CIRCLE_CENTER - 1,
    width: 2,
    borderRadius: 1,
    backgroundColor: colors.accent,
    opacity: 0.55,
    zIndex: 0
  },
  pressable: {
    flexDirection: "row",
    alignItems: "flex-start",
    zIndex: 1
  },
  pressablePressed: {
    opacity: 0.86
  },
  circleColumn: {
    width: CIRCLE_COLUMN,
    alignItems: "center",
    justifyContent: "flex-start"
  },
  labelColumn: {
    flex: 1,
    minHeight: TOPIC_CIRCLE_SIZE,
    justifyContent: "center",
    paddingLeft: spacing.sm,
    paddingRight: spacing.xs,
    paddingVertical: spacing.xs
  },
  topicTitle: {
    ...typography.bodyStrong,
    fontSize: 17,
    lineHeight: 22,
    color: colors.text
  },
  topicPhase: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.xxs
  },
  topicPhaseLocked: {
    color: colors.textDim
  },
  reason: {
    ...typography.caption,
    fontSize: 12,
    lineHeight: 16,
    color: colors.warning,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginTop: spacing.xs,
    overflow: "hidden"
  }
});
