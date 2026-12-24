import React from "react";
import Animated, { useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Circle, Rect, Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import {
  BINARY_VALUES,
  LIST_VALUES,
  MAX_VALUES,
  SEARCH_VALUES,
  binarySearchSteps,
  listBoxes,
  linearSearchSteps,
  maximumSteps,
  traverseSteps
} from "../../visuals/listAlgorithms";
import {
  layoutBox,
  layoutText,
  VISUAL_LAYOUTS,
  type VisualBox
} from "../../visuals/layout";
import { FadeText, HaloRect, RevealRect, StoryCell } from "./VisualParts";
import { framePosition, type MoveFrame } from "./motion";
import { useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedText = Animated.createAnimatedComponent(SvgText);

interface VisualProps {
  replayKey: number;
}

/** List boxes: one list under one name, numbered from 1, one position read. */
export function ListBoxesVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["list-boxes"];
  const spec = VISUAL_SPECS["list-boxes"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient } = story;
  const name = layoutText(layout, "name");
  const read = layoutText(layout, "read");
  const note = layoutText(layout, "note");
  const cells = listBoxes(LIST_VALUES);

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <FadeText
        x={name.x}
        y={name.y}
        fontSize={name.fontSize}
        textAnchor={name.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        time={time}
        start={0}
        end={600}>
        {name.text}
      </FadeText>
      {cells.map((cell, index) => {
        const box = layoutBox(layout, `pos${cell.position}`);
        const val = layoutText(layout, `val${cell.position}`);
        const idx = layoutText(layout, `idx${cell.position}`);
        const isRead = cell.position === 2;
        return (
          <g key={cell.position}>
            <StoryCell
              box={box}
              x={box.x + box.w / 2}
              y={val.y}
              fontSize={val.fontSize}
              value={String(cell.value)}
              time={time}
              ambient={ambient}
              revealStart={180 + index * 220}
              revealEnd={760 + index * 220}
              valueStart={1750 + index * 200}
              valueEnd={2350 + index * 200}
              doneStart={6600}
              doneEnd={7000}
              highlightStart={isRead ? 5500 : -1}
              highlightEnd={isRead ? 6100 : -1}
              highlightKeep={isRead}
              highlightStroke={colors.accent}
            />
            <FadeText
              x={idx.x}
              y={idx.y}
              fontSize={idx.fontSize}
              textAnchor={idx.anchor}
              fill={colors.textMuted}
              fontWeight="700"
              time={time}
              start={3550 + index * 180}
              end={4150 + index * 180}>
              {idx.text}
            </FadeText>
          </g>
        );
      })}
      <FadeText
        x={read.x}
        y={read.y}
        fontSize={read.fontSize}
        textAnchor={read.anchor}
        fill={colors.text}
        fontWeight="800"
        time={time}
        start={5750}
        end={6300}>
        {read.text}
      </FadeText>
      <FadeText
        x={note.x}
        y={note.y}
        fontSize={note.fontSize}
        textAnchor={note.anchor}
        fill={colors.textMuted}
        fontWeight="700"
        time={time}
        start={6300}
        end={6900}>
        {note.text}
      </FadeText>
    </VisualStoryFrame>
  );
}

/** List traversal: a marker visits positions in order while i goes up. */
export function ListTraverseVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["list-traverse"];
  const spec = VISUAL_SPECS["list-traverse"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient } = story;
  const header = layoutText(layout, "header");
  const iValue = layoutText(layout, "iValue");
  const note = layoutText(layout, "note");
  const steps = traverseSteps(LIST_VALUES);
  const boxes = steps.map((step) => layoutBox(layout, `pos${step.position}`));
  const centers = boxes.map((box) => box.x + box.w / 2);
  const frames: MoveFrame[] = [
    { start: 3500, end: 4100, fromX: centers[0]!, toX: centers[1]!, arc: 0 },
    { start: 4400, end: 5000, fromX: centers[1]!, toX: centers[2]!, arc: 0 }
  ];
  const markerStart = 1600;
  const markerProps = useAnimatedProps(() => {
    const pos = framePosition(time.value, frames, centers[0]!, 50);
    return {
      cx: pos.x,
      cy: pos.y,
      opacity: Math.min(1, Math.max(0, (time.value - markerStart) / 250))
    };
  });
  const highlightStarts = [1750, 3650, 4700];
  const highlightEnds = [2300, 4100, 5100];
  const textWindows = [
    { start: 1650, end: 1900, hideStart: 3400, hideEnd: 3500 },
    { start: 3600, end: 3800, hideStart: 4450, hideEnd: 4550 },
    { start: 4650, end: 4900, hideStart: 999999, hideEnd: 999999 }
  ];

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <FadeText
        x={header.x}
        y={header.y}
        fontSize={header.fontSize}
        textAnchor={header.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        time={time}
        start={0}
        end={600}>
        {header.text}
      </FadeText>
      {steps.map((step, index) => {
        const box = boxes[index]!;
        const val = layoutText(layout, `val${step.position}`);
        const idx = layoutText(layout, `idx${step.position}`);
        return (
          <g key={step.position}>
            <StoryCell
              box={box}
              x={box.x + box.w / 2}
              y={val.y}
              fontSize={val.fontSize}
              value={String(step.value)}
              time={time}
              ambient={ambient}
              revealStart={150 + index * 180}
              revealEnd={720 + index * 180}
              valueStart={700 + index * 140}
              valueEnd={1200 + index * 140}
              doneStart={6100}
              doneEnd={6600}
              highlightStart={highlightStarts[index]!}
              highlightEnd={highlightEnds[index]!}
              highlightKeep
              highlightStroke={colors.success}
            />
            <FadeText
              x={idx.x}
              y={idx.y}
              fontSize={idx.fontSize}
              textAnchor={idx.anchor}
              fill={colors.textMuted}
              time={time}
              start={700 + index * 140}
              end={1200 + index * 140}>
              {idx.text}
            </FadeText>
          </g>
        );
      })}
      <AnimatedCircle cx={centers[0]!} cy={50} r={10} fill={colors.accent} animatedProps={markerProps} />
      {steps.map((step, index) => (
        <MarkerNumber
          key={`marker-${step.i}`}
          value={String(step.i)}
          time={time}
          frames={frames}
          initialX={centers[0]!}
          baseY={54}
          start={textWindows[index]!.start}
          end={textWindows[index]!.end}
          hideStart={textWindows[index]!.hideStart}
          hideEnd={textWindows[index]!.hideEnd}
        />
      ))}
      <FadeText
        x={iValue.x}
        y={iValue.y}
        fontSize={iValue.fontSize}
        textAnchor={iValue.anchor}
        fill={colors.text}
        fontWeight="800"
        time={time}
        start={5500}
        end={6100}>
        {iValue.text}
      </FadeText>
      <FadeText
        x={note.x}
        y={note.y}
        fontSize={note.fontSize}
        textAnchor={note.anchor}
        fill={colors.textMuted}
        time={time}
        start={6100}
        end={6700}>
        {note.text}
      </FadeText>
    </VisualStoryFrame>
  );
}

