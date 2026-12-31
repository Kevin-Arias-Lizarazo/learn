import { describe, expect, it } from "vitest";
import { ERROR_CODES, hasWindow, helpFor, openProgram, tracePseudocode } from "../src/index.js";
import { failureOf, MISTAKES } from "./mistakes.js";

const words = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
/** What an example of one or two lines cannot have: the rest of its program. */
const UNFINISHED: unknown[] = [undefined, "name-unknown", "function-unknown", "class-unknown", "table-unknown", "read-no-data", "event-without-reaction"];

describe("help of the errors", () => {
  it.each([...ERROR_CODES])("%s", (code) => {
    const { why, how } = helpFor(code);
    expect(why).toMatch(/^[¿A-ZÁÉÍÓÚ].*\.$/);
    expect(how).toMatch(/^[¿A-ZÁÉÍÓÚ].*[.:](\n|$)/);
    expect(`${why} ${how}`.length).toBeLessThanOrEqual(320);
    for (const [program] of MISTAKES[code]) {
      const message = words(failureOf(code, program)!.message);
      expect(words(why)).not.toContain(message);
      expect(words(how)).not.toContain(message);
    }
  });

  it("has examples that are well written", () => {
    let examples = 0;
    for (const code of ERROR_CODES) {
      const [, ...example] = helpFor(code).how.split("\n");
      if (example.length === 0) continue;
      examples += 1;
      const device = { now: () => new Date(0), random: () => 0, size: () => undefined, position: () => undefined };
      const found = hasWindow(example) ? openProgram(example, device).error?.code : tracePseudocode(example, [], { fragment: true }).code;
      expect(UNFINISHED, `${code}: ${found}`).toContain(found);
    }
    expect(examples).toBeGreaterThan(40);
  });
});
