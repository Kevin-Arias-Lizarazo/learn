import type { PieceKind } from "../pseudocode/window.js";
import { freshName, type Edition } from "./edit.js";
import { dataOf, slotsOf, type Value } from "./read.js";
import { blockAt, blocksOf, namesOf, type Block, type Goes } from "./tree.js";
import { ATTRIBUTES, EVENTS, MODULES, PIECE_WORDS, type Family } from "./words.js";

/** Every block that can be added to a program, as the text that it writes. */
export interface Entry {
  id: string;
  family: Family;
  name: string;
  /** Other words to find it with. */
  also?: string;
  /** Lines, when it can go between other blocks. */
  code?: string;
  /** What to write in a slot, when it can go in one. */
  value?: string;
  goes: Goes;
  /** What it listens to, for a block that is a function and the line that registers it. Without a piece when there is none yet. */
  listens?: { piece: string; event: string };
  /** The piece that it makes, called as the first word of its code. */
  makes?: PieceKind;
  /** The module that it uses and the program does not import. */
  needs?: string;
  /** Whether it is hardly needed: it goes after the others, under «más». */
  isMore?: boolean;
}

/** `at` is the path of the chosen block: inside a listener there is an event. */
export function catalogOf({ text, scripts }: Edition, at = ""): Entry[] {
  const names = namesOf(text);
  const { pieces, functions, classes, shared, imports } = names;
  const entries: Entry[] = [];
  const add = (family: Family, id: string, name: string, also: string, more: Partial<Entry>) => {
    const written = `${more.code ?? ""} ${more.value ?? ""}`;
    const needs = [...MODULES.keys()].find((module) => !imports.has(module) && !shared.has(module) && new RegExp(`\\b${module}\\.`).test(written));
    entries.push({ id, family, name, ...(also && { also }), goes: "instruction", ...more, ...(needs && { needs }) });
  };
  const code = (family: Family, id: string, name: string, also: string, lines: string, goes: Goes = "instruction") =>
    add(family, id, name, also, { code: lines, goes });
  const value = (family: Family, id: string, name: string, also: string, written: string) => add(family, id, name, also, { value: written });
  const fresh = (name: string) => freshName(text, name);
  const pieceOf = (...kinds: readonly PieceKind[]) => [...pieces].filter(([, kind]) => kinds.includes(kind)).at(-1)?.[0];
  const window = pieceOf("Ventana") ?? "ventana";
  const piece = pieceOf("Boton") ?? pieceOf("Texto", "Campo", "Dibujo", "Lienzo") ?? "boton";
  const [sheet, field, label] = [pieceOf("Lienzo") ?? "hoja", pieceOf("Campo") ?? "campo", pieceOf("Texto") ?? pieceOf(...ATTRIBUTES.get("texto")!.of) ?? "texto"];
  const plain = [...shared].filter((name) => !pieces.has(name));
  const one = plain.at(-1) ?? "dato";

  for (const [kind, { isNew, name, text: says, also = "" }] of Object.entries(PIECE_WORDS) as [PieceKind, (typeof PIECE_WORDS)[PieceKind]][]) {
    const own = fresh(name);
    const lines = [`${own} <- NUEVO pantalla.${kind}("${says}")`];
    // Without this line nobody sees it.
    if (kind !== "Ventana" && pieces.has(window)) lines.push(`${window}.agregar(${own})`);
    add("pantalla", `piece-${kind}`, isNew, `crear pieza ${also}`, { code: lines.join("\n"), makes: kind });
  }
  code("pantalla", "add", "agregar una pieza a la ventana", "poner", `${window}.agregar(${piece})`);
  code("pantalla", "take-out", "quitar una pieza de la ventana", "sacar borrar", `${window}.quitar(${piece})`);
  code("pantalla", "open", "abrir la ventana", "empezar bandera mostrar", `${window}.abrir()`);
  code("pantalla", "close", "cerrar la ventana", "terminar", `${window}.cerrar()`);
  code("pantalla", "move", "mover una pieza", "posición lugar", `${piece}.mover(100, 100)`);
  code("pantalla", "set-text", "cambiar el texto de una pieza", "decir mostrar escribir", `${label}.texto <- "Hola"`);
  code("pantalla", "set-hint", "cambiar la pista de un campo", "ayuda ejemplo", `${field}.pista <- "Tu nombre"`);
  code("pantalla", "set-colour", "cambiar el color de una pieza", "pintar", `${piece}.color <- "rojo"`);
  code("pantalla", "hide", "esconder o mostrar una pieza", "visible visibilidad aparecer desaparecer", `${piece}.visible <- falso`);
  code("pantalla", "dot", "pintar un punto en el lienzo", "dibujar", `${sheet}.punto(10, 10, "azul")`);
  code("pantalla", "line", "pintar una línea en el lienzo", "dibujar raya", `${sheet}.linea(10, 10, 100, 100, "azul")`);
  code("pantalla", "clean", "borrar lo pintado en el lienzo", "limpiar dibujar", `${sheet}.limpiar()`);
  value("pantalla", "text-of", "el texto de una pieza", "", `${label}.texto`);
  value("pantalla", "written", "lo escrito en un campo", "valor respuesta preguntar", `${field}.valor`);
  for (const name of pieces.keys()) value("pantalla", `piece:${name}`, name, "pieza", name);

  for (const [event, { of, says, also }] of EVENTS) {
    const heard = of.includes("Boton") ? (pieces.size > 0 ? piece : "") : (pieceOf(...of) ?? "");
    add("eventos", `listener:${event}`, says, `cuando ${event} ${also}`, { goes: "definition", listens: { piece: pieces.has(heard) ? heard : (pieceOf(...of) ?? ""), event } });
  }
  const [reaction] = functions.keys();
  code("eventos", "forget", "olvidar: dejar de escuchar", "sacar", `${piece}.olvidar("tocar", ${reaction ?? "saludar"})`);
  add("eventos", "listen", "registrar una función que ya está", "cuando suelto listener", { code: `${piece}.cuando("tocar", ${reaction ?? "saludar"})`, isMore: true });
  // With a window the language has only the other way.
  if (!imports.has("pantalla")) add("eventos", "when", "CUANDO algo pasa", "reacción curso", { code: "CUANDO algo pasa HACER\nFIN CUANDO", goes: "definition", isMore: true });

  for (const { name, data } of eventAround({ text, scripts }, at)) {
    for (const one of data) value("dispositivo", `event:${one}`, `${one} del evento`, "dato", `${name}.${one}`);
  }
  for (const [module, all] of MODULES) {
    for (const [name, { slots, says, also = "", family = "dispositivo" }] of all) {
      value(family, `${module}:${name}`, says, `${module} ${name} ${also}`, `${module}.${name}(${slots.map(([, sample, isOwn]) => (isOwn ? one : sample)).join(", ")})`);
    }
  }
  for (const name of ["ancho", "alto"]) value("dispositivo", `window:${name}`, `el ${name} de la ventana`, "tamaño", `${window}.${name}`);
  for (const name of ["x", "y"]) value("dispositivo", `place:${name}`, `la posición ${name} de una pieza`, "lugar", `${piece}.${name}`);
  for (const name of MODULES.keys()) if (!imports.has(name)) code("script", `import:${name}`, `importar el módulo ${name}`, "", `IMPORTAR ${name}`, "import");

  code("decidir", "if", "si… entonces", "decidir condición", "SI VERDADERO ENTONCES\nFIN SI");
  code("decidir", "if-else", "si… entonces… si no", "decidir", "SI VERDADERO ENTONCES\nSI NO\nFIN SI");
  value("decidir", "compare", "comparar: igual, mayor, menor", "distinto", `${one} == 0`);
  value("decidir", "and", "las dos cosas (Y)", "ambas", "VERDADERO Y VERDADERO");
  value("decidir", "or", "alguna de las dos (O)", "cualquiera", "VERDADERO O VERDADERO");
  value("decidir", "not", "lo contrario (NO)", "negar", "NO VERDADERO");
  value("decidir", "true", "verdadero", "sí", "VERDADERO");
  value("decidir", "false", "falso", "no", "FALSO");

  code("repetir", "for", "repetir contando", "para veces bucle", "PARA i <- 1 HASTA 10 HACER\nFIN PARA");
  code("repetir", "while", "repetir mientras", "por siempre bucle", `MIENTRAS ${one} < 10 HACER\nFIN MIENTRAS`);

  code("repetir", "each", "repetir para cada elemento", "recorrer todos lista datos json mapa bucle", `PARA CADA elemento EN ${one} HACER\nFIN PARA`);
  code("repetir", "each-two", "recorrer con clave y valor", "cada todos posición datos json mapa lista bucle", `PARA CADA clave, valor EN ${one} HACER\nFIN PARA`);

  code("datos", "keep", "guardar en una variable nueva", "crear dato contador", `${fresh("dato")} <- 0`);
  code("datos", "change", "sumar 1 a una variable", "cambiar contador puntos", `${one} <- ${one} + 1`);
  for (const name of plain) value("datos", `variable:${name}`, `la variable ${name}`, "", name);
  value("datos", "list", "lista", "", "[1, 2, 3]");
  value("datos", "item", "un elemento de una lista", "posición", `${one}[1]`);
  value("datos", "length", "cuántos hay en una lista", "longitud largo", `LONGITUD(${one})`);
  code("datos", "append", "agregar a una lista", "", `AGREGAR(${one}, 0)`);
  code("datos", "insert", "insertar en una lista", "", `INSERTAR(${one}, 1, 0)`);
  add("datos", "take-item", "quitar de una lista", "sacar borrar", { code: `QUITAR(${one}, 1)`, value: `QUITAR(${one}, 1)` });
  value("datos", "json", "datos con nombre (JSON)", "", '{ "nombre": "Ana", "edad": 7 }');
  value("datos", "json-field", "un dato de un JSON", "", `${one}.nombre`);
  value("datos", "has", "¿un mapa tiene esa clave?", "datos", `TIENE(${one}, "nombre")`);
  value("datos", "keys", "las claves de un mapa", "nombres datos", `CLAVES(${one})`);
  value("datos", "map", "mapa", "diccionario", "MAPA()");
  code("datos", "map-put", "poner en un mapa", "", `PONER(${one}, "clave", 0)`);
  value("datos", "map-get", "obtener de un mapa", "", `OBTENER(${one}, "clave")`);
  value("datos", "map-json", "el JSON de un mapa", "datos convertir obtener_json", `${one}.obtener_json()`);
  value("datos", "stack", "pila", "", "PILA()");
  code("datos", "stack-put", "apilar", "", `APILAR(${one}, 0)`);
  value("datos", "stack-take", "desapilar", "", `DESAPILAR(${one})`);
  value("datos", "queue", "cola", "fila", "COLA()");
  code("datos", "queue-put", "encolar", "", `ENCOLAR(${one}, 0)`);
  value("datos", "queue-take", "desencolar", "", `DESENCOLAR(${one})`);
  code("datos", "always", "siempre: una cuenta que se actualiza sola", "fórmula", `SIEMPRE ${fresh("doble")} = ${one} * 2`);
  code("datos", "table", "tabla", "", `TABLA ${fresh("tabla")}: nombre, edad\n  "Ana", 7\nFIN TABLA`);
  code("datos", "table-row", "fila de una tabla", "", '"Ana", 7', "row");
  code("datos", "query", "mostrar columnas de una tabla", "consulta", "MOSTRAR nombre DE tabla DONDE edad > 5");

  code("funciones", "function", "función nueva", "crear bloque", `FUNCION ${fresh("saludar")}(nombre)\n  RETORNAR "Hola, " + nombre\nFIN FUNCION`, "definition");
  code("funciones", "return", "devolver un valor", "retornar", "RETORNAR 0", "return");
  for (const [name, { params, answers }] of functions) {
    const call = `${name}(${params.map(() => "0").join(", ")})`;
    add("funciones", `call:${name}`, `${name} ${params.join(" ")}`.trim(), "función llamar", { code: call, ...(answers && { value: call }) });
  }
  value("funciones", "lambda", "función corta sin nombre", "", "(x) -> x + 1");
  value("funciones", "filter", "filtrar una lista", "", `FILTRAR(${one}, (x) -> x > 1)`);
  value("funciones", "transform", "transformar una lista", "", `TRANSFORMAR(${one}, (x) -> x + 1)`);
  code("funciones", "class", "clase nueva", "", `CLASE ${fresh("Perro")}\n  CONSTRUIR(nombre)\n    ESTE.nombre <- nombre\n  FIN CONSTRUIR\nFIN CLASE`, "definition");
  code("funciones", "object", "objeto único", "", `OBJETO ${fresh("juego")}\n  puntos <- 0\nFIN OBJETO`, "definition");
  code("funciones", "contract", "contrato", "", `CONTRATO ${fresh("Volador")}\n  ACCION volar()\nFIN CONTRATO`, "definition");
  code("funciones", "signature", "acción de un contrato", "", "ACCION volar()", "signature");
  code("funciones", "action", "acción de una clase", "", "ACCION saludar()\nFIN ACCION", "member");
  code("funciones", "data", "dato de una clase", "privado", "PRIVADO vidas <- 3", "member");
  value("funciones", "self", "un dato de este objeto", "este", "ESTE.nombre");
  for (const [name, { params, actions }] of classes) {
    value("funciones", `new:${name}`, `nuevo ${name}`, "crear objeto", `NUEVO ${name}(${params.map(() => "0").join(", ")})`);
    for (const [action, takes] of actions) {
      const call = `${one}.${action}(${takes.map(() => "0").join(", ")})`;
      add("funciones", `action:${name}.${action}`, `${action} de ${name}`, "", { code: call, value: call });
    }
  }

  code("cuentas", "print", "escribir o decir algo", "mostrar mensaje", 'ESCRIBIR "Hola"');
  if (!imports.has("pantalla")) code("cuentas", "read", "leer: pedir un dato", "preguntar", `LEER ${one}`);
  value("cuentas", "text", "texto", "palabra", '"Hola"');
  value("cuentas", "number", "número", "", "0");
  value("cuentas", "join", "juntar textos", "unir", '"Hola, " + "Ana"');
  value("cuentas", "plus", "sumar", "más", "1 + 1");
  value("cuentas", "subtract", "restar", "menos", "1 - 1");
  value("cuentas", "multiply", "multiplicar", "por", "2 * 2");
  value("cuentas", "divide", "dividir", "", "6 / 2");
  value("cuentas", "rest", "resto de una división", "mod", "7 MOD 2");
  value("cuentas", "whole", "división entera", "div", "7 DIV 2");

  add("script", "script", "script: pseudocódigo escrito a mano", "suelto texto", { code: "", goes: "any" });
  code("script", "comment", "comentario", "nota", "// Una nota", "any");
  if (!blocksOf(text, scripts).some(({ kind }) => kind === "start")) code("script", "start", "INICIO y FIN", "empezar bandera", "INICIO\nFIN", "definition");
  return entries;
}

