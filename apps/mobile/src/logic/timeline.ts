/**
 * Small timeline model shared by diagram stories and screen transitions.
 * Pure math so the beat schedule is unit-testable and reusable in worklets.
 */

export type BeatEffect =
  | "travel"
  | "process"
  | "arrive"
  | "drop"
  | "branch"
  | "tick"
  | "unlock";

export const BEAT_EFFECTS: readonly BeatEffect[] = [
  "travel",
  "process",
  "arrive",
  "drop",
  "branch",
  "tick",
  "unlock"
];

export interface TimelineBeatInput {
  caption: string;
  duration: number;
  sfx?: BeatEffect;
}

export interface TimelineBeatRange {
  index: number;
  start: number;
  end: number;
  duration: number;
  caption: string;
  sfx?: BeatEffect;
}

export interface Timeline {
  beats: TimelineBeatRange[];
  total: number;
}

/** Convert sequential beat durations into absolute start/end ranges. */
export function buildTimeline(beats: readonly TimelineBeatInput[]): Timeline {
  let cursor = 0;
  const ranges: TimelineBeatRange[] = beats.map((beat, index) => {
    const duration = Math.max(1, beat.duration);
    const range: TimelineBeatRange = {
      index,
      start: cursor,
      end: cursor + duration,
      duration,
      caption: beat.caption,
      sfx: beat.sfx
    };
    cursor += duration;
    return range;
  });
  return { beats: ranges, total: cursor };
}

/** Active beat index for elapsed ms, clamped to the story's bounds. */
export function beatIndexAt(elapsed: number, timeline: Timeline): number {
  "worklet";
  const count = timeline.beats.length;
  if (count === 0) return 0;
  if (elapsed <= 0) return 0;
  for (let i = 0; i < count; i += 1) {
    const beat = timeline.beats[i];
    if (beat && elapsed < beat.end) return i;
  }
  return count - 1;
}

/** 0..1 progress inside one beat. */
export function beatProgressAt(
  elapsed: number,
  timeline: Timeline,
  index: number
): number {
  "worklet";
  const beat = timeline.beats[index];
  if (!beat) return 1;
  const span = beat.end - beat.start;
  if (span <= 0) return elapsed >= beat.end ? 1 : 0;
  const value = (elapsed - beat.start) / span;
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

/** Clamped 0..1 progress for an arbitrary [start, end] window. */
export function segment(elapsed: number, start: number, end: number): number {
  "worklet";
  if (end <= start) return elapsed >= end ? 1 : 0;
  const value = (elapsed - start) / (end - start);
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

/** JS-side helper for captions and accessibility text. */
export function activeBeat(elapsed: number, timeline: Timeline): TimelineBeatRange {
  const index = beatIndexAt(elapsed, timeline);
  return (
    timeline.beats[index] ?? {
      index: 0,
      start: 0,
      end: 0,
      duration: 0,
      caption: ""
    }
  );
}

/**
 * Ambient in-diagram motion stays off until the story ends, then fades in over
 * `fade` ms so the diagram never freezes at its final frame.
 */
export function ambientStrength(
  elapsed: number,
  timeline: Timeline,
  fade = 500
): number {
  "worklet";
  const start = timeline.total - fade;
  return segment(elapsed, start, timeline.total);
}

/** Linear ease for story playback: beats must line up with wall-clock time. */
export function linearEase(value: number): number {
  "worklet";
  return value;
}
