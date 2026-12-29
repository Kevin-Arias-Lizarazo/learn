import React from "react";
import Svg, { Circle, Line, Path, Polyline, Rect } from "react-native-svg";
import { iconKindFor, type IconKind } from "../../logic/topicIcons";

interface Props {
  topicId: string;
  title: string;
  size?: number;
  color?: string;
  opacity?: number;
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
    case "quality":
      return (
        <>
          <Path d="M24 6l14 5v11c0 9-6 15-14 20-8-5-14-11-14-20V11l14-5Z" {...stroke} />
          <Polyline points="17,24 22,29 31,18" {...stroke} />
        </>
      );
    case "testCases":
      return (
        <>
          <Rect x={8} y={9} width={8} height={8} rx={2} {...stroke} />
          <Polyline points="10,13 11.5,15 14,11" {...stroke} />
          <Line x1={21} y1={13} x2={40} y2={13} {...stroke} />
          <Rect x={8} y={20} width={8} height={8} rx={2} {...stroke} />
          <Polyline points="10,24 11.5,26 14,22" {...stroke} />
          <Line x1={21} y1={24} x2={40} y2={24} {...stroke} />
          <Rect x={8} y={31} width={8} height={8} rx={2} {...stroke} />
          <Line x1={21} y1={35} x2={40} y2={35} {...stroke} />
        </>
      );
    case "list":
      return (
        <>
          <Rect x={6} y={16} width={10} height={16} rx={2} {...stroke} />
          <Rect x={19} y={16} width={10} height={16} rx={2} {...stroke} />
          <Rect x={32} y={16} width={10} height={16} rx={2} {...stroke} />
          <Line x1={11} y1={24} x2={11} y2={24} {...stroke} />
          <Circle cx={11} cy={24} r={1.8} fill={color} />
          <Circle cx={24} cy={24} r={1.8} fill={color} />
          <Circle cx={37} cy={24} r={1.8} fill={color} />
        </>
      );
    case "traverse":
      return (
        <>
          <Rect x={6} y={23} width={9} height={14} rx={2} {...stroke} />
          <Rect x={19} y={23} width={9} height={14} rx={2} {...stroke} />
          <Rect x={32} y={23} width={9} height={14} rx={2} {...stroke} />
          <Path d="M9 15h22" {...stroke} />
          <Polyline points="27,11 31,15 27,19" {...stroke} />
          <Circle cx={10} cy={15} r={3} fill={color} />
        </>
      );
    case "linearSearch":
      return (
        <>
          <Circle cx={20} cy={20} r={10} {...stroke} />
          <Line x1={28} y1={28} x2={39} y2={39} {...stroke} />
          <Circle cx={16} cy={20} r={2} fill={color} />
          <Circle cx={21} cy={20} r={2} fill={color} />
          <Circle cx={26} cy={20} r={2} fill={color} />
        </>
      );
    case "binarySearch":
      return (
        <>
          <Rect x={5} y={17} width={9} height={14} rx={2} {...stroke} strokeDasharray="3 3" />
          <Rect x={16} y={17} width={9} height={14} rx={2} {...stroke} />
          <Rect x={27} y={17} width={9} height={14} rx={2} {...stroke} />
          <Rect x={38} y={17} width={5} height={14} rx={2} {...stroke} opacity={0.45} />
          <Line x1={24} y1={9} x2={24} y2={43} {...stroke} />
        </>
      );
    case "sort":
      return (
        <>
          <Rect x={8} y={29} width={7} height={11} rx={2} {...stroke} />
          <Rect x={20} y={21} width={7} height={19} rx={2} {...stroke} />
          <Rect x={32} y={11} width={7} height={29} rx={2} {...stroke} />
          <Polyline points="10,24 40,8" {...stroke} />
        </>
      );
    case "growth":
      return (
        <>
          <Line x1={8} y1={8} x2={8} y2={40} {...stroke} />
          <Line x1={8} y1={40} x2={42} y2={40} {...stroke} />
          <Path d="M11 35c9 0 17-4 28-24" {...stroke} />
          <Circle cx={39} cy={11} r={2.5} fill={color} />
        </>
      );
    case "recursion":
      return (
        <>
          <Rect x={7} y={8} width={34} height={9} rx={2} {...stroke} />
          <Rect x={12} y={20} width={24} height={8} rx={2} {...stroke} />
          <Rect x={17} y={31} width={14} height={7} rx={2} {...stroke} />
          <Path d="M24 40v3" {...stroke} />
        </>
      );
    case "design":
      return (
        <>
          <Path d="M12 35l4-11 18-18 6 6-18 18-11 4 1-9Z" {...stroke} />
          <Line x1={30} y1={12} x2={36} y2={18} {...stroke} />
          <Line x1={7} y1={41} x2={22} y2={41} {...stroke} />
        </>
      );
    case "lenses":
      return (
        <>
          <Circle cx={17} cy={19} r={9} {...stroke} />
          <Circle cx={31} cy={19} r={9} {...stroke} />
          <Circle cx={24} cy={31} r={9} {...stroke} />
        </>
      );
    case "blocks":
      return (
        <>
          <Rect x={8} y={8} width={32} height={9} rx={2.5} {...stroke} />
          <Path d="M24 20l7 5.5-7 5.5-7-5.5Z" {...stroke} />
          <Path d="M13 40a11 4 0 0 1 22 0" {...stroke} />
          <Path d="M32 36l3 4 3.6-3.4" {...stroke} />
        </>
      );
    case "table":
      return (
        <>
          <Rect x={7} y={10} width={34} height={28} rx={3} {...stroke} />
          <Path d="M7 19h34M7 28h34M20 10v28" {...stroke} />
        </>
      );
    case "object":
      return (
        <>
          <Path d="M24 6l15 8.5v18L24 41 9 32.500v-18Z" {...stroke} />
          <Path d="M9 14.500l15 8.500 15-8.500M24 23v18" {...stroke} />
        </>
      );
    case "logic":
      return (
        <>
          <Circle cx={11} cy={13} r={4.500} {...stroke} />
          <Circle cx={11} cy={35} r={4.500} {...stroke} />
          <Path d="M16 14.500l12 7.500M16 33.500l12-7.500" {...stroke} />
          <Circle cx={34} cy={24} r={6.500} {...stroke} />
          <Path d="M31 24l2.200 2.400 4-4.600" {...stroke} />
        </>
      );
    case "event":
      return <Path d="M27 5L11 27h11l-2 16 17-23H26Z" {...stroke} />;
    case "scale":
      return (
        <>
          <Path d="M24 8v32M15 40h18M9 14h30" {...stroke} />
          <Path d="M9 14l-5 12h10ZM39 14l-5 12h10Z" {...stroke} />
          <Path d="M4 26a5 4 0 0 0 10 0M34 26a5 4 0 0 0 10 0" {...stroke} />
        </>
      );
    case "arrow":
      return (
        <>
          <Circle cx={11} cy={24} r={5} {...stroke} />
          <Path d="M19 24h22M34 17l7 7-7 7" {...stroke} />
        </>
      );
    case "factory":
      return (
        <>
          <Path d="M6 40V20l11 7v-7l11 7V9h12v31Z" {...stroke} />
          <Path d="M14 34h4M25 34h4" {...stroke} />
        </>
      );
    case "funnel":
      return (
        <>
          <Path d="M7 9h34L28 25v14l-8-5v-9Z" {...stroke} />
        </>
      );
    case "merge":
      return (
        <>
          <Path d="M8 9l16 15L40 9M24 24v14M18.500 33l5.500 5.500 5.500-5.500" {...stroke} />
        </>
      );
    case "missing":
      return (
        <>
          <Rect x={8} y={8} width={32} height={32} rx={6} {...stroke} strokeDasharray="4 5" />
          <Path d="M19 19a5 5 0 1 1 7 5c-2 1-2 2-2 4M24 33v.500" {...stroke} />
        </>
      );
    case "flag":
      return (
        <>
          <Path d="M12 42V7M12 9h24l-6 8 6 8H12" {...stroke} />
        </>
      );
    case "talk":
      return (
        <>
          <Path d="M7 9h27v18H18l-7 7v-7H7Z" {...stroke} />
          <Path d="M39 19h2v15h-4v6l-6-6h-7" {...stroke} />
        </>
      );
    case "pencil":
      return (
        <>
          <Path d="M9 39l3-10L33 8l7 7-21 21Z" {...stroke} />
          <Path d="M28 13l7 7" {...stroke} />
        </>
      );
    case "card":
      return (
        <>
          <Rect x={7} y={10} width={34} height={28} rx={4} {...stroke} />
          <Path d="M14 18h20M14 24h14M14 30h9" {...stroke} />
        </>
      );
    case "flow":
      return (
        <>
          <Rect x={5} y={18} width={12} height={12} rx={2.500} {...stroke} />
          <Path d="M31 15l9 9-9 9-9-9Z" {...stroke} />
          <Path d="M17 24h5M31 33v8" {...stroke} />
        </>
      );
    case "building":
      return (
        <>
          <Path d="M10 41V10h18v31M28 20h10v21M6 41h36" {...stroke} />
          <Path d="M16 17h6M16 24h6M16 31h6" {...stroke} />
        </>
      );
    case "layers":
      return (
        <>
          <Path d="M24 7l17 8-17 8-17-8Z" {...stroke} />
          <Path d="M7 24l17 8 17-8M7 32l17 8 17-8" {...stroke} />
        </>
      );
    case "server":
      return (
        <>
          <Rect x={9} y={9} width={30} height={13} rx={3} {...stroke} />
          <Rect x={9} y={26} width={30} height={13} rx={3} {...stroke} />
          <Path d="M15 15.500h2M15 32.500h2" {...stroke} />
        </>
      );
    case "cylinder":
      return (
        <>
          <Path d="M9 13c0-7 30-7 30 0s-30 7-30 0Z" {...stroke} />
          <Path d="M9 13v22c0 7 30 7 30 0V13M9 24c0 7 30 7 30 0" {...stroke} />
        </>
      );
    case "split":
      return (
        <>
          <Rect x={5} y={17} width={14} height={14} rx={3} {...stroke} />
          <Rect x={31} y={6} width={12} height={12} rx={3} {...stroke} />
          <Rect x={31} y={30} width={12} height={12} rx={3} {...stroke} />
          <Path d="M19 24h6M25 24l6-10M25 24l6 10" {...stroke} />
        </>
      );
    case "mail":
      return (
        <>
          <Rect x={6} y={11} width={36} height={26} rx={4} {...stroke} />
          <Path d="M7 14l17 13 17-13" {...stroke} />
        </>
      );
    case "wrench":
      return (
        <>
          <Path d="M31 8a10 10 0 0 0-10 13L8 34l6 6 13-13a10 10 0 0 0 13-10l-6 5-7-7Z" {...stroke} />
        </>
      );
    case "bell":
      return (
        <>
          <Path d="M12 34V22a12 12 0 0 1 24 0v12l4 3H8Z" {...stroke} />
          <Path d="M20 41h8M24 7v3" {...stroke} />
        </>
      );
    case "plug":
      return (
        <>
          <Path d="M17 8v10M31 8v10M12 18h24v6a12 12 0 0 1-24 0ZM24 36v7" {...stroke} />
        </>
      );
    case "undo":
      return (
        <>
          <Path d="M10 20h20a10 10 0 0 1 0 20H18M10 20l9-9M10 20l9 9" {...stroke} />
        </>
      );
    case "chain":
      return (
        <>
          <Rect x={5} y={18} width={14} height={12} rx={6} {...stroke} />
          <Rect x={29} y={18} width={14} height={12} rx={6} {...stroke} />
          <Path d="M15 24h18" {...stroke} />
        </>
      );
    case "stack":
      return (
        <>
          <Rect x={11} y={32} width={26} height={8} rx={2.500} {...stroke} />
          <Rect x={11} y={21} width={26} height={8} rx={2.500} {...stroke} />
          <Path d="M24 16V6M19.500 10.500 24 6l4.500 4.500" {...stroke} />
        </>
      );
    case "queue":
      return (
        <>
          <Circle cx={13} cy={24} r={5} {...stroke} />
          <Circle cx={26} cy={24} r={5} {...stroke} />
          <Path d="M35 24h8M39.500 20l4 4-4 4M4 15v18" {...stroke} />
        </>
      );
    case "key":
      return (
        <>
          <Circle cx={15} cy={24} r={8} {...stroke} />
          <Path d="M23 24h19M36 24v7M30 24v5" {...stroke} />
        </>
      );
    case "venn":
      return (
        <>
          <Circle cx={18} cy={24} r={11} {...stroke} />
          <Circle cx={30} cy={24} r={11} {...stroke} />
        </>
      );
    case "mold":
      return (
        <>
          <Rect x={7} y={9} width={16} height={16} rx={3} {...stroke} strokeDasharray="3 4" />
          <Rect x={26} y={23} width={15} height={15} rx={3} {...stroke} />
          <Path d="M27 13h8v6M32 16l3 3.500 3-3.500" {...stroke} />
        </>
      );
    case "tag":
      return (
        <>
          <Path d="M8 9h15l17 17-14 14L9 23Z" {...stroke} />
          <Circle cx={17} cy={17} r={2.500} {...stroke} />
        </>
      );
    case "crane":
      return (
        <>
          <Path d="M13 41V8h25M13 16l8-8M7 41h12M34 8v10" {...stroke} />
          <Rect x={28} y={18} width={12} height={10} rx={2} {...stroke} />
        </>
      );
    case "lock":
      return (
        <>
          <Rect x={10} y={21} width={28} height={19} rx={4} {...stroke} />
          <Path d="M16 21v-5a8 8 0 0 1 16 0v5M24 29v4" {...stroke} />
        </>
      );
    case "nested":
      return (
        <>
          <Rect x={7} y={8} width={34} height={32} rx={5} {...stroke} />
          <Rect x={13} y={20} width={9} height={13} rx={2} {...stroke} />
          <Rect x={27} y={20} width={8} height={13} rx={2} {...stroke} />
        </>
      );
    case "tree":
      return (
        <>
          <Rect x={17} y={7} width={14} height={10} rx={2.500} {...stroke} />
          <Rect x={6} y={31} width={14} height={10} rx={2.500} {...stroke} />
          <Rect x={28} y={31} width={14} height={10} rx={2.500} {...stroke} />
          <Path d="M24 17v7M13 31v-7h22v7" {...stroke} />
        </>
      );
    case "masks":
      return (
        <>
          <Circle cx={12} cy={24} r={6} {...stroke} />
          <Rect x={30} y={7} width={11} height={11} rx={2} {...stroke} />
          <Path d="M35.500 30l6.500 11H29Z" {...stroke} />
          <Path d="M19 21l8-6M19 28l9 6" {...stroke} />
        </>
      );
    case "contract":
      return (
        <>
          <Path d="M12 6h17l8 8v28H12Z" {...stroke} />
          <Path d="M18 18h12M18 25h12M18 34l3.500 3.500 6-7" {...stroke} />
        </>
      );
    case "compass":
      return (
        <>
          <Circle cx={24} cy={24} r={17} {...stroke} />
          <Path d="M31 17l-4 10-10 4 4-10Z" {...stroke} />
        </>
      );
  }
}
