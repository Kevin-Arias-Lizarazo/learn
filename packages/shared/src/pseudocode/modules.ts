import { clip, closest, didYouMean, listed } from "./lexer.js";
import type { Machine } from "./machine.js";
import { Native, type Value } from "./values.js";
import { Piece, PIECES, whole, within, type PieceKind } from "./window.js";

/** What a program can import: the closed catalogs of the build. */

interface ModuleFunction {
  takes: number;
  /** What it takes, for the message of a wrong amount. */
  what?: string;
  run: (machine: Machine, args: Value[]) => Value;
}

interface Catalog {
  /** Made with NUEVO. */
  pieces?: readonly PieceKind[];
  functions?: ReadonlyMap<string, ModuleFunction>;
}

const clock = (read: (now: Date) => number): ModuleFunction => ({
  takes: 0,
  run: ({ screen }) => whole(read(screen.device.now()), 0)
});

/** A whole number between two, both included. */
const between = (machine: Machine, from: number, to: number) =>
  Math.min(to, from + Math.floor(within(machine.screen.device.random(), 0, 1) * (to - from + 1)));

const MODULES: ReadonlyMap<string, Catalog> = new Map<string, Catalog>([
  ["pantalla", { pieces: PIECES }],
  [
    "reloj",
    {
      functions: new Map([
        ["hora", clock((now) => now.getHours())],
        ["minuto", clock((now) => now.getMinutes())],
        ["segundo", clock((now) => now.getSeconds())],
        ["dia", clock((now) => now.getDate())],
        ["mes", clock((now) => now.getMonth() + 1)]
      ])
    }
  ],
  [
    "azar",
    {
      functions: new Map<string, ModuleFunction>([
        [
          "entre",
          {
            takes: 2,
            what: "el menor y el mayor",
            run: (machine, args) => {
              const [a, b] = args.map((value) => machine.number(value));
              if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b)) machine.fail("whole-number", "azar.entre recibe dos números enteros.");
              return between(machine, Math.min(a!, b!), Math.max(a!, b!));
            }
          }
        ],
        [
          "elegir",
          {
            takes: 1,
            what: "una lista",
            run: (machine, [list]) => {
              if (!Array.isArray(list)) return machine.expected("una lista", list!);
              if (list.length === 0) return machine.fail("empty", "La lista está vacía.");
              return list[between(machine, 0, list.length - 1)]!;
            }
          }
        ]
      ])
    }
  ]
]);

export const isModule = (name: string) => MODULES.has(name);

export function unknownModule(name: string): string {
  const names = [...MODULES.keys()];
  return `No existe el módulo ${clip(name)}: los que hay son ${listed(names)}.${didYouMean(closest(name, names))}`;
}

export const notImported = (name: string) =>
  `El nombre ${name} no está definido: si es el módulo, falta IMPORTAR ${name} al principio.`;

const has = (names: readonly string[]) => (names.length > 0 ? `: tiene ${listed(names)}` : "");

/** A module that the program imported. */
export class Module extends Native {
  private readonly pieces: readonly PieceKind[];
  private readonly functions: ReadonlyMap<string, ModuleFunction>;

  constructor(private readonly name: string) {
    super("un módulo");
    const { pieces = [], functions = new Map() } = MODULES.get(name)!;
    this.pieces = pieces;
    this.functions = functions;
  }

  make(machine: Machine, name: string, args: Value[], lines?: readonly number[]): Piece {
    const kind = this.pieces.find((one) => one === name);
    if (kind) return Piece.make(machine, kind, args, lines);
    machine.fail("class-unknown", `${this.name} no tiene la clase ${clip(name)}${has(this.pieces)}.${didYouMean(closest(name, this.pieces))}`);
  }

  show(machine: Machine): string {
    return machine.fail("value-not-shown", "Un módulo no se puede mostrar.");
  }

  get(machine: Machine, name: string): Value {
    if (this.functions.has(name)) {
      machine.fail("member-form", `${name} es una función de ${this.name}: se escribe ${this.name}.${name}().`);
    }
    return this.lacks(machine, name);
  }

  set(machine: Machine): void {
    machine.fail("member-read-only", "Un módulo no se cambia: solo se usa lo que trae.");
  }

  call(machine: Machine, name: string, args: Value[]): Value {
    const found = this.functions.get(name) ?? this.lacks(machine, name);
    if (args.length !== found.takes) machine.mismatch(name, found.takes, args.length, found.what);
    return found.run(machine, args);
  }

  private lacks(machine: Machine, name: string): never {
    if (this.pieces.some((one) => one === name)) machine.fail("member-form", `Falta NUEVO antes de ${this.name}.${name}.`);
    const names = [...this.functions.keys(), ...this.pieces];
    machine.fail("member-unknown", `${this.name} no tiene ${clip(name)}${has(names)}.${didYouMean(closest(name, names))}`);
  }
}
