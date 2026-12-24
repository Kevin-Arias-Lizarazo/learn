import React from "react";
import Animated, { interpolate, useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Circle, Line, Rect } from "react-native-svg";
import { colors } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { ambientDrift, ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedLine = Animated.createAnimatedComponent(Line);

interface Props {
  replayKey: number;
}

/** Order travels in, kitchen prepares it, steam rises, dish leaves, cycle repeats. */
export function InputProcessOutputVisual({ replayKey }: Props) {
  const story = useVisualStory(VISUAL_SPECS["input-process-output"], replayKey);
  const { time, ambient } = story;

  const inputProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 450)
  }));
  const outputProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 4900, 5500)
  }));
  const kitchenProps = useAnimatedProps(() => {
    const t = time.value;
    const appear = windowProgress(t, 900, 1800);
    const busy = windowProgress(t, 1500, 3100);
    const done = windowProgress(t, 7300, 7800);
    const pulse = ambientPulse(ambient.value, done);
    return {
      r: interpolate(appear, [0, 1], [0, 40]) + Math.sin(busy * Math.PI) * 4 + pulse * 3,
      opacity: appear
    };
  });
  const dishProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 5100, 6100);
    const done = windowProgress(time.value, 7300, 7800);
    const pulse = ambientPulse(ambient.value, done);
    return {
      r: interpolate(p, [0, 1], [0, 12]) + pulse * 1.5,
      opacity: p
    };
  });
  const tokenProps = useAnimatedProps(() => {
    const t = time.value;
    const inX = interpolate(windowProgress(t, 0, 1400), [0, 1], [6, 64]);
    const toKitchen = interpolate(windowProgress(t, 1500, 2700), [0, 1], [64, 158]);
    const toDish = interpolate(windowProgress(t, 4700, 5900), [0, 1], [162, 256]);
    const cx = t < 1500 ? inX : t < 3100 ? toKitchen : t < 4700 ? 160 : toDish;
    const opacity =
      interpolate(t, [0, 200, 2700, 3000, 4700, 4900, 5900, 6100], [0, 1, 1, 0, 0, 1, 1, 0]);
    return { cx, cy: 95, opacity };
  });
  const cycleProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 6300, 7500);
    return { opacity: Math.sin(p * Math.PI) * 0.7 };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["input-process-output"].label}>
      <Line x1={108} y1={95} x2={112} y2={95} stroke={colors.border} strokeWidth={2} />
      <Line x1={208} y1={95} x2={212} y2={95} stroke={colors.border} strokeWidth={2} />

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
      <Rect x={36} y={68} width={52} height={8} rx={4} fill={colors.textSoft} />
      <Rect x={36} y={84} width={36} height={8} rx={4} fill={colors.textMuted} />
      <Rect x={36} y={100} width={44} height={8} rx={4} fill={colors.textMuted} />

      <AnimatedCircle
        cx={160}
        cy={95}
        fill={colors.surface}
        stroke={colors.primaryBright}
        strokeWidth={3}
        animatedProps={kitchenProps}
      />
      <Circle cx={160} cy={95} r={18} fill="none" stroke={colors.primary} strokeWidth={2} opacity={0.7} />
      <Circle cx={160} cy={95} r={6} fill={colors.warning} opacity={0.9} />

      {[0, 1, 2].map((index) => (
        <SteamLine key={index} index={index} time={time} ambient={ambient} />
      ))}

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
      <Circle cx={258} cy={95} r={24} fill="none" stroke={colors.success} strokeWidth={2} opacity={0.6} />
      <AnimatedCircle cx={258} cy={95} fill={colors.success} opacity={0.35} animatedProps={dishProps} />
      <AnimatedCircle cx={258} cy={95} r={26} fill="none" stroke={colors.success} strokeWidth={2} animatedProps={cycleProps} />

      <AnimatedCircle cx={64} cy={95} r={8} fill={colors.warning} animatedProps={tokenProps} />
    </VisualStoryFrame>
  );
}

function SteamLine({
  index,
  time,
  ambient
}: {
  index: number;
  time: SharedValue<number>;
  ambient: SharedValue<number>;
}) {
  const props = useAnimatedProps(() => {
    const t = time.value;
    const rise = windowProgress(t, 3100 + index * 120, 4200 + index * 120);
    const done = windowProgress(t, 7300, 7800);
    const drift = ambientDrift(ambient.value, done) * 3;
    const baseY = 44;
    const lift = rise * 18 + drift;
    return {
      x1: 146 + index * 14,
      y1: baseY - lift,
      x2: 146 + index * 14,
      y2: baseY - 12 - lift,
      opacity: Math.min(1, rise) * (0.25 + 0.35 * Math.sin((rise + index * 0.2) * Math.PI)) * 0.9
    };
  });
  return (
    <AnimatedLine
      stroke={colors.textSoft}
      strokeWidth={2.2}
      strokeLinecap="round"
      animatedProps={props}
    />
  );
}
