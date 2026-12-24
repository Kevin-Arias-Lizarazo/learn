import React from "react";
import Animated, { interpolate, useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Rect, Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { dashArray, roundedRectPerimeter } from "../../visuals/geometry";
import {
  layoutBox,
  layoutText,
  VISUAL_LAYOUTS,
  type VisualBox,
  type VisualText
} from "../../visuals/layout";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedText = Animated.createAnimatedComponent(SvgText);

interface VisualProps {
  replayKey: number;
}

/** Arithmetic operators: two numbers pass through +, -, * and /. */
export function ArithmeticOperatorsVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["arithmetic-operators"];
  const story = useVisualStory(VISUAL_SPECS["arithmetic-operators"], replayKey);
  const { time, ambient } = story;

  const a = layoutText(layout, "a");
  const b = layoutText(layout, "b");
  const add = layoutText(layout, "add");
  const sub = layoutText(layout, "sub");
  const mul = layoutText(layout, "mul");
  const div = layoutText(layout, "div");
  const bottom = layoutText(layout, "bottom");

  const aProps = useAnimatedProps(() => ({ opacity: windowProgress(time.value, 0, 800) }));
  const bProps = useAnimatedProps(() => ({ opacity: windowProgress(time.value, 200, 1000) }));
  const bottomProps = useAnimatedProps(() => ({ opacity: windowProgress(time.value, 5400, 6200) }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["arithmetic-operators"].label}>
      <AnimatedText
        x={a.x}
        y={a.y}
        fontSize={a.fontSize}
        textAnchor={a.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        animatedProps={aProps}
        fontFamily={svgFontFamily}>
        {a.text}
      </AnimatedText>
      <AnimatedText
        x={b.x}
        y={b.y}
        fontSize={b.fontSize}
        textAnchor={b.anchor}
        fill={colors.accent}
        fontWeight="800"
        animatedProps={bProps}
        fontFamily={svgFontFamily}>
        {b.text}
      </AnimatedText>
      <OperatorBox
        visual="arithmetic-operators"
        boxId="opAdd"
        text={add}
        color={colors.success}
        fill={colors.successSoft}
        start={1700}
        end={2600}
        time={time}
        ambient={ambient}
      />
      <OperatorBox
        visual="arithmetic-operators"
        boxId="opSub"
        text={sub}
        color={colors.warning}
        fill={colors.surfaceRaised}
        start={2000}
        end={2900}
        time={time}
        ambient={ambient}
      />
      <OperatorBox
        visual="arithmetic-operators"
        boxId="opMul"
        text={mul}
        color={colors.planetA}
        fill={colors.surface}
        start={3500}
        end={4400}
        time={time}
        ambient={ambient}
      />
      <OperatorBox
        visual="arithmetic-operators"
        boxId="opDiv"
        text={div}
        color={colors.accent}
        fill={colors.surface}
        start={3800}
        end={4700}
        time={time}
        ambient={ambient}
      />
      <AnimatedText
        x={bottom.x}
        y={bottom.y}
        fontSize={bottom.fontSize}
        textAnchor={bottom.anchor}
        fill={colors.textMuted}
        fontWeight="700"
        animatedProps={bottomProps}
        fontFamily={svgFontFamily}>
        {bottom.text}
      </AnimatedText>
    </VisualStoryFrame>
  );
}

function OperatorBox({
  visual,
  boxId,
  text,
  color,
  fill,
  start,
  end,
  time,
  ambient
}: {
  visual: "arithmetic-operators";
  boxId: string;
  text: VisualText;
  color: string;
  fill: string;
  start: number;
  end: number;
  time: SharedValue<number>;
  ambient: SharedValue<number>;
}) {
  const layout = VISUAL_LAYOUTS[visual];
  const box: VisualBox = layoutBox(layout, boxId);
  const length = roundedRectPerimeter(box.w, box.h, 14);
  const rectProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, end);
    const done = windowProgress(time.value, 5400, 5900);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [length, 0]),
      fillOpacity: 0.5 + pulse * 0.25
    };
  });
  const textProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, start + (end - start) * 0.55, end + 150)
  }));
  return (
    <>
      <AnimatedRect
        x={box.x}
        y={box.y}
        width={box.w}
        height={box.h}
        rx={14}
        fill={fill}
        stroke={color}
        strokeWidth={2.5}
        strokeDasharray={dashArray(length)}
        animatedProps={rectProps}
      />
      <AnimatedText
        x={text.x}
        y={text.y}
        fontSize={text.fontSize}
        textAnchor={text.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={textProps}
        fontFamily={svgFontFamily}>
        {text.text}
      </AnimatedText>
    </>
  );
}

