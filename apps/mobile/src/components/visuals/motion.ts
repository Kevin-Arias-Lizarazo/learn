/** Small worklet-friendly motion helpers shared by the algorithm diagrams. */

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
      const progress = (time - frame.start) / (frame.end - frame.start);
      return {
        x: frame.fromX + (frame.toX - frame.fromX) * progress,
        y: baseY + Math.sin(progress * Math.PI) * frame.arc
      };
    }
    break;
  }
  return { x, y: baseY };
}
