import React from "react";
import Animated, { interpolate, useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Circle, Line, Path } from "react-native-svg";
import { colors } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { dashArray, lineLength } from "../../visuals/geometry";
import {
  DIVIDE_VALUES,
  divideConquerMaximum,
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

/** Divide and conquer: split [4, 9, 2, 7], solve halves and join the answer. */
export function DivideConquerVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["divide-conquer"];
  const spec = VISUAL_SPECS["divide-conquer"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient } = story;
  const run = divideConquerMaximum(DIVIDE_VALUES);
  const problem = layoutText(layout, "problem");
  const halfTexts = [layoutText(layout, "half1"), layoutText(layout, "half2")];
  const answerTexts = [layoutText(layout, "answer1"), layoutText(layout, "answer2")];
  const solution = layoutText(layout, "solution");
  const partIds = ["part1", "part2", "part3", "part4"] as const;
  const partBoxes = partIds.map((id) => layoutBox(layout, id));
  const problemBox = layoutBox(layout, "problem");
  const halfBoxes = [layoutBox(layout, "half1"), layoutBox(layout, "half2")];
  const answerBoxes = [layoutBox(layout, "answer1"), layoutBox(layout, "answer2")];
  const solutionBox = layoutBox(layout, "solution");
  const problemLabel = `mayor de [${run.values.join(", ")}]`;
  const halfLabels = [
    `[${run.split.left.join(", ")}]`,
    `[${run.split.right.join(", ")}]`
  ];
  const partLabels = run.values.map(String);
  const answerLabels = run.halves.map((half) => `mayor ${half.result}`);
  const solutionLabel = `resultado: ${run.final}`;
  const topArrows: Array<[number, number, number, number]> = halfBoxes.map(
    (box, index) => [
      problemBox.x + (index === 0 ? 40 : problemBox.w - 40),
      problemBox.y + problemBox.h + 2,
      box.x + box.w / 2,
      box.y - 2
    ]
  );
  const midArrows: Array<[number, number, number, number]> = [
    [halfBoxes[0]!.x + 26, halfBoxes[0]!.y + halfBoxes[0]!.h, partBoxes[0]!.x + partBoxes[0]!.w / 2, partBoxes[0]!.y - 2],
    [halfBoxes[0]!.x + halfBoxes[0]!.w - 26, halfBoxes[0]!.y + halfBoxes[0]!.h, partBoxes[1]!.x + partBoxes[1]!.w / 2, partBoxes[1]!.y - 2],
    [halfBoxes[1]!.x + 26, halfBoxes[1]!.y + halfBoxes[1]!.h, partBoxes[2]!.x + partBoxes[2]!.w / 2, partBoxes[2]!.y - 2],
    [halfBoxes[1]!.x + halfBoxes[1]!.w - 26, halfBoxes[1]!.y + halfBoxes[1]!.h, partBoxes[3]!.x + partBoxes[3]!.w / 2, partBoxes[3]!.y - 2]
  ];
  const solveArrows: Array<[number, number, number, number]> = [
    [partBoxes[0]!.x + partBoxes[0]!.w / 2, partBoxes[0]!.y + partBoxes[0]!.h, answerBoxes[0]!.x + answerBoxes[0]!.w / 2 - 16, answerBoxes[0]!.y - 2],
    [partBoxes[1]!.x + partBoxes[1]!.w / 2, partBoxes[1]!.y + partBoxes[1]!.h, answerBoxes[0]!.x + answerBoxes[0]!.w / 2 + 16, answerBoxes[0]!.y - 2],
    [partBoxes[2]!.x + partBoxes[2]!.w / 2, partBoxes[2]!.y + partBoxes[2]!.h, answerBoxes[1]!.x + answerBoxes[1]!.w / 2 - 16, answerBoxes[1]!.y - 2],
    [partBoxes[3]!.x + partBoxes[3]!.w / 2, partBoxes[3]!.y + partBoxes[3]!.h, answerBoxes[1]!.x + answerBoxes[1]!.w / 2 + 16, answerBoxes[1]!.y - 2]
  ];
  const joinArrows: Array<[number, number, number, number]> = [
    [answerBoxes[0]!.x + answerBoxes[0]!.w / 2, answerBoxes[0]!.y + answerBoxes[0]!.h, solutionBox.x + 42, solutionBox.y - 2],
    [answerBoxes[1]!.x + answerBoxes[1]!.w / 2, answerBoxes[1]!.y + answerBoxes[1]!.h, solutionBox.x + solutionBox.w - 42, solutionBox.y - 2]
  ];
  const solvedParts = run.leaves.length;
  const halfCount = run.halves.length;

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
        doneStart={6800}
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
        {problemLabel}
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
      {halfTexts.slice(0, halfCount).map((text, index) => {
        const box = halfBoxes[index]!;
        return (
          <React.Fragment key={text.id ?? index}>
            <RevealRect
              box={box}
              rx={12}
              fill={colors.surface}
              stroke={colors.border}
              time={time}
              ambient={ambient}
              start={850 + index * 150}
              end={1450 + index * 150}
              doneStart={6800}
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
              {halfLabels[index] ?? text.text}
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
              doneStart={6800}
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
              {partLabels[index] ?? text.text}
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
      {solveArrows.map((points, index) => (
        <ArrowLine
          key={`solve-${index}`}
          points={points}
          time={time}
          start={3500 + index * 130}
          end={4050 + index * 130}
          color={colors.primaryBright}
        />
      ))}
      {answerTexts.map((text, index) => {
        const box = answerBoxes[index]!;
        return (
          <React.Fragment key={text.id ?? index}>
            <RevealRect
              box={box}
              rx={10}
              fill={colors.surfaceRaised}
              stroke={colors.success}
              time={time}
              ambient={ambient}
              start={3850 + index * 200}
              end={4450 + index * 200}
              doneStart={6800}
              doneEnd={7200}
            />
            <FadeText
              x={text.x}
              y={text.y}
              fontSize={text.fontSize}
              textAnchor={text.anchor}
              fill={colors.success}
              fontWeight="800"
              time={time}
              start={4050 + index * 200}
              end={4550 + index * 200}>
              {answerLabels[index] ?? text.text}
            </FadeText>
            <HaloRect
              box={box}
              time={time}
              start={4500 + index * 150}
              end={4900 + index * 150}
              color={colors.success}
              keep
              rx={12}
              inset={2}
              strokeWidth={2}
            />
          </React.Fragment>
        );
      })}
      {joinArrows.map((points, index) => (
        <ArrowLine
          key={`join-${index}`}
          points={points}
          time={time}
          start={5350 + index * 150}
          end={5950 + index * 150}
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
        {solutionLabel}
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
