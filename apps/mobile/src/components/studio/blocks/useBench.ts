import { useReducer, useRef, useState } from "react";
import { chosenBlock, follow, startBench, type Bench } from "../../../studio/bench";
import type { Blocks } from "@learn/shared";

/** What is open over the blocks. */
export type OpenSheet =
  | { kind: "add"; place: Blocks.Place; title: string }
  | { kind: "value"; path: string; slot: string }
  | { kind: "script"; path: string };

/** A program seen as blocks: the same text that the editor has, and the way back of its changes. */
export function useBench(code: string, isSeen: boolean, onChange: (code: string) => void) {
  const bench = useRef<Bench | null>(null);
  bench.current ??= startBench(code);
  // What was written as text is one step to undo, when the blocks are seen again.
  if (isSeen) bench.current = follow(bench.current, code);
  const [, draw] = useReducer((count: number) => count + 1, 0);
  const [sheet, setSheet] = useState<OpenSheet | null>(null);
  /** The block to bring into sight, each time with another number. */
  const [goal, setGoal] = useState<{ path: string; isFocus: boolean; turn: number } | null>(null);

  const set = (next: Bench) => {
    const before = bench.current!.history.now.text;
    bench.current = next;
    const { text } = next.history.now;
    if (text !== before) onChange(text);
    draw();
  };
  return {
    bench: bench.current,
    /** Also between two renders. */
    latest: () => bench.current!,
    set,
    /** Something was done: what it left chosen is shown, and takes the focus if what was pressed is gone. */
    done: (next: Bench, isFocus = false) => {
      set(next);
      const path = chosenBlock(next)?.path;
      if (path !== undefined) setGoal((old) => ({ path, isFocus, turn: (old?.turn ?? 0) + 1 }));
    },
    sheet,
    setSheet,
    goal
  };
}

export type BenchView = ReturnType<typeof useBench>;
