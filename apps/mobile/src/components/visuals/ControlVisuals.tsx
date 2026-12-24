import React from "react";
import Animated, { interpolate, useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Circle, Line, Rect, Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { dashArray, lineLength, roundedRectPerimeter } from "../../visuals/geometry";
import { layoutBox, layoutText, VISUAL_LAYOUTS, type VisualBox } from "../../visuals/layout";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedText = Animated.createAnimatedComponent(SvgText);

interface VisualProps {
  replayKey: number;
}

/** Nested condition: a second question opens only inside the SÍ branch. */
export function NestedConditionVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["nested-condition"];
  const story = useVisualStory(VISUAL_SPECS["nested-condition"], replayKey);
  const { time, ambient } = story;

  const outer = layoutBox(layout, "outer");
  const yes = layoutBox(layout, "yes");
  const no = layoutBox(layout, "no");
  const inner = layoutBox(layout, "inner");
  const outerText = layoutText(layout, "outerText");
  const yesTitle = layoutText(layout, "yesTitle");
  const innerText = layoutText(layout, "innerText");
  const noTitle = layoutText(layout, "noTitle");
  const noNote = layoutText(layout, "noNote");
  const bottom = layoutText(layout, "bottom");

  const outerLength = roundedRectPerimeter(outer.w, outer.h, 12);
  const yesLength = roundedRectPerimeter(yes.w, yes.h, 16);
  const noLength = roundedRectPerimeter(no.w, no.h, 16);
  const innerLength = roundedRectPerimeter(inner.w, inner.h, 12);
  const yesLineLength = lineLength(130, outer.y + outer.h, 90, yes.y);
  const noLineLength = lineLength(190, outer.y + outer.h, 237, no.y);

  const outerProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 1100);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [outerLength, 0]) };
  });
  const outerTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 350, 1050)
  }));
  const yesLineProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 2050, 2650);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [yesLineLength, 0]) };
  });
  const yesProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 2100, 3100);
    const done = windowProgress(time.value, 5900, 6500);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [yesLength, 0]),
      fillOpacity: 0.55 + pulse * 0.25
    };
  });
  const yesTitleProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 2500, 3100)
  }));
  const innerProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 2700, 3600);
    const done = windowProgress(time.value, 5900, 6500);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [innerLength, 0]),
      fillOpacity: 0.55 + pulse * 0.3
    };
  });
  const innerTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 3100, 3700)
  }));
  const noLineProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 4000, 4600);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [noLineLength, 0]) };
  });
  const noProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 4000, 5000);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [noLength, 0]) };
  });
  const noTitleProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 4500, 5100)
  }));
  const noNoteProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 4900, 5500)
  }));
  const bottomProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5900, 6700)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["nested-condition"].label}>
      <AnimatedLine
        x1={130}
        y1={outer.y + outer.h}
        x2={90}
        y2={yes.y}
        stroke={colors.success}
        strokeWidth={2.5}
        strokeDasharray={dashArray(yesLineLength)}
        animatedProps={yesLineProps}
      />
      <AnimatedLine
        x1={190}
        y1={outer.y + outer.h}
        x2={237}
        y2={no.y}
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(noLineLength)}
        animatedProps={noLineProps}
      />
      <AnimatedRect
        x={outer.x}
        y={outer.y}
        width={outer.w}
        height={outer.h}
        rx={12}
        fill={colors.primaryDeep}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(outerLength)}
        animatedProps={outerProps}
      />
      <AnimatedText
        x={outerText.x}
        y={outerText.y}
        fontSize={outerText.fontSize}
        textAnchor={outerText.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={outerTextProps}
        fontFamily={svgFontFamily}>
        {outerText.text}
      </AnimatedText>
      <AnimatedRect
        x={yes.x}
        y={yes.y}
        width={yes.w}
        height={yes.h}
        rx={16}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2.5}
        strokeDasharray={dashArray(yesLength)}
        animatedProps={yesProps}
      />
      <AnimatedText
        x={yesTitle.x}
        y={yesTitle.y}
        fontSize={yesTitle.fontSize}
        textAnchor={yesTitle.anchor}
        fill={colors.success}
        fontWeight="800"
        animatedProps={yesTitleProps}
        fontFamily={svgFontFamily}>
        {yesTitle.text}
      </AnimatedText>
      <AnimatedRect
        x={inner.x}
        y={inner.y}
        width={inner.w}
        height={inner.h}
        rx={12}
        fill={colors.primaryDeep}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(innerLength)}
        animatedProps={innerProps}
      />
      <AnimatedText
        x={innerText.x}
        y={innerText.y}
        fontSize={innerText.fontSize}
        textAnchor={innerText.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={innerTextProps}
        fontFamily={svgFontFamily}>
        {innerText.text}
      </AnimatedText>
      <AnimatedRect
        x={no.x}
        y={no.y}
        width={no.w}
        height={no.h}
        rx={16}
        fill={colors.surfaceRaised}
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(noLength)}
        animatedProps={noProps}
      />
      <AnimatedText
        x={noTitle.x}
        y={noTitle.y}
        fontSize={noTitle.fontSize}
        textAnchor={noTitle.anchor}
        fill={colors.accent}
        fontWeight="800"
        animatedProps={noTitleProps}
        fontFamily={svgFontFamily}>
        {noTitle.text}
      </AnimatedText>
      <AnimatedText
        x={noNote.x}
        y={noNote.y}
        fontSize={noNote.fontSize}
        textAnchor={noNote.anchor}
        fill={colors.textSoft}
        fontWeight="700"
        animatedProps={noNoteProps}
        fontFamily={svgFontFamily}>
        {noNote.text}
      </AnimatedText>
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

