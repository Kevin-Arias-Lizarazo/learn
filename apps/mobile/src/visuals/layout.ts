import type { LessonCardVisual } from "@learn/shared";

/**
 * Final-frame layout of every diagram's texts and boxes (SVG viewBox 320x190).
 * Tests use this data to catch clipped canvas edges, text overflowing a box
 * and text-on-text overlaps before rendering. Coordinates mirror the visuals.
 */

export const CANVAS = { width: 320, height: 190 } as const;

export interface VisualBox {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export type TextAnchor = "start" | "middle" | "end";

export interface VisualText {
  text: string;
  x: number;
  y: number;
  fontSize: number;
  anchor?: TextAnchor;
  /** Optional box id this text must stay inside. */
  box?: string;
}

export interface VisualLayout {
  boxes: VisualBox[];
  texts: VisualText[];
  /** Texts visible in other story beats (tokens/counters), checked for syntax only. */
  extraTexts?: string[];
}

export interface Bounds {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** Conservative estimate for system-ui bold text width and baseline bounds. */
export function estimateTextBounds(text: VisualText): Bounds {
  const width = text.text.length * text.fontSize * 0.66;
  const left =
    text.anchor === "middle"
      ? text.x - width / 2
      : text.anchor === "end"
        ? text.x - width
        : text.x;
  return {
    left,
    right: left + width,
    top: text.y - text.fontSize * 0.95,
    bottom: text.y + text.fontSize * 0.25
  };
}

export const VISUAL_LAYOUTS: Record<LessonCardVisual, VisualLayout> = {
  "parts-to-system": {
    boxes: [{ id: "center", x: 104, y: 59, w: 112, h: 72 }],
    texts: []
  },
  "input-process-output": {
    boxes: [
      { id: "input", x: 18, y: 50, w: 88, h: 90 },
      { id: "output", x: 214, y: 50, w: 88, h: 90 }
    ],
    texts: []
  },
  "feedback-loop": {
    boxes: [],
    texts: []
  },
  "boundary-environment": {
    boxes: [{ id: "boundary", x: 70, y: 32, w: 180, h: 126 }],
    texts: []
  },
  "nested-subsystems": {
    boxes: [
      { id: "outer", x: 18, y: 24, w: 284, h: 142 },
      { id: "middle", x: 58, y: 50, w: 132, h: 94 },
      { id: "second", x: 202, y: 56, w: 78, h: 82 }
    ],
    texts: [
      { text: "1", x: 26, y: 42, fontSize: 11, box: "outer" },
      { text: "2", x: 66, y: 68, fontSize: 10, box: "middle" },
      { text: "3", x: 210, y: 72, fontSize: 10, box: "second" }
    ]
  },
  "software-system": {
    boxes: [{ id: "app", x: 42, y: 40, w: 236, h: 122 }],
    texts: []
  },
  "algorithm-steps": {
    boxes: [
      { id: "step1", x: 76, y: 30, w: 168, h: 42 },
      { id: "step2", x: 76, y: 78, w: 168, h: 42 },
      { id: "step3", x: 76, y: 126, w: 168, h: 42 }
    ],
    texts: [
      { text: "ALGORITMO", x: 160, y: 20, fontSize: 11, anchor: "middle" },
      { text: "1. Calentar el agua", x: 84, y: 56, fontSize: 10, box: "step1" },
      { text: "✓", x: 226, y: 55, fontSize: 10, anchor: "middle", box: "step1" },
      { text: "2. Poner la yerba", x: 84, y: 104, fontSize: 10, box: "step2" },
      { text: "✓", x: 226, y: 103, fontSize: 10, anchor: "middle", box: "step2" },
      { text: "3. Cebar el mate", x: 84, y: 152, fontSize: 10, box: "step3" },
      { text: "✓", x: 226, y: 151, fontSize: 10, anchor: "middle", box: "step3" }
    ]
  },
  "screen-output": {
    boxes: [
      { id: "code", x: 16, y: 34, w: 132, h: 98 },
      { id: "screen", x: 204, y: 46, w: 100, h: 94 }
    ],
    texts: [
      { text: "INICIO", x: 28, y: 58, fontSize: 11, box: "code" },
      { text: 'ESCRIBIR "Hola"', x: 28, y: 82, fontSize: 11, box: "code" },
      { text: "FIN", x: 28, y: 106, fontSize: 11, box: "code" },
      { text: "Hola", x: 254, y: 104, fontSize: 24, anchor: "middle", box: "screen" }
    ]
  },
  "variable-box": {
    boxes: [{ id: "edad-box", x: 110, y: 54, w: 100, h: 84 }],
    texts: [
      { text: "edad", x: 160, y: 24, fontSize: 13, anchor: "middle" },
      { text: "9", x: 160, y: 101, fontSize: 17, anchor: "middle", box: "edad-box" }
    ],
    extraTexts: ["5", "vacía"]
  },
  "keyboard-input": {
    boxes: [
      { id: "key1", x: 22, y: 112, w: 22, h: 16 },
      { id: "key2", x: 48, y: 112, w: 22, h: 16 },
      { id: "key3", x: 74, y: 112, w: 22, h: 16 },
      { id: "key4", x: 22, y: 132, w: 22, h: 16 },
      { id: "key5", x: 48, y: 132, w: 22, h: 16 },
      { id: "key6", x: 74, y: 132, w: 22, h: 16 },
      { id: "key7", x: 22, y: 152, w: 22, h: 16 },
      { id: "key8", x: 48, y: 152, w: 22, h: 16 },
      { id: "key9", x: 74, y: 152, w: 22, h: 16 },
      { id: "leer", x: 120, y: 66, w: 76, h: 34 },
      { id: "dato", x: 218, y: 52, w: 78, h: 88 }
    ],
    texts: [
      { text: "1", x: 33, y: 124, fontSize: 10, anchor: "middle", box: "key1" },
      { text: "2", x: 59, y: 124, fontSize: 10, anchor: "middle", box: "key2" },
      { text: "3", x: 85, y: 124, fontSize: 10, anchor: "middle", box: "key3" },
      { text: "4", x: 33, y: 144, fontSize: 10, anchor: "middle", box: "key4" },
      { text: "5", x: 59, y: 144, fontSize: 10, anchor: "middle", box: "key5" },
      { text: "6", x: 85, y: 144, fontSize: 10, anchor: "middle", box: "key6" },
      { text: "7", x: 33, y: 164, fontSize: 10, anchor: "middle", box: "key7" },
      { text: "8", x: 59, y: 164, fontSize: 10, anchor: "middle", box: "key8" },
      { text: "9", x: 85, y: 164, fontSize: 10, anchor: "middle", box: "key9" },
      { text: "LEER", x: 158, y: 88, fontSize: 12, anchor: "middle", box: "leer" },
      { text: "dato", x: 257, y: 70, fontSize: 11, anchor: "middle", box: "dato" },
      { text: "7", x: 257, y: 112, fontSize: 22, anchor: "middle", box: "dato" },
      { text: "el programa lo usa", x: 257, y: 174, fontSize: 10, anchor: "middle" }
    ]
  },
  "assignment-update": {
    boxes: [
      { id: "varBox", x: 34, y: 98, w: 108, h: 80 },
      { id: "exprBox", x: 168, y: 96, w: 132, h: 86 }
    ],
    texts: [
      { text: "total ← total + 3", x: 160, y: 26, fontSize: 13, anchor: "middle" },
      { text: "total", x: 88, y: 116, fontSize: 11, anchor: "middle", box: "varBox" },
      { text: "10", x: 88, y: 150, fontSize: 22, anchor: "middle", box: "varBox" },
      { text: "lado derecho", x: 234, y: 112, fontSize: 11, anchor: "middle", box: "exprBox" },
      { text: "7", x: 208, y: 134, fontSize: 16, anchor: "middle", box: "exprBox" },
      { text: "+ 3", x: 246, y: 134, fontSize: 16, anchor: "middle", box: "exprBox" }
    ]
  },
  "swap-values": {
    boxes: [
      { id: "a", x: 22, y: 58, w: 78, h: 76 },
      { id: "b", x: 121, y: 58, w: 78, h: 76 },
      { id: "temp", x: 220, y: 58, w: 78, h: 76 }
    ],
    texts: [
      { text: "a", x: 61, y: 76, fontSize: 12, anchor: "middle", box: "a" },
      { text: "7", x: 61, y: 110, fontSize: 18, anchor: "middle", box: "a" },
      { text: "b", x: 160, y: 76, fontSize: 12, anchor: "middle", box: "b" },
      { text: "3", x: 160, y: 110, fontSize: 18, anchor: "middle", box: "b" },
      { text: "temp", x: 259, y: 76, fontSize: 12, anchor: "middle", box: "temp" },
      { text: "3", x: 259, y: 110, fontSize: 18, anchor: "middle", box: "temp" },
      { text: "a = 7 · b = 3 · temp = 3", x: 160, y: 172, fontSize: 11, anchor: "middle" }
    ],
    extraTexts: ["3", "7", "vacía"]
  },
  "true-false": {
    boxes: [
      { id: "cond", x: 104, y: 14, w: 112, h: 38 },
      { id: "false", x: 24, y: 72, w: 124, h: 86 },
      { id: "true", x: 172, y: 72, w: 124, h: 86 },
      { id: "decision", x: 94, y: 160, w: 132, h: 22 }
    ],
    texts: [
      { text: "¿es verdad?", x: 160, y: 38, fontSize: 13, anchor: "middle", box: "cond" },
      { text: "2 > 5", x: 86, y: 98, fontSize: 15, anchor: "middle", box: "false" },
      { text: "FALSO", x: 86, y: 144, fontSize: 12, anchor: "middle", box: "false" },
      { text: "5 > 2", x: 234, y: 98, fontSize: 15, anchor: "middle", box: "true" },
      { text: "VERDADERO", x: 234, y: 150, fontSize: 12, anchor: "middle", box: "true" },
      { text: "decide el programa", x: 160, y: 175, fontSize: 10, anchor: "middle", box: "decision" }
    ]
  },
  "condition-branch": {
    boxes: [
      { id: "cond", x: 104, y: 18, w: 112, h: 44 },
      { id: "si", x: 24, y: 118, w: 112, h: 54 },
      { id: "no", x: 184, y: 118, w: 112, h: 54 }
    ],
    texts: [
      { text: "n > 10", x: 160, y: 45, fontSize: 14, anchor: "middle", box: "cond" },
      { text: "SÍ", x: 80, y: 140, fontSize: 14, anchor: "middle", box: "si" },
      { text: "camino verdadero", x: 80, y: 158, fontSize: 10, anchor: "middle", box: "si" },
      { text: "NO", x: 240, y: 140, fontSize: 14, anchor: "middle", box: "no" },
      { text: "camino falso", x: 240, y: 158, fontSize: 10, anchor: "middle", box: "no" },
      { text: "En cada ejecución se toma un solo camino", x: 160, y: 186, fontSize: 11, anchor: "middle" }
    ],
    extraTexts: ["12", "4"]
  },
  remainder: {
    boxes: [
      { id: "p1", x: 78, y: 62, w: 38, h: 22 },
      { id: "p2", x: 124, y: 62, w: 38, h: 22 },
      { id: "p3", x: 170, y: 62, w: 38, h: 22 },
      { id: "p4", x: 68, y: 130, w: 36, h: 22 },
      { id: "p5", x: 112, y: 130, w: 36, h: 22 },
      { id: "p6", x: 156, y: 130, w: 36, h: 22 },
      { id: "p7", x: 200, y: 130, w: 36, h: 22 },
      { id: "p8", x: 244, y: 130, w: 36, h: 22 }
    ],
    texts: [
      { text: "resto = a MOD b", x: 160, y: 22, fontSize: 12, anchor: "middle" },
      { text: "7 ÷ 2", x: 16, y: 54, fontSize: 11 },
      { text: "sobra 1", x: 250, y: 77, fontSize: 10 },
      { text: "7 ÷ 2 da 3 y sobra 1", x: 16, y: 98, fontSize: 10 },
      { text: "10 ÷ 2", x: 16, y: 122, fontSize: 11 },
      { text: "10 ÷ 2 da 5 y sobra 0", x: 16, y: 166, fontSize: 10 },
      { text: "resto 0 ⇒ 10 es par ✓", x: 160, y: 182, fontSize: 10, anchor: "middle" }
    ]
  },
  "loop-while": {
    boxes: [
      { id: "cond", x: 104, y: 16, w: 112, h: 48 },
      { id: "body", x: 68, y: 134, w: 172, h: 42 },
      { id: "counter", x: 244, y: 48, w: 64, h: 56 },
      { id: "finish", x: 98, y: 104, w: 124, h: 22 }
    ],
    texts: [
      { text: "vuelve", x: 8, y: 58, fontSize: 9 },
      { text: "MIENTRAS", x: 160, y: 34, fontSize: 12, anchor: "middle", box: "cond" },
      { text: "contador < 3", x: 160, y: 52, fontSize: 11, anchor: "middle", box: "cond" },
      { text: "falso: termina", x: 160, y: 80, fontSize: 11, anchor: "middle" },
      { text: "contador ← contador + 1", x: 154, y: 160, fontSize: 10, anchor: "middle", box: "body" },
      { text: "contador", x: 276, y: 63, fontSize: 9, anchor: "middle", box: "counter" },
      { text: "3", x: 276, y: 92, fontSize: 20, anchor: "middle", box: "counter" },
      { text: "fin del bucle", x: 160, y: 119, fontSize: 10, anchor: "middle", box: "finish" }
    ],
    extraTexts: ["verdadero: sigue", "0", "1", "2"]
  },
  "loop-count": {
    boxes: [
      { id: "varBox", x: 24, y: 40, w: 92, h: 60 },
      { id: "slot1", x: 150, y: 38, w: 144, h: 30 },
      { id: "slot2", x: 150, y: 74, w: 144, h: 30 },
      { id: "slot3", x: 150, y: 110, w: 144, h: 30 },
      { id: "finish", x: 75, y: 154, w: 170, h: 22 }
    ],
    texts: [
      { text: "PARA i ← 1 HASTA 3", x: 160, y: 20, fontSize: 13, anchor: "middle" },
      { text: "variable i", x: 70, y: 58, fontSize: 11, anchor: "middle", box: "varBox" },
      { text: "4", x: 70, y: 90, fontSize: 22, anchor: "middle", box: "varBox" },
      { text: "Vuelta 1", x: 162, y: 58, fontSize: 11, box: "slot1" },
      { text: "✓", x: 278, y: 58, fontSize: 10, anchor: "middle", box: "slot1" },
      { text: "Vuelta 2", x: 162, y: 94, fontSize: 11, box: "slot2" },
      { text: "✓", x: 278, y: 94, fontSize: 10, anchor: "middle", box: "slot2" },
      { text: "Vuelta 3", x: 162, y: 130, fontSize: 11, box: "slot3" },
      { text: "✓", x: 278, y: 130, fontSize: 10, anchor: "middle", box: "slot3" },
      { text: "i = 4 pasó el límite: fin", x: 160, y: 169, fontSize: 9, anchor: "middle", box: "finish" }
    ],
    extraTexts: ["—", "1", "2", "3"]
  },
  accumulator: {
    boxes: [{ id: "totalBox", x: 188, y: 46, w: 116, h: 98 }],
    texts: [
      { text: "total", x: 246, y: 66, fontSize: 11, anchor: "middle", box: "totalBox" },
      { text: "12", x: 246, y: 108, fontSize: 26, anchor: "middle", box: "totalBox" },
      { text: "sumandos", x: 62, y: 38, fontSize: 10, anchor: "middle" },
      { text: "4", x: 62, y: 67, fontSize: 15, anchor: "middle" },
      { text: "6", x: 62, y: 107, fontSize: 15, anchor: "middle" },
      { text: "2", x: 62, y: 147, fontSize: 15, anchor: "middle" },
      { text: "0 + 4 + 6 + 2 = 12", x: 160, y: 176, fontSize: 11, anchor: "middle" }
    ],
    extraTexts: ["—", "0", "4", "10"]
  }
};
