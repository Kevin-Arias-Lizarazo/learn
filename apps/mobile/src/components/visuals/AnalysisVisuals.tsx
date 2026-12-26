import React from "react";
import Animated, { interpolate, useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Circle, ClipPath, Defs, G, Line, Path, Rect } from "react-native-svg";
import { colors } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { dashArray, lineLength } from "../../visuals/geometry";
import {
  algorithmChecks,
  growthChart,
  growthWork,
  stepCounterRun,
  testCaseResults,
  type GrowthKey
} from "../../visuals/analysisRuns";
import {
  layoutBox,
  layoutText,
  VISUAL_LAYOUTS
} from "../../visuals/layout";
import { FadeText, HaloRect, RevealRect } from "./VisualParts";
import { useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedRect = Animated.createAnimatedComponent(Rect);

interface VisualProps {
  replayKey: number;
}

interface CurveSeries {
  kind: GrowthKey;
  boxId: string;
  color: string;
  start: number;
  end: number;
}

const GROWTH_COLORS: Record<GrowthKey, string> = {
  constante: colors.textMuted,
  logaritmico: colors.accent,
  lineal: colors.primaryBright,
  cuadratico: colors.warning
};

const GROWTH_WINDOWS: Record<GrowthKey, { start: number; end: number }> = {
  constante: { start: 1700, end: 2500 },
  logaritmico: { start: 3400, end: 4600 },
  lineal: { start: 3400, end: 4600 },
  cuadratico: { start: 5200, end: 6400 }
};

/** Growth curves: one shared-scale chart with the four real growth functions. */
export function GrowthCurvesVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["growth-curves"];
  const spec = VISUAL_SPECS["growth-curves"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient } = story;
  const plotBox = layoutBox(layout, "plot");
  const xAxis = layoutText(layout, "xAxis");
  const yAxis = layoutText(layout, "yAxis");
  const bottom = layoutText(layout, "bottom");
  const chart = growthChart(8, 9);
  const plotLeft = plotBox.x + 14;
  const plotRight = plotBox.x + plotBox.w - 10;
  const plotTop = plotBox.y + 10;
  const plotBottom = plotBox.y + plotBox.h - 8;
  const series = chart.series.map((item) => {
    const label = layoutText(layout, item.kind);
    const window = GROWTH_WINDOWS[item.kind];
    // Sampled finely so the curves look smooth; same scale for all four.
    const curve = Array.from({ length: 43 }, (_, index) => {
      const share = index / 42;
      const work = growthWork(item.kind, 1 + share * (chart.maxN - 1));
      return {
        x: plotLeft + share * (plotRight - plotLeft),
        y: plotBottom - (work / chart.yMax) * (plotBottom - plotTop)
      };
    });
    const path = curve
      .map(
        (point, index) =>
          `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`
      )
      .join(" ");
    let length = 0;
    for (let index = 1; index < curve.length; index += 1) {
      const previous = curve[index - 1]!;
      const current = curve[index]!;
      length += lineLength(previous.x, previous.y, current.x, current.y);
    }
    return {
      kind: item.kind,
      color: GROWTH_COLORS[item.kind],
      window,
      label,
      path,
      length
    };
  });

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <Defs>
        <ClipPath id="growth-plot-clip">
          <Rect x={plotBox.x} y={plotBox.y} width={plotBox.w} height={plotBox.h} rx={12} />
        </ClipPath>
      </Defs>
      <RevealRect
        box={plotBox}
        rx={12}
        fill={colors.surface}
        stroke={colors.border}
        time={time}
        ambient={ambient}
        start={0}
        end={850}
        doneStart={6600}
        doneEnd={7000}
      />
      <Line
        x1={plotLeft}
        y1={plotTop}
        x2={plotLeft}
        y2={plotBottom}
        stroke={colors.border}
        strokeWidth={1.4}
      />
      <Line
        x1={plotLeft}
        y1={plotBottom}
        x2={plotRight}
        y2={plotBottom}
        stroke={colors.border}
        strokeWidth={1.4}
      />
      <FadeText
        x={yAxis.x}
        y={yAxis.y}
        fontSize={yAxis.fontSize}
        textAnchor={yAxis.anchor}
        fill={colors.textMuted}
        time={time}
        start={100}
        end={650}>
        {yAxis.text}
      </FadeText>
      <FadeText
        x={xAxis.x}
        y={xAxis.y}
        fontSize={xAxis.fontSize}
        textAnchor={xAxis.anchor}
        fill={colors.textMuted}
        time={time}
        start={150}
        end={700}>
        {xAxis.text}
      </FadeText>
      <G clipPath="url(#growth-plot-clip)">
        {series.map((item) => (
          <CurvePath
            key={item.kind}
            path={item.path}
            length={item.length}
            color={item.color}
            time={time}
            start={item.window.start}
            end={item.window.end}
          />
        ))}
      </G>
      {series.map((item) => (
        <FadeText
          key={`label-${item.kind}`}
          x={item.label.x}
          y={item.label.y}
          fontSize={item.label.fontSize}
          textAnchor={item.label.anchor}
          fill={item.color}
          fontWeight="800"
          time={time}
          start={item.window.start}
          end={item.window.start + 450}>
          {item.label.text}
        </FadeText>
      ))}
      <FadeText
        x={bottom.x}
        y={bottom.y}
        fontSize={bottom.fontSize}
        textAnchor={bottom.anchor}
        fill={colors.textMuted}
        time={time}
        start={6300}
        end={6800}>
        {bottom.text}
      </FadeText>
    </VisualStoryFrame>
  );
}

