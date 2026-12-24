import React from "react";
import Animated, { interpolate, useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Circle, Line, Path, Rect, Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import {
  cubicBezierLength,
  dashArray,
  lineLength,
  roundedRectPerimeter,
  type Point
} from "../../visuals/geometry";
import { layoutBox, layoutText, VISUAL_LAYOUTS } from "../../visuals/layout";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedText = Animated.createAnimatedComponent(SvgText);

interface VisualProps {
  replayKey: number;
}

/** Open vs closed system: open exchanges matter and energy; closed exchanges only energy. */
export function OpenClosedSystemVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["open-closed-system"];
  const story = useVisualStory(VISUAL_SPECS["open-closed-system"], replayKey);
  const { time, ambient } = story;

  const open = layoutBox(layout, "open");
  const closed = layoutBox(layout, "closed");
  const openSystem = layoutBox(layout, "openSystem");
  const closedSystem = layoutBox(layout, "closedSystem");
  const titleOpen = layoutText(layout, "titleOpen");
  const titleClosed = layoutText(layout, "titleClosed");
  const sysOpen = layoutText(layout, "sysOpen");
  const sysClosed = layoutText(layout, "sysClosed");
  const noteOpen = layoutText(layout, "noteOpen");
  const noteClosed = layoutText(layout, "noteClosed");

  const openPanelLength = roundedRectPerimeter(open.w, open.h, 18);
  const closedPanelLength = roundedRectPerimeter(closed.w, closed.h, 18);
  const openSysLength = roundedRectPerimeter(openSystem.w, openSystem.h, 12);
  const closedSysLength = roundedRectPerimeter(closedSystem.w, closedSystem.h, 12);

  const openPanelProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 900);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [openPanelLength, 0]) };
  });
  const closedPanelProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 200, 1100);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [closedPanelLength, 0]) };
  });
  const openSysProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 400, 1400);
    const done = windowProgress(time.value, 6000, 6600);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [openSysLength, 0]),
      fillOpacity: 0.55 + pulse * 0.25
    };
  });
  const closedSysProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 600, 1600);
    const done = windowProgress(time.value, 6000, 6600);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [closedSysLength, 0]),
      fillOpacity: 0.55 + pulse * 0.2
    };
  });
  const noteOpenProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5900, 6700)
  }));
  const noteClosedProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5900, 6700)
  }));
  const matterY = 96;
  const inTokenProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1900, 2900);
    return {
      cx: interpolate(p, [0, 1], [22, openSystem.x]),
      cy: matterY,
      r: 5,
      opacity: interpolate(time.value, [1800, 1950, 2800, 3000], [0, 1, 1, 0])
    };
  });
  const outTokenProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 2900, 3600);
    return {
      cx: interpolate(p, [0, 1], [openSystem.x + openSystem.w, open.x + open.w - 14]),
      cy: matterY,
      r: 5,
      opacity: interpolate(time.value, [2800, 2950, 3500, 3700], [0, 1, 1, 0])
    };
  });
  const bounceProps = useAnimatedProps(() => {
    const t = time.value;
    const approach = windowProgress(t, 3900, 4600);
    const back = windowProgress(t, 4700, 5300);
    return {
      cx: closedSystem.x - 28 + approach * 22 - back * 20,
      cy: matterY,
      r: 5,
      opacity: interpolate(t, [3800, 3950, 5200, 5400], [0, 1, 1, 0])
    };
  });
  const inArrowLength = lineLength(open.x + 10, matterY, openSystem.x - 4, matterY);
  const outArrowLength = lineLength(openSystem.x + openSystem.w + 4, matterY, open.x + open.w - 10, matterY);
  const inArrowProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1800, 2500);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [inArrowLength, 0]) };
  });
  const outArrowProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 2800, 3500);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [outArrowLength, 0]) };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["open-closed-system"].label}>
      <AnimatedRect
        x={open.x}
        y={open.y}
        width={open.w}
        height={open.h}
        rx={18}
        fill={colors.surface}
        stroke={colors.border}
        strokeWidth={2}
        strokeDasharray={dashArray(openPanelLength)}
        animatedProps={openPanelProps}
      />
      <AnimatedRect
        x={closed.x}
        y={closed.y}
        width={closed.w}
        height={closed.h}
        rx={18}
        fill={colors.surface}
        stroke={colors.border}
        strokeWidth={2}
        strokeDasharray={dashArray(closedPanelLength)}
        animatedProps={closedPanelProps}
      />
      <SvgText
        x={titleOpen.x}
        y={titleOpen.y}
        fontSize={titleOpen.fontSize}
        textAnchor={titleOpen.anchor}
        fill={colors.accent}
        fontWeight="800"
        fontFamily={svgFontFamily}>
        {titleOpen.text}
      </SvgText>
      <SvgText
        x={titleClosed.x}
        y={titleClosed.y}
        fontSize={titleClosed.fontSize}
        textAnchor={titleClosed.anchor}
        fill={colors.warning}
        fontWeight="800"
        fontFamily={svgFontFamily}>
        {titleClosed.text}
      </SvgText>

      <AnimatedRect
        x={openSystem.x}
        y={openSystem.y}
        width={openSystem.w}
        height={openSystem.h}
        rx={12}
        fill={colors.surfaceRaised}
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(openSysLength)}
        animatedProps={openSysProps}
      />
      <AnimatedRect
        x={closedSystem.x}
        y={closedSystem.y}
        width={closedSystem.w}
        height={closedSystem.h}
        rx={12}
        fill={colors.surfaceRaised}
        stroke={colors.warning}
        strokeWidth={2.5}
        strokeDasharray={dashArray(closedSysLength)}
        animatedProps={closedSysProps}
      />
      <SvgText
        x={sysOpen.x}
        y={sysOpen.y}
        fontSize={sysOpen.fontSize}
        textAnchor={sysOpen.anchor}
        fill={colors.text}
        fontWeight="700"
        fontFamily={svgFontFamily}>
        {sysOpen.text}
      </SvgText>
      <SvgText
        x={sysClosed.x}
        y={sysClosed.y}
        fontSize={sysClosed.fontSize}
        textAnchor={sysClosed.anchor}
        fill={colors.text}
        fontWeight="700"
        fontFamily={svgFontFamily}>
        {sysClosed.text}
      </SvgText>

      <EnergyWave
        startX={open.x + 8}
        endX={open.x + open.w - 8}
        baseY={80}
        color={colors.accent}
        time={time}
        ambient={ambient}
        start={1900}
        end={3200}
      />
      <EnergyWave
        startX={closed.x + 8}
        endX={closed.x + closed.w - 8}
        baseY={80}
        color={colors.warning}
        time={time}
        ambient={ambient}
        start={3900}
        end={5200}
      />

      <AnimatedLine
        x1={open.x + 10}
        y1={matterY}
        x2={openSystem.x - 4}
        y2={matterY}
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(inArrowLength)}
        animatedProps={inArrowProps}
      />
      <AnimatedPath
        d={`M ${openSystem.x} ${matterY} L ${openSystem.x - 7} ${matterY - 4} L ${openSystem.x - 7} ${matterY + 4} Z`}
        fill={colors.accent}
        animatedProps={inArrowProps}
      />
      <AnimatedLine
        x1={openSystem.x + openSystem.w + 4}
        y1={matterY}
        x2={open.x + open.w - 10}
        y2={matterY}
        stroke={colors.success}
        strokeWidth={2.5}
        strokeDasharray={dashArray(outArrowLength)}
        animatedProps={outArrowProps}
      />
      <AnimatedPath
        d={`M ${open.x + open.w - 3} ${matterY} L ${open.x + open.w - 10} ${matterY - 4} L ${open.x + open.w - 10} ${matterY + 4} Z`}
        fill={colors.success}
        animatedProps={outArrowProps}
      />
      <AnimatedCircle fill={colors.accent} animatedProps={inTokenProps} />
      <AnimatedCircle fill={colors.success} animatedProps={outTokenProps} />
      <AnimatedCircle fill={colors.textMuted} animatedProps={bounceProps} />
      <AnimatedCircle cx={closedSystem.x + 8} cy={closedSystem.y + 10} r={3.5} fill={colors.warning} />

      <AnimatedText
        x={noteOpen.x}
        y={noteOpen.y}
        fontSize={noteOpen.fontSize}
        textAnchor={noteOpen.anchor}
        fill={colors.accent}
        fontWeight="800"
        animatedProps={noteOpenProps}
        fontFamily={svgFontFamily}>
        {noteOpen.text}
      </AnimatedText>
      <AnimatedText
        x={noteClosed.x}
        y={noteClosed.y}
        fontSize={noteClosed.fontSize}
        textAnchor={noteClosed.anchor}
        fill={colors.warning}
        fontWeight="800"
        animatedProps={noteClosedProps}
        fontFamily={svgFontFamily}>
        {noteClosed.text}
      </AnimatedText>
    </VisualStoryFrame>
  );
}

