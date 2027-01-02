import type { ErrorCode } from "./codes.js";
import { checkProgram, tracePseudocode, wordFailure, type ProgramFailure, type ProgramRules, type ProgramTest } from "./index.js";
import { readRows } from "./lexer.js";
import { isLogic, parseLogic } from "./logic.js";
import { failureOf, MAX_MS, type Limit } from "./machine.js";
import { parse } from "./parser.js";
import { byText, clockTime, MARK_WITHIN, WINDOW, type MarkPlace, type Scene, type SceneEvent, type SceneMismatch, type SceneStep, type Seen, type SeenThing } from "./scenes.js";
import { hasWindow, openProgram, type ProgramSession, type WindowEvent } from "./session.js";
import type { CanvasMark, PieceView, ProgramDevice } from "./window.js";

/** Checks a program that opens a window by what is seen after each thing that happens. */

/** What a program has to do in its window and the words it has to use or avoid. */
export interface SceneRules extends Omit<ProgramRules, "tests"> {
  scenes: readonly Scene[];
}

/** Undefined when it is right. All the scenes share the time of one run. */
export function checkScenes(lines: readonly string[], rules: SceneRules, now: () => number = Date.now): ProgramFailure | undefined {
  const limit = { now, deadline: now() + MAX_MS };
  for (const [at, { steps, ...device }] of rules.scenes.entries()) {
    const { session, play } = openScene(lines, device, limit);
    if (session.error) return { line: session.error.line, message: session.error.message };
    for (const [index, step] of steps.entries()) {
      const failure = play(step);
      if (!failure) continue;
      return "line" in failure ? failure : { scene: at + 1, step: index + 1, steps: steps.slice(0, index + 1), ...failure };
    }
  }
  return wordFailure(parse(readRows(lines)).used, rules);
}

/** Checks a program to write, whichever way its exercise does it. */
export function checkWritten(
  lines: readonly string[],
  { tests = [], scenes, ...words }: { tests?: readonly ProgramTest[]; scenes?: readonly Scene[]; mustUse?: readonly string[]; avoid?: readonly string[] }
): ProgramFailure | undefined {
  return scenes ? checkScenes(lines, { scenes, ...words }) : checkProgram(lines, { tests, ...words });
}

type StepFailure = Pick<SceneMismatch, "expected" | "got"> | { line: number; message: string; event: SceneEvent };

export interface ScenePlay {
  session: ProgramSession;
  /** Does what a step says, or looks at it; undefined when it went well. */
  play(step: SceneStep): StepFailure | undefined;
}

/** Opens a program in the device of a scene, to do its steps one by one. */
export function openScene(lines: readonly string[], scene: Omit<Scene, "steps">, limit?: Limit): ScenePlay {
  let { width, height } = scene.size ?? { width: 360, height: 600 };
  let time = clockTime(scene.clock ?? "2026-01-05 10:30:00");
  const chance = scene.chance ?? [0.5];
  let asked = 0;
  let session: ProgramSession | undefined;
  /** As in a real window, a piece has a size and a place only after it was seen. */
  const placed = (id: string) => layout(session?.view.pieces ?? [], width).get(id);
  const device: ProgramDevice = {
    now: () => new SceneClock(time),
    random: () => chance[asked++ % chance.length]!,
    size: (id) => (id === undefined ? { width, height } : placed(id)),
    position: placed
  };
  const opened = (session = openProgram(lines, device, limit));

  const look: Look = (ref, asked) => {
    const { view, output } = opened;
    if (ref === WINDOW) return { title: view.title, open: view.open, output, ...(view.colour && { color: view.colour }) };
    const piece = find(view.pieces, ref);
    if (!piece) return undefined;
    const { type, text, value, colour, hidden, marks } = piece;
    const { x, y } = { ...placed(piece.id), ...piece };
    return {
      type,
      text,
      visible: !hidden,
      ...(value !== undefined && { value }),
      ...(colour && { color: colour }),
      ...(x !== undefined && { x }),
      ...(y !== undefined && { y }),
      ...(marks && { marks: marks.length }),
      ...(marks && asked.marksAt && { marksAt: asked.marksAt.flatMap((place) => nearest(marks, place) ?? []) })
    };
  };

  const send = (event: SceneEvent): StepFailure | undefined => {
    const target = "piece" in event && event.piece !== opened.view.id ? event.piece : WINDOW;
    const needs = target === WINDOW ? { open: true } : event.type === "write" ? { type: "campo" as const } : { visible: true };
    const missing = compare({ [target]: needs }, look);
    if (missing) return missing;
    if (event.type === "second") time += 1_000;
    if (event.type === "resize") ({ width, height } = event);
    const { error } = opened.send(eventFor(event, target === WINDOW ? opened.view.id : find(opened.view.pieces, target)!.id));
    return error && { line: error.line, message: error.message, event };
  };

  return { session: opened, play: (step) => ("send" in step ? send(step.send) : compare(step.see, look)) };
}

