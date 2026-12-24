import React from "react";
import Animated, { interpolate, useAnimatedProps } from "react-native-reanimated";
import { Circle, Line, Rect, Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { ambientDrift, ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedText = Animated.createAnimatedComponent(SvgText);

interface VisualProps {
  replayKey: number;
}

/** Algorithm: ordered steps revealed, then executed one by one in order. */
export function AlgorithmStepsVisual({ replayKey }: VisualProps) {
  const story = useVisualStory(VISUAL_SPECS["algorithm-steps"], replayKey);
  const { time, ambient } = story;

  const boxProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 900)
  }));
  const arrowProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 350, 1400);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [26, 0]) };
  });
  const tokenProps = useAnimatedProps(() => {
    const done = windowProgress(time.value, 6500, 7000);
    const drift = ambientDrift(ambient.value, done);
    return {
      cy: 48 + drift * 42,
      opacity: done * 0.75
    };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["algorithm-steps"].label}>
      <SvgText x={160} y={20} fill={colors.primaryBright} fontSize={11} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        ALGORITMO
      </SvgText>
      {STEPS.map((step, index) => (
        <g key={step.label}>
          <AnimatedRect
            x={76}
            y={step.y}
            width={168}
            height={42}
            rx={12}
            fill={colors.surfaceRaised}
            stroke={colors.border}
            strokeWidth={2}
            animatedProps={boxProps}
          />
          <SvgText
            x={84}
            y={step.y + 26}
            fill={colors.text}
            fontSize={10}
            fontWeight="700"
            fontFamily={svgFontFamily}>
            {index + 1}. {step.label}
          </SvgText>
          <StepFocus index={index} y={step.y} time={time} />
          <StepCheck index={index} y={step.y} time={time} />
        </g>
      ))}
      {STEPS.slice(0, 2).map((step, index) => (
        <AnimatedLine
          key={`arrow-${index}`}
          x1={160}
          y1={step.y + 42}
          x2={160}
          y2={step.y + 52}
          stroke={colors.accent}
          strokeWidth={2.5}
          strokeDasharray="26 26"
          animatedProps={arrowProps}
        />
      ))}
      <AnimatedCircle cx={258} cy={48} r={5} fill={colors.accent} animatedProps={tokenProps} />
    </VisualStoryFrame>
  );
}

const STEPS = [
  { label: "Calentar el agua", y: 30, beatStart: 1700, beatEnd: 3450 },
  { label: "Poner la yerba", y: 78, beatStart: 3450, beatEnd: 5200 },
  { label: "Cebar el mate", y: 126, beatStart: 5200, beatEnd: 7000 }
] as const;

function StepFocus({
  index,
  y,
  time
}: {
  index: number;
  y: number;
  time: ReturnType<typeof useVisualStory>["time"];
}) {
  const props = useAnimatedProps(() => {
    const step = STEPS[index];
    if (!step) return { opacity: 0 };
    const p = windowProgress(time.value, step.beatStart, step.beatEnd);
    return {
      opacity: p > 0 && p < 1 ? 0.55 + 0.45 * Math.sin(p * Math.PI) : p >= 1 ? 0.15 : 0
    };
  });
  return (
    <AnimatedRect
      x={72}
      y={y - 4}
      width={176}
      height={50}
      rx={15}
      fill="none"
      stroke={colors.primaryBright}
      strokeWidth={2.5}
      animatedProps={props}
    />
  );
}

function StepCheck({
  index,
  y,
  time
}: {
  index: number;
  y: number;
  time: ReturnType<typeof useVisualStory>["time"];
}) {
  const props = useAnimatedProps(() => {
    const step = STEPS[index];
    if (!step) return { opacity: 0, r: 0 };
    // Each check pops when that step finishes executing.
    const appear = windowProgress(time.value, step.beatStart + 900, step.beatStart + 1500);
    return { opacity: appear, r: interpolate(appear, [0, 1], [0, 10]) };
  });
  return (
    <>
      <AnimatedCircle cx={226} cy={y + 21} fill={colors.success} animatedProps={props} />
      <SvgText x={226} y={y + 25} fill={colors.bg} fontSize={10} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        ✓
      </SvgText>
    </>
  );
}

