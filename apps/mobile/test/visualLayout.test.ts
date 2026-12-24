import { describe, expect, it } from "vitest";
import { LESSON_CARD_VISUALS } from "@learn/shared";
import {
  CANVAS,
  VISUAL_LAYOUTS,
  estimateTextBounds,
  type VisualText
} from "../src/visuals/layout";

const EPS = 0.01;

function intersects(a: ReturnType<typeof estimateTextBounds>, b: ReturnType<typeof estimateTextBounds>): boolean {
  return (
    Math.min(a.right, b.right) - Math.max(a.left, b.left) > EPS &&
    Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > EPS
  );
}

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
