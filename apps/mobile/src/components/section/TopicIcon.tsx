import React from "react";
import Svg, { Circle, Line, Path, Polyline, Rect } from "react-native-svg";

interface Props {
  topicId: string;
  title: string;
  size?: number;
  color?: string;
  opacity?: number;
}

type IconKind =
  | "orbit"
  | "parts"
  | "software"
  | "boundary"
  | "model"
  | "feedback"
  | "hierarchy"
  | "stars"
  | "grid"
  | "input"
  | "steps"
  | "variable"
  | "operators"
  | "condition"
  | "loop"
  | "counter"
  | "function"
  | "puzzle";

/** Deterministic icon choice from the topic name, falling back to its position. */
export function iconKindFor(topicId: string, title: string): IconKind {
  const key = `${topicId} ${title}`.toLowerCase();
  if (/algoritmo|paso/.test(key)) return "steps";
  if (/variable/.test(key)) return "variable";
  if (/leer|entrada|input/.test(key)) return "input";
  if (/operador|precedencia|aritm/.test(key)) return "operators";
  if (/condicional|decisi|si\b/.test(key)) return "condition";
  if (/bucle|repet|mientras|para\b/.test(key)) return "loop";
  if (/contador|acumul|contar/.test(key)) return "counter";
  if (/funci|procedim/.test(key)) return "function";
  if (/problema|resolver/.test(key)) return "puzzle";
  if (/retroaliment|feedback|ciclo/.test(key)) return "feedback";
  if (/subsistema|jerarqu/.test(key)) return "hierarchy";
  if (/propiedad|sinergia|emergencia|entrop/.test(key)) return "stars";
  if (/tipo/.test(key)) return "grid";
  if (/limite|límite|entorno|frontera/.test(key)) return "boundary";
  if (/modelar|modelo/.test(key)) return "model";
  if (/software|programa/.test(key)) return "software";
  if (/parte|relacion|relación/.test(key)) return "parts";
  if (/sistema/.test(key)) return "orbit";
  const fallback: IconKind[] = ["orbit", "steps", "variable", "input", "operators"];
  return fallback[Math.abs(hash(topicId)) % fallback.length]!;
}

function hash(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) {
    h = (h * 31 + value.charCodeAt(i)) | 0;
  }
  return h;
}

/** Topic icon drawn in SVG (orbit, steps, branches, loops...). */
export function TopicIcon({
  topicId,
  title,
  size = 30,
  color = "#FFFFFF",
  opacity = 0.95
}: Props) {
  const kind = iconKindFor(topicId, title);
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      opacity={opacity}
      aria-hidden
    >
      {renderIcon(kind, color)}
    </Svg>
  );
}

