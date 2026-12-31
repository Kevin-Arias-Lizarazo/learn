import { clip, closest, didYouMean, fold } from "./lexer.js";
import type { Machine } from "./machine.js";
import { Callable, fromText, Json, Native, type Value } from "./values.js";

/**
 * What the module `pantalla` brings: closed catalogs of pieces, attributes,
 * actions and events, and the windows of a program that is running. Each
 * platform translates the view; nothing here knows how a piece is drawn.
 */

export const MAX_PIECES = 100;
export const MAX_PIECE_TEXT = 2_000;
const MAX_MARKS = 5_000;
/** No screen is that big: what a host or a program says beyond it is cut. */
const FAR = 100_000;

export const PIECES = ["Ventana", "Texto", "Boton", "Campo", "Dibujo", "Lienzo"] as const;
export type PieceKind = (typeof PIECES)[number];
/** Those that go inside a window. */
const INSIDE = PIECES.slice(1);

export const COLOURS = [
  "rojo", "naranja", "amarillo", "verde", "celeste", "azul", "violeta", "rosa", "marrón", "gris", "negro", "blanco"
] as const;
export type Colour = (typeof COLOURS)[number];

/** Keys with a name; the others are a letter or a digit. */
export const KEYS = [
  "flecha_arriba", "flecha_abajo", "flecha_izquierda", "flecha_derecha", "espacio", "enter", "escape", "borrar"
] as const;

/** The name of a key in this language, or undefined. */
export function keyName(text: string): string | undefined {
  return /^[0-9a-z\u00df-\u024f]$/i.test(text) ? text.toLowerCase() : KEYS.find((key) => fold(key) === fold(text));
}

/** What the platform tells about itself; asked each time the program needs it. */
export interface ProgramDevice {
  now: () => Date;
  /** From 0 to 1, without the 1. */
  random: () => number;
  /** Of a piece or, without one, of the part of the window where the pieces are. */
  size: (piece?: string) => { width: number; height: number } | undefined;
  /** Corner of a piece that the program did not move. */
  position: (piece: string) => { x: number; y: number } | undefined;
}

/** A dot or, with `x2` and `y2`, a line; from the corner of its canvas. */
export interface CanvasMark {
  readonly x: number;
  readonly y: number;
  readonly x2?: number;
  readonly y2?: number;
  readonly colour: Colour;
}

export interface PieceView {
  /** The name of its variable, unless another piece has the same one. */
  id: string;
  type: "texto" | "boton" | "campo" | "dibujo" | "lienzo";
  /** What it says; in a Campo, its label, and in a Lienzo, how it is called. */
  text: string;
  /** What is written in a Campo. */
  value?: string;
  /** Only in a piece that was moved out of the order. */
  x?: number;
  y?: number;
  /** Only when the program chose them. */
  width?: number;
  height?: number;
  hidden: boolean;
  colour?: Colour;
  marks?: CanvasMark[];
}

export interface WindowView {
  /** What happens to the window itself is sent with this name. */
  id: string;
  /** False before the program opens one and after it closes the last one. */
  open: boolean;
  title: string;
  colour?: Colour;
  pieces: PieceView[];
}

/** A number of the host or of the program that can be drawn and sent as JSON. */
export const within = (value: unknown, min = -FAR, max = FAR) =>
  typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : 0;
export const whole = (value: unknown, min = -FAR) => Math.round(within(value, min));

/** The windows of a program that is running. */
export class Screen {
  /** The last one is the one that is seen. */
  private open: Piece[] = [];
  /** Whether there was ever one. */
  wasOpened = false;
  /** Line that made the first window. */
  madeAt?: number;
  private readonly ids = new Set<string>();
  private unnamed = 0;

  constructor(readonly device: ProgramDevice) {}

  get seen(): Piece | undefined {
    return this.open.at(-1);
  }

  windows(): Iterable<Piece> {
    return this.open;
  }

