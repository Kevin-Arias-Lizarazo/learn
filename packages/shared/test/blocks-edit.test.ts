import { describe, expect, it } from "vitest";
import { LEARN_PATH } from "../../content/dist/index.js";
import { WINDOWS } from "../../../scripts/playground/windows.js";
import {
  allBlocks,
  blockAt,
  blocksOf,
  carry,
  catalogOf,
  change,
  drop,
  previewsOf,
  duplicate,
  fits,
  fitsSlot,
  grow,
  historyOf,
  importModule,
  insert,
  listen,
  move,
  otherwise,
  record,
  redo,
  remove,
  rewrite,
  slotsOf,
  startOf,
  take,
  textOf,
  toBlocks,
  toScript,
  typed,
  undo,
  wrap,
  type Edition,
  type Place
} from "../src/blocks/index.js";
import { readProblem } from "../src/blocks/tree.js";
import { openProgram, tracePseudocode } from "../src/index.js";

const shy = WINDOWS.find(({ id }) => id === "window-shy")!.code;
const top = (at: number): Place => ({ body: "", at });
const lines = (...all: string[]) => all.join("\n");
const program = lines("INICIO", "  x <- 1 // uno", "  SI x == 1 ENTONCES", '    ESCRIBIR  "sí"', "  FIN SI", "  ESCRIBIR x", "FIN");
/** The path of the first block of a kind, and of the one after it. */
const pathOf = (text: string, kind: string, at = 0) => allBlocks(blocksOf(text)).filter((block) => block.kind === kind)[at]!.path;
const isRefused = (before: Edition, after: Edition) => {
  expect(after.problem).toBeTruthy();
  expect(after.text).toBe(before.text);
};

