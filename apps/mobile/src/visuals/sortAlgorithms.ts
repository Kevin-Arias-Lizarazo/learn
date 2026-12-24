/** Step-by-step runs for the sorting diagrams over one small list. */

export const SORT_VALUES = [5, 2, 4, 1] as const;

export interface SelectionPass {
  pass: number;
  /** 1-based start of the unsorted part. */
  start: number;
  minimumPosition: number;
  minimumValue: number;
  swapped: boolean;
  swap: { from: number; to: number } | null;
  array: number[];
  sortedCount: number;
}

export interface SelectionSortRun {
  passes: SelectionPass[];
  final: number[];
  swapCount: number;
}

export function selectionSortSteps(values: readonly number[]): SelectionSortRun {
  const array = [...values];
  const passes: SelectionPass[] = [];
  let swapCount = 0;
  for (let start = 0; start < array.length - 1; start += 1) {
    let minimumIndex = start;
    for (let index = start + 1; index < array.length; index += 1) {
      if (array[index]! < array[minimumIndex]!) minimumIndex = index;
    }
    const minimumValue = array[minimumIndex]!;
    const swapped = minimumIndex !== start;
    let swap: SelectionPass["swap"] = null;
    if (swapped) {
      swap = { from: minimumIndex + 1, to: start + 1 };
      const temporary = array[start]!;
      array[start] = array[minimumIndex]!;
      array[minimumIndex] = temporary;
      swapCount += 1;
    }
    passes.push({
      pass: start + 1,
      start: start + 1,
      minimumPosition: minimumIndex + 1,
      minimumValue,
      swapped,
      swap,
      array: [...array],
      sortedCount: start + 1
    });
  }
  return { passes, final: [...array], swapCount };
}

export interface BubbleSwap {
  left: number;
  right: number;
}

export interface BubbleSwapEvent extends BubbleSwap {
  pass: number;
  array: number[];
}

export interface BubblePass {
  pass: number;
  swaps: BubbleSwap[];
  array: number[];
  largestAtEnd: number;
}

export interface BubbleSortRun {
  passes: BubblePass[];
  events: BubbleSwapEvent[];
  final: number[];
  swapCount: number;
}

export function bubbleSortSteps(values: readonly number[]): BubbleSortRun {
  const array = [...values];
  const passes: BubblePass[] = [];
  const events: BubbleSwapEvent[] = [];
  let swapCount = 0;
  for (let pass = 1; pass <= array.length - 1; pass += 1) {
    const swaps: BubbleSwap[] = [];
    for (let index = 0; index < array.length - pass; index += 1) {
      if (array[index]! > array[index + 1]!) {
        const temporary = array[index]!;
        array[index] = array[index + 1]!;
        array[index + 1] = temporary;
        const swap = { left: index + 1, right: index + 2 };
        swaps.push(swap);
        events.push({ ...swap, pass, array: [...array] });
        swapCount += 1;
      }
    }
    passes.push({
      pass,
      swaps,
      array: [...array],
      largestAtEnd: array[array.length - pass]!
    });
  }
  return { passes, events, final: [...array], swapCount };
}

export interface InsertionStep {
  step: number;
  value: number;
  /** 1-based position where the value was inserted. */
  position: number;
  sortedBefore: number[];
  array: number[];
}

export interface InsertionSortRun {
  steps: InsertionStep[];
  final: number[];
}

export function insertionSortSteps(values: readonly number[]): InsertionSortRun {
  const array = [...values];
  const steps: InsertionStep[] = [];
  for (let index = 1; index < array.length; index += 1) {
    const value = array[index]!;
    const sortedBefore = array.slice(0, index);
    let cursor = index - 1;
    while (cursor >= 0 && array[cursor]! > value) {
      array[cursor + 1] = array[cursor]!;
      cursor -= 1;
    }
    array[cursor + 1] = value;
    steps.push({
      step: index,
      value,
      position: cursor + 2,
      sortedBefore,
      array: [...array]
    });
  }
  return { steps, final: [...array] };
}