function CurvePath({
  path,
  length,
  color,
  time,
  start,
  end
}: {
  path: string;
  length: number;
  color: string;
  time: SharedValue<number>;
  start: number;
  end: number;
}) {
  const props = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, end);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [length, 0])
    };
  });
  return (
    <AnimatedPath
      d={path}
      fill="none"
      stroke={color}
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dashArray(length)}
      animatedProps={props}
    />
  );
}

/** Step counter: each executed line adds one to the counter while it runs. */
export function StepCounterVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["step-counter"];
  const spec = VISUAL_SPECS["step-counter"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient } = story;
  const codeBox = layoutBox(layout, "code");
  const counterBox = layoutBox(layout, "counter");
  const label = layoutText(layout, "label");
  const value = layoutText(layout, "value");
  const note = layoutText(layout, "note");
  const lines = [1, 2, 3, 4].map((line) => layoutText(layout, `line${line}`));
  const run = stepCounterRun();
  const extra = layout.extraTexts ?? [];
  const beatStarts = [0, 1400, 2800, 4200, 5600];
  const incrementTimes = [2000, 3400, 4800, 6200];
  const valueWindows = [
    { start: 500, end: 800, hideStart: 1850, hideEnd: 2000 },
    { start: 2000, end: 2200, hideStart: 3250, hideEnd: 3400 },
    { start: 3400, end: 3600, hideStart: 4650, hideEnd: 4800 },
    { start: 4800, end: 5000, hideStart: 6050, hideEnd: 6200 }
  ];
  const valueColors = [colors.textDim, colors.accent, colors.warning, colors.primaryBright];

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect
        box={codeBox}
        rx={14}
        fill={colors.surface}
        stroke={colors.border}
        time={time}
        ambient={ambient}
        start={0}
        end={800}
        doneStart={6300}
        doneEnd={6900}
      />
      <RevealRect
        box={counterBox}
        rx={16}
        fill={colors.surfaceRaised}
        stroke={colors.primaryBright}
        time={time}
        ambient={ambient}
        start={300}
        end={1000}
        doneStart={6300}
        doneEnd={6900}
      />
      {lines.map((line, index) => {
        const highlightStart = beatStarts[index + 1]! + 120;
        const highlightEnd = highlightStart + 700;
        return (
          <React.Fragment key={line.id ?? index}>
            <LineHighlight
              x={codeBox.x + 6}
              y={line.y - 13}
              width={codeBox.w - 12}
              height={18}
              time={time}
              start={highlightStart}
              end={highlightEnd}
            />
            <FadeText
              x={line.x}
              y={line.y}
              fontSize={line.fontSize}
              textAnchor={line.anchor}
              fill={index === 3 ? colors.accent : colors.textSoft}
              time={time}
              start={300 + index * 100}
              end={800 + index * 100}>
              {line.text}
            </FadeText>
          </React.Fragment>
        );
      })}
      <FadeText
        x={label.x}
        y={label.y}
        fontSize={label.fontSize}
        textAnchor={label.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        time={time}
        start={450}
        end={900}>
        {label.text}
      </FadeText>
      {run.events.slice(0, 4).map((event, index) => {
        const window = valueWindows[index]!;
        return (
          <FadeText
            key={`count-${event.step}`}
            x={value.x}
            y={value.y}
            fontSize={value.fontSize}
            textAnchor={value.anchor}
            fill={valueColors[index]!}
            fontWeight="800"
            time={time}
            start={window.start}
            end={window.end}
            hideStart={window.hideStart}
            hideEnd={window.hideEnd}>
            {extra[index] ?? String(event.step)}
          </FadeText>
        );
      })}
      <FadeText
        x={value.x}
        y={value.y}
        fontSize={value.fontSize}
        textAnchor={value.anchor}
        fill={colors.success}
        fontWeight="800"
        time={time}
        start={incrementTimes[3]!}
        end={6500}>
        {String(run.finalCount)}
      </FadeText>
      <FadeText
        x={note.x}
        y={note.y}
        fontSize={note.fontSize}
        textAnchor={note.anchor}
        fill={colors.textMuted}
        time={time}
        start={6300}
        end={6800}>
        {note.text}
      </FadeText>
    </VisualStoryFrame>
  );
}

