import { z } from "zod";
import { fold, MAX_CHARS, MAX_LINES, Problem, readRows } from "./lexer.js";
import { isLogic, parseLogic, runLogic } from "./logic.js";
import { DEEP, Machine, MAX_MS, type Limit } from "./machine.js";
import { parse, type Program } from "./parser.js";

/**
 * The language that the course teaches. It runs what anybody writes: it never
 * throws, it always ends and it never reaches anything outside the program.
 */

export const PROGRAM_MAX_LINES = MAX_LINES;
export const PROGRAM_MAX_CHARS = MAX_CHARS;

/** The text of a program that can be run. */
export const ProgramCode = z
  .string()
  .max(PROGRAM_MAX_CHARS)
  .refine((code) => programLines(code).length <= PROGRAM_MAX_LINES, { message: "Too many lines" });

export const ProgramError = z.object({
  /** Counted from 1. */
  line: z.number().int().positive(),
  message: z.string()
});
export type ProgramError = z.infer<typeof ProgramError>;

/** What a program showed and, if it could not finish, why. */
export const ProgramRun = z.object({ output: z.array(z.string()), error: ProgramError.optional() });
export type ProgramRun = z.infer<typeof ProgramRun>;

export interface ProgramTrace extends ProgramRun {
  comparisons: number;
  /** Words of the language that the program uses as such, in capitals and without accents. */
  used: Set<string>;
}

export interface TraceOptions extends Partial<Limit> {
  /** What happens, in order, for the CUANDO of the program. */
  events?: readonly string[];
  /** Accepts lines without INICIO and FIN, as the ones on some cards. */
  fragment?: boolean;
}

/** The lines of a text, whatever they end with. */
export const programLines = (code: string): string[] => code.split(/\r\n|\r|\n/);

export function runPseudocode(lines: readonly string[], inputs: readonly string[] = []): ProgramRun {
  const { output, error } = tracePseudocode(lines, inputs);
  return error ? { output, error } : { output };
}

/** Runs a program and tells more about it than what it shows. */
export function tracePseudocode(
  lines: readonly string[],
  inputs: readonly string[] = [],
  { events = [], fragment = false, now = Date.now, deadline = now() + MAX_MS }: TraceOptions = {}
): ProgramTrace {
  let used = new Set<string>();
  let machine: Machine | undefined;
  let error: ProgramError | undefined;
  try {
    const rows = readRows(lines);
    if (isLogic(rows)) {
      const logic = parseLogic(rows);
      used = logic.used;
      machine = new Machine(EMPTY, inputs, { deadline, now });
      runLogic(logic.clauses, machine);
    } else {
      const program = parse(rows, fragment);
      used = program.used;
      machine = new Machine(program, inputs, { deadline, now });
      machine.run(events);
    }
  } catch (cause) {
    // A RangeError is the stack of this computer, smaller than usual. Anything else would be
    // a mistake of the engine; the learner still gets an answer.
    error =
      cause instanceof Problem
        ? { line: cause.line, message: cause.message }
        : { line: machine?.line ?? 1, message: cause instanceof RangeError ? DEEP : "No se pudo seguir con esta línea." };
  }
  return { output: machine?.output ?? [], ...(error ? { error } : {}), comparisons: machine?.comparisons ?? 0, used };
}

const EMPTY: Program = {
  functions: new Map(),
  classes: new Map(),
  objects: [],
  handlers: [],
  main: [],
  used: new Set()
};

/** What a program has to show when it reads some data. */
export const ProgramTest = z.object({ inputs: z.array(z.string()), output: z.array(z.string()) });
export type ProgramTest = z.infer<typeof ProgramTest>;

/**
 * Why a program is not right: its error, the first data it fails with, a word it
 * does not use or one it uses and should not.
 */
export const ProgramFailure = z.union([
  ProgramError,
  z.object({ inputs: z.array(z.string()), expected: z.array(z.string()), got: z.array(z.string()) }),
  z.object({ missing: z.string() }),
  z.object({ forbidden: z.string() })
]);
export type ProgramFailure = z.infer<typeof ProgramFailure>;

/** What a program has to do and the words it has to use or avoid. */
export interface ProgramRules {
  tests: readonly ProgramTest[];
  mustUse?: readonly string[];
  avoid?: readonly string[];
}

/** Checks a program by what it does; undefined when it is right. All the tests share the time of one run. */
export function checkProgram(
  lines: readonly string[],
  rules: ProgramRules,
  now: () => number = Date.now
): ProgramFailure | undefined {
  const deadline = now() + MAX_MS;
  let used = new Set<string>();
  for (const test of rules.tests) {
    const run = tracePseudocode(lines, test.inputs, { deadline, now });
    const failure = testFailure(test, run);
    if (failure) return failure;
    used = run.used;
  }
  return wordFailure(used, rules);
}

/** Same as `checkProgram`, but it goes on after a failure to count every test that passes. */
export function checkAllTests(
  lines: readonly string[],
  rules: ProgramRules
): { correct: boolean; passed: number; total: number; failure?: ProgramFailure } {
  const deadline = Date.now() + MAX_MS;
  const runs = rules.tests.map((test) => tracePseudocode(lines, test.inputs, { deadline }));
  const failures = rules.tests.flatMap((test, at) => testFailure(test, runs[at]!) ?? []);
  const failure = failures[0] ?? wordFailure(runs[0]!.used, rules);
  const total = rules.tests.length;
  return { correct: !failure, passed: total - failures.length, total, ...(failure && { failure }) };
}

function testFailure({ inputs, output }: ProgramTest, run: ProgramRun): ProgramFailure | undefined {
  if (run.error) return run.error;
  const same = run.output.length === output.length && output.every((line, at) => line.trimEnd() === run.output[at]!.trimEnd());
  return same ? undefined : { inputs, expected: output, got: run.output };
}

function wordFailure(used: Set<string>, { mustUse = [], avoid = [] }: ProgramRules): ProgramFailure | undefined {
  const missing = mustUse.find((word) => !used.has(fold(word)));
  if (missing !== undefined) return { missing };
  const forbidden = avoid.find((word) => used.has(fold(word)));
  return forbidden === undefined ? undefined : { forbidden };
}