function EnergyWave({
  startX,
  endX,
  baseY,
  color,
  time,
  ambient,
  start,
  end
}: {
  startX: number;
  endX: number;
  baseY: number;
  color: string;
  time: SharedValue<number>;
  ambient: SharedValue<number>;
  start: number;
  end: number;
}) {
  const count = 4;
  const width = (endX - startX) / count;
  const humps = Array.from({ length: count }, (_, index) => {
    const x0 = startX + index * width;
    const x1 = x0 + width;
    const dir = index % 2 === 0 ? -1 : 1;
    const p0: Point = [x0, baseY];
    const p1: Point = [x0 + width / 3, baseY + dir * 4];
    const p2: Point = [x0 + (2 * width) / 3, baseY + dir * 4];
    const p3: Point = [x1, baseY];
    return {
      d: `M ${p0[0]} ${p0[1]} C ${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${p3[0]} ${p3[1]}`,
      length: cubicBezierLength(p0, p1, p2, p3)
    };
  });
  return (
    <>
      {humps.map((hump, index) => (
        <WaveHump
          key={index}
          d={hump.d}
          length={hump.length}
          color={color}
          time={time}
          ambient={ambient}
          start={start + index * 140}
          end={end + index * 140}
        />
      ))}
    </>
  );
}

function WaveHump({
  d,
  length,
  color,
  time,
  ambient,
  start,
  end
}: {
  d: string;
  length: number;
  color: string;
  time: SharedValue<number>;
  ambient: SharedValue<number>;
  start: number;
  end: number;
}) {
  const props = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, end + 500);
    const done = windowProgress(time.value, 6000, 6600);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p * (0.75 + pulse * 0.25),
      strokeDashoffset: interpolate(p, [0, 1], [length, 0])
    };
  });
  return (
    <AnimatedPath
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeDasharray={dashArray(length)}
      animatedProps={props}
    />
  );
}