  show(window: Piece): void {
    this.hide(window);
    this.identify(window);
    this.open.push(window);
    this.wasOpened = true;
  }

  hide(window: Piece): void {
    this.open = this.open.filter((one) => one !== window);
  }

  get opened(): number {
    return this.open.length;
  }

  /** Gives a piece the name that the host uses for it; a name of the program never has a #. */
  identify(piece: Piece): void {
    if (piece.id) return;
    const { name } = piece;
    const isFree = name !== null && !this.ids.has(name);
    piece.id = isFree ? name : `${name ?? ""}#${(this.unnamed += 1)}`;
    if (isFree) this.ids.add(name);
  }

  /** The piece that something can happen to now. */
  find(id: unknown): Piece | undefined {
    const window = this.seen;
    return window?.id === id ? window : window?.pieces.find((piece) => piece.id === id && !piece.hidden);
  }

  place(piece: Piece): { x: number; y: number } {
    if (piece.place) return piece.place;
    const at = piece.id ? this.device.position(piece.id) : undefined;
    return { x: whole(at?.x), y: whole(at?.y) };
  }

  size({ kind, id, size }: Piece): { width: number; height: number } {
    const real = kind === "Ventana" ? this.device.size() : id ? this.device.size(id) : undefined;
    return { width: size.width ?? whole(real?.width, 0), height: size.height ?? whole(real?.height, 0) };
  }

  /** New plain data each time: neither side can change what the other one has. */
  view(): WindowView {
    const window = this.seen;
    return {
      id: window?.id ?? "",
      open: Boolean(window),
      title: window?.text.shown ?? "",
      ...(window?.colour && { colour: window.colour }),
      pieces: (window?.pieces ?? []).map(({ id, kind, text, written, place, size, hidden, colour, marks }) => ({
        id,
        type: kind.toLowerCase() as PieceView["type"],
        text: text.shown,
        ...(kind === "Campo" && { value: written.shown }),
        ...place,
        ...size,
        hidden,
        ...(colour && { colour }),
        ...(kind === "Lienzo" && { marks: marks.slice(-MAX_MARKS) })
      }))
    };
  }
}

/** A text of a piece: what the program gave and how it is seen. */
interface Said {
  value: Value;
  shown: string;
}
const NOTHING: Said = { value: "", shown: "" };

/** A function that waits for an event, with the line that registered it. */
interface Listener {
  call: Callable;
  line: number;
}

/** A window or something inside one. */
export class Piece extends Native {
  id = "";
  name: string | null = null;
  text = NOTHING;
  written = NOTHING;
  place?: { x: number; y: number };
  size: { width?: number; height?: number } = {};
  hidden = false;
  colour?: Colour;
  marks: CanvasMark[] = [];
  /** Those of a window, and the window of a piece. */
  pieces: Piece[] = [];
  window?: Piece;
  /** That a window has been seen. */
  seconds = 0;
  readonly listeners = new Map<string, Listener[]>();

  constructor(readonly kind: PieceKind) {
    super(kind === "Ventana" ? "una Ventana" : `un ${kind}`);
  }

  /** `NUEVO pantalla.Boton("Sumar")`, or with a JSON of its data and the lines where each one is. */
  static make(machine: Machine, kind: PieceKind, args: Value[], lines?: readonly number[]): Piece {
    if (args.length > 1) machine.mismatch(kind, 1, args.length);
    machine.spend(20);
    const piece = new Piece(kind);
    if (kind === "Ventana") machine.screen.madeAt ??= machine.line;
    const [given = ""] = args;
    if (typeof given === "string" || typeof given === "number") piece.set(machine, "texto", given);
    else if (given instanceof Json) machine.each(lines, given.data, ([name, value]) => piece.set(machine, name, value));
    else machine.expected("un texto o un JSON", given);
    return piece;
  }

  override savedAs(name: string): void {
    this.name ??= name;
  }

