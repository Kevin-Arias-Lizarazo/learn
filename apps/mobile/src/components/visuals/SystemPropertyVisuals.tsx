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
import { ambientDrift, ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedText = Animated.createAnimatedComponent(SvgText);

interface VisualProps {
  replayKey: number;
}

/** Synergy: separate people cannot move the load; together they lift it. */
export function SynergyVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS.synergy;
  const story = useVisualStory(VISUAL_SPECS.synergy, replayKey);
  const { time, ambient } = story;

  const separate = layoutBox(layout, "separadas");
  const together = layoutBox(layout, "juntas");
  const loadLeft = layoutBox(layout, "loadLeft");
  const loadRight = layoutBox(layout, "loadRight");
  const titleLeft = layoutText(layout, "titleLeft");
  const titleRight = layoutText(layout, "titleRight");
  const loadLeftText = layoutText(layout, "loadLeftText");
  const loadRightText = layoutText(layout, "loadRightText");
  const note = layoutText(layout, "note");

  const leftPanelLength = roundedRectPerimeter(separate.w, separate.h, 18);
  const rightPanelLength = roundedRectPerimeter(together.w, together.h, 18);
  const leftLoadLength = roundedRectPerimeter(loadLeft.w, loadLeft.h, 10);
  const rightLoadLength = roundedRectPerimeter(loadRight.w, loadRight.h, 10);

  const leftPanelProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 900),
    strokeDashoffset: interpolate(
      windowProgress(time.value, 0, 1200),
      [0, 1],
      [leftPanelLength, 0]
    )
  }));
  const rightPanelProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 2700, 3900);
    const done = windowProgress(time.value, 5500, 6200);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [rightPanelLength, 0]),
      fillOpacity: 0.4 + pulse * 0.25
    };
  });
  const leftLoadProps = useAnimatedProps(() => {
    const appear = windowProgress(time.value, 700, 1400);
    const trying = windowProgress(time.value, 1700, 3300);
    const strain = Math.sin(trying * Math.PI);
    return {
      opacity: appear,
      y: loadLeft.y,
      strokeDashoffset: interpolate(appear, [0, 1], [leftLoadLength, 0]),
      fillOpacity: 0.5 + strain * 0.15
    };
  });
  const leftLoadTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 700, 1400),
    y: loadLeftText.y
  }));
  const rightLoadProps = useAnimatedProps(() => {
    const appear = windowProgress(time.value, 2900, 3500);
    const lift = windowProgress(time.value, 3700, 5200);
    const done = windowProgress(time.value, 5500, 6200);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: appear,
      y: loadRight.y + (1 - lift) * SYNERGY_INITIAL_OFFSET,
      strokeDashoffset: interpolate(appear, [0, 1], [rightLoadLength, 0]),
      fillOpacity: 0.85 + pulse * 0.15
    };
  });
  const rightLoadTextProps = useAnimatedProps(() => {
    const appear = windowProgress(time.value, 2900, 3500);
    const lift = windowProgress(time.value, 3700, 5200);
    return {
      opacity: appear,
      y: loadRightText.y + (1 - lift) * SYNERGY_INITIAL_OFFSET
    };
  });
  const noteProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5500, 6300)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS.synergy.label}>
      <AnimatedRect
        x={separate.x}
        y={separate.y}
        width={separate.w}
        height={separate.h}
        rx={18}
        fill={colors.surface}
        stroke={colors.border}
        strokeWidth={2}
        strokeDasharray={dashArray(leftPanelLength)}
        animatedProps={leftPanelProps}
      />
      <AnimatedRect
        x={together.x}
        y={together.y}
        width={together.w}
        height={together.h}
        rx={18}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2.5}
        strokeDasharray={dashArray(rightPanelLength)}
        animatedProps={rightPanelProps}
      />
      <SvgText
        x={titleLeft.x}
        y={titleLeft.y}
        fontSize={titleLeft.fontSize}
        textAnchor={titleLeft.anchor}
        fill={colors.textSoft}
        fontWeight="800"
        fontFamily={svgFontFamily}>
        {titleLeft.text}
      </SvgText>
      <SvgText
        x={titleRight.x}
        y={titleRight.y}
        fontSize={titleRight.fontSize}
        textAnchor={titleRight.anchor}
        fill={colors.success}
        fontWeight="800"
        fontFamily={svgFontFamily}>
        {titleRight.text}
      </SvgText>

      {LEFT_PEOPLE.map((person, index) => (
        <Person
          key={`left-person-${index}`}
          x={person.x}
          color={person.color}
          time={time}
          start={index * 180}
        />
      ))}
      {RIGHT_PEOPLE.map((person, index) => (
        <Person
          key={`right-person-${index}`}
          x={person.x}
          color={person.color}
          time={time}
          start={2800 + index * 160}
        />
      ))}
      {RIGHT_PEOPLE.map((person, index) => (
        <Rope
          key={`rope-${index}`}
          x={person.x}
          load={loadRight}
          time={time}
          start={3300 + index * 140}
        />
      ))}

      <AnimatedRect
        x={loadLeft.x}
        y={loadLeft.y}
        width={loadLeft.w}
        height={loadLeft.h}
        rx={10}
        fill={colors.surfaceRaised}
        stroke={colors.accent}
        strokeWidth={2}
        strokeDasharray={dashArray(leftLoadLength)}
        animatedProps={leftLoadProps}
      />
      <AnimatedText
        x={loadLeftText.x}
        y={loadLeftText.y}
        fontSize={loadLeftText.fontSize}
        textAnchor={loadLeftText.anchor}
        fill={colors.text}
        fontWeight="700"
        animatedProps={leftLoadTextProps}
        fontFamily={svgFontFamily}>
        {loadLeftText.text}
      </AnimatedText>

      <AnimatedRect
        x={loadRight.x}
        y={loadRight.y}
        width={loadRight.w}
        height={loadRight.h}
        rx={10}
        fill={colors.successDeep}
        stroke={colors.success}
        strokeWidth={2.5}
        strokeDasharray={dashArray(rightLoadLength)}
        animatedProps={rightLoadProps}
      />
      <AnimatedText
        x={loadRightText.x}
        y={loadRightText.y}
        fontSize={loadRightText.fontSize}
        textAnchor={loadRightText.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={rightLoadTextProps}
        fontFamily={svgFontFamily}>
        {loadRightText.text}
      </AnimatedText>

      <AnimatedText
        x={note.x}
        y={note.y}
        fontSize={note.fontSize}
        textAnchor={note.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        animatedProps={noteProps}
        fontFamily={svgFontFamily}>
        {note.text}
      </AnimatedText>
    </VisualStoryFrame>
  );
}