/** Black box: inputs and outputs are visible, the inside is hidden, then opened. */
export function BlackBoxVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["black-box"];
  const story = useVisualStory(VISUAL_SPECS["black-box"], replayKey);
  const { time, ambient } = story;

  const input = layoutBox(layout, "input");
  const output = layoutBox(layout, "output");
  const box = layoutBox(layout, "box");
  const inside = layoutBox(layout, "inside");
  const title = layoutText(layout, "title");
  const inputText = layoutText(layout, "inputText");
  const outputText = layoutText(layout, "outputText");
  const insideText = layoutText(layout, "insideText");
  const bottom = layoutText(layout, "bottom");
  const question = layout.extraTexts?.[0] ?? "?";

  const inputLength = roundedRectPerimeter(input.w, input.h, 12);
  const outputLength = roundedRectPerimeter(output.w, output.h, 12);
  const boxLength = roundedRectPerimeter(box.w, box.h, 16);
  const insideLength = roundedRectPerimeter(inside.w, inside.h, 12);
  const inArrowLength = lineLength(input.x + input.w, 96, box.x, 96);
  const outArrowLength = lineLength(box.x + box.w, 96, output.x, 96);

  const titleProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 800)
  }));
  const inputBoxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 900);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [inputLength, 0]) };
  });
  const outputBoxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 250, 1150);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [outputLength, 0]) };
  });
  const boxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 200, 1400);
    const done = windowProgress(time.value, 5700, 6300);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [boxLength, 0]),
      fillOpacity: 0.5 + pulse * 0.25
    };
  });
  const inputTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 300, 900)
  }));
  const outputTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 550, 1150)
  }));
  const inArrowProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 500, 1200);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [inArrowLength, 0]) };
  });
  const outArrowProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 750, 1450);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [outArrowLength, 0]) };
  });
  const coverProps = useAnimatedProps(() => {
    const appear = windowProgress(time.value, 300, 900);
    const open = windowProgress(time.value, 3800, 4700);
    return { opacity: appear * (1 - open) };
  });
  const questionProps = useAnimatedProps(() => {
    const appear = windowProgress(time.value, 800, 1300);
    const hide = windowProgress(time.value, 3700, 4200);
    return { opacity: appear * (1 - hide) };
  });
  const insideBoxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 4000, 5200);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [insideLength, 0]) };
  });
  const insideTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 4400, 5200)
  }));
  const bottomProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5700, 6500)
  }));
  const flowInProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 300, 1300);
    return {
      cx: interpolate(p, [0, 1], [input.x + input.w + 2, box.x + 12]),
      cy: 96,
      r: 4.5,
      opacity: interpolate(time.value, [250, 400, 1200, 1400], [0, 1, 1, 0])
    };
  });
  const flowOutProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 900, 1700);
    return {
      cx: interpolate(p, [0, 1], [box.x + box.w - 12, output.x + 8]),
      cy: 96,
      r: 4.5,
      opacity: interpolate(time.value, [850, 1000, 1600, 1800], [0, 1, 1, 0])
    };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["black-box"].label}>
      <AnimatedText
        x={title.x}
        y={title.y}
        fontSize={title.fontSize}
        textAnchor={title.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        animatedProps={titleProps}
        fontFamily={svgFontFamily}>
        {title.text}
      </AnimatedText>
      <AnimatedRect
        x={input.x}
        y={input.y}
        width={input.w}
        height={input.h}
        rx={12}
        fill={colors.surfaceRaised}
        stroke={colors.accent}
        strokeWidth={2}
        strokeDasharray={dashArray(inputLength)}
        animatedProps={inputBoxProps}
      />
      <AnimatedRect
        x={output.x}
        y={output.y}
        width={output.w}
        height={output.h}
        rx={12}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2}
        strokeDasharray={dashArray(outputLength)}
        animatedProps={outputBoxProps}
      />
      <AnimatedRect
        x={box.x}
        y={box.y}
        width={box.w}
        height={box.h}
        rx={16}
        fill={colors.surface}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(boxLength)}
        animatedProps={boxProps}
      />
      <AnimatedRect
        x={inside.x}
        y={inside.y}
        width={inside.w}
        height={inside.h}
        rx={12}
        fill={colors.primaryDeep}
        stroke={colors.accent}
        strokeWidth={2}
        strokeDasharray={dashArray(insideLength)}
        animatedProps={insideBoxProps}
      />
      <AnimatedRect
        x={box.x + 4}
        y={box.y + 4}
        width={box.w - 8}
        height={box.h - 8}
        rx={10}
        fill={colors.surface}
        animatedProps={coverProps}
      />
      <AnimatedText
        x={box.x + box.w / 2}
        y={box.y + box.h / 2 + 8}
        fontSize={28}
        fontWeight="800"
        textAnchor="middle"
        fill={colors.textDim}
        animatedProps={questionProps}
        fontFamily={svgFontFamily}>
        {question}
      </AnimatedText>
      <AnimatedText
        x={inputText.x}
        y={inputText.y}
        fontSize={inputText.fontSize}
        textAnchor={inputText.anchor}
        fill={colors.accent}
        fontWeight="800"
        animatedProps={inputTextProps}
        fontFamily={svgFontFamily}>
        {inputText.text}
      </AnimatedText>
      <AnimatedText
        x={outputText.x}
        y={outputText.y}
        fontSize={outputText.fontSize}
        textAnchor={outputText.anchor}
        fill={colors.success}
        fontWeight="800"
        animatedProps={outputTextProps}
        fontFamily={svgFontFamily}>
        {outputText.text}
      </AnimatedText>
      <AnimatedText
        x={insideText.x}
        y={insideText.y}
        fontSize={insideText.fontSize}
        textAnchor={insideText.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={insideTextProps}
        fontFamily={svgFontFamily}>
        {insideText.text}
      </AnimatedText>
      <AnimatedLine
        x1={input.x + input.w}
        y1={96}
        x2={box.x}
        y2={96}
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(inArrowLength)}
        animatedProps={inArrowProps}
      />
      <AnimatedPath
        d={`M ${box.x} 96 L ${box.x - 7} 92 L ${box.x - 7} 100 Z`}
        fill={colors.accent}
        animatedProps={inArrowProps}
      />
      <AnimatedLine
        x1={box.x + box.w}
        y1={96}
        x2={output.x}
        y2={96}
        stroke={colors.success}
        strokeWidth={2.5}
        strokeDasharray={dashArray(outArrowLength)}
        animatedProps={outArrowProps}
      />
      <AnimatedPath
        d={`M ${output.x} 96 L ${output.x - 7} 92 L ${output.x - 7} 100 Z`}
        fill={colors.success}
        animatedProps={outArrowProps}
      />
      <AnimatedCircle fill={colors.warning} animatedProps={flowInProps} />
      <AnimatedCircle fill={colors.success} animatedProps={flowOutProps} />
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

