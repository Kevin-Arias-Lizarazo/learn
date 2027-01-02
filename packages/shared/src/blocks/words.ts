import { MODULE_CATALOG } from "../pseudocode/modules.js";
import { EVENT_CATALOG, PIECE_CATALOG, type PieceKind } from "../pseudocode/window.js";

/**
 * What the closed catalogs of the language look like as blocks. What exists
 * comes from the engine; here are only the words that people see, and something
 * new that has none yet is shown with its own name. The palette, the slots and
 * the search are made from here.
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

const EVENT_WORDS: Readonly<Record<string, { says: string; also: string }>> = {
  tocar: { says: "cuando tocan una pieza", also: "clic click apretar pulsar oprimir" },
  acercar: { says: "cuando se acercan a una pieza", also: "pasar por encima puntero mouse" },
  arrastrar: { says: "cuando arrastran sobre una pieza", also: "deslizar mover dibujar" },
  escribir: { says: "cuando escriben en un campo", also: "teclado" },
  tecla: { says: "cuando aprietan una tecla", also: "teclado flecha" },
  redimensionar: { says: "cuando la ventana cambia de tamaño", also: "agrandar achicar" },
  segundo: { says: "cuando pasa un segundo", also: "cada tiempo reloj esperar por siempre repetir" }
};

export const EVENTS: ReadonlyMap<string, EventWords> = new Map(
  EVENT_CATALOG.map(({ name, pieces, data }) => {
    const { says, also } = EVENT_WORDS[name] ?? { says: `cuando ${name}`, also: "" };
    // The piece is what is asked the least.
    const last = [...data].sort((a, b) => Number(a === "pieza") - Number(b === "pieza"));
    return [name, { of: pieces, data: last, says, also: `${also} evento listener`.trim() }];
  })
);

export const eventsOf = (kind?: PieceKind) =>
  [...EVENTS].filter(([, { of }]) => !kind || of.includes(kind)).map(([name]) => name);

/** The pieces that have something, in the order of the engine. */
const withThe = <T>(part: (piece: (typeof PIECE_CATALOG)[number]) => readonly T[], nameOf: (one: T) => string) => {
  const found = new Map<string, { of: PieceKind[]; one: T }>();
  for (const piece of PIECE_CATALOG) {
    for (const one of part(piece)) {
      const known = found.get(nameOf(one));
      if (known) known.of.push(piece.name);
      else found.set(nameOf(one), { of: [piece.name], one });
    }
  }
  return [...found];
};

const numbered = (takes: number) => Array.from({ length: takes }, (_, at) => `dato ${at + 1}`);

const ACTION_SLOTS: Readonly<Record<string, readonly string[]>> = {
  mover: ["a x", "y"],
  cuando: ["evento", "llamar a"],
  olvidar: ["evento", "función"],
  punto: ["x", "y", "color"],
  linea: ["de x", "y", "a x", "y", "color"],
  agregar: ["pieza"],
  quitar: ["pieza"]
};

/** What each action of a piece takes, by the name of its slots. */
export const ACTIONS: ReadonlyMap<string, { of: readonly PieceKind[]; slots: readonly string[] }> = new Map(
  withThe(({ actions }) => actions, ({ name }) => name).map(([name, { of, one }]) => [name, { of, slots: ACTION_SLOTS[name] ?? numbered(one.takes) }])
);

const ATTRIBUTE_SAYS: Readonly<Record<string, { says: string; joins?: string }>> = {
  texto: { says: "el texto" },
  pista: { says: "la pista" },
  valor: { says: "lo escrito", joins: "en" },
  color: { says: "el color" },
  visible: { says: "la visibilidad" },
  x: { says: "la posición x" },
  y: { says: "la posición y" },
  ancho: { says: "el ancho" },
  alto: { says: "el alto" }
};

export const ATTRIBUTES: ReadonlyMap<string, { of: readonly PieceKind[]; says: string; joins?: string }> = new Map(
  withThe(({ attributes }) => attributes, (name) => name).map(([name, { of }]) => [name, { of, ...(ATTRIBUTE_SAYS[name] ?? { says: name }) }])
);

export const attributesOf = (kind: PieceKind): string[] => [...PIECE_CATALOG.find(({ name }) => name === kind)!.attributes];

interface ModuleWords {
  /** The name of each slot and what a new block has written in it; `isOwn` when it is better with a variable of the program. */
  slots: readonly (readonly [label: string, sample: string, isOwn?: boolean])[];
  says: string;
  also?: string;
  family?: Family;
  gives?: "condition";
}

const DATA = ["de", '{ "nombre": "Ana" }', true] as const;
const MODULE_WORDS: Readonly<Record<string, ModuleWords>> = {
  "reloj.hora": { slots: [], says: "la hora del reloj", also: "tiempo" },
  "reloj.minuto": { slots: [], says: "el minuto del reloj", also: "tiempo" },
  "reloj.segundo": { slots: [], says: "el segundo del reloj", also: "tiempo" },
  "reloj.dia": { slots: [], says: "el día de hoy", also: "fecha" },
  "reloj.mes": { slots: [], says: "el mes de hoy", also: "fecha" },
  "azar.entre": { slots: [["de", "1"], ["a", "6"]], says: "un número al azar", also: "aleatorio suerte dado random" },
  "azar.elegir": { slots: [["de la lista", '["sí", "no"]']], says: "algo al azar de una lista", also: "aleatorio suerte random" },
  "json.claves": { slots: [DATA], says: "los nombres de los datos de un JSON", also: "keys", family: "datos" },
  "json.valores": { slots: [DATA], says: "los valores de un JSON", also: "datos values", family: "datos" },
  "json.cantidad": { slots: [DATA], says: "cuántos datos tiene un JSON", also: "longitud largo", family: "datos" },
  "json.obtener": { slots: [DATA, ["el dato", '"nombre"']], says: "un dato de un JSON, por nombre o posición", also: "datos", family: "datos" },
  "json.tiene": { slots: [DATA, ["el dato", '"nombre"']], says: "¿un JSON tiene ese dato?", also: "datos existe", family: "datos", gives: "condition" },
  "numeros.es_numero": { slots: [["lo escrito", '"7"', true]], says: "¿es un número?", also: "comprobar validar campo", family: "cuentas", gives: "condition" }
};

/** Functions of the modules. */
export const MODULES: ReadonlyMap<string, ReadonlyMap<string, ModuleWords>> = new Map(
  MODULE_CATALOG.map(({ name: module, functions }) => [
    module,
    new Map(
      functions.map(({ name, takes }) => [
        name,
        MODULE_WORDS[`${module}.${name}`] ?? { slots: numbered(takes).map((label) => [label, "0"] as const), says: `${name} de ${module}` }
      ])
    )
  ])
);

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