const SYNERGY_INITIAL_OFFSET = 54;
const LEFT_PEOPLE = [
  { x: 42, color: colors.planetA },
  { x: 78, color: colors.planetB },
  { x: 114, color: colors.planetC }
] as const;
const RIGHT_PEOPLE = [
  { x: 206, color: colors.planetA },
  { x: 242, color: colors.planetB },
  { x: 278, color: colors.planetC }
] as const;

function Person({
  x,
  color,
  time,
  start
}: {
  x: number;
  color: string;
  time: SharedValue<number>;
  start: number;
}) {
  const lineProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, start, start + 600)
  }));
  const headProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, start + 600);
    return { r: interpolate(p, [0, 1], [0, 4]), opacity: p };
  });
  return (
    <>
      <AnimatedCircle cx={x} cy={145} fill={color} animatedProps={headProps} />
      <AnimatedLine x1={x} y1={149} x2={x} y2={155} stroke={color} strokeWidth={2} strokeLinecap="round" animatedProps={lineProps} />
      <AnimatedLine x1={x - 4} y1={151} x2={x + 4} y2={151} stroke={color} strokeWidth={2} strokeLinecap="round" animatedProps={lineProps} />
      <AnimatedLine x1={x} y1={155} x2={x - 3} y2={158} stroke={color} strokeWidth={2} strokeLinecap="round" animatedProps={lineProps} />
      <AnimatedLine x1={x} y1={155} x2={x + 3} y2={158} stroke={color} strokeWidth={2} strokeLinecap="round" animatedProps={lineProps} />
    </>
  );
}