function MarkerNumber({
  value,
  time,
  frames,
  initialX,
  baseY,
  start,
  end,
  hideStart,
  hideEnd
}: {
  value: string;
  time: SharedValue<number>;
  frames: readonly MoveFrame[];
  initialX: number;
  baseY: number;
  start: number;
  end: number;
  hideStart: number;
  hideEnd: number;
}) {
  const props = useAnimatedProps(() => {
    const pos = framePosition(time.value, frames, initialX, baseY);
    const show = Math.min(1, Math.max(0, (time.value - start) / (end - start)));
    const hide =
      hideEnd > hideStart
        ? Math.min(1, Math.max(0, (time.value - hideStart) / (hideEnd - hideStart)))
        : 0;
    return { x: pos.x, y: pos.y, opacity: show * (1 - hide) };
  });
  return (
    <AnimatedText
      x={initialX}
      y={baseY}
      fontSize={9}
      fontWeight="800"
      textAnchor="middle"
      fill={colors.bg}
      animatedProps={props}
      fontFamily={svgFontFamily}>
      {value}
    </AnimatedText>
  );
}

/** List maximum: best so far changes only when a bigger value appears. */
export function ListMaximumVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["list-maximum"];
  const spec = VISUAL_SPECS["list-maximum"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient } = story;
  const header = layoutText(layout, "header");
  const bestBox = layoutBox(layout, "bestBox");
  const best = layoutText(layout, "best");
  const note = layoutText(layout, "note");
  const initialBest = (layout.extraTexts ?? [])[0] ?? "mayor = 7";
  const steps = maximumSteps(MAX_VALUES);
  const checks = steps.map((step, index) => ({
    position: step.position,
    start: [1850, 3700, 5550][index] ?? 0,
    end: [2600, 4300, 6200][index] ?? 0,
    keep: step.replaced,
    stroke: step.replaced ? colors.success : colors.accent
  }));
  const initialBestProps = useAnimatedProps(() => {
    const show = Math.min(1, Math.max(0, (time.value - 900) / 500));
    const hide = Math.min(1, Math.max(0, (time.value - 3400) / 200));
    return { opacity: show * (1 - hide) };
  });

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <FadeText
        x={header.x}
        y={header.y}
        fontSize={header.fontSize}
        textAnchor={header.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        time={time}
        start={0}
        end={600}>
        {header.text}
      </FadeText>
      {MAX_VALUES.map((value, index) => {
        const position = index + 1;
        const box = layoutBox(layout, `pos${position}`);
        const val = layoutText(layout, `val${position}`);
        const idx = layoutText(layout, `idx${position}`);
        const check = checks.find((item) => item.position === position);
        const isBest = position === 3;
        return (
          <g key={position}>
            <StoryCell
              box={box}
              x={box.x + box.w / 2}
              y={val.y}
              fontSize={val.fontSize}
              value={String(value)}
              time={time}
              ambient={ambient}
              revealStart={150 + index * 170}
              revealEnd={700 + index * 170}
              valueStart={600 + index * 140}
              valueEnd={1100 + index * 140}
              doneStart={6700}
              doneEnd={7100}
              highlightStart={
                isBest ? 3900 : position === 1 ? 1250 : check?.start ?? -1
              }
              highlightEnd={
                isBest ? 4500 : position === 1 ? 3300 : check?.end ?? -1
              }
              highlightKeep={isBest}
              highlightStroke={isBest ? colors.success : check?.stroke ?? colors.accent}
            />
            <FadeText
              x={idx.x}
              y={idx.y}
              fontSize={idx.fontSize}
              textAnchor={idx.anchor}
              fill={colors.textMuted}
              time={time}
              start={600 + index * 140}
              end={1100 + index * 140}>
              {idx.text}
            </FadeText>
          </g>
        );
      })}
      <RevealRect
        box={bestBox}
        rx={12}
        fill={colors.surfaceRaised}
        stroke={colors.accent}
        time={time}
        ambient={ambient}
        start={500}
        end={1200}
        doneStart={6700}
        doneEnd={7100}
      />
      <AnimatedText
        x={best.x}
        y={best.y}
        fontSize={best.fontSize}
        fontWeight="800"
        textAnchor="middle"
        fill={colors.warning}
        animatedProps={initialBestProps}
        fontFamily={svgFontFamily}>
        {initialBest}
      </AnimatedText>
      <FadeText
        x={best.x}
        y={best.y}
        fontSize={best.fontSize}
        textAnchor={best.anchor}
        fill={colors.success}
        fontWeight="800"
        time={time}
        start={3650}
        end={4100}>
        {best.text}
      </FadeText>
      <FadeText
        x={note.x}
        y={note.y}
        fontSize={note.fontSize}
        textAnchor={note.anchor}
        fill={colors.textMuted}
        time={time}
        start={5850}
        end={6400}>
        {note.text}
      </FadeText>
    </VisualStoryFrame>
  );
}

