/** Small worklet-friendly motion helpers shared by the algorithm diagrams. */

/** Slow start, slow stop: every object that travels uses this curve. */
export function easeInOut(progress: number): number {
  "worklet";
  const p = progress < 0 ? 0 : progress > 1 ? 1 : progress;
  return p * p * (3 - 2 * p);
}

export interface TokenStop {
  /** Moment, in ms, at which the token is exactly at (x, y). */
  at: number;
  x: number;
  y: number;
}

/** Position between stops; before the first and after the last it rests. */
export function tokenAt(time: number, stops: readonly TokenStop[]): { x: number; y: number } {
  "worklet";
  const first = stops[0];
  if (!first) return { x: 0, y: 0 };
  if (time <= first.at) return { x: first.x, y: first.y };
  for (let index = 1; index < stops.length; index += 1) {
    const from = stops[index - 1]!;
    const to = stops[index]!;
    if (time < to.at) {
      const p = easeInOut((time - from.at) / Math.max(1, to.at - from.at));
      return { x: from.x + (to.x - from.x) * p, y: from.y + (to.y - from.y) * p };
    }
  }
  const last = stops[stops.length - 1]!;
  return { x: last.x, y: last.y };
}

export interface MoveFrame {
  start: number;
  end: number;
  fromX: number;
  toX: number;
  arc: number;
}

/** Piecewise horizontal motion with a short arc while a token changes place. */
export function framePosition(
  time: number,
  frames: readonly MoveFrame[],
  initialX: number,
  baseY: number
): { x: number; y: number } {
  "worklet";
  let x = initialX;
  for (let index = 0; index < frames.length; index += 1) {
    const frame = frames[index];
    if (!frame) continue;
    if (time >= frame.end) {
      x = frame.toX;
      continue;
    }
    if (time > frame.start) {
      const progress = easeInOut((time - frame.start) / (frame.end - frame.start));
      return {
        x: frame.fromX + (frame.toX - frame.fromX) * progress,
        y: baseY + Math.sin(progress * Math.PI) * frame.arc
      };
    }
    break;
  }
  return { x, y: baseY };
}