function Rope({
  x,
  load,
  time,
  start
}: {
  x: number;
  load: { x: number; y: number; w: number; h: number };
  time: SharedValue<number>;
  start: number;
}) {
  const centerX = load.x + load.w / 2;
  const props = useAnimatedProps(() => {
    const lift = windowProgress(time.value, 3700, 5200);
    const loadY = load.y + (1 - lift) * SYNERGY_INITIAL_OFFSET;
    return {
      x2: centerX,
      y2: loadY + load.h,
      opacity: windowProgress(time.value, start, start + 700)
    };
  });
  return (
    <AnimatedLine
      x1={x}
      y1={149}
      x2={centerX}
      y2={load.y + load.h}
      stroke={colors.success}
      strokeWidth={1.5}
      animatedProps={props}
    />
  );
}

/** Emergence: simple dots move, then settle into a pattern none of them owns alone. */
export function EmergenceVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS.emergence;
  const story = useVisualStory(VISUAL_SPECS.emergence, replayKey);
  const { time, ambient } = story;

  const top = layoutText(layout, "top");
  const center = layoutText(layout, "center");
  const bottom = layoutText(layout, "bottom");

  const topProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 800)
  }));
  const centerProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 3600, 4500)
  }));
  const bottomProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5300, 6200)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS.emergence.label}>
      <AnimatedText
        x={top.x}
        y={top.y}
        fontSize={top.fontSize}
        textAnchor={top.anchor}
        fill={colors.textSoft}
        fontWeight="700"
        animatedProps={topProps}
        fontFamily={svgFontFamily}>
        {top.text}
      </AnimatedText>
      {DOTS.map((dot, index) => (
        <PatternDot key={index} index={index} time={time} ambient={ambient} />
      ))}
      <AnimatedText
        x={center.x}
        y={center.y}
        fontSize={center.fontSize}
        textAnchor={center.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        animatedProps={centerProps}
        fontFamily={svgFontFamily}>
        {center.text}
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

const EMERGENCE_CENTER = { x: 160, y: 96 } as const;
const DOTS = [
  ...Array.from({ length: 8 }, (_, i) => ({
    finalX: EMERGENCE_CENTER.x + Math.cos((i / 8) * Math.PI * 2) * 44,
    finalY: EMERGENCE_CENTER.y + Math.sin((i / 8) * Math.PI * 2) * 44,
    startX: 32 + ((i * 61) % 230),
    startY: 46 + ((i * 43) % 96),
    radius: 2.8,
    color: colors.planetA
  })),
  ...Array.from({ length: 12 }, (_, i) => ({
    finalX: EMERGENCE_CENTER.x + Math.cos((i / 12) * Math.PI * 2 + 0.16) * 62,
    finalY: EMERGENCE_CENTER.y + Math.sin((i / 12) * Math.PI * 2 + 0.16) * 62,
    startX: 36 + ((i * 57 + 90) % 240),
    startY: 42 + ((i * 31 + 20) % 102),
    radius: 2.2,
    color: colors.accent
  }))
] as const;

function PatternDot({
  index,
  time,
  ambient
}: {
  index: number;
  time: SharedValue<number>;
  ambient: SharedValue<number>;
}) {
  const dot = DOTS[index];
  const props = useAnimatedProps(() => {
    if (!dot) return { cx: 0, cy: 0, r: 0, opacity: 0 };
    const t = time.value;
    const appear = windowProgress(t, (index % 6) * 110, (index % 6) * 110 + 700);
    const gather = windowProgress(t, 3300, 5300);
    const done = windowProgress(t, 5300, 5800);
    const drift = ambientDrift(ambient.value, done) * 1.2;
    const jitter = (1 - gather) * 7;
    const x = dot.startX + (dot.finalX - dot.startX) * gather + Math.sin(t / 320 + index) * jitter + drift;
    const y = dot.startY + (dot.finalY - dot.startY) * gather + Math.cos(t / 380 + index) * jitter;
    return {
      cx: x,
      cy: y,
      r: interpolate(appear, [0, 1], [0, dot.radius]),
      opacity: appear * 0.95
    };
  });
  return <AnimatedCircle fill={dot?.color ?? colors.planetA} animatedProps={props} />;
}

/** Entropy and order: order drifts into disorder, energy restores it. */
export function EntropyOrderVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["entropy-order"];
  const story = useVisualStory(VISUAL_SPECS["entropy-order"], replayKey);
  const { time, ambient } = story;

  const grid = layoutBox(layout, "grid");
  const title = layoutText(layout, "title");
  const energy = layoutText(layout, "energy");
  const bottom = layoutText(layout, "bottom");
  const gridLength = roundedRectPerimeter(grid.w, grid.h, 16);
  const energyLineLength = lineLength(66, 100, grid.x, 100);

  const gridProps = useAnimatedProps(() => {
    const appear = windowProgress(time.value, 0, 900);
    const done = windowProgress(time.value, 5400, 6000);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: appear,
      strokeDashoffset: interpolate(appear, [0, 1], [gridLength, 0]),
      fillOpacity: 0.35 + pulse * 0.25
    };
  });
  const boltProps = useAnimatedProps(() => {
    const appear = windowProgress(time.value, 3600, 4200);
    const done = windowProgress(time.value, 5400, 6000);
    const pulse = ambientPulse(ambient.value, done);
    return { opacity: appear * (0.75 + pulse * 0.25) };
  });
  const energyTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 3500, 4100)
  }));
  const energyLineProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 4000, 4700);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [energyLineLength, 0]) };
  });
  const bottomProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5400, 6200)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["entropy-order"].label}>
      <SvgText
        x={title.x}
        y={title.y}
        fontSize={title.fontSize}
        textAnchor={title.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        fontFamily={svgFontFamily}>
        {title.text}
      </SvgText>
      <AnimatedRect
        x={grid.x}
        y={grid.y}
        width={grid.w}
        height={grid.h}
        rx={16}
        fill={colors.surface}
        stroke={colors.primaryBright}
        strokeWidth={2}
        strokeDasharray={dashArray(gridLength)}
        animatedProps={gridProps}
      />
      {GRID_DOTS.map((dot, index) => (
        <EntropyDot
          key={index}
          index={index}
          time={time}
          ambient={ambient}
          ordered={dot}
        />
      ))}
      <AnimatedPath
        d="M 44 72 L 36 88 L 44 88 L 40 104 L 52 84 L 44 84 Z"
        fill={colors.warning}
        animatedProps={boltProps}
      />
      <AnimatedText
        x={energy.x}
        y={energy.y}
        fontSize={energy.fontSize}
        textAnchor={energy.anchor}
        fill={colors.warning}
        fontWeight="800"
        animatedProps={energyTextProps}
        fontFamily={svgFontFamily}>
        {energy.text}
      </AnimatedText>
      <AnimatedLine
        x1={66}
        y1={100}
        x2={grid.x}
        y2={100}
        stroke={colors.warning}
        strokeWidth={2.5}
        strokeDasharray={dashArray(energyLineLength)}
        animatedProps={energyLineProps}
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

const GRID_DOTS = [
  { x: 138, y: 78, sx: 46, sy: 62 },
  { x: 160, y: 78, sx: 248, sy: 52 },
  { x: 182, y: 78, sx: 96, sy: 148 },
  { x: 138, y: 100, sx: 278, sy: 126 },
  { x: 160, y: 100, sx: 74, sy: 92 },
  { x: 182, y: 100, sx: 232, sy: 156 },
  { x: 138, y: 122, sx: 188, sy: 60 },
  { x: 160, y: 122, sx: 56, sy: 148 },
  { x: 182, y: 122, sx: 262, sy: 82 }
] as const;

function EntropyDot({
  index,
  time,
  ambient,
  ordered
}: {
  index: number;
  time: SharedValue<number>;
  ambient: SharedValue<number>;
  ordered: (typeof GRID_DOTS)[number];
}) {
  const props = useAnimatedProps(() => {
    const t = time.value;
    const appear = windowProgress(t, index * 90, index * 90 + 500);
    const mess = windowProgress(t, 1600, 3300);
    const restore = windowProgress(t, 4000, 5400);
    const done = windowProgress(t, 5400, 6000);
    const pulse = ambientPulse(ambient.value, done);
    const x = ordered.x + (ordered.sx - ordered.x) * mess * (1 - restore);
    const y = ordered.y + (ordered.sy - ordered.y) * mess * (1 - restore);
    return {
      cx: x,
      cy: y,
      r: interpolate(appear, [0, 1], [0, 5.5]) + pulse * 0.8,
      opacity: appear
    };
  });
  return <AnimatedCircle fill={index % 2 === 0 ? colors.accent : colors.planetA} animatedProps={props} />;
}

/** Homeostasis: a value is pushed out of range and the system corrects it back. */
export function HomeostasisVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS.homeostasis;
  const story = useVisualStory(VISUAL_SPECS.homeostasis, replayKey);
  const { time, ambient } = story;

  const range = layoutBox(layout, "range");
  const title = layoutText(layout, "title");
  const rangeText = layoutText(layout, "range");
  const bottom = layoutText(layout, "bottom");
  const rangeLength = roundedRectPerimeter(range.w, range.h, 14);

  const rangeProps = useAnimatedProps(() => {
    const appear = windowProgress(time.value, 0, 900);
    const done = windowProgress(time.value, 5500, 6100);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: appear,
      strokeDashoffset: interpolate(appear, [0, 1], [rangeLength, 0]),
      fillOpacity: 0.45 + pulse * 0.25
    };
  });
  const titleProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 800)
  }));
  const bottomProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5400, 6200)
  }));
  const markerProps = useAnimatedProps(() => {
    const t = time.value;
    const appear = windowProgress(t, 500, 1200);
    const push = windowProgress(t, 1900, 3200);
    const back = windowProgress(t, 4000, 5300);
    const x = 160 + push * 116 * (1 - back);
    return { cx: x, cy: 132, opacity: appear };
  });
  const ringProps = useAnimatedProps(() => {
    const t = time.value;
    const out = windowProgress(t, 2200, 3600);
    const done = windowProgress(t, 5500, 6100);
    const pulse = ambientPulse(ambient.value, done);
    const active = out > 0 && t < 5400 ? Math.sin(out * Math.PI) * 0.6 : 0;
    return {
      cx: 160 + windowProgress(t, 1900, 3200) * 116 * (1 - windowProgress(t, 4000, 5300)),
      cy: 132,
      r: 16 + pulse * 4 + active * 4,
      opacity: active + done * (0.25 + pulse * 0.35)
    };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS.homeostasis.label}>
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
      <Line
        x1={36}
        y1={132}
        x2={284}
        y2={132}
        stroke={colors.border}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <AnimatedRect
        x={range.x}
        y={range.y}
        width={range.w}
        height={range.h}
        rx={14}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2.5}
        strokeDasharray={dashArray(rangeLength)}
        animatedProps={rangeProps}
      />
      <SvgText
        x={rangeText.x}
        y={rangeText.y}
        fontSize={rangeText.fontSize}
        textAnchor={rangeText.anchor}
        fill={colors.success}
        fontWeight="800"
        fontFamily={svgFontFamily}>
        {rangeText.text}
      </SvgText>
      <AnimatedCircle cx={160} cy={132} fill="none" stroke={colors.accent} strokeWidth={2} animatedProps={ringProps} />
      <AnimatedCircle r={9} fill={colors.warning} stroke={colors.bg} strokeWidth={2} animatedProps={markerProps} />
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