function renderIcon(kind: IconKind, color: string): React.ReactNode {
  const stroke = { stroke: color, strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  switch (kind) {
    case "orbit":
      return (
        <>
          <Circle cx={24} cy={24} r={7} fill={color} />
          <Path d="M9 24c0-6 7-10 15-10s15 4 15 10-7 10-15 10S9 30 9 24Z" {...stroke} />
          <Circle cx={39} cy={18} r={2} fill={color} />
        </>
      );
    case "parts":
      return (
        <>
          <Circle cx={12} cy={13} r={4} fill={color} />
          <Circle cx={36} cy={13} r={4} fill={color} />
          <Circle cx={24} cy={34} r={4} fill={color} />
          <Line x1={15} y1={16} x2={22} y2={31} {...stroke} />
          <Line x1={33} y1={16} x2={26} y2={31} {...stroke} />
          <Line x1={16} y1={13} x2={32} y2={13} {...stroke} />
        </>
      );
    case "software":
      return (
        <>
          <Rect x={8} y={11} width={32} height={22} rx={4} {...stroke} />
          <Line x1={16} y1={38} x2={32} y2={38} {...stroke} />
          <Line x1={24} y1={33} x2={24} y2={38} {...stroke} />
          <Polyline points="17,20 21,24 17,28" {...stroke} />
          <Line x1={25} y1={28} x2={31} y2={28} {...stroke} />
        </>
      );
    case "boundary":
      return (
        <>
          <Path d="M10 24a14 14 0 0 1 28 0 14 14 0 0 1-28 0Z" {...stroke} strokeDasharray="4 4" />
          <Circle cx={24} cy={24} r={6} fill={color} />
          <Line x1={24} y1={4} x2={24} y2={10} {...stroke} />
          <Line x1={24} y1={38} x2={24} y2={44} {...stroke} />
        </>
      );
    case "model":
      return (
        <>
          <Rect x={7} y={9} width={12} height={10} rx={2} {...stroke} />
          <Rect x={29} y={9} width={12} height={10} rx={2} {...stroke} />
          <Rect x={18} y={29} width={12} height={10} rx={2} {...stroke} />
          <Line x1={19} y1={14} x2={29} y2={14} {...stroke} />
          <Line x1={13} y1={19} x2={22} y2={29} {...stroke} />
          <Line x1={35} y1={19} x2={26} y2={29} {...stroke} />
        </>
      );
    case "feedback":
      return (
        <>
          <Path d="M12 20a13 13 0 0 1 22-4" {...stroke} />
          <Polyline points="34,8 34,16 26,16" {...stroke} />
          <Path d="M36 28a13 13 0 0 1-22 4" {...stroke} />
          <Polyline points="14,40 14,32 22,32" {...stroke} />
        </>
      );
    case "hierarchy":
      return (
        <>
          <Rect x={19} y={7} width={10} height={8} rx={2} {...stroke} />
          <Rect x={6} y={31} width={10} height={8} rx={2} {...stroke} />
          <Rect x={32} y={31} width={10} height={8} rx={2} {...stroke} />
          <Line x1={24} y1={15} x2={24} y2={23} {...stroke} />
          <Line x1={11} y1={31} x2={11} y2={23} {...stroke} />
          <Line x1={37} y1={31} x2={37} y2={23} {...stroke} />
          <Line x1={11} y1={23} x2={37} y2={23} {...stroke} />
        </>
      );
    case "stars":
      return (
        <>
          <Path d="M24 7l3.4 8.6L36 19l-8.6 3.4L24 31l-3.4-8.6L12 19l8.6-3.4L24 7Z" fill={color} />
          <Circle cx={11} cy={34} r={2.5} fill={color} />
          <Circle cx={37} cy={35} r={2} fill={color} />
        </>
      );
    case "grid":
      return (
        <>
          <Rect x={8} y={8} width={13} height={13} rx={3} {...stroke} />
          <Circle cx={34} cy={14.5} r={6.5} {...stroke} />
          <Path d="M14.5 27l7 13h-14l7-13Z" {...stroke} />
          <Rect x={28} y={28} width={12} height={12} rx={3} {...stroke} />
        </>
      );
    case "input":
      return (
        <>
          <Path d="M8 18h20a4 4 0 0 1 4 4v4H8v-8Z" {...stroke} />
          <Line x1={24} y1={6} x2={24} y2={20} {...stroke} />
          <Polyline points="19,15 24,21 29,15" {...stroke} />
          <Line x1={32} y1={32} x2={40} y2={32} {...stroke} />
          <Line x1={8} y1={40} x2={40} y2={40} {...stroke} />
        </>
      );
    case "steps":
      return (
        <>
          <Circle cx={11} cy={12} r={3} fill={color} />
          <Circle cx={11} cy={24} r={3} fill={color} />
          <Circle cx={11} cy={36} r={3} fill={color} />
          <Line x1={18} y1={12} x2={38} y2={12} {...stroke} />
          <Line x1={18} y1={24} x2={34} y2={24} {...stroke} />
          <Line x1={18} y1={36} x2={38} y2={36} {...stroke} />
        </>
      );
    case "variable":
      return (
        <>
          <Rect x={10} y={12} width={28} height={26} rx={4} {...stroke} />
          <Path d="M10 20h28" {...stroke} />
          <Path d="M17 16h7" {...stroke} />
          <Path d="M18 27l12 7M30 27l-12 7" {...stroke} />
        </>
      );
    case "operators":
      return (
        <>
          <Line x1={10} y1={14} x2={22} y2={14} {...stroke} />
          <Line x1={16} y1={8} x2={16} y2={20} {...stroke} />
          <Line x1={27} y1={14} x2={39} y2={14} {...stroke} />
          <Line x1={10} y1={34} x2={22} y2={34} {...stroke} />
          <Line x1={16} y1={28} x2={16} y2={40} {...stroke} />
          <Line x1={27} y1={34} x2={39} y2={34} {...stroke} />
        </>
      );
    case "condition":
      return (
        <>
          <Path d="M24 7l11 11-11 11-11-11L24 7Z" {...stroke} />
          <Line x1={24} y1={29} x2={24} y2={32} {...stroke} />
          <Line x1={24} y1={32} x2={12} y2={32} {...stroke} />
          <Line x1={12} y1={32} x2={12} y2={39} {...stroke} />
          <Line x1={24} y1={32} x2={36} y2={32} {...stroke} />
          <Line x1={36} y1={32} x2={36} y2={39} {...stroke} />
        </>
      );
    case "loop":
      return (
        <>
          <Path d="M12 22a12 12 0 0 1 20-6" {...stroke} />
          <Polyline points="32,9 32,16 25,16" {...stroke} />
          <Path d="M36 26a12 12 0 0 1-20 6" {...stroke} />
          <Polyline points="16,39 16,32 23,32" {...stroke} />
          <Circle cx={24} cy={24} r={3} fill={color} />
        </>
      );
    case "counter":
      return (
        <>
          <Circle cx={12} cy={13} r={3.5} fill={color} />
          <Circle cx={24} cy={13} r={3.5} fill={color} />
          <Circle cx={36} cy={13} r={3.5} fill={color} />
          <Circle cx={12} cy={27} r={3.5} fill={color} />
          <Circle cx={24} cy={27} r={3.5} fill={color} />
          <Line x1={10} y1={39} x2={38} y2={39} {...stroke} />
          <Polyline points="33,35 38,39 33,43" {...stroke} />
        </>
      );
    case "function":
      return (
        <>
          <Rect x={8} y={13} width={32} height={26} rx={5} {...stroke} />
          <Line x1={8} y1={21} x2={40} y2={21} {...stroke} />
          <Circle cx={15} cy={17} r={1.5} fill={color} />
          <Path d="M18 30h8M22 26v8" {...stroke} />
          <Path d="M31 28a4 4 0 1 1 0 6" {...stroke} />
        </>
      );
    case "puzzle":
      return (
        <>
          <Path
            d="M12 12h9a3 3 0 1 1 6 0h9v9a3 3 0 1 1 0 6v9H12v-9a3 3 0 1 0 0-6v-9Z"
            {...stroke}
          />
        </>
      );
  }
}
