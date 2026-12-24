import React from "react";
import Animated, { interpolate, useAnimatedProps, useReducedMotion } from "react-native-reanimated";
import { Circle, Line, Rect } from "react-native-svg";
import { colors } from "../../theme";
import { useVisualProgress } from "./motion";
import { VisualFrame } from "./VisualFrame";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedRect = Animated.createAnimatedComponent(Rect);

interface Props {
  replayKey: number;
}

/** Order enters the kitchen (process) and leaves as a dish (output). */
export function InputProcessOutputVisual({ replayKey }: Props) {
  const reduced = useReducedMotion();
  const input = useVisualProgress(replayKey, reduced, 360, 0);
  const process = useVisualProgress(replayKey, reduced, 420, 260, true);
  const output = useVisualProgress(replayKey, reduced, 360, 680);
  const flow = useVisualProgress(replayKey, reduced, 980, 260);

  const inputProps = useAnimatedProps(() => ({ opacity: input.value }));
  const processProps = useAnimatedProps(() => ({
    opacity: process.value,
    r: interpolate(process.value, [0, 1], [0, 40])
  }));
  const outputProps = useAnimatedProps(() => ({ opacity: output.value }));
  const ticketProps = useAnimatedProps(() => ({ opacity: input.value }));
  const dishProps = useAnimatedProps(() => ({ opacity: output.value }));
  const flowProps = useAnimatedProps(() => ({
    cx: interpolate(flow.value, [0, 0.45, 0.55, 1], [64, 160, 160, 256]),
    cy: 95,
    opacity: interpolate(flow.value, [0, 0.08, 0.9, 1], [0, 1, 1, 0])
  }));

  return (
    <VisualFrame label="Diagrama: un pedido entra como entrada, la cocina lo transforma en proceso y sale un plato como salida">
      <Line x1="108" y1="95" x2="112" y2="95" stroke={colors.border} strokeWidth={2} />
      <Line x1="208" y1="95" x2="212" y2="95" stroke={colors.border} strokeWidth={2} />

      <AnimatedRect
        x={18}
        y={50}
        width={88}
        height={90}
        rx={16}
        fill={colors.surfaceRaised}
        stroke={colors.accent}
        strokeWidth={2}
        animatedProps={inputProps}
      />
      <AnimatedRect
        x={36}
        y={68}
        width={52}
        height={8}
        rx={4}
        fill={colors.textSoft}
        animatedProps={ticketProps}
      />
      <AnimatedRect
        x={36}
        y={84}
        width={36}
        height={8}
        rx={4}
        fill={colors.textMuted}
        animatedProps={ticketProps}
      />
      <AnimatedRect
        x={36}
        y={100}
        width={44}
        height={8}
        rx={4}
        fill={colors.textMuted}
        animatedProps={ticketProps}
      />

      <AnimatedCircle
        cx={160}
        cy={95}
        fill={colors.surface}
        stroke={colors.primaryBright}
        strokeWidth={3}
        animatedProps={processProps}
      />
      <Circle cx={160} cy={95} r={18} fill="none" stroke={colors.primary} strokeWidth={2} opacity={0.7} />
      <Circle cx={160} cy={95} r={6} fill={colors.warning} opacity={0.9} />

      <AnimatedRect
        x={214}
        y={50}
        width={88}
        height={90}
        rx={16}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2}
        animatedProps={outputProps}
      />
      <AnimatedCircle cx={258} cy={95} r={24} fill="none" stroke={colors.success} strokeWidth={2.5} animatedProps={dishProps} />
      <AnimatedCircle cx={258} cy={95} r={12} fill={colors.success} opacity={0.35} animatedProps={dishProps} />

      <AnimatedCircle cx={64} cy={95} r={8} fill={colors.warning} animatedProps={flowProps} />
    </VisualFrame>
  );
}
