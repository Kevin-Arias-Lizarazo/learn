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

/** Counter: starts at 0 and goes up by one only when an event happens. */
export function CounterVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS.counter;
  const story = useVisualStory(VISUAL_SPECS.counter, replayKey);
  const { time, ambient } = story;

  const counterBox = layoutBox(layout, "counterBox");
  const value = layoutText(layout, "value");
  const label = layoutText(layout, "label");
  const events = layoutText(layout, "events");
  const bottom = layoutText(layout, "bottom");
  const extra = layout.extraTexts ?? [];
  const value0 = extra[0] ?? "0";
  const value1 = extra[1] ?? "1";
  const value2 = extra[2] ?? "2";
  const boxLength = roundedRectPerimeter(counterBox.w, counterBox.h, 16);

  const boxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 900);
    const done = windowProgress(time.value, 6000, 6500);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [boxLength, 0]),
      fillOpacity: 0.5 + pulse * 0.25
    };
  });
  const labelProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 250, 850)
  }));
  const eventsProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 700)
  }));
  const bottomProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5200, 6000)
  }));
  const zeroProps = useAnimatedProps(() => ({
    opacity:
      windowProgress(time.value, 500, 1100) *
      (1 - windowProgress(time.value, 1450, 1600))
  }));
  const oneProps = useAnimatedProps(() => ({
    opacity:
      windowProgress(time.value, 2100, 2500) *
      (1 - windowProgress(time.value, 3200, 3350))
  }));
  const twoProps = useAnimatedProps(() => ({
    opacity:
      windowProgress(time.value, 3800, 4200) *
      (1 - windowProgress(time.value, 4900, 5050))
  }));
  const threeProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5600, 6000)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS.counter.label}>
      <AnimatedRect
        x={counterBox.x}
        y={counterBox.y}
        width={counterBox.w}
        height={counterBox.h}
        rx={16}
        fill={colors.surfaceRaised}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(boxLength)}
        animatedProps={boxProps}
      />
      <AnimatedText
        x={label.x}
        y={label.y}
        fontSize={label.fontSize}
        textAnchor={label.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        animatedProps={labelProps}
        fontFamily={svgFontFamily}>
        {label.text}
      </AnimatedText>
      <AnimatedText
        x={value.x}
        y={value.y}
        fontSize={value.fontSize}
        textAnchor={value.anchor}
        fill={colors.textDim}
        fontWeight="800"
        animatedProps={zeroProps}
        fontFamily={svgFontFamily}>
        {value0}
      </AnimatedText>
      <AnimatedText
        x={value.x}
        y={value.y}
        fontSize={value.fontSize}
        textAnchor={value.anchor}
        fill={colors.accent}
        fontWeight="800"
        animatedProps={oneProps}
        fontFamily={svgFontFamily}>
        {value1}
      </AnimatedText>
      <AnimatedText
        x={value.x}
        y={value.y}
        fontSize={value.fontSize}
        textAnchor={value.anchor}
        fill={colors.warning}
        fontWeight="800"
        animatedProps={twoProps}
        fontFamily={svgFontFamily}>
        {value2}
      </AnimatedText>
      <AnimatedText
        x={value.x}
        y={value.y}
        fontSize={value.fontSize}
        textAnchor={value.anchor}
        fill={colors.success}
        fontWeight="800"
        animatedProps={threeProps}
        fontFamily={svgFontFamily}>
        {value.text}
      </AnimatedText>

      <AnimatedText
        x={events.x}
        y={events.y}
        fontSize={events.fontSize}
        textAnchor={events.anchor}
        fill={colors.textMuted}
        fontWeight="700"
        animatedProps={eventsProps}
        fontFamily={svgFontFamily}>
        {events.text}
      </AnimatedText>
      <EventMarker
        cy={60}
        color={colors.planetA}
        appearStart={1100}
        lineStart={1600}
        boxLeft={counterBox.x}
        time={time}
      />
      <EventMarker
        cy={88}
        color={colors.planetB}
        appearStart={2900}
        lineStart={3300}
        boxLeft={counterBox.x}
        time={time}
      />
      <EventMarker
        cy={116}
        color={colors.planetD}
        appearStart={4600}
        lineStart={5000}
        boxLeft={counterBox.x}
        time={time}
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

function EventMarker({
  cy,
  color,
  appearStart,
  lineStart,
  boxLeft,
  time
}: {
  cy: number;
  color: string;
  appearStart: number;
  lineStart: number;
  boxLeft: number;
  time: SharedValue<number>;
}) {
  const startX = 64;
  const endX = boxLeft - 2;
  const length = lineLength(startX, cy, endX, cy);
  const dotProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, appearStart, appearStart + 450);
    return { r: interpolate(p, [0, 1], [0, 10]), opacity: p };
  });
  const lineProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, lineStart, lineStart + 550);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [length, 0])
    };
  });
  return (
    <>
      <AnimatedCircle cx={54} cy={cy} fill={color} animatedProps={dotProps} />
      <AnimatedLine
        x1={startX}
        y1={cy}
        x2={endX}
        y2={cy}
        stroke={color}
        strokeWidth={2.5}
        strokeDasharray={dashArray(length)}
        animatedProps={lineProps}
      />
    </>
  );
}

