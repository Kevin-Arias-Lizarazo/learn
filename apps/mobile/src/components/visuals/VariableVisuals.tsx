import React from "react";
import Animated, { interpolate, useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Circle, Line, Rect, Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { dashArray, lineLength, roundedRectPerimeter } from "../../visuals/geometry";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedText = Animated.createAnimatedComponent(SvgText);

interface VisualProps {
  replayKey: number;
}

const VARIABLE_BOX_LENGTH = roundedRectPerimeter(100, 84, 16);
const ASSIGN_VAR_LENGTH = roundedRectPerimeter(108, 80, 14);
const ASSIGN_EXPR_LENGTH = roundedRectPerimeter(132, 86, 14);
const SWAP_ARROW_LENGTH = lineLength(248, 42, 68, 42);

/** Variable box: named box receives 5, later 9 replaces it. */
export function VariableBoxVisual({ replayKey }: VisualProps) {
  const story = useVisualStory(VISUAL_SPECS["variable-box"], replayKey);
  const { time, ambient } = story;

  const boxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 900);
    const done = windowProgress(time.value, 7100, 7600);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [VARIABLE_BOX_LENGTH, 0]),
      fillOpacity: 0.55 + pulse * 0.25
    };
  });
  const emptyProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 700, 1400) * (1 - windowProgress(time.value, 2600, 3200))
  }));
  const token5Props = useAnimatedProps(() => {
    const t = time.value;
    const drop = windowProgress(t, 1800, 3200);
    const leave = windowProgress(t, 3700, 4600);
    const cy = t < 3700 ? interpolate(drop, [0, 1], [8, 96]) : interpolate(leave, [0, 1], [96, 34]);
    const cx = 160 + leave * 32;
    return {
      cx,
      cy,
      opacity: interpolate(t, [1750, 1900, 4400, 4650], [0, 1, 1, 0])
    };
  });
  const text5Props = useAnimatedProps(() => {
    const t = time.value;
    const drop = windowProgress(t, 1800, 3200);
    const leave = windowProgress(t, 3700, 4600);
    const cy = t < 3700 ? interpolate(drop, [0, 1], [8, 96]) : interpolate(leave, [0, 1], [96, 34]);
    const cx = 160 + leave * 32;
    return {
      x: cx,
      y: cy + 5,
      opacity: interpolate(t, [1750, 1900, 4400, 4650], [0, 1, 1, 0])
    };
  });
  const token9Props = useAnimatedProps(() => {
    const t = time.value;
    const drop = windowProgress(t, 4400, 5700);
    return {
      cx: 160,
      cy: interpolate(drop, [0, 1], [8, 96]),
      opacity: interpolate(t, [4300, 4450], [0, 1])
    };
  });
  const text9Props = useAnimatedProps(() => {
    const t = time.value;
    const drop = windowProgress(t, 4400, 5700);
    return {
      x: 160,
      y: interpolate(drop, [0, 1], [8, 96]) + 5,
      opacity: interpolate(t, [4300, 4450], [0, 1])
    };
  });
  const ringProps = useAnimatedProps(() => {
    const beat3 = windowProgress(time.value, 5700, 6500);
    const done = windowProgress(time.value, 7100, 7600);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: Math.sin(beat3 * Math.PI) * 0.7 + done * (0.25 + pulse * 0.35),
      r: 42 + pulse * 6
    };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["variable-box"].label}>
      <SvgText x={160} y={24} fill={colors.primaryBright} fontSize={13} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        edad
      </SvgText>
      <AnimatedRect
        x={110}
        y={54}
        width={100}
        height={84}
        rx={16}
        fill={colors.surfaceRaised}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(VARIABLE_BOX_LENGTH)}
        animatedProps={boxProps}
      />
      <AnimatedCircle cx={160} cy={96} fill="none" stroke={colors.accent} strokeWidth={2} animatedProps={ringProps} />
      <AnimatedText
        x={160}
        y={104}
        fill={colors.textDim}
        fontSize={13}
        textAnchor="middle"
        animatedProps={emptyProps}
       fontFamily={svgFontFamily}>
        vacía
      </AnimatedText>

      <AnimatedCircle cx={160} cy={96} r={19} fill={colors.warning} animatedProps={token5Props} />
      <AnimatedText
        x={160}
        y={101}
        fill={colors.bg}
        fontSize={17}
        fontWeight="800"
        textAnchor="middle"
        animatedProps={text5Props}
       fontFamily={svgFontFamily}>
        5
      </AnimatedText>

      <AnimatedCircle cx={160} cy={96} r={19} fill={colors.accent} animatedProps={token9Props} />
      <AnimatedText
        x={160}
        y={101}
        fill={colors.bg}
        fontSize={17}
        fontWeight="800"
        textAnchor="middle"
        animatedProps={text9Props}
       fontFamily={svgFontFamily}>
        9
      </AnimatedText>
    </VisualStoryFrame>
  );
}