/** What to put around a block that cannot be alone, only to read it. */
const AROUND: Partial<Record<Goes, [string, string]>> = {
  return: ["FUNCION zz()", "FIN FUNCION"],
  member: ["CLASE Zz", "FIN CLASE"],
  signature: ["CONTRATO Zz", "FIN CONTRATO"],
  row: ["TABLA zz: a, b", "FIN TABLA"]
};

/** How each entry looks before it is in the program: a block, or a value for a slot. */
export function previewsOf({ text }: Edition, entries: readonly Entry[]): Map<string, Block | Value> {
  const { pieces, functions } = namesOf(text);
  const usual = Object.entries(PIECE_WORDS).map(([kind, { name }]) => [name, kind] as const);
  const known = new Map<string, string>([...usual, ...pieces]);
  const lines = [
    ...[...known].map(([name, kind]) => `${name} <- NUEVO pantalla.${kind}("")`),
    ...[...functions].flatMap(([name, { params }]) => [`FUNCION ${name}(${params.join(", ")})`, "FIN FUNCION"])
  ];
  const found = new Map<string, Block | Value>();
  const spots = new Map<string, { line: number; isValue: boolean }>();
  entries.forEach(({ id, code, value, goes, listens }, at) => {
    // With `IMPORTAR pantalla` among the others, LEER would be wrong.
    if (goes === "import") return void found.set(id, blocksOf(code!)[0]!);
    const [open, close] = AROUND[goes] ?? [];
    const own = listens
      ? `FUNCION zz${at}(evento)\nFIN FUNCION\n${listens.piece || PIECE_WORDS[EVENTS.get(listens.event)!.of.includes("Boton") ? "Boton" : EVENTS.get(listens.event)!.of[0]!].name}.cuando("${listens.event}", zz${at})`
      : (code ?? `zz <- ${value}`);
    if (open) lines.push(open);
    spots.set(id, { line: lines.length + 1, isValue: code === undefined && !listens });
    lines.push(...own.split("\n"));
    if (close) lines.push(close);
  });
  const all = new Map<number, Block>();
  const visit = (blocks: readonly Block[]) => {
    for (const block of blocks) {
      all.set(block.line, block);
      for (const { blocks: inside } of block.bodies) visit(inside);
    }
  };
  visit(blocksOf(lines.join("\n")));
  for (const [id, { line, isValue }] of spots) {
    const block = all.get(line)!;
    if (isValue) found.set(id, slotsOf(block.parts)[1]!.value);
    // The function of a listener has its name when it is in the program.
    else found.set(id, block.kind === "listener" ? { ...block, parts: block.parts.slice(0, 4) } : block);
  }
  return found;
}

/** What the function around a block calls its event, and what that event brings. */
function eventAround({ text, scripts }: Edition, at: string): { name: string; data: string[] }[] {
  const owner = blockAt(blocksOf(text, scripts), at.split("/")[0]!);
  if (owner?.kind !== "listener" && owner?.kind !== "function") return [];
  const [, name = "", params = ""] = /^\s*\S+\s+([^\s(]+)\s*\(([^)]*)\)/.exec(owner.head) ?? [];
  const events = namesOf(text).heard.get(name.normalize("NFC"));
  const param = params.trim();
  return events && param && !param.includes(",") ? [{ name: param, data: dataOf(events) }] : [];
}
