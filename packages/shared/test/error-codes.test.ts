import { describe, expect, it } from "vitest";
import { ERROR_CODES, tracePseudocode, type ErrorCode } from "../src/index.js";
import { failureOf, MISTAKES } from "./mistakes.js";

describe("codes of the errors", () => {
  it("has a program for each one", () => {
    expect(Object.keys(MISTAKES).sort()).toEqual([...ERROR_CODES].sort());
    for (const code of ERROR_CODES) expect(code).toMatch(/^[a-z]+(-[a-z]+)*$/);
  });

  it.each(Object.entries(MISTAKES).flatMap(([code, programs]) => programs.map(([program, message], i) => ({ code, i, program, message }))))(
    "$code ($i)",
    ({ code, program, message }) => {
      expect(failureOf(code as ErrorCode, program)).toMatchObject({ code, ...(message && { message }) });
    }
  );

  it("does not change what the runs of a program answer", () => {
    expect(tracePseudocode(["INICIO", "ESCRIBIR 1 / 0", "FIN"])).toMatchObject({
      code: "divide-by-zero",
      error: { line: 2, message: "No se puede dividir por cero." }
    });
    expect(tracePseudocode(["INICIO", "FIN"]).code).toBeUndefined();
  });
});
