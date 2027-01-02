import { clip } from "./lexer.js";
import type { Machine } from "./machine.js";
import { Callable, describe, Json, Store, storeNames, type StoreKind, type Value } from "./values.js";

/** The functions that the language brings, by name. */
export interface Builtin {
  /** How many values it takes: exactly `min`, or up to `max`. */
  min: number;
  max?: number;
  run: (machine: Machine, args: Value[]) => Value | undefined;
}

const MAX_ITEMS = 10_000;
/** What making a structure costs, so memory ends after the steps. */
const NEW_STORE = 20;

function listOf(machine: Machine, value: Value): Value[] {
  return Array.isArray(value) ? value : machine.expected("una lista", value);
}

function storeOf(machine: Machine, value: Value, ...kinds: StoreKind[]): Store {
  return value instanceof Store && kinds.includes(value.kind) ? value : machine.expected(storeNames(kinds), value);
}

function functionOf(machine: Machine, value: Value): Callable {
  return value instanceof Callable ? value : machine.expected("una función", value);
}

/** What a function given as a value answers. */
function answer(machine: Machine, call: Callable, args: Value[]): Value {
  const value = call.run(args);
  return value === undefined ? machine.fail("no-result", "Esa función no devuelve ningún valor.") : value;
}

function room(machine: Machine, size: number, what = "La lista"): void {
  if (size > MAX_ITEMS) machine.fail("list-too-long", `${what} pasa los 10.000 elementos.`);
}

/** Moves every element in the worst case. */
function shifted(machine: Machine, items: Value[]): Value[] {
  machine.spend(items.length >> 5);
  return items;
}

/** The last or the first of a stack or a queue, which cannot be empty. */
function taken(machine: Machine, value: Value, kind: "pila" | "cola"): Value[] {
  const { items } = storeOf(machine, value, kind);
  return items.length > 0 ? items : machine.fail("empty", `La ${kind} está vacía.`);
}

function newStore(machine: Machine, kind: StoreKind, ...items: Value[]): Store {
  machine.spend(NEW_STORE);
  const store = new Store(kind);
  store.items.push(...items);
  return store;
}

function newSet(machine: Machine, values: Iterable<Value>): Store {
  const made = newStore(machine, "conjunto");
  for (const value of values) {
    machine.spend(1);
    made.entries.set(value, value);
  }
  room(machine, made.size, "El conjunto");
  return made;
}

function add(machine: Machine, kind: "pila" | "cola", target: Value, value: Value): undefined {
  const { items } = storeOf(machine, target, kind);
  items.push(value);
  room(machine, items.length, `La ${kind}`);
}

/** What a JSON has is asked to its module. */
function notJson(machine: Machine, value: Value, name: string, of: string): Value {
  if (!(value instanceof Json)) return value;
  machine.fail("json-by-module", `${name} es de ${of}, y llegó un JSON: eso es del módulo json, con json.${name.toLowerCase()}.`);
}

const keyText = (value: Value) =>
  typeof value === "string" || typeof value === "number" ? clip(String(value)) : describe(value);

