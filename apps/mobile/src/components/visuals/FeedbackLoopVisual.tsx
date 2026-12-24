import React from "react";
import Animated, { interpolate, useAnimatedProps } from "react-native-reanimated";
import { Circle, Line } from "react-native-svg";
import { colors } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { circleCircumference, dashArray } from "../../visuals/geometry";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);

const LOOP_RADIUS = 72;
const RING_LENGTH = circleCircumference(LOOP_RADIUS);

interface Props {
  replayKey: number;
}

/** Thermostat loop: measure, compare and heat, feedback returns as input. */
export function FeedbackLoopVisual({ replayKey }: Props) {
  const story = useVisualStory(VISUAL_SPECS["feedback-loop"], replayKey);
  const { time, ambient } = story;

  const ringProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 1800);
    return {
      strokeDashoffset: interpolate(p, [0, 1], [RING_LENGTH, 0]),
      opacity: p > 0 ? 1 : 0
    };
  });
  const coreProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1500, 2300);
    const done = windowProgress(time.value, 6900, 7400);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      r: interpolate(p, [0, 1], [0, 32]) + pulse * 2
    };
  });
  const dotProps = useAnimatedProps(() => {
    const t = time.value;
    const done = windowProgress(t, 6900, 7400);
    const travel = windowProgress(t, 1800, 3500);
    const measure = windowProgress(t, 0, 1500);
    const angle =
      t < 1800
        ? -Math.PI / 2 + Math.sin(measure * Math.PI) * 0.12
        : -Math.PI / 2 + travel * Math.PI * 2 + (done > 0 ? ambient.value * Math.PI * 2 : 0);
    return {
      cx: 160 + Math.cos(angle) * LOOP_RADIUS,
      cy: 95 + Math.sin(angle) * LOOP_RADIUS,
      opacity: interpolate(t, [0, 200, 6900, 7400], [0, 1, 1, 0.9])
    };
  });
  const waveProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1900, 3600);
    const done = windowProgress(time.value, 6900, 7400);
    const pulse = ambientPulse(ambient.value, done);
    return { opacity: p * (0.6 + pulse * 0.4) };
  });
  const gaugeProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 3500, 5300);
    // Needle settles from hot toward the target temperature in beat 3.
    return {
      x2: 160 + Math.cos(Math.PI * (0.25 - p * 0.25)) * 3,
      y2: 95 - Math.sin(Math.PI * (0.85 - p * 0.35)) * 16,
      opacity: p
    };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["feedback-loop"].label}>
      <Circle cx={160} cy={95} r={LOOP_RADIUS} fill="none" stroke={colors.borderSoft} strokeWidth={2} />
      <AnimatedCircle
        cx={160}
        cy={95}
        r={LOOP_RADIUS}
        fill="none"
        stroke={colors.accent}
        strokeWidth={3}
        strokeDasharray={dashArray(RING_LENGTH)}
        animatedProps={ringProps}
      />
      <AnimatedCircle
        cx={160}
        cy={95}
        fill={colors.surfaceRaised}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        animatedProps={coreProps}
      />
      <Circle cx={160} cy={95} r={18} fill={colors.bg} stroke={colors.border} strokeWidth={1.5} />
      <Circle cx={160} cy={95} r={7} fill={colors.danger} />
      <AnimatedLine
        x1={160}
        y1={95}
        stroke={colors.text}
        strokeWidth={2.5}
        strokeLinecap="round"
        animatedProps={gaugeProps}
      />
      <AnimatedCircle cx={160} cy={23} r={8} fill={colors.warning} animatedProps={dotProps} />

      <Line x1={54} y1={130} x2={54} y2={112} stroke={colors.warning} strokeWidth={3} strokeLinecap="round" />
      <Line x1={42} y1={140} x2={42} y2={104} stroke={colors.warning} strokeWidth={3} strokeLinecap="round" />
      <Line x1={30} y1={134} x2={30} y2={116} stroke={colors.warning} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine
        x1={266}
        y1={65}
        x2={282}
        y2={65}
        stroke={colors.textMuted}
        strokeWidth={2}
        strokeLinecap="round"
        animatedProps={waveProps}
      />
      <AnimatedLine
        x1={266}
        y1={80}
        x2={284}
        y2={80}
        stroke={colors.textMuted}
        strokeWidth={2}
        strokeLinecap="round"
        animatedProps={waveProps}
      />
      <AnimatedLine
        x1={266}
        y1={95}
        x2={276}
        y2={95}
        stroke={colors.textMuted}
        strokeWidth={2}
        strokeLinecap="round"
        animatedProps={waveProps}
      />
    </VisualStoryFrame>
  );
}
