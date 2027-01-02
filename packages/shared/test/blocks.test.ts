import { describe, expect, it } from "vitest";
import { LEARN_PATH } from "../../content/dist/index.js";
import { WINDOWS } from "../../../scripts/playground/windows.js";
import { allBlocks, blocksOf, slotsOf, textOf, type Block, type Slot } from "../src/blocks/index.js";
import { namesOf, readProblem } from "../src/blocks/tree.js";
import { ACTIONS, ATTRIBUTES, BUILTIN_WORDS, EVENTS, MODULES } from "../src/blocks/words.js";
import { MODULE_CATALOG, openProgram, tracePseudocode } from "../src/index.js";
import { BUILTINS } from "../src/pseudocode/builtins.js";
import { readRows } from "../src/pseudocode/lexer.js";
import { parse } from "../src/pseudocode/parser.js";
import { PIECES } from "../src/pseudocode/window.js";

/** Every piece of pseudocode of the course that the language can read, and the windows of the playground. */
export function programs(): string[] {
  const found = new Set<string>(WINDOWS.map(({ code }) => code));
  const visit = (value: unknown, key = "") => {
    if (Array.isArray(value)) {
      const isCode = ["code", "solution", "starter"].includes(key) && value.every((line) => typeof line === "string");
      if (isCode && !readProblem(value.join("\n"))) found.add(value.join("\n"));
      if (!isCode) value.forEach((item) => visit(item));
    } else if (value && typeof value === "object") for (const [name, item] of Object.entries(value)) visit(item, name);
  };
  visit(LEARN_PATH);
  return [...found];
}

const ALL = programs();
const shape = (blocks: readonly Block[]): string[] => allBlocks(blocks).map(({ kind }) => kind);
const kinds = (text: string) => shape(blocksOf(text));
/** The words of a header, with its slots between brackets. */
const said = ({ parts }: Pick<Block, "parts">): string =>
  parts.map((part) => (typeof part === "string" ? part : `${part.label ? `${part.label} ` : ""}[${part.value.parts.length > 0 ? said(part.value) : part.value.text}]`)).join(" ");
const shy = WINDOWS.find(({ id }) => id === "window-shy")!.code;

