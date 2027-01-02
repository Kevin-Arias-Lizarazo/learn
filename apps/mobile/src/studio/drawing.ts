import type { CanvasMark, Colour, ErrorCode, PieceView, ProgramError } from "@learn/shared";

/** How a view is drawn, apart from the components that draw it. */

/** `fill` for surfaces and drawings, `on` for what is written over it and `ink` for texts over the window. */
export const PAINT: Record<Colour, { fill: string; on: string; ink: string }> = {
  rojo: { fill: "#d92d3a", on: "#ffffff", ink: "#b71c28" },
  naranja: { fill: "#f58220", on: "#1b1300", ink: "#a14a00" },
  amarillo: { fill: "#f7c600", on: "#1b1300", ink: "#7a5c00" },
  verde: { fill: "#1b8a3f", on: "#ffffff", ink: "#146c31" },
  celeste: { fill: "#4cc3f0", on: "#04222e", ink: "#0b6686" },
  azul: { fill: "#2456d6", on: "#ffffff", ink: "#2456d6" },
  violeta: { fill: "#7a3fd0", on: "#ffffff", ink: "#7a3fd0" },
  rosa: { fill: "#f58ab8", on: "#33071a", ink: "#a82763" },
  marrón: { fill: "#7a4a25", on: "#ffffff", ink: "#7a4a25" },
  gris: { fill: "#9aa3b5", on: "#0d1326", ink: "#5a6376" },
  negro: { fill: "#0d1326", on: "#ffffff", ink: "#0d1326" },
  blanco: { fill: "#ffffff", on: "#0d1326", ink: "#ffffff" }
};

const PLAIN = ["id", "type", "text", "value", "x", "y", "width", "height", "hidden", "colour"] as const;

/** Whether a piece looks the same: a view is new each time, but its marks are not. */
export function samePiece(a: PieceView, b: PieceView): boolean {
  return (
    PLAIN.every((name) => a[name] === b[name]) &&
    a.marks?.length === b.marks?.length &&
    a.marks?.at(-1) === b.marks?.at(-1)
  );
}

/** What a program says besides its pieces. */
export interface RunState {
  title: string;
  output: string[];
  /** With the kind of mistake, to find its help. */
  error?: ProgramError & { code?: ErrorCode };
}

export const sameRun = (a: RunState, b: RunState) =>
  a.title === b.title &&
  a.error === b.error &&
  a.output.length === b.output.length &&
  a.output.every((line, at) => line === b.output[at]);

/** Marks drawn together, so adding one does not draw all of them again. */
const TOGETHER = 200;

export interface StrokeView {
  /** The same one while it is the same stroke. */
  key: number;
  colour: Colour;
  path: string;
}

// A line without length is not drawn by every platform.
const lineOf = ({ x, y, x2, y2 }: CanvasMark) =>
  `M${x} ${y}L${x2 === undefined || (x2 === x && y2 === y) ? `${x + 0.01} ${y}` : `${x2} ${y2}`}`;

/**
 * The marks of a canvas as lines of one colour each. It remembers the ones of before: when
 * the canvas is full and the oldest leave, only the first line and the last one change.
 */
export function createStrokes(): (marks: readonly CanvasMark[]) => StrokeView[] {
  let all: (StrokeView & { lines: string[] })[] = [];
  let before: readonly CanvasMark[] = [];
  let last = 0;

  /** How many of the oldest left; all of them when it is another drawing. */
  const gone = (marks: readonly CanvasMark[]) => {
    const count = marks.length === 0 ? -1 : before.indexOf(marks[0]!);
    return count >= 0 && marks[before.length - count - 1] === before.at(-1) ? count : before.length;
  };

  return (marks) => {
    let leaving = gone(marks);
    const stayed = before.length - leaving;
    const next: typeof all = [];
    for (const stroke of all) {
      const out = Math.min(leaving, stroke.lines.length);
      leaving -= out;
      if (out === stroke.lines.length) continue;
      const lines = out === 0 ? stroke.lines : stroke.lines.slice(out);
      next.push(out === 0 ? stroke : { ...stroke, lines, path: lines.join("") });
    }
    for (const mark of marks.slice(stayed)) {
      const { colour } = mark;
      const line = lineOf(mark);
      const end = next.at(-1);
      if (end?.colour === colour && end.lines.length < TOGETHER) {
        next[next.length - 1] = { ...end, lines: [...end.lines, line], path: end.path + line };
      } else next.push({ key: (last += 1), colour, lines: [line], path: line });
    }
    all = next;
    before = marks;
    return all;
  };
}

/** How low the pieces that were moved get: they do not make the window grow by themselves. */
export const reachOf = (pieces: readonly PieceView[], heightOf: (id: string) => number | undefined) =>
  Math.max(0, ...pieces.filter(({ y, hidden }) => y !== undefined && !hidden).map(({ id, y, height }) => y! + (height ?? heightOf(id) ?? 0)));