  override keeps(): { values: Iterable<Value>; size: number } {
    const calls = [...this.listeners.values()].flat().map(({ call }) => call);
    return { values: [this.text.value, this.written.value, ...this.pieces, ...calls], size: this.marks.length };
  }

  show(): string {
    return `un objeto ${this.kind}`;
  }

  get(machine: Machine, name: string): Value {
    return this.attribute(machine, name).get(this, machine.screen);
  }

  set(machine: Machine, name: string, value: Value): void {
    this.attribute(machine, name).set(machine, this, value);
  }

  call(machine: Machine, name: string, args: Value[]): Value | undefined {
    const action = ACTIONS.get(name);
    if (!action?.of.includes(this.kind)) {
      if (ATTRIBUTES.get(name)?.of.includes(this.kind)) machine.fail("member-form", `${name} es un dato: se escribe sin paréntesis.`);
      this.lacks(machine, "no sabe", name, ACTIONS);
    }
    if (args.length !== action.takes) machine.mismatch(name, action.takes, args.length);
    return action.run(machine, this, args);
  }

  private attribute(machine: Machine, name: string): Attribute {
    const attribute = ATTRIBUTES.get(name);
    if (attribute?.of.includes(this.kind)) return attribute;
    if (ACTIONS.get(name)?.of.includes(this.kind)) machine.fail("member-form", `${name} es una acción: se escribe con paréntesis.`);
    return this.lacks(machine, "no tiene", name, ATTRIBUTES);
  }

  private lacks(machine: Machine, verb: string, name: string, all: ReadonlyMap<string, { of: readonly PieceKind[] }>): never {
    const own = [...all].filter(([, { of }]) => of.includes(this.kind)).map(([one]) => one);
    // What only another kind of piece has is well written.
    const close = all.has(name) ? "" : closest(name, own);
    machine.fail("member-unknown", `${upper(this.called)} ${verb} ${clip(name)}.${didYouMean(close)}`);
  }

  /** The functions registered for an event of this kind of piece. */
  heard(machine: Machine, event: Value): Listener[] {
    if (typeof event !== "string") machine.expected("el nombre de un evento, entre comillas,", event);
    if (!EVENTS.get(event)?.includes(this.kind)) {
      const own = [...EVENTS].filter(([, of]) => of.includes(this.kind)).map(([name]) => name);
      machine.fail(
        "event-unknown",
        `${upper(this.called)} no tiene el evento "${clip(event)}": los suyos son ${own.slice(0, -1).join(", ")} y ${own.at(-1)}.${didYouMean(closest(event, own))}`
      );
    }
    const all = this.listeners.get(event) ?? [];
    this.listeners.set(event, all);
    machine.spend(all.length);
    return all;
  }
}

const upper = (text: string) => text[0]!.toUpperCase() + text.slice(1);
/** How a message calls a piece. */
const nameOf = (piece: Piece) => (piece.name === null ? "Esa pieza" : clip(piece.name));

function say(machine: Machine, value: Value): Said {
  const shown = machine.show(value);
  if (shown.length > MAX_PIECE_TEXT) machine.fail("piece-text-too-long", "El texto de una pieza pasa los 2.000 caracteres.");
  // A list may change later, but not what was already shown.
  return { value: typeof value === "object" && value !== null ? shown : value, shown };
}

/** What a person wrote, as LEER takes it. */
export function typed(text: string): Said & { value: string | number } {
  const shown = text.slice(0, MAX_PIECE_TEXT);
  const value = fromText(shown);
  return { value: typeof value === "number" && !Number.isFinite(value) ? shown : value, shown };
}

function colourOf(machine: Machine, value: Value): Colour {
  if (typeof value !== "string") machine.expected("el nombre de un color, entre comillas,", value);
  return (
    COLOURS.find((colour) => fold(colour) === fold(value)) ??
    machine.fail(
      "colour-unknown",
      `El color "${clip(value)}" no existe: podés usar ${COLOURS.slice(0, -1).join(", ")} o ${COLOURS.at(-1)}.`
    )
  );
}

