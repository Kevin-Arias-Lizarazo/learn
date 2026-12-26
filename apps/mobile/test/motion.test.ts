import { describe, expect, it } from "vitest";
import { easeInOut, tokenAt } from "../src/components/visuals/motion";

describe("diagram motion", () => {
  it("starts and stops slowly and never leaves 0..1", () => {
    expect(easeInOut(-1)).toBe(0);
    expect(easeInOut(2)).toBe(1);
    expect(easeInOut(0.5)).toBe(0.5);
    expect(easeInOut(0.1)).toBeLessThan(0.1);
    expect(easeInOut(0.9)).toBeGreaterThan(0.9);
  });

  it("rests on each stop and passes through every one", () => {
    const stops = [
      { at: 1000, x: 10, y: 50 },
      { at: 2000, x: 110, y: 50 },
      { at: 3000, x: 110, y: 50 },
      { at: 4000, x: 110, y: 90 }
    ];
    expect(tokenAt(0, stops)).toEqual({ x: 10, y: 50 });
    expect(tokenAt(1500, stops)).toEqual({ x: 60, y: 50 });
    expect(tokenAt(2500, stops)).toEqual({ x: 110, y: 50 });
    expect(tokenAt(9000, stops)).toEqual({ x: 110, y: 90 });
  });
});
