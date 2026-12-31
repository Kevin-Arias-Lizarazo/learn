import type { ClassDef } from "./parser.js";

/** What a name can hold while a program runs; null is NADA. */
export type Value = number | string | boolean | null | Value[] | Store | Instance | Callable;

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

export class Instance {
  /** A field without value yet holds undefined. */
  readonly data = new Map<string, Value | undefined>();
  constructor(readonly def: ClassDef) {}
}

/** A function used as a value, with or without a name. */
export class Callable {
  /** `remembers` are the values it can still reach, to know how much a program keeps. */
  constructor(
    readonly run: (args: Value[]) => Value | undefined,
    readonly remembers?: () => Iterable<Value | undefined>
  ) {}
}

/** What somebody wrote: a number when it looks like one. */
export const fromText = (text: string): string | number =>
  /^-?\d+(?:\.\d+)?$/.test(text.trim()) ? Number(text) : text;

export function describe(value: Value): string {
  if (value === null) return "NADA";
  if (typeof value === "number") return "un número";
  if (typeof value === "string") return "un texto";
  if (typeof value === "boolean") return value ? "verdadero" : "falso";
  if (Array.isArray(value)) return "una lista";
  if (value instanceof Store) return STORES[value.kind];
  return value instanceof Instance ? "un objeto" : "una función";
}

export const storeNames = (kinds: readonly StoreKind[]) => kinds.map((kind) => STORES[kind]).join(" o ");
