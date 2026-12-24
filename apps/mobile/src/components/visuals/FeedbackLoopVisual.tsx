import React from "react";
import Animated, { interpolate, useAnimatedProps, useReducedMotion } from "react-native-reanimated";
import { Circle, Line } from "react-native-svg";
import { colors } from "../../theme";
import { useVisualProgress } from "./motion";
import { VisualFrame } from "./VisualFrame";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);

const LOOP_RADIUS = 72;

interface Props {
  replayKey: number;
}

/** Thermostat feedback loop: output temperature returns as input to adjust heating. */
export function FeedbackLoopVisual({ replayKey }: Props) {
  const reduced = useReducedMotion();
  const ring = useVisualProgress(replayKey, reduced, 900, 0);
  const core = useVisualProgress(replayKey, reduced, 420, 180, true);
  const waves = useVisualProgress(replayKey, reduced, 420, 620);

  const ringProps = useAnimatedProps(() => ({
    strokeDashoffset: interpolate(ring.value, [0, 1], [440, 0]),
    opacity: ring.value > 0 ? 1 : 0
  }));

  const coreProps = useAnimatedProps(() => ({
    opacity: core.value,
    r: interpolate(core.value, [0, 1], [0, 32])
  }));

  const dotProps = useAnimatedProps(() => {
    const angle = ring.value * Math.PI * 2 - Math.PI / 2;
    return {
      cx: 160 + Math.cos(angle) * LOOP_RADIUS,
      cy: 95 + Math.sin(angle) * LOOP_RADIUS,
      opacity: interpolate(ring.value, [0, 0.08, 0.88, 1], [0, 1, 1, 0])
    };
  });

  const waveProps = useAnimatedProps(() => ({ opacity: waves.value }));

  return (
    <VisualFrame label="Diagrama: un termostato mide la temperatura y ajusta la calefacción en un lazo de retroalimentación">
      <Circle
        cx={160}
        cy={95}
        r={LOOP_RADIUS}
        fill="none"
        stroke={colors.borderSoft}
        strokeWidth={2}
      />
      <AnimatedCircle
        cx={160}
        cy={95}
        r={LOOP_RADIUS}
        fill="none"
        stroke={colors.accent}
        strokeWidth={3}
        strokeDasharray="440 440"
        animatedProps={ringProps}
      />
      <AnimatedCircle cx={160} cy={95} fill={colors.surfaceRaised} stroke={colors.primaryBright} strokeWidth={2.5} animatedProps={coreProps} />
      <Circle cx={160} cy={95} r={18} fill={colors.bg} stroke={colors.border} strokeWidth={1.5} />
      <Circle cx={160} cy={95} r={7} fill={colors.danger} />
      <Line x1={160} y1={95} x2={160} y2={80} stroke={colors.text} strokeWidth={2.5} strokeLinecap="round" />
      <AnimatedCircle cx={160} cy={23} r={8} fill={colors.warning} animatedProps={dotProps} />

      <AnimatedLine x1={54} y1={130} x2={54} y2={112} stroke={colors.warning} strokeWidth={3} strokeLinecap="round" animatedProps={waveProps} />
      <AnimatedLine x1={42} y1={140} x2={42} y2={104} stroke={colors.warning} strokeWidth={3} strokeLinecap="round" animatedProps={waveProps} />
      <AnimatedLine x1={30} y1={134} x2={30} y2={116} stroke={colors.warning} strokeWidth={3} strokeLinecap="round" animatedProps={waveProps} />

      <AnimatedLine x1={266} y1={65} x2={278} y2={65} stroke={colors.textMuted} strokeWidth={2} strokeLinecap="round" animatedProps={waveProps} />
      <AnimatedLine x1={266} y1={80} x2={282} y2={80} stroke={colors.textMuted} strokeWidth={2} strokeLinecap="round" animatedProps={waveProps} />
      <AnimatedLine x1={266} y1={95} x2={274} y2={95} stroke={colors.textMuted} strokeWidth={2} strokeLinecap="round" animatedProps={waveProps} />
    </VisualFrame>
  );
}
