import { runProgram } from "./interpreter.js";

export interface ParadigmRunOptions {
  inputs?: string[];
  events?: string[];
}

export function runParadigmProgram(lines: readonly string[], { inputs, events }: ParadigmRunOptions = {}): string[] {
  return runProgram(lines, inputs, { events });
}
