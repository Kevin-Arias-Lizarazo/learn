import React from "react";
import Animated, { interpolate, useAnimatedProps, useReducedMotion } from "react-native-reanimated";
import { Circle, Rect } from "react-native-svg";
import { colors } from "../../theme";
import { useVisualProgress } from "./motion";
import { VisualFrame } from "./VisualFrame";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Props {
  replayKey: number;
}

/** Nested subsystems: system -> subsystems -> components, revealed from outside in. */
export function NestedSubsystemsVisual({ replayKey }: Props) {
  const reduced = useReducedMotion();
  const outer = useVisualProgress(replayKey, reduced, 480, 0);
  const middle = useVisualProgress(replayKey, reduced, 440, 220, true);
  const second = useVisualProgress(replayKey, reduced, 420, 360, true);
  const inner = useVisualProgress(replayKey, reduced, 360, 520, true);

  const outerProps = useAnimatedProps(() => ({
    opacity: outer.value,
    strokeDashoffset: interpolate(outer.value, [0, 1], [260, 0])
  }));
  const middleProps = useAnimatedProps(() => ({
    opacity: middle.value,
    strokeDashoffset: interpolate(middle.value, [0, 1], [220, 0])
  }));
  const secondProps = useAnimatedProps(() => ({
    opacity: second.value,
    strokeDashoffset: interpolate(second.value, [0, 1], [180, 0])
  }));
  const innerProps = useAnimatedProps(() => ({
    opacity: inner.value,
    r: interpolate(inner.value, [0, 1], [0, 7])
  }));

  return (
    <VisualFrame label="Diagrama: un sistema mayor contiene subsistemas y componentes anidados en niveles">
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
        strokeDasharray="360 360"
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
        strokeDasharray="280 280"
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
        strokeDasharray="240 240"
        animatedProps={secondProps}
      />
      <Rect x={82} y={70} width={84} height={54} rx={12} fill={colors.bgGlow} stroke={colors.border} strokeWidth={1.5} />
      <AnimatedCircle cx={124} cy={97} r={7} fill={colors.warning} animatedProps={innerProps} />
      <AnimatedCircle cx={241} cy={97} r={7} fill={colors.planetE} animatedProps={innerProps} />
      <Circle cx={241} cy={97} r={18} fill="none" stroke={colors.planetE} strokeWidth={1.2} opacity={0.35} />
    </VisualFrame>
  );
}
