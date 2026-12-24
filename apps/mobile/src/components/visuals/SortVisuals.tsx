import React from "react";
import Animated, { useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import {
  SORT_VALUES,
  bubbleSortSteps,
  insertionSortSteps,
  selectionSortSteps
} from "../../visuals/sortAlgorithms";
import {
  layoutBox,
  layoutText,
  VISUAL_LAYOUTS,
  type VisualLayout
} from "../../visuals/layout";
import { FadeText, HaloRect, RevealRect } from "./VisualParts";
import { framePosition, type MoveFrame } from "./motion";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedText = Animated.createAnimatedComponent(SvgText);

interface VisualProps {
  replayKey: number;
}

type SortLayoutKey = "selection-sort" | "bubble-sort" | "insertion-sort";

interface MoveWindow {
  array: readonly number[];
  start: number;
  end: number;
}

interface SortedMark {
  position: number;
  start: number;
  end: number;
}

const TOKEN_COLORS = [colors.primaryBright, colors.accent, colors.warning, colors.success] as const;

function ArrayBoard({
  layoutKey,
  initial,
  moves,
  sortedMarks,
  time,
  ambient,
  resultStart,
  noteStart,
  doneStart,
  doneEnd
}: {
  layoutKey: SortLayoutKey;
  initial: readonly number[];
  moves: readonly MoveWindow[];
  sortedMarks: readonly SortedMark[];
  time: SharedValue<number>;
  ambient: SharedValue<number>;
  resultStart: number;
  noteStart: number;
  doneStart: number;
  doneEnd: number;
}) {
  const layout: VisualLayout = VISUAL_LAYOUTS[layoutKey];
  const header = layoutText(layout, "header");
  const result = layoutText(layout, "result");
  const note = layoutText(layout, "note");
  const firstValue = layoutText(layout, "val1");
  const boxes = initial.map((_, index) =>
    layoutBox(layout, `pos${index + 1}`)
  );
  const centers = boxes.map((box) => box.x + box.w / 2);
  const tokens = initial.map((value, index) => {
    const frames: MoveFrame[] = [];
    let previousArray = [...initial];
    for (const move of moves) {
      const previousPosition = previousArray.indexOf(value);
      const nextPosition = move.array.indexOf(value);
      if (previousPosition !== nextPosition) {
        const fromX = centers[previousPosition]!;
        const toX = centers[nextPosition]!;
        frames.push({
          start: move.start,
          end: move.end,
          fromX,
          toX,
          arc: toX > fromX ? -12 : 12
        });
      }
      previousArray = [...move.array];
    }
    return {
      value,
      color: TOKEN_COLORS[index % TOKEN_COLORS.length]!,
      initialX: centers[index]!,
      frames
    };
  });

  return (
    <>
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
      {boxes.map((box, index) => (
        <React.Fragment key={`box-${index + 1}`}>
          <RevealRect
            box={box}
            rx={12}
            fill={colors.surfaceRaised}
            stroke={colors.border}
            time={time}
            ambient={ambient}
            start={120 + index * 140}
            end={700 + index * 140}
            doneStart={doneStart}
            doneEnd={doneEnd}
          />
          <FadeText
            x={layoutText(layout, `idx${index + 1}`).x}
            y={layoutText(layout, `idx${index + 1}`).y}
            fontSize={layoutText(layout, `idx${index + 1}`).fontSize}
            textAnchor={layoutText(layout, `idx${index + 1}`).anchor}
            fill={colors.textMuted}
            time={time}
            start={450 + index * 120}
            end={950 + index * 120}>
            {layoutText(layout, `idx${index + 1}`).text}
          </FadeText>
        </React.Fragment>
      ))}
      {sortedMarks.map((mark) => (
        <HaloRect
          key={`sorted-${mark.position}`}
          box={layoutBox(layout, `pos${mark.position}`)}
          time={time}
          start={mark.start}
          end={mark.end}
          color={colors.success}
          keep
          rx={14}
          inset={3}
          strokeWidth={2}
        />
      ))}
      {tokens.map((token) => (
        <SortToken
          key={token.value}
          value={String(token.value)}
          color={token.color}
          time={time}
          ambient={ambient}
          frames={token.frames}
          initialX={token.initialX}
          baseY={firstValue.y}
          fontSize={firstValue.fontSize}
          doneStart={doneStart}
          doneEnd={doneEnd}
        />
      ))}
      <FadeText
        x={result.x}
        y={result.y}
        fontSize={result.fontSize}
        textAnchor={result.anchor}
        fill={colors.success}
        fontWeight="800"
        time={time}
        start={resultStart}
        end={resultStart + 500}>
        {result.text}
      </FadeText>
      <FadeText
        x={note.x}
        y={note.y}
        fontSize={note.fontSize}
        textAnchor={note.anchor}
        fill={colors.textMuted}
        time={time}
        start={noteStart}
        end={noteStart + 500}>
        {note.text}
      </FadeText>
    </>
  );
}

function SortToken({
  value,
  color,
  time,
  ambient,
  frames,
  initialX,
  baseY,
  fontSize,
  doneStart,
  doneEnd
}: {
  value: string;
  color: string;
  time: SharedValue<number>;
  ambient: SharedValue<number>;
  frames: readonly MoveFrame[];
  initialX: number;
  baseY: number;
  fontSize: number;
  doneStart: number;
  doneEnd: number;
}) {
  const props = useAnimatedProps(() => {
    const position = framePosition(time.value, frames, initialX, baseY);
    const done = windowProgress(time.value, doneStart, doneEnd);
    const pulse = ambientPulse(ambient.value, done);
    return {
      x: position.x,
      y: position.y + (pulse - 0.5) * 3,
      opacity: windowProgress(time.value, 550, 1050)
    };
  });
  return (
    <AnimatedText
      x={initialX}
      y={baseY}
      fontSize={fontSize}
      fontWeight="800"
      textAnchor="middle"
      fill={color}
      animatedProps={props}
      fontFamily={svgFontFamily}>
      {value}
    </AnimatedText>
  );
}

/** Selection sort: the smallest of the unsorted part moves to the front. */
export function SelectionSortVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["selection-sort"];
  const story = useVisualStory(spec, replayKey);
  const run = selectionSortSteps(SORT_VALUES);
  const beatStarts = [0, 1500, 3200, 4900, 6500];
  const moves: MoveWindow[] = run.passes.map((pass, index) => ({
    array: pass.array,
    start: beatStarts[index + 1]! + 400,
    end: beatStarts[index + 1]! + 1200
  }));
  const sortedMarks: SortedMark[] = run.passes.map((pass, index) => ({
    position: pass.sortedCount,
    start: beatStarts[index + 1]! + 1200,
    end: beatStarts[index + 1]! + 1500
  }));
  sortedMarks.push({ position: 4, start: 6600, end: 7000 });

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <ArrayBoard
        layoutKey="selection-sort"
        initial={SORT_VALUES}
        moves={moves}
        sortedMarks={sortedMarks}
        time={story.time}
        ambient={story.ambient}
        resultStart={6700}
        noteStart={7100}
        doneStart={7400}
        doneEnd={7800}
      />
    </VisualStoryFrame>
  );
}