/** Screen output: INICIO, ESCRIBIR "Hola" and FIN; the screen shows Hola. */
export function ScreenOutputVisual({ replayKey }: VisualProps) {
  const story = useVisualStory(VISUAL_SPECS["screen-output"], replayKey);
  const { time, ambient } = story;

  const codeProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 700),
    strokeDashoffset: interpolate(windowProgress(time.value, 0, 900), [0, 1], [464, 0])
  }));
  const inicioFocusProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 200, 1500);
    return { opacity: p > 0 && p < 1 ? Math.sin(p * Math.PI) * 0.6 : 0 };
  });
  const escribirFocusProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1750, 3100);
    return { opacity: p > 0 && p < 1 ? Math.sin(p * Math.PI) * 0.75 : 0 };
  });
  const finFocusProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 5200, 6400);
    return { opacity: p > 0 && p < 1 ? Math.sin(p * Math.PI) * 0.6 : 0 };
  });
  const arrowProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1600, 2700);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [90, 0]) };
  });
  const tokenProps = useAnimatedProps(() => {
    const t = time.value;
    return {
      cx: interpolate(windowProgress(t, 1700, 3100), [0, 1], [148, 228]),
      cy: 82,
      opacity: interpolate(t, [1500, 1700, 2900, 3200], [0, 1, 1, 0])
    };
  });
  const screenProps = useAnimatedProps(() => {
    const visible = windowProgress(time.value, 3200, 3800);
    const done = windowProgress(time.value, 6400, 6800);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: visible,
      strokeDashoffset: interpolate(visible, [0, 1], [392, 0]),
      fillOpacity: 0.6 + pulse * 0.3
    };
  });
  const resultProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 3300, 4200)
  }));
  const underlineProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 5000, 6200);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [44, 0]) };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["screen-output"].label}>
      <AnimatedRect
        x={16}
        y={34}
        width={132}
        height={98}
        rx={14}
        fill={colors.surface}
        stroke={colors.border}
        strokeWidth={2}
        strokeDasharray="464 464"
        animatedProps={codeProps}
      />
      <AnimatedRect x={24} y={45} width={116} height={18} rx={6} fill={colors.primaryDeep} animatedProps={inicioFocusProps} />
      <AnimatedRect x={24} y={69} width={116} height={18} rx={6} fill={colors.primaryDeep} animatedProps={escribirFocusProps} />
      <AnimatedRect x={24} y={93} width={116} height={18} rx={6} fill={colors.primaryDeep} animatedProps={finFocusProps} />
      <SvgText x={28} y={58} fill={colors.success} fontSize={11} fontWeight="700" fontFamily={svgFontFamily}>
        INICIO
      </SvgText>
      <SvgText x={28} y={82} fill={colors.accent} fontSize={11} fontWeight="700" fontFamily={svgFontFamily}>
        ESCRIBIR "Hola"
      </SvgText>
      <SvgText x={28} y={106} fill={colors.primaryBright} fontSize={11} fontWeight="700" fontFamily={svgFontFamily}>
        FIN
      </SvgText>
      <AnimatedLine
        x1={154}
        y1={82}
        x2={200}
        y2={82}
        stroke={colors.accent}
        strokeWidth={3}
        strokeDasharray="90 90"
        animatedProps={arrowProps}
      />
      <AnimatedCircle cx={148} cy={82} r={7} fill={colors.accent} animatedProps={tokenProps} />

      <AnimatedRect
        x={204}
        y={46}
        width={100}
        height={94}
        rx={14}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2.5}
        strokeDasharray="392 392"
        animatedProps={screenProps}
      />
      <AnimatedText
        x={254}
        y={104}
        fill={colors.text}
        fontSize={24}
        fontWeight="800"
        textAnchor="middle"
        animatedProps={resultProps}
        fontFamily={svgFontFamily}>
        Hola
      </AnimatedText>
      <AnimatedLine
        x1={232}
        y1={122}
        x2={276}
        y2={122}
        stroke={colors.success}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeDasharray="44 44"
        animatedProps={underlineProps}
      />
    </VisualStoryFrame>
  );
}