/** Equifinality: different initial conditions and paths reach the same final state. */
export function EquifinalityVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS.equifinality;
  const story = useVisualStory(VISUAL_SPECS.equifinality, replayKey);
  const { time, ambient } = story;

  const goal = layoutBox(layout, "goal");
  const top = layoutText(layout, "top");
  const goalText = layoutText(layout, "goal");
  const bottom = layoutText(layout, "bottom");
  const goalLength = roundedRectPerimeter(goal.w, goal.h, 14);

  const goalProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 500, 1500);
    const done = windowProgress(time.value, 5700, 6300);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [goalLength, 0]),
      fillOpacity: 0.55 + pulse * 0.3
    };
  });
  const topProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 800)
  }));
  const bottomProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5700, 6500)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS.equifinality.label}>
      <AnimatedText
        x={top.x}
        y={top.y}
        fontSize={top.fontSize}
        textAnchor={top.anchor}
        fill={colors.textSoft}
        fontWeight="700"
        animatedProps={topProps}
        fontFamily={svgFontFamily}>
        {top.text}
      </AnimatedText>
      {EQUIFINALITY_PATHS.map((path, index) => (
        <StartDot key={`start-${path.id}`} path={path} index={index} time={time} />
      ))}
      {EQUIFINALITY_PATHS.map((path, index) => (
        <PathLine key={path.id} path={path} time={time} />
      ))}
      {EQUIFINALITY_PATHS.map((path, index) => (
        <PathTraveler key={`token-${path.id}`} path={path} index={index} time={time} />
      ))}
      <AnimatedRect
        x={goal.x}
        y={goal.y}
        width={goal.w}
        height={goal.h}
        rx={14}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2.5}
        strokeDasharray={dashArray(goalLength)}
        animatedProps={goalProps}
      />
      <SvgText
        x={goalText.x}
        y={goalText.y}
        fontSize={goalText.fontSize}
        textAnchor={goalText.anchor}
        fill={colors.success}
        fontWeight="800"
        fontFamily={svgFontFamily}>
        {goalText.text}
      </SvgText>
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