/** Nested loops: every outer turn runs the whole inner loop. */
export function NestedLoopsVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["nested-loops"];
  const story = useVisualStory(VISUAL_SPECS["nested-loops"], replayKey);
  const { time, ambient } = story;

  const header = layoutText(layout, "header");
  const colOuter = layoutText(layout, "colOuter");
  const colInner = layoutText(layout, "colInner");
  const bottom = layoutText(layout, "bottom");

  const headerProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 700)
  }));
  const labelsProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 200, 900)
  }));
  const bottomProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5400, 6200)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["nested-loops"].label}>
      <AnimatedText
        x={header.x}
        y={header.y}
        fontSize={header.fontSize}
        textAnchor={header.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        animatedProps={headerProps}
        fontFamily={svgFontFamily}>
        {header.text}
      </AnimatedText>
      <AnimatedText
        x={colOuter.x}
        y={colOuter.y}
        fontSize={colOuter.fontSize}
        textAnchor={colOuter.anchor}
        fill={colors.warning}
        fontWeight="800"
        animatedProps={labelsProps}
        fontFamily={svgFontFamily}>
        {colOuter.text}
      </AnimatedText>
      <AnimatedText
        x={colInner.x}
        y={colInner.y}
        fontSize={colInner.fontSize}
        textAnchor={colInner.anchor}
        fill={colors.accent}
        fontWeight="800"
        animatedProps={labelsProps}
        fontFamily={svgFontFamily}>
        {colInner.text}
      </AnimatedText>
      <LoopRow
        outerId="row1Outer"
        innerId="row1Inner"
        outerTextId="row1OuterText"
        innerTextId="row1InnerText"
        outerStart={300}
        outerTextStart={500}
        innerStart={1700}
        innerTextStart={2850}
        dotTimes={[1950, 2300, 2650]}
        time={time}
        ambient={ambient}
      />
      <LoopRow
        outerId="row2Outer"
        innerId="row2Inner"
        outerTextId="row2OuterText"
        innerTextId="row2InnerText"
        outerStart={500}
        outerTextStart={700}
        innerStart={3500}
        innerTextStart={4700}
        dotTimes={[3750, 4100, 4450]}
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

function LoopRow({
  outerId,
  innerId,
  outerTextId,
  innerTextId,
  outerStart,
  outerTextStart,
  innerStart,
  innerTextStart,
  dotTimes,
  time,
  ambient
}: {
  outerId: string;
  innerId: string;
  outerTextId: string;
  innerTextId: string;
  outerStart: number;
  outerTextStart: number;
  innerStart: number;
  innerTextStart: number;
  dotTimes: readonly [number, number, number];
  time: SharedValue<number>;
  ambient: SharedValue<number>;
}) {
  const layout = VISUAL_LAYOUTS["nested-loops"];
  const outer = layoutBox(layout, outerId);
  const inner = layoutBox(layout, innerId);
  const outerText = layoutText(layout, outerTextId);
  const innerText = layoutText(layout, innerTextId);
  const outerLength = roundedRectPerimeter(outer.w, outer.h, 12);
  const innerLength = roundedRectPerimeter(inner.w, inner.h, 12);

  const outerProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, outerStart, outerStart + 900);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [outerLength, 0]) };
  });
  const outerTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, outerTextStart, outerTextStart + 700)
  }));
  const innerProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, innerStart, innerStart + 900);
    const done = windowProgress(time.value, 5300, 5900);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [innerLength, 0]),
      fillOpacity: 0.45 + pulse * 0.25
    };
  });
  const innerTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, innerTextStart, innerTextStart + 500)
  }));

  return (
    <>
      <AnimatedRect
        x={outer.x}
        y={outer.y}
        width={outer.w}
        height={outer.h}
        rx={12}
        fill={colors.surfaceRaised}
        stroke={colors.warning}
        strokeWidth={2}
        strokeDasharray={dashArray(outerLength)}
        animatedProps={outerProps}
      />
      <AnimatedText
        x={outerText.x}
        y={outerText.y}
        fontSize={outerText.fontSize}
        textAnchor={outerText.anchor}
        fill={colors.warning}
        fontWeight="800"
        animatedProps={outerTextProps}
        fontFamily={svgFontFamily}>
        {outerText.text}
      </AnimatedText>
      <AnimatedRect
        x={inner.x}
        y={inner.y}
        width={inner.w}
        height={inner.h}
        rx={12}
        fill={colors.surface}
        stroke={colors.accent}
        strokeWidth={2}
        strokeDasharray={dashArray(innerLength)}
        animatedProps={innerProps}
      />
      <AnimatedText
        x={innerText.x}
        y={innerText.y}
        fontSize={innerText.fontSize}
        textAnchor={innerText.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={innerTextProps}
        fontFamily={svgFontFamily}>
        {innerText.text}
      </AnimatedText>
      {dotTimes.map((at, index) => (
        <LoopDot key={index} inner={inner} index={index} at={at} time={time} />
      ))}
    </>
  );
}

function LoopDot({
  inner,
  index,
  at,
  time
}: {
  inner: VisualBox;
  index: number;
  at: number;
  time: SharedValue<number>;
}) {
  const cx = inner.x + inner.w / 2 - 60 + index * 60;
  const cy = inner.y + inner.h - 6;
  const props = useAnimatedProps(() => {
    const p = windowProgress(time.value, at, at + 320);
    return { r: interpolate(p, [0, 1], [0, 4.5]), opacity: p };
  });
  return <AnimatedCircle cx={cx} cy={cy} fill={colors.success} animatedProps={props} />;
}
