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

/** Software as a system: data enters the app, functions process it, screen output appears. */
export function SoftwareSystemVisual({ replayKey }: Props) {
  const reduced = useReducedMotion();
  const frame = useVisualProgress(replayKey, reduced, 520, 0);
  const process = useVisualProgress(replayKey, reduced, 440, 280, true);
  const output = useVisualProgress(replayKey, reduced, 520, 560);
  const flow = useVisualProgress(replayKey, reduced, 980, 240);
  const env = useVisualProgress(replayKey, reduced, 500, 700);

  const frameProps = useAnimatedProps(() => ({
    opacity: frame.value,
    strokeDashoffset: interpolate(frame.value, [0, 1], [220, 0])
  }));
  const processProps = useAnimatedProps(() => ({
    opacity: process.value,
    r: interpolate(process.value, [0, 1], [0, 12])
  }));
  const outputProps = useAnimatedProps(() => ({ opacity: output.value }));
  const envProps = useAnimatedProps(() => ({ opacity: env.value }));
  const packetProps = useAnimatedProps(() => ({
    cx: interpolate(flow.value, [0, 0.35, 0.5, 0.85, 1], [68, 130, 184, 234, 234]),
    cy: 104,
    opacity: interpolate(flow.value, [0, 0.08, 0.9, 1], [0, 1, 1, 0])
  }));

  return (
    <VisualFrame label="Diagrama: una app recibe datos como entrada, los procesa en funciones y muestra una salida, rodeada de su entorno">
      <Circle cx={26} cy={26} r={12} fill={colors.starDim} opacity={0.5} />
      <AnimatedCircle cx={294} cy={142} r={14} fill={colors.starDim} animatedProps={envProps} />
      <AnimatedCircle cx={292} cy={36} r={9} fill={colors.starDim} animatedProps={envProps} />

      <AnimatedRect
        x={42}
        y={40}
        width={236}
        height={122}
        rx={20}
        fill={colors.surface}
        fillOpacity={0.8}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray="360 360"
        animatedProps={frameProps}
      />
      <Line x1={42} y1={62} x2={278} y2={62} stroke={colors.border} strokeWidth={1.5} />
      <Circle cx={58} cy={51} r={3.5} fill={colors.danger} />
      <Circle cx={70} cy={51} r={3.5} fill={colors.warning} />
      <Circle cx={82} cy={51} r={3.5} fill={colors.success} />

      <AnimatedRect
        x={58}
        y={84}
        width={46}
        height={54}
        rx={10}
        fill={colors.surfaceRaised}
        stroke={colors.accent}
        strokeWidth={2}
        animatedProps={outputProps}
      />
      <AnimatedRect
        x={60}
        y={92}
        width={22}
        height={5}
        rx={2.5}
        fill={colors.textMuted}
        animatedProps={outputProps}
      />
      <AnimatedRect
        x={60}
        y={102}
        width={30}
        height={5}
        rx={2.5}
        fill={colors.textMuted}
        animatedProps={outputProps}
      />

      <AnimatedCircle cx={150} cy={104} r={12} fill={colors.warning} animatedProps={processProps} />
      <AnimatedCircle cx={184} cy={104} r={12} fill={colors.primaryBright} animatedProps={processProps} />
      <Circle cx={150} cy={104} r={20} fill="none" stroke={colors.warning} strokeWidth={1.5} opacity={0.45} />
      <Circle cx={184} cy={104} r={20} fill="none" stroke={colors.primaryBright} strokeWidth={1.5} opacity={0.45} />

      <AnimatedRect
        x={220}
        y={80}
        width={44}
        height={58}
        rx={10}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2}
        animatedProps={outputProps}
      />
      <AnimatedRect x={230} y={94} width={24} height={5} rx={2.5} fill={colors.success} animatedProps={outputProps} />
      <AnimatedRect x={230} y={106} width={18} height={5} rx={2.5} fill={colors.success} animatedProps={outputProps} />
      <AnimatedRect x={230} y={118} width={22} height={5} rx={2.5} fill={colors.success} animatedProps={outputProps} />

      <AnimatedCircle cx={68} cy={104} r={7} fill={colors.text} animatedProps={packetProps} />
    </VisualFrame>
  );
}
