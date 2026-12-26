import type { LessonCardVisual } from "@learn/shared";
import { SCENE_LAYOUTS } from "./scenes";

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
  /** Stable id so components read their drawn coordinates from this layout. */
  id?: string;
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

export function layoutBox(layout: VisualLayout, id: string): VisualBox {
  const box = layout.boxes.find((item) => item.id === id);
  if (!box) throw new Error(`Missing visual box layout: ${id}`);
  return box;
}

export function layoutText(layout: VisualLayout, id: string): VisualText {
  const text = layout.texts.find((item) => item.id === id);
  if (!text) throw new Error(`Missing visual text layout: ${id}`);
  return text;
}

export const VISUAL_LAYOUTS: Record<LessonCardVisual, VisualLayout> = {
  ...SCENE_LAYOUTS,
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
  },
  synergy: {
    boxes: [
      { id: "separadas", x: 12, y: 24, w: 132, h: 136 },
      { id: "juntas", x: 176, y: 24, w: 132, h: 136 },
      { id: "loadLeft", x: 54, y: 112, w: 48, h: 26 },
      { id: "loadRight", x: 216, y: 58, w: 52, h: 26 }
    ],
    texts: [
      { id: "titleLeft", text: "Separadas", x: 78, y: 44, fontSize: 12, anchor: "middle", box: "separadas" },
      { id: "titleRight", text: "Juntas", x: 242, y: 44, fontSize: 12, anchor: "middle", box: "juntas" },
      { id: "loadLeftText", text: "carga", x: 78, y: 129, fontSize: 10, anchor: "middle", box: "loadLeft" },
      { id: "loadRightText", text: "carga", x: 242, y: 75, fontSize: 10, anchor: "middle", box: "loadRight" },
      { id: "note", text: "Juntas sí levantan la carga", x: 160, y: 181, fontSize: 11, anchor: "middle" }
    ]
  },
  emergence: {
    boxes: [],
    texts: [
      { id: "top", text: "cada punto: una regla simple", x: 160, y: 20, fontSize: 11, anchor: "middle" },
      { id: "center", text: "patrón", x: 160, y: 99, fontSize: 16, anchor: "middle" },
      { id: "bottom", text: "el patrón no vive en un punto", x: 160, y: 180, fontSize: 10, anchor: "middle" }
    ]
  },
  "entropy-order": {
    boxes: [{ id: "grid", x: 116, y: 56, w: 88, h: 88 }],
    texts: [
      { id: "title", text: "orden", x: 160, y: 20, fontSize: 12, anchor: "middle" },
      { id: "energy", text: "energía", x: 42, y: 116, fontSize: 10, anchor: "middle" },
      { id: "bottom", text: "con energía vuelve el orden", x: 160, y: 181, fontSize: 10, anchor: "middle" }
    ]
  },
  homeostasis: {
    boxes: [{ id: "range", x: 116, y: 88, w: 88, h: 60 }],
    texts: [
      { id: "title", text: "el sistema se autorregula", x: 160, y: 22, fontSize: 12, anchor: "middle" },
      { id: "range", text: "rango", x: 160, y: 110, fontSize: 11, anchor: "middle", box: "range" },
      { id: "bottom", text: "volvió a su rango", x: 160, y: 170, fontSize: 12, anchor: "middle" }
    ]
  },
  equifinality: {
    boxes: [{ id: "goal", x: 228, y: 68, w: 80, h: 46 }],
    texts: [
      { id: "top", text: "distintos inicios", x: 160, y: 22, fontSize: 12, anchor: "middle" },
      { id: "goal", text: "misma meta", x: 268, y: 95, fontSize: 11, anchor: "middle", box: "goal" },
      { id: "bottom", text: "por distintos caminos", x: 160, y: 178, fontSize: 11, anchor: "middle" }
    ]
  },
  "open-closed-system": {
    boxes: [
      { id: "open", x: 12, y: 26, w: 140, h: 136 },
      { id: "closed", x: 168, y: 26, w: 140, h: 136 },
      { id: "openSystem", x: 46, y: 72, w: 72, h: 46 },
      { id: "closedSystem", x: 202, y: 72, w: 72, h: 46 }
    ],
    texts: [
      { id: "titleOpen", text: "abierto", x: 82, y: 46, fontSize: 12, anchor: "middle", box: "open" },
      { id: "titleClosed", text: "cerrado", x: 238, y: 46, fontSize: 12, anchor: "middle", box: "closed" },
      { id: "sysOpen", text: "sistema", x: 82, y: 101, fontSize: 10, anchor: "middle", box: "openSystem" },
      { id: "sysClosed", text: "sistema", x: 238, y: 101, fontSize: 10, anchor: "middle", box: "closedSystem" },
      { id: "noteOpen", text: "materia y energía", x: 82, y: 142, fontSize: 10, anchor: "middle", box: "open" },
      { id: "noteClosed", text: "solo energía", x: 238, y: 142, fontSize: 10, anchor: "middle", box: "closed" }
    ]
  },
  "black-box": {
    boxes: [
      { id: "input", x: 12, y: 76, w: 66, h: 40 },
      { id: "output", x: 242, y: 76, w: 66, h: 40 },
      { id: "box", x: 100, y: 52, w: 120, h: 88 },
      { id: "inside", x: 112, y: 66, w: 96, h: 60 }
    ],
    texts: [
      { id: "title", text: "caja negra", x: 160, y: 22, fontSize: 13, anchor: "middle" },
      { id: "inputText", text: "entrada", x: 45, y: 101, fontSize: 11, anchor: "middle", box: "input" },
      { id: "outputText", text: "salida", x: 275, y: 101, fontSize: 11, anchor: "middle", box: "output" },
      { id: "insideText", text: "adentro", x: 160, y: 102, fontSize: 12, anchor: "middle", box: "inside" },
      { id: "bottom", text: "al abrirla se ven sus pasos", x: 160, y: 170, fontSize: 11, anchor: "middle" }
    ],
    extraTexts: ["?"]
  },
  "process-map": {
    boxes: [
      { id: "start", x: 88, y: 8, w: 120, h: 24 },
      { id: "step1", x: 88, y: 44, w: 120, h: 24 },
      { id: "step2", x: 88, y: 80, w: 120, h: 24 },
      { id: "decision", x: 88, y: 116, w: 120, h: 24 },
      { id: "end", x: 88, y: 152, w: 120, h: 24 }
    ],
    texts: [
      { id: "startText", text: "inicio", x: 148, y: 24, fontSize: 11, anchor: "middle", box: "start" },
      { id: "step1Text", text: "paso 1", x: 148, y: 60, fontSize: 11, anchor: "middle", box: "step1" },
      { id: "step2Text", text: "paso 2", x: 148, y: 96, fontSize: 11, anchor: "middle", box: "step2" },
      { id: "decisionText", text: "decisión", x: 148, y: 132, fontSize: 11, anchor: "middle", box: "decision" },
      { id: "endText", text: "fin", x: 148, y: 168, fontSize: 11, anchor: "middle", box: "end" }
    ]
  },
  "arithmetic-operators": {
    boxes: [
      { id: "opAdd", x: 18, y: 52, w: 136, h: 44 },
      { id: "opSub", x: 166, y: 52, w: 136, h: 44 },
      { id: "opMul", x: 18, y: 116, w: 136, h: 44 },
      { id: "opDiv", x: 166, y: 116, w: 136, h: 44 }
    ],
    texts: [
      { id: "a", text: "a = 8", x: 88, y: 28, fontSize: 14, anchor: "middle" },
      { id: "b", text: "b = 2", x: 232, y: 28, fontSize: 14, anchor: "middle" },
      { id: "add", text: "8 + 2 = 10", x: 86, y: 80, fontSize: 14, anchor: "middle", box: "opAdd" },
      { id: "sub", text: "8 - 2 = 6", x: 234, y: 80, fontSize: 14, anchor: "middle", box: "opSub" },
      { id: "mul", text: "8 * 2 = 16", x: 86, y: 144, fontSize: 14, anchor: "middle", box: "opMul" },
      { id: "div", text: "8 / 2 = 4", x: 234, y: 144, fontSize: 14, anchor: "middle", box: "opDiv" },
      { id: "bottom", text: "cada operador da un resultado", x: 160, y: 180, fontSize: 10, anchor: "middle" }
    ]
  },
  "operator-precedence": {
    boxes: [
      { id: "first", x: 84, y: 44, w: 152, h: 46 },
      { id: "second", x: 84, y: 104, w: 152, h: 46 }
    ],
    texts: [
      { id: "expr", text: "2 + 3 * 4", x: 160, y: 28, fontSize: 16, anchor: "middle" },
      { id: "firstLabel", text: "primero", x: 160, y: 60, fontSize: 10, anchor: "middle", box: "first" },
      { id: "firstValue", text: "3 * 4 = 12", x: 160, y: 80, fontSize: 13, anchor: "middle", box: "first" },
      { id: "secondLabel", text: "después", x: 160, y: 120, fontSize: 10, anchor: "middle", box: "second" },
      { id: "secondValue", text: "2 + 12 = 14", x: 160, y: 140, fontSize: 13, anchor: "middle", box: "second" },
      { id: "bottom", text: "el resultado es 14", x: 160, y: 174, fontSize: 12, anchor: "middle" }
    ]
  },
  "logic-gates": {
    boxes: [
      { id: "gateY", x: 10, y: 44, w: 92, h: 100 },
      { id: "gateO", x: 114, y: 44, w: 92, h: 100 },
      { id: "gateNO", x: 218, y: 44, w: 92, h: 100 }
    ],
    texts: [
      { id: "legend", text: "V = verdadero · F = falso", x: 160, y: 22, fontSize: 10, anchor: "middle" },
      { id: "yTitle", text: "Y", x: 56, y: 68, fontSize: 18, anchor: "middle", box: "gateY" },
      { id: "yInputs", text: "V Y V", x: 56, y: 96, fontSize: 12, anchor: "middle", box: "gateY" },
      { id: "yResult", text: "V", x: 56, y: 128, fontSize: 18, anchor: "middle", box: "gateY" },
      { id: "oTitle", text: "O", x: 160, y: 68, fontSize: 18, anchor: "middle", box: "gateO" },
      { id: "oInputs", text: "F O V", x: 160, y: 96, fontSize: 12, anchor: "middle", box: "gateO" },
      { id: "oResult", text: "V", x: 160, y: 128, fontSize: 18, anchor: "middle", box: "gateO" },
      { id: "noTitle", text: "NO", x: 264, y: 68, fontSize: 18, anchor: "middle", box: "gateNO" },
      { id: "noInputs", text: "V", x: 264, y: 96, fontSize: 12, anchor: "middle", box: "gateNO" },
      { id: "noResult", text: "F", x: 264, y: 128, fontSize: 18, anchor: "middle", box: "gateNO" },
      { id: "bottom", text: "Y: las dos · O: una · NO: al revés", x: 160, y: 168, fontSize: 11, anchor: "middle" }
    ]
  },
  "nested-condition": {
    boxes: [
      { id: "outer", x: 92, y: 18, w: 136, h: 38 },
      { id: "yes", x: 24, y: 72, w: 132, h: 94 },
      { id: "no", x: 178, y: 72, w: 118, h: 94 },
      { id: "inner", x: 38, y: 104, w: 104, h: 38 }
    ],
    texts: [
      { id: "outerText", text: "SI edad >= 18", x: 160, y: 43, fontSize: 12, anchor: "middle", box: "outer" },
      { id: "yesTitle", text: "SÍ", x: 90, y: 90, fontSize: 12, anchor: "middle", box: "yes" },
      { id: "innerText", text: "SI pagó", x: 90, y: 128, fontSize: 12, anchor: "middle", box: "inner" },
      { id: "noTitle", text: "NO", x: 237, y: 90, fontSize: 12, anchor: "middle", box: "no" },
      { id: "noNote", text: "sigue directo", x: 237, y: 132, fontSize: 10, anchor: "middle", box: "no" },
      { id: "bottom", text: "la segunda pregunta solo vive en una rama", x: 160, y: 181, fontSize: 10, anchor: "middle" }
    ]
  },
  "nested-loops": {
    boxes: [
      { id: "row1Outer", x: 16, y: 48, w: 80, h: 46 },
      { id: "row2Outer", x: 16, y: 104, w: 80, h: 46 },
      { id: "row1Inner", x: 108, y: 48, w: 196, h: 46 },
      { id: "row2Inner", x: 108, y: 104, w: 196, h: 46 }
    ],
    texts: [
      { id: "header", text: "PARA i ← 1 HASTA 2", x: 160, y: 22, fontSize: 12, anchor: "middle" },
      { id: "colOuter", text: "externo", x: 56, y: 40, fontSize: 10, anchor: "middle" },
      { id: "colInner", text: "interno", x: 206, y: 40, fontSize: 10, anchor: "middle" },
      { id: "row1OuterText", text: "i = 1", x: 56, y: 74, fontSize: 13, anchor: "middle", box: "row1Outer" },
      { id: "row1InnerText", text: "j = 1, 2, 3 ✓", x: 206, y: 74, fontSize: 12, anchor: "middle", box: "row1Inner" },
      { id: "row2OuterText", text: "i = 2", x: 56, y: 130, fontSize: 13, anchor: "middle", box: "row2Outer" },
      { id: "row2InnerText", text: "j = 1, 2, 3 ✓", x: 206, y: 130, fontSize: 12, anchor: "middle", box: "row2Inner" },
      { id: "bottom", text: "el interno se completa en cada vuelta externa", x: 160, y: 176, fontSize: 10, anchor: "middle" }
    ]
  },
  "function-machine": {
    boxes: [
      { id: "caller", x: 20, y: 8, w: 280, h: 66 },
      { id: "machine", x: 44, y: 86, w: 168, h: 96 },
      { id: "screen", x: 230, y: 100, w: 78, h: 54 }
    ],
    texts: [
      { id: "start", text: "INICIO", x: 160, y: 26, fontSize: 12, anchor: "middle", box: "caller" },
      { id: "call", text: "saludar()", x: 160, y: 45, fontSize: 13, anchor: "middle", box: "caller" },
      { id: "fin", text: "FIN", x: 160, y: 64, fontSize: 12, anchor: "middle", box: "caller" },
      { id: "header", text: "FUNCION saludar()", x: 128, y: 108, fontSize: 12, anchor: "middle", box: "machine" },
      { id: "step", text: "ESCRIBIR \"Hola\"", x: 128, y: 132, fontSize: 12, anchor: "middle", box: "machine" },
      { id: "end", text: "FIN FUNCION", x: 128, y: 156, fontSize: 12, anchor: "middle", box: "machine" },
      { id: "result", text: "Hola", x: 269, y: 132, fontSize: 18, anchor: "middle", box: "screen" }
    ]
  },
  "function-parameters": {
    boxes: [
      { id: "header", x: 40, y: 12, w: 240, h: 38 },
      { id: "slotA", x: 52, y: 70, w: 88, h: 62 },
      { id: "slotB", x: 180, y: 70, w: 88, h: 62 }
    ],
    texts: [
      { id: "headerText", text: "FUNCION sumar(a, b)", x: 160, y: 37, fontSize: 14, anchor: "middle", box: "header" },
      { id: "slotALabel", text: "a", x: 96, y: 88, fontSize: 12, anchor: "middle", box: "slotA" },
      { id: "slotAValue", text: "2", x: 96, y: 118, fontSize: 20, anchor: "middle", box: "slotA" },
      { id: "slotBLabel", text: "b", x: 224, y: 88, fontSize: 12, anchor: "middle", box: "slotB" },
      { id: "slotBValue", text: "3", x: 224, y: 118, fontSize: 20, anchor: "middle", box: "slotB" },
      { id: "callText", text: "sumar(2, 3)", x: 160, y: 156, fontSize: 13, anchor: "middle" },
      { id: "bottom", text: "cada valor entra en su lugar", x: 160, y: 180, fontSize: 10, anchor: "middle" }
    ]
  },
  "function-return": {
    boxes: [
      { id: "func", x: 40, y: 8, w: 240, h: 114 },
      { id: "caller", x: 14, y: 134, w: 292, h: 48 }
    ],
    texts: [
      { id: "header", text: "FUNCION sumar(a, b)", x: 160, y: 30, fontSize: 12, anchor: "middle", box: "func" },
      { id: "calc", text: "calcula a + b", x: 160, y: 62, fontSize: 11, anchor: "middle", box: "func" },
      { id: "return", text: "RETORNAR a + b", x: 160, y: 88, fontSize: 12, anchor: "middle", box: "func" },
      { id: "end", text: "FIN FUNCION", x: 160, y: 110, fontSize: 11, anchor: "middle", box: "func" },
      { id: "call", text: "total <- sumar(2, 3)", x: 112, y: 164, fontSize: 11, anchor: "middle", box: "caller" },
      { id: "result", text: "total = 5", x: 250, y: 164, fontSize: 13, anchor: "middle", box: "caller" }
    ]
  },
  counter: {
    boxes: [{ id: "counterBox", x: 112, y: 44, w: 112, h: 88 }],
    texts: [
      { id: "value", text: "3", x: 168, y: 110, fontSize: 28, anchor: "middle", box: "counterBox" },
      { id: "label", text: "contador", x: 168, y: 64, fontSize: 12, anchor: "middle", box: "counterBox" },
      { id: "events", text: "evento", x: 54, y: 36, fontSize: 11, anchor: "middle" },
      { id: "bottom", text: "solo sube cuando pasa algo", x: 160, y: 172, fontSize: 11, anchor: "middle" }
    ],
    extraTexts: ["0", "1", "2"]
  },
  "trace-table": {
    boxes: [
      { id: "table", x: 20, y: 16, w: 280, h: 140 },
      { id: "head", x: 24, y: 20, w: 272, h: 28 },
      { id: "row1", x: 24, y: 52, w: 272, h: 30 },
      { id: "row2", x: 24, y: 86, w: 272, h: 30 },
      { id: "row3", x: 24, y: 120, w: 272, h: 30 }
    ],
    texts: [
      { id: "headPaso", text: "paso", x: 68, y: 39, fontSize: 11, anchor: "middle", box: "head" },
      { id: "headI", text: "i", x: 160, y: 39, fontSize: 11, anchor: "middle", box: "head" },
      { id: "headTotal", text: "total", x: 252, y: 39, fontSize: 11, anchor: "middle", box: "head" },
      { id: "r1Paso", text: "1", x: 68, y: 72, fontSize: 12, anchor: "middle", box: "row1" },
      { id: "r1I", text: "1", x: 160, y: 72, fontSize: 12, anchor: "middle", box: "row1" },
      { id: "r1Total", text: "1", x: 252, y: 72, fontSize: 12, anchor: "middle", box: "row1" },
      { id: "r2Paso", text: "2", x: 68, y: 106, fontSize: 12, anchor: "middle", box: "row2" },
      { id: "r2I", text: "2", x: 160, y: 106, fontSize: 12, anchor: "middle", box: "row2" },
      { id: "r2Total", text: "3", x: 252, y: 106, fontSize: 12, anchor: "middle", box: "row2" },
      { id: "r3Paso", text: "3", x: 68, y: 140, fontSize: 12, anchor: "middle", box: "row3" },
      { id: "r3I", text: "3", x: 160, y: 140, fontSize: 12, anchor: "middle", box: "row3" },
      { id: "r3Total", text: "6", x: 252, y: 140, fontSize: 12, anchor: "middle", box: "row3" },
      { id: "bottom", text: "cada fila es una vuelta", x: 160, y: 174, fontSize: 11, anchor: "middle" }
    ]
  },
  "problem-breakdown": {
    boxes: [
      { id: "big", x: 96, y: 14, w: 128, h: 34 },
      { id: "part1", x: 16, y: 68, w: 88, h: 46 },
      { id: "part2", x: 116, y: 68, w: 88, h: 46 },
      { id: "part3", x: 216, y: 68, w: 88, h: 46 },
      { id: "solution", x: 96, y: 140, w: 128, h: 36 }
    ],
    texts: [
      { id: "bigText", text: "problema grande", x: 160, y: 37, fontSize: 11, anchor: "middle", box: "big" },
      { id: "part1Title", text: "parte 1", x: 60, y: 85, fontSize: 11, anchor: "middle", box: "part1" },
      { id: "part1Check", text: "✓", x: 60, y: 105, fontSize: 12, anchor: "middle", box: "part1" },
      { id: "part2Title", text: "parte 2", x: 160, y: 85, fontSize: 11, anchor: "middle", box: "part2" },
      { id: "part2Check", text: "✓", x: 160, y: 105, fontSize: 12, anchor: "middle", box: "part2" },
      { id: "part3Title", text: "parte 3", x: 260, y: 85, fontSize: 11, anchor: "middle", box: "part3" },
      { id: "part3Check", text: "✓", x: 260, y: 105, fontSize: 12, anchor: "middle", box: "part3" },
      { id: "solutionText", text: "solución", x: 160, y: 163, fontSize: 13, anchor: "middle", box: "solution" }
    ]
  },
  "list-boxes": {
    boxes: [
      { id: "pos1", x: 52, y: 64, w: 64, h: 42 },
      { id: "pos2", x: 128, y: 64, w: 64, h: 42 },
      { id: "pos3", x: 204, y: 64, w: 64, h: 42 }
    ],
    texts: [
      { id: "name", text: "numeros", x: 160, y: 26, fontSize: 14, anchor: "middle" },
      { id: "idx1", text: "1", x: 84, y: 58, fontSize: 10, anchor: "middle" },
      { id: "idx2", text: "2", x: 160, y: 58, fontSize: 10, anchor: "middle" },
      { id: "idx3", text: "3", x: 236, y: 58, fontSize: 10, anchor: "middle" },
      { id: "val1", text: "4", x: 84, y: 91, fontSize: 20, anchor: "middle", box: "pos1" },
      { id: "val2", text: "8", x: 160, y: 91, fontSize: 20, anchor: "middle", box: "pos2" },
      { id: "val3", text: "15", x: 236, y: 91, fontSize: 20, anchor: "middle", box: "pos3" },
      { id: "read", text: "numeros[2] = 8", x: 160, y: 146, fontSize: 15, anchor: "middle" },
      { id: "note", text: "la posición 2 guarda el 8", x: 160, y: 170, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: [
      "numeros <- [4, 8, 15]",
      "posición 1",
      "posición 2",
      "posición 3"
    ]
  },
  "list-traverse": {
    boxes: [
      { id: "pos1", x: 64, y: 78, w: 56, h: 42 },
      { id: "pos2", x: 132, y: 78, w: 56, h: 42 },
      { id: "pos3", x: 200, y: 78, w: 56, h: 42 }
    ],
    texts: [
      { id: "header", text: "PARA i <- 1 HASTA LONGITUD(numeros)", x: 160, y: 19, fontSize: 10, anchor: "middle" },
      { id: "idx1", text: "1", x: 92, y: 70, fontSize: 10, anchor: "middle" },
      { id: "idx2", text: "2", x: 160, y: 70, fontSize: 10, anchor: "middle" },
      { id: "idx3", text: "3", x: 228, y: 70, fontSize: 10, anchor: "middle" },
      { id: "val1", text: "4", x: 92, y: 105, fontSize: 18, anchor: "middle", box: "pos1" },
      { id: "val2", text: "8", x: 160, y: 105, fontSize: 18, anchor: "middle", box: "pos2" },
      { id: "val3", text: "15", x: 228, y: 105, fontSize: 18, anchor: "middle", box: "pos3" },
      { id: "iValue", text: "i = 3 · LONGITUD = 3", x: 160, y: 148, fontSize: 12, anchor: "middle" },
      { id: "note", text: "visitó las 3 posiciones en orden", x: 160, y: 170, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["i = 1", "i = 2", "LONGITUD(numeros) = 3"]
  },
  "list-maximum": {
    boxes: [
      { id: "pos1", x: 43, y: 54, w: 48, h: 44 },
      { id: "pos2", x: 105, y: 54, w: 48, h: 44 },
      { id: "pos3", x: 167, y: 54, w: 48, h: 44 },
      { id: "pos4", x: 229, y: 54, w: 48, h: 44 },
      { id: "bestBox", x: 88, y: 132, w: 144, h: 34 }
    ],
    texts: [
      { id: "header", text: "mayor hasta ahora", x: 160, y: 22, fontSize: 12, anchor: "middle" },
      { id: "idx1", text: "1", x: 67, y: 46, fontSize: 9, anchor: "middle" },
      { id: "idx2", text: "2", x: 129, y: 46, fontSize: 9, anchor: "middle" },
      { id: "idx3", text: "3", x: 191, y: 46, fontSize: 9, anchor: "middle" },
      { id: "idx4", text: "4", x: 253, y: 46, fontSize: 9, anchor: "middle" },
      { id: "val1", text: "7", x: 67, y: 82, fontSize: 18, anchor: "middle", box: "pos1" },
      { id: "val2", text: "3", x: 129, y: 82, fontSize: 18, anchor: "middle", box: "pos2" },
      { id: "val3", text: "9", x: 191, y: 82, fontSize: 18, anchor: "middle", box: "pos3" },
      { id: "val4", text: "4", x: 253, y: 82, fontSize: 18, anchor: "middle", box: "pos4" },
      { id: "best", text: "mayor = 9", x: 160, y: 155, fontSize: 14, anchor: "middle", box: "bestBox" },
      { id: "note", text: "el mayor está en la posición 3", x: 160, y: 182, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["mayor = 7", "no se cambia"]
  },
  "linear-search": {
    boxes: [
      { id: "pos1", x: 20, y: 58, w: 48, h: 44 },
      { id: "pos2", x: 78, y: 58, w: 48, h: 44 },
      { id: "pos3", x: 136, y: 58, w: 48, h: 44 },
      { id: "pos4", x: 194, y: 58, w: 48, h: 44 },
      { id: "pos5", x: 252, y: 58, w: 48, h: 44 }
    ],
    texts: [
      { id: "header", text: "buscar 16", x: 160, y: 24, fontSize: 14, anchor: "middle" },
      { id: "idx1", text: "1", x: 44, y: 48, fontSize: 9, anchor: "middle" },
      { id: "idx2", text: "2", x: 102, y: 48, fontSize: 9, anchor: "middle" },
      { id: "idx3", text: "3", x: 160, y: 48, fontSize: 9, anchor: "middle" },
      { id: "idx4", text: "4", x: 218, y: 48, fontSize: 9, anchor: "middle" },
      { id: "idx5", text: "5", x: 276, y: 48, fontSize: 9, anchor: "middle" },
      { id: "val1", text: "15", x: 44, y: 86, fontSize: 18, anchor: "middle", box: "pos1" },
      { id: "val2", text: "4", x: 102, y: 86, fontSize: 18, anchor: "middle", box: "pos2" },
      { id: "val3", text: "23", x: 160, y: 86, fontSize: 18, anchor: "middle", box: "pos3" },
      { id: "val4", text: "16", x: 218, y: 86, fontSize: 18, anchor: "middle", box: "pos4" },
      { id: "val5", text: "8", x: 276, y: 86, fontSize: 18, anchor: "middle", box: "pos5" },
      { id: "result", text: "encontrado en la posición 4", x: 160, y: 132, fontSize: 14, anchor: "middle" },
      { id: "note", text: "se revisan las posiciones hasta encontrarlo", x: 160, y: 162, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["no es 15", "no es 4", "no es 23", "16"]
  },
  "binary-search": {
    boxes: [
      { id: "pos1", x: 23, y: 74, w: 34, h: 40 },
      { id: "pos2", x: 63, y: 74, w: 34, h: 40 },
      { id: "pos3", x: 103, y: 74, w: 34, h: 40 },
      { id: "pos4", x: 143, y: 74, w: 34, h: 40 },
      { id: "pos5", x: 183, y: 74, w: 34, h: 40 },
      { id: "pos6", x: 223, y: 74, w: 34, h: 40 },
      { id: "pos7", x: 263, y: 74, w: 34, h: 40 }
    ],
    texts: [
      { id: "target", text: "buscar 38", x: 160, y: 20, fontSize: 13, anchor: "middle" },
      { id: "idx1", text: "1", x: 40, y: 64, fontSize: 9, anchor: "middle" },
      { id: "idx2", text: "2", x: 80, y: 64, fontSize: 9, anchor: "middle" },
      { id: "idx3", text: "3", x: 120, y: 64, fontSize: 9, anchor: "middle" },
      { id: "idx4", text: "4", x: 160, y: 64, fontSize: 9, anchor: "middle" },
      { id: "idx5", text: "5", x: 200, y: 64, fontSize: 9, anchor: "middle" },
      { id: "idx6", text: "6", x: 240, y: 64, fontSize: 9, anchor: "middle" },
      { id: "idx7", text: "7", x: 280, y: 64, fontSize: 9, anchor: "middle" },
      { id: "val1", text: "2", x: 40, y: 99, fontSize: 14, anchor: "middle", box: "pos1" },
      { id: "val2", text: "5", x: 80, y: 99, fontSize: 14, anchor: "middle", box: "pos2" },
      { id: "val3", text: "8", x: 120, y: 99, fontSize: 14, anchor: "middle", box: "pos3" },
      { id: "val4", text: "12", x: 160, y: 99, fontSize: 14, anchor: "middle", box: "pos4" },
      { id: "val5", text: "16", x: 200, y: 99, fontSize: 14, anchor: "middle", box: "pos5" },
      { id: "val6", text: "23", x: 240, y: 99, fontSize: 14, anchor: "middle", box: "pos6" },
      { id: "val7", text: "38", x: 280, y: 99, fontSize: 14, anchor: "middle", box: "pos7" },
      { id: "bounds", text: "inicio = 7 · medio = 7 · fin = 7", x: 160, y: 140, fontSize: 11, anchor: "middle" },
      { id: "found", text: "38 está en la posición 7", x: 160, y: 163, fontSize: 12, anchor: "middle" },
      { id: "note", text: "la mitad que no sirve se descarta", x: 160, y: 184, fontSize: 9, anchor: "middle" }
    ],
    extraTexts: [
      "inicio = 1 · medio = 4 · fin = 7",
      "inicio = 5 · medio = 6 · fin = 7",
      "12 < 38",
      "23 < 38"
    ]
  },
  "selection-sort": {
    boxes: [
      { id: "pos1", x: 24, y: 62, w: 56, h: 46 },
      { id: "pos2", x: 96, y: 62, w: 56, h: 46 },
      { id: "pos3", x: 168, y: 62, w: 56, h: 46 },
      { id: "pos4", x: 240, y: 62, w: 56, h: 46 }
    ],
    texts: [
      { id: "header", text: "ordenar de menor a mayor", x: 160, y: 22, fontSize: 12, anchor: "middle" },
      { id: "idx1", text: "1", x: 52, y: 52, fontSize: 9, anchor: "middle" },
      { id: "idx2", text: "2", x: 124, y: 52, fontSize: 9, anchor: "middle" },
      { id: "idx3", text: "3", x: 196, y: 52, fontSize: 9, anchor: "middle" },
      { id: "idx4", text: "4", x: 268, y: 52, fontSize: 9, anchor: "middle" },
      { id: "val1", text: "1", x: 52, y: 91, fontSize: 20, anchor: "middle", box: "pos1" },
      { id: "val2", text: "2", x: 124, y: 91, fontSize: 20, anchor: "middle", box: "pos2" },
      { id: "val3", text: "4", x: 196, y: 91, fontSize: 20, anchor: "middle", box: "pos3" },
      { id: "val4", text: "5", x: 268, y: 91, fontSize: 20, anchor: "middle", box: "pos4" },
      { id: "result", text: "ordenada: 1, 2, 4, 5", x: 160, y: 140, fontSize: 13, anchor: "middle" },
      { id: "note", text: "el menor de la parte sin ordenar va al frente", x: 160, y: 166, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["5", "2", "4", "1"]
  },
  "bubble-sort": {
    boxes: [
      { id: "pos1", x: 24, y: 62, w: 56, h: 46 },
      { id: "pos2", x: 96, y: 62, w: 56, h: 46 },
      { id: "pos3", x: 168, y: 62, w: 56, h: 46 },
      { id: "pos4", x: 240, y: 62, w: 56, h: 46 }
    ],
    texts: [
      { id: "header", text: "burbujeo: vecinos en orden", x: 160, y: 22, fontSize: 11, anchor: "middle" },
      { id: "idx1", text: "1", x: 52, y: 52, fontSize: 9, anchor: "middle" },
      { id: "idx2", text: "2", x: 124, y: 52, fontSize: 9, anchor: "middle" },
      { id: "idx3", text: "3", x: 196, y: 52, fontSize: 9, anchor: "middle" },
      { id: "idx4", text: "4", x: 268, y: 52, fontSize: 9, anchor: "middle" },
      { id: "val1", text: "1", x: 52, y: 91, fontSize: 20, anchor: "middle", box: "pos1" },
      { id: "val2", text: "2", x: 124, y: 91, fontSize: 20, anchor: "middle", box: "pos2" },
      { id: "val3", text: "4", x: 196, y: 91, fontSize: 20, anchor: "middle", box: "pos3" },
      { id: "val4", text: "5", x: 268, y: 91, fontSize: 20, anchor: "middle", box: "pos4" },
      { id: "result", text: "ordenada: 1, 2, 4, 5", x: 160, y: 140, fontSize: 13, anchor: "middle" },
      { id: "note", text: "el mayor queda al final en cada vuelta", x: 160, y: 166, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["5", "2", "4", "1"]
  },
  "insertion-sort": {
    boxes: [
      { id: "pos1", x: 24, y: 62, w: 56, h: 46 },
      { id: "pos2", x: 96, y: 62, w: 56, h: 46 },
      { id: "pos3", x: 168, y: 62, w: 56, h: 46 },
      { id: "pos4", x: 240, y: 62, w: 56, h: 46 }
    ],
    texts: [
      { id: "header", text: "inserción: cada valor en su lugar", x: 160, y: 22, fontSize: 11, anchor: "middle" },
      { id: "idx1", text: "1", x: 52, y: 52, fontSize: 9, anchor: "middle" },
      { id: "idx2", text: "2", x: 124, y: 52, fontSize: 9, anchor: "middle" },
      { id: "idx3", text: "3", x: 196, y: 52, fontSize: 9, anchor: "middle" },
      { id: "idx4", text: "4", x: 268, y: 52, fontSize: 9, anchor: "middle" },
      { id: "val1", text: "1", x: 52, y: 91, fontSize: 20, anchor: "middle", box: "pos1" },
      { id: "val2", text: "2", x: 124, y: 91, fontSize: 20, anchor: "middle", box: "pos2" },
      { id: "val3", text: "4", x: 196, y: 91, fontSize: 20, anchor: "middle", box: "pos3" },
      { id: "val4", text: "5", x: 268, y: 91, fontSize: 20, anchor: "middle", box: "pos4" },
      { id: "result", text: "ordenada: 1, 2, 4, 5", x: 160, y: 140, fontSize: 13, anchor: "middle" },
      { id: "note", text: "los ya ordenados quedan a la izquierda", x: 160, y: 166, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["5", "2", "4", "1"]
  },
  "growth-curves": {
    boxes: [{ id: "plot", x: 36, y: 26, w: 268, h: 118 }],
    texts: [
      { id: "yAxis", text: "pasos", x: 38, y: 16, fontSize: 11, anchor: "middle" },
      { id: "xAxis", text: "cantidad de datos", x: 160, y: 162, fontSize: 10, anchor: "middle" },
      { id: "constante", text: "constante", x: 252, y: 119, fontSize: 10, anchor: "middle", box: "plot" },
      { id: "logaritmico", text: "logarítmico", x: 252, y: 86, fontSize: 10, anchor: "middle", box: "plot" },
      { id: "lineal", text: "lineal", x: 184, y: 66, fontSize: 10, anchor: "middle", box: "plot" },
      { id: "cuadratico", text: "cuadrático", x: 154, y: 46, fontSize: 10, anchor: "middle", box: "plot" },
      { id: "bottom", text: "el trabajo crece distinto según el algoritmo", x: 160, y: 182, fontSize: 10, anchor: "middle" }
    ]
  },
  "step-counter": {
    boxes: [
      { id: "code", x: 14, y: 28, w: 178, h: 132 },
      { id: "counter", x: 208, y: 48, w: 96, h: 88 }
    ],
    texts: [
      { id: "line1", text: "x <- 1", x: 26, y: 54, fontSize: 10, box: "code" },
      { id: "line2", text: "x <- x + 1", x: 26, y: 82, fontSize: 10, box: "code" },
      { id: "line3", text: "x <- x + 1", x: 26, y: 110, fontSize: 10, box: "code" },
      { id: "line4", text: "ESCRIBIR x", x: 26, y: 138, fontSize: 10, box: "code" },
      { id: "label", text: "pasos", x: 256, y: 72, fontSize: 12, anchor: "middle", box: "counter" },
      { id: "value", text: "4", x: 256, y: 114, fontSize: 28, anchor: "middle", box: "counter" },
      { id: "note", text: "una línea ejecutada, un paso más", x: 160, y: 174, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["0", "1", "2", "3"]
  },
  "recursion-stack": {
    boxes: [
      { id: "call3", x: 48, y: 28, w: 224, h: 24 },
      { id: "call2", x: 48, y: 56, w: 224, h: 24 },
      { id: "call1", x: 48, y: 84, w: 224, h: 24 },
      { id: "call0", x: 48, y: 112, w: 224, h: 24 }
    ],
    texts: [
      { id: "header", text: "FUNCION factorial(n)", x: 160, y: 18, fontSize: 11, anchor: "middle" },
      { id: "call3", text: "factorial(3) = 6", x: 160, y: 44, fontSize: 11, anchor: "middle", box: "call3" },
      { id: "call2", text: "factorial(2) = 2", x: 160, y: 72, fontSize: 11, anchor: "middle", box: "call2" },
      { id: "call1", text: "factorial(1) = 1", x: 160, y: 100, fontSize: 11, anchor: "middle", box: "call1" },
      { id: "call0", text: "factorial(0) = 1 · caso base", x: 160, y: 128, fontSize: 11, anchor: "middle", box: "call0" },
      { id: "note1", text: "caso base: n = 0, RETORNAR 1", x: 160, y: 156, fontSize: 10, anchor: "middle" },
      { id: "note2", text: "después vuelve una llamada por vez", x: 160, y: 176, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["factorial(3)", "factorial(2)", "factorial(1)", "factorial(0)", "devuelve 1"]
  },
  "divide-conquer": {
    boxes: [
      { id: "problem", x: 80, y: 10, w: 160, h: 24 },
      { id: "half1", x: 44, y: 48, w: 112, h: 26 },
      { id: "half2", x: 164, y: 48, w: 112, h: 26 },
      { id: "part1", x: 14, y: 86, w: 64, h: 24 },
      { id: "part2", x: 90, y: 86, w: 64, h: 24 },
      { id: "part3", x: 166, y: 86, w: 64, h: 24 },
      { id: "part4", x: 242, y: 86, w: 64, h: 24 },
      { id: "answer1", x: 44, y: 122, w: 112, h: 24 },
      { id: "answer2", x: 164, y: 122, w: 112, h: 24 },
      { id: "solution", x: 96, y: 156, w: 128, h: 26 }
    ],
    texts: [
      { id: "problem", text: "mayor de [4, 9, 2, 7]", x: 160, y: 25, fontSize: 10, anchor: "middle", box: "problem" },
      { id: "half1", text: "[4, 9]", x: 100, y: 65, fontSize: 11, anchor: "middle", box: "half1" },
      { id: "half2", text: "[2, 7]", x: 220, y: 65, fontSize: 11, anchor: "middle", box: "half2" },
      { id: "part1", text: "4", x: 46, y: 102, fontSize: 11, anchor: "middle", box: "part1" },
      { id: "part2", text: "9", x: 122, y: 102, fontSize: 11, anchor: "middle", box: "part2" },
      { id: "part3", text: "2", x: 198, y: 102, fontSize: 11, anchor: "middle", box: "part3" },
      { id: "part4", text: "7", x: 274, y: 102, fontSize: 11, anchor: "middle", box: "part4" },
      { id: "answer1", text: "mayor 9", x: 100, y: 138, fontSize: 10, anchor: "middle", box: "answer1" },
      { id: "answer2", text: "mayor 7", x: 220, y: 138, fontSize: 10, anchor: "middle", box: "answer2" },
      { id: "solution", text: "resultado: 9", x: 160, y: 173, fontSize: 11, anchor: "middle", box: "solution" }
    ],
    extraTexts: ["partir", "resolver", "juntar"]
  },
  "test-cases": {
    boxes: [
      { id: "table", x: 8, y: 22, w: 304, h: 130 },
      { id: "head", x: 16, y: 28, w: 288, h: 22 },
      { id: "row1", x: 16, y: 56, w: 288, h: 26 },
      { id: "row2", x: 16, y: 88, w: 288, h: 26 },
      { id: "row3", x: 16, y: 120, w: 288, h: 26 }
    ],
    texts: [
      { id: "program", text: "programa: ESCRIBIR n + n", x: 160, y: 14, fontSize: 10, anchor: "middle" },
      { id: "headCaso", text: "caso", x: 50, y: 42, fontSize: 9, anchor: "middle", box: "head" },
      { id: "headEntrada", text: "entrada", x: 116, y: 42, fontSize: 9, anchor: "middle", box: "head" },
      { id: "headEsperado", text: "esperado", x: 196, y: 42, fontSize: 9, anchor: "middle", box: "head" },
      { id: "headResultado", text: "resultado", x: 270, y: 42, fontSize: 9, anchor: "middle", box: "head" },
      { id: "r1Caso", text: "normal", x: 50, y: 74, fontSize: 10, anchor: "middle", box: "row1" },
      { id: "r1In", text: "5", x: 116, y: 74, fontSize: 10, anchor: "middle", box: "row1" },
      { id: "r1Exp", text: "10", x: 196, y: 74, fontSize: 10, anchor: "middle", box: "row1" },
      { id: "r1Res", text: "10 ✓", x: 270, y: 74, fontSize: 10, anchor: "middle", box: "row1" },
      { id: "r2Caso", text: "borde", x: 50, y: 106, fontSize: 10, anchor: "middle", box: "row2" },
      { id: "r2In", text: "0", x: 116, y: 106, fontSize: 10, anchor: "middle", box: "row2" },
      { id: "r2Exp", text: "0", x: 196, y: 106, fontSize: 10, anchor: "middle", box: "row2" },
      { id: "r2Res", text: "0 ✓", x: 270, y: 106, fontSize: 10, anchor: "middle", box: "row2" },
      { id: "r3Caso", text: "inválido", x: 50, y: 138, fontSize: 9, anchor: "middle", box: "row3" },
      { id: "r3In", text: "\"hola\"", x: 116, y: 138, fontSize: 9, anchor: "middle", box: "row3" },
      { id: "r3Exp", text: "error", x: 196, y: 138, fontSize: 10, anchor: "middle", box: "row3" },
      { id: "r3Res", text: "error ✓", x: 270, y: 138, fontSize: 10, anchor: "middle", box: "row3" },
      { id: "note", text: "se compara lo que sale con lo esperado", x: 160, y: 172, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["normal", "borde", "inválido", "error"]
  },
  "algorithm-properties": {
    boxes: [
      { id: "precise", x: 12, y: 40, w: 92, h: 116 },
      { id: "finish", x: 114, y: 40, w: 92, h: 116 },
      { id: "correct", x: 216, y: 40, w: 92, h: 116 }
    ],
    texts: [
      { id: "header", text: "tres controles de un algoritmo", x: 160, y: 20, fontSize: 12, anchor: "middle" },
      { id: "titleP", text: "preciso", x: 58, y: 64, fontSize: 13, anchor: "middle", box: "precise" },
      { id: "descP1", text: "cada paso", x: 58, y: 90, fontSize: 9, anchor: "middle", box: "precise" },
      { id: "descP2", text: "no deja dudas", x: 58, y: 106, fontSize: 9, anchor: "middle", box: "precise" },
      { id: "titleT", text: "finito", x: 160, y: 64, fontSize: 13, anchor: "middle", box: "finish" },
      { id: "descT1", text: "siempre llega", x: 160, y: 90, fontSize: 9, anchor: "middle", box: "finish" },
      { id: "descT2", text: "al final", x: 160, y: 106, fontSize: 9, anchor: "middle", box: "finish" },
      { id: "titleC", text: "correcto", x: 262, y: 64, fontSize: 13, anchor: "middle", box: "correct" },
      { id: "descC1", text: "da la", x: 262, y: 90, fontSize: 9, anchor: "middle", box: "correct" },
      { id: "descC2", text: "respuesta", x: 262, y: 106, fontSize: 9, anchor: "middle", box: "correct" },
      { id: "descC3", text: "esperada", x: 262, y: 122, fontSize: 9, anchor: "middle", box: "correct" },
      { id: "note", text: "si cumple las tres, el algoritmo sirve", x: 160, y: 176, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["¿es preciso?", "¿finito? siempre llega al final", "¿da la respuesta?"]
  },
  "paradigm-lenses": {
    boxes: [
      { id: "problem", x: 90, y: 8, w: 140, h: 28 },
      { id: "steps", x: 10, y: 58, w: 94, h: 62 },
      { id: "want", x: 113, y: 58, w: 94, h: 62 },
      { id: "fn", x: 216, y: 58, w: 94, h: 62 },
      { id: "result", x: 130, y: 148, w: 60, h: 30 }
    ],
    texts: [
      { id: "problem", text: "sumar 2, 4 y 6", x: 160, y: 26, fontSize: 11, anchor: "middle", box: "problem" },
      { id: "steps1", text: "paso a paso", x: 57, y: 76, fontSize: 10, anchor: "middle", box: "steps" },
      { id: "steps2", text: "total <- 0", x: 57, y: 94, fontSize: 9, anchor: "middle", box: "steps" },
      { id: "steps3", text: "suma cada uno", x: 57, y: 110, fontSize: 9, anchor: "middle", box: "steps" },
      { id: "want1", text: "decir qué", x: 160, y: 76, fontSize: 10, anchor: "middle", box: "want" },
      { id: "want2", text: "la suma", x: 160, y: 94, fontSize: 9, anchor: "middle", box: "want" },
      { id: "want3", text: "de la lista", x: 160, y: 110, fontSize: 9, anchor: "middle", box: "want" },
      { id: "fn1", text: "función", x: 263, y: 76, fontSize: 10, anchor: "middle", box: "fn" },
      { id: "fn2", text: "SUMAR(lista)", x: 263, y: 94, fontSize: 9, anchor: "middle", box: "fn" },
      { id: "fn3", text: "da un valor", x: 263, y: 110, fontSize: 9, anchor: "middle", box: "fn" },
      { id: "result", text: "12", x: 160, y: 169, fontSize: 16, anchor: "middle", box: "result" }
    ]
  },
  "state-changes": {
    boxes: [
      { id: "code", x: 12, y: 34, w: 176, h: 104 },
      { id: "state", x: 214, y: 50, w: 92, h: 72 }
    ],
    texts: [
      { id: "line1", text: "saldo <- 100", x: 24, y: 62, fontSize: 11, anchor: "start", box: "code" },
      { id: "line2", text: "saldo <- saldo + 50", x: 24, y: 90, fontSize: 11, anchor: "start", box: "code" },
      { id: "line3", text: "saldo <- saldo - 30", x: 24, y: 118, fontSize: 11, anchor: "start", box: "code" },
      { id: "name", text: "saldo", x: 260, y: 70, fontSize: 11, anchor: "middle", box: "state" },
      { id: "value", text: "120", x: 260, y: 104, fontSize: 24, anchor: "middle", box: "state" },
      { id: "note", text: "cada orden cambia el estado", x: 160, y: 168, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["100", "150"]
  },
  "structured-blocks": {
    boxes: [
      { id: "seq", x: 10, y: 30, w: 94, h: 112 },
      { id: "dec", x: 113, y: 30, w: 94, h: 112 },
      { id: "rep", x: 216, y: 30, w: 94, h: 112 }
    ],
    texts: [
      { id: "seq", text: "secuencia", x: 57, y: 48, fontSize: 10, anchor: "middle", box: "seq" },
      { id: "dec", text: "decisión", x: 160, y: 48, fontSize: 10, anchor: "middle", box: "dec" },
      { id: "rep", text: "repetición", x: 263, y: 48, fontSize: 10, anchor: "middle", box: "rep" },
      { id: "note", text: "con estas tres piezas se arma todo", x: 160, y: 170, fontSize: 10, anchor: "middle" }
    ]
  },
  "procedure-reuse": {
    boxes: [
      { id: "main", x: 8, y: 44, w: 100, h: 76 },
      { id: "fn", x: 124, y: 54, w: 80, h: 56 },
      { id: "screen", x: 220, y: 44, w: 92, h: 76 }
    ],
    texts: [
      { id: "call1", text: "saludar(\"Ana\")", x: 58, y: 74, fontSize: 9, anchor: "middle", box: "main" },
      { id: "call2", text: "saludar(\"Leo\")", x: 58, y: 100, fontSize: 9, anchor: "middle", box: "main" },
      { id: "fn", text: "saludar", x: 164, y: 79, fontSize: 12, anchor: "middle", box: "fn" },
      { id: "once", text: "una vez", x: 164, y: 97, fontSize: 9, anchor: "middle", box: "fn" },
      { id: "out1", text: "Hola, Ana", x: 266, y: 74, fontSize: 10, anchor: "middle", box: "screen" },
      { id: "out2", text: "Hola, Leo", x: 266, y: 100, fontSize: 10, anchor: "middle", box: "screen" },
      { id: "note", text: "se escribe una vez y se usa dos", x: 160, y: 154, fontSize: 10, anchor: "middle" }
    ]
  },
  "how-vs-what": {
    boxes: [
      { id: "how", x: 10, y: 24, w: 144, h: 98 },
      { id: "what", x: 166, y: 24, w: 144, h: 98 },
      { id: "result", x: 110, y: 146, w: 100, h: 30 }
    ],
    texts: [
      { id: "howTitle", text: "cómo", x: 82, y: 42, fontSize: 12, anchor: "middle", box: "how" },
      { id: "how1", text: "mirar cada nota", x: 82, y: 64, fontSize: 10, anchor: "middle", box: "how" },
      { id: "how2", text: "¿es 6 o más?", x: 82, y: 84, fontSize: 10, anchor: "middle", box: "how" },
      { id: "how3", text: "mostrar el nombre", x: 82, y: 104, fontSize: 10, anchor: "middle", box: "how" },
      { id: "whatTitle", text: "qué", x: 238, y: 42, fontSize: 12, anchor: "middle", box: "what" },
      { id: "what1", text: "los nombres con", x: 238, y: 74, fontSize: 10, anchor: "middle", box: "what" },
      { id: "what2", text: "nota 6 o más", x: 238, y: 94, fontSize: 10, anchor: "middle", box: "what" },
      { id: "result", text: "Ana, Leo", x: 160, y: 165, fontSize: 12, anchor: "middle", box: "result" }
    ]
  },
  "query-filter": {
    boxes: [
      { id: "query", x: 14, y: 8, w: 292, h: 28 },
      { id: "row1", x: 20, y: 52, w: 116, h: 28 },
      { id: "row2", x: 20, y: 86, w: 116, h: 28 },
      { id: "row3", x: 20, y: 120, w: 116, h: 28 },
      { id: "out1", x: 200, y: 58, w: 96, h: 30 },
      { id: "out2", x: 200, y: 112, w: 96, h: 30 }
    ],
    texts: [
      { id: "query", text: "MOSTRAR nombre DE alumnos DONDE nota >= 6", x: 160, y: 26, fontSize: 10, anchor: "middle", box: "query" },
      { id: "name1", text: "Ana", x: 50, y: 70, fontSize: 11, anchor: "middle", box: "row1" },
      { id: "grade1", text: "8", x: 114, y: 70, fontSize: 11, anchor: "middle", box: "row1" },
      { id: "name2", text: "Luz", x: 50, y: 104, fontSize: 11, anchor: "middle", box: "row2" },
      { id: "grade2", text: "4", x: 114, y: 104, fontSize: 11, anchor: "middle", box: "row2" },
      { id: "name3", text: "Leo", x: 50, y: 138, fontSize: 11, anchor: "middle", box: "row3" },
      { id: "grade3", text: "6", x: 114, y: 138, fontSize: 11, anchor: "middle", box: "row3" },
      { id: "out1", text: "Ana", x: 248, y: 77, fontSize: 12, anchor: "middle", box: "out1" },
      { id: "out2", text: "Leo", x: 248, y: 131, fontSize: 12, anchor: "middle", box: "out2" },
      { id: "note", text: "Luz no cumple la condición", x: 160, y: 174, fontSize: 10, anchor: "middle" }
    ]
  },
  "object-message": {
    boxes: [
      { id: "object", x: 156, y: 20, w: 152, h: 122 },
      { id: "data", x: 168, y: 50, w: 128, h: 34 },
      { id: "action", x: 168, y: 96, w: 128, h: 34 }
    ],
    texts: [
      { id: "title", text: "cuenta", x: 232, y: 40, fontSize: 13, anchor: "middle", box: "object" },
      { id: "dataName", text: "saldo:", x: 200, y: 72, fontSize: 11, anchor: "middle", box: "data" },
      { id: "value", text: "150", x: 262, y: 72, fontSize: 13, anchor: "middle", box: "data" },
      { id: "action", text: "depositar(monto)", x: 232, y: 117, fontSize: 10, anchor: "middle", box: "action" },
      { id: "message", text: "depositar(50)", x: 74, y: 136, fontSize: 10, anchor: "middle" },
      { id: "note", text: "el objeto cambia su propio dato", x: 160, y: 172, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["100"]
  },
  "objects-collaborate": {
    boxes: [
      { id: "order", x: 12, y: 40, w: 104, h: 88 },
      { id: "account", x: 204, y: 40, w: 104, h: 88 }
    ],
    texts: [
      { id: "orderTitle", text: "pedido", x: 64, y: 62, fontSize: 13, anchor: "middle", box: "order" },
      { id: "orderLabel", text: "estado:", x: 64, y: 88, fontSize: 10, anchor: "middle", box: "order" },
      { id: "orderValue", text: "pagado", x: 64, y: 110, fontSize: 12, anchor: "middle", box: "order" },
      { id: "accountTitle", text: "cuenta", x: 256, y: 62, fontSize: 13, anchor: "middle", box: "account" },
      { id: "accountLabel", text: "saldo:", x: 256, y: 88, fontSize: 10, anchor: "middle", box: "account" },
      { id: "accountValue", text: "70", x: 256, y: 110, fontSize: 14, anchor: "middle", box: "account" },
      { id: "note", text: "cada objeto cuida sus propios datos", x: 160, y: 164, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["pendiente", "100", "pagar(30)", "listo"]
  },
  "pure-function": {
    boxes: [
      { id: "machine", x: 114, y: 38, w: 92, h: 56 }
    ],
    texts: [
      { id: "machine", text: "doble(n)", x: 160, y: 71, fontSize: 13, anchor: "middle", box: "machine" },
      { id: "first", text: "1.ª vez: 4 da 8", x: 160, y: 122, fontSize: 11, anchor: "middle" },
      { id: "second", text: "2.ª vez: 4 da 8", x: 160, y: 144, fontSize: 11, anchor: "middle" },
      { id: "note", text: "misma entrada, misma salida", x: 160, y: 172, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["4", "8"]
  },
  "function-pipeline": {
    boxes: [
      { id: "a1", x: 98, y: 8, w: 44, h: 28 },
      { id: "a2", x: 150, y: 8, w: 44, h: 28 },
      { id: "a3", x: 202, y: 8, w: 44, h: 28 },
      { id: "a4", x: 254, y: 8, w: 44, h: 28 },
      { id: "b2", x: 150, y: 56, w: 44, h: 28 },
      { id: "b4", x: 254, y: 56, w: 44, h: 28 },
      { id: "c2", x: 150, y: 104, w: 44, h: 28 },
      { id: "c4", x: 254, y: 104, w: 44, h: 28 },
      { id: "sum", x: 194, y: 152, w: 60, h: 30 }
    ],
    texts: [
      { id: "la", text: "lista", x: 44, y: 27, fontSize: 11, anchor: "middle" },
      { id: "lb", text: "pares", x: 44, y: 75, fontSize: 11, anchor: "middle" },
      { id: "lc", text: "dobles", x: 44, y: 123, fontSize: 11, anchor: "middle" },
      { id: "ls", text: "suma", x: 44, y: 172, fontSize: 11, anchor: "middle" },
      { id: "a1", text: "1", x: 120, y: 27, fontSize: 14, anchor: "middle", box: "a1" },
      { id: "a2", text: "2", x: 172, y: 27, fontSize: 14, anchor: "middle", box: "a2" },
      { id: "a3", text: "3", x: 224, y: 27, fontSize: 14, anchor: "middle", box: "a3" },
      { id: "a4", text: "4", x: 276, y: 27, fontSize: 14, anchor: "middle", box: "a4" },
      { id: "b2", text: "2", x: 172, y: 75, fontSize: 14, anchor: "middle", box: "b2" },
      { id: "b4", text: "4", x: 276, y: 75, fontSize: 14, anchor: "middle", box: "b4" },
      { id: "c2", text: "4", x: 172, y: 123, fontSize: 14, anchor: "middle", box: "c2" },
      { id: "c4", text: "8", x: 276, y: 123, fontSize: 14, anchor: "middle", box: "c4" },
      { id: "sum", text: "12", x: 224, y: 173, fontSize: 16, anchor: "middle", box: "sum" }
    ]
  },
  "facts-rules": {
    boxes: [
      { id: "fact1", x: 10, y: 18, w: 124, h: 32 },
      { id: "fact2", x: 10, y: 72, w: 124, h: 32 },
      { id: "rule", x: 170, y: 18, w: 140, h: 86 },
      { id: "conclusion", x: 96, y: 136, w: 128, h: 34 }
    ],
    texts: [
      { id: "fact1", text: "madre(Ana, Luz)", x: 72, y: 38, fontSize: 10, anchor: "middle", box: "fact1" },
      { id: "fact2", text: "madre(Luz, Leo)", x: 72, y: 92, fontSize: 10, anchor: "middle", box: "fact2" },
      { id: "rule1", text: "abuela(X, Z) SI", x: 240, y: 42, fontSize: 10, anchor: "middle", box: "rule" },
      { id: "rule2", text: "madre(X, Y) Y", x: 240, y: 65, fontSize: 10, anchor: "middle", box: "rule" },
      { id: "rule3", text: "madre(Y, Z)", x: 240, y: 88, fontSize: 10, anchor: "middle", box: "rule" },
      { id: "conclusion", text: "abuela(Ana, Leo)", x: 160, y: 157, fontSize: 10, anchor: "middle", box: "conclusion" }
    ]
  },
  "event-flow": {
    boxes: [
      { id: "button", x: 10, y: 56, w: 76, h: 40 },
      { id: "handler", x: 118, y: 42, w: 110, h: 68 },
      { id: "cart", x: 246, y: 42, w: 66, h: 68 }
    ],
    texts: [
      { id: "button", text: "Comprar", x: 48, y: 80, fontSize: 11, anchor: "middle", box: "button" },
      { id: "handler1", text: "CUANDO tocan", x: 173, y: 66, fontSize: 10, anchor: "middle", box: "handler" },
      { id: "handler2", text: "sumar 1", x: 173, y: 92, fontSize: 10, anchor: "middle", box: "handler" },
      { id: "cartName", text: "carrito", x: 279, y: 62, fontSize: 9, anchor: "middle", box: "cart" },
      { id: "cartValue", text: "1", x: 279, y: 94, fontSize: 20, anchor: "middle", box: "cart" },
      { id: "note", text: "el programa espera y reacciona", x: 160, y: 150, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["0", "toque"]
  },
  "reactive-cells": {
    boxes: [
      { id: "price", x: 22, y: 20, w: 96, h: 56 },
      { id: "amount", x: 22, y: 96, w: 96, h: 56 },
      { id: "total", x: 204, y: 54, w: 96, h: 64 }
    ],
    texts: [
      { id: "priceName", text: "precio", x: 70, y: 38, fontSize: 10, anchor: "middle", box: "price" },
      { id: "priceValue", text: "10", x: 70, y: 64, fontSize: 18, anchor: "middle", box: "price" },
      { id: "amountName", text: "cantidad", x: 70, y: 114, fontSize: 10, anchor: "middle", box: "amount" },
      { id: "amountValue", text: "3", x: 70, y: 140, fontSize: 18, anchor: "middle", box: "amount" },
      { id: "totalName", text: "total", x: 252, y: 74, fontSize: 11, anchor: "middle", box: "total" },
      { id: "totalValue", text: "30", x: 252, y: 104, fontSize: 22, anchor: "middle", box: "total" },
      { id: "note", text: "total sigue a precio y cantidad", x: 160, y: 176, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["2", "20"]
  },
  "paradigm-mix": {
    boxes: [
      { id: "app", x: 10, y: 8, w: 300, h: 150 },
      { id: "screen", x: 22, y: 38, w: 134, h: 50 },
      { id: "cart", x: 164, y: 38, w: 134, h: 50 },
      { id: "total", x: 22, y: 98, w: 134, h: 50 },
      { id: "data", x: 164, y: 98, w: 134, h: 50 }
    ],
    texts: [
      { id: "app", text: "una tienda", x: 160, y: 27, fontSize: 12, anchor: "middle", box: "app" },
      { id: "screen1", text: "pantalla", x: 89, y: 59, fontSize: 11, anchor: "middle", box: "screen" },
      { id: "screen2", text: "eventos", x: 89, y: 77, fontSize: 10, anchor: "middle", box: "screen" },
      { id: "cart1", text: "carrito", x: 231, y: 59, fontSize: 11, anchor: "middle", box: "cart" },
      { id: "cart2", text: "objeto", x: 231, y: 77, fontSize: 10, anchor: "middle", box: "cart" },
      { id: "total1", text: "total", x: 89, y: 119, fontSize: 11, anchor: "middle", box: "total" },
      { id: "total2", text: "función", x: 89, y: 137, fontSize: 10, anchor: "middle", box: "total" },
      { id: "data1", text: "productos", x: 231, y: 119, fontSize: 11, anchor: "middle", box: "data" },
      { id: "data2", text: "consulta", x: 231, y: 137, fontSize: 10, anchor: "middle", box: "data" },
      { id: "note", text: "cada parte usa lo que le conviene", x: 160, y: 177, fontSize: 10, anchor: "middle" }
    ]
  },
  "class-mold": {
    boxes: [
      { id: "mold", x: 10, y: 42, w: 108, h: 88 },
      { id: "first", x: 194, y: 12, w: 116, h: 66 },
      { id: "second", x: 194, y: 92, w: 116, h: 66 }
    ],
    texts: [
      { id: "moldTitle", text: "CLASE Perro", x: 64, y: 62, fontSize: 11, anchor: "middle", box: "mold" },
      { id: "mold1", text: "nombre", x: 64, y: 88, fontSize: 10, anchor: "middle", box: "mold" },
      { id: "mold2", text: "edad", x: 64, y: 110, fontSize: 10, anchor: "middle", box: "mold" },
      { id: "firstTitle", text: "rocco", x: 252, y: 30, fontSize: 11, anchor: "middle", box: "first" },
      { id: "first1", text: "nombre: Rocco", x: 252, y: 50, fontSize: 9, anchor: "middle", box: "first" },
      { id: "first2", text: "edad: 3", x: 252, y: 67, fontSize: 9, anchor: "middle", box: "first" },
      { id: "secondTitle", text: "nina", x: 252, y: 110, fontSize: 11, anchor: "middle", box: "second" },
      { id: "second1", text: "nombre: Nina", x: 252, y: 130, fontSize: 9, anchor: "middle", box: "second" },
      { id: "second2", text: "edad: 5", x: 252, y: 147, fontSize: 9, anchor: "middle", box: "second" },
      { id: "note", text: "misma forma, datos distintos", x: 160, y: 180, fontSize: 10, anchor: "middle" }
    ]
  },
  "own-state": {
    boxes: [
      { id: "home", x: 14, y: 58, w: 120, h: 76 },
      { id: "away", x: 186, y: 58, w: 120, h: 76 }
    ],
    texts: [
      { id: "homeName", text: "locales", x: 74, y: 78, fontSize: 12, anchor: "middle", box: "home" },
      { id: "homeLabel", text: "goles", x: 74, y: 96, fontSize: 9, anchor: "middle", box: "home" },
      { id: "homeValue", text: "1", x: 74, y: 122, fontSize: 20, anchor: "middle", box: "home" },
      { id: "awayName", text: "visitas", x: 246, y: 78, fontSize: 12, anchor: "middle", box: "away" },
      { id: "awayLabel", text: "goles", x: 246, y: 96, fontSize: 9, anchor: "middle", box: "away" },
      { id: "awayValue", text: "0", x: 246, y: 122, fontSize: 20, anchor: "middle", box: "away" },
      { id: "note", text: "cada objeto guarda lo suyo", x: 160, y: 166, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["gol()"]
  },
  "method-call": {
    boxes: [
      { id: "object", x: 104, y: 24, w: 112, h: 110 },
      { id: "data", x: 114, y: 52, w: 92, h: 30 },
      { id: "action", x: 114, y: 92, w: 92, h: 30 }
    ],
    texts: [
      { id: "title", text: "entrada", x: 160, y: 42, fontSize: 12, anchor: "middle", box: "object" },
      { id: "data", text: "precio: 100", x: 160, y: 71, fontSize: 10, anchor: "middle", box: "data" },
      { id: "action", text: "total(cuantas)", x: 160, y: 111, fontSize: 9, anchor: "middle", box: "action" },
      { id: "note", text: "la acción usa datos propios y ajenos", x: 160, y: 164, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["total(3)", "300"]
  },
  "constructor-build": {
    boxes: [
      { id: "order", x: 50, y: 10, w: 220, h: 32 },
      { id: "object", x: 80, y: 70, w: 160, h: 86 },
      { id: "slot1", x: 150, y: 92, w: 80, h: 24 },
      { id: "slot2", x: 150, y: 124, w: 80, h: 24 }
    ],
    texts: [
      { id: "order", text: "NUEVO Cuenta(\"Ana\", 100)", x: 160, y: 30, fontSize: 11, anchor: "middle", box: "order" },
      { id: "objectTitle", text: "cuenta", x: 160, y: 86, fontSize: 10, anchor: "middle", box: "object" },
      { id: "label1", text: "titular", x: 116, y: 108, fontSize: 10, anchor: "middle" },
      { id: "label2", text: "saldo", x: 116, y: 140, fontSize: 10, anchor: "middle" },
      { id: "value1", text: "Ana", x: 190, y: 108, fontSize: 11, anchor: "middle", box: "slot1" },
      { id: "value2", text: "100", x: 190, y: 140, fontSize: 11, anchor: "middle", box: "slot2" },
      { id: "note", text: "nace con todos sus datos", x: 160, y: 178, fontSize: 10, anchor: "middle" }
    ]
  },
  "capsule-guard": {
    boxes: [
      { id: "wall", x: 156, y: 22, w: 152, h: 118 },
      { id: "data", x: 176, y: 48, w: 112, h: 34 },
      { id: "door", x: 156, y: 96, w: 152, h: 30 }
    ],
    texts: [
      { id: "title", text: "cuenta", x: 232, y: 40, fontSize: 11, anchor: "middle", box: "wall" },
      { id: "dataName", text: "saldo:", x: 208, y: 70, fontSize: 11, anchor: "middle", box: "data" },
      { id: "value", text: "70", x: 260, y: 70, fontSize: 13, anchor: "middle", box: "data" },
      { id: "door", text: "retirar(monto)", x: 232, y: 115, fontSize: 10, anchor: "middle", box: "door" },
      { id: "blocked", text: "directo: no", x: 62, y: 48, fontSize: 10, anchor: "middle" },
      { id: "allowed", text: "por la acción: sí", x: 66, y: 140, fontSize: 10, anchor: "middle" },
      { id: "note", text: "los datos se cambian desde adentro", x: 160, y: 172, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["100", "saldo <- -50", "retirar(30)"]
  },
  "has-a": {
    boxes: [
      { id: "car", x: 90, y: 14, w: 216, h: 132 },
      { id: "action", x: 104, y: 46, w: 86, h: 34 },
      { id: "engine", x: 206, y: 46, w: 88, h: 82 }
    ],
    texts: [
      { id: "carTitle", text: "auto", x: 198, y: 34, fontSize: 13, anchor: "middle", box: "car" },
      { id: "action", text: "arrancar()", x: 147, y: 67, fontSize: 10, anchor: "middle", box: "action" },
      { id: "engineTitle", text: "motor", x: 250, y: 66, fontSize: 11, anchor: "middle", box: "engine" },
      { id: "engineLabel", text: "estado:", x: 250, y: 86, fontSize: 9, anchor: "middle", box: "engine" },
      { id: "engineValue", text: "prendido", x: 250, y: 110, fontSize: 11, anchor: "middle", box: "engine" },
      { id: "note", text: "un auto tiene un motor", x: 160, y: 174, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["apagado", "arrancar()"]
  },
  "inherit-tree": {
    boxes: [
      { id: "parent", x: 104, y: 8, w: 112, h: 58 },
      { id: "left", x: 14, y: 98, w: 130, h: 64 },
      { id: "right", x: 176, y: 98, w: 130, h: 64 }
    ],
    texts: [
      { id: "parentTitle", text: "Animal", x: 160, y: 26, fontSize: 12, anchor: "middle", box: "parent" },
      { id: "parent1", text: "nombre", x: 160, y: 42, fontSize: 9, anchor: "middle", box: "parent" },
      { id: "parent2", text: "comer()", x: 160, y: 56, fontSize: 9, anchor: "middle", box: "parent" },
      { id: "leftTitle", text: "Perro", x: 79, y: 116, fontSize: 12, anchor: "middle", box: "left" },
      { id: "left1", text: "nombre, comer()", x: 79, y: 134, fontSize: 9, anchor: "middle", box: "left" },
      { id: "left2", text: "+ ladrar()", x: 79, y: 152, fontSize: 10, anchor: "middle", box: "left" },
      { id: "rightTitle", text: "Gato", x: 241, y: 116, fontSize: 12, anchor: "middle", box: "right" },
      { id: "right1", text: "nombre, comer()", x: 241, y: 134, fontSize: 9, anchor: "middle", box: "right" },
      { id: "right2", text: "+ maullar()", x: 241, y: 152, fontSize: 10, anchor: "middle", box: "right" },
      { id: "note", text: "lo común va arriba", x: 160, y: 182, fontSize: 10, anchor: "middle" }
    ]
  },
  "override-action": {
    boxes: [
      { id: "parent", x: 14, y: 48, w: 124, h: 72 },
      { id: "child", x: 182, y: 48, w: 124, h: 72 }
    ],
    texts: [
      { id: "parentTitle", text: "Ave", x: 76, y: 70, fontSize: 13, anchor: "middle", box: "parent" },
      { id: "parentAction", text: "mover()", x: 76, y: 88, fontSize: 10, anchor: "middle", box: "parent" },
      { id: "parentValue", text: "volando", x: 76, y: 108, fontSize: 12, anchor: "middle", box: "parent" },
      { id: "childTitle", text: "Pinguino", x: 244, y: 70, fontSize: 13, anchor: "middle", box: "child" },
      { id: "childAction", text: "mover()", x: 244, y: 88, fontSize: 10, anchor: "middle", box: "child" },
      { id: "childValue", text: "nadando", x: 244, y: 108, fontSize: 12, anchor: "middle", box: "child" },
      { id: "note", text: "la hija puede cambiar lo que hereda", x: 160, y: 156, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["volando"]
  },
  "same-message": {
    boxes: [
      { id: "sender", x: 118, y: 8, w: 84, h: 30 },
      { id: "one", x: 10, y: 84, w: 92, h: 62 },
      { id: "two", x: 114, y: 84, w: 92, h: 62 },
      { id: "three", x: 218, y: 84, w: 92, h: 62 }
    ],
    texts: [
      { id: "sender", text: "sonar()", x: 160, y: 28, fontSize: 12, anchor: "middle", box: "sender" },
      { id: "oneTitle", text: "timbre", x: 56, y: 104, fontSize: 11, anchor: "middle", box: "one" },
      { id: "twoTitle", text: "alarma", x: 160, y: 104, fontSize: 11, anchor: "middle", box: "two" },
      { id: "threeTitle", text: "celular", x: 264, y: 104, fontSize: 11, anchor: "middle", box: "three" },
      { id: "oneValue", text: "ding", x: 56, y: 131, fontSize: 14, anchor: "middle", box: "one" },
      { id: "twoValue", text: "uiuu", x: 160, y: 131, fontSize: 14, anchor: "middle", box: "two" },
      { id: "threeValue", text: "trin", x: 264, y: 131, fontSize: 14, anchor: "middle", box: "three" },
      { id: "note", text: "mismo mensaje, distinta respuesta", x: 160, y: 174, fontSize: 10, anchor: "middle" }
    ]
  },
  "contract-check": {
    boxes: [
      { id: "contract", x: 84, y: 8, w: 152, h: 48 },
      { id: "one", x: 10, y: 86, w: 92, h: 60 },
      { id: "two", x: 114, y: 86, w: 92, h: 60 },
      { id: "three", x: 218, y: 86, w: 92, h: 60 }
    ],
    texts: [
      { id: "contractTitle", text: "CONTRATO Pagable", x: 160, y: 27, fontSize: 11, anchor: "middle", box: "contract" },
      { id: "contract1", text: "pagar(monto)", x: 160, y: 46, fontSize: 10, anchor: "middle", box: "contract" },
      { id: "oneTitle", text: "Tarjeta", x: 56, y: 106, fontSize: 11, anchor: "middle", box: "one" },
      { id: "oneValue", text: "pagar()", x: 56, y: 130, fontSize: 10, anchor: "middle", box: "one" },
      { id: "twoTitle", text: "Efectivo", x: 160, y: 106, fontSize: 11, anchor: "middle", box: "two" },
      { id: "twoValue", text: "pagar()", x: 160, y: 130, fontSize: 10, anchor: "middle", box: "two" },
      { id: "threeTitle", text: "Cupon", x: 264, y: 106, fontSize: 11, anchor: "middle", box: "three" },
      { id: "threeValue", text: "descontar()", x: 264, y: 130, fontSize: 10, anchor: "middle", box: "three" },
      { id: "note", text: "el contrato dice qué, no cómo", x: 160, y: 176, fontSize: 10, anchor: "middle" }
    ]
  },
  "responsibility-split": {
    boxes: [
      { id: "big", x: 14, y: 34, w: 104, h: 108 },
      { id: "one", x: 194, y: 10, w: 112, h: 42 },
      { id: "two", x: 194, y: 68, w: 112, h: 42 },
      { id: "three", x: 194, y: 126, w: 112, h: 42 }
    ],
    texts: [
      { id: "bigTitle", text: "Tienda", x: 66, y: 54, fontSize: 12, anchor: "middle", box: "big" },
      { id: "task1", text: "cobrar()", x: 66, y: 80, fontSize: 10, anchor: "middle", box: "big" },
      { id: "task2", text: "imprimir()", x: 66, y: 102, fontSize: 10, anchor: "middle", box: "big" },
      { id: "task3", text: "guardar()", x: 66, y: 124, fontSize: 10, anchor: "middle", box: "big" },
      { id: "oneTitle", text: "Caja", x: 250, y: 27, fontSize: 11, anchor: "middle", box: "one" },
      { id: "oneValue", text: "cobrar()", x: 250, y: 44, fontSize: 9, anchor: "middle", box: "one" },
      { id: "twoTitle", text: "Ticket", x: 250, y: 85, fontSize: 11, anchor: "middle", box: "two" },
      { id: "twoValue", text: "imprimir()", x: 250, y: 102, fontSize: 9, anchor: "middle", box: "two" },
      { id: "threeTitle", text: "Archivo", x: 250, y: 143, fontSize: 11, anchor: "middle", box: "three" },
      { id: "threeValue", text: "guardar()", x: 250, y: 160, fontSize: 9, anchor: "middle", box: "three" }
    ]
  },
  "composition-swap": {
    boxes: [
      { id: "robot", x: 96, y: 18, w: 128, h: 116 },
      { id: "slot", x: 112, y: 56, w: 96, h: 30 }
    ],
    texts: [
      { id: "title", text: "robot", x: 160, y: 42, fontSize: 13, anchor: "middle", box: "robot" },
      { id: "slot", text: "patas", x: 160, y: 76, fontSize: 12, anchor: "middle", box: "slot" },
      { id: "action", text: "avanzar()", x: 160, y: 104, fontSize: 10, anchor: "middle", box: "robot" },
      { id: "result", text: "camina", x: 160, y: 124, fontSize: 11, anchor: "middle", box: "robot" },
      { id: "note", text: "cambia la pieza y cambia lo que hace", x: 160, y: 166, fontSize: 10, anchor: "middle" }
    ],
    extraTexts: ["ruedas", "rueda", "patas"]
  }
};
