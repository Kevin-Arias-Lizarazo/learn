import { clip, fold } from "./lexer.js";
import type { Machine } from "./machine.js";
import { fromText, type Value } from "./values.js";

/**
 * What a program with a VENTANA can use: three closed catalogs (pieces, events
 * and functions of the device) and the state of its pieces. Each platform
 * translates the view; nothing here knows how a piece is drawn.
 */

export const MAX_PIECES = 100;
export const MAX_PIECE_TEXT = 2_000;
const MAX_MARKS = 5_000;
/** No screen is that big: what a host or a program says beyond it is cut. */
const FAR = 100_000;

export const PIECES = ["TEXTO", "BOTON", "CAMPO", "DIBUJO", "LIENZO"] as const;
export type PieceKind = (typeof PIECES)[number];
/** How each one is written, for the messages. */
export const PIECE_USAGE: Readonly<Record<PieceKind, string>> = {
  TEXTO: 'TEXTO aviso "Hola"',
  BOTON: 'BOTON sumar "Sumar"',
  CAMPO: 'CAMPO nombre "Tu nombre"',
  DIBUJO: 'DIBUJO cara "🙂"',
  LIENZO: "LIENZO hoja"
};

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

/** Events of a piece, by the word that says them. */
export const PIECE_EVENTS: ReadonlyMap<string, PieceKind | undefined> = new Map([
  ["tocan", undefined],
  ["escriben", "CAMPO"],
  ["acercan", undefined],
  ["arrastran", undefined]
]);
export const OTHER_EVENTS = ["pasa segundo", "abren ventana", "cambia ventana"];
export const KEY_EVENT = "aprietan";

export interface PieceDef {
  line: number;
  name: string;
  kind: PieceKind;
  text: string;
}

export interface WindowDef {
  line: number;
  title: string;
  pieces: PieceDef[];
}

/** What the platform tells about itself; asked each time the program needs it. */
export interface ProgramDevice {
  now: () => Date;
  /** From 0 to 1, without the 1. */
  random: () => number;
  /** Of the part of the window where the pieces are. */
  size: () => { width: number; height: number };
  /** Used until an event brings another one. */
  touch: () => { x: number; y: number };
  /** Corner of a piece that the program did not move. */
  position: (piece: string) => { x: number; y: number } | undefined;
  name: () => string;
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
  id: string;
  type: "texto" | "boton" | "campo" | "dibujo" | "lienzo";
  /** What it says; in a CAMPO, its label. */
  text: string;
  /** What is written in a CAMPO. */
  value?: string;
  /** Only in a piece that was moved out of the order. */
  x?: number;
  y?: number;
  hidden: boolean;
  colour?: Colour;
  marks?: CanvasMark[];
}

export interface WindowView {
  title: string;
  pieces: PieceView[];
}

interface Piece {
  def: PieceDef;
  /** What its name is worth in the program. */
  value: Value;
  shown: string;
  place?: { x: number; y: number };
  hidden: boolean;
  colour?: Colour;
  marks: CanvasMark[];
}

/** A number of the host or of the program that can be drawn and sent as JSON. */
const within = (value: unknown, min = -FAR, max = FAR) =>
  typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : 0;
const whole = (value: unknown, min = -FAR) => Math.round(within(value, min));

/** The pieces of a program that is running. */
export class Screen {
  private readonly pieces: Map<string, Piece>;
  private lastTouch?: { x: number; y: number };

  constructor(
    private readonly def: WindowDef,
    readonly device: ProgramDevice
  ) {
    this.pieces = new Map(
      def.pieces.map((piece) => {
        const shown = piece.kind === "CAMPO" ? "" : piece.text;
        return [piece.name, { def: piece, value: written(shown), shown, hidden: false, marks: [] }];
      })
    );
  }

  names(): Iterable<string> {
    return this.pieces.keys();
  }

  has(name: string): boolean {
    return this.pieces.has(name);
  }

  /** The kind of a piece that can be used now by a person. */
  usable(name: string): PieceKind | undefined {
    const piece = this.pieces.get(name);
    return piece && !piece.hidden ? piece.def.kind : undefined;
  }