/** Linear search: positions are checked one by one until the value appears. */
export function LinearSearchVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["linear-search"];
  const spec = VISUAL_SPECS["linear-search"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient } = story;
  const header = layoutText(layout, "header");
  const result = layoutText(layout, "result");
  const note = layoutText(layout, "note");
  const search = linearSearchSteps(SEARCH_VALUES, 16);
  const beatStarts = [1400, 2800, 4200, 5600];
  const checks = search.steps.map((step, index) => {
    const start = beatStarts[index] ?? 5600;
    return {
      position: step.position,
      start: start + 120,
      end: step.found ? 7000 : start + 950,
      keep: step.found,
      stroke: step.found ? colors.success : colors.accent
    };
  });

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <FadeText
        x={header.x}
        y={header.y}
        fontSize={header.fontSize}
        textAnchor={header.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        time={time}
        start={0}
        end={600}>
        {header.text}
      </FadeText>
      {SEARCH_VALUES.map((value, index) => {
        const position = index + 1;
        const box = layoutBox(layout, `pos${position}`);
        const val = layoutText(layout, `val${position}`);
        const idx = layoutText(layout, `idx${position}`);
        const check = checks.find((item) => item.position === position);
        return (
          <g key={position}>
            <StoryCell
              box={box}
              x={box.x + box.w / 2}
              y={val.y}
              fontSize={val.fontSize}
              value={String(value)}
              time={time}
              ambient={ambient}
              revealStart={120 + index * 120}
              revealEnd={640 + index * 120}
              valueStart={550 + index * 110}
              valueEnd={1050 + index * 110}
              doneStart={6800}
              doneEnd={7200}
              highlightStart={check?.start ?? -1}
              highlightEnd={check?.end ?? -1}
              highlightKeep={check?.keep ?? false}
              highlightStroke={check?.stroke ?? colors.accent}
            />
            <FadeText
              x={idx.x}
              y={idx.y}
              fontSize={idx.fontSize}
              textAnchor={idx.anchor}
              fill={colors.textMuted}
              time={time}
              start={500 + index * 110}
              end={1000 + index * 110}>
              {idx.text}
            </FadeText>
          </g>
        );
      })}
      <FadeText
        x={result.x}
        y={result.y}
        fontSize={result.fontSize}
        textAnchor={result.anchor}
        fill={colors.success}
        fontWeight="800"
        time={time}
        start={6000}
        end={6600}>
        {result.text}
      </FadeText>
      <FadeText
        x={note.x}
        y={note.y}
        fontSize={note.fontSize}
        textAnchor={note.anchor}
        fill={colors.textMuted}
        time={time}
        start={6450}
        end={7000}>
        {note.text}
      </FadeText>
    </VisualStoryFrame>
  );
}