/** Trace table: rows fill line by line with the value of each variable. */
export function TraceTableVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["trace-table"];
  const story = useVisualStory(VISUAL_SPECS["trace-table"], replayKey);
  const { time, ambient } = story;

  const table = layoutBox(layout, "table");
  const head = layoutBox(layout, "head");
  const headPaso = layoutText(layout, "headPaso");
  const headI = layoutText(layout, "headI");
  const headTotal = layoutText(layout, "headTotal");
  const bottom = layoutText(layout, "bottom");
  const tableLength = roundedRectPerimeter(table.w, table.h, 16);
  const headLength = roundedRectPerimeter(head.w, head.h, 8);

  const tableProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 900);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [tableLength, 0]) };
  });
  const headProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 300, 1200);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [headLength, 0]) };
  });
  const headTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 600, 1300)
  }));
  const bottomProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 7500, 8200)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["trace-table"].label}>
      <AnimatedRect
        x={table.x}
        y={table.y}
        width={table.w}
        height={table.h}
        rx={16}
        fill={colors.surface}
        stroke={colors.primaryBright}
        strokeWidth={2}
        strokeDasharray={dashArray(tableLength)}
        animatedProps={tableProps}
      />
      <AnimatedRect
        x={head.x}
        y={head.y}
        width={head.w}
        height={head.h}
        rx={8}
        fill={colors.primaryDeep}
        stroke={colors.primaryBright}
        strokeWidth={2}
        strokeDasharray={dashArray(headLength)}
        animatedProps={headProps}
      />
      <AnimatedText
        x={headPaso.x}
        y={headPaso.y}
        fontSize={headPaso.fontSize}
        textAnchor={headPaso.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={headTextProps}
        fontFamily={svgFontFamily}>
        {headPaso.text}
      </AnimatedText>
      <AnimatedText
        x={headI.x}
        y={headI.y}
        fontSize={headI.fontSize}
        textAnchor={headI.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={headTextProps}
        fontFamily={svgFontFamily}>
        {headI.text}
      </AnimatedText>
      <AnimatedText
        x={headTotal.x}
        y={headTotal.y}
        fontSize={headTotal.fontSize}
        textAnchor={headTotal.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={headTextProps}
        fontFamily={svgFontFamily}>
        {headTotal.text}
      </AnimatedText>

      <TableRow
        boxId="row1"
        textIds={["r1Paso", "r1I", "r1Total"]}
        revealStart={1600}
        revealEnd={2200}
        fillStart={3300}
        fillEnd={4000}
        time={time}
        ambient={ambient}
      />
      <TableRow
        boxId="row2"
        textIds={["r2Paso", "r2I", "r2Total"]}
        revealStart={1800}
        revealEnd={2400}
        fillStart={5000}
        fillEnd={5700}
        time={time}
        ambient={ambient}
      />
      <TableRow
        boxId="row3"
        textIds={["r3Paso", "r3I", "r3Total"]}
        revealStart={2000}
        revealEnd={2600}
        fillStart={6700}
        fillEnd={7400}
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

function TableRow({
  boxId,
  textIds,
  revealStart,
  revealEnd,
  fillStart,
  fillEnd,
  time,
  ambient
}: {
  boxId: string;
  textIds: readonly [string, string, string];
  revealStart: number;
  revealEnd: number;
  fillStart: number;
  fillEnd: number;
  time: SharedValue<number>;
  ambient: SharedValue<number>;
}) {
  const layout = VISUAL_LAYOUTS["trace-table"];
  const box = layoutBox(layout, boxId);
  const texts = textIds.map((id) => layoutText(layout, id));
  const length = roundedRectPerimeter(box.w, box.h, 8);
  const boxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, revealStart, revealEnd);
    const fill = windowProgress(time.value, fillStart, fillEnd);
    const done = windowProgress(time.value, 7500, 8100);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [length, 0]),
      fillOpacity: 0.25 + Math.sin(fill * Math.PI) * 0.35 + pulse * 0.15
    };
  });
  const textProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, fillStart, fillEnd)
  }));
  return (
    <>
      <AnimatedRect
        x={box.x}
        y={box.y}
        width={box.w}
        height={box.h}
        rx={8}
        fill={colors.surfaceRaised}
        stroke={colors.border}
        strokeWidth={1.5}
        strokeDasharray={dashArray(length)}
        animatedProps={boxProps}
      />
      {texts.map((text, index) => (
        <AnimatedText
          key={text.id ?? index}
          x={text.x}
          y={text.y}
          fontSize={text.fontSize}
          textAnchor={text.anchor}
          fill={colors.text}
          fontWeight="700"
          animatedProps={textProps}
          fontFamily={svgFontFamily}>
          {text.text}
        </AnimatedText>
      ))}
    </>
  );
}

