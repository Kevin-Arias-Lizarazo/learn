import { describe, expect, it } from "vitest";
import { COMBO_THRESHOLD, comboLabel, nextCombo, showComboBadge } from "../src/logic/combo";

describe("combo streak", () => {
  it("starts a streak on a correct answer and resets on a wrong one", () => {
    expect(nextCombo(0, true)).toBe(1);
    expect(nextCombo(1, true)).toBe(2);
    expect(nextCombo(2, false)).toBe(0);
    expect(nextCombo(0, false)).toBe(0);
  });

  it("shows the badge from two consecutive correct answers", () => {
    expect(COMBO_THRESHOLD).toBe(2);
    expect(showComboBadge(1)).toBe(false);
    expect(showComboBadge(2)).toBe(true);
    expect(showComboBadge(5)).toBe(true);
    expect(comboLabel(1)).toBeNull();
    expect(comboLabel(2)).toBe("Combo x2");
    expect(comboLabel(4)).toBe("Combo x4");
  });

  it("never goes negative", () => {
    expect(nextCombo(-3, true)).toBe(1);
    expect(nextCombo(-3, false)).toBe(0);
  });
});