/** Operator precedence: 3 * 4 resolves first, then 2 + 12 gives 14. */
export function OperatorPrecedenceVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["operator-precedence"];
  const story = useVisualStory(VISUAL_SPECS["operator-precedence"], replayKey);
  const { time, ambient } = story;

  const first = layoutBox(layout, "first");
  const second = layoutBox(layout, "second");
  const expr = layoutText(layout, "expr");
  const firstLabel = layoutText(layout, "firstLabel");
  const firstValue = layoutText(layout, "firstValue");
  const secondLabel = layoutText(layout, "secondLabel");
  const secondValue = layoutText(layout, "secondValue");
  const bottom = layoutText(layout, "bottom");

  const firstLength = roundedRectPerimeter(first.w, first.h, 14);
  const secondLength = roundedRectPerimeter(second.w, second.h, 14);

  const exprProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 800)
  }));
  const firstBoxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1800, 2900);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [firstLength, 0]) };
  });
  const firstTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 2200, 3000)
  }));
  const secondBoxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 3900, 5000);
    const done = windowProgress(time.value, 5600, 6200);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [secondLength, 0]),
      fillOpacity: 0.55 + pulse * 0.25
    };
  });
  const secondTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 4300, 5100)
  }));
  const bottomProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5800, 6600)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["operator-precedence"].label}>
      <AnimatedText
        x={expr.x}
        y={expr.y}
        fontSize={expr.fontSize}
        textAnchor={expr.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        animatedProps={exprProps}
        fontFamily={svgFontFamily}>
        {expr.text}
      </AnimatedText>
      <AnimatedRect
        x={first.x}
        y={first.y}
        width={first.w}
        height={first.h}
        rx={14}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2.5}
        strokeDasharray={dashArray(firstLength)}
        animatedProps={firstBoxProps}
      />
      <AnimatedText
        x={firstLabel.x}
        y={firstLabel.y}
        fontSize={firstLabel.fontSize}
        textAnchor={firstLabel.anchor}
        fill={colors.success}
        fontWeight="800"
        animatedProps={firstTextProps}
        fontFamily={svgFontFamily}>
        {firstLabel.text}
      </AnimatedText>
      <AnimatedText
        x={firstValue.x}
        y={firstValue.y}
        fontSize={firstValue.fontSize}
        textAnchor={firstValue.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={firstTextProps}
        fontFamily={svgFontFamily}>
        {firstValue.text}
      </AnimatedText>
      <AnimatedRect
        x={second.x}
        y={second.y}
        width={second.w}
        height={second.h}
        rx={14}
        fill={colors.surfaceRaised}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(secondLength)}
        animatedProps={secondBoxProps}
      />
      <AnimatedText
        x={secondLabel.x}
        y={secondLabel.y}
        fontSize={secondLabel.fontSize}
        textAnchor={secondLabel.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        animatedProps={secondTextProps}
        fontFamily={svgFontFamily}>
        {secondLabel.text}
      </AnimatedText>
      <AnimatedText
        x={secondValue.x}
        y={secondValue.y}
        fontSize={secondValue.fontSize}
        textAnchor={secondValue.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={secondTextProps}
        fontFamily={svgFontFamily}>
        {secondValue.text}
      </AnimatedText>
      <AnimatedText
        x={bottom.x}
        y={bottom.y}
        fontSize={bottom.fontSize}
        textAnchor={bottom.anchor}
        fill={colors.success}
        fontWeight="800"
        animatedProps={bottomProps}
        fontFamily={svgFontFamily}>
        {bottom.text}
      </AnimatedText>
    </VisualStoryFrame>
  );
}