describe("blocks of a text", () => {
  it("covers the whole course and the playground", () => {
    expect(ALL.length).toBeGreaterThan(600);
  });

  it("gives back every program letter by letter", () => {
    for (const text of ALL) {
      expect(textOf(blocksOf(text))).toBe(text);
      const strange = `\r\n${text.replace(/\n/g, "  // ñ\r\n\r\n\t")}\r\n`;
      expect(textOf(blocksOf(strange))).toBe(strange);
    }
  });

  it("shows every program that reads without any script nor unknown header", () => {
    for (const text of ALL) {
      if (kinds(text)[0] === "logic") continue;
      expect(kinds(text).filter((kind) => kind === "script" || kind === "unknown"), text).toEqual([]);
    }
  });

  it("knows exactly where each slot starts and ends", () => {
    const plain = (key: string, value: any) => {
      if (key === "line") return 0;
      if (value instanceof Map || value instanceof Set) return [...value];
      // `(a[1])[2]` is `a[1][2]`.
      const { base } = value?.kind === "path" ? value : {};
      return base?.kind === "path" ? { ...value, base: base.base, links: [...base.links, ...value.links] } : value;
    };
    const tree = (text: string) => JSON.stringify(parse(readRows(text.split("\n")), true), plain);
    let checked = 0;
    for (const text of ALL) {
      if (kinds(text)[0] === "logic") continue;
      const expected = tree(text);
      const lines = text.split("\n");
      for (const block of allBlocks(blocksOf(text))) {
        for (const { line, start, end, takes } of slotsOf(block.parts, true)) {
          if (takes !== "value" && takes !== "condition") continue;
          const source = lines[line - 1]!;
          const wrapped = `${source.slice(0, start)}(${source.slice(start, end)})${source.slice(end)}`;
          expect(tree(lines.with(line - 1, wrapped).join("\n")), wrapped).toBe(expected);
          checked += 1;
        }
      }
    }
    expect(checked).toBeGreaterThan(3000);
  }, 60_000);

  it("turns only the wrong lines into a script", () => {
    const text = 'INICIO\n  x <- 1\n  esto no es nada\n  ni esto\n  SI x == 1 ENTONCES\n    ESCRIBIR "sí"\n  FIN SI\nFIN';
    const [start] = blocksOf(text);
    expect(start!.bodies[0]!.blocks.map(({ kind }) => kind)).toEqual(["assign", "script", "if"]);
    const script = start!.bodies[0]!.blocks[1]!;
    expect([script.head, script.line, script.lines]).toEqual(["  esto no es nada\n  ni esto\n", 3, 2]);
    expect(script.wrong).toContain("No conozco la instrucción");
    expect(textOf(blocksOf(text))).toBe(text);
  });

  it.each([
    ["a block without its end", "SI x ENTONCES\n  ESCRIBIR 1", ["script", "print"]],
    ["an end of nothing", "ESCRIBIR 1\nFIN PARA", ["print", "script"]],
    ["another end inside", "MIENTRAS a HACER\n  SI b ENTONCES\n    c <- 1\nFIN MIENTRAS", ["while", "script", "assign"]],
    ["a function that starts before the other ends", "FUNCION a()\nFUNCION b()\n  RETORNAR 1\nFIN FUNCION", ["script", "function", "return"]],
    ["a wrong header", "SI x = 1 ENTONCES\n  ESCRIBIR 1\nFIN SI", ["script", "print", "script"]],
    ["a text without its end", 'ESCRIBIR "a\nESCRIBIR 1', ["script", "print"]]
  ])("keeps the rest as blocks with %s", (_, text, expected) => {
    expect(kinds(text)).toEqual(expected);
    expect(textOf(blocksOf(text))).toBe(text);
  });

  it("reads thousands of blocks without an end at once", () => {
    const text = Array.from({ length: 200 }, () => "SI x ENTONCES").join("\n");
    expect(kinds(text)).toEqual(["script"]);
  });

  it("keeps comments and empty lines as they are", () => {
    const text = "// Primero\n\nx <- 1   // uno\n";
    const [comment, gap, assign, last] = blocksOf(text);
    expect([comment!.kind, gap!.kind, assign!.note, last!.kind]).toEqual(["comment", "blank", "uno", "blank"]);
    expect(said(comment!)).toBe("[Primero]");
  });

  it("shows as a script the lines that are asked for", () => {
    const text = "x <- 1\nSI x == 1 ENTONCES\n  x <- 2\nFIN SI\ny <- 3";
    const blocks = blocksOf(text, [{ from: 2, to: 4 }]);
    expect(blocks.map(({ kind, pinned }) => [kind, pinned ?? false])).toEqual([["assign", false], ["script", true], ["assign", false]]);
    expect(textOf(blocks)).toBe(text);
  });

  it("shows facts and rules whole, as a script", () => {
    expect(kinds("madre(Ana, Luz)\n¿madre(X, Luz)?")).toEqual(["logic"]);
  });
});

describe("slots", () => {
  const first = (text: string) => blocksOf(text)[0]!;
  it.each([
    ["x <- 1 + y * 2", "guardar en [x] ← [[1] [+] [[y] [*] [2]]]"],
    ['ESCRIBIR "Hola", nombre', "ESCRIBIR [Hola] [nombre]"],
    ["PARA i <- 1 HASTA 10 PASO 2 HACER\nFIN PARA", "PARA [i] desde [1] HASTA [10] PASO [2] HACER"],
    ["SI NO (a Y b) ENTONCES\nFIN SI", "SI [NO [[a] [Y] [b]]] ENTONCES"],
    ["SI x <-5 ENTONCES\nFIN SI", "SI [[x] [<] [-5]] ENTONCES"],
    ["juego.tabla[i] <- { \"a\": 1 }", "guardar en [[[juego] . [tabla]] [ [i] ]] ← [{ [a] : [1] }]"],
    ["PONER(m, 1, 2)", "PONER en [m] la clave [1] el valor [2]"],
    ["FUNCION f(a, b) USA c\nFIN FUNCION", "FUNCION [f] ( [a] [b] ) USA [c]"],
    ["l <- FILTRAR(n, (x) -> x > 1)", "guardar en [l] ← [FILTRAR de [n] con la función [( x ) → [[x] [>] [1]]]]"],
    ["x <-azar.entre(1, 6)", "guardar en [x] ← [azar entre de [1] a [6]]"]
  ])("of %s", (text, expected) => {
    const block = first(text);
    const words = said(block).replace(/\s+/g, " ");
    expect(words).toBe(expected);
  });

  it("names the slots of a call as the function names its data, also when it is inside a script", () => {
    const text = "FUNCION pista(numero, secreto)\n  RETORNAR numero\nFIN FUNCION\nx <- pista(1, 2)";
    for (const scripts of [[], [{ from: 1, to: 3 }]]) {
      const value = slotsOf(blocksOf(text, scripts).at(-1)!.parts)[1]!.value;
      expect([value.kind, value.family]).toEqual(["call", "funciones"]);
      expect(slotsOf(value.parts).map(({ label }) => label)).toEqual(["numero", "secreto"]);
    }
  });

  it("says that a condition only takes what is true or false", () => {
    const [slot] = slotsOf(first("SI x > 1 ENTONCES\nFIN SI").parts);
    expect([slot!.takes, slot!.value.gives, slot!.value.family]).toEqual(["condition", "condition", "decidir"]);
  });

  it("offers the names of colours, pieces and attributes", () => {
    const text = 'b <- NUEVO pantalla.Boton("a")\nb.color <- "rojo"';
    const [, set] = blocksOf(text);
    const [place, colour] = slotsOf(set!.parts) as [Slot, Slot];
    expect(colour.options).toContain('"violeta"');
    const [piece, attribute] = slotsOf(place.value.parts) as [Slot, Slot];
    expect(piece.options).toEqual(["b"]);
    expect(attribute.options).toEqual(["texto", "color", "visible", "x", "y", "ancho", "alto"]);
  });
});

