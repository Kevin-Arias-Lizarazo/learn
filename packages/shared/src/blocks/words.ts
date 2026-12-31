import type { PieceKind } from "../pseudocode/window.js";

/** What the closed catalogs of the language look like as blocks. blocks.test.ts checks each entry with the engine. */

export const FAMILIES = [
  { id: "pantalla", name: "Pantalla" },
  { id: "eventos", name: "Eventos" },
  { id: "dispositivo", name: "Dispositivo" },
  { id: "decidir", name: "Decidir" },
  { id: "repetir", name: "Repetir" },
  { id: "datos", name: "Datos" },
  { id: "funciones", name: "Funciones" },
  { id: "cuentas", name: "Texto y cuentas" },
  { id: "script", name: "Script" }
] as const;
export type Family = (typeof FAMILIES)[number]["id"];

const EVERY: readonly PieceKind[] = ["Ventana", "Texto", "Boton", "Campo", "Dibujo", "Lienzo"];
const INSIDE = EVERY.slice(1);

interface EventWords {
  of: readonly PieceKind[];
  /** What the event brings. */
  data: readonly string[];
}

export const EVENTS: ReadonlyMap<string, EventWords> = new Map<string, EventWords>([
  ["tocar", { of: EVERY, data: ["x", "y", "pieza"] }],
  ["acercar", { of: EVERY, data: ["x", "y", "pieza"] }],
  ["arrastrar", { of: EVERY, data: ["x", "y", "pieza"] }],
  ["escribir", { of: ["Campo"], data: ["valor", "pieza"] }],
  ["tecla", { of: ["Ventana"], data: ["tecla"] }],
  ["redimensionar", { of: ["Ventana"], data: ["ancho", "alto"] }],
  ["segundo", { of: ["Ventana"], data: ["segundos"] }]
]);

export const eventsOf = (kind?: PieceKind) =>
  [...EVENTS].filter(([, { of }]) => !kind || of.includes(kind)).map(([name]) => name);

/** What each action of a piece takes, by the name of its slots. */
export const ACTIONS: ReadonlyMap<string, { of: readonly PieceKind[]; slots: readonly string[] }> = new Map([
  ["mover", { of: INSIDE, slots: ["a x", "y"] }],
  ["cuando", { of: EVERY, slots: ["evento", "llamar a"] }],
  ["olvidar", { of: EVERY, slots: ["evento", "función"] }],
  ["punto", { of: ["Lienzo"], slots: ["x", "y", "color"] }],
  ["linea", { of: ["Lienzo"], slots: ["de x", "y", "a x", "y", "color"] }],
  ["limpiar", { of: ["Lienzo"], slots: [] }],
  ["agregar", { of: ["Ventana"], slots: ["pieza"] }],
  ["quitar", { of: ["Ventana"], slots: ["pieza"] }],
  ["abrir", { of: ["Ventana"], slots: [] }],
  ["cerrar", { of: ["Ventana"], slots: [] }]
]);

export const ATTRIBUTES: ReadonlyMap<string, readonly PieceKind[]> = new Map([
  ["texto", EVERY],
  ["valor", ["Campo"]],
  ["color", EVERY],
  ["visible", INSIDE],
  ["x", INSIDE],
  ["y", INSIDE],
  ["ancho", EVERY],
  ["alto", EVERY]
]);

export const attributesOf = (kind: PieceKind) =>
  [...ATTRIBUTES].filter(([, of]) => of.includes(kind)).map(([name]) => name);

/** Functions of the modules, by the name of their slots. */
export const MODULES: ReadonlyMap<string, ReadonlyMap<string, readonly string[]>> = new Map([
  ["pantalla", new Map()],
  [
    "reloj",
    new Map([
      ["hora", []],
      ["minuto", []],
      ["segundo", []],
      ["dia", []],
      ["mes", []]
    ])
  ],
  [
    "azar",
    new Map([
      ["entre", ["de", "a"]],
      ["elegir", ["de la lista"]]
    ])
  ]
]);

interface BuiltinWords {
  slots: readonly string[];
  family: Family;
  /** Whether it answers something; the ones that do not are instructions. */
  gives?: "value" | "condition";
}
const does = (...slots: string[]): BuiltinWords => ({ slots, family: "datos" });
const gives = (...slots: string[]): BuiltinWords => ({ slots, family: "datos", gives: "value" });
const asks = (...slots: string[]): BuiltinWords => ({ slots, family: "datos", gives: "condition" });

export const BUILTIN_WORDS: ReadonlyMap<string, BuiltinWords> = new Map<string, BuiltinWords>([
  ["LONGITUD", gives("de")],
  ["VECTOR", gives("tamaño")],
  ["AGREGAR", does("en", "el valor")],
  ["INSERTAR", does("en", "posición", "el valor")],
  ["QUITAR", gives("de", "posición")],
  ["PRIMERO", gives("de")],
  ["RESTO", gives("de")],
  ["SUMAR", gives("de")],
  ["FILTRAR", gives("de", "con la función")],
  ["TRANSFORMAR", gives("de", "con la función")],
  ["REDUCIR", gives("de", "con la función", "desde")],
  ["NODO", gives("valor")],
  ["RAMA", gives("valor", "izquierda", "derecha")],
  ["VALOR", gives("de")],
  ["SIGUIENTE", gives("de")],
  ["ENLAZAR", does("de", "a")],
  ["IZQUIERDA", gives("de")],
  ["DERECHA", gives("de")],
  ["PILA", gives()],
  ["APILAR", does("en", "el valor")],
  ["DESAPILAR", gives("de")],
  ["TOPE", gives("de")],
  ["COLA", gives()],
  ["ENCOLAR", does("en", "el valor")],
  ["DESENCOLAR", gives("de")],
  ["FRENTE", gives("de")],
  ["VACIA", asks("")],
  ["MAPA", gives()],
  ["PONER", does("en", "la clave", "el valor")],
  ["OBTENER", gives("de", "la clave")],
  ["CLAVES", gives("de")],
  ["TIENE", asks("", "el dato")],
  ["BORRAR", does("de", "el dato")],
  ["CONJUNTO", gives()],
  ["UNION", gives("de", "con")],
  ["COMUNES", gives("de", "con")]
]);
