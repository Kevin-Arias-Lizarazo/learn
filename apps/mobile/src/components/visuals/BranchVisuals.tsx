import React from "react";
import Animated, { interpolate, useAnimatedProps } from "react-native-reanimated";
import { Circle, Line, Rect, Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { dashArray, roundedRectPerimeter } from "../../visuals/geometry";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedText = Animated.createAnimatedComponent(SvgText);

interface VisualProps {
  replayKey: number;
}

const COND_LENGTH = roundedRectPerimeter(112, 44, 14);
const BRANCH_LENGTH = roundedRectPerimeter(112, 54, 14);

/** Condition branch: evaluates n > 10, sends 12 down SÍ and 4 down NO. */
export function ConditionBranchVisual({ replayKey }: VisualProps) {
  const story = useVisualStory(VISUAL_SPECS["condition-branch"], replayKey);
  const { time, ambient } = story;

  const condProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 1100);
    const done = windowProgress(time.value, 7700, 8200);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [COND_LENGTH, 0]),
      fillOpacity: 0.55 + pulse * 0.25
    };
  });
  const pathProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 900, 1900)
  }));
  const siProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1800, 2400);
    const active = windowProgress(time.value, 2200, 3600);
    const done = windowProgress(time.value, 7700, 8200);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [BRANCH_LENGTH, 0]),
      fillOpacity: 0.45 + Math.sin(active * Math.PI) * 0.35 + done * pulse * 0.25
    };
  });
  const noProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1800, 2400);
    const active = windowProgress(time.value, 4300, 5700);
    const done = windowProgress(time.value, 7700, 8200);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [BRANCH_LENGTH, 0]),
      fillOpacity: 0.45 + Math.sin(active * Math.PI) * 0.35 + done * (1 - pulse) * 0.25
    };
  });
  const token12 = useAnimatedProps(() => {
    const t = time.value;
    const travel = windowProgress(t, 2200, 3400);
    return {
      cx: interpolate(travel, [0, 1], [160, 80]),
      cy: interpolate(travel, [0, 1], [40, 140]),
      opacity: interpolate(t, [1900, 2150, 3300, 3650], [0, 1, 1, 0])
    };
  });
  const token12Text = useAnimatedProps(() => {
    const t = time.value;
    const travel = windowProgress(t, 2200, 3400);
    return {
      x: interpolate(travel, [0, 1], [160, 80]),
      y: interpolate(travel, [0, 1], [40, 140]) + 5,
      opacity: interpolate(t, [1900, 2150, 3300, 3650], [0, 1, 1, 0])
    };
  });
  const token4 = useAnimatedProps(() => {
    const t = time.value;
    const travel = windowProgress(t, 4300, 5500);
    return {
      cx: interpolate(travel, [0, 1], [160, 240]),
      cy: interpolate(travel, [0, 1], [40, 140]),
      opacity: interpolate(t, [4000, 4250, 5400, 5750], [0, 1, 1, 0])
    };
  });
  const token4Text = useAnimatedProps(() => {
    const t = time.value;
    const travel = windowProgress(t, 4300, 5500);
    return {
      x: interpolate(travel, [0, 1], [160, 240]),
      y: interpolate(travel, [0, 1], [40, 140]) + 5,
      opacity: interpolate(t, [4000, 4250, 5400, 5750], [0, 1, 1, 0])
    };
  });
  const badgeProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 6200, 6900)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["condition-branch"].label}>
      <AnimatedRect
        x={104}
        y={18}
        width={112}
        height={44}
        rx={14}
        fill={colors.primaryDeep}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(COND_LENGTH)}
        animatedProps={condProps}
      />
      <SvgText x={160} y={45} fill={colors.text} fontSize={14} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        n &gt; 10
      </SvgText>

      <AnimatedLine x1={132} y1={62} x2={80} y2={118} stroke={colors.success} strokeWidth={2.5} animatedProps={pathProps} />
      <AnimatedLine x1={188} y1={62} x2={240} y2={118} stroke={colors.accent} strokeWidth={2.5} animatedProps={pathProps} />

      <AnimatedRect
        x={24}
        y={118}
        width={112}
        height={54}
        rx={14}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2.5}
        strokeDasharray={dashArray(BRANCH_LENGTH)}
        animatedProps={siProps}
      />
      <SvgText x={80} y={140} fill={colors.success} fontSize={14} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        SÍ
      </SvgText>
      <SvgText x={80} y={158} fill={colors.textSoft} fontSize={10} textAnchor="middle" fontFamily={svgFontFamily}>
        camino verdadero
      </SvgText>

      <AnimatedRect
        x={184}
        y={118}
        width={112}
        height={54}
        rx={14}
        fill={colors.surfaceRaised}
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(BRANCH_LENGTH)}
        animatedProps={noProps}
      />
      <SvgText x={240} y={140} fill={colors.accent} fontSize={14} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        NO
      </SvgText>
      <SvgText x={240} y={158} fill={colors.textSoft} fontSize={10} textAnchor="middle" fontFamily={svgFontFamily}>
        camino falso
      </SvgText>

      <AnimatedCircle cx={160} cy={40} r={15} fill={colors.warning} animatedProps={token12} />
      <AnimatedText x={160} y={45} fill={colors.bg} fontSize={13} fontWeight="800" textAnchor="middle" animatedProps={token12Text} fontFamily={svgFontFamily}>
        12
      </AnimatedText>
      <AnimatedCircle cx={160} cy={40} r={15} fill={colors.warning} animatedProps={token4} />
      <AnimatedText x={160} y={45} fill={colors.bg} fontSize={13} fontWeight="800" textAnchor="middle" animatedProps={token4Text} fontFamily={svgFontFamily}>
        4
      </AnimatedText>

      <AnimatedText x={160} y={186} fill={colors.primaryBright} fontSize={11} fontWeight="700" textAnchor="middle" animatedProps={badgeProps} fontFamily={svgFontFamily}>
        En cada ejecución se toma un solo camino
      </AnimatedText>
    </VisualStoryFrame>
  );
}

