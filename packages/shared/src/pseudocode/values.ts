import type { Machine } from "./machine.js";
import type { ClassDef, Func } from "./parser.js";

/** What a name can hold while a program runs; null is NADA. */
export type Value = number | string | boolean | null | Value[] | Json | Store | Instance | Callable | Native;

const STORES = {
  pila: "una pila",
  cola: "una cola",
  mapa: "un mapa",
  conjunto: "un conjunto",
  nodo: "un nodo",
  rama: "una rama"
};
export type StoreKind = keyof typeof STORES;

/** Stacks, queues and linked nodes use `items`; maps and sets, `entries`. */
export class Store {
  readonly items: Value[] = [];
  readonly entries: Map<Value, Value>;
  constructor(readonly kind: StoreKind) {
    this.entries = kind === "mapa" || kind === "conjunto" ? new Map() : NO_ENTRIES;
  }
  get size(): number {
    return this.items.length + this.entries.size;
  }
}
const NO_ENTRIES = new Map<Value, Value>();

/** Data with names. Only what can travel goes inside: no objects nor functions. */
export class Json {
  readonly data: Map<string, Value>;
  constructor(entries: Iterable<readonly [string, Value]> = []) {
    this.data = new Map(entries);
  }
}

export class Instance {
  /** A field without value yet holds undefined. */
  readonly data = new Map<string, Value | undefined>();
  constructor(readonly def: ClassDef) {}
}

/** A function used as a value, with or without a name. */
export class Callable {
  /**
   * `takes` is how many values it receives, `func` the one of the program with a name,
   * `ignoresResult` is for who calls it only for what it does,
   * and `remembers` the values it can still reach, to know how much a program keeps.
   */
  constructor(
    readonly run: (args: Value[], ignoresResult?: boolean) => Value | undefined,
    readonly takes: number,
    readonly func?: Func,
    readonly remembers?: () => Iterable<Value | undefined>
  ) {}
}

/** What a module brings: the module itself and its pieces. The machine only knows how to ask. */
export abstract class Native {
  /** `called` is how a message says what it is. */
  constructor(readonly called: string) {}
  abstract show(machine: Machine): string;
  abstract get(machine: Machine, name: string): Value;
  abstract set(machine: Machine, name: string, value: Value): void;
  abstract call(machine: Machine, name: string, args: Value[]): Value | undefined;
  /** Called when a variable keeps it. */
  savedAs(_name: string): void {}
  /** The values that it can still reach and how much it takes itself. */
  keeps(): { values: Iterable<Value | undefined>; size: number } {
    return { values: [], size: 0 };
  }
}

/** What somebody wrote: a number when it looks like one. */
export const fromText = (text: string): string | number =>
  /^-?\d+(?:\.\d+)?$/.test(text.trim()) ? Number(text) : text;

/** A value of one piece as the language writes it: decimals go without the noise of the binary ones, 0.1 + 0.2 is 0.3. */
export function written(value: number | string | boolean | null): string {
  if (typeof value === "number") return String(Number.isInteger(value) ? value : Number(value.toPrecision(15)));
  if (typeof value === "boolean") return value ? "verdadero" : "falso";
  return value ?? "NADA";
}

export function describe(value: Value): string {
  if (value === null) return "NADA";
  if (typeof value === "number") return "un número";
  if (typeof value === "string") return "un texto";
  if (typeof value === "boolean") return value ? "verdadero" : "falso";
  if (Array.isArray(value)) return "una lista";
  if (value instanceof Json) return "un JSON";
  if (value instanceof Store) return STORES[value.kind];
  if (value instanceof Native) return value.called;
  return value instanceof Instance ? "un objeto" : "una función";
}

export const storeNames = (kinds: readonly StoreKind[]) => kinds.map((kind) => STORES[kind]).join(" o ");