function LineHighlight({
  x,
  y,
  width,
  height,
  time,
  start,
  end
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  time: SharedValue<number>;
  start: number;
  end: number;
}) {
  const props = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, end);
    return { opacity: p > 0 && p < 1 ? 0.9 : 0 };
  });
  return (
    <AnimatedRect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={6}
      fill={colors.primaryDeep}
      animatedProps={props}
    />
  );
}

/** Test cases: normal, edge and invalid inputs compared with the expected result. */
export function TestCasesVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["test-cases"];
  const spec = VISUAL_SPECS["test-cases"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient } = story;
  const table = layoutBox(layout, "table");
  const head = layoutBox(layout, "head");
  const program = layoutText(layout, "program");
  const note = layoutText(layout, "note");
  const cases = testCaseResults();
  const rowIds = ["row1", "row2", "row3"] as const;
  const rowStarts = [1750, 3550, 5350];
  const headerIds = ["headCaso", "headEntrada", "headEsperado", "headResultado"] as const;
  const cellIds = [
    ["r1Caso", "r1In", "r1Exp", "r1Res"],
    ["r2Caso", "r2In", "r2Exp", "r2Res"],
    ["r3Caso", "r3In", "r3Exp", "r3Res"]
  ] as const;

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect
        box={table}
        rx={16}
        fill={colors.surface}
        stroke={colors.primaryBright}
        time={time}
        ambient={ambient}
        start={0}
        end={850}
        doneStart={6600}
        doneEnd={7000}
      />
      <RevealRect
        box={head}
        rx={8}
        fill={colors.primaryDeep}
        stroke={colors.primaryBright}
        time={time}
        ambient={ambient}
        start={250}
        end={1050}
      />
      <FadeText
        x={program.x}
        y={program.y}
        fontSize={program.fontSize}
        textAnchor={program.anchor}
        fill={colors.accent}
        fontWeight="800"
        time={time}
        start={150}
        end={750}>
        {program.text}
      </FadeText>
      {headerIds.map((id, index) => {
        const text = layoutText(layout, id);
        return (
          <FadeText
            key={id}
            x={text.x}
            y={text.y}
            fontSize={text.fontSize}
            textAnchor={text.anchor}
            fill={colors.text}
            fontWeight="800"
            time={time}
            start={550 + index * 100}
            end={1050 + index * 100}>
            {text.text}
          </FadeText>
        );
      })}
      {rowIds.map((rowId, rowIndex) => {
        const box = layoutBox(layout, rowId);
        const rowStart = rowStarts[rowIndex]!;
        const item = cases[rowIndex]!;
        const values = [
          item.label,
          item.input,
          item.expected,
          `${item.result} ${item.matches ? "✓" : "✗"}`
        ];
        return (
          <React.Fragment key={rowId}>
            <RevealRect
              box={box}
              rx={8}
              fill={colors.surfaceRaised}
              stroke={colors.border}
              time={time}
              ambient={ambient}
              start={rowStart}
              end={rowStart + 520}
            />
            {cellIds[rowIndex]!.map((cellId, cellIndex) => {
              const text = layoutText(layout, cellId);
              const isResult = cellIndex === 3;
              const start = isResult ? rowStart + 480 : rowStart + 140;
              return (
                <FadeText
                  key={cellId}
                  x={text.x}
                  y={text.y}
                  fontSize={text.fontSize}
                  textAnchor={text.anchor}
                  fill={isResult ? colors.success : colors.text}
                  fontWeight={isResult ? "800" : "700"}
                  time={time}
                  start={start}
                  end={start + 400}>
                  {values[cellIndex]!}
                </FadeText>
              );
            })}
            <HaloRect
              box={box}
              time={time}
              start={rowStart + 780}
              end={rowStart + 1200}
              color={colors.success}
              keep
              rx={10}
              inset={2}
              strokeWidth={2}
            />
          </React.Fragment>
        );
      })}
      <FadeText
        x={note.x}
        y={note.y}
        fontSize={note.fontSize}
        textAnchor={note.anchor}
        fill={colors.textMuted}
        time={time}
        start={6400}
        end={6900}>
        {note.text}
      </FadeText>
    </VisualStoryFrame>
  );
}

