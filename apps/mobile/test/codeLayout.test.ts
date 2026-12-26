import { describe, expect, it } from "vitest";
import { codeFontSize, splitIndent } from "../src/logic/codeLayout";

describe("code layout on narrow screens", () => {
  const long = "  MIENTRAS inicio <= fin Y pos == 0 HACER";

  it("keeps the normal size when every line fits", () => {
    expect(codeFontSize(["INICIO", "  n <- 2", "FIN"], 290)).toBe(14);
    expect(codeFontSize([long], 0)).toBe(14);
  });

  it("shrinks so the longest line fits, but never below a readable size", () => {
    const size = codeFontSize(["INICIO", long, "FIN"], 300);
    expect(size).toBeLessThan(14);
    expect(size * 0.61 * long.length).toBeLessThanOrEqual(300);
    expect(codeFontSize([long + long], 200)).toBe(11.5);
  });

  it("separates the indentation from the instruction", () => {
    expect(splitIndent("    pos <- medio")).toEqual({ indent: 4, text: "pos <- medio" });
    expect(splitIndent("FIN")).toEqual({ indent: 0, text: "FIN" });
  });
});