  read(machine: Machine, name: string): Value {
    return this.speaks(machine, name).value;
  }

  write(machine: Machine, name: string, value: Value): void {
    const piece = this.speaks(machine, name);
    const shown = machine.show(value);
    if (shown.length > MAX_PIECE_TEXT) machine.fail(`El texto de ${clip(name)} pasa los 2.000 caracteres.`);
    piece.shown = shown;
    // A list may change later, but not what was already shown.
    piece.value = typeof value === "object" && value !== null ? shown : value;
  }

  private speaks(machine: Machine, name: string): Piece {
    const piece = this.piece(name);
    if (piece.def.kind === "LIENZO") machine.fail(`${clip(name)} es un LIENZO: se usa con PINTAR, LINEA y LIMPIAR.`);
    return piece;
  }

  piece(name: string): Piece {
    return this.pieces.get(name)!;
  }

  /** What a person wrote in a CAMPO. */
  type(name: string, text: string): void {
    const piece = this.piece(name);
    piece.shown = text.slice(0, MAX_PIECE_TEXT);
    piece.value = written(piece.shown);
  }

  set touch({ x, y }: { x: number; y: number }) {
    this.lastTouch = { x: whole(x), y: whole(y) };
  }

  get touch(): { x: number; y: number } {
    if (this.lastTouch) return this.lastTouch;
    const { x, y } = this.device.touch();
    return { x: whole(x), y: whole(y) };
  }

  position(name: string): { x: number; y: number } {
    const place = this.piece(name).place;
    if (place) return place;
    const at = this.device.position(name);
    return { x: whole(at?.x), y: whole(at?.y) };
  }

  /** New plain data each time: neither side can change what the other one has. */
  view(): WindowView {
    return {
      title: this.def.title,
      pieces: [...this.pieces.values()].map(({ def, shown, place, hidden, colour, marks }) => {
        const isField = def.kind === "CAMPO";
        return {
          id: def.name,
          type: def.kind.toLowerCase() as PieceView["type"],
          text: isField ? def.text : shown,
          ...(isField && { value: shown }),
          ...place,
          hidden,
          ...(colour && { colour }),
          ...(def.kind === "LIENZO" && { marks: marks.slice(-MAX_MARKS) })
        };
      })
    };
  }
}

/** A text as LEER takes it: one that looks like a number is a number. */
function written(text: string): Value {
  const value = fromText(text);
  return typeof value === "number" && !Number.isFinite(value) ? text : value;
}

function colourOf(machine: Machine, value: Value): Colour {
  if (typeof value !== "string") machine.expected("el nombre de un color", value);
  return (
    COLOURS.find((colour) => fold(colour) === fold(value)) ??
    machine.fail(`El color "${clip(value)}" no existe: podés usar ${COLOURS.slice(0, -1).join(", ")} o ${COLOURS.at(-1)}.`)
  );
}

function mark(machine: Machine, piece: Piece, numbers: Value[], colour: Value): undefined {
  const [x, y, x2, y2] = numbers.map((value) => within(machine.number(value)));
  const isLine = x2 !== undefined && y2 !== undefined;
  // Shared by all the views that show it.
  piece.marks.push(Object.freeze({ x: x!, y: y!, ...(isLine && { x2, y2 }), colour: colourOf(machine, colour) }));
  // The oldest ones go, many at once.
  if (piece.marks.length >= 2 * MAX_MARKS) piece.marks.splice(0, piece.marks.length - MAX_MARKS);
}

/** A function of the device: `piece` says that a piece goes first, and of which kind. */
export interface DeviceFunction {
  usage: string;
  piece?: "any" | PieceKind;
  /** How many values it takes, without the piece. */
  takes: number;
  run: (machine: Machine, screen: Screen, args: Value[], piece: Piece) => Value | undefined;
}

const clock = (usage: string, read: (now: Date) => number): DeviceFunction => ({
  usage,
  takes: 0,
  run: (_, { device }) => whole(read(device.now()), 0)
});