function DimOverlay({
  box,
  time,
  start,
  end
}: {
  box: VisualBox;
  time: SharedValue<number>;
  start: number;
  end: number;
}) {
  const props = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, start, end) * 0.72
  }));
  return (
    <AnimatedRect
      x={box.x}
      y={box.y}
      width={box.w}
      height={box.h}
      rx={10}
      fill={colors.bg}
      animatedProps={props}
    />
  );
}

/** Binary search: ordered list halved with DIV, discarding the useless side. */
export function BinarySearchVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["binary-search"];
  const spec = VISUAL_SPECS["binary-search"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient } = story;
  const target = layoutText(layout, "target");
  const bounds = layoutText(layout, "bounds");
  const found = layoutText(layout, "found");
  const note = layoutText(layout, "note");
  const extra = layout.extraTexts ?? [];
  const boundsEarly = extra[0] ?? "inicio = 1 · medio = 4 · fin = 7";
  const boundsMiddle = extra[1] ?? "inicio = 5 · medio = 6 · fin = 7";
  const search = binarySearchSteps(BINARY_VALUES, 38);
  const steps = search.steps;
  const step0 = steps[0];
  const step1 = steps[1];
  const step2 = steps[2];
  const discardWindows = [
    { range: step0?.discardedRange ?? null, start: 3400, end: 4100 },
    { range: step1?.discardedRange ?? null, start: 5500, end: 6100 }
  ];
  const midHighlights = [
    { boxId: `pos${step0?.middle ?? 1}`, start: 1800, end: 3150, keep: false, stroke: colors.accent },
    { boxId: `pos${step1?.middle ?? 1}`, start: 5050, end: 5650, keep: false, stroke: colors.warning },
    { boxId: `pos${step2?.middle ?? 1}`, start: 7000, end: 7600, keep: true, stroke: colors.success }
  ];

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <FadeText
        x={target.x}
        y={target.y}
        fontSize={target.fontSize}
        textAnchor={target.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        time={time}
        start={0}
        end={600}>
        {target.text}
      </FadeText>
      {BINARY_VALUES.map((value, index) => {
        const position = index + 1;
        const box = layoutBox(layout, `pos${position}`);
        const val = layoutText(layout, `val${position}`);
        const idx = layoutText(layout, `idx${position}`);
        return (
          <g key={position}>
            <RevealRect
              box={box}
              rx={10}
              fill={colors.surfaceRaised}
              stroke={colors.border}
              time={time}
              ambient={ambient}
              start={120 + index * 90}
              end={620 + index * 90}
              doneStart={8000}
              doneEnd={8400}
            />
            <FadeText
              x={val.x}
              y={val.y}
              fontSize={val.fontSize}
              textAnchor={val.anchor}
              fill={colors.text}
              fontWeight="800"
              time={time}
              start={480 + index * 80}
              end={920 + index * 80}>
              {val.text}
            </FadeText>
            <FadeText
              x={idx.x}
              y={idx.y}
              fontSize={idx.fontSize}
              textAnchor={idx.anchor}
              fill={colors.textMuted}
              time={time}
              start={450 + index * 80}
              end={900 + index * 80}>
              {idx.text}
            </FadeText>
          </g>
        );
      })}
      {BINARY_VALUES.map((_, index) => {
        const position = index + 1;
        const window = discardWindows.find(
          (item) =>
            item.range !== null &&
            position >= item.range[0] &&
            position <= item.range[1]
        );
        if (!window) return null;
        return (
          <DimOverlay
            key={`dim-${position}`}
            box={layoutBox(layout, `pos${position}`)}
            time={time}
            start={window.start}
            end={window.end}
          />
        );
      })}
      {midHighlights.map((item, index) => (
        <HaloRect
          key={`mid-${index}`}
          box={layoutBox(layout, item.boxId)}
          time={time}
          start={item.start}
          end={item.end}
          color={item.stroke}
          keep={item.keep}
          rx={12}
          inset={2}
        />
      ))}
      <FadeText
        x={bounds.x}
        y={bounds.y}
        fontSize={bounds.fontSize}
        textAnchor={bounds.anchor}
        fill={colors.text}
        fontWeight="800"
        time={time}
        start={1450}
        end={1950}
        hideStart={4650}
        hideEnd={4900}>
        {boundsEarly}
      </FadeText>
      <FadeText
        x={bounds.x}
        y={bounds.y}
        fontSize={bounds.fontSize}
        textAnchor={bounds.anchor}
        fill={colors.text}
        fontWeight="800"
        time={time}
        start={4950}
        end={5350}
        hideStart={6550}
        hideEnd={6700}>
        {boundsMiddle}
      </FadeText>
      <FadeText
        x={bounds.x}
        y={bounds.y}
        fontSize={bounds.fontSize}
        textAnchor={bounds.anchor}
        fill={colors.success}
        fontWeight="800"
        time={time}
        start={6750}
        end={7150}>
        {bounds.text}
      </FadeText>
      <FadeText
        x={found.x}
        y={found.y}
        fontSize={found.fontSize}
        textAnchor={found.anchor}
        fill={colors.success}
        fontWeight="800"
        time={time}
        start={7200}
        end={7700}>
        {found.text}
      </FadeText>
      <FadeText
        x={note.x}
        y={note.y}
        fontSize={note.fontSize}
        textAnchor={note.anchor}
        fill={colors.textMuted}
        time={time}
        start={7800}
        end={8300}>
        {note.text}
      </FadeText>
    </VisualStoryFrame>
  );
}
