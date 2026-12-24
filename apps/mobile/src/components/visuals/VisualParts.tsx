import React from "react";
import Animated, { interpolate, useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Rect, Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { dashArray, roundedRectPerimeter } from "../../visuals/geometry";
import type { VisualBox } from "../../visuals/layout";
import { ambientPulse, windowProgress } from "./story";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedText = Animated.createAnimatedComponent(SvgText);

export interface FadeTextProps {
  x: number;
  y: number;
  fontSize: number;
  textAnchor?: "start" | "middle" | "end";
  fill?: string;
  fontWeight?: string;
  time: SharedValue<number>;
  start: number;
  end: number;
  hideStart?: number;
  hideEnd?: number;
  children: string;
}

/** SVG text whose opacity fades in on one window and can fade out on another. */
export function FadeText({
  x,
  y,
  fontSize,
  textAnchor,
  fill = colors.text,
  fontWeight = "700",
  time,
  start,
  end,
  hideStart = 999999,
  hideEnd = 999999,
  children
}: FadeTextProps) {
  const props = useAnimatedProps(() => {
    const show = windowProgress(time.value, start, end);
    const hide = windowProgress(time.value, hideStart, hideEnd);
    return { opacity: show * (1 - hide) };
  });
  return (
    <AnimatedText
      x={x}
      y={y}
      fontSize={fontSize}
      textAnchor={textAnchor}
      fill={fill}
      fontWeight={fontWeight}
      animatedProps={props}
      fontFamily={svgFontFamily}>
      {children}
    </AnimatedText>
  );
}

export interface RevealRectProps {
  box: VisualBox;
  rx?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  time: SharedValue<number>;
  ambient: SharedValue<number>;
  start: number;
  end: number;
  doneStart?: number;
  doneEnd?: number;
}

/** Rounded box whose border reveals with a real perimeter dash. */
export function RevealRect({
  box,
  rx = 12,
  fill = colors.surface,
  stroke = colors.border,
  strokeWidth = 2,
  time,
  ambient,
  start,
  end,
  doneStart = 999999,
  doneEnd = 999999
}: RevealRectProps) {
  const length = roundedRectPerimeter(box.w, box.h, rx);
  const props = useAnimatedProps(() => {
    const reveal = windowProgress(time.value, start, end);
    const done = windowProgress(time.value, doneStart, doneEnd);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: reveal,
      strokeDashoffset: interpolate(reveal, [0, 1], [length, 0]),
      fillOpacity: 0.5 + pulse * 0.22
    };
  });
  return (
    <AnimatedRect
      x={box.x}
      y={box.y}
      width={box.w}
      height={box.h}
      rx={rx}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeDasharray={dashArray(length)}
      animatedProps={props}
    />
  );
}

export interface StoryCellProps {
  box: VisualBox;
  x: number;
  y: number;
  fontSize: number;
  value: string;
  time: SharedValue<number>;
  ambient: SharedValue<number>;
  revealStart: number;
  revealEnd: number;
  valueStart?: number;
  valueEnd?: number;
  doneStart?: number;
  doneEnd?: number;
  fill?: string;
  stroke?: string;
  valueFill?: string;
  highlightStart?: number;
  highlightEnd?: number;
  highlightKeep?: boolean;
  highlightStroke?: string;
  rx?: number;
}

/** List cell: box reveal, centered value and optional highlight outline. */
export function StoryCell({
  box,
  x,
  y,
  fontSize,
  value,
  time,
  ambient,
  revealStart,
  revealEnd,
  valueStart,
  valueEnd,
  doneStart = 999999,
  doneEnd = 999999,
  fill = colors.surfaceRaised,
  stroke = colors.border,
  valueFill = colors.text,
  highlightStart = -1,
  highlightEnd = -1,
  highlightKeep = false,
  highlightStroke = colors.accent,
  rx = 12
}: StoryCellProps) {
  const length = roundedRectPerimeter(box.w, box.h, rx);
  const boxProps = useAnimatedProps(() => {
    const reveal = windowProgress(time.value, revealStart, revealEnd);
    const done = windowProgress(time.value, doneStart, doneEnd);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: reveal,
      strokeDashoffset: interpolate(reveal, [0, 1], [length, 0]),
      fillOpacity: 0.55 + pulse * 0.2
    };
  });
  const valueProps = useAnimatedProps(() => ({
    opacity: windowProgress(
      time.value,
      valueStart ?? revealStart + 120,
      valueEnd ?? revealEnd + 160
    )
  }));
  const haloProps = useAnimatedProps(() => {
    if (highlightEnd <= highlightStart) return { opacity: 0 };
    if (highlightKeep && time.value >= highlightEnd) return { opacity: 1 };
    const p = windowProgress(time.value, highlightStart, highlightEnd);
    return { opacity: p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0 };
  });
  return (
    <>
      <AnimatedRect
        x={box.x}
        y={box.y}
        width={box.w}
        height={box.h}
        rx={rx}
        fill={fill}
        stroke={stroke}
        strokeWidth={2}
        strokeDasharray={dashArray(length)}
        animatedProps={boxProps}
      />
      {highlightEnd > highlightStart ? (
        <AnimatedRect
          x={box.x - 2}
          y={box.y - 2}
          width={box.w + 4}
          height={box.h + 4}
          rx={rx + 2}
          fill="none"
          stroke={highlightStroke}
          strokeWidth={2.5}
          animatedProps={haloProps}
        />
      ) : null}
      <AnimatedText
        x={x}
        y={y}
        fontSize={fontSize}
        textAnchor="middle"
        fill={valueFill}
        fontWeight="800"
        animatedProps={valueProps}
        fontFamily={svgFontFamily}>
        {value}
      </AnimatedText>
    </>
  );
}

export interface HaloRectProps {
  box: VisualBox;
  time: SharedValue<number>;
  start: number;
  end: number;
  color?: string;
  keep?: boolean;
  rx?: number;
  strokeWidth?: number;
  inset?: number;
}

/** Outline that pulses during a beat and optionally stays lit on the final frame. */
export function HaloRect({
  box,
  time,
  start,
  end,
  color = colors.accent,
  keep = false,
  rx = 14,
  strokeWidth = 2.5,
  inset = 2
}: HaloRectProps) {
  const props = useAnimatedProps(() => {
    if (keep && time.value >= end) return { opacity: 1 };
    const p = windowProgress(time.value, start, end);
    return { opacity: p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0 };
  });
  return (
    <AnimatedRect
      x={box.x - inset}
      y={box.y - inset}
      width={box.w + inset * 2}
      height={box.h + inset * 2}
      rx={rx}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      animatedProps={props}
    />
  );
}