describe("the block of a listener", () => {
  it("joins the function and the line that registers it", () => {
    const blocks = blocksOf(shy);
    const listeners = blocks.filter(({ kind }) => kind === "listener");
    expect(listeners.map(said)).toEqual([
      "Cuando [acercar] [timido] hacer [escapar]",
      "Cuando [tocar] [timido] hacer [atrapado]"
    ]);
    expect(listeners[0]!.uses).toEqual(["timido", "ventana"]);
    expect(blocks.filter(({ kind }) => kind === "listen").map(({ within }) => within)).toEqual(listeners.map(({ path }) => path));
    expect(textOf(blocks)).toBe(shy);
  });

  it("offers inside only what its event brings", () => {
    const inside = blocksOf(shy).filter(({ kind }) => kind === "listener")[1]!.bodies[0]!.blocks[0]!;
    const all = slotsOf(inside.parts, true);
    const event = all.find(({ value }) => value.kind === "event")!.value;
    expect(event.family).toBe("dispositivo");
    expect(slotsOf(event.parts)[1]!.options).toEqual(["x", "y", "pieza"]);
    const typed = blocksOf(shy.replace('"tocar"', '"escribir"'));
    const later = slotsOf(typed.filter(({ kind }) => kind === "listener")[1]!.bodies[0]!.blocks[0]!.parts, true);
    const field = later.find(({ value }) => value.kind === "event")!.value;
    expect(slotsOf(field.parts)[1]).toMatchObject({ options: ["valor", "pieza"], strange: true });
  });

  it("is two blocks when the function has another use", () => {
    const line = 'timido.cuando("tocar", atrapado)';
    const separate = (text: string) => {
      const found = allBlocks(blocksOf(text));
      expect(found.filter(({ kind }) => kind === "listener")).toHaveLength(1);
      expect(found.filter(({ kind, within }) => kind === "listen" && !within).length).toBeGreaterThan(0);
      expect(textOf(blocksOf(text))).toBe(text);
    };
    separate(shy.replace(line, `${line}\naviso.cuando("tocar", atrapado)`));
    separate(shy.replace(line, `${line}\natrapado(1)`));
    separate(shy.replace(line, `SI 1 == 1 ENTONCES\n  ${line}\nFIN SI`));
    separate(shy.replace("atrapado(evento)", "atrapado()"));
    separate(shy.replace(line, 'timido.cuando("to" + "car", atrapado)'));
  });

  it("stays one block when it is taken out with olvidar", () => {
    const text = shy.replace("ventana.abrir()", 'timido.olvidar("tocar", atrapado)\nventana.abrir()');
    expect(blocksOf(text).filter(({ kind }) => kind === "listener")).toHaveLength(2);
  });
});

