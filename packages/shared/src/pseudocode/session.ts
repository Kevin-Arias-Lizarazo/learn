import { clip, Problem, readRows } from "./lexer.js";
import type { WarningCode } from "./codes.js";
import { failureOf, Machine, MAX_MS, type Failure, type Limit } from "./machine.js";
import { isImport, opensWindow, parse } from "./parser.js";
import { keyName, typed, whole, type Piece, type ProgramDevice, type Trace, type WindowView } from "./window.js";

/**
 * A program that opens a window: it starts, shows it and answers one event at
 * a time. Nothing here waits for anything; the host says what happens.
 */

/** What can happen to a piece, by how the host says it, with how a program says it. */
const TO_A_PIECE: ReadonlyMap<unknown, string> = new Map([
  ["touch", "tocar"],
  ["near", "acercar"],
  ["drag", "arrastrar"]
]);

/**
 * `piece` is the `id` of a piece or the one of the window, for what happens where there is no piece.
 * Positions on a Lienzo count from its corner; any other, from the corner of the window.
 */
export type WindowEvent =
  | { type: "touch" | "near" | "drag"; piece: string; x: number; y: number }
  | { type: "write"; piece: string; value: string }
  /** A letter, a digit or one of `KEYS`. */
  | { type: "key"; key: string }
  | { type: "second" }
  | { type: "resize" };

export interface WindowState {
  view: WindowView;
  /** Once there is one, the program takes no more events. */
  error?: Failure;
}

/** Something that did not stop the program and is likely not what its author wanted. */
export interface Warning {
  line: number;
  code: WarningCode;
  message: string;
}

/** A function that waits for an event of a piece; without a name, null. */
export interface RegisteredCall {
  piece: string;
  event: string;
  call: string | null;
}

/** An event that the program was told about. */
export interface Happened {
  piece: string;
  event: string;
  /** What the function receives. */
  data: Record<string, string | number | null>;
  /** The functions that were called, in order; when it failed, the last one is the one that did. */
  calls: (string | null)[];
  failed: boolean;
}

export interface ProgramSession extends Readonly<WindowState> {
  /** The last lines that ESCRIBIR showed. */
  readonly output: string[];
  /** What is registered in the window that is seen. */
  readonly listeners: RegisteredCall[];
  /** What is registered in pieces that are in no window, where nothing can happen; `piece` is the name of their variable. */
  readonly unplaced: RegisteredCall[];
  /** Each one once, and only while it is true. */
  readonly warnings: Warning[];
  /** What happened in the last `send` that the program could answer. */
  readonly happened: Happened[];
  send(event: WindowEvent): WindowState;
  close(): void;
}

const MAX_WAITING = 50;
const MAX_OUTPUT = 500;

function warningsOf({ ownNames }: Machine, unplaced: readonly Trace[]): Warning[] {
  const all: Warning[] = [];
  const add = (line: number, code: WarningCode, message: string) => {
    if (!all.some((one) => one.line === line && one.message === message)) all.push({ line, code, message });
  };
  for (const { kind, name, line, wasPlaced, heard } of unplaced) {
    // The one that was taken out is where its author wants.
    if (wasPlaced) continue;
    const [first] = heard;
    if (first) {
      const [who, where] = [first.call === null ? "Una función" : clip(first.call), name === null ? `un ${kind}` : clip(name)];
      add(first.line, "listener-outside", `${who} quedó registrada en ${where}, que no está en ninguna ventana: nadie la va a llamar.`);
    } else add(line, "piece-outside", `${name === null ? `Este ${kind}` : clip(name)} no está en ninguna ventana: se creó, pero no se ve.`);
  }
  for (const { name, line } of ownNames.values()) {
    add(line, "name-inside", `${clip(name)} de esta función es otro: el de afuera no cambió.`);
  }
  return all.sort((a, b) => a.line - b.line);
}

/** What the host does with a view is its own; a mark is frozen, so it is shared. */
const copyOf = (view: WindowView): WindowView => ({
  ...view,
  pieces: view.pieces.map((piece) => ({ ...piece, ...(piece.marks && { marks: [...piece.marks] }) }))
});

/** Whether a program has to be opened instead of run; false when its text cannot even be read. */
export function hasWindow(lines: readonly string[]): boolean {
  try {
    return opensWindow(readRows(lines));
  } catch (cause) {
    if (cause instanceof Problem) return false;
    throw cause;
  }
}

/**
 * Starts a program that opens a window. It never throws: what goes wrong is in `error`.
 * With `shared`, the start and all the events have that time together instead of each one its own.
 */
