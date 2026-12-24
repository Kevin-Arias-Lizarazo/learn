import React from "react";
import Animated, { interpolate, useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Circle, Line, Path } from "react-native-svg";
import { colors } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { dashArray, lineLength } from "../../visuals/geometry";
import {
  divideConquerTrace,
  factorialTrace
} from "../../visuals/recursionRuns";
import {
  layoutBox,
  layoutText,
  VISUAL_LAYOUTS
} from "../../visuals/layout";
import { FadeText, HaloRect, RevealRect } from "./VisualParts";
import { useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedPath = Animated.createAnimatedComponent(Path);

interface VisualProps {
  replayKey: number;
}

const CALL_STARTS: Record<number, number> = { 3: 300, 2: 1700, 1: 2400, 0: 3300 };
const RETURN_STARTS: Record<number, number> = { 0: 4800, 1: 6600, 2: 7100, 3: 7600 };

/** Recursion stack: calls pile up to the base case and return in reverse order. */
export function RecursionStackVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["recursion-stack"];
  const spec = VISUAL_SPECS["recursion-stack"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient } = story;
  const header = layoutText(layout, "header");
  const note1 = layoutText(layout, "note1");
  const note2 = layoutText(layout, "note2");
  const trace = factorialTrace(3);
  const extra = layout.extraTexts ?? [];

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
      {trace.calls.map((call, index) => {
        const arg = call.arg;
        const box = layoutBox(layout, `call${arg}`);
        const finalText = layoutText(layout, `call${arg}`);
        const callStart = CALL_STARTS[arg] ?? 300;
        const returnStart = RETURN_STARTS[arg] ?? 4800;
        const callLabel = extra[index] ?? call.label;
        return (
          <React.Fragment key={arg}>
            <RevealRect
              box={box}
              rx={10}
              fill={call.base ? colors.successSoft : colors.surfaceRaised}
              stroke={call.base ? colors.success : colors.border}
              time={time}
              ambient={ambient}
              start={callStart}
              end={callStart + 420}
              doneStart={7900}
              doneEnd={8200}
            />
            <FadeText
              x={finalText.x}
              y={finalText.y}
              fontSize={finalText.fontSize}
              textAnchor={finalText.anchor}
              fill={colors.textSoft}
              time={time}
              start={callStart}
              end={callStart + 400}
              hideStart={returnStart - 200}
              hideEnd={returnStart}>
              {callLabel}
            </FadeText>
            <FadeText
              x={finalText.x}
              y={finalText.y}
              fontSize={finalText.fontSize}
              textAnchor={finalText.anchor}
              fill={arg === 3 ? colors.success : colors.text}
              fontWeight="800"
              time={time}
              start={returnStart}
              end={returnStart + 300}>
              {finalText.text}
            </FadeText>
            {arg === 0 ? (
              <HaloRect
                box={box}
                time={time}
                start={3400}
                end={4600}
                color={colors.warning}
                rx={12}
                inset={2}
                strokeWidth={2}
              />
            ) : null}
          </React.Fragment>
        );
      })}
      <HaloRect
        box={layoutBox(layout, "call3")}
        time={time}
        start={7650}
        end={8050}
        color={colors.success}
        keep
        rx={12}
        inset={2}
        strokeWidth={2.2}
      />
      <FadeText
        x={note1.x}
        y={note1.y}
        fontSize={note1.fontSize}
        textAnchor={note1.anchor}
        fill={colors.textSoft}
        time={time}
        start={4800}
        end={5300}>
        {note1.text}
      </FadeText>
      <FadeText
        x={note2.x}
        y={note2.y}
        fontSize={note2.fontSize}
        textAnchor={note2.anchor}
        fill={colors.textMuted}
        time={time}
        start={6600}
        end={7100}>
        {note2.text}
      </FadeText>
    </VisualStoryFrame>
  );
}