function eventFor(event: SceneEvent, piece: string): WindowEvent {
  if (event.type === "resize") return { type: "resize" };
  return "piece" in event ? { ...event, piece } : event;
}

/** A clock that says the same hour in every place. */
class SceneClock extends Date {
  override getHours = () => this.getUTCHours();
  override getMinutes = () => this.getUTCMinutes();
  override getSeconds = () => this.getUTCSeconds();
  override getDate = () => this.getUTCDate();
  override getMonth = () => this.getUTCMonth();
}

const GAP = 16;

/** Every piece one under the other: 120 by 48, and a Lienzo as wide as the window. */
function layout(pieces: readonly PieceView[], window: number): Map<string, { x: number; y: number; width: number; height: number }> {
  let y = GAP;
  return new Map(
    pieces.map((piece) => {
      const isCanvas = piece.type === "lienzo";
      const size = { width: piece.width ?? (isCanvas ? window - 2 * GAP : 120), height: piece.height ?? (isCanvas ? 240 : 48) };
      const box = { x: GAP, y, ...size };
      if (!piece.hidden && piece.x === undefined) y += size.height + GAP;
      return [piece.id, box];
    })
  );
}

/** The piece that is meant; one that is seen goes before one that is hidden. */
function find(pieces: readonly PieceView[], ref: string): PieceView | undefined {
  const named = byText(ref);
  if (!named) return pieces.find(({ id }) => id === ref);
  const all = pieces.filter(({ type, text }) => type === named.type && isSame(text, named.text));
  return all.find(({ hidden }) => !hidden) ?? all[0];
}

const lines = (text: string) => text.split("\n").map((line) => line.trimEnd()).join("\n");

function isSame(real: unknown, wanted: unknown): boolean {
  if (typeof real === "string" && typeof wanted === "string") return lines(real) === lines(wanted);
  // What is computed may not be exact.
  if (typeof real === "number" && typeof wanted === "number") return Math.abs(real - wanted) < 0.01;
  if (Array.isArray(real) && Array.isArray(wanted)) return real.length === wanted.length && real.every((one, at) => isSame(one, wanted[at]));
  return real === wanted;
}

const cents = (value: number) => Math.round(value * 100) / 100;

/** The point of the marks that is the nearest to a place: a line passes through all of its own. */
function nearest(marks: readonly CanvasMark[], { x, y }: MarkPlace): MarkPlace | undefined {
  let best: { x: number; y: number; far: number } | undefined;
  for (const { x: x1, y: y1, x2 = x1, y2 = y1 } of marks) {
    const [across, down] = [x2 - x1, y2 - y1];
    const length = across ** 2 + down ** 2;
    const along = length === 0 ? 0 : Math.min(1, Math.max(0, ((x - x1) * across + (y - y1) * down) / length));
    const point = { x: x1 + along * across, y: y1 + along * down };
    const far = Math.hypot(point.x - x, point.y - y);
    if (!best || far < best.far) best = { ...point, far };
  }
  return best && { x: cents(best.x), y: cents(best.y) };
}

