import React from "react";
import Animated, { interpolate, useAnimatedProps } from "react-native-reanimated";
import { Circle, Line, Rect } from "react-native-svg";
import { colors } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { dashArray, lineLength, roundedRectPerimeter } from "../../visuals/geometry";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedLine = Animated.createAnimatedComponent(Line);

interface Props {
  replayKey: number;
}

const BOUNDARY_LENGTH = roundedRectPerimeter(180, 126, 26);
const ARROW_LENGTH = lineLength(18, 95, 64, 95);

/** Boundary and environment: inside parts process an input; output leaves. */
export function BoundaryEnvironmentVisual({ replayKey }: Props) {
  const story = useVisualStory(VISUAL_SPECS["boundary-environment"], replayKey);
  const { time, ambient } = story;

  const boundaryProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 1500);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [BOUNDARY_LENGTH, 0])
    };
  });
  const insideProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 900, 1800);
    const done = windowProgress(time.value, 6700, 7200);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      r: interpolate(p, [0, 1], [0, 13]) + pulse * 1.5
    };
  });
  const inside2Props = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1100, 2000);
    const busy = windowProgress(time.value, 3600, 4500);
    const done = windowProgress(time.value, 6700, 7200);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      r: interpolate(p, [0, 1], [0, 12]) + Math.sin(busy * Math.PI) * 2 + pulse * 1.2
    };
  });
  const outsideProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1200, 2000);
    const done = windowProgress(time.value, 6700, 7200);
    const pulse = ambientPulse(ambient.value, done);
    return { opacity: p * (0.7 + pulse * 0.3) };
  });
  const inFlowProps = useAnimatedProps(() => {
    const t = time.value;
    return {
      cx: interpolate(windowProgress(t, 1800, 3200), [0, 1], [16, 126]),
      opacity: interpolate(t, [1700, 1850, 3100, 3400], [0, 1, 1, 0])
    };
  });
  const outFlowProps = useAnimatedProps(() => {
    const t = time.value;
    return {
      cx: interpolate(windowProgress(t, 5400, 6700), [0, 1], [212, 304]),
      opacity: interpolate(t, [5300, 5450, 6600, 6750], [0, 1, 1, 0])
    };
  });
  const arrowProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 1200)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["boundary-environment"].label}>
      <AnimatedRect
        x={70}
        y={32}
        width={180}
        height={126}
        rx={26}
        fill={colors.surface}
        fillOpacity={0.65}
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(BOUNDARY_LENGTH)}
        animatedProps={boundaryProps}
      />
      <AnimatedCircle cx={126} cy={82} fill={colors.planetA} animatedProps={insideProps} />
      <AnimatedCircle cx={194} cy={108} fill={colors.planetB} animatedProps={inside2Props} />
      <Circle cx={126} cy={82} r={22} fill="none" stroke={colors.planetA} strokeWidth={1.2} opacity={0.4} />
      <Circle cx={194} cy={108} r={22} fill="none" stroke={colors.planetB} strokeWidth={1.2} opacity={0.4} />
      <Line x1={126} y1={82} x2={194} y2={108} stroke={colors.accent} strokeWidth={1.5} opacity={0.35} />

      <AnimatedCircle cx={24} cy={50} r={10} fill={colors.starDim} animatedProps={outsideProps} />
      <AnimatedCircle cx={298} cy={60} r={12} fill={colors.starDim} animatedProps={outsideProps} />
      <AnimatedCircle cx={286} cy={146} r={8} fill={colors.starDim} animatedProps={outsideProps} />
      <AnimatedCircle cx={22} cy={144} r={9} fill={colors.starDim} animatedProps={outsideProps} />

      <AnimatedLine
        x1={18}
        y1={95}
        x2={64}
        y2={95}
        stroke={colors.accent}
        strokeWidth={2}
        strokeDasharray={dashArray(ARROW_LENGTH)}
        animatedProps={arrowProps}
      />
      <AnimatedLine
        x1={256}
        y1={95}
        x2={302}
        y2={95}
        stroke={colors.success}
        strokeWidth={2}
        strokeDasharray={dashArray(ARROW_LENGTH)}
        animatedProps={arrowProps}
      />

      <AnimatedCircle cx={16} cy={95} r={6} fill={colors.accent} animatedProps={inFlowProps} />
      <AnimatedCircle cx={304} cy={95} r={6} fill={colors.success} animatedProps={outFlowProps} />
    </VisualStoryFrame>
  );
}
