import React from "react";
import Animated, { interpolate, useAnimatedProps } from "react-native-reanimated";
import { Circle, Line, Rect, Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { dashArray, lineLength, roundedRectPerimeter } from "../../visuals/geometry";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);

interface Props {
  replayKey: number;
}

const OUTER_LENGTH = roundedRectPerimeter(284, 142, 26);
const MIDDLE_LENGTH = roundedRectPerimeter(132, 94, 18);
const SECOND_LENGTH = roundedRectPerimeter(78, 82, 16);
const SPAN_LENGTH = lineLength(140, 108, 226, 120);

/** Nested levels: system, subsystems and components, revealed from outside in. */
export function NestedSubsystemsVisual({ replayKey }: Props) {
  const story = useVisualStory(VISUAL_SPECS["nested-subsystems"], replayKey);
  const { time, ambient } = story;

  const outerProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 1600);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [OUTER_LENGTH, 0]) };
  });
  const middleProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1900, 3100);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [MIDDLE_LENGTH, 0]) };
  });
  const secondProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 2300, 3600);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [SECOND_LENGTH, 0]) };
  });
  const spanProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 3900, 5500);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [SPAN_LENGTH, 0]) };
  });
  const innerProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 2500, 3600);
    const done = windowProgress(time.value, 7100, 7600);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      r: interpolate(p, [0, 1], [0, 7]) + pulse * 1.2
    };
  });
  const inner2Props = useAnimatedProps(() => {
    const p = windowProgress(time.value, 2900, 4000);
    const done = windowProgress(time.value, 7100, 7600);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      r: interpolate(p, [0, 1], [0, 7]) + (1 - pulse) * 1.2
    };
  });
  const glowProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 5700, 7200);
    const done = windowProgress(time.value, 7100, 7600);
    const pulse = ambientPulse(ambient.value, done);
    return { opacity: p * (0.3 + pulse * 0.3) };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["nested-subsystems"].label}>
      <AnimatedRect
        x={18}
        y={24}
        width={284}
        height={142}
        rx={26}
        fill={colors.surface}
        fillOpacity={0.55}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(OUTER_LENGTH)}
        animatedProps={outerProps}
      />
      <AnimatedRect
        x={58}
        y={50}
        width={132}
        height={94}
        rx={18}
        fill={colors.surfaceRaised}
        stroke={colors.accent}
        strokeWidth={2}
        strokeDasharray={dashArray(MIDDLE_LENGTH)}
        animatedProps={middleProps}
      />
      <AnimatedRect
        x={202}
        y={56}
        width={78}
        height={82}
        rx={16}
        fill={colors.surfaceRaised}
        stroke={colors.success}
        strokeWidth={2}
        strokeDasharray={dashArray(SECOND_LENGTH)}
        animatedProps={secondProps}
      />
      <Rect x={82} y={70} width={84} height={54} rx={12} fill={colors.bgGlow} stroke={colors.border} strokeWidth={1.5} />
      <AnimatedLine
        x1={140}
        y1={108}
        x2={226}
        y2={120}
        stroke={colors.warning}
        strokeWidth={2}
        strokeDasharray={dashArray(SPAN_LENGTH)}
        animatedProps={spanProps}
      />
      <AnimatedCircle cx={124} cy={97} fill={colors.warning} animatedProps={innerProps} />
      <AnimatedCircle cx={241} cy={97} fill={colors.planetE} animatedProps={inner2Props} />
      <Circle cx={241} cy={97} r={18} fill="none" stroke={colors.planetE} strokeWidth={1.2} opacity={0.35} />
      <AnimatedRect
        x={12}
        y={18}
        width={296}
        height={154}
        rx={32}
        fill="none"
        stroke={colors.primaryBright}
        strokeWidth={1.5}
        animatedProps={glowProps}
      />
      <SvgText x={26} y={42} fill={colors.textMuted} fontSize={11} fontWeight="700" fontFamily={svgFontFamily}>1</SvgText>
      <SvgText x={66} y={68} fill={colors.textMuted} fontSize={10} fontWeight="700" fontFamily={svgFontFamily}>2</SvgText>
      <SvgText x={210} y={72} fill={colors.textMuted} fontSize={10} fontWeight="700" fontFamily={svgFontFamily}>3</SvgText>
    </VisualStoryFrame>
  );
}
