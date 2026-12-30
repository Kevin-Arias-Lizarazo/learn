/**
 * Design tokens: deep-space palette, spacing, radii, type scale and motion
 * presets. Every screen and component takes its colors from here.
 */
import { Platform } from "react-native";

export const colors = {
  // Deep-space background layers.
  bg: "#070B1A",
  bgGlow: "#101736",
  surface: "#131B3A",
  surfaceRaised: "#1B2450",
  surfaceSoft: "#222C5E",
  surfacePressed: "#2C3872",
  border: "#2E3A74",
  borderSoft: "#232D5C",

  // Bright accents with readable contrast on the dark background.
  primary: "#6C4CF5",
  primaryBright: "#A793FF",
  primaryDeep: "#3F2A9E",
  accent: "#4CE0FF",
  accentDeep: "#1A7FA8",
  success: "#4ADE80",
  successDeep: "#1F8F55",
  successSoft: "#173D31",
  warning: "#FFD166",
  danger: "#FF8FA3",
  dangerDeep: "#9E4860",
  dangerSoft: "#3A1D2C",

  // Text.
  text: "#F5F7FF",
  textSoft: "#D3DAF7",
  textMuted: "#AAB6E0",
  textDim: "#7F8DBD",
  textOnPrimary: "#FFFFFF",

  // Space details & diagrams.
  star: "#C9D4FF",
  starDim: "#6C79B8",
  planetA: "#A793FF",
  planetB: "#4CE0FF",
  planetC: "#FFD166",
  planetD: "#4ADE80",
  planetE: "#FF8FA3",
  transparent: "transparent",
  overlay: "rgba(7, 11, 26, 0.82)",
  shadow: "#02040C"
} as const;

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  xxxl: 40
} as const;

/** Room under the last thing of a screen, above the phone's navigation buttons. */
export const screenBottom = spacing.xxxl + spacing.xxl;

export const radii = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 26,
  pill: 999
} as const;

export const typography = {
  display: { fontSize: 32, lineHeight: 38, fontWeight: "800" as const, letterSpacing: -0.5 },
  title: { fontSize: 24, lineHeight: 30, fontWeight: "800" as const },
  subtitle: { fontSize: 19, lineHeight: 25, fontWeight: "700" as const },
  body: { fontSize: 16, lineHeight: 24, fontWeight: "400" as const },
  bodyStrong: { fontSize: 16, lineHeight: 24, fontWeight: "700" as const },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: "600" as const },
  label: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "800" as const,
    letterSpacing: 1.6
  },
  code: { fontSize: 14, lineHeight: 22, fontWeight: "500" as const }
} as const;

export const motion = {
  spring: {
    bouncy: { damping: 11, stiffness: 190, mass: 0.85 },
    snappy: { damping: 18, stiffness: 280, mass: 0.7 },
    gentle: { damping: 22, stiffness: 120, mass: 0.9 }
  },
  duration: {
    instant: 80,
    fast: 150,
    normal: 260,
    slow: 440,
    celebration: 720,
    // Story and feedback beats (T9/T10).
    correct: 1400,
    wrong: 460,
    transition: 1500,
    xpFlight: 1150,
    explainUnfold: 420,
    ring: 1100,
    comboPop: 360
  },
  stagger: {
    fast: 60,
    normal: 90,
    slow: 130
  },
  visual: {
    ambientCycle: 3200,
    captionFade: 0
  },
  breathing: {
    cycle: 2200
  },
  starfield: {
    drift: 26000
  },
  audio: {
    fadeIn: 700,
    fadeOut: 260,
    duck: 160,
    rampStep: 50,
    effectDuckMs: 280
  }
} as const;

/** SVG text falls back to a serif font on web unless a family is given. */
export const svgFontFamily = Platform.OS === "web" ? "system-ui, sans-serif" : undefined;

export const theme = { colors, spacing, radii, typography, motion } as const;
export type Theme = typeof theme;
