import React from "react";
import Svg, { Path } from "react-native-svg";
import type { Blocks } from "@learn/shared";

export type Family = Blocks.Family;

/** One drawing for each family, so its colour is never the only sign. */
const ICONS: Record<Family, string> = {
  pantalla: "M2 3h12v8H2zM6 14h4M8 11v3",
  eventos: "M9 1 3 9h4l-1 6 7-9H8z",
  dispositivo: "M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM8 5v3l2 2",
  decidir: "M8 14V9M8 9 3 4M8 9l5-5M3 7V4h3M13 7V4h-3",
  repetir: "M13 8a5 5 0 1 1-2-4M13 1v4H9",
  datos: "M3 4c0-3 10-3 10 0v8c0 3-10 3-10 0zM3 4c0 3 10 3 10 0M3 8c0 3 10 3 10 0",
  funciones: "M10 2C6 1 7 5 7 8s1 7-3 6M4 7h6",
  cuentas: "M8 2v5M5.5 4.5h5M4 11h8M4 14h8",
  script: "M5 4 1 8l4 4M11 4l4 4-4 4"
};

/** White can be read over the first one; the second one is its edge. */
export const FAMILY_PAINT: Record<Family, { fill: string; edge: string }> = {
  pantalla: { fill: "#2456d6", edge: "#173a96" },
  eventos: { fill: "#855300", edge: "#593800" },
  dispositivo: { fill: "#0b6c7c", edge: "#074853" },
  decidir: { fill: "#b3372b", edge: "#7b241b" },
  repetir: { fill: "#1b7a3d", edge: "#115229" },
  datos: { fill: "#a3245f", edge: "#6e1740" },
  funciones: { fill: "#6b3fc4", edge: "#482889" },
  cuentas: { fill: "#46607c", edge: "#2e4157" },
  script: { fill: "#4b5168", edge: "#313648" }
};

export function FamilyIcon({ family }: { family: Family }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 16 16" pointerEvents="none">
      <Path d={ICONS[family]} stroke="#ffffff" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}