export function openProgram(lines: readonly string[], device: ProgramDevice, shared?: Limit): ProgramSession {
  let view: WindowView = { id: "", open: false, title: "", pieces: [] };
  let error: WindowState["error"];
  let output: string[] = [];
  let machine: Machine | undefined;
  let isBusy = false;
  let isClosed = false;
  let waiting: WindowEvent[] = [];
  let happened: Happened[] = [];
  /** Looked at after everything went well: a program that was cut had no time to add its pieces. */
  let unplaced: Trace[] = [];

  const limit = () => shared ?? { now: Date.now, deadline: Date.now() + MAX_MS };
  /** A view is only given when everything went well: after a failure the last good one stays. */
  const attempt = (work: () => void) => {
    isBusy = true;
    try {
      work();
      view = machine!.screen.view();
      unplaced = machine!.screen.unplaced();
    } catch (cause) {
      error = failureOf(cause, machine?.line);
    }
    if (machine) output = [...output, ...machine.output.splice(0)].slice(-MAX_OUTPUT);
    isBusy = false;
  };
  const state = (): WindowState => (error ? { view: copyOf(view), error } : { view: copyOf(view) });

  /** Tells the program what happened, when it can happen. */
  const deliver = ({ screen }: Machine, event: WindowEvent) => {
    const window = screen.seen;
    if (!window) return;
    const tell = (piece: Piece, name: string, data: Happened["data"]) => {
      const one: Happened = { piece: piece.id, event: name, data, calls: [], failed: true };
      happened.push(one);
      machine!.answer(piece, name, Object.entries(data), limit(), (call) => one.calls.push(call));
      one.failed = false;
    };
    if (event?.type === "second") {
      window.seconds += 1;
      return tell(window, "segundo", { segundos: window.seconds });
    }
    if (event?.type === "resize") {
      const { width, height } = screen.size(window);
      return tell(window, "redimensionar", { ancho: width, alto: height });
    }
    if (event?.type === "key") {
      const key = typeof event.key === "string" ? keyName(event.key) : undefined;
      return key && tell(window, "tecla", { tecla: key });
    }
    const piece = screen.find(event?.piece);
    if (!piece) return;
    if (event.type === "write") {
      if (piece.kind !== "Campo" || typeof event.value !== "string") return;
      const written = typed(event.value);
      piece.written = written;
      return tell(piece, "escribir", { pieza: piece.name, valor: written.value });
    }
    const name = TO_A_PIECE.get(event.type);
    if (name) tell(piece, name, { pieza: piece.name, x: whole(event.x), y: whole(event.y) });
  };

  attempt(() => {
    const rows = readRows(lines);
    // A module that is badly written explains more than one that is missing.
    const program = rows.some(isImport) ? parse(rows) : undefined;
    if (!program || !opensWindow(rows)) {
      throw new Problem(rows[0]?.line ?? 1, "window-missing", "Este programa no abre una ventana: no importa pantalla.");
    }
    machine = new Machine(program, [], limit(), device);
    machine.run([]);
    const { wasOpened, madeAt } = machine.screen;
    if (wasOpened) return;
    const message = madeAt
      ? "El programa terminó y esta ventana nunca se abrió: eso lo hace abrir()."
      : "El programa terminó sin abrir ninguna ventana.";
    throw new Problem(madeAt ?? program.imports.get("pantalla")!, "window-not-opened", message);
  });

  return {
    get view() {
      return copyOf(view);
    },
    get output() {
      return [...output];
    },
    get error() {
      return error;
    },
    get listeners() {
      const window = machine?.screen.seen;
      return (window ? [window, ...window.pieces] : []).flatMap((piece) =>
        [...piece.listeners].flatMap(([event, all]) =>
          all.map(({ call }) => ({ piece: piece.id, event, call: call.func?.name ?? null }))
        )
      );
    },
    get unplaced() {
      return unplaced.flatMap(({ name, heard }) => heard.map(({ event, call }) => ({ piece: name ?? "", event, call })));
    },
    get warnings() {
      return machine?.screen.wasOpened ? warningsOf(machine, unplaced) : [];
    },
    get happened() {
      return happened.map((one) => ({ ...one, data: { ...one.data }, calls: [...one.calls] }));
    },
    send(event) {
      if (isClosed || error) return state();
      if (waiting.length < MAX_WAITING) waiting.push(event);
      if (isBusy) return state();
      happened = [];
      // One turn for this event and one for each that can wait: a host that
      // sends another one inside each event cannot keep the program here.
      for (let turn = 0; turn <= MAX_WAITING && waiting.length > 0 && !error && !isClosed; turn += 1) {
        const next = waiting.shift()!;
        attempt(() => deliver(machine!, next));
      }
      return state();
    },
    close() {
      isClosed = true;
      waiting = [];
    }
  };
}
