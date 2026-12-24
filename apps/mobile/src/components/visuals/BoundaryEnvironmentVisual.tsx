import React from "react";
import Animated, { interpolate, useAnimatedProps, useReducedMotion } from "react-native-reanimated";
import { Circle, Line, Rect } from "react-native-svg";
import { colors } from "../../theme";
import { useVisualProgress } from "./motion";
import { VisualFrame } from "./VisualFrame";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedLine = Animated.createAnimatedComponent(Line);

interface Props {
  replayKey: number;
}

/** System boundary and environment: inside parts, outside context, crossing flows. */
export function BoundaryEnvironmentVisual({ replayKey }: Props) {
  const reduced = useReducedMotion();
  const boundary = useVisualProgress(replayKey, reduced, 520, 0);
  const inside = useVisualProgress(replayKey, reduced, 420, 300, true);
  const outside = useVisualProgress(replayKey, reduced, 500, 520);
  const flow = useVisualProgress(replayKey, reduced, 900, 420);

  const boundaryProps = useAnimatedProps(() => ({
    opacity: boundary.value,
    strokeDashoffset: interpolate(boundary.value, [0, 1], [120, 0])
  }));
  const insideProps = useAnimatedProps(() => ({
    opacity: inside.value,
    r: interpolate(inside.value, [0, 1], [0, 13])
  }));
  const outsideProps = useAnimatedProps(() => ({ opacity: outside.value }));
  const inDotProps = useAnimatedProps(() => ({
    cx: interpolate(flow.value, [0, 0.5, 1], [16, 108, 108]),
    opacity: interpolate(flow.value, [0, 0.1, 0.45, 0.55, 1], [0, 1, 1, 0, 0])
  }));
  const outDotProps = useAnimatedProps(() => ({
    cx: interpolate(flow.value, [0, 0.5, 1], [212, 212, 304]),
    opacity: interpolate(flow.value, [0, 0.45, 0.55, 0.9, 1], [0, 0, 1, 1, 0])
  }));

  return (
    <VisualFrame label="Diagrama: un límite separa el sistema de su entorno; las entradas entran y las salidas salen del límite">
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
        strokeDasharray="14 10"
        animatedProps={boundaryProps}
      />
      <AnimatedCircle cx={126} cy={82} fill={colors.planetA} animatedProps={insideProps} />
      <AnimatedCircle cx={194} cy={108} fill={colors.planetB} animatedProps={insideProps} />
      <Circle cx={126} cy={82} r={22} fill="none" stroke={colors.planetA} strokeWidth={1.2} opacity={0.4} />
      <Circle cx={194} cy={108} r={22} fill="none" stroke={colors.planetB} strokeWidth={1.2} opacity={0.4} />
      <Line x1={126} y1={82} x2={194} y2={108} stroke={colors.accent} strokeWidth={1.5} opacity={0.4} />

      <AnimatedCircle cx={24} cy={50} r={10} fill={colors.starDim} animatedProps={outsideProps} />
      <AnimatedCircle cx={298} cy={60} r={12} fill={colors.starDim} animatedProps={outsideProps} />
      <AnimatedCircle cx={286} cy={146} r={8} fill={colors.starDim} animatedProps={outsideProps} />
      <AnimatedCircle cx={22} cy={144} r={9} fill={colors.starDim} animatedProps={outsideProps} />

      <AnimatedLine x1={18} y1={95} x2={64} y2={95} stroke={colors.accent} strokeWidth={2} strokeDasharray="60 60" animatedProps={boundaryProps} />
      <AnimatedLine x1={256} y1={95} x2={302} y2={95} stroke={colors.success} strokeWidth={2} strokeDasharray="60 60" animatedProps={boundaryProps} />

      <AnimatedCircle cx={16} cy={95} r={6} fill={colors.accent} animatedProps={inDotProps} />
      <AnimatedCircle cx={304} cy={95} r={6} fill={colors.success} animatedProps={outDotProps} />
    </VisualFrame>
  );
}
