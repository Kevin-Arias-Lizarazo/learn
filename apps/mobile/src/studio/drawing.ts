import type { CanvasMark, Colour, PieceView, ProgramError } from "@learn/shared";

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
  error?: ProgramError;
}

export const sameRun = (a: RunState, b: RunState) =>
  a.title === b.title &&
  a.error === b.error &&
  a.output.length === b.output.length &&
  a.output.every((line, at) => line === b.output[at]);

/** Marks drawn together, so adding one does not draw all of them again. */
const TOGETHER = 200;

/** The marks as lines of one colour each. */
export function strokes(marks: readonly CanvasMark[]): { colour: Colour; path: string }[] {
  const all: { colour: Colour; path: string; count: number }[] = [];
  for (const { x, y, x2, y2, colour } of marks) {
    let last = all.at(-1);
    if (last?.colour !== colour || last.count === TOGETHER) all.push((last = { colour, path: "", count: 0 }));
    // A line without length is not drawn by every platform.
    last.path += `M${x} ${y}L${x2 === undefined || (x2 === x && y2 === y) ? `${x + 0.01} ${y}` : `${x2} ${y2}`}`;
    last.count += 1;
  }
  return all.map(({ colour, path }) => ({ colour, path }));
}

/** How low the pieces that were moved get: they do not make the window grow by themselves. */
export const reachOf = (pieces: readonly PieceView[], heightOf: (id: string) => number | undefined) =>
  Math.max(0, ...pieces.filter(({ y, hidden }) => y !== undefined && !hidden).map(({ id, y, height }) => y! + (height ?? heightOf(id) ?? 0)));
