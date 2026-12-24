import { describe, expect, it } from "vitest";
import { LESSON_CARD_VISUALS } from "@learn/shared";
import { LESSON_CARD_VISUALS } from "@learn/shared";
import {
  CANVAS,
  VISUAL_LAYOUTS,
  estimateTextBounds,
  type VisualLayout,
  type VisualText
} from "../src/visuals/layout";
import {
  circleCircumference,
  cubicBezierLength,
  dashArray,
  lineLength,
  roundedRectPerimeter
} from "../src/visuals/geometry";

const EPS = 0.01;

const NEW_VISUALS = [
  "synergy",
  "emergence",
  "entropy-order",
  "homeostasis",
  "equifinality",
  "open-closed-system",
  "black-box",
  "process-map",
  "arithmetic-operators",
  "operator-precedence",
  "logic-gates",
  "nested-condition",
  "nested-loops",
  "function-machine",
  "function-parameters",
  "function-return",
  "counter",
  "trace-table",
  "problem-breakdown"
] as const satisfies readonly (typeof LESSON_CARD_VISUALS)[number][];

function boxBounds(box: VisualLayout["boxes"][number]) {
  return {
    left: box.x,
    right: box.x + box.w,
    top: box.y,
    bottom: box.y + box.h
  };
}

function boundsOverlap(a: ReturnType<typeof estimateTextBounds>, b: ReturnType<typeof boxBounds>): boolean {
  return (
    Math.min(a.right, b.right) - Math.max(a.left, b.left) > EPS &&
    Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > EPS
  );
}

function intersects(a: ReturnType<typeof estimateTextBounds>, b: ReturnType<typeof estimateTextBounds>): boolean {
  return (
    Math.min(a.right, b.right) - Math.max(a.left, b.left) > EPS &&
    Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > EPS
  );
}

describe("geometry helpers", () => {
  it("computes real stroke lengths for reveal animations", () => {
    expect(roundedRectPerimeter(100, 50, 0)).toBeCloseTo(300);
    expect(roundedRectPerimeter(100, 50, 10)).toBeCloseTo(
      2 * (100 - 20) + 2 * (50 - 20) + 2 * Math.PI * 10
    );
    expect(circleCircumference(10)).toBeCloseTo(20 * Math.PI);
    expect(lineLength(0, 0, 3, 4)).toBeCloseTo(5);
    expect(
      cubicBezierLength([0, 0], [0, 0], [0, 0], [30, 0])
    ).toBeCloseTo(30);
    expect(dashArray(123.456)).toBe("123.46 123.46");
  });
});

describe("visual layout data", () => {
  it("defines a layout entry for every shared visual and no extras", () => {
    expect(Object.keys(VISUAL_LAYOUTS).sort()).toEqual(
      [...LESSON_CARD_VISUALS].sort()
    );
  });

  it("keeps every box and text inside the canvas and every text inside its own box", () => {
    for (const visual of LESSON_CARD_VISUALS) {
      const layout = VISUAL_LAYOUTS[visual];
      const boxes = new Map(layout.boxes.map((box) => [box.id, box]));
      for (const box of layout.boxes) {
        expect(box.x, `${visual}: box ${box.id} left`).toBeGreaterThanOrEqual(-EPS);
        expect(box.y, `${visual}: box ${box.id} top`).toBeGreaterThanOrEqual(-EPS);
        expect(box.x + box.w, `${visual}: box ${box.id} right`).toBeLessThanOrEqual(
          CANVAS.width + EPS
        );
        expect(box.y + box.h, `${visual}: box ${box.id} bottom`).toBeLessThanOrEqual(
          CANVAS.height + EPS
        );
      }

      for (const text of layout.texts) {
        const bounds = estimateTextBounds(text);
        const label = `${visual}: "${text.text}"`;
        expect(bounds.left, `${label} left`).toBeGreaterThanOrEqual(-EPS);
        expect(bounds.top, `${label} top`).toBeGreaterThanOrEqual(-EPS);
        expect(bounds.right, `${label} right`).toBeLessThanOrEqual(CANVAS.width + EPS);
        expect(bounds.bottom, `${label} bottom`).toBeLessThanOrEqual(CANVAS.height + EPS);

        if (text.box) {
          const box = boxes.get(text.box);
          expect(box, `${visual}: text "${text.text}" references box ${text.box}`).toBeDefined();
          if (!box) continue;
          expect(bounds.left, `${label} fits box ${box.id} left`).toBeGreaterThanOrEqual(
            box.x - EPS
          );
          expect(bounds.top, `${label} fits box ${box.id} top`).toBeGreaterThanOrEqual(
            box.y - EPS
          );
          expect(bounds.right, `${label} fits box ${box.id} right`).toBeLessThanOrEqual(
            box.x + box.w + EPS
          );
          expect(bounds.bottom, `${label} fits box ${box.id} bottom`).toBeLessThanOrEqual(
            box.y + box.h + EPS
          );
        }
      }
    }
  });

  it("gives every new visual identified texts and a clean final frame", () => {
    for (const visual of NEW_VISUALS) {
      const layout = VISUAL_LAYOUTS[visual];
      expect(layout.texts.length, `${visual}: final frame texts`).toBeGreaterThanOrEqual(2);
      for (const text of layout.texts) {
        expect(text.id, `${visual}: "${text.text}" has an id`).toBeTruthy();
        if (text.box) continue;
        const bounds = estimateTextBounds(text);
        for (const box of layout.boxes) {
          expect(
            boundsOverlap(bounds, boxBounds(box)),
            `${visual}: "${text.text}" crosses box ${box.id}`
          ).toBe(false);
        }
      }
    }
  });

  it("centers a sole middle-anchored text inside its box", () => {
    for (const visual of LESSON_CARD_VISUALS) {
      const layout = VISUAL_LAYOUTS[visual];
      const boxes = new Map(layout.boxes.map((box) => [box.id, box]));
      for (const text of layout.texts) {
        if (text.anchor !== "middle" || !text.box) continue;
        const rowTexts = layout.texts.filter(
          (other) =>
            other.box === text.box && Math.abs(other.y - text.y) <= 2
        );
        if (rowTexts.length !== 1) continue;
        const box = boxes.get(text.box);
        if (!box) continue;
        const boxCenter = box.x + box.w / 2;
        expect(
          Math.abs(text.x - boxCenter),
          `${visual}: "${text.text}" centered in box ${box.id}`
        ).toBeLessThanOrEqual(2);
      }
    }
  });

  it("never overlaps two texts in the same visual", () => {
    for (const visual of LESSON_CARD_VISUALS) {
      const texts: VisualText[] = VISUAL_LAYOUTS[visual].texts;
      for (let i = 0; i < texts.length; i += 1) {
        for (let j = i + 1; j < texts.length; j += 1) {
          const a = texts[i];
          const b = texts[j];
          if (!a || !b) continue;
          const boundsA = estimateTextBounds(a);
          const boundsB = estimateTextBounds(b);
          expect(
            intersects(boundsA, boundsB),
            `${visual}: "${a.text}" overlaps "${b.text}"`
          ).toBe(false);
        }
      }
    }
  });
});