/** Bubble sort: neighbours in the wrong order swap; the largest ends last. */
export function BubbleSortVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["bubble-sort"];
  const story = useVisualStory(spec, replayKey);
  const run = bubbleSortSteps(SORT_VALUES);
  const beatStarts = [0, 1600, 3000, 4600, 6100];
  const passSeen = new Map<number, number>();
  const slotInBeat = new Map<number, number>();
  const passEnds = new Map<number, number>();
  const moves: MoveWindow[] = run.events.map((event) => {
    const passIndex = passSeen.get(event.pass) ?? 0;
    passSeen.set(event.pass, passIndex + 1);
    const beatIndex =
      event.pass === 1 && passIndex === 0 ? 1 : event.pass + 1;
    const slot = slotInBeat.get(beatIndex) ?? 0;
    slotInBeat.set(beatIndex, slot + 1);
    const start = beatStarts[beatIndex]! + 250 + slot * 600;
    const end = start + 450;
    passEnds.set(event.pass, Math.max(passEnds.get(event.pass) ?? 0, end));
    return { array: event.array, start, end };
  });
  const passOrder = [1, 2, 3];
  const bubblePositions = [4, 3, 2, 1];
  const sortedMarks: SortedMark[] = passOrder.map((pass, index) => {
    const end = passEnds.get(pass) ?? beatStarts[pass]! + 700;
    return { position: bubblePositions[index]!, start: end, end: end + 350 };
  });
  const lastPassEnd = passEnds.get(3) ?? 6800;
  sortedMarks.push({
    position: 1,
    start: lastPassEnd + 100,
    end: lastPassEnd + 450
  });

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <ArrayBoard
        layoutKey="bubble-sort"
        initial={SORT_VALUES}
        moves={moves}
        sortedMarks={sortedMarks}
        time={story.time}
        ambient={story.ambient}
        resultStart={7000}
        noteStart={7250}
        doneStart={7400}
        doneEnd={7800}
      />
    </VisualStoryFrame>
  );
}

/** Insertion sort: each value enters its place among the sorted ones. */
export function InsertionSortVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["insertion-sort"];
  const story = useVisualStory(spec, replayKey);
  const run = insertionSortSteps(SORT_VALUES);
  const beatStarts = [0, 1500, 3100, 4700, 6300];
  const moves: MoveWindow[] = run.steps.map((step, index) => ({
    array: step.array,
    start: beatStarts[index + 1]! + 400,
    end: beatStarts[index + 1]! + 1200
  }));
  const sortedMarks: SortedMark[] = [
    { position: 1, start: 800, end: 1200 },
    ...run.steps.map((step, index) => ({
      position: step.step + 1,
      start: moves[index]!.end,
      end: moves[index]!.end + 300
    }))
  ];

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <ArrayBoard
        layoutKey="insertion-sort"
        initial={SORT_VALUES}
        moves={moves}
        sortedMarks={sortedMarks}
        time={story.time}
        ambient={story.ambient}
        resultStart={6600}
        noteStart={7000}
        doneStart={7400}
        doneEnd={7800}
      />
    </VisualStoryFrame>
  );
}
