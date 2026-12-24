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
      label: `fact(${arg})`,
      base: arg === 0
    });
  }
  const base = calls[calls.length - 1]!;
  const returns: RecursionReturn[] = [
    { depth: base.depth, arg: 0, value: 1, label: "fact(0) = 1" }
  ];
  let value = 1;
  for (let arg = 1; arg <= n; arg += 1) {
    value *= arg;
    returns.push({
      depth: n - arg + 1,
      arg,
      value,
      label: `fact(${arg}) = ${value}`
    });
  }
  return { calls, base, returns, result: value };
}

export interface DivideConquerLevel {
  kind: "split" | "solve" | "join";
  sizes: readonly number[];
  from?: readonly number[];
}

export interface DivideConquerTrace {
  problem: number;
  base: number;
  levels: DivideConquerLevel[];
  final: number;
}

/** Split until pieces are small, solve the pieces, join them back in pairs. */
export function divideConquerTrace(size = 8, base = 2): DivideConquerTrace {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError(`Tamaño inválido: ${size}`);
  }
  const levels: DivideConquerLevel[] = [];
  let current: number[] = [size];
  while (current.some((part) => part > base)) {
    const next: number[] = [];
    for (const part of current) {
      if (part > base) {
        const left = Math.floor(part / 2);
        next.push(left, part - left);
      } else {
        next.push(part);
      }
    }
    levels.push({ kind: "split", sizes: next, from: [...current] });
    current = next;
  }
  levels.push({ kind: "solve", sizes: [...current] });
  while (current.length > 1) {
    const next: number[] = [];
    for (let index = 0; index < current.length; index += 2) {
      const left = current[index]!;
      const right = current[index + 1];
      next.push(right === undefined ? left : left + right);
    }
    levels.push({ kind: "join", sizes: next, from: [...current] });
    current = next;
  }
  return {
    problem: size,
    base,
    levels,
    final: current[0] ?? 0
  };
}
