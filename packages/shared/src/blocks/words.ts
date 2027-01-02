import type { PieceKind } from "../pseudocode/window.js";

/**
 * What the closed catalogs of the language look like as blocks: the only place
 * to touch when the language has a new piece, attribute, event, module or
 * function. The palette, the slots and the search are made from here.
 * blocks.test.ts checks each entry with the engine.
 */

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

/** How each piece is called, and what to write to have a new one. */
export const PIECE_WORDS: Readonly<Record<PieceKind, { says: string; isNew: string; name: string; text: string; also?: string }>> = {
  Ventana: { says: "ventana", isNew: "Ventana nueva", name: "ventana", text: "Mi ventana", also: "pantalla programa" },
  Boton: { says: "botón", isNew: "Botón nuevo", name: "boton", text: "Tocame", also: "apretar clic" },
  Texto: { says: "texto", isNew: "Texto nuevo", name: "texto", text: "Hola", also: "cartel decir mostrar" },
  Campo: { says: "campo", isNew: "Campo nuevo", name: "campo", text: "Tu nombre", also: "preguntar pedir escribir respuesta" },
  Dibujo: { says: "dibujo", isNew: "Dibujo nuevo", name: "dibujo", text: "🙂", also: "emoji personaje imagen" },
  Lienzo: { says: "lienzo", isNew: "Lienzo nuevo", name: "hoja", text: "Hoja", also: "dibujar pintar hoja" }
};

interface EventWords {
  of: readonly PieceKind[];
  /** What the event brings. */
  data: readonly string[];
  says: string;
  /** Other words to find it with. */
  also: string;
}

export const EVENTS: ReadonlyMap<string, EventWords> = new Map<string, EventWords>([
  ["tocar", { of: EVERY, data: ["x", "y", "pieza"], says: "cuando tocan una pieza", also: "clic click apretar pulsar oprimir evento listener" }],
  ["acercar", { of: EVERY, data: ["x", "y", "pieza"], says: "cuando se acercan a una pieza", also: "pasar por encima puntero mouse evento listener" }],
  ["arrastrar", { of: EVERY, data: ["x", "y", "pieza"], says: "cuando arrastran sobre una pieza", also: "deslizar mover dibujar evento listener" }],
  ["escribir", { of: ["Campo"], data: ["valor", "pieza"], says: "cuando escriben en un campo", also: "teclado evento listener" }],
  ["tecla", { of: ["Ventana"], data: ["tecla"], says: "cuando aprietan una tecla", also: "teclado flecha evento listener" }],
  ["redimensionar", { of: ["Ventana"], data: ["ancho", "alto"], says: "cuando la ventana cambia de tamaño", also: "agrandar achicar evento listener" }],
  ["segundo", { of: ["Ventana"], data: ["segundos"], says: "cuando pasa un segundo", also: "cada tiempo reloj esperar por siempre repetir evento listener" }]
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

export const ATTRIBUTES: ReadonlyMap<string, { of: readonly PieceKind[]; says: string; joins?: string }> = new Map([
  ["texto", { of: EVERY, says: "el texto" }],
  ["valor", { of: ["Campo"], says: "lo escrito", joins: "en" }],
  ["color", { of: EVERY, says: "el color" }],
  ["visible", { of: INSIDE, says: "la visibilidad" }],
  ["x", { of: INSIDE, says: "la posición x" }],
  ["y", { of: INSIDE, says: "la posición y" }],
  ["ancho", { of: EVERY, says: "el ancho" }],
  ["alto", { of: EVERY, says: "el alto" }]
]);

export const attributesOf = (kind: PieceKind) =>
  [...ATTRIBUTES].filter(([, { of }]) => of.includes(kind)).map(([name]) => name);

interface ModuleWords {
  /** The name of each slot, with what a new block has written in it. */
  slots: readonly (readonly [label: string, sample: string])[];
  says: string;
  also?: string;
}

/** Functions of the modules. */
export const MODULES: ReadonlyMap<string, ReadonlyMap<string, ModuleWords>> = new Map<string, ReadonlyMap<string, ModuleWords>>([
  ["pantalla", new Map()],
  [
    "reloj",
    new Map<string, ModuleWords>([
      ["hora", { slots: [], says: "la hora del reloj", also: "tiempo" }],
      ["minuto", { slots: [], says: "el minuto del reloj", also: "tiempo" }],
      ["segundo", { slots: [], says: "el segundo del reloj", also: "tiempo" }],
      ["dia", { slots: [], says: "el día de hoy", also: "reloj fecha" }],
      ["mes", { slots: [], says: "el mes de hoy", also: "reloj fecha" }]
    ])
  ],
  [
    "azar",
    new Map<string, ModuleWords>([
      ["entre", { slots: [["de", "1"], ["a", "6"]], says: "un número al azar", also: "aleatorio suerte dado random entre" }],
      ["elegir", { slots: [["de la lista", '["sí", "no"]']], says: "algo al azar de una lista", also: "aleatorio suerte random elegir" }]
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
