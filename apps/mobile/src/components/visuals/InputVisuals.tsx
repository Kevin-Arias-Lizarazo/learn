import React from "react";
import Animated, { interpolate, useAnimatedProps } from "react-native-reanimated";
import { Circle, Line, Rect, Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { dashArray, lineLength, roundedRectPerimeter } from "../../visuals/geometry";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedText = Animated.createAnimatedComponent(SvgText);
const AnimatedLine = Animated.createAnimatedComponent(Line);

interface VisualProps {
  replayKey: number;
}

const KEYS = [
  "1", "2", "3",
  "4", "5", "6",
  "7", "8", "9"
] as const;

const LEER_LENGTH = roundedRectPerimeter(76, 34, 12);
const DATO_LENGTH = roundedRectPerimeter(78, 88, 14);
const USED_LENGTH = lineLength(257, 144, 257, 160);
const BADGE_LENGTH = roundedRectPerimeter(112, 38, 12);
const CARD_LENGTH = roundedRectPerimeter(124, 86, 14);
const FALSE_MARK_LENGTH = lineLength(64, 110, 80, 126);
const TRUE_MARK_1_LENGTH = lineLength(218, 122, 230, 134);
const TRUE_MARK_2_LENGTH = lineLength(230, 134, 252, 110);
const DECISION_LENGTH = roundedRectPerimeter(132, 22, 8);

/** Keyboard input: user types, LEER captures the value, variable keeps it. */
export function KeyboardInputVisual({ replayKey }: VisualProps) {
  const story = useVisualStory(VISUAL_SPECS["keyboard-input"], replayKey);
  const { time, ambient } = story;

  const keyProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 600)
  }));
  const leerProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 900, 1500),
    strokeDashoffset: interpolate(windowProgress(time.value, 900, 1700), [0, 1], [LEER_LENGTH, 0])
  }));
  const boxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 900);
    const done = windowProgress(time.value, 7000, 7400);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [DATO_LENGTH, 0]),
      fillOpacity: 0.55 + pulse * 0.25
    };
  });
  const tokenProps = useAnimatedProps(() => {
    const t = time.value;
    const appear = windowProgress(t, 900, 1400);
    const toLeer = windowProgress(t, 1800, 3000);
    const toBox = windowProgress(t, 3700, 5000);
    const cx = t < 1800 ? 48 : t < 3600 ? interpolate(toLeer, [0, 1], [48, 158]) : interpolate(toBox, [0, 1], [158, 257]);
    const cy = t < 1800 ? 144 : t < 3600 ? interpolate(toLeer, [0, 1], [144, 83]) : interpolate(toBox, [0, 1], [83, 96]);
    return {
      cx,
      cy,
      opacity: appear * interpolate(t, [5100, 5400], [1, 0])
    };
  });
  const tokenTextProps = useAnimatedProps(() => {
    const t = time.value;
    const appear = windowProgress(t, 900, 1400);
    const toLeer = windowProgress(t, 1800, 3000);
    const toBox = windowProgress(t, 3700, 5000);
    const cx = t < 1800 ? 48 : t < 3600 ? interpolate(toLeer, [0, 1], [48, 158]) : interpolate(toBox, [0, 1], [158, 257]);
    const cy = t < 1800 ? 144 : t < 3600 ? interpolate(toLeer, [0, 1], [144, 83]) : interpolate(toBox, [0, 1], [83, 96]);
    return {
      x: cx,
      y: cy + 5,
      opacity: appear * interpolate(t, [5100, 5400], [1, 0])
    };
  });
  const valueProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 4800, 5400)
  }));
  const usedProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 5500, 6400);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [USED_LENGTH, 0]) };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["keyboard-input"].label}>
      {KEYS.map((key, index) => {
        const col = index % 3;
        const row = Math.floor(index / 3);
        return (
          <g key={key}>
            <AnimatedRect
              x={22 + col * 26}
              y={112 + row * 20}
              width={22}
              height={16}
              rx={4}
              fill={colors.surfaceRaised}
              stroke={colors.border}
              strokeWidth={1.5}
              animatedProps={keyProps}
            />
            <SvgText
              x={33 + col * 26}
              y={124 + row * 20}
              fill={colors.textSoft}
              fontSize={10}
              fontWeight="700"
              textAnchor="middle"
             fontFamily={svgFontFamily}>
              {key}
            </SvgText>
          </g>
        );
      })}
      <KeyHighlight time={time} />

      <AnimatedRect
        x={120}
        y={66}
        width={76}
        height={34}
        rx={12}
        fill={colors.primaryDeep}
        stroke={colors.primaryBright}
        strokeWidth={2}
        strokeDasharray={dashArray(LEER_LENGTH)}
        animatedProps={leerProps}
      />
      <SvgText x={158} y={88} fill={colors.text} fontSize={12} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        LEER
      </SvgText>

      <AnimatedRect
        x={218}
        y={52}
        width={78}
        height={88}
        rx={14}
        fill={colors.surfaceRaised}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(DATO_LENGTH)}
        animatedProps={boxProps}
      />
      <SvgText x={257} y={70} fill={colors.primaryBright} fontSize={11} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        dato
      </SvgText>
      <AnimatedText x={257} y={112} fill={colors.text} fontSize={22} fontWeight="800" textAnchor="middle" animatedProps={valueProps} fontFamily={svgFontFamily}>
        7
      </AnimatedText>

      <AnimatedCircle cx={48} cy={144} r={16} fill={colors.warning} animatedProps={tokenProps} />
      <AnimatedText x={48} y={149} fill={colors.bg} fontSize={15} fontWeight="800" textAnchor="middle" animatedProps={tokenTextProps} fontFamily={svgFontFamily}>
        7
      </AnimatedText>

      <AnimatedLine
        x1={257}
        y1={144}
        x2={257}
        y2={160}
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(USED_LENGTH)}
        animatedProps={usedProps}
      />
      <SvgText x={257} y={174} fill={colors.textDim} fontSize={10} textAnchor="middle" fontFamily={svgFontFamily}>
        el programa lo usa
      </SvgText>
    </VisualStoryFrame>
  );
}