describe("what a program needs", () => {
  it("says which module is missing and never adds it", () => {
    const text = 'b <- NUEVO pantalla.Boton("a")\nx <- azar.entre(1, 2)\nz <- 1';
    expect(blocksOf(text).map(({ needs }) => needs)).toEqual(["pantalla", "azar", undefined]);
    expect(blocksOf(`IMPORTAR pantalla\nIMPORTAR azar\n${text}`).every(({ needs }) => !needs)).toBe(true);
    expect(blocksOf("azar <- MAPA()\nx <- azar.total")[1]!.needs).toBeUndefined();
  });

  it("finds the names that can be used", () => {
    const names = namesOf(shy);
    expect([...names.pieces]).toEqual([["ventana", "Ventana"], ["aviso", "Texto"], ["timido", "Boton"]]);
    expect([...names.functions.keys()]).toEqual(["escapar", "atrapado"]);
    expect([...names.shared]).toEqual(["ventana", "aviso", "timido"]);
    const text = "CLASE Perro\n  CONSTRUIR(nombre)\n  FIN CONSTRUIR\n  ACCION ladrar(veces)\n  FIN ACCION\nFIN CLASE";
    expect(namesOf(text).classes.get("Perro")).toEqual({ params: ["nombre"], actions: new Map([["ladrar", ["veces"]]]) });
  });
});

describe("the catalog of words", () => {
  const device = { now: () => new Date(), random: () => 0, size: () => ({ width: 9, height: 9 }), position: () => ({ x: 0, y: 0 }) };
  const open = (line: string, kind: string) =>
    openProgram(["IMPORTAR pantalla", "IMPORTAR azar", "IMPORTAR reloj", "IMPORTAR json", "IMPORTAR numeros", `v <- NUEVO pantalla.Ventana("v")`, "v.abrir()", `p <- NUEVO pantalla.${kind}("p")`, "FUNCION f(e)", "FIN FUNCION", line], device).error;

  it("is the one of the engine", () => {
    expect([...BUILTIN_WORDS.keys()]).toEqual([...BUILTINS.keys()]);
    for (const [name, { slots }] of BUILTIN_WORDS) expect(slots.length, name).toBe(BUILTINS.get(name)!.max ?? BUILTINS.get(name)!.min);
    for (const kind of PIECES) {
      for (const [event, { of }] of EVENTS) expect(!open(`p.cuando("${event}", f)`, kind), `${kind} ${event}`).toBe(of.includes(kind));
      for (const [name, { of }] of ATTRIBUTES) expect(!open(`ESCRIBIR p.${name}`, kind), `${kind} ${name}`).toBe(of.includes(kind));
      for (const [name, { of, slots }] of ACTIONS) {
        const args = slots.map((slot) => (slot === "color" ? '"rojo"' : slot === "evento" ? '"tocar"' : slot === "pieza" ? "p" : /llamar|función/.test(slot) ? "f" : "1"));
        const code = open(`p.${name}(${args.join(", ")})`, kind)?.code;
        expect(code !== "member-unknown" && code !== "data-count", `${kind} ${name} ${code}`).toBe(of.includes(kind));
      }
    }
    expect([...MODULES].map(([name, functions]) => [name, [...functions.keys()]])).toEqual(MODULE_CATALOG.map(({ name, functions }) => [name, functions.map((one) => one.name)]));
    for (const [module, functions] of MODULES) {
      for (const [name, { slots }] of functions) {
        expect(open(`ESCRIBIR ${module}.${name}(${slots.map(([, sample]) => sample).join(", ")})`, "Texto")).toBeUndefined();
      }
    }
  });

  it("gives each event the data that the engine sends", () => {
    for (const [event, { of, data }] of EVENTS) {
      const kind = of[0]!;
      const code = ["IMPORTAR pantalla", "IMPORTAR json", 'v <- NUEVO pantalla.Ventana("v")', ...(kind === "Ventana" ? ["p <- v"] : [`p <- NUEVO pantalla.${kind}("p")`, "v.agregar(p)"]), "FUNCION f(e)", "  ESCRIBIR json.claves(e)", "FIN FUNCION", `p.cuando("${event}", f)`, "v.abrir()"];
      const session = openProgram(code, device);
      const piece = kind === "Ventana" ? session.view.id : session.view.pieces[0]!.id;
      const sent = { tocar: "touch", acercar: "near", arrastrar: "drag", escribir: "write", tecla: "key", redimensionar: "resize", segundo: "second" }[event]!;
      session.send({ type: sent, piece, x: 1, y: 1, value: "a", key: "a" } as never);
      expect([session.error, session.output.length], event).toEqual([undefined, 1]);
      for (const name of data) expect(session.output[0], event).toContain(name);
    }
  });

  it("runs the same through the blocks", () => {
    for (const text of ALL) {
      const run = (code: string) => tracePseudocode(code.split("\n"), ["3", "2", "1"], { fragment: true, device });
      expect(run(textOf(blocksOf(text))).output).toEqual(run(text).output);
    }
  });
});
