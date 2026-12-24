/**
 * Step-by-step runs for the list diagrams: one small list per diagram, with
 * positions starting at 1 so components and tests share the lesson wording.
 */

export const LIST_VALUES = [4, 8, 15] as const;
export const MAX_VALUES = [7, 3, 9, 4] as const;
export const SEARCH_VALUES = [4, 8, 15, 16, 23] as const;
export const BINARY_VALUES = [2, 5, 8, 12, 16, 23, 38] as const;

export interface ListBox {
  position: number;
  value: number;
}

export function listBoxes(values: readonly number[]): ListBox[] {
  return values.map((value, index) => ({ position: index + 1, value }));
}

export function listLength(values: readonly number[]): number {
  return values.length;
}

export function readListPosition(
  values: readonly number[],
  position: number
): number {
  if (!Number.isInteger(position) || position < 1 || position > values.length) {
    throw new RangeError(`Posición fuera de la lista: ${position}`);
  }
  return values[position - 1]!;
}

export interface TraverseStep {
  i: number;
  position: number;
  value: number;
}

/** Marker visit: i starts at 1 and goes up with the position. */
export function traverseSteps(values: readonly number[]): TraverseStep[] {
  return values.map((value, index) => ({
    i: index + 1,
    position: index + 1,
    value
  }));
}

export interface MaximumStep {
  position: number;
  value: number;
  best: number;
  bestPosition: number;
  replaced: boolean;
}

/** Best-so-far changes only when a bigger value appears. */
export function maximumSteps(values: readonly number[]): MaximumStep[] {
  if (values.length === 0) return [];
  let best = values[0]!;
  let bestPosition = 1;
  const steps: MaximumStep[] = [];
  for (let index = 1; index < values.length; index += 1) {
    const value = values[index]!;
    const position = index + 1;
    const replaced = value > best;
    if (replaced) {
      best = value;
      bestPosition = position;
    }
    steps.push({ position, value, best, bestPosition, replaced });
  }
  return steps;
}

export interface LinearSearchStep {
  position: number;
  value: number;
  found: boolean;
}

export interface LinearSearchRun {
  steps: LinearSearchStep[];
  found: boolean;
  position: number | null;
}

/** Check positions one by one, in order, until the value is found. */
export function linearSearchSteps(
  values: readonly number[],
  target: number
): LinearSearchRun {
  const steps: LinearSearchStep[] = [];
  for (let index = 0; index < values.length; index += 1) {
    const value = values[index]!;
    const position = index + 1;
    const found = value === target;
    steps.push({ position, value, found });
    if (found) return { steps, found: true, position };
  }
  return { steps, found: false, position: null };
}

export interface BinarySearchStep {
  start: number;
  end: number;
  middle: number;
  value: number;
  found: boolean;
  discarded: "left" | "right" | null;
  discardedRange: readonly [number, number] | null;
}

export interface BinarySearchRun {
  steps: BinarySearchStep[];
  found: boolean;
  position: number | null;
}

/** Ordered search: compute the middle with DIV and keep the side that can hold the target. */
export function binarySearchSteps(
  values: readonly number[],
  target: number
): BinarySearchRun {
  let start = 1;
  let end = values.length;
  const steps: BinarySearchStep[] = [];
  while (start <= end) {
    const middle = Math.floor((start + end) / 2);
    const value = values[middle - 1]!;
    if (value === target) {
      steps.push({
        start,
        end,
        middle,
        value,
        found: true,
        discarded: null,
        discardedRange: null
      });
      return { steps, found: true, position: middle };
    }
    if (value < target) {
      steps.push({
        start,
        end,
        middle,
        value,
        found: false,
        discarded: "left",
        discardedRange: [start, middle]
      });
      start = middle + 1;
    } else {
      steps.push({
        start,
        end,
        middle,
        value,
        found: false,
        discarded: "right",
        discardedRange: [middle, end]
      });
      end = middle - 1;
    }
  }
  return { steps, found: false, position: null };
}