describe("editions of blocks", () => {
  it("inserts with the spaces of its place and selects what is new", () => {
    const start = startOf(program);
    const inside = insert(start, { body: "0/0/1/0", at: 1 }, "ESCRIBIR 2");
    expect(inside.text).toBe(program.replace('"sí"', '"sí"\n    ESCRIBIR 2'));
    expect(inside.selected).toBe("0/0/1/0/1");
    const loop = insert(start, { body: "0/0", at: 0 }, "MIENTRAS x < 3 HACER\nFIN MIENTRAS");
    expect(loop.text).toBe(program.replace("INICIO", "INICIO\n  MIENTRAS x < 3 HACER\n  FIN MIENTRAS"));
    const empty = insert(loop, { body: "0/0/0/0", at: 0 }, "x <- x + 1");
    expect(empty.text).toContain("HACER\n    x <- x + 1\n  FIN MIENTRAS");
    expect(insert(startOf(""), top(0), "x <- 1").text).toBe("x <- 1");
  });

  it("keeps the end of the lines of the program", () => {
    expect(insert(startOf("x <- 1\r\ny <- 2"), top(2), "z <- 3").text).toBe("x <- 1\r\ny <- 2\r\nz <- 3");
    expect(insert(startOf("x <- 1\r\ny <- 2\r\n"), top(1), "z <- 3").text).toBe("x <- 1\r\nz <- 3\r\ny <- 2\r\n");
  });

  it("moves a block with all it has inside", () => {
    const start = startOf(program);
    const moved = move(start, "0/0/1", { body: "0/0", at: 0 });
    expect(moved.text).toBe(lines("INICIO", "  SI x == 1 ENTONCES", '    ESCRIBIR  "sí"', "  FIN SI", "  x <- 1 // uno", "  ESCRIBIR x", "FIN"));
    expect(moved.selected).toBe("0/0/0");
    expect(move(start, "0/0/2", { body: "0/0/1/0", at: 1 }).text).toContain('"sí"\n    ESCRIBIR x\n  FIN SI');
    expect(move(start, "0/0/1", { body: "0/0/1/0", at: 0 }).text).toBe(program);
    expect(move(start, "0/0/1", { body: "0/0", at: 2 }).text).toBe(program);
  });

  it("removes and duplicates", () => {
    const start = startOf(program);
    expect(remove(start, "0/0/1").text).toBe(lines("INICIO", "  x <- 1 // uno", "  ESCRIBIR x", "FIN"));
    expect(remove(start, "0/0/1").selected).toBe("0/0/1");
    const twice = duplicate(start, "0/0/0");
    expect([twice.text, twice.selected]).toEqual([program.replace("// uno", "// uno\n  x <- 1 // uno"), "0/0/1"]);
    const functions = duplicate(startOf("FUNCION f(a)\n  RETORNAR f(a)\nFIN FUNCION"), "0").text;
    expect(functions).toBe("FUNCION f(a)\n  RETORNAR f(a)\nFIN FUNCION\nFUNCION f2(a)\n  RETORNAR f2(a)\nFIN FUNCION");
    expect(duplicate(startOf(shy), pathOf(shy, "make", 2)).text).toContain('timido2 <- NUEVO pantalla.Boton({ "texto": "Acá"');
  });

  it("changes a field and nothing else of its line", () => {
    const start = startOf(program);
    expect(change(start, "0/0/0", "1", "x + 2").text).toBe(program.replace("x <- 1 //", "x <- x + 2 //"));
    expect(change(start, "0/0/1", "0.1", "!=").text).toBe(program.replace("==", "!="));
    expect(change(start, "0/0/1/0/0", "0", '"no"').text).toBe(program.replace('"sí"', '"no"'));
    expect(change(startOf("x <- 2 * y"), "0", "1.2", "a + b").text).toBe("x <- 2 * (a + b)");
    expect(change(startOf("x <- 2 * (a + b)"), "0", "1.2", "7").text).toBe("x <- 2 * 7");
    expect(change(startOf("// hola"), "0", "0", "chau").text).toBe("// chau");
  });

  it("refuses what the language does not read, and says why", () => {
    const start = startOf(program);
    for (const [path, slot, text] of [["0/0/0", "1", "1 +"], ["0/0/0", "0", "SI"], ["0/0/0", "1", "2\nFIN"], ["0/0/1", "0.0", ""]] as const) {
      isRefused(start, change(start, path, slot, text));
    }
    isRefused(start, move(start, "0/0/1", top(0)));
    isRefused(start, insert(start, { body: "0/0", at: 0 }, "RETORNAR 1"));
    isRefused(startOf(shy), insert(startOf(shy), top(5), "IMPORTAR reloj"));
    isRefused(startOf(shy), insert(startOf(shy), top(0), "x <- 1"));
  });

  it("takes a value out of a slot and carries it to another", () => {
    const start = startOf("x <- 1 + y\nSI x > 2 ENTONCES\nFIN SI");
    expect(take(start, "0", "1").text).toContain("x <- 0\n");
    expect(take(start, "1", "0").text).toContain("SI VERDADERO ENTONCES");
    expect(take(startOf('ESCRIBIR "a"'), "0", "0").text).toBe('ESCRIBIR ""');
    expect(carry(start, { path: "0", slot: "1" }, { path: "1", slot: "0.1" }).text).toBe(start.text);
    expect(carry(start, { path: "0", slot: "1" }, { path: "1", slot: "0.2" }).text).toBe("x <- 0\nSI x > (1 + y) ENTONCES\nFIN SI");
    const same = startOf("ESCRIBIR 1 + 2, 3");
    expect(carry(same, { path: "0", slot: "0" }, { path: "0", slot: "1" }).text).toBe("ESCRIBIR 0, 1 + 2");
    isRefused(same, carry(same, { path: "0", slot: "0" }, { path: "0", slot: "0.0" }));
  });

  it("adds and takes out one more of something", () => {
    const start = startOf('l <- [1, 2]\nd <- {}\nESCRIBIR 1\nFUNCION f(a)\nFIN FUNCION');
    expect(grow(start, "0", "1").text).toContain("[1, 2, 0]");
    expect(drop(start, "0", "1.0").text).toContain("[2]");
    expect(drop(start, "0", "1.1").text).toContain("[1]");
    expect(grow(start, "1", "1").text).toContain('{"dato": 0}');
    expect(grow(grow(start, "1", "1"), "1", "1").text).toContain('{"dato": 0, "dato2": 0}');
    expect(drop(grow(start, "1", "1"), "1", "1.1").text).toBe(start.text);
    expect(grow(start, "2").text).toContain("ESCRIBIR 1, 0");
    expect(grow(start, "3").text).toContain("f(a, dato)");
    expect(drop(start, "3", "1").text).toContain("f()");
  });

  it("puts a block inside another and gives a SI its other half", () => {
    const start = startOf(program);
    expect(wrap(start, "0/0/2", "SI VERDADERO ENTONCES\nFIN SI").text).toBe(
      program.replace("  ESCRIBIR x", "  SI VERDADERO ENTONCES\n    ESCRIBIR x\n  FIN SI")
    );
    const both = otherwise(start, "0/0/1");
    expect(both.text).toContain('"sí"\n  SI NO\n  FIN SI');
    expect(otherwise(both, "0/0/1").text).toBe(program);
    const filled = insert(both, { body: "0/0/1/1", at: 0 }, "x <- 2");
    isRefused(filled, otherwise(filled, "0/0/1"));
  });

  it("turns blocks into a script and back without touching the text", () => {
    const script = toScript(startOf(program), "0/0/1");
    expect(script.text).toBe(program);
    expect(blockAt(blocksOf(script.text, script.scripts), "0/0/1")).toMatchObject({ kind: "script", pinned: true, lines: 3 });
    const later = insert(script, { body: "0/0", at: 0 }, "y <- 1");
    expect(blockAt(blocksOf(later.text, later.scripts), "0/0/2")).toMatchObject({ kind: "script", lines: 3 });
    const written = rewrite(script, "0/0/1", "  x <- 2\n  x <- 3\n  esto no");
    expect(written.text).toBe(lines("INICIO", "  x <- 1 // uno", "  x <- 2", "  x <- 3", "  esto no", "  ESCRIBIR x", "FIN"));
    const back = toBlocks(written, "0/0/1");
    expect([back.text, back.scripts]).toEqual([written.text, []]);
    expect(blockAt(blocksOf(back.text), "0")!.kind).toBe("start");
    expect(allBlocks(blocksOf(back.text)).filter(({ kind }) => kind === "script")).toHaveLength(1);
  });

  it("keeps the scripts in their place when the text is written by hand", () => {
    const script = toScript(startOf(program), "0/0/1");
    expect(typed(script, `// arriba\n${program}`).scripts).toEqual([{ from: 4, to: 6 }]);
    expect(typed(script, program.replace("ESCRIBIR x", "ESCRIBIR 9")).scripts).toEqual([{ from: 3, to: 5 }]);
    expect(typed(script, program.replace('"sí"', '"sí"\n    x <- 5')).scripts).toEqual([{ from: 3, to: 6 }]);
    expect(typed(script, "").scripts).toEqual([]);
  });

  it("changes the name of a function and of a piece everywhere", () => {
    const start = startOf(shy);
    expect(change(start, pathOf(shy, "make", 2), "0", "boton").text).toBe(shy.replaceAll("timido", "boton"));
    expect(change(start, pathOf(shy, "listener"), "2", "huir").text).toBe(shy.replaceAll("escapar", "huir"));
    const param = startOf("FUNCION f(a)\n  RETORNAR a + 1\nFIN FUNCION\na <- f(2)");
    expect(change(param, "0", "1", "b").text).toBe("FUNCION f(b)\n  RETORNAR b + 1\nFIN FUNCION\na <- f(2)");
    isRefused(start, change(start, pathOf(shy, "listener"), "2", "atrapado"));
  });

  it("adds a module only when it is asked for", () => {
    const start = insert(startOf("// Mi programa\nx <- 1"), top(2), 'b <- NUEVO pantalla.Boton("a")');
    expect(start.text).not.toContain("IMPORTAR");
    expect(blockAt(blocksOf(start.text), "2")!.needs).toBe("pantalla");
    const done = importModule(start, "pantalla");
    expect(done.text).toBe('// Mi programa\nIMPORTAR pantalla\nx <- 1\nb <- NUEVO pantalla.Boton("a")');
    expect(importModule(done, "azar").text).toContain("IMPORTAR pantalla\nIMPORTAR azar\n");
  });
});