/** Process map: start, two steps, a decision and an end joined by arrows. */
export function ProcessMapVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["process-map"];
  const story = useVisualStory(VISUAL_SPECS["process-map"], replayKey);
  const { time } = story;

  const start = layoutBox(layout, "start");
  const step1 = layoutBox(layout, "step1");
  const step2 = layoutBox(layout, "step2");
  const decision = layoutBox(layout, "decision");
  const end = layoutBox(layout, "end");
  const startText = layoutText(layout, "startText");
  const step1Text = layoutText(layout, "step1Text");
  const step2Text = layoutText(layout, "step2Text");
  const decisionText = layoutText(layout, "decisionText");
  const endText = layoutText(layout, "endText");
  const boxLength = roundedRectPerimeter(start.w, start.h, 8);

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["process-map"].label}>
      <MapNode
        box={start}
        text={startText}
        length={boxLength}
        color={colors.accent}
        fill={colors.surfaceRaised}
        start={0}
        end={1100}
        time={time}
      />
      <MapNode
        box={step1}
        text={step1Text}
        length={boxLength}
        color={colors.primaryBright}
        fill={colors.surface}
        start={1500}
        end={2300}
        time={time}
      />
      <MapNode
        box={step2}
        text={step2Text}
        length={boxLength}
        color={colors.primaryBright}
        fill={colors.surface}
        start={1700}
        end={2500}
        time={time}
      />
      <MapNode
        box={decision}
        text={decisionText}
        length={boxLength}
        color={colors.warning}
        fill={colors.surfaceRaised}
        start={3200}
        end={4100}
        time={time}
      />
      <MapNode
        box={end}
        text={endText}
        length={boxLength}
        color={colors.success}
        fill={colors.successSoft}
        start={5100}
        end={5900}
        time={time}
      />
      <DownArrow x={start.x + start.w / 2} y1={start.y + start.h} y2={step1.y - 1} time={time} start={1000} end={1600} color={colors.accent} />
      <DownArrow x={step1.x + step1.w / 2} y1={step1.y + step1.h} y2={step2.y - 1} time={time} start={2100} end={2700} color={colors.primaryBright} />
      <DownArrow x={step2.x + step2.w / 2} y1={step2.y + step2.h} y2={decision.y - 1} time={time} start={3800} end={4400} color={colors.warning} />
      <DownArrow x={decision.x + decision.w / 2} y1={decision.y + decision.h} y2={end.y - 1} time={time} start={5800} end={6400} color={colors.success} />
      <LoopArrow decision={decision} step2={step2} time={time} start={4100} end={5100} />
    </VisualStoryFrame>
  );
}