/** Problem breakdown: a big problem splits, small parts get solved, solutions join. */
export function ProblemBreakdownVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["problem-breakdown"];
  const story = useVisualStory(VISUAL_SPECS["problem-breakdown"], replayKey);
  const { time, ambient } = story;

  const big = layoutBox(layout, "big");
  const part1 = layoutBox(layout, "part1");
  const part2 = layoutBox(layout, "part2");
  const part3 = layoutBox(layout, "part3");
  const solution = layoutBox(layout, "solution");
  const bigText = layoutText(layout, "bigText");
  const solutionText = layoutText(layout, "solutionText");
  const bigLength = roundedRectPerimeter(big.w, big.h, 12);
  const partLength = roundedRectPerimeter(part1.w, part1.h, 12);
  const solutionLength = roundedRectPerimeter(solution.w, solution.h, 12);

  const bigProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 1000);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [bigLength, 0]) };
  });
  const bigTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 300, 1000)
  }));
  const solutionProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 5800, 6600);
    const done = windowProgress(time.value, 6600, 7100);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [solutionLength, 0]),
      fillOpacity: 0.55 + pulse * 0.3
    };
  });
  const solutionTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 6200, 6900)
  }));

  const splitLines = [
    { id: "split1", x1: big.x + big.w * 0.32, y1: big.y + big.h, x2: part1.x + part1.w / 2, y2: part1.y, start: 1600 },
    { id: "split2", x1: big.x + big.w / 2, y1: big.y + big.h, x2: part2.x + part2.w / 2, y2: part2.y, start: 1750 },
    { id: "split3", x1: big.x + big.w * 0.68, y1: big.y + big.h, x2: part3.x + part3.w / 2, y2: part3.y, start: 1900 }
  ] as const;
  const joinLines = [
    { id: "join1", x1: part1.x + part1.w / 2, y1: part1.y + part1.h, x2: solution.x + solution.w * 0.30, y2: solution.y, start: 5400 },
    { id: "join2", x1: part2.x + part2.w / 2, y1: part2.y + part2.h, x2: solution.x + solution.w / 2, y2: solution.y, start: 5550 },
    { id: "join3", x1: part3.x + part3.w / 2, y1: part3.y + part3.h, x2: solution.x + solution.w * 0.70, y2: solution.y, start: 5700 }
  ] as const;

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["problem-breakdown"].label}>
      {splitLines.map((line) => (
        <RevealLine
          key={line.id}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          start={line.start}
          time={time}
          color={colors.primaryBright}
        />
      ))}
      {joinLines.map((line) => (
        <RevealLine
          key={line.id}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          start={line.start}
          time={time}
          color={colors.success}
        />
      ))}
      <AnimatedRect
        x={big.x}
        y={big.y}
        width={big.w}
        height={big.h}
        rx={12}
        fill={colors.primaryDeep}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(bigLength)}
        animatedProps={bigProps}
      />
      <AnimatedText
        x={bigText.x}
        y={bigText.y}
        fontSize={bigText.fontSize}
        textAnchor={bigText.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={bigTextProps}
        fontFamily={svgFontFamily}>
        {bigText.text}
      </AnimatedText>
      <PartBox
        box={part1}
        titleId="part1Title"
        checkId="part1Check"
        length={partLength}
        revealStart={1800}
        titleStart={2300}
        checkStart={3700}
        time={time}
        ambient={ambient}
      />
      <PartBox
        box={part2}
        titleId="part2Title"
        checkId="part2Check"
        length={partLength}
        revealStart={2000}
        titleStart={2500}
        checkStart={4000}
        time={time}
        ambient={ambient}
      />
      <PartBox
        box={part3}
        titleId="part3Title"
        checkId="part3Check"
        length={partLength}
        revealStart={2200}
        titleStart={2700}
        checkStart={4300}
        time={time}
        ambient={ambient}
      />
      <AnimatedRect
        x={solution.x}
        y={solution.y}
        width={solution.w}
        height={solution.h}
        rx={12}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2.5}
        strokeDasharray={dashArray(solutionLength)}
        animatedProps={solutionProps}
      />
      <AnimatedText
        x={solutionText.x}
        y={solutionText.y}
        fontSize={solutionText.fontSize}
        textAnchor={solutionText.anchor}
        fill={colors.success}
        fontWeight="800"
        animatedProps={solutionTextProps}
        fontFamily={svgFontFamily}>
        {solutionText.text}
      </AnimatedText>
    </VisualStoryFrame>
  );
}