describe("the block of a listener", () => {
  const start = startOf(shy);
  const body = `${pathOf(shy, "listener", 1)}/0`;

  it("writes the function and the line that registers it", () => {
    const made = listen(start, top(blocksOf(shy).findIndex(({ kind }) => kind === "listener")), "timido", "arrastrar");
    expect(made.text).toContain("FUNCION al_arrastrar_timido(evento)\nFIN FUNCION\n");
    expect(made.text).toContain('timido.cuando("tocar", atrapado)\ntimido.cuando("arrastrar", al_arrastrar_timido)\nventana.abrir()');
    const block = blockAt(blocksOf(made.text), made.selected!)!;
    expect(block.kind).toBe("listener");
    expect(readProblem(made.text)).toBeUndefined();
    const again = listen(made, top(8), "timido", "arrastrar");
    expect(again.text).toContain("al_arrastrar_timido2(evento)");
  });

  it("registers after the piece is made and before the window opens", () => {
    const text = 'IMPORTAR pantalla\nv <- NUEVO pantalla.Ventana("v")\nb <- NUEVO pantalla.Boton("b")\nv.agregar(b)\nv.abrir()';
    const made = listen(startOf(text), top(1), "b", "tocar");
    expect(made.text.indexOf("b.cuando")).toBeGreaterThan(made.text.indexOf("b <-"));
    expect(made.text.indexOf("b.cuando")).toBeLessThan(made.text.indexOf("v.abrir"));
    const inside = insert(made, { body: `${made.selected}/0`, at: 0 }, 'b.texto <- "¡Ay!"');
    expect(inside.text).toContain("(evento) USA b\n");
    const session = openProgram(inside.text.split("\n"), { now: () => new Date(), random: () => 0, size: () => ({ width: 1, height: 1 }), position: () => ({ x: 0, y: 0 }) });
    session.send({ type: "touch", piece: session.view.pieces[0]!.id, x: 1, y: 1 });
    expect([session.error, session.view.pieces[0]!.text]).toEqual([undefined, "¡Ay!"]);
  });

  it("keeps USA right as pieces and variables come and go", () => {
    const more = insert(start, { body, at: 1 }, "timido.mover(evento.x, ventana.alto)");
    expect(more.text).toContain("FUNCION atrapado(evento) USA aviso, timido, ventana\n");
    const back = remove(more, `${body}/1`);
    expect(back.text).toBe(shy);
    expect(remove(back, `${body}/0`).text).toContain("FUNCION atrapado(evento)\nFIN");
    const moved = move(start, `${body}/0`, { body: `${pathOf(shy, "listener")}/0`, at: 0 });
    expect(moved.text).toContain("escapar(evento) USA timido, ventana, aviso\n");
    expect(moved.text).toContain("atrapado(evento)\nFIN");
  });

  it("never adds to USA what the function keeps for itself", () => {
    const own = shy.replace("aviso <- NUEVO", "x <- 0\naviso <- NUEVO");
    const more = insert(startOf(own), { body: `${pathOf(own, "listener")}/0`, at: 3 }, 'timido.color <- "rojo"');
    expect(more.text).toContain("escapar(evento) USA timido, ventana\n");
  });

  it("changes the event and the piece in the line that registers it", () => {
    const path = pathOf(shy, "listener", 1);
    expect(change(start, path, "0", "arrastrar").text).toBe(shy.replace('"tocar"', '"arrastrar"'));
    expect(change(start, path, "1", "aviso").text).toBe(shy.replace('timido.cuando("tocar"', 'aviso.cuando("tocar"'));
    const key = change(change(start, path, "1", "ventana"), path, "0", "tecla");
    expect(change(key, path, "1", "timido").text).toBe(shy);
    const made = listen(start, top(8), "timido", "arrastrar");
    expect(change(made, made.selected!, "0", "tocar").text).toContain("FUNCION al_tocar_timido(evento)");
  });

  it("goes away with its line, and comes twice with two", () => {
    const path = pathOf(shy, "listener", 1);
    const gone = remove(start, path).text;
    expect(gone).not.toContain("atrapado");
    const twice = duplicate(start, path);
    expect(twice.text).toContain('timido.cuando("tocar", atrapado)\ntimido.cuando("tocar", atrapado2)\n');
    expect(blocksOf(twice.text).filter(({ kind }) => kind === "listener")).toHaveLength(3);
  });
});

