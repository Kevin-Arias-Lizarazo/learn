import React, { useEffect } from "react";
import Animated, { interpolate, useAnimatedProps, useReducedMotion, useSharedValue, withDelay, withSpring } from "react-native-reanimated";
import { Circle, Line, Rect } from "react-native-svg";
import { colors, motion } from "../../theme";
import { useVisualProgress } from "./motion";
import { VisualFrame } from "./VisualFrame";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedRect = Animated.createAnimatedComponent(Rect);

const PARTS = [
  { cx: 68, cy: 46, color: colors.planetA },
  { cx: 252, cy: 46, color: colors.planetB },
  { cx: 68, cy: 144, color: colors.planetC },
  { cx: 252, cy: 144, color: colors.planetD }
] as const;

interface Props {
  replayKey: number;
}

/** Parts connect into a system: four nodes light up, lines draw, center frame pops. */
export function PartsToSystemVisual({ replayKey }: Props) {
  const reduced = useReducedMotion();
  const lines = useVisualProgress(replayKey, reduced, 520, 180);
  const frame = useVisualProgress(replayKey, reduced, 420, 520, true);
  const core = useVisualProgress(replayKey, reduced, 380, 640, true);

  const lineProps = useAnimatedProps(() => ({
    opacity: lines.value,
    strokeDashoffset: interpolate(lines.value, [0, 1], [160, 0])
  }));

  const frameProps = useAnimatedProps(() => ({
    opacity: frame.value,
    strokeDashoffset: interpolate(frame.value, [0, 1], [360, 0])
  }));

  const coreProps = useAnimatedProps(() => ({
    opacity: core.value,
    r: interpolate(core.value, [0, 1], [0, 18])
  }));

  return (
    <VisualFrame label="Diagrama: varias partes se conectan entre sí y forman un sistema con un objetivo común">
      {PARTS.map((part, index) => (
        <AnimatedLine
          key={`line-${index}`}
          x1={part.cx}
          y1={part.cy}
          x2={160}
          y2={95}
          stroke={colors.border}
          strokeWidth={2}
          strokeDasharray="160 160"
          animatedProps={lineProps}
        />
      ))}
      {PARTS.map((part, index) => (
        <PartNode
          key={`part-${index}`}
          cx={part.cx}
          cy={part.cy}
          color={part.color}
          replayKey={replayKey}
          reduced={reduced}
          delay={index * 90}
        />
      ))}
      <AnimatedRect
        x={104}
        y={59}
        width={112}
        height={72}
        rx={22}
        fill={colors.surface}
        fillOpacity={0.85}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray="360 360"
        animatedProps={frameProps}
      />
      <AnimatedCircle cx={160} cy={95} fill={colors.accent} opacity={0.9} animatedProps={coreProps} />
      <Circle cx={160} cy={95} r={28} fill="none" stroke={colors.accent} strokeWidth={1.5} opacity={0.35} />
    </VisualFrame>
  );
}

function PartNode({
  cx,
  cy,
  color,
  replayKey,
  reduced,
  delay
}: {
  cx: number;
  cy: number;
  color: string;
  replayKey: number;
  reduced: boolean;
  delay: number;
}) {
  const pop = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    if (reduced) {
      pop.value = 1;
      return;
    }
    pop.value = 0;
    pop.value = withDelay(delay, withSpring(1, { ...motion.spring.bouncy, damping: 10 }));
  }, [replayKey, reduced, pop, delay]);
  const props = useAnimatedProps(() => ({
    r: interpolate(pop.value, [0, 1], [0, 15]),
    opacity: pop.value
  }));
  return (
    <>
      <AnimatedCircle cx={cx} cy={cy} fill={color} animatedProps={props} />
      <Circle cx={cx} cy={cy} r={22} fill="none" stroke={color} strokeWidth={1.2} opacity={0.35} />
    </>
  );
}
