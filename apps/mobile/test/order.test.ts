import { describe, expect, it } from "vitest";
import { dropTargetIndex, moveStep, reorderSteps } from "../src/logic/order";

describe("order_steps pure logic", () => {
  it("reorders steps without mutating the input", () => {
    const steps = ["a", "b", "c", "d"];
    expect(reorderSteps(steps, 0, 2)).toEqual(["b", "c", "a", "d"]);
    expect(reorderSteps(steps, 3, 1)).toEqual(["a", "d", "b", "c"]);
    expect(steps).toEqual(["a", "b", "c", "d"]);
  });

  it("ignores invalid or no-op reorder indexes", () => {
    const steps = ["a", "b", "c"];
    expect(reorderSteps(steps, 1, 1)).toEqual(["a", "b", "c"]);
    expect(reorderSteps(steps, -1, 1)).toEqual(["a", "b", "c"]);
    expect(reorderSteps(steps, 0, 9)).toEqual(["a", "b", "c"]);
  });

  it("moves a step up or down for accessible controls", () => {
    const steps = ["a", "b", "c"];
    expect(moveStep(steps, 2, -1)).toEqual(["a", "c", "b"]);
    expect(moveStep(steps, 0, 1)).toEqual(["b", "a", "c"]);
    expect(moveStep(steps, 0, -1)).toEqual(["a", "b", "c"]);
    expect(moveStep(steps, 2, 1)).toEqual(["a", "b", "c"]);
  });

  it("computes the drop target from row heights and drag distance", () => {
    const heights = [50, 50, 50];
    expect(dropTargetIndex(heights, 0, 0)).toBe(0);
    expect(dropTargetIndex(heights, 0, 60)).toBe(1);
    expect(dropTargetIndex(heights, 0, 110)).toBe(2);
    expect(dropTargetIndex(heights, 2, -60)).toBe(1);
    expect(dropTargetIndex(heights, 2, -200)).toBe(0);
    expect(dropTargetIndex([], 0, 0)).toBe(0);
  });
});
