import React from "react";
import Animated, { useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Path, Rect, Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { dashArray, lineLength } from "../../visuals/geometry";
import { layoutText, type VisualLayout } from "../../visuals/layout";
import { easeInOut, tokenAt, type TokenStop } from "./motion";
import { windowProgress } from "./story";
import { FadeText } from "./VisualParts";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedText = Animated.createAnimatedComponent(SvgText);

export interface MovingTokenProps {
  /** Centre of the token at each moment; it eases between stops and rests on them. */
  stops: readonly TokenStop[];
  text: string;
  width: number;
  height?: number;
  fontSize?: number;
  color?: string;
  time: SharedValue<number>;
  /** Fades in here... */
  showAt: number;
  /** ...and fades out here. Omit to keep it on the final frame. */
  hideAt?: number;
}

/** A labelled pill that travels: messages, values, events. */
export function MovingToken({
  stops,
  text,
  width,
  height = 22,
  fontSize = 10,
  color = colors.accent,
  time,
  showAt,
  hideAt = 999999
}: MovingTokenProps) {
  // x and y are animated directly: a group transform does not move on the web.
  const boxProps = useAnimatedProps(() => {
    const at = tokenAt(time.value, stops);
    return {
      opacity: tokenOpacity(time.value, showAt, hideAt),
      x: at.x - width / 2,
      y: at.y - height / 2
    };
  });
  const textProps = useAnimatedProps(() => {
    const at = tokenAt(time.value, stops);
    return {
      opacity: tokenOpacity(time.value, showAt, hideAt),
      x: at.x,
      y: at.y + fontSize * 0.35
    };
  });
  return (
    <>
      <AnimatedRect
        width={width}
        height={height}
        rx={height / 2}
        fill={colors.bgGlow}
        stroke={color}
        strokeWidth={2}
        animatedProps={boxProps}
      />
      <AnimatedText
        fontSize={fontSize}
        fontWeight="800"
        textAnchor="middle"
        fill={color}
        fontFamily={svgFontFamily}
        animatedProps={textProps}>
        {text}
      </AnimatedText>
    </>
  );
}

function tokenOpacity(time: number, showAt: number, hideAt: number): number {
  "worklet";
  return (
    windowProgress(time, showAt, showAt + 220) * (1 - windowProgress(time, hideAt, hideAt + 220))
  );
}

export interface FlowLineProps {
  from: readonly [number, number];
  to: readonly [number, number];
  color?: string;
  time: SharedValue<number>;
  start: number;
  end: number;
  /** Draws an arrow head at the end once the line arrives. */
  arrow?: boolean;
}

/** Straight connection that draws itself from one box to the next. */
export function FlowLine({
  from,
  to,
  color = colors.accent,
  time,
  start,
  end,
  arrow = true
}: FlowLineProps) {
  const length = lineLength(from[0], from[1], to[0], to[1]);
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const head = [-2.6, 2.6].map((turn) => [
    to[0] + 7 * Math.cos(angle + turn),
    to[1] + 7 * Math.sin(angle + turn)
  ]);
  const lineProps = useAnimatedProps(() => {
    const p = easeInOut(windowProgress(time.value, start, end));
    return { opacity: p > 0 ? 1 : 0, strokeDashoffset: length * (1 - p) };
  });
  const headProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, end - 80, end + 80)
  }));
  return (
    <>
      <AnimatedPath
        d={`M ${from[0]} ${from[1]} L ${to[0]} ${to[1]}`}
        fill="none"
        stroke={color}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeDasharray={dashArray(length)}
        animatedProps={lineProps}
      />
      {arrow ? (
        <AnimatedPath
          d={`M ${head[0]![0]} ${head[0]![1]} L ${to[0]} ${to[1]} L ${head[1]![0]} ${head[1]![1]}`}
          fill="none"
          stroke={color}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          animatedProps={headProps}
        />
      ) : null}
    </>
  );
}

export interface ValueStep {
  /** The value appears at this moment and stays until the next step. */
  at: number;
  text: string;
  color?: string;
}

/** One place whose value changes: only one value is visible at a time. */
export function ChangingValue({
  steps,
  x,
  y,
  fontSize,
  time
}: {
  steps: readonly ValueStep[];
  x: number;
  y: number;
  fontSize: number;
  time: SharedValue<number>;
}) {
  return (
    <>
      {steps.map((step, index) => (
        <ChangingValueStep
          key={`${step.at}-${step.text}`}
          step={step}
          until={steps[index + 1]?.at ?? 999999}
          x={x}
          y={y}
          fontSize={fontSize}
          time={time}
        />
      ))}
    </>
  );
}

function ChangingValueStep({
  step,
  until,
  x,
  y,
  fontSize,
  time
}: {
  step: ValueStep;
  until: number;
  x: number;
  y: number;
  fontSize: number;
  time: SharedValue<number>;
}) {
  const props = useAnimatedProps(() => {
    // The old value is gone before the new one enters, so digits never mix.
    const enter = windowProgress(time.value, step.at, step.at + 260);
    const leave = windowProgress(time.value, until - 160, until);
    return { opacity: enter * (1 - leave), y: y + (1 - easeInOut(enter)) * 8 };
  });
  return (
    <AnimatedText
      x={x}
      y={y}
      fontSize={fontSize}
      fontWeight="800"
      textAnchor="middle"
      fill={step.color ?? colors.text}
      fontFamily={svgFontFamily}
      animatedProps={props}>
      {step.text}
    </AnimatedText>
  );
}

/** Text of the layout by id, so no coordinate is ever typed twice. */
export function LayoutText({
  layout,
  id,
  color,
  time,
  start,
  hideAt
}: {
  layout: VisualLayout;
  id: string;
  color?: string;
  time: SharedValue<number>;
  start: number;
  hideAt?: number;
}) {
  const item = layoutText(layout, id);
  return (
    <FadeText
      x={item.x}
      y={item.y}
      fontSize={item.fontSize}
      textAnchor={item.anchor}
      fill={color}
      time={time}
      start={start}
      end={start + 300}
      hideStart={hideAt}
      hideEnd={hideAt === undefined ? undefined : hideAt + 220}>
      {item.text}
    </FadeText>
  );
}

/** Highlight bar behind one line of a program while it runs. */
export function ActiveLine({
  x,
  y,
  width,
  height = 20,
  time,
  start,
  end
}: {
  x: number;
  /** Baseline of the text of the line. */
  y: number;
  width: number;
  height?: number;
  time: SharedValue<number>;
  start: number;
  end: number;
}) {
  const props = useAnimatedProps(() => ({
    opacity:
      windowProgress(time.value, start, start + 200) *
      (1 - windowProgress(time.value, end - 200, end))
  }));
  return (
    <AnimatedRect
      x={x}
      y={y - height * 0.7}
      width={width}
      height={height}
      rx={6}
      fill={colors.primaryDeep}
      animatedProps={props}
    />
  );
}