const EQUIFINALITY_PATHS = [
  {
    id: "upper",
    start: [40, 50],
    p0: [48, 50],
    p1: [105, 28],
    p2: [170, 48],
    p3: [228, 80],
    color: colors.accent,
    drawStart: 1700
  },
  {
    id: "middle",
    start: [40, 95],
    p0: [48, 95],
    p1: [110, 70],
    p2: [170, 110],
    p3: [228, 95],
    color: colors.planetA,
    drawStart: 1900
  },
  {
    id: "lower",
    start: [40, 140],
    p0: [48, 140],
    p1: [105, 162],
    p2: [170, 122],
    p3: [228, 110],
    color: colors.warning,
    drawStart: 2100
  }
] as const;

function StartDot({
  path,
  index,
  time
}: {
  path: (typeof EQUIFINALITY_PATHS)[number];
  index: number;
  time: SharedValue<number>;
}) {
  const props = useAnimatedProps(() => {
    const p = windowProgress(time.value, index * 150, index * 150 + 550);
    return {
      r: interpolate(p, [0, 1], [0, 7]),
      opacity: p
    };
  });
  return (
    <AnimatedCircle
      cx={path.start[0]}
      cy={path.start[1]}
      fill={path.color}
      animatedProps={props}
    />
  );
}

