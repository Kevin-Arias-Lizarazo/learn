import { describe, it, expect } from "vitest";
import {
  applyReview,
  isDue,
  sortDue,
  SRS_INTERVALS_DAYS,
  MAX_SRS_LEVEL
} from "../src/index.js";

const NOW = new Date("2026-01-05T12:00:00.000Z");

describe("applyReview", () => {
  it("a failed concept resets to level 0 due in 1 day", () => {
    const next = applyReview({ concept: "big-o", level: 3 }, false, NOW);
    expect(next).toEqual({
      concept: "big-o",
      level: 0,
      dueAt: "2026-01-06T12:00:00.000Z"
    });
  });

  it("a correct review advances one ease level", () => {
    const next = applyReview({ concept: "big-o", level: 1 }, true, NOW);
    expect(next!.level).toBe(2);
    expect(next!.dueAt).toBe("2026-01-12T12:00:00.000Z"); // +7 days
  });

  it("follows the interval ladder 3, 7, 14, 30 days from level 0, then mastery", () => {
    let state = { concept: "c", level: 0 };
    const expectedDays = [3, 7, 14, 30];
    for (let i = 0; i < expectedDays.length; i++) {
      const next = applyReview(state, true, NOW);
      const days = (new Date(next!.dueAt).getTime() - NOW.getTime()) / (24 * 60 * 60 * 1000);
      expect(days).toBe(expectedDays[i]);
      state = { concept: "c", level: next!.level };
    }
    // One more correct review past the last level: mastered.
    expect(applyReview(state, true, NOW)).toBeNull();
  });

  it("a correct review past the last level returns null (mastered, leaves queue)", () => {
    const next = applyReview({ concept: "big-o", level: MAX_SRS_LEVEL }, true, NOW);
    expect(next).toBeNull();
  });
});

describe("isDue", () => {
  it("is due when dueAt is in the past", () => {
    expect(isDue({ dueAt: "2026-01-05T00:00:00.000Z" }, NOW)).toBe(true);
  });

  it("is not due when dueAt is in the future", () => {
    expect(isDue({ dueAt: "2026-01-06T00:00:00.000Z" }, NOW)).toBe(false);
  });

  it("is due exactly at dueAt", () => {
    expect(isDue({ dueAt: "2026-01-05T12:00:00.000Z" }, NOW)).toBe(true);
  });
});

describe("sortDue", () => {
  it("sorts earliest due first without mutating the input", () => {
    const states = [
      { concept: "b", level: 1, dueAt: "2026-01-10T00:00:00.000Z" },
      { concept: "a", level: 0, dueAt: "2026-01-06T00:00:00.000Z" },
      { concept: "c", level: 2, dueAt: "2026-01-08T00:00:00.000Z" }
    ];
    const sorted = sortDue(states);
    expect(sorted.map((s) => s.concept)).toEqual(["a", "c", "b"]);
    expect(states.map((s) => s.concept)).toEqual(["b", "a", "c"]);
  });
});
