import React from "react";
import Animated, { interpolate, useAnimatedProps } from "react-native-reanimated";
import { Circle, Line, Rect } from "react-native-svg";
import { colors } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { dashArray, roundedRectPerimeter } from "../../visuals/geometry";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedRect = Animated.createAnimatedComponent(Rect);

interface Props {
  replayKey: number;
}

const FRAME_LENGTH = roundedRectPerimeter(236, 122, 20);

/** Software system: data enters the app, functions process it, screen shows output. */
export function SoftwareSystemVisual({ replayKey }: Props) {
  const story = useVisualStory(VISUAL_SPECS["software-system"], replayKey);
  const { time, ambient } = story;

  const frameProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 600, 1700);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [FRAME_LENGTH, 0]) };
  });
  const processProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1900, 2800);
    const done = windowProgress(time.value, 6900, 7400);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      r: interpolate(p, [0, 1], [0, 12]) + pulse * 1.5
    };
  });
  const process2Props = useAnimatedProps(() => {
    const p = windowProgress(time.value, 2200, 3100);
    const done = windowProgress(time.value, 6900, 7400);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      r: interpolate(p, [0, 1], [0, 12]) + (1 - pulse) * 1.5
    };
  });
  const outputProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 3800, 4800);
    return { opacity: p };
  });
  const packetProps = useAnimatedProps(() => {
    const t = time.value;
    const enter = interpolate(windowProgress(t, 0, 1700), [0, 1], [8, 68]);
    const firstFn = interpolate(windowProgress(t, 1900, 2900), [0, 1], [68, 150]);
    const secondFn = interpolate(windowProgress(t, 2900, 3700), [0, 1], [150, 184]);
    const toScreen = interpolate(windowProgress(t, 3900, 5200), [0, 1], [184, 246]);
    const cx = t < 1900 ? enter : t < 3700 ? (t < 2900 ? firstFn : secondFn) : toScreen;
    const done = windowProgress(t, 6900, 7400);
    const cy = 104 + Math.sin(t / 400) * (t < 1900 ? 0 : 1) * 4 + (done > 0 ? ambient.value * 0.0001 : 0);
    const opacity = interpolate(t, [0, 250, 5200, 5500, 6900, 7400], [0, 1, 1, 0, 0, 0.55]);
    return { cx, cy, opacity };
  });
  const envProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 5500, 7000);
    const done = windowProgress(time.value, 6900, 7400);
    const pulse = ambientPulse(ambient.value, done);
    return { opacity: p * (0.6 + pulse * 0.4) };
  });
  const outputLineProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 4200, 5200)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["software-system"].label}>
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
        strokeDasharray={dashArray(FRAME_LENGTH)}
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
      <AnimatedRect x={60} y={92} width={22} height={5} rx={2.5} fill={colors.textMuted} animatedProps={outputLineProps} />
      <AnimatedRect x={60} y={102} width={30} height={5} rx={2.5} fill={colors.textMuted} animatedProps={outputLineProps} />

      <AnimatedCircle cx={150} cy={104} fill={colors.warning} animatedProps={processProps} />
      <AnimatedCircle cx={184} cy={104} fill={colors.primaryBright} animatedProps={process2Props} />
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
      <AnimatedRect x={230} y={94} width={24} height={5} rx={2.5} fill={colors.success} animatedProps={outputLineProps} />
      <AnimatedRect x={230} y={106} width={18} height={5} rx={2.5} fill={colors.success} animatedProps={outputLineProps} />
      <AnimatedRect x={230} y={118} width={22} height={5} rx={2.5} fill={colors.success} animatedProps={outputLineProps} />

      <AnimatedCircle cx={68} cy={104} r={7} fill={colors.text} animatedProps={packetProps} />
    </VisualStoryFrame>
  );
}
