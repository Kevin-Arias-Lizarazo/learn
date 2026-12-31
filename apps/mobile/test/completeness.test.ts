import { describe, expect, it } from "vitest";
import type { ClientExercise } from "@learn/shared";
import {
  initialAnswerFor,
  isAnswerComplete,
  prepareAttemptPayload
} from "../src/logic/completeness";

const mc = {
  kind: "mc",
  id: "mc1",
  prompt: "p",
  options: ["a", "b", "c"],
  explanation: "e",
  concept: "c"
} as unknown as ClientExercise;

const fillBlank = {
  kind: "fill_blank",
  id: "fb1",
  prompt: "p",
  codeTemplate: ["___ → ___"],
  blanks: [{ options: ["a", "b"] }, { options: ["c", "d"] }],
  explanation: "e",
  concept: "c"
} as unknown as ClientExercise;

const order = {
  kind: "order_steps",
  id: "os1",
  prompt: "p",
  steps: ["uno", "dos", "tres"],
  explanation: "e",
  concept: "c"
} as unknown as ClientExercise;

const predict = {
  kind: "predict_output",
  id: "po1",
  prompt: "p",
  code: ["x"],
  explanation: "e",
  concept: "c"
} as unknown as ClientExercise;

const write = {
  kind: "write_code",
  id: "wc1",
  prompt: "p",
  starter: ["INICIO", "FIN"],
  example: { inputs: [], output: ["1"] }
} as unknown as ClientExercise;

describe("a program to write", () => {
  it("starts with the lines of the exercise, or empty", () => {
    expect(initialAnswerFor(write)).toEqual({ kind: "write_code", code: "INICIO\nFIN" });
    expect(initialAnswerFor({ ...write, starter: undefined } as ClientExercise)).toEqual({ kind: "write_code", code: "" });
  });

  it("is complete when there is something written that fits", () => {
    const complete = (code: string) => isAnswerComplete(write, { kind: "write_code", code });
    expect(complete("INICIO")).toBe(true);
    expect(complete(" \n ")).toBe(false);
    expect(complete("a".repeat(8000))).toBe(true);
    expect(complete("a".repeat(8001))).toBe(false);
    expect(complete("x\n".repeat(199))).toBe(true);
    expect(complete("x\n".repeat(200))).toBe(false);
    expect(isAnswerComplete(write, { kind: "predict_output", output: "x" })).toBe(false);
  });

  it("is sent as it was written", () => {
    expect(prepareAttemptPayload(write, { kind: "write_code", code: "  a\n" })).toEqual({ kind: "write_code", code: "  a\n" });
    expect(prepareAttemptPayload(write, { kind: "write_code", code: "" })).toBeNull();
  });
});

describe("answer completeness", () => {
  it("requires a valid mc option", () => {
    expect(isAnswerComplete(mc, null)).toBe(false);
    expect(isAnswerComplete(mc, { kind: "mc", selectedIndex: -1 })).toBe(false);
    expect(isAnswerComplete(mc, { kind: "mc", selectedIndex: 3 })).toBe(false);
    expect(isAnswerComplete(mc, { kind: "mc", selectedIndex: 1 })).toBe(true);
  });

  it("requires every fill_blank blank to be chosen and valid", () => {
    expect(isAnswerComplete(fillBlank, null)).toBe(false);
    expect(
      isAnswerComplete(fillBlank, { kind: "fill_blank", selectedIndices: [-1, -1] })
    ).toBe(false);
    expect(
      isAnswerComplete(fillBlank, { kind: "fill_blank", selectedIndices: [0, -1] })
    ).toBe(false);
    expect(
      isAnswerComplete(fillBlank, { kind: "fill_blank", selectedIndices: [0] })
    ).toBe(false);
    expect(
      isAnswerComplete(fillBlank, { kind: "fill_blank", selectedIndices: [0, 9] })
    ).toBe(false);
    expect(
      isAnswerComplete(fillBlank, { kind: "fill_blank", selectedIndices: [0, 1] })
    ).toBe(true);
  });

  it("accepts order_steps only when the full current list is present", () => {
    expect(isAnswerComplete(order, null)).toBe(false);
    expect(
      isAnswerComplete(order, { kind: "order_steps", steps: ["uno", "dos"] })
    ).toBe(false);
    expect(
      isAnswerComplete(order, { kind: "order_steps", steps: ["uno", "uno", "dos"] })
    ).toBe(false);
    expect(
      isAnswerComplete(order, { kind: "order_steps", steps: ["dos", "uno", "tres"] })
    ).toBe(true);
  });

  it("requires non-empty predict_output text", () => {
    expect(isAnswerComplete(predict, null)).toBe(false);
    expect(
      isAnswerComplete(predict, { kind: "predict_output", output: "   " })
    ).toBe(false);
    expect(
      isAnswerComplete(predict, { kind: "predict_output", output: "4" })
    ).toBe(true);
  });
});

describe("initial answers and payloads", () => {
  it("initializes order_steps with the full list currently shown", () => {
    expect(initialAnswerFor(order)).toEqual({
      kind: "order_steps",
      steps: ["uno", "dos", "tres"]
    });
    expect(initialAnswerFor(mc)).toBeNull();
    expect(initialAnswerFor(fillBlank)).toBeNull();
    expect(initialAnswerFor(predict)).toBeNull();
  });

  it("never builds a payload for an incomplete answer", () => {
    expect(
      prepareAttemptPayload(fillBlank, {
        kind: "fill_blank",
        selectedIndices: [0, -1]
      })
    ).toBeNull();
    expect(prepareAttemptPayload(mc, { kind: "mc", selectedIndex: -1 })).toBeNull();
    expect(
      prepareAttemptPayload(predict, { kind: "predict_output", output: " " })
    ).toBeNull();
  });

  it("builds clean payloads with no -1 for complete answers", () => {
    expect(
      prepareAttemptPayload(fillBlank, {
        kind: "fill_blank",
        selectedIndices: [1, 0]
      })
    ).toEqual({ kind: "fill_blank", selectedIndices: [1, 0] });
    expect(prepareAttemptPayload(mc, { kind: "mc", selectedIndex: 2 })).toEqual({
      kind: "mc",
      selectedIndex: 2
    });
    expect(
      prepareAttemptPayload(order, {
        kind: "order_steps",
        steps: ["dos", "uno", "tres"]
      })
    ).toEqual({ kind: "order_steps", steps: ["dos", "uno", "tres"] });
    expect(
      prepareAttemptPayload(predict, { kind: "predict_output", output: "4" })
    ).toEqual({ kind: "predict_output", output: "4" });
  });
});
