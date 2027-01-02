import { clip, closest, didYouMean, listed } from "./lexer.js";
import type { Machine } from "./machine.js";
import { Json, Native, type Value } from "./values.js";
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

/** A function of the module json: the data is the first thing that it takes. */
const ofJson = (takes: number, what: string, run: (data: Json, machine: Machine, which: Value) => Value): ModuleFunction => ({
  takes,
  what,
  run: (machine, [value, which = null]) => {
    if (!(value instanceof Json)) return machine.expected("un JSON", value!);
    return run(value, machine, which);
  }
});
/** All the names or all the values. */
const allOf = (part: "keys" | "values") =>
  ofJson(1, "un JSON", ({ data }, machine) => {
    machine.spend(data.size);
    return [...data[part]()];
  });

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
  ],
  [
    "json",
    {
      functions: new Map<string, ModuleFunction>([
        ["claves", allOf("keys")],
        ["valores", allOf("values")],
        ["cantidad", ofJson(1, "un JSON", ({ data }) => data.size)],
        [
          "obtener",
          ofJson(2, "un JSON y el nombre o la posición de un dato", (json, machine, which) => {
            if (typeof which === "string") {
              const value = json.data.get(which);
              return value === undefined ? machine.lacks(json, "El JSON", which) : value;
            }
            if (typeof which !== "number") return machine.expected("el nombre o la posición de un dato", which);
            machine.spend(json.data.size);
            return [...json.data.values()][machine.place(which, json.data.size, "el JSON")]!;
          })
        ],
        [
          "tiene",
          ofJson(2, "un JSON y el nombre de un dato", ({ data }, machine, name) =>
            typeof name === "string" ? data.has(name) : machine.expected("el nombre de un dato, entre comillas,", name)
          )
        ]
      ])
    }
  ],
  [
    "numeros",
    {
      functions: new Map<string, ModuleFunction>([
        [
          "es_numero",
          {
            takes: 1,
            what: "lo que escribieron",
            run: (machine, [value]) => {
              // What was written is in its valor: asking for the piece would always be false.
              if (value instanceof Piece) machine.asText(value);
              return typeof value === "number";
            }
          }
        ]
      ])
    }
  ]
]);

/** What each module brings, for the ones that show the language: blocks, exercises and helps. */
export const MODULE_CATALOG: readonly {
  readonly name: string;
  readonly pieces: readonly PieceKind[];
  readonly functions: readonly { readonly name: string; readonly takes: number }[];
}[] = [...MODULES].map(([name, { pieces = [], functions = [] }]) => ({
  name,
  pieces: [...pieces],
  functions: [...functions].map(([one, { takes }]) => ({ name: one, takes }))
}));

/** The name of a module as the catalog has it: JSON is also written in capitals. */
export const moduleNamed = (name: string) => (name === "JSON" ? "json" : name);

export const isModule = (name: string) => MODULES.has(moduleNamed(name));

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