function MapNode({
  box,
  text,
  length,
  color,
  fill,
  start,
  end,
  time
}: {
  box: { x: number; y: number; w: number; h: number };
  text: { text: string; x: number; y: number; fontSize: number; anchor?: "start" | "middle" | "end" };
  length: number;
  color: string;
  fill: string;
  start: number;
  end: number;
  time: SharedValue<number>;
}) {
  const rectProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, end);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [length, 0])
    };
  });
  const textProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, start + (end - start) * 0.45, end + 150)
  }));
  return (
    <>
      <AnimatedRect
        x={box.x}
        y={box.y}
        width={box.w}
        height={box.h}
        rx={8}
        fill={fill}
        stroke={color}
        strokeWidth={2}
        strokeDasharray={dashArray(length)}
        animatedProps={rectProps}
      />
      <AnimatedText
        x={text.x}
        y={text.y}
        fontSize={text.fontSize}
        textAnchor={text.anchor}
        fill={color}
        fontWeight="800"
        animatedProps={textProps}
        fontFamily={svgFontFamily}>
        {text.text}
      </AnimatedText>
    </>
  );
}

function DownArrow({
  x,
  y1,
  y2,
  time,
  start,
  end,
  color
}: {
  x: number;
  y1: number;
  y2: number;
  time: SharedValue<number>;
  start: number;
  end: number;
  color: string;
}) {
  const length = lineLength(x, y1, x, y2 - 4);
  const lineProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, end);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [length, 0]) };
  });
  const headProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, end - 450, end)
  }));
  return (
    <>
      <AnimatedLine
        x1={x}
        y1={y1}
        x2={x}
        y2={y2 - 4}
        stroke={color}
        strokeWidth={2.5}
        strokeDasharray={dashArray(length)}
        animatedProps={lineProps}
      />
      <AnimatedPath
        d={`M ${x - 4} ${y2 - 6} L ${x + 4} ${y2 - 6} L ${x} ${y2} Z`}
        fill={color}
        animatedProps={headProps}
      />
    </>
  );
}

