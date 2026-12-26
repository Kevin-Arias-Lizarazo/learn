/** Pure traces for the recursion and divide-and-conquer diagrams. */

export interface RecursionCall {
  depth: number;
  arg: number;
  label: string;
  base: boolean;
}

export interface RecursionReturn {
  depth: number;
  arg: number;
  value: number;
  label: string;
}

export interface RecursionTrace {
  calls: RecursionCall[];
  base: RecursionCall;
  returns: RecursionReturn[];
  result: number;
}

/** Calls pile up until n = 0 and then return in reverse order. */
export function factorialTrace(n: number): RecursionTrace {
  if (!Number.isInteger(n) || n < 1) {
    throw new RangeError(`Se esperaba un entero positivo: ${n}`);
  }
  const calls: RecursionCall[] = [];
  for (let arg = n; arg >= 0; arg -= 1) {
    calls.push({
      depth: n - arg + 1,
      arg,
      label: `factorial(${arg})`,
      base: arg === 0
    });
  }
  const base = calls[calls.length - 1]!;
  const returns: RecursionReturn[] = [
    { depth: base.depth, arg: 0, value: 1, label: "factorial(0) = 1" }
  ];
  let value = 1;
  for (let arg = 1; arg <= n; arg += 1) {
    value *= arg;
    returns.push({
      depth: n - arg + 1,
      arg,
      value,
      label: `factorial(${arg}) = ${value}`
    });
  }
  return { calls, base, returns, result: value };
}

export const DIVIDE_VALUES = [4, 9, 2, 7] as const;

export interface DivideHalfResult {
  values: number[];
  result: number;
}

export interface DivideConquerMaxRun {
  values: number[];
  split: { left: number[]; right: number[] };
  leaves: number[][];
  halves: DivideHalfResult[];
  results: [number, number];
  final: number;
}

/**
 * Concrete divide and conquer for the largest value: split the list in halves,
 * solve each half, and join the two half answers into the final maximum.
 */
export function divideConquerMaximum(
  values: readonly number[]
): DivideConquerMaxRun {
  if (values.length < 2) {
    throw new RangeError(`Se esperaban al menos dos valores: ${values.length}`);
  }
  const middle = Math.floor(values.length / 2);
  const left = values.slice(0, middle);
  const right = values.slice(middle);
  const leftResult = Math.max(...left);
  const rightResult = Math.max(...right);
  return {
    values: [...values],
    split: { left: [...left], right: [...right] },
    leaves: values.map((value) => [value]),
    halves: [
      { values: [...left], result: leftResult },
      { values: [...right], result: rightResult }
    ],
    results: [leftResult, rightResult],
    final: Math.max(leftResult, rightResult)
  };
}
