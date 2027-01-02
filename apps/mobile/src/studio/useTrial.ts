import { useState } from "react";
import { hasWindow, programLines, runPseudocode } from "@learn/shared";
import type { RunState } from "./drawing";
import { LiveProgram } from "./live";

/** A program that is being tried: its window or, when it does not open one, what it showed. */
export function useTrial() {
  const [live, setLive] = useState<LiveProgram | null>(null);
  const [run, setRun] = useState<(RunState & { code: string }) | null>(null);
  return {
    live,
    run,
    /** From the beginning; `inputs` are for a program without a window. */
    start: (code: string, inputs: readonly string[] = []) => {
      const lines = programLines(code);
      const isWindow = hasWindow(lines);
      setLive(isWindow ? new LiveProgram(code) : null);
      setRun(isWindow ? null : { title: "", code, ...runPseudocode(lines, inputs) });
    },
    /** Goes on with one that is already open, or that opens in another screen. */
    follow: (next: LiveProgram) => {
      setLive(next);
      if (next !== live) setRun(null);
    },
    stop: () => {
      setLive(null);
      setRun(null);
    },
    /** What the window of a program says. */
    listen: (from: LiveProgram) => (state: RunState) => setRun({ ...state, code: from.code })
  };
}