/** Divide and conquer: split the problem, solve the small parts, join them. */
export function DivideConquerVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["divide-conquer"];
  const spec = VISUAL_SPECS["divide-conquer"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient } = story;
  const trace = divideConquerTrace(8, 2);
  const problem = layoutText(layout, "problem");
  const half1 = layoutText(layout, "half1");
  const half2 = layoutText(layout, "half2");
  const solution = layoutText(layout, "solution");
  const partIds = ["part1", "part2", "part3", "part4"] as const;
  const partBoxes = partIds.map((id) => layoutBox(layout, id));
  const problemBox = layoutBox(layout, "problem");
  const half1Box = layoutBox(layout, "half1");
  const half2Box = layoutBox(layout, "half2");
  const solutionBox = layoutBox(layout, "solution");
  const topCenter = { x: problemBox.x + problemBox.w / 2, y: problemBox.y + problemBox.h };
  const solutionTop = {
    x: solutionBox.x + solutionBox.w / 2,
    y: solutionBox.y
  };
  const topArrows: Array<[number, number, number, number]> = [
    [topCenter.x - 26, topCenter.y + 2, half1Box.x + half1Box.w / 2, half1Box.y - 2],
    [topCenter.x + 26, topCenter.y + 2, half2Box.x + half2Box.w / 2, half2Box.y - 2]
  ];
  const midArrows: Array<[number, number, number, number]> = [
    [half1Box.x + 26, half1Box.y + half1Box.h, partBoxes[0]!.x + partBoxes[0]!.w / 2, partBoxes[0]!.y - 2],
    [half1Box.x + half1Box.w - 26, half1Box.y + half1Box.h, partBoxes[1]!.x + partBoxes[1]!.w / 2, partBoxes[1]!.y - 2],
    [half2Box.x + 26, half2Box.y + half2Box.h, partBoxes[2]!.x + partBoxes[2]!.w / 2, partBoxes[2]!.y - 2],
    [half2Box.x + half2Box.w - 26, half2Box.y + half2Box.h, partBoxes[3]!.x + partBoxes[3]!.w / 2, partBoxes[3]!.y - 2]
  ];
  const joinArrows: Array<[number, number, number, number]> = [
    [partBoxes[0]!.x + partBoxes[0]!.w / 2, partBoxes[0]!.y + partBoxes[0]!.h, solutionTop.x - 34, solutionTop.y + 2],
    [partBoxes[1]!.x + partBoxes[1]!.w / 2, partBoxes[1]!.y + partBoxes[1]!.h, solutionTop.x - 12, solutionTop.y + 2],
    [partBoxes[2]!.x + partBoxes[2]!.w / 2, partBoxes[2]!.y + partBoxes[2]!.h, solutionTop.x + 12, solutionTop.y + 2],
    [partBoxes[3]!.x + partBoxes[3]!.w / 2, partBoxes[3]!.y + partBoxes[3]!.h, solutionTop.x + 34, solutionTop.y + 2]
  ];
  const solvedParts =
    trace.levels.find((level) => level.kind === "solve")?.sizes.length ?? 4;
  const halfCount =
    trace.levels.find((level) => level.kind === "split")?.sizes.length ?? 2;

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect
        box={problemBox}
        rx={12}
        fill={colors.surfaceRaised}
        stroke={colors.primaryBright}
        time={time}
        ambient={ambient}
        start={100}
        end={750}
        doneStart={6900}
        doneEnd={7200}
      />
      <FadeText
        x={problem.x}
        y={problem.y}
        fontSize={problem.fontSize}
        textAnchor={problem.anchor}
        fill={colors.text}
        fontWeight="800"
        time={time}
        start={250}
        end={750}>
        {problem.text}
      </FadeText>
      {topArrows.map((points, index) => (
        <ArrowLine
          key={`top-${index}`}
          points={points}
          time={time}
          start={600 + index * 120}
          end={1250 + index * 120}
          color={colors.accent}
        />
      ))}
      {[half1, half2].slice(0, halfCount).map((text, index) => {
        const box = index === 0 ? half1Box : half2Box;
        return (
          <React.Fragment key={text.id}>
            <RevealRect
              box={box}
              rx={12}
              fill={colors.surface}
              stroke={colors.border}
              time={time}
              ambient={ambient}
              start={850 + index * 150}
              end={1450 + index * 150}
              doneStart={6900}
              doneEnd={7200}
            />
            <FadeText
              x={text.x}
              y={text.y}
              fontSize={text.fontSize}
              textAnchor={text.anchor}
              fill={colors.textSoft}
              fontWeight="800"
              time={time}
              start={1000 + index * 150}
              end={1500 + index * 150}>
              {text.text}
            </FadeText>
          </React.Fragment>
        );
      })}
      {midArrows.map((points, index) => (
        <ArrowLine
          key={`mid-${index}`}
          points={points}
          time={time}
          start={1950 + index * 130}
          end={2600 + index * 130}
          color={colors.primaryBright}
        />
      ))}
      {partIds.slice(0, solvedParts).map((id, index) => {
        const box = partBoxes[index]!;
        const text = layoutText(layout, id);
        const checkStart = 3650 + index * 220;
        return (
          <React.Fragment key={id}>
            <RevealRect
              box={box}
              rx={10}
              fill={colors.surfaceRaised}
              stroke={colors.border}
              time={time}
              ambient={ambient}
              start={2150 + index * 170}
              end={2750 + index * 170}
              doneStart={6900}
              doneEnd={7200}
            />
            <FadeText
              x={text.x}
              y={text.y}
              fontSize={text.fontSize}
              textAnchor={text.anchor}
              fill={colors.text}
              fontWeight="800"
              time={time}
              start={2300 + index * 170}
              end={2800 + index * 170}>
              {text.text}
            </FadeText>
            <HaloRect
              box={box}
              time={time}
              start={checkStart}
              end={checkStart + 450}
              color={colors.success}
              keep
              rx={12}
              inset={2}
              strokeWidth={2}
            />
            <CheckBadge
              x={box.x + box.w - 11}
              y={box.y + box.h / 2}
              time={time}
              start={checkStart}
            />
          </React.Fragment>
        );
      })}
      {joinArrows.map((points, index) => (
        <ArrowLine
          key={`join-${index}`}
          points={points}
          time={time}
          start={5350 + index * 130}
          end={6100 + index * 130}
          color={colors.success}
        />
      ))}
      <RevealRect
        box={solutionBox}
        rx={12}
        fill={colors.successSoft}
        stroke={colors.success}
        time={time}
        ambient={ambient}
        start={6000}
        end={6650}
        doneStart={6800}
        doneEnd={7200}
      />
      <FadeText
        x={solution.x}
        y={solution.y}
        fontSize={solution.fontSize}
        textAnchor={solution.anchor}
        fill={colors.success}
        fontWeight="800"
        time={time}
        start={6250}
        end={6800}>
        {solution.text}
      </FadeText>
    </VisualStoryFrame>
  );
}

function ArrowLine({
  points,
  time,
  start,
  end,
  color
}: {
  points: readonly [number, number, number, number];
  time: SharedValue<number>;
  start: number;
  end: number;
  color: string;
}) {
  const [x1, y1, x2, y2] = points;
  const length = lineLength(x1, y1, x2, y2);
  const props = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, end);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [length, 0])
    };
  });
  return (
    <AnimatedLine
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeDasharray={dashArray(length)}
      animatedProps={props}
    />
  );
}

function CheckBadge({
  x,
  y,
  time,
  start
}: {
  x: number;
  y: number;
  time: SharedValue<number>;
  start: number;
}) {
  const circleProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, start + 400);
    return {
      r: interpolate(p, [0, 1], [0, 5.5]),
      opacity: p
    };
  });
  const checkProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, start + 120, start + 450)
  }));
  return (
    <>
      <AnimatedCircle cx={x} cy={y} fill={colors.success} animatedProps={circleProps} />
      <AnimatedPath
        d={`M ${x - 2.4} ${y} L ${x - 0.5} ${y + 2} L ${x + 2.8} ${y - 2}`}
        stroke={colors.bg}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        animatedProps={checkProps}
      />
    </>
  );
}