function pathD(path: (typeof EQUIFINALITY_PATHS)[number]): string {
  return `M ${path.p0[0]} ${path.p0[1]} C ${path.p1[0]} ${path.p1[1]} ${path.p2[0]} ${path.p2[1]} ${path.p3[0]} ${path.p3[1]}`;
}

function pathLength(path: (typeof EQUIFINALITY_PATHS)[number]): number {
  return cubicBezierLength(
    path.p0 as unknown as Point,
    path.p1 as unknown as Point,
    path.p2 as unknown as Point,
    path.p3 as unknown as Point
  );
}

function PathLine({
  path,
  time
}: {
  path: (typeof EQUIFINALITY_PATHS)[number];
  time: SharedValue<number>;
}) {
  const length = pathLength(path);
  const props = useAnimatedProps(() => {
    const p = windowProgress(time.value, path.drawStart, path.drawStart + 1500);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [length, 0])
    };
  });
  return (
    <AnimatedPath
      d={pathD(path)}
      fill="none"
      stroke={path.color}
      strokeWidth={2.5}
      strokeDasharray={dashArray(length)}
      animatedProps={props}
    />
  );
}

function PathTraveler({
  path,
  index,
  time
}: {
  path: (typeof EQUIFINALITY_PATHS)[number];
  index: number;
  time: SharedValue<number>;
}) {
  const start = 2000 + index * 220;
  const end = 5000 + index * 220;
  const props = useAnimatedProps(() => {
    const t = time.value;
    const p = windowProgress(t, start, end);
    const mt = 1 - p;
    const cx =
      mt * mt * mt * path.p0[0] +
      3 * mt * mt * p * path.p1[0] +
      3 * mt * p * p * path.p2[0] +
      p * p * p * path.p3[0];
    const cy =
      mt * mt * mt * path.p0[1] +
      3 * mt * mt * p * path.p1[1] +
      3 * mt * p * p * path.p2[1] +
      p * p * p * path.p3[1];
    return {
      cx,
      cy,
      r: 4.5,
      opacity: interpolate(t, [start - 150, start, end, end + 220], [0, 1, 1, 0])
    };
  });
  return <AnimatedCircle fill={path.color} animatedProps={props} />;
}
