import React from "react";
import Animated, { interpolate, useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Circle, Line, Rect } from "react-native-svg";
import { colors } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { dashArray, lineLength, roundedRectPerimeter } from "../../visuals/geometry";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedRect = Animated.createAnimatedComponent(Rect);

const PARTS = [
  { cx: 68, cy: 46, color: colors.planetA },
  { cx: 252, cy: 46, color: colors.planetB },
  { cx: 68, cy: 144, color: colors.planetC },
  { cx: 252, cy: 144, color: colors.planetD }
] as const;

const FRAME_LENGTH = roundedRectPerimeter(112, 72, 22);

interface Props {
  replayKey: number;
}

/** Four parts appear, each works, lines connect them, then the system forms. */
export function PartsToSystemVisual({ replayKey }: Props) {
  const story = useVisualStory(VISUAL_SPECS["parts-to-system"], replayKey);
  const { time, ambient } = story;

  const frameProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 5300, 6200);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [FRAME_LENGTH, 0]) };
  });
  const coreProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 6000, 6900);
    return { opacity: p, r: interpolate(p, [0, 1], [0, 18]) };
  });
  const haloProps = useAnimatedProps(() => {
    const t = time.value;
    const done = windowProgress(t, 6500, 7000);
    const pulse = ambientPulse(ambient.value, done);
    return {
      r: 28 + pulse * 6,
      opacity: 0.25 + pulse * 0.35
    };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["parts-to-system"].label}>
      {PARTS.map((part, index) => (
        <ConnectLine key={`line-${index}`} index={index} part={part} time={time} />
      ))}
      {PARTS.map((part, index) => (
        <PartNode
          key={`part-${index}`}
          index={index}
          cx={part.cx}
          cy={part.cy}
          color={part.color}
          time={time}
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
        strokeDasharray={dashArray(FRAME_LENGTH)}
        animatedProps={frameProps}
      />
      <AnimatedCircle cx={160} cy={95} fill={colors.accent} animatedProps={coreProps} />
      <AnimatedCircle
        cx={160}
        cy={95}
        fill="none"
        stroke={colors.accent}
        strokeWidth={1.5}
        animatedProps={haloProps}
      />
    </VisualStoryFrame>
  );
}

function ConnectLine({
  part,
  time,
  index
}: {
  part: (typeof PARTS)[number];
  time: SharedValue<number>;
  index: number;
}) {
  const length = lineLength(part.cx, part.cy, 160, 95);
  const props = useAnimatedProps(() => {
    const p = windowProgress(time.value, 3500 + index * 60, 5200 + index * 60);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [length, 0])
    };
  });
  return (
    <AnimatedLine
      x1={part.cx}
      y1={part.cy}
      x2={160}
      y2={95}
      stroke={colors.border}
      strokeWidth={2}
      strokeDasharray={dashArray(length)}
      animatedProps={props}
    />
  );
}

function PartNode({
  cx,
  cy,
  color,
  time,
  index
}: {
  cx: number;
  cy: number;
  color: string;
  time: SharedValue<number>;
  index: number;
}) {
  const dotProps = useAnimatedProps(() => {
    const appear = windowProgress(time.value, index * 220, index * 220 + 520);
    const work = windowProgress(time.value, 1700 + index * 180, 1900 + index * 180);
    return {
      r: interpolate(appear, [0, 1], [0, 14]) + work * 1.5,
      opacity: appear
    };
  });
  const ringProps = useAnimatedProps(() => {
    const t = time.value;
    const p = windowProgress(t, 1700 + index * 160, 2900 + index * 160);
    const wave = Math.sin(p * Math.PI);
    return {
      r: interpolate(p, [0, 1], [14, 30]),
      opacity: p > 0 && p < 1 ? wave * 0.55 : 0
    };
  });
  return (
    <>
      <AnimatedCircle cx={cx} cy={cy} fill={color} animatedProps={dotProps} />
      <AnimatedCircle
        cx={cx}
        cy={cy}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        animatedProps={ringProps}
      />
    </>
  );
}