export const BUILTINS: ReadonlyMap<string, Builtin> = new Map<string, Builtin>([
  // Lists
  [
    "LONGITUD",
    {
      min: 1,
      run: (machine, [value]) => (value instanceof Store ? value.size : listOf(machine, value!).length)
    }
  ],
  [
    "VECTOR",
    {
      min: 1,
      run: (machine, [size]) => {
        const length = machine.number(size!);
        if (!Number.isInteger(length) || length < 0) machine.fail("whole-number", "El tamaño de un VECTOR es un número entero desde 0.");
        room(machine, length);
        machine.spend(length);
        return Array.from({ length }, () => 0);
      }
    }
  ],
  [
    "AGREGAR",
    {
      min: 2,
      run: (machine, [target, value]) => {
        if (Array.isArray(target)) {
          machine.enters(target, value!);
          target.push(value!);
          room(machine, target.length);
        } else if (target instanceof Store && target.kind === "conjunto") {
          target.entries.set(value!, value!);
          room(machine, target.size, "El conjunto");
        } else machine.expected("una lista o un conjunto", target!);
        return undefined;
      }
    }
  ],
  [
    "INSERTAR",
    {
      min: 3,
      run: (machine, [list, position, value]) => {
        const items = shifted(machine, listOf(machine, list!));
        machine.enters(items, value!);
        items.splice(machine.place(position!, items.length + 1, "la lista", items.length), 0, value!);
        room(machine, items.length);
        return undefined;
      }
    }
  ],
  [
    "QUITAR",
    {
      min: 2,
      run: (machine, [list, position]) => {
        const items = shifted(machine, listOf(machine, list!));
        return items.splice(machine.place(position!, items.length, "la lista"), 1)[0];
      }
    }
  ],
  [
    "PRIMERO",
    {
      min: 1,
      run: (machine, [list]) => {
        const items = listOf(machine, list!);
        return items.length > 0 ? items[0] : machine.fail("empty", "La lista está vacía.");
      }
    }
  ],
  [
    "RESTO",
    {
      min: 1,
      run: (machine, [list]) => {
        const items = listOf(machine, list!);
        machine.spend(items.length);
        return items.slice(1);
      }
    }
  ],
  [
    "SUMAR",
    {
      min: 1,
      run: (machine, [list]) =>
        listOf(machine, list!).reduce<number>((total, item) => {
          machine.spend(1);
          return machine.finite(total + machine.number(item));
        }, 0)
    }
  ],
  [
    "FILTRAR",
    {
      min: 2,
      run: (machine, [list, test]) => {
        const check = functionOf(machine, test!);
        return listOf(machine, list!).filter((item) => machine.truth(answer(machine, check, [item])));
      }
    }
  ],
  [
    "TRANSFORMAR",
    {
      min: 2,
      run: (machine, [list, change]) => {
        const apply = functionOf(machine, change!);
        return listOf(machine, list!).map((item) => answer(machine, apply, [item]));
      }
    }
  ],
  [
    "REDUCIR",
    {
      min: 3,
      run: (machine, [list, join, start]) => {
        const apply = functionOf(machine, join!);
        return listOf(machine, list!).reduce<Value>((total, item) => answer(machine, apply, [total, item]), start!);
      }
    }
  ],
  // Linked nodes and trees
  ["NODO", { min: 1, run: (machine, [value]) => newStore(machine, "nodo", value!, null) }],
  [
    "RAMA",
    {
      min: 1,
      max: 3,
      run: (machine, [value, left = null, right = null]) => newStore(machine, "rama", value!, left, right)
    }
  ],
  ["VALOR", { min: 1, run: (machine, [node]) => storeOf(machine, node!, "nodo", "rama").items[0] }],
  ["SIGUIENTE", { min: 1, run: (machine, [node]) => storeOf(machine, node!, "nodo").items[1] }],
  [
    "ENLAZAR",
    {
      min: 2,
      run: (machine, [from, to]) => {
        storeOf(machine, from!, "nodo").items[1] = to!;
        return undefined;
      }
    }
  ],
  ["IZQUIERDA", { min: 1, run: (machine, [node]) => storeOf(machine, node!, "rama").items[1] }],
  ["DERECHA", { min: 1, run: (machine, [node]) => storeOf(machine, node!, "rama").items[2] }],
  // Stacks and queues
  ["PILA", { min: 0, run: (machine) => newStore(machine, "pila") }],
  ["APILAR", { min: 2, run: (machine, [stack, value]) => add(machine, "pila", stack!, value!) }],
  ["DESAPILAR", { min: 1, run: (machine, [stack]) => taken(machine, stack!, "pila").pop() }],
  ["TOPE", { min: 1, run: (machine, [stack]) => taken(machine, stack!, "pila").at(-1) }],
  ["COLA", { min: 0, run: (machine) => newStore(machine, "cola") }],
  ["ENCOLAR", { min: 2, run: (machine, [queue, value]) => add(machine, "cola", queue!, value!) }],
  ["DESENCOLAR", { min: 1, run: (machine, [queue]) => shifted(machine, taken(machine, queue!, "cola")).shift() }],
  ["FRENTE", { min: 1, run: (machine, [queue]) => taken(machine, queue!, "cola")[0] }],
  ["VACIA", { min: 1, run: (machine, [store]) => storeOf(machine, store!, "pila", "cola").size === 0 }],
  // Maps and sets
  ["MAPA", { min: 0, run: (machine) => newStore(machine, "mapa") }],
  [
    "PONER",
    {
      min: 3,
      run: (machine, [map, key, value]) => {
        const { entries } = storeOf(machine, map!, "mapa");
        entries.set(key!, value!);
        room(machine, entries.size, "El mapa");
        return undefined;
      }
    }
  ],
  [
    "OBTENER",
    {
      min: 2,
      run: (machine, [map, key]) => {
        const { entries } = storeOf(machine, map!, "mapa");
        return entries.has(key!) ? entries.get(key!) : machine.fail("key-missing", `La clave ${keyText(key!)} no está en el mapa.`);
      }
    }
  ],
  [
    "CLAVES",
    {
      min: 1,
      run: (machine, [map]) => {
        const { entries } = storeOf(machine, notJson(machine, map!, "CLAVES", "los mapas"), "mapa");
        machine.spend(entries.size);
        return [...entries.keys()];
      }
    }
  ],
  [
    "TIENE",
    {
      min: 2,
      run: (machine, [store, value]) => {
        const { entries } = storeOf(machine, notJson(machine, store!, "TIENE", "los mapas y los conjuntos"), "mapa", "conjunto");
        return entries.has(value!);
      }
    }
  ],
  [
    "BORRAR",
    {
      min: 2,
      run: (machine, [store, value]) => {
        const target = storeOf(machine, store!, "mapa", "conjunto");
        if (!target.entries.delete(value!)) machine.fail("key-missing", `No está ${keyText(value!)} para borrarlo.`);
        return undefined;
      }
    }
  ],
  ["CONJUNTO", { min: 0, run: (machine) => newStore(machine, "conjunto") }],
  [
    "UNION",
    {
      min: 2,
      run: (machine, [a, b]) => {
        const [left, right] = [storeOf(machine, a!, "conjunto"), storeOf(machine, b!, "conjunto")];
        return newSet(machine, [...left.entries.keys(), ...right.entries.keys()]);
      }
    }
  ],
  [
    "COMUNES",
    {
      min: 2,
      run: (machine, [a, b]) => {
        const [left, right] = [storeOf(machine, a!, "conjunto"), storeOf(machine, b!, "conjunto")];
        machine.spend(left.size);
        return newSet(machine, [...left.entries.keys()].filter((item) => right.entries.has(item)));
      }
    }
  ]
]);