describe("where things go", () => {
  it("knows it before trying", () => {
    const blocks = blocksOf(shy);
    expect(fits(blocks, top(0), "import")).toBe(true);
    expect(fits(blocks, top(5), "import")).toBe(false);
    expect(fits(blocks, top(1), "instruction")).toBe(false);
    expect(fits(blocks, top(5), "definition")).toBe(true);
    const inside = { body: `${pathOf(shy, "listener")}/0`, at: 0 };
    expect(["instruction", "return", "any", "definition", "member"].map((goes) => fits(blocks, inside, goes as never))).toEqual([true, true, true, false, false]);
    const started = blocksOf(program);
    expect([fits(started, top(0), "definition"), fits(started, top(1), "definition"), fits(started, top(0), "instruction")]).toEqual([true, false, false]);
    expect(fits(started, { body: "0/0", at: 0 }, "return")).toBe(false);
  });

  it("only lets a condition hold what can be true or false", () => {
    const [slot] = slotsOf(blocksOf("SI x ENTONCES\nFIN SI")[0]!.parts);
    const value = (text: string) => slotsOf(blocksOf(`x <- ${text}`)[0]!.parts)[1]!.value;
    expect(["1", '"a"', "[1]", "x > 1", "listo", "f()", "NO x"].map((text) => fitsSlot(slot!, value(text)))).toEqual([false, false, false, true, true, true, true]);
  });

  it("only lets the name of a piece go where a piece goes", () => {
    const [make, add, move] = ['b <- NUEVO pantalla.Boton("a")', "v.agregar(b)", "b.mover(1, 2)"];
    const all = blocksOf(lines(make!, 'v <- NUEVO pantalla.Ventana("v")', add!, move!));
    const [piece, x] = [slotsOf(all[2]!.parts)[1]!, slotsOf(all[3]!.parts)[1]!];
    const value = (text: string) => slotsOf(blocksOf(`x <- ${text}`)[0]!.parts)[1]!.value;
    expect(["1", '"a"', "b", "l[1]"].map((text) => fitsSlot(piece, value(text)))).toEqual([false, false, true, true]);
    expect(fitsSlot(x, value("1"))).toBe(true);
  });
});

