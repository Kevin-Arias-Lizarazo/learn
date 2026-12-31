import { Problem, readRows } from "./lexer.js";
import { failureOf, Machine, MAX_MS } from "./machine.js";
import { isBareWindow, isWindowRow, parseWindow } from "./parser.js";
import { KEY_EVENT, keyName, Screen, type ProgramDevice, type WindowView } from "./window.js";

/**
 * A program with a VENTANA: it starts, shows its window and answers one event
 * at a time. Nothing here waits for anything; the host says what happens.
 */

/** What can happen to a piece, by how the host says it, with how a program says it. */
const TO_A_PIECE: ReadonlyMap<unknown, string> = new Map([
  ["touch", "tocan"],
  ["write", "escriben"],
  ["near", "acercan"],
  ["drag", "arrastran"]
]);

/** Positions of a LIENZO count from its corner; those of any other piece, from the corner of the window. */
export type WindowEvent =
  | { type: "touch" | "near" | "drag"; piece: string; x: number; y: number }
  | { type: "write"; piece: string; value: string }
  /** A letter, a digit or one of `KEYS`. */
  | { type: "key"; key: string }
  | { type: "second" }
  | { type: "resize" };

export interface WindowState {
  view: WindowView;
  /** Counted from 1. Once there is one, the program takes no more events. */
  error?: { line: number; message: string };
}

export interface ProgramSession extends Readonly<WindowState> {
  /** The last lines that ESCRIBIR showed. */
  readonly output: string[];
  send(event: WindowEvent): WindowState;
  close(): void;
}

const MAX_WAITING = 50;
const MAX_OUTPUT = 500;

/** Whether a program has to be opened instead of run; false when its text cannot even be read. */
export function hasWindow(lines: readonly string[]): boolean {
  try {
    return readRows(lines).some((row) => isWindowRow(row) || isBareWindow(row));
  } catch (cause) {
    if (cause instanceof Problem) return false;
    throw cause;
  }
}

/** Starts a program with a VENTANA. It never throws: what goes wrong is in `error`. */
export function openProgram(lines: readonly string[], device: ProgramDevice): ProgramSession {
  let view: WindowView = { title: "", pieces: [] };
  let error: WindowState["error"];
  let output: string[] = [];
  let machine: Machine | undefined;
  let screen: Screen | undefined;
  let isBusy = false;
  let isClosed = false;
  let waiting: WindowEvent[] = [];

  const limit = () => ({ now: Date.now, deadline: Date.now() + MAX_MS });
  /** A view is only given when everything went well: after a failure the last good one stays. */
  const attempt = (work: () => void) => {
    isBusy = true;
    try {
      work();
      if (screen) view = screen.view();
    } catch (cause) {
      error = failureOf(cause, machine?.line);
    }
    if (machine) output = [...output, ...machine.output.splice(0)].slice(-MAX_OUTPUT);
    isBusy = false;
  };
  const state = (): WindowState => (error ? { view, error } : { view });

  /** What happened, as a program says it; undefined when it cannot happen. */
  const read = (event: WindowEvent): string | undefined => {
    if (event?.type === "second") return "pasa segundo";
    if (event?.type === "resize") return "cambia ventana";
    if (event?.type === "key") {
      const key = typeof event.key === "string" ? keyName(event.key) : undefined;
      return key && `${KEY_EVENT} ${key}`;
    }
    const verb = TO_A_PIECE.get(event?.type);
    const kind = verb && screen!.usable(event.piece);
    if (!kind) return undefined;
    if (event.type !== "write") screen!.touch = event;
    else if (kind === "CAMPO" && typeof event.value === "string") screen!.type(event.piece, event.value);
    else return undefined;
    return `${verb} ${event.piece}`;
  };

  attempt(() => {
    const program = parseWindow(readRows(lines));
    screen = new Screen(program.window, device);
    view = screen.view();
    machine = new Machine(program, [], limit(), screen);
    machine.run([]);
  });
  if (!error) attempt(() => machine!.answer("abren ventana", limit()));

  return {
    get view() {
      return view;
    },
    get output() {
      return [...output];
    },
    get error() {
      return error;
    },
    send(event) {
      if (isClosed || error) return state();
      if (waiting.length < MAX_WAITING) waiting.push(event);
      if (isBusy) return state();
      // One turn for this event and one for each that can wait: a host that
      // sends another one inside each event cannot keep the program here.
      for (let turn = 0; turn <= MAX_WAITING && waiting.length > 0 && !error && !isClosed; turn += 1) {
        const written = read(waiting.shift()!);
        if (written) attempt(() => machine!.answer(written, limit()));
      }
      return state();
    },
    close() {
      isClosed = true;
      waiting = [];
    }
  };
}