const pick = (thing: SeenThing, names: string[]): SeenThing =>
  Object.fromEntries(Object.entries(thing).filter(([name]) => names.includes(name)));

const areNear = (real: readonly MarkPlace[] = [], wanted: readonly MarkPlace[]) =>
  wanted.every(({ x, y, within = MARK_WITHIN }, at) => real[at] !== undefined && Math.hypot(real[at].x - x, real[at].y - y) <= within);

/** How a thing is; where its marks are depends on where they are asked for. */
type Look = (ref: string, asked: SeenThing) => SeenThing | undefined;

/** The first thing that is not as it has to be. */
function compare(wanted: Seen, look: Look): Pick<SceneMismatch, "expected" | "got"> | undefined {
  for (const [ref, asked] of Object.entries(wanted)) {
    const real = look(ref, asked);
    if (!real) {
      if (asked.visible === false) continue;
      const closed = compare({ [WINDOW]: { open: true } }, look);
      return closed ?? { expected: { [ref]: asked }, got: {} };
    }
    // Nobody sees what a hidden piece says, nor the title of a closed window.
    const isTold = ref !== WINDOW || asked.title !== undefined || asked.color !== undefined;
    const all: SeenThing = isTold ? { [ref === WINDOW ? "open" : "visible"]: true, ...asked } : asked;
    const isRight = (name: string) =>
      name === "marksAt" ? areNear(real.marksAt, asked.marksAt!) : isSame(real[name as keyof SeenThing], all[name as keyof SeenThing]);
    const wrong = Object.keys(all).filter((name) => !isRight(name));
    const first = wrong.find((name) => name === "open" || name === "visible");
    const names = first ? [first] : wrong;
    if (names.length > 0) return { expected: { [ref]: pick(all, names) }, got: { [ref]: pick(real, names) } };
  }
  return undefined;
}

// ---------------------------------------------------------------------------
// Programs to try
// ---------------------------------------------------------------------------

/** What is wrong with a program to try: it can be read or it fails as it says. */
export function tryItProblem({ code, fails }: { code: readonly string[]; fails?: ErrorCode }): string | undefined {
  const real = fails ? errorOf(code) : unreadable(code);
  return real === fails ? undefined : `the program should ${fails ? `fail with ${fails}` : "be readable"} and gives ${real ?? "no error"}`;
}

function unreadable(code: readonly string[]): ErrorCode | undefined {
  try {
    const rows = readRows(code);
    if (isLogic(rows)) parseLogic(rows);
    else parse(rows);
    return undefined;
  } catch (cause) {
    return failureOf(cause).code;
  }
}

/** How each event that a program names is sent. */
const SENT: Record<string, (piece: string) => WindowEvent> = {
  tocar: (piece) => ({ type: "touch", piece, x: 5, y: 5 }),
  acercar: (piece) => ({ type: "near", piece, x: 5, y: 5 }),
  arrastrar: (piece) => ({ type: "drag", piece, x: 5, y: 5 }),
  escribir: (piece) => ({ type: "write", piece, value: "hola" }),
  tecla: () => ({ type: "key", key: "a" }),
  redimensionar: () => ({ type: "resize" }),
  segundo: () => ({ type: "second" })
};

/** The error of a program; one with a window may only fail when something happens, or happens again. */
function errorOf(code: readonly string[]): ErrorCode | undefined {
  if (!hasWindow(code)) return tracePseudocode(code).code;
  const { session } = openScene(code, {});
  for (let round = 0; round < 2; round += 1) {
    for (const { piece, event } of session.listeners) session.send(SENT[event]!(piece));
  }
  return session.error?.code;
}