/** Logic gates: Y needs both true, O needs one, NO flips the value. */
export function LogicGatesVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["logic-gates"];
  const story = useVisualStory(VISUAL_SPECS["logic-gates"], replayKey);
  const { time, ambient } = story;

  const legend = layoutText(layout, "legend");
  const bottom = layoutText(layout, "bottom");

  const legendProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 900)
  }));
  const bottomProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5800, 6600)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["logic-gates"].label}>
      <AnimatedText
        x={legend.x}
        y={legend.y}
        fontSize={legend.fontSize}
        textAnchor={legend.anchor}
        fill={colors.textMuted}
        fontWeight="700"
        animatedProps={legendProps}
        fontFamily={svgFontFamily}>
        {legend.text}
      </AnimatedText>
      <Gate
        boxId="gateY"
        titleId="yTitle"
        inputsId="yInputs"
        resultId="yResult"
        color={colors.planetA}
        fill={colors.surfaceRaised}
        start={0}
        end={1700}
        time={time}
        ambient={ambient}
      />
      <Gate
        boxId="gateO"
        titleId="oTitle"
        inputsId="oInputs"
        resultId="oResult"
        color={colors.accent}
        fill={colors.surfaceRaised}
        start={2100}
        end={3700}
        time={time}
        ambient={ambient}
      />
      <Gate
        boxId="gateNO"
        titleId="noTitle"
        inputsId="noInputs"
        resultId="noResult"
        color={colors.warning}
        fill={colors.surfaceRaised}
        start={4100}
        end={5400}
        time={time}
        ambient={ambient}
      />
      <AnimatedText
        x={bottom.x}
        y={bottom.y}
        fontSize={bottom.fontSize}
        textAnchor={bottom.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        animatedProps={bottomProps}
        fontFamily={svgFontFamily}>
        {bottom.text}
      </AnimatedText>
    </VisualStoryFrame>
  );
}

function Gate({
  boxId,
  titleId,
  inputsId,
  resultId,
  color,
  fill,
  start,
  end,
  time,
  ambient
}: {
  boxId: string;
  titleId: string;
  inputsId: string;
  resultId: string;
  color: string;
  fill: string;
  start: number;
  end: number;
  time: SharedValue<number>;
  ambient: SharedValue<number>;
}) {
  const layout = VISUAL_LAYOUTS["logic-gates"];
  const box = layoutBox(layout, boxId);
  const title = layoutText(layout, titleId);
  const inputs = layoutText(layout, inputsId);
  const result = layoutText(layout, resultId);
  const length = roundedRectPerimeter(box.w, box.h, 14);
  const boxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, end);
    const done = windowProgress(time.value, 5800, 6300);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [length, 0]),
      fillOpacity: 0.45 + pulse * 0.25
    };
  });
  const titleProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, start + 200, start + 650)
  }));
  const inputsProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, start + 500, start + 950)
  }));
  const resultProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, start + 800, start + 1250)
  }));
  return (
    <>
      <AnimatedRect
        x={box.x}
        y={box.y}
        width={box.w}
        height={box.h}
        rx={14}
        fill={fill}
        stroke={color}
        strokeWidth={2.5}
        strokeDasharray={dashArray(length)}
        animatedProps={boxProps}
      />
      <AnimatedText
        x={title.x}
        y={title.y}
        fontSize={title.fontSize}
        textAnchor={title.anchor}
        fill={color}
        fontWeight="800"
        animatedProps={titleProps}
        fontFamily={svgFontFamily}>
        {title.text}
      </AnimatedText>
      <AnimatedText
        x={inputs.x}
        y={inputs.y}
        fontSize={inputs.fontSize}
        textAnchor={inputs.anchor}
        fill={colors.textSoft}
        fontWeight="700"
        animatedProps={inputsProps}
        fontFamily={svgFontFamily}>
        {inputs.text}
      </AnimatedText>
      <AnimatedText
        x={result.x}
        y={result.y}
        fontSize={result.fontSize}
        textAnchor={result.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={resultProps}
        fontFamily={svgFontFamily}>
        {result.text}
      </AnimatedText>
    </>
  );
}