describe("the palette", () => {
  it("has a block for each function and each class of the program", () => {
    const text = "FUNCION pista(numero, secreto)\n  RETORNAR numero\nFIN FUNCION\nCLASE Perro\n  CONSTRUIR(nombre)\n  FIN CONSTRUIR\n  ACCION ladrar(veces)\n  FIN ACCION\nFIN CLASE";
    const codes = catalogOf(startOf(text)).filter(({ family }) => family === "funciones").map(({ code, value }) => value ?? code);
    expect(codes).toEqual(expect.arrayContaining(["pista(0, 0)", "NUEVO Perro(0)"]));
    expect(codes.some((code) => code?.endsWith(".ladrar(0)"))).toBe(true);
    const script = { ...startOf(text), scripts: [{ from: 1, to: 3 }] };
    expect(catalogOf(script).some(({ value }) => value === "pista(0, 0)")).toBe(true);
  });

  it("offers inside a listener what its event brings", () => {
    const events = (event: string) => {
      const text = shy.replace('"tocar"', `"${event}"`);
      return catalogOf(startOf(text), `${pathOf(text, "listener", 1)}/0/0`).flatMap(({ value }) => (value?.startsWith("evento.") ? [value] : []));
    };
    expect(events("tocar")).toEqual(["evento.x", "evento.y", "evento.pieza"]);
    expect(events("escribir")).toEqual(["evento.valor", "evento.pieza"]);
    const first = "FUNCION f(evento)\nFIN FUNCION\nb.cuando(\"tocar\", f)";
    expect(catalogOf(startOf(first)).some(({ value }) => value?.startsWith("evento."))).toBe(false);
    expect(catalogOf(startOf(shy)).some(({ value }) => value?.startsWith("evento."))).toBe(false);
  });

  it("knows how each one looks", () => {
    for (const text of ["", shy, program]) {
      const start = startOf(text);
      const entries = catalogOf(start);
      const looks = previewsOf(start, entries);
      for (const { id, code, listens } of entries) {
        const look = looks.get(id)!;
        if (id === "script") continue;
        expect("bodies" in look, id).toBe(code !== undefined || listens !== undefined);
        expect(["script", "unknown", "word"], id).not.toContain(look.kind);
        if (listens) expect(look.kind).toBe("listener");
      }
    }
  });

  it("only has blocks that can be read, all with a name and a family, and says the module that is missing", () => {
    for (const text of ["", shy, program]) {
      const entries = catalogOf(startOf(text));
      expect(new Set(entries.map(({ id }) => id)).size).toBe(entries.length);
      for (const { id, code, value, goes, needs } of entries) {
        if (value !== undefined) expect(readProblem(`x <- ${value}`), id).toBeUndefined();
        if (code === undefined) continue;
        const around = { member: ["CLASE Z", "FIN CLASE"], signature: ["CONTRATO Z", "FIN CONTRATO"], row: ["TABLA t: a, b", "FIN TABLA"], return: ["FUNCION z()", "FIN FUNCION"] }[goes as string];
        expect(readProblem(around ? lines(around[0]!, code, around[1]!) : code), `${id}: ${code}`).toBeUndefined();
        const all = blocksOf(code).flatMap((block) => (block.needs ? [block.needs] : []));
        if (text === "" && all[0]) expect(needs, id).toBe(all[0]);
      }
      if (text === shy) expect(entries.filter(({ needs }) => needs === "pantalla")).toEqual([]);
    }
  });
});