interface PropertyCard {
  id: "preciso" | "finito" | "correcto";
  boxId: string;
  titleId: string;
  descIds: readonly string[];
  haloStart: number;
  haloEnd: number;
  descStart: number;
  checkStart: number;
}

const PROPERTY_CARDS: PropertyCard[] = [
  {
    id: "preciso",
    boxId: "precise",
    titleId: "titleP",
    descIds: ["descP1", "descP2"],
    haloStart: 1500,
    haloEnd: 2600,
    descStart: 1750,
    checkStart: 2350
  },
  {
    id: "finito",
    boxId: "finish",
    titleId: "titleT",
    descIds: ["descT1", "descT2"],
    haloStart: 3100,
    haloEnd: 4200,
    descStart: 3350,
    checkStart: 3950
  },
  {
    id: "correcto",
    boxId: "correct",
    titleId: "titleC",
    descIds: ["descC1", "descC2", "descC3"],
    haloStart: 4700,
    haloEnd: 6000,
    descStart: 4950,
    checkStart: 5750
  }
];

/** Algorithm properties: precise, ends and gives the right answer. */
export function AlgorithmPropertiesVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["algorithm-properties"];
  const spec = VISUAL_SPECS["algorithm-properties"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient } = story;
  const header = layoutText(layout, "header");
  const note = layoutText(layout, "note");
  const checks = algorithmChecks();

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
      {PROPERTY_CARDS.map((card, index) => {
        const box = layoutBox(layout, card.boxId);
        const title = layoutText(layout, card.titleId);
        const check = checks.find((item) => item.id === card.id);
        return (
          <React.Fragment key={card.id}>
            <RevealRect
              box={box}
              rx={14}
              fill={colors.surfaceRaised}
              stroke={colors.border}
              time={time}
              ambient={ambient}
              start={120 + index * 180}
              end={760 + index * 180}
              doneStart={7400}
              doneEnd={7800}
            />
            <FadeText
              x={title.x}
              y={title.y}
              fontSize={title.fontSize}
              textAnchor={title.anchor}
              fill={colors.primaryBright}
              fontWeight="800"
              time={time}
              start={450 + index * 180}
              end={950 + index * 180}>
              {title.text}
            </FadeText>
            {card.descIds.map((descId, lineIndex) => {
              const text = layoutText(layout, descId);
              const start = card.descStart + lineIndex * 140;
              return (
                <FadeText
                  key={descId}
                  x={text.x}
                  y={text.y}
                  fontSize={text.fontSize}
                  textAnchor={text.anchor}
                  fill={colors.textSoft}
                  time={time}
                  start={start}
                  end={start + 350}>
                  {check?.lines[lineIndex] ?? text.text}
                </FadeText>
              );
            })}
            <HaloRect
              box={box}
              time={time}
              start={card.haloStart}
              end={card.haloEnd}
              color={colors.success}
              keep
              rx={16}
              inset={2}
              strokeWidth={2}
            />
            <PropertyCheck
              x={box.x + box.w / 2}
              y={box.y + box.h - 14}
              time={time}
              start={card.checkStart}
            />
          </React.Fragment>
        );
      })}
      <FadeText
        x={note.x}
        y={note.y}
        fontSize={note.fontSize}
        textAnchor={note.anchor}
        fill={colors.textMuted}
        time={time}
        start={6600}
        end={7200}>
        {note.text}
      </FadeText>
    </VisualStoryFrame>
  );
}

function PropertyCheck({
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
    const p = windowProgress(time.value, start, start + 380);
    return {
      r: interpolate(p, [0, 1], [0, 8]),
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
        d={`M ${x - 3.5} ${y} L ${x - 0.8} ${y + 2.8} L ${x + 4} ${y - 2.8}`}
        stroke={colors.bg}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        animatedProps={checkProps}
      />
    </>
  );
}
