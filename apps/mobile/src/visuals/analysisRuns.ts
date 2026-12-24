/** Pure data for growth, step counting, test cases and algorithm checks. */

export interface GrowthPoint {
  n: number;
  constante: number;
  logaritmico: number;
  lineal: number;
  cuadratico: number;
}

export const GROWTH_LABELS = {
  constante: "constante",
  logaritmico: "logarítmico",
  lineal: "lineal",
  cuadratico: "cuadrático"
} as const;

export type GrowthKey = keyof typeof GROWTH_LABELS;

/** Relative work for n = 1..maxN: constant, logarithmic, linear and quadratic. */
export function growthCurves(maxN = 8): GrowthPoint[] {
  const points: GrowthPoint[] = [];
  for (let n = 1; n <= maxN; n += 1) {
    points.push({
      n,
      constante: 1,
      logaritmico: Math.log2(n) + 1,
      lineal: n,
      cuadratico: n * n
    });
  }
  return points;
}

/** Normalize a series to 0..1 so each panel shows its own relative shape. */
export function normalizeCurve(values: readonly number[]): number[] {
  const max = Math.max(...values);
  if (!Number.isFinite(max) || max <= 0) return values.map(() => 0);
  return values.map((value) => value / max);
}

export const STEP_COUNTER_PROGRAM = [
  "x <- 1",
  "x <- x + 1",
  "x <- x + 1",
  "ESCRIBIR x"
] as const;

export interface StepCounterEvent {
  step: number;
  line: number;
  code: string;
}

export interface StepCounterRun {
  program: readonly string[];
  events: readonly StepCounterEvent[];
  finalCount: number;
  finalX: number;
}

/** Each executed line of the small program adds one to the counter. */
export function stepCounterRun(): StepCounterRun {
  const events = STEP_COUNTER_PROGRAM.map((code, index) => ({
    step: index + 1,
    line: index + 1,
    code
  }));
  let x = 0;
  for (const event of events) {
    if (event.code.startsWith("x <- 1")) x = 1;
    else if (event.code.includes("x + 1")) x += 1;
  }
  return {
    program: STEP_COUNTER_PROGRAM,
    events,
    finalCount: events.length,
    finalX: x
  };
}

export type TestCaseKind = "normal" | "borde" | "invalido";

export interface TestCaseResult {
  kind: TestCaseKind;
  label: string;
  program: string;
  input: string;
  expected: string;
  result: string;
  matches: boolean;
}

/** The small program under test doubles a number and rejects other values. */
export function runDoble(input: number | string): string {
  return typeof input === "number" && Number.isFinite(input)
    ? String(input * 2)
    : "error";
}

export function testCaseResults(): TestCaseResult[] {
  const cases: ReadonlyArray<{
    kind: TestCaseKind;
    label: string;
    input: string;
    expected: string;
    value: number | string;
  }> = [
    { kind: "normal", label: "normal", input: "5", expected: "10", value: 5 },
    { kind: "borde", label: "borde", input: "0", expected: "0", value: 0 },
    {
      kind: "invalido",
      label: "inválido",
      input: '"hola"',
      expected: "error",
      value: "hola"
    }
  ];
  return cases.map((item) => {
    const result = runDoble(item.value);
    return {
      kind: item.kind,
      label: item.label,
      program: "doble(n)",
      input: item.input,
      expected: item.expected,
      result,
      matches: result === item.expected
    };
  });
}

export interface AlgorithmCheck {
  id: "preciso" | "termina" | "correcto";
  title: string;
  question: string;
  lines: readonly string[];
}

export function algorithmChecks(): AlgorithmCheck[] {
  return [
    {
      id: "preciso",
      title: "preciso",
      question: "¿es preciso?",
      lines: ["cada paso", "no deja dudas"]
    },
    {
      id: "termina",
      title: "termina",
      question: "¿termina?",
      lines: ["siempre llega", "al final"]
    },
    {
      id: "correcto",
      title: "correcto",
      question: "¿da la respuesta?",
      lines: ["da la", "respuesta", "esperada"]
    }
  ];
}