describe("undo and redo", () => {
  it("goes back to exactly what there was", () => {
    let history = historyOf(startOf(program));
    history = record(history, remove(history.now, "0/0/0"));
    history = record(history, toScript(history.now, "0/0/0"));
    const last = history.now;
    history = undo(undo(history));
    expect([history.now.text, history.now.scripts, history.past.length]).toEqual([program, [], 0]);
    expect(undo(history)).toBe(history);
    expect(redo(redo(history)).now).toEqual(last);
    const other = record(undo(redo(history)), insert(history.now, { body: "0/0", at: 0 }, "z <- 1"));
    expect(redo(other)).toBe(other);
  });

  it("does not keep what changed nothing, and joins what is typed in a row", () => {
    const history = historyOf(startOf("x"));
    expect(record(history, { ...history.now, selected: "0" }).past).toHaveLength(0);
    const one = record(history, typed(history.now, "xy"), true);
    const two = record(one, typed(one.now, "xyz"), true);
    expect([two.now.text, two.past.length, undo(two).now.text]).toEqual(["xyz", 1, "x"]);
  });
});

describe("any edition of any program", () => {
  /** The same numbers each time. */
  const dice = (seed: number) => () => {
    seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
    return seed / 2_147_483_648;
  };
  const all: string[] = [...WINDOWS.map(({ code }) => code)];
  const visit = (value: unknown, key = "") => {
    if (Array.isArray(value)) {
      if (["code", "solution"].includes(key) && typeof value[0] === "string") {
        if (!readProblem(value.join("\n"))) all.push(value.join("\n"));
      } else value.forEach((item) => visit(item));
    } else if (value && typeof value === "object") for (const [name, item] of Object.entries(value)) visit(item, name);
  };
  visit(LEARN_PATH);
  const run = (text: string) => {
    const { output, error } = tracePseudocode(text.split("\n"), ["3", "2", "1"], { fragment: true });
    return { output, message: error?.message };
  };
  const placesOf = (text: string): Place[] => {
    const blocks = blocksOf(text);
    const bodies = [{ path: "", size: blocks.length }, ...allBlocks(blocks).flatMap((block) => block.bodies.map((one) => ({ path: one.path, size: one.blocks.length })))];
    return bodies.flatMap(({ path, size }) => Array.from({ length: size + 1 }, (_, at) => ({ body: path, at })));
  };

  it("always gives a text that reads, comes back letter by letter and can be undone", () => {
    const random = dice(7);
    const pick = <T>(items: readonly T[]): T => items[Math.floor(random() * items.length)]!;
    let done = 0;
    for (const text of all.filter((_, at) => at < 6 || at % 3 === 0)) {
      let history = historyOf(startOf(text));
      for (let step = 0; step < 4; step += 1) {
        const { now } = history;
        const blocks = allBlocks(blocksOf(now.text, now.scripts));
        if (blocks.length === 0 || blocks[0]!.kind === "logic") break;
        const block = pick(blocks);
        const slot = pick([...slotsOf(block.parts, true), undefined]);
        const entry = pick(catalogOf(now));
        const place = pick(placesOf(now.text));
        const next = pick([
          () => move(now, block.path, place),
          () => insert(now, place, entry.code ?? "x <- 1"),
          () => remove(now, block.path),
          () => duplicate(now, block.path),
          () => wrap(now, block.path, "SI VERDADERO ENTONCES\nFIN SI"),
          () => toScript(now, block.path),
          () => toBlocks(now, block.path),
          () => (slot ? change(now, block.path, slot.id, entry.value ?? "1") : now),
          () => (slot ? take(now, block.path, slot.id) : now),
          () => grow(now, block.path, slot?.id)
        ])();
        expect(readProblem(next.text), `${now.text}\n-----\n${next.text}`).toBeUndefined();
        expect(textOf(blocksOf(next.text, next.scripts))).toBe(next.text);
        if (next.text !== now.text) done += 1;
        history = record(history, next);
      }
      while (history.past.length > 0) history = undo(history);
      expect(history.now.text).toBe(text);
    }
    expect(done).toBeGreaterThan(300);
  }, 120_000);

  it("does the same after the ones that do not change what a program does", () => {
    for (const text of all.filter((_, at) => at % 3 === 0)) {
      const before = run(text);
      const start = startOf(text);
      const blocks = allBlocks(blocksOf(text));
      if (blocks[0]!.kind === "logic") continue;
      const target = blocks.find(({ goes }) => goes === "instruction");
      const editions = [insert(start, top(0), "// una nota"), toScript(start, blocks[0]!.path), ...(target ? [wrap(start, target.path, "SI VERDADERO ENTONCES\nFIN SI")] : [])];
      for (const { text: after, problem } of editions) {
        expect(problem).toBeUndefined();
        expect(run(after), after).toMatchObject({ output: before.output });
      }
    }
  }, 60_000);
});