function RevealLine({
  x1,
  y1,
  x2,
  y2,
  start,
  time,
  color
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  start: number;
  time: SharedValue<number>;
  color: string;
}) {
  const length = lineLength(x1, y1, x2, y2);
  const props = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, start + 700);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [length, 0]) };
  });
  return (
    <AnimatedLine
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth={2}
      strokeDasharray={dashArray(length)}
      animatedProps={props}
    />
  );
}

function PartBox({
  box,
  titleId,
  checkId,
  length,
  revealStart,
  titleStart,
  checkStart,
  time,
  ambient
}: {
  box: VisualBox;
  titleId: string;
  checkId: string;
  length: number;
  revealStart: number;
  titleStart: number;
  checkStart: number;
  time: SharedValue<number>;
  ambient: SharedValue<number>;
}) {
  const layout = VISUAL_LAYOUTS["problem-breakdown"];
  const title = layoutText(layout, titleId);
  const check = layoutText(layout, checkId);
  const boxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, revealStart, revealStart + 900);
    const done = windowProgress(time.value, 6600, 7100);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [length, 0]),
      fillOpacity: 0.4 + pulse * 0.2
    };
  });
  const titleProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, titleStart, titleStart + 700)
  }));
  const checkProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, checkStart, checkStart + 650)
  }));
  return (
    <>
      <AnimatedRect
        x={box.x}
        y={box.y}
        width={box.w}
        height={box.h}
        rx={12}
        fill={colors.surfaceRaised}
        stroke={colors.accent}
        strokeWidth={2}
        strokeDasharray={dashArray(length)}
        animatedProps={boxProps}
      />
      <AnimatedText
        x={title.x}
        y={title.y}
        fontSize={title.fontSize}
        textAnchor={title.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={titleProps}
        fontFamily={svgFontFamily}>
        {title.text}
      </AnimatedText>
      <AnimatedText
        x={check.x}
        y={check.y}
        fontSize={check.fontSize}
        textAnchor={check.anchor}
        fill={colors.success}
        fontWeight="800"
        animatedProps={checkProps}
        fontFamily={svgFontFamily}>
        {check.text}
      </AnimatedText>
    </>
  );
}