const ROW1_PAIRS = [78, 124, 170] as const;
const ROW1_DOTS = ROW1_PAIRS.flatMap((x) => [x + 11, x + 27]);
const ROW2_PAIRS = [68, 112, 156, 200, 244] as const;
const ROW2_DOTS = ROW2_PAIRS.flatMap((x) => [x + 10, x + 26]);

/** Remainder: 7 ÷ 2 leaves 1, 10 ÷ 2 leaves 0, so 10 is even. */
export function RemainderVisual({ replayKey }: VisualProps) {
  const story = useVisualStory(VISUAL_SPECS["remainder"], replayKey);
  const { time, ambient } = story;

  const formulaProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 800)
  }));
  const row1LabelProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 1750, 2200)
  }));
  const row2LabelProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 3650, 4100)
  }));
  const leftoverRingProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 2800, 3500);
    const done = windowProgress(time.value, 7300, 7800);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      r: 11 + pulse * 3
    };
  });
  const leftoverLabelProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 2800, 3500)
  }));
  const evenProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5600, 6400)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["remainder"].label}>
      <AnimatedText x={160} y={22} fill={colors.primaryBright} fontSize={12} fontWeight="800" textAnchor="middle" animatedProps={formulaProps} fontFamily={svgFontFamily}>
        resto = a MOD b
      </AnimatedText>

      <AnimatedText x={16} y={54} fill={colors.textSoft} fontSize={11} fontWeight="700" animatedProps={row1LabelProps} fontFamily={svgFontFamily}>
        7 ÷ 2
      </AnimatedText>
      {ROW1_PAIRS.map((x, index) => (
        <Rect key={`pair1-${index}`} x={x} y={62} width={38} height={22} rx={8} fill="none" stroke={colors.borderSoft} strokeWidth={1.2} opacity={0.75} />
      ))}
      {ROW1_DOTS.map((x, index) => (
        <RemainderDot key={`r1-${index}`} x={x} y={73} radius={6} start={1900 + index * 160} time={time} color={colors.planetA} />
      ))}
      <RemainderDot x={230} y={73} radius={6} start={2760} time={time} color={colors.warning} />
      <AnimatedCircle cx={230} cy={73} fill="none" stroke={colors.warning} strokeWidth={2.5} animatedProps={leftoverRingProps} />
      <AnimatedText x={250} y={77} fill={colors.warning} fontSize={10} fontWeight="800" animatedProps={leftoverLabelProps} fontFamily={svgFontFamily}>
        sobra 1
      </AnimatedText>
      <AnimatedText x={16} y={98} fill={colors.textSoft} fontSize={10} fontWeight="700" animatedProps={row1LabelProps} fontFamily={svgFontFamily}>
        7 ÷ 2 da 3 y sobra 1
      </AnimatedText>
      <Line x1={16} y1={108} x2={304} y2={108} stroke={colors.borderSoft} strokeWidth={1} opacity={0.4} />

      <AnimatedText x={16} y={122} fill={colors.textSoft} fontSize={11} fontWeight="700" animatedProps={row2LabelProps} fontFamily={svgFontFamily}>
        10 ÷ 2
      </AnimatedText>
      {ROW2_PAIRS.map((x, index) => (
        <Rect key={`pair2-${index}`} x={x} y={130} width={36} height={22} rx={8} fill="none" stroke={colors.borderSoft} strokeWidth={1.2} opacity={0.75} />
      ))}
      {ROW2_DOTS.map((x, index) => (
        <RemainderDot key={`r2-${index}`} x={x} y={141} radius={5.5} start={3800 + index * 150} time={time} color={colors.planetB} />
      ))}
      <AnimatedText x={16} y={166} fill={colors.textSoft} fontSize={10} fontWeight="700" animatedProps={row2LabelProps} fontFamily={svgFontFamily}>
        10 ÷ 2 da 5 y sobra 0
      </AnimatedText>

      <AnimatedText x={160} y={182} fill={colors.success} fontSize={10} fontWeight="800" textAnchor="middle" animatedProps={evenProps} fontFamily={svgFontFamily}>
        resto 0 ⇒ 10 es par ✓
      </AnimatedText>
    </VisualStoryFrame>
  );
}

function RemainderDot({
  x,
  y,
  radius,
  start,
  time,
  color
}: {
  x: number;
  y: number;
  radius: number;
  start: number;
  time: ReturnType<typeof useVisualStory>["time"];
  color: string;
}) {
  const props = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, start + 360);
    return { opacity: p, r: interpolate(p, [0, 1], [0, radius]) };
  });
  return <AnimatedCircle cx={x} cy={y} fill={color} animatedProps={props} />;
}