/** Assignment update: compute the right side, then overwrite the left variable. */
export function AssignmentUpdateVisual({ replayKey }: VisualProps) {
  const story = useVisualStory(VISUAL_SPECS["assignment-update"], replayKey);
  const { time, ambient } = story;

  const boxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 900);
    const done = windowProgress(time.value, 7300, 7800);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [ASSIGN_VAR_LENGTH, 0]),
      fillOpacity: 0.55 + pulse * 0.25
    };
  });
  const exprProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 3600, 4300),
    strokeDashoffset: interpolate(windowProgress(time.value, 3600, 4500), [0, 1], [ASSIGN_EXPR_LENGTH, 0])
  }));
  const oldValueProps = useAnimatedProps(() => {
    const t = time.value;
    const overwrite = windowProgress(t, 5800, 6600);
    return {
      opacity: interpolate(t, [300, 900, 5900, 6500], [0, 1, 1, 0]),
      x: 88 + overwrite * 10,
      y: 150 - overwrite * 4
    };
  });
  const newValueProps = useAnimatedProps(() => {
    const t = time.value;
    const land = windowProgress(t, 6600, 7200);
    return {
      opacity: interpolate(t, [6500, 6750], [0, 1]),
      x: interpolate(land, [0, 1], [96, 88]),
      y: interpolate(land, [0, 1], [146, 150])
    };
  });
  const sevenProps = useAnimatedProps(() => {
    const t = time.value;
    const show = windowProgress(t, 3900, 4400);
    const keep = 1 - windowProgress(t, 4900, 5400);
    return {
      x: 208,
      y: 134,
      opacity: show * keep
    };
  });
  const threeProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 4000, 4600);
    return { x: 246, y: 134, opacity: p };
  });
  const resultProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 4700, 5400);
    const travel = windowProgress(time.value, 5800, 6800);
    return {
      x: interpolate(travel, [0, 1], [226, 88]),
      y: interpolate(travel, [0, 1], [158, 150]) - Math.sin(travel * Math.PI) * 18,
      opacity: interpolate(time.value, [4650, 4900, 7200, 7300], [0, 1, 1, 0]) * p
    };
  });
  const exprHighlightProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 3800, 5800);
    return { opacity: p > 0 && p < 1 ? 0.45 + 0.4 * Math.sin(p * Math.PI) : 0 };
  });
  const arrowProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 800, 1600);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [SWAP_ARROW_LENGTH, 0]) };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["assignment-update"].label}>
      <SvgText x={160} y={26} fill={colors.textSoft} fontSize={13} fontWeight="700" textAnchor="middle" fontFamily={svgFontFamily}>
        total ← total + 3
      </SvgText>
      <AnimatedRect
        x={34}
        y={98}
        width={108}
        height={80}
        rx={14}
        fill={colors.surfaceRaised}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(ASSIGN_VAR_LENGTH)}
        animatedProps={boxProps}
      />
      <SvgText x={88} y={116} fill={colors.primaryBright} fontSize={11} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        total
      </SvgText>
      <AnimatedText
        x={88}
        y={150}
        fill={colors.text}
        fontSize={20}
        fontWeight="800"
        textAnchor="middle"
        animatedProps={oldValueProps}
       fontFamily={svgFontFamily}>
        7
      </AnimatedText>
      <AnimatedText
        x={88}
        y={150}
        fill={colors.success}
        fontSize={22}
        fontWeight="800"
        textAnchor="middle"
        animatedProps={newValueProps}
       fontFamily={svgFontFamily}>
        10
      </AnimatedText>

      <AnimatedRect
        x={168}
        y={96}
        width={132}
        height={86}
        rx={14}
        fill={colors.surface}
        stroke={colors.accent}
        strokeWidth={2}
        strokeDasharray={dashArray(ASSIGN_EXPR_LENGTH)}
        animatedProps={exprProps}
      />
      <SvgText x={234} y={112} fill={colors.accent} fontSize={11} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        lado derecho
      </SvgText>
      <AnimatedRect
        x={172}
        y={122}
        width={124}
        height={54}
        rx={10}
        fill={colors.accentDeep}
        animatedProps={exprHighlightProps}
      />
      <AnimatedText
        x={208}
        y={134}
        fill={colors.text}
        fontSize={17}
        fontWeight="700"
        textAnchor="middle"
        animatedProps={sevenProps}
       fontFamily={svgFontFamily}>
        7
      </AnimatedText>
      <AnimatedText
        x={246}
        y={134}
        fill={colors.text}
        fontSize={17}
        fontWeight="700"
        textAnchor="middle"
        animatedProps={threeProps}
       fontFamily={svgFontFamily}>
        + 3
      </AnimatedText>
      <AnimatedText
        x={226}
        y={136}
        fill={colors.success}
        fontSize={20}
        fontWeight="800"
        textAnchor="middle"
        animatedProps={resultProps}
       fontFamily={svgFontFamily}>
        10
      </AnimatedText>

      <AnimatedLine
        x1={248}
        y1={42}
        x2={68}
        y2={42}
        stroke={colors.warning}
        strokeWidth={2.5}
        strokeDasharray={dashArray(SWAP_ARROW_LENGTH)}
        animatedProps={arrowProps}
      />
    </VisualStoryFrame>
  );
}

