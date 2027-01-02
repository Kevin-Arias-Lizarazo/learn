import { clip, closest, didYouMean, fold, listed } from "./lexer.js";
import type { Machine } from "./machine.js";
import { Callable, fromText, Json, Native, written, type Value } from "./values.js";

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
const COLOUR_NAMES: ReadonlyMap<string, Colour> = new Map(COLOURS.flatMap((colour) => [[colour, colour], [fold(colour), colour]]));
/** Longer than any name of a list of this module. */
const MAX_NAME = 20;
/** The colour that a program names, with capitals or without accents too. */
export const colourNamed = (name: string) =>
  COLOUR_NAMES.get(name) ?? (name.length > MAX_NAME ? undefined : COLOUR_NAMES.get(fold(name)));

/** Keys with a name; the others are a letter or a digit. */
export const KEYS = [
  "flecha_arriba", "flecha_abajo", "flecha_izquierda", "flecha_derecha", "espacio", "enter", "escape", "borrar"
] as const;

/** The name of a key in this language, or undefined. */
export function keyName(text: string): string | undefined {
  if (text.length > MAX_NAME) return undefined;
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
  /** What it says; in a Campo, its pista, the grey text that is seen while it is empty, and in a Lienzo, how it is called. */
  text: string;
  /** What is written in a Campo. */
  value?: string;
  /** Only in a piece that was moved out of the order; with one alone, the other one is where the order puts it. */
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

/**
 * What is remembered of a piece while it is in no window, and never the piece itself:
 * the program may have forgotten it.
 */
export interface Trace {
  kind: PieceKind;
  name: string | null;
  line: number;
  /** Whether it was ever in a window: then it was taken out on purpose. */
  wasPlaced: boolean;
  heard: { event: string; call: string | null; line: number }[];
}
const MAX_TRACES = 100;

/** The windows of a program that is running. */
export class Screen {
  /** Those of the pieces that are in no window, the oldest first. */
  private readonly loose = new Set<Trace>();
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

  /** A piece is not in a window: it was just made or taken out. */
  loosen({ kind, trace }: Piece): void {
    if (kind !== "Ventana") this.loose.add(trace);
  }

  settle({ trace }: Piece): void {
    trace.wasPlaced = true;
    this.loose.delete(trace);
  }

  /** The pieces that are in no window; the first ones, when there are too many. */
  unplaced(): Trace[] {
    const kept = [...this.loose].slice(0, MAX_TRACES);
    this.loose.clear();
    for (const trace of kept) this.loose.add(trace);
    return kept;
  }

  /** Whether a window that is open has this piece, or is it. */
  has(piece: Piece): boolean {
    return this.open.includes(piece.window ?? piece);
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
    const { x, y } = piece.place ?? {};
    if (x !== undefined && y !== undefined) return { x, y };
    const at = this.ordered(piece);
    return { x: x ?? at?.x ?? 0, y: y ?? at?.y ?? 0 };
  }

  /** Where the order put a piece that is being seen. */
  ordered({ id }: Piece): { x: number; y: number } | undefined {
    const at = id ? this.device.position(id) : undefined;
    return at && { x: whole(at.x), y: whole(at.y) };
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
  readonly trace: Trace;
  text = NOTHING;
  written = NOTHING;
  place?: { x?: number; y?: number };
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

  constructor(readonly kind: PieceKind, line: number) {
    super(calledAs(kind));
    this.trace = { kind, name: null, line, wasPlaced: false, heard: [] };
  }

  /** The variable where it was first saved. */
  get name(): string | null {
    return this.trace.name;
  }

  /** `NUEVO pantalla.Boton("Sumar")`, or with a JSON of its data and the lines where each one is. */
  static make(machine: Machine, kind: PieceKind, args: Value[], lines?: readonly number[]): Piece {
    if (args.length > 1) machine.mismatch(kind, 1, args.length, "un texto o un JSON con sus datos");
    machine.spend(100);
    const piece = new Piece(kind, machine.line);
    machine.screen.loosen(piece);
    if (kind === "Ventana") machine.screen.madeAt ??= machine.line;
    const [given = ""] = args;
    // A Lienzo has no texto: it is only how it is called for who does not see it.
    if (typeof given === "string" || typeof given === "number") piece.text = say(machine, given);
    else if (given instanceof Json) machine.each(lines, given.data, ([name, value]) => piece.set(machine, name, value));
    else machine.expected("un texto o un JSON", given);
    return piece;
  }

  override savedAs(name: string): void {
    this.trace.name ??= name;
  }

  override keeps(): { values: Iterable<Value>; size: number } {
    const calls = [...this.listeners.values()].flat().map(({ call }) => call);
    return { values: [this.text.value, this.written.value, ...this.pieces, ...calls], size: this.marks.length };
  }

  show(): string {
    return `un objeto ${this.kind}`;
  }

  get(machine: Machine, name: string): Value {
    const attribute = ATTRIBUTES.get(name);
    if (!attribute?.of.includes(this.kind) && !ACTIONS.get(name)?.of.includes(this.kind)) {
      machine.fail("member-unknown", lacksMember(this.kind, name));
    }
    return this.attribute(machine, name).get(this, machine.screen);
  }

  set(machine: Machine, name: string, value: Value): void {
    this.attribute(machine, name).set(machine, this, value);
  }

  call(machine: Machine, name: string, args: Value[]): Value | undefined {
    const action = ACTIONS.get(name);
    if (!action?.of.includes(this.kind)) {
      if (ATTRIBUTES.get(name)?.of.includes(this.kind)) machine.fail("member-form", `${name} es un dato: se escribe sin paréntesis.`);
      machine.fail("member-unknown", lacksAny(this.kind, name, [["sabe", ACTIONS]]));
    }
    if (args.length !== action.takes) machine.mismatch(name, action.takes, args.length, action.what);
    return action.run(machine, this, args);
  }

  private attribute(machine: Machine, name: string): Attribute {
    const attribute = ATTRIBUTES.get(name);
    if (attribute?.of.includes(this.kind)) return attribute;
    if (ACTIONS.get(name)?.of.includes(this.kind)) machine.fail("member-form", `${name} es una acción: se escribe con paréntesis.`);
    machine.fail("member-unknown", lacksAny(this.kind, name, [["tiene", ATTRIBUTES]]));
  }

  /** The functions registered for an event of this kind of piece. */
  heard(machine: Machine, event: Value): Listener[] {
    if (typeof event !== "string") machine.expected("el nombre de un evento, entre comillas,", event);
    if (!EVENTS.get(event)?.of.includes(this.kind)) {
      const own = [...EVENTS].filter(([, { of }]) => of.includes(this.kind)).map(([name]) => name);
      machine.fail(
        "event-unknown",
        `${upper(this.called)} no tiene el evento "${clip(event)}": los suyos son ${listed(own)}.${didYouMean(closest(event, own))}`
      );
    }
    const all = this.listeners.get(event) ?? [];
    this.listeners.set(event, all);
    machine.spend(all.length);
    return all;
  }
}

function calledAs(kind: PieceKind): string {
  return kind === "Ventana" ? "una Ventana" : `un ${kind}`;
}

type Members = ReadonlyMap<string, { of: readonly PieceKind[] }>;
/** Says that a kind of piece lacks something and what it does have. */
function lacksAny(kind: PieceKind, name: string, all: readonly (readonly [verb: string, members: Members])[]): string {
  const groups = all.map(([verb, members]) => {
    const own = [...members].filter(([, { of }]) => of.includes(kind)).map(([one]) => one);
    return { own, text: `${verb} ${listed(own)}` };
  });
  // What only another kind of piece has is well written.
  const close = all.some(([, members]) => members.has(name)) ? "" : closest(name, groups.flatMap(({ own }) => own));
  const has = groups.map(({ text }) => text).join(", y ");
  return `${upper(calledAs(kind))} no ${all[0]![0]} ${clip(name)}: ${has}.${didYouMean(close)}`;
}

const upper = (text: string) => text[0]!.toUpperCase() + text.slice(1);
/** How a message calls a piece. */
const nameOf = (piece: Piece) => (piece.name === null ? "Esa pieza" : clip(piece.name));

function say(machine: Machine, value: Value): Said {
  const shown = machine.asText(value);
  if (shown.length > MAX_PIECE_TEXT) machine.fail("piece-text-too-long", "El texto de una pieza pasa los 2.000 caracteres.");
  // A list may change later, but not what was already shown.
  return { value: typeof value === "object" && value !== null ? shown : value, shown };
}

/** What a person wrote: a number only when that number is written the same way. */
export function typed(text: string): Said & { value: string | number } {
  const shown = text.slice(0, MAX_PIECE_TEXT);
  const value = fromText(shown);
  return { value: typeof value === "number" && written(value) === shown ? value : shown, shown };
}

function colourOf(machine: Machine, value: Value): Colour {
  if (typeof value !== "string") machine.expected("el nombre de un color, entre comillas,", value);
  return (
    colourNamed(value) ??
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
    // Before it is seen nobody knows where the other axis is going to be.
    piece.place = { ...(piece.place ?? machine.screen.ordered(piece)), [key]: within(machine.number(value)) };
  }
});

/** What a piece says; in a Campo it is called pista. */
const words = (of: readonly PieceKind[]): Attribute => ({
  of,
  get: ({ text }) => text.value,
  set: (machine, piece, value) => {
    piece.text = say(machine, value);
  }
});

const ATTRIBUTES: ReadonlyMap<string, Attribute> = new Map<string, Attribute>([
  ["texto", words(["Ventana", "Texto", "Boton", "Dibujo"])],
  ["pista", words(["Campo"])],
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
  /** What it takes, for the message of a wrong amount. */
  what?: string;
  run: (machine: Machine, piece: Piece, args: Value[]) => undefined;
}

const mark = (takes: number, what: string): Action => ({
  of: ["Lienzo"],
  takes,
  what,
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
function callOf(machine: Machine, value: Value, action: string): Callable {
  if (typeof value === "string") {
    machine.fail("listener-not-function", `A ${action} le llegó el texto "${clip(value)}", y ahí va el nombre de una función.`);
  }
  return value instanceof Callable ? value : machine.expected("una función", value);
}

const ACTIONS: ReadonlyMap<string, Action> = new Map<string, Action>([
  [
    "mover",
    {
      of: INSIDE,
      takes: 2,
      what: "x e y",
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
      what: "el evento y la función",
      run: (machine, piece, [event, value]) => {
        const all = piece.heard(machine, event!);
        const call = callOf(machine, value!, "cuando");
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
        if (func) machine.registered.add(func);
        const { heard } = piece.trace;
        if (heard.length < MAX_TRACES) heard.push({ event: event as string, call: func?.name ?? null, line: machine.line });
      }
    }
  ],
  [
    "olvidar",
    {
      of: PIECES,
      takes: 2,
      what: "el evento y la función",
      run: (machine, piece, [event, value]) => {
        const all = piece.heard(machine, event!);
        const call = callOf(machine, value!, "olvidar");
        const left = all.filter((one) => !isSame(one.call, call));
        if (left.length === all.length) {
          const who = call.func ? clip(call.func.name) : "Esa función";
          const where = piece.kind === "Ventana" ? "esta" : "este";
          machine.fail("listener-missing", `${who} no estaba registrada para ${event} en ${where} ${piece.kind}.`);
        }
        piece.listeners.set(event as string, left);
        const { heard } = piece.trace;
        const { line } = all.find((one) => !left.includes(one))!;
        const at = heard.findIndex((one) => one.event === event && one.line === line && one.call === (call.func?.name ?? null));
        if (at >= 0) heard.splice(at, 1);
      }
    }
  ],
  ["punto", mark(3, "x, y y el color")],
  ["linea", mark(5, "x e y de cada punta y el color")],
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
      what: "la pieza",
      run: (machine, window, [value]) => {
        const piece = pieceOf(machine, value!);
        if (piece.kind === "Ventana") machine.fail("window-in-window", "Una Ventana no va adentro de otra.");
        if (piece.window === window) machine.fail("piece-repeated", `${nameOf(piece)} ya está en esta ventana.`);
        if (piece.window) machine.fail("piece-elsewhere", `${nameOf(piece)} ya está en otra ventana: una pieza va en una sola.`);
        if (window.pieces.length === MAX_PIECES) machine.fail("too-many-pieces", `Una ventana tiene hasta ${MAX_PIECES} piezas.`);
        machine.screen.identify(piece);
        piece.window = window;
        window.pieces.push(piece);
        machine.screen.settle(piece);
      }
    }
  ],
  [
    "quitar",
    {
      of: ["Ventana"],
      takes: 1,
      what: "la pieza",
      run: (machine, window, [value]) => {
        const piece = pieceOf(machine, value!);
        if (piece.window !== window) machine.fail("piece-missing", `${nameOf(piece)} no está en esta ventana.`);
        piece.window = undefined;
        machine.screen.loosen(piece);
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
export const isEvent = (name: string) => EVENTS.has(name);

/** What to say of something that a kind of piece does not have, neither as data nor as an action; or undefined. */
export const missingMember = (kind: string, name: string): string | undefined => {
  const known = PIECES.find((one) => one === kind);
  const has = [ATTRIBUTES, ACTIONS].some((members: Members) => known && members.get(name)?.of.includes(known));
  return known && !has ? lacksMember(known, name) : undefined;
};
function lacksMember(kind: PieceKind, name: string): string {
  return lacksAny(kind, name, [["tiene", ATTRIBUTES], ["sabe", ACTIONS]]);
}

interface EventKind {
  /** The pieces that have it. */
  of: readonly PieceKind[];
  /** The names of what it brings. */
  data: readonly string[];
  /** The `type` that the host sends. */
  sends: "touch" | "near" | "drag" | "write" | "key" | "resize" | "second";
}

const PLACE = ["pieza", "x", "y"];
const EVENTS: ReadonlyMap<string, EventKind> = new Map<string, EventKind>([
  ["tocar", { of: PIECES, data: PLACE, sends: "touch" }],
  ["acercar", { of: PIECES, data: PLACE, sends: "near" }],
  ["arrastrar", { of: PIECES, data: PLACE, sends: "drag" }],
  ["escribir", { of: ["Campo"], data: ["pieza", "valor"], sends: "write" }],
  ["tecla", { of: ["Ventana"], data: ["tecla"], sends: "key" }],
  ["redimensionar", { of: ["Ventana"], data: ["ancho", "alto"], sends: "resize" }],
  ["segundo", { of: ["Ventana"], data: ["segundos"], sends: "second" }]
]);

/** What each event is, for the ones that show the language: blocks, exercises and helps. */
export const EVENT_CATALOG: readonly {
  readonly name: string;
  readonly sends: EventKind["sends"];
  readonly pieces: readonly PieceKind[];
  readonly data: readonly string[];
}[] = [...EVENTS].map(([name, { of, data, sends }]) => ({ name, sends, pieces: [...of], data: [...data] }));

const namesOf = (kind: PieceKind, members: Members) => [...members].filter(([, { of }]) => of.includes(kind)).map(([name]) => name);
/** What each piece has and knows; `type` is the one of its view. */
export const PIECE_CATALOG: readonly {
  readonly name: PieceKind;
  readonly type: "ventana" | PieceView["type"];
  readonly attributes: readonly string[];
  readonly actions: readonly { readonly name: string; readonly takes: number }[];
  readonly events: readonly string[];
}[] = PIECES.map((kind) => ({
  name: kind,
  type: kind.toLowerCase() as PieceView["type"],
  attributes: namesOf(kind, ATTRIBUTES),
  actions: namesOf(kind, ACTIONS).map((name) => ({ name, takes: ACTIONS.get(name)!.takes })),
  events: namesOf(kind, EVENTS)
}));
