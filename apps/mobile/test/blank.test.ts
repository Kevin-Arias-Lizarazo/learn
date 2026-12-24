import { describe, expect, it } from "vitest";
import { splitBlankLine, splitBlankTemplate } from "../src/logic/blank";

describe("fill_blank splitting", () => {
  it("splits a line with no blanks into a single text token", () => {
    expect(splitBlankLine("INICIO", 0)).toEqual({
      tokens: [{ type: "text", text: "INICIO" }],
      blankCount: 0
    });
  });

  it("renders every blank on a line with several blanks", () => {
    const { tokens, blankCount } = splitBlankLine("___ → PROCESO → ___", 0);
    expect(blankCount).toBe(2);
    expect(tokens).toEqual([
      { type: "blank", blankIndex: 0 },
      { type: "text", text: " → PROCESO → " },
      { type: "blank", blankIndex: 1 }
    ]);
  });

  it("numbers blanks sequentially across lines, including leading/trailing", () => {
    const parsed = splitBlankTemplate(["___ y ___", "OTRA ___", "___"]);
    expect(parsed.blankCount).toBe(4);
    expect(parsed.lines[0]).toEqual([
      { type: "blank", blankIndex: 0 },
      { type: "text", text: " y " },
      { type: "blank", blankIndex: 1 }
    ]);
    expect(parsed.lines[1]).toEqual([
      { type: "text", text: "OTRA " },
      { type: "blank", blankIndex: 2 }
    ]);
    expect(parsed.lines[2]).toEqual([{ type: "blank", blankIndex: 3 }]);
  });

  it("handles many blanks on one line with no text between them", () => {
    const parsed = splitBlankTemplate(["______"]);
    expect(parsed.blankCount).toBe(2);
    expect(parsed.lines[0]).toEqual([
      { type: "blank", blankIndex: 0 },
      { type: "blank", blankIndex: 1 }
    ]);
  });
});
