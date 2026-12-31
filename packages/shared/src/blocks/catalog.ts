import type { PieceKind } from "../pseudocode/window.js";
import { freshName, type Edition } from "./edit.js";
import { dataOf, slotsOf, type Value } from "./read.js";
import { blockAt, blocksOf, namesOf, type Block, type Goes } from "./tree.js";
import { MODULES, type Family } from "./words.js";

/** Every block that can be added to a program, as the text that it writes. */
export interface Entry {
  id: string;
  family: Family;
  /** What to look for. */
  name: string;
  /** Lines, when it can go between other blocks. */
  code?: string;
  /** What to write in a slot, when it can go in one. */
  value?: string;
  goes: Goes;
  /** What it listens to, for a block that is a function and the line that registers it. */
  listens?: { piece: string; event: string };
  /** The module that it uses and the program does not import. */
  needs?: string;
}

/** `at` is the path of the chosen block: inside a listener there is an event. */
export function catalogOf({ text, scripts }: Edition, at = ""): Entry[] {
  const names = namesOf(text);
  const { pieces, functions, classes, shared, imports } = names;
  const entries: Entry[] = [];
  const add = (family: Family, id: string, name: string, more: Partial<Entry>) => {
    const written = `${more.code ?? ""} ${more.value ?? ""}`;
    const needs = [...MODULES.keys()].find((module) => !imports.has(module) && !shared.has(module) && new RegExp(`\\b${module}\\.`).test(written));
    entries.push({ id, family, name, goes: "instruction", ...more, ...(needs && { needs }) });
  };
  const code = (family: Family, id: string, name: string, lines: string, goes: Goes = "instruction") => add(family, id, name, { code: lines, goes });
  const value = (family: Family, id: string, name: string, written: string) => add(family, id, name, { value: written });
  const fresh = (name: string) => freshName(text, name);
  const pieceOf = (...kinds: PieceKind[]) => [...pieces].filter(([, kind]) => kinds.includes(kind)).at(-1)?.[0];
  const window = pieceOf("Ventana") ?? "ventana";
  const piece = pieceOf("Boton") ?? pieceOf("Texto", "Campo", "Dibujo", "Lienzo") ?? "boton";
  const [sheet, field, label] = [pieceOf("Lienzo") ?? "hoja", pieceOf("Campo") ?? "campo", pieceOf("Texto") ?? piece];
  const plain = [...shared].filter((name) => !pieces.has(name));
  const one = plain.at(-1) ?? "dato";

  const made: [PieceKind, string, string][] = [
    ["Ventana", "ventana", "Mi ventana"],
    ["Boton", "boton", "Tocame"],
    ["Texto", "texto", "Hola"],
    ["Campo", "campo", "Tu nombre"],
    ["Dibujo", "dibujo", "🙂"],
    ["Lienzo", "hoja", "Hoja"]
  ];
  for (const [kind, name, says] of made) {
    const own = fresh(name);
    const lines = [`${own} <- NUEVO pantalla.${kind}("${says}")`];
    // Without this line nobody sees it.
    if (kind !== "Ventana" && pieces.has(window)) lines.push(`${window}.agregar(${own})`);
    code("pantalla", `piece-${kind}`, `${kind === "Boton" ? "Botón" : kind} nuevo pieza`, lines.join("\n"));
  }
  code("pantalla", "add", "agregar pieza a la ventana", `${window}.agregar(${piece})`);
  code("pantalla", "take-out", "quitar pieza de la ventana", `${window}.quitar(${piece})`);
  code("pantalla", "open", "abrir ventana", `${window}.abrir()`);
  code("pantalla", "close", "cerrar ventana", `${window}.cerrar()`);
  code("pantalla", "move", "mover pieza", `${piece}.mover(100, 100)`);
  code("pantalla", "set-text", "cambiar texto", `${label}.texto <- "Hola"`);
  code("pantalla", "set-colour", "cambiar color", `${piece}.color <- "rojo"`);
  code("pantalla", "hide", "esconder mostrar visible", `${piece}.visible <- falso`);
  code("pantalla", "dot", "pintar punto en el lienzo", `${sheet}.punto(10, 10, "azul")`);
  code("pantalla", "line", "pintar línea en el lienzo", `${sheet}.linea(10, 10, 100, 100, "azul")`);
  code("pantalla", "clean", "borrar limpiar lo pintado", `${sheet}.limpiar()`);
  value("pantalla", "text-of", "texto de una pieza", `${label}.texto`);
  value("pantalla", "written", "valor lo que se escribió en un campo", `${field}.valor`);
  for (const name of pieces.keys()) value("pantalla", `piece:${name}`, name, name);

  const event = "tocar";
  add("eventos", "listener", "cuando tocar evento listener", { goes: "definition", listens: { piece: pieces.size > 0 ? piece : "", event } });
  const [reaction] = functions.keys();
  code("eventos", "listen", "cuando suelto registrar función", `${piece}.cuando("${event}", ${reaction ?? "saludar"})`);
  code("eventos", "forget", "olvidar dejar de escuchar", `${piece}.olvidar("${event}", ${reaction ?? "saludar"})`);
  code("eventos", "when", "cuando pasa algo reacción", "CUANDO algo pasa HACER\nFIN CUANDO", "definition");

  for (const { name, data } of eventAround({ text, scripts }, at)) for (const one of data) value("dispositivo", `event:${one}`, `evento ${one}`, `${name}.${one}`);
  value("dispositivo", "random", "azar número entre", "azar.entre(1, 6)");
  value("dispositivo", "choose", "azar elegir de una lista", `azar.elegir(["sí", "no"])`);
  for (const name of MODULES.get("reloj")!.keys()) value("dispositivo", `clock:${name}`, `reloj ${name}`, `reloj.${name}()`);
  for (const name of ["ancho", "alto"]) value("dispositivo", `window:${name}`, `${name} de la ventana tamaño`, `${window}.${name}`);
  for (const name of ["x", "y"]) value("dispositivo", `place:${name}`, `posición ${name} de una pieza`, `${piece}.${name}`);
  for (const name of MODULES.keys()) if (!imports.has(name)) code("script", `import:${name}`, `importar módulo ${name}`, `IMPORTAR ${name}`, "import");

  code("decidir", "if", "si entonces", "SI VERDADERO ENTONCES\nFIN SI");
  code("decidir", "if-else", "si no", "SI VERDADERO ENTONCES\nSI NO\nFIN SI");
  value("decidir", "compare", "comparar igual mayor menor distinto", `${one} == 0`);
  value("decidir", "and", "y las dos", "VERDADERO Y VERDADERO");
  value("decidir", "or", "o alguna", "VERDADERO O VERDADERO");
  value("decidir", "not", "no lo contrario", "NO VERDADERO");
  value("decidir", "true", "verdadero", "VERDADERO");
  value("decidir", "false", "falso", "FALSO");

  code("repetir", "for", "para contar repetir", "PARA i <- 1 HASTA 10 HACER\nFIN PARA");
  code("repetir", "while", "mientras repetir", `MIENTRAS ${one} < 10 HACER\nFIN MIENTRAS`);

  code("datos", "keep", "guardar variable nueva", `${fresh("dato")} <- 0`);
  code("datos", "change", "cambiar sumar variable", `${one} <- ${one} + 1`);
  for (const name of plain) value("datos", `variable:${name}`, `variable ${name}`, name);
  value("datos", "list", "lista", "[1, 2, 3]");
  value("datos", "item", "elemento de una lista", `${one}[1]`);
  value("datos", "length", "longitud cuántos hay en una lista", `LONGITUD(${one})`);
  code("datos", "append", "agregar a una lista", `AGREGAR(${one}, 0)`);
  code("datos", "insert", "insertar en una lista", `INSERTAR(${one}, 1, 0)`);
  add("datos", "take-item", "quitar de una lista", { code: `QUITAR(${one}, 1)`, value: `QUITAR(${one}, 1)` });
  value("datos", "json", "json datos con nombre", '{ "nombre": "Ana", "edad": 7 }');
  value("datos", "json-field", "dato de un json", `${one}.nombre`);
  value("datos", "has", "tiene un dato", `TIENE(${one}, "nombre")`);
  value("datos", "keys", "claves nombres de los datos", `CLAVES(${one})`);
  value("datos", "map", "mapa", "MAPA()");
  code("datos", "map-put", "poner en un mapa", `PONER(${one}, "clave", 0)`);
  value("datos", "map-get", "obtener de un mapa", `OBTENER(${one}, "clave")`);
  value("datos", "stack", "pila", "PILA()");
  code("datos", "stack-put", "apilar", `APILAR(${one}, 0)`);
  value("datos", "stack-take", "desapilar", `DESAPILAR(${one})`);
  value("datos", "queue", "cola", "COLA()");
  code("datos", "queue-put", "encolar", `ENCOLAR(${one}, 0)`);
  value("datos", "queue-take", "desencolar", `DESENCOLAR(${one})`);
  code("datos", "always", "siempre fórmula", `SIEMPRE ${fresh("doble")} = ${one} * 2`);
  code("datos", "table", "tabla", `TABLA ${fresh("tabla")}: nombre, edad\n  "Ana", 7\nFIN TABLA`);
  code("datos", "table-row", "fila de una tabla", '"Ana", 7', "row");
  code("datos", "query", "mostrar columnas de una tabla", "MOSTRAR nombre DE tabla DONDE edad > 5");

  code("funciones", "function", "función nueva", `FUNCION ${fresh("saludar")}(nombre)\n  RETORNAR "Hola, " + nombre\nFIN FUNCION`, "definition");
  code("funciones", "return", "retornar devolver", "RETORNAR 0", "return");
  for (const [name, { params, answers }] of functions) {
    const call = `${name}(${params.map(() => "0").join(", ")})`;
    add("funciones", `call:${name}`, `${name} ${params.join(" ")}`, { code: call, ...(answers && { value: call }) });
  }
  value("funciones", "lambda", "función corta sin nombre", "(x) -> x + 1");
  value("funciones", "filter", "filtrar una lista", `FILTRAR(${one}, (x) -> x > 1)`);
  value("funciones", "transform", "transformar una lista", `TRANSFORMAR(${one}, (x) -> x + 1)`);
  code("funciones", "class", "clase nueva", `CLASE ${fresh("Perro")}\n  CONSTRUIR(nombre)\n    ESTE.nombre <- nombre\n  FIN CONSTRUIR\nFIN CLASE`, "definition");
  code("funciones", "object", "objeto único", `OBJETO ${fresh("juego")}\n  puntos <- 0\nFIN OBJETO`, "definition");
  code("funciones", "contract", "contrato", `CONTRATO ${fresh("Volador")}\n  ACCION volar()\nFIN CONTRATO`, "definition");
  code("funciones", "signature", "acción de un contrato", "ACCION volar()", "signature");
  code("funciones", "action", "acción de una clase", "ACCION saludar()\nFIN ACCION", "member");
  code("funciones", "data", "dato de una clase privado", "PRIVADO vidas <- 3", "member");
  value("funciones", "self", "este objeto", "ESTE.nombre");
  for (const [name, { params, actions }] of classes) {
    value("funciones", `new:${name}`, `nuevo ${name}`, `NUEVO ${name}(${params.map(() => "0").join(", ")})`);
    for (const [action, takes] of actions) {
      const call = `${one}.${action}(${takes.map(() => "0").join(", ")})`;
      add("funciones", `action:${name}.${action}`, `${name} ${action}`, { code: call, value: call });
    }
  }

  code("cuentas", "print", "escribir mostrar", 'ESCRIBIR "Hola"');
  if (!imports.has("pantalla")) code("cuentas", "read", "leer pedir un dato", `LEER ${one}`);
  value("cuentas", "text", "texto", '"Hola"');
  value("cuentas", "number", "número", "0");
  value("cuentas", "join", "juntar textos", '"Hola, " + "Ana"');
  value("cuentas", "plus", "sumar más", "1 + 1");
  value("cuentas", "subtract", "restar menos", "1 - 1");
  value("cuentas", "multiply", "multiplicar por", "2 * 2");
  value("cuentas", "divide", "dividir", "6 / 2");
  value("cuentas", "rest", "resto de dividir mod", "7 MOD 2");
  value("cuentas", "whole", "división entera div", "7 DIV 2");

  add("script", "script", "script pseudocódigo suelto texto", { code: "", goes: "any" });
  code("script", "comment", "comentario nota", "// Una nota", "any");
  if (!blocksOf(text, scripts).some(({ kind }) => kind === "start")) code("script", "start", "inicio fin", "INICIO\nFIN", "definition");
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
  const known = new Map<string, string>([["ventana", "Ventana"], ["boton", "Boton"], ["hoja", "Lienzo"], ["campo", "Campo"], ...pieces]);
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
      ? `FUNCION zz${at}(evento)\nFIN FUNCION\n${listens.piece || "boton"}.cuando("${listens.event}", zz${at})`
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