/** Swap values with a helper: temp <- a, a <- b, b <- temp. */
export function SwapValuesVisual({ replayKey }: VisualProps) {
  const story = useVisualStory(VISUAL_SPECS["swap-values"], replayKey);
  const { time, ambient } = story;

  const boxProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 900)
  }));
  const glowProps = useAnimatedProps(() => {
    const done = windowProgress(time.value, 7500, 8000);
    const pulse = ambientPulse(ambient.value, done);
    return { opacity: done * (0.3 + pulse * 0.4) };
  });

  // Originals stay visible until their box is overwritten; copies travel.
  const a3Props = useAnimatedProps(() => ({
    opacity:
      windowProgress(time.value, 300, 900) *
      (1 - windowProgress(time.value, 5150, 5250))
  }));
  const a7Props = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5200, 5300)
  }));
  const b7Props = useAnimatedProps(() => ({
    opacity:
      windowProgress(time.value, 300, 900) *
      (1 - windowProgress(time.value, 7250, 7350))
  }));
  const b3Props = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 7300, 7400)
  }));
  const tempEmptyProps = useAnimatedProps(() => ({
    opacity:
      windowProgress(time.value, 1000, 1500) *
      (1 - windowProgress(time.value, 3150, 3250))
  }));
  const temp3Props = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 3200, 3300)
  }));

  const copyToTemp = useAnimatedProps(() => {
    const t = time.value;
    const travel = windowProgress(t, 2000, 3200);
    return {
      cx: interpolate(travel, [0, 1], [61, 259]),
      cy: 110 - Math.sin(travel * Math.PI) * 22,
      opacity: interpolate(t, [1950, 2100, 3100, 3300], [0, 1, 1, 0])
    };
  });
  const copyToTempText = useAnimatedProps(() => {
    const t = time.value;
    const travel = windowProgress(t, 2000, 3200);
    return {
      x: interpolate(travel, [0, 1], [61, 259]),
      y: 110 - Math.sin(travel * Math.PI) * 22 + 5,
      opacity: interpolate(t, [1950, 2100, 3100, 3300], [0, 1, 1, 0])
    };
  });
  const copyToA = useAnimatedProps(() => {
    const t = time.value;
    const travel = windowProgress(t, 4050, 5200);
    return {
      cx: interpolate(travel, [0, 1], [160, 61]),
      cy: 110 - Math.sin(travel * Math.PI) * 22,
      opacity: interpolate(t, [4000, 4150, 5100, 5300], [0, 1, 1, 0])
    };
  });
  const copyToAText = useAnimatedProps(() => {
    const t = time.value;
    const travel = windowProgress(t, 4050, 5200);
    return {
      x: interpolate(travel, [0, 1], [160, 61]),
      y: 110 - Math.sin(travel * Math.PI) * 22 + 5,
      opacity: interpolate(t, [4000, 4150, 5100, 5300], [0, 1, 1, 0])
    };
  });
  const copyToB = useAnimatedProps(() => {
    const t = time.value;
    const travel = windowProgress(t, 6050, 7300);
    return {
      cx: interpolate(travel, [0, 1], [259, 160]),
      cy: 110 - Math.sin(travel * Math.PI) * 22,
      opacity: interpolate(t, [6000, 6150, 7200, 7400], [0, 1, 1, 0])
    };
  });
  const copyToBText = useAnimatedProps(() => {
    const t = time.value;
    const travel = windowProgress(t, 6050, 7300);
    return {
      x: interpolate(travel, [0, 1], [259, 160]),
      y: 110 - Math.sin(travel * Math.PI) * 22 + 5,
      opacity: interpolate(t, [6000, 6150, 7200, 7400], [0, 1, 1, 0])
    };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["swap-values"].label}>
      <AnimatedRect x={20} y={40} width={280} height={112} rx={18} fill="none" stroke={colors.primaryBright} strokeWidth={1.5} animatedProps={glowProps} />

      {BOXES.map((box) => (
        <g key={box.name}>
          <AnimatedRect
            x={box.x}
            y={58}
            width={box.w}
            height={76}
            rx={14}
            fill={colors.surfaceRaised}
            stroke={box.color}
            strokeWidth={2.5}
            animatedProps={boxProps}
          />
          <SvgText x={box.x + box.w / 2} y={76} fill={box.color} fontSize={12} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
            {box.name}
          </SvgText>
        </g>
      ))}

      <AnimatedText x={259} y={110} fill={colors.textDim} fontSize={18} fontWeight="800" textAnchor="middle" animatedProps={tempEmptyProps} fontFamily={svgFontFamily}>
        vacía
      </AnimatedText>
      <AnimatedText x={61} y={110} fill={colors.text} fontSize={18} fontWeight="800" textAnchor="middle" animatedProps={a3Props} fontFamily={svgFontFamily}>
        3
      </AnimatedText>
      <AnimatedText x={61} y={110} fill={colors.success} fontSize={18} fontWeight="800" textAnchor="middle" animatedProps={a7Props} fontFamily={svgFontFamily}>
        7
      </AnimatedText>
      <AnimatedText x={160} y={110} fill={colors.text} fontSize={18} fontWeight="800" textAnchor="middle" animatedProps={b7Props} fontFamily={svgFontFamily}>
        7
      </AnimatedText>
      <AnimatedText x={160} y={110} fill={colors.success} fontSize={18} fontWeight="800" textAnchor="middle" animatedProps={b3Props} fontFamily={svgFontFamily}>
        3
      </AnimatedText>
      <AnimatedText x={259} y={110} fill={colors.text} fontSize={18} fontWeight="800" textAnchor="middle" animatedProps={temp3Props} fontFamily={svgFontFamily}>
        3
      </AnimatedText>

      <AnimatedCircle cx={61} cy={110} r={16} fill={colors.warning} animatedProps={copyToTemp} />
      <AnimatedText x={61} y={115} fill={colors.bg} fontSize={14} fontWeight="800" textAnchor="middle" animatedProps={copyToTempText} fontFamily={svgFontFamily}>
        3
      </AnimatedText>
      <AnimatedCircle cx={160} cy={110} r={16} fill={colors.accent} animatedProps={copyToA} />
      <AnimatedText x={160} y={115} fill={colors.bg} fontSize={14} fontWeight="800" textAnchor="middle" animatedProps={copyToAText} fontFamily={svgFontFamily}>
        7
      </AnimatedText>
      <AnimatedCircle cx={259} cy={110} r={16} fill={colors.warning} animatedProps={copyToB} />
      <AnimatedText x={259} y={115} fill={colors.bg} fontSize={14} fontWeight="800" textAnchor="middle" animatedProps={copyToBText} fontFamily={svgFontFamily}>
        3
      </AnimatedText>

      <FinalCaption time={time} />
    </VisualStoryFrame>
  );
}

function FinalCaption({ time }: { time: SharedValue<number> }) {
  const props = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 7500, 7900)
  }));
  return (
    <AnimatedText
      x={160}
      y={172}
      fill={colors.textMuted}
      fontSize={11}
      textAnchor="middle"
      animatedProps={props}
      fontFamily={svgFontFamily}>
      a = 7 · b = 3 · temp = 3
    </AnimatedText>
  );
}

const BOXES = [
  { name: "a", x: 22, w: 78, color: colors.planetA },
  { name: "b", x: 121, w: 78, color: colors.planetB },
  { name: "temp", x: 220, w: 78, color: colors.warning }
] as const;