interface Attribute {
  of: readonly PieceKind[];
  get: (piece: Piece, screen: Screen) => Value;
  set: (machine: Machine, piece: Piece, value: Value) => void;
}

const side = (name: "ancho" | "alto", key: "width" | "height"): Attribute => ({
  of: PIECES,
  get: (piece, screen) => screen.size(piece)[key],
  set: (machine, piece, value) => {
    if (piece.kind === "Ventana") {
      machine.fail("member-read-only", `El ${name} de una Ventana lo decide el dispositivo: se lee y no se cambia.`);
    }
    piece.size = { ...piece.size, [key]: within(machine.number(value), 0) };
  }
});
const corner = (key: "x" | "y"): Attribute => ({
  of: INSIDE,
  get: (piece, screen) => screen.place(piece)[key],
  set: (machine, piece, value) => {
    piece.place = { ...machine.screen.place(piece), [key]: within(machine.number(value)) };
  }
});

const ATTRIBUTES: ReadonlyMap<string, Attribute> = new Map<string, Attribute>([
  [
    "texto",
    {
      of: PIECES,
      get: ({ text }) => text.value,
      set: (machine, piece, value) => {
        piece.text = say(machine, value);
      }
    }
  ],
  [
    "valor",
    {
      of: ["Campo"],
      get: ({ written }) => written.value,
      set: (machine, piece, value) => {
        piece.written = say(machine, value);
      }
    }
  ],
  [
    "color",
    {
      of: PIECES,
      get: ({ colour }) => colour ?? null,
      set: (machine, piece, value) => {
        piece.colour = value === null ? undefined : colourOf(machine, value);
      }
    }
  ],
  [
    "visible",
    {
      of: INSIDE,
      get: ({ hidden }) => !hidden,
      set: (machine, piece, value) => {
        piece.hidden = !machine.truth(value);
      }
    }
  ],
  ["x", corner("x")],
  ["y", corner("y")],
  ["ancho", side("ancho", "width")],
  ["alto", side("alto", "height")]
]);

interface Action {
  of: readonly PieceKind[];
  takes: number;
  run: (machine: Machine, piece: Piece, args: Value[]) => undefined;
}

const mark = (takes: number): Action => ({
  of: ["Lienzo"],
  takes,
  run: (machine, piece, args) => {
    const [x, y, x2, y2] = args.slice(0, -1).map((value) => within(machine.number(value)));
    const isLine = x2 !== undefined && y2 !== undefined;
    // Shared by all the views that show it.
    piece.marks.push(Object.freeze({ x: x!, y: y!, ...(isLine && { x2, y2 }), colour: colourOf(machine, args.at(-1)!) }));
    // The oldest ones go, many at once.
    if (piece.marks.length >= 2 * MAX_MARKS) piece.marks.splice(0, piece.marks.length - MAX_MARKS);
  }
});

const pieceOf = (machine: Machine, value: Value): Piece =>
  value instanceof Piece ? value : machine.expected("una pieza", value);

/** A function with a name is the same one each time it is written. */
const isSame = (a: Callable, b: Callable) => a === b || (a.func !== undefined && a.func === b.func);
const callOf = (machine: Machine, value: Value): Callable =>
  value instanceof Callable ? value : machine.expected("una función", value);