export const DEVICE: ReadonlyMap<string, DeviceFunction> = new Map<string, DeviceFunction>([
  ["HORA", clock("HORA()", (now) => now.getHours())],
  ["MINUTO", clock("MINUTO()", (now) => now.getMinutes())],
  ["SEGUNDO", clock("SEGUNDO()", (now) => now.getSeconds())],
  ["DIA", clock("DIA()", (now) => now.getDate())],
  ["MES", clock("MES()", (now) => now.getMonth() + 1)],
  [
    "AZAR",
    {
      usage: "AZAR(1, 6)",
      takes: 2,
      run: (machine, { device }, args) => {
        const [a, b] = args.map((value) => machine.number(value));
        const [from, to] = [Math.min(a!, b!), Math.max(a!, b!)];
        if (!Number.isSafeInteger(from) || !Number.isSafeInteger(to)) machine.fail("AZAR recibe dos números enteros.");
        return Math.min(to, from + Math.floor(within(device.random(), 0, 1) * (to - from + 1)));
      }
    }
  ],
  ["ANCHO", { usage: "ANCHO()", takes: 0, run: (_, { device }) => whole(device.size().width, 0) }],
  ["ALTO", { usage: "ALTO()", takes: 0, run: (_, { device }) => whole(device.size().height, 0) }],
  ["TOQUE_X", { usage: "TOQUE_X()", takes: 0, run: (_, screen) => screen.touch.x }],
  ["TOQUE_Y", { usage: "TOQUE_Y()", takes: 0, run: (_, screen) => screen.touch.y }],
  [
    "POSICION_X",
    { usage: "POSICION_X(sumar)", piece: "any", takes: 0, run: (_, screen, __, { def }) => screen.position(def.name).x }
  ],
  [
    "POSICION_Y",
    { usage: "POSICION_Y(sumar)", piece: "any", takes: 0, run: (_, screen, __, { def }) => screen.position(def.name).y }
  ],
  ["DISPOSITIVO", { usage: "DISPOSITIVO()", takes: 0, run: (_, { device }) => String(device.name()).slice(0, 100) }],
  [
    "MOVER",
    {
      usage: "MOVER(sumar, 10, 20)",
      piece: "any",
      takes: 2,
      run: (machine, _, [x, y], piece) => {
        piece.place = { x: within(machine.number(x!)), y: within(machine.number(y!)) };
        return undefined;
      }
    }
  ],
  [
    "ESCONDER",
    {
      usage: "ESCONDER(sumar)",
      piece: "any",
      takes: 0,
      run: (_, __, ___, piece) => {
        piece.hidden = true;
        return undefined;
      }
    }
  ],
  [
    "MOSTRARSE",
    {
      usage: "MOSTRARSE(sumar)",
      piece: "any",
      takes: 0,
      run: (_, __, ___, piece) => {
        piece.hidden = false;
        return undefined;
      }
    }
  ],
  [
    "COLOR",
    {
      usage: 'COLOR(sumar, "rojo")',
      piece: "any",
      takes: 1,
      run: (machine, _, [colour], piece) => {
        piece.colour = colourOf(machine, colour!);
        return undefined;
      }
    }
  ],
  [
    "PINTAR",
    {
      usage: 'PINTAR(hoja, 10, 20, "rojo")',
      piece: "LIENZO",
      takes: 3,
      run: (machine, _, args, piece) => mark(machine, piece, args.slice(0, 2), args[2]!)
    }
  ],
  [
    "LINEA",
    {
      usage: 'LINEA(hoja, 10, 20, 30, 40, "rojo")',
      piece: "LIENZO",
      takes: 5,
      run: (machine, _, args, piece) => mark(machine, piece, args.slice(0, 4), args[4]!)
    }
  ],
  [
    "LIMPIAR",
    {
      usage: "LIMPIAR(hoja)",
      piece: "LIENZO",
      takes: 0,
      run: (_, __, ___, piece) => {
        piece.marks = [];
        return undefined;
      }
    }
  ]
]);