function KeyHighlight({ time }: { time: ReturnType<typeof useVisualStory>["time"] }) {
  const props = useAnimatedProps(() => {
    const p = windowProgress(time.value, 300, 900);
    const fade = 1 - windowProgress(time.value, 2600, 3200);
    return {
      opacity: p * fade
    };
  });
  return (
    <AnimatedRect
      x={22}
      y={152}
      width={22}
      height={16}
      rx={4}
      fill="none"
      stroke={colors.warning}
      strokeWidth={2.5}
      animatedProps={props}
    />
  );
}

/** True/false: a condition compares values and returns a boolean. */
export function TrueFalseVisual({ replayKey }: VisualProps) {
  const story = useVisualStory(VISUAL_SPECS["true-false"], replayKey);
  const { time, ambient } = story;

  const badgeProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 700),
    strokeDashoffset: interpolate(windowProgress(time.value, 0, 1000), [0, 1], [BADGE_LENGTH, 0])
  }));
  const falseCard = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 1750, 2300),
    strokeDashoffset: interpolate(windowProgress(time.value, 1750, 2600), [0, 1], [CARD_LENGTH, 0])
  }));
  const trueCard = useAnimatedProps(() => {
    const p = windowProgress(time.value, 3550, 4100);
    const done = windowProgress(time.value, 7000, 7400);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [CARD_LENGTH, 0]),
      fillOpacity: 0.5 + pulse * 0.35
    };
  });
  const falseMark = useAnimatedProps(() => {
    const p = windowProgress(time.value, 2000, 2700);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [FALSE_MARK_LENGTH, 0]) };
  });
  const trueMark1 = useAnimatedProps(() => {
    const p = windowProgress(time.value, 3900, 4700);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [TRUE_MARK_1_LENGTH, 0])
    };
  });
  const trueMark2 = useAnimatedProps(() => {
    const p = windowProgress(time.value, 3900, 4700);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [TRUE_MARK_2_LENGTH, 0])
    };
  });
  const decisionProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 5400, 6300);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [DECISION_LENGTH, 0]) };
  });
  const tokenProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 5800, 6900);
    return {
      cx: interpolate(p, [0, 1], [236, 268]),
      cy: interpolate(p, [0, 1], [100, 152]),
      opacity: interpolate(time.value, [5700, 5900, 6700, 7000], [0, 1, 1, 0])
    };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["true-false"].label}>
      <AnimatedRect
        x={104}
        y={14}
        width={112}
        height={38}
        rx={12}
        fill={colors.primaryDeep}
        stroke={colors.primaryBright}
        strokeWidth={2}
        strokeDasharray={dashArray(BADGE_LENGTH)}
        animatedProps={badgeProps}
      />
      <SvgText x={160} y={38} fill={colors.text} fontSize={13} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        ¿es verdad?
      </SvgText>

      <AnimatedRect
        x={24}
        y={72}
        width={124}
        height={86}
        rx={14}
        fill={colors.dangerSoft}
        stroke={colors.danger}
        strokeWidth={2}
        strokeDasharray={dashArray(CARD_LENGTH)}
        animatedProps={falseCard}
      />
      <SvgText x={86} y={98} fill={colors.text} fontSize={15} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        2 &gt; 5
      </SvgText>
      <AnimatedLine x1={64} y1={110} x2={80} y2={126} stroke={colors.danger} strokeWidth={3.5} strokeLinecap="round" strokeDasharray={dashArray(FALSE_MARK_LENGTH)} animatedProps={falseMark} />
      <AnimatedLine x1={80} y1={110} x2={64} y2={126} stroke={colors.danger} strokeWidth={3.5} strokeLinecap="round" strokeDasharray={dashArray(FALSE_MARK_LENGTH)} animatedProps={falseMark} />
      <SvgText x={86} y={144} fill={colors.danger} fontSize={12} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        FALSO
      </SvgText>

      <AnimatedRect
        x={172}
        y={72}
        width={124}
        height={86}
        rx={14}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2}
        strokeDasharray={dashArray(CARD_LENGTH)}
        animatedProps={trueCard}
      />
      <SvgText x={234} y={98} fill={colors.text} fontSize={15} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        5 &gt; 2
      </SvgText>
      <AnimatedLine x1={218} y1={122} x2={230} y2={134} stroke={colors.success} strokeWidth={3.5} strokeLinecap="round" strokeDasharray={dashArray(TRUE_MARK_1_LENGTH)} animatedProps={trueMark1} />
      <AnimatedLine x1={230} y1={134} x2={252} y2={110} stroke={colors.success} strokeWidth={3.5} strokeLinecap="round" strokeDasharray={dashArray(TRUE_MARK_2_LENGTH)} animatedProps={trueMark2} />
      <SvgText x={234} y={150} fill={colors.success} fontSize={12} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        VERDADERO
      </SvgText>

      <AnimatedRect
        x={94}
        y={160}
        width={132}
        height={22}
        rx={8}
        fill={colors.surfaceSoft}
        stroke={colors.accent}
        strokeWidth={1.5}
        strokeDasharray={dashArray(DECISION_LENGTH)}
        animatedProps={decisionProps}
      />
      <SvgText x={160} y={175} fill={colors.accent} fontSize={10} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        decide el programa
      </SvgText>
      <AnimatedCircle cx={236} cy={100} r={5} fill={colors.success} animatedProps={tokenProps} />
    </VisualStoryFrame>
  );
}