const ACTIONS: ReadonlyMap<string, Action> = new Map<string, Action>([
  [
    "mover",
    {
      of: INSIDE,
      takes: 2,
      run: (machine, piece, [x, y]) => {
        piece.place = { x: within(machine.number(x!)), y: within(machine.number(y!)) };
      }
    }
  ],
  [
    "cuando",
    {
      of: PIECES,
      takes: 2,
      run: (machine, piece, [event, value]) => {
        const all = piece.heard(machine, event!);
        const call = callOf(machine, value!);
        const { takes, func } = call;
        if (takes !== 1) {
          const who = func ? clip(func.name) : "Esa función";
          const usage = func ? `se escribe FUNCION ${clip(func.name)}(evento)` : "va (evento) antes de ->";
          machine.fail(
            "listener-parameters",
            takes === 0
              ? `${who} no recibe datos, y cuando algo pasa le llega el evento: ${usage}.`
              : `${who} recibe ${takes} datos, y cuando algo pasa le llega uno solo: el evento.`
          );
        }
        if (all.some((one) => isSame(one.call, call))) return;
        // A new list: the ones being called now stay as they were.
        piece.listeners.set(event as string, [...all, { call, line: machine.line }]);
      }
    }
  ],
  [
    "olvidar",
    {
      of: PIECES,
      takes: 2,
      run: (machine, piece, [event, value]) => {
        const all = piece.heard(machine, event!);
        const call = callOf(machine, value!);
        const left = all.filter((one) => !isSame(one.call, call));
        if (left.length === all.length) {
          const who = call.func ? clip(call.func.name) : "Esa función";
          const where = piece.kind === "Ventana" ? "esta" : "este";
          machine.fail("listener-missing", `${who} no estaba registrada para ${event} en ${where} ${piece.kind}.`);
        }
        piece.listeners.set(event as string, left);
      }
    }
  ],
  ["punto", mark(3)],
  ["linea", mark(5)],
  [
    "limpiar",
    {
      of: ["Lienzo"],
      takes: 0,
      run: (_, piece) => {
        piece.marks = [];
      }
    }
  ],
  [
    "agregar",
    {
      of: ["Ventana"],
      takes: 1,
      run: (machine, window, [value]) => {
        const piece = pieceOf(machine, value!);
        if (piece.kind === "Ventana") machine.fail("piece-elsewhere", "Una Ventana no va adentro de otra.");
        if (piece.window === window) machine.fail("piece-repeated", `${nameOf(piece)} ya está en esta ventana.`);
        if (piece.window) machine.fail("piece-elsewhere", `${nameOf(piece)} ya está en otra ventana: una pieza va en una sola.`);
        if (window.pieces.length === MAX_PIECES) machine.fail("too-many-pieces", `Una ventana tiene hasta ${MAX_PIECES} piezas.`);
        machine.screen.identify(piece);
        piece.window = window;
        window.pieces.push(piece);
      }
    }
  ],
  [
    "quitar",
    {
      of: ["Ventana"],
      takes: 1,
      run: (machine, window, [value]) => {
        const piece = pieceOf(machine, value!);
        if (piece.window !== window) machine.fail("piece-missing", `${nameOf(piece)} no está en esta ventana.`);
        piece.window = undefined;
        window.pieces = window.pieces.filter((one) => one !== piece);
      }
    }
  ],
  [
    "abrir",
    {
      of: ["Ventana"],
      takes: 0,
      run: (machine, window) => {
        machine.spend(machine.screen.opened);
        machine.screen.show(window);
      }
    }
  ],
  [
    "cerrar",
    {
      of: ["Ventana"],
      takes: 0,
      run: (machine, window) => {
        machine.spend(machine.screen.opened);
        machine.screen.hide(window);
      }
    }
  ]
]);
/** To say that one of them was written without its parentheses. */
export const isAction = (name: string) => ACTIONS.has(name);

/** Events, with the pieces that have them. */
const EVENTS: ReadonlyMap<string, readonly PieceKind[]> = new Map<string, readonly PieceKind[]>([
  ["tocar", PIECES],
  ["acercar", PIECES],
  ["arrastrar", PIECES],
  ["escribir", ["Campo"]],
  ["tecla", ["Ventana"]],
  ["redimensionar", ["Ventana"]],
  ["segundo", ["Ventana"]]
]);