function LoopArrow({
  decision,
  step2,
  time,
  start,
  end
}: {
  decision: { x: number; y: number; w: number; h: number };
  step2: { x: number; y: number; w: number; h: number };
  time: SharedValue<number>;
  start: number;
  end: number;
}) {
  const x0 = decision.x + decision.w;
  const y0 = decision.y + decision.h / 2;
  const x3 = step2.x + step2.w + 2;
  const y3 = step2.y + step2.h / 2;
  const p1: Point = [x0 + 34, y0];
  const p2: Point = [x3 + 34, y3];
  const length = cubicBezierLength([x0, y0], p1, p2, [x3, y3]);
  const d = `M ${x0} ${y0} C ${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${x3} ${y3}`;
  const lineProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, end);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [length, 0]) };
  });
  const headProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, end - 450, end)
  }));
  return (
    <>
      <AnimatedPath
        d={d}
        fill="none"
        stroke={colors.warning}
        strokeWidth={2.5}
        strokeDasharray={dashArray(length)}
        animatedProps={lineProps}
      />
      <AnimatedPath
        d={`M ${x3 - 2} ${y3} L ${x3 + 7} ${y3 - 4.5} L ${x3 + 7} ${y3 + 4.5} Z`}
        fill={colors.warning}
        animatedProps={headProps}
      />
    </>
  );
}
