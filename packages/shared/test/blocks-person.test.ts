import { describe, expect, it } from "vitest";
import { LEARN_PATH } from "../../content/dist/index.js";
import { WINDOWS } from "../../../scripts/playground/windows.js";
import { readProblem } from "../src/blocks/tree.js";
import { Blocks, openProgram, tracePseudocode } from "../src/index.js";

/** What a person that used the editor found. Everything goes through what the package exports. */

type Edition = Blocks.Edition;

const code = (id: string) => WINDOWS.find((one) => one.id === id)!.code;
const [shy, counter] = [code("window-shy"), code("window-counter")];
/** Every program of the course that the language can read, and the windows of the playground. */
const programs = (() => {
  const found = new Set<string>(WINDOWS.map((one) => one.code));
  const visit = (value: unknown, key = "") => {
    if (Array.isArray(value)) {
      const isCode = ["code", "solution", "starter"].includes(key) && value.every((line) => typeof line === "string");
      if (isCode && !readProblem(value.join("\n"))) found.add(value.join("\n"));
      if (!isCode) value.forEach((item) => visit(item));
    } else if (value && typeof value === "object") for (const [name, item] of Object.entries(value)) visit(item, name);
  };
  visit(LEARN_PATH);
  return [...found];
})();
const lines = (...all: string[]) => all.join("\n");
const see = ({ text, scripts }: Edition) => Blocks.blocksOf(text, scripts);
const everyOf = (edition: Edition) => Blocks.allBlocks(see(edition));
/** The path of the first block with a line that starts like this. */
const at = (edition: Edition, head: string) => {
  const found = everyOf(edition).find((block) => block.head.trim().startsWith(head));
  if (!found) throw new Error(`No block «${head}» in\n${edition.text}`);
  return found.path;
};
const top = (place: number): Blocks.Place => ({ body: "", at: place });
const after = (edition: Edition, head: string) => top(Number(at(edition, head)) + 1);
const entry = (edition: Edition, id: string, path = "") => {
  const found = Blocks.catalogOf(edition, path).find((one) => one.id === id);
  if (!found) throw new Error(`No entry ${id}`);
  return found;
};
const add = (edition: Edition, id: string, target: Blocks.Target) => Blocks.add(edition, entry(edition, id), target);
const device = { now: () => new Date(0), random: () => 0, size: () => ({ width: 300, height: 300 }), position: () => ({ x: 0, y: 0 }) };

describe("what USA says", () => {
  it("is the same after a variable is deleted and added again", () => {
    const start = Blocks.startOf(counter);
    const gone = Blocks.remove(start, at(start, "mates <- 0"));
    expect(gone.text).toContain("FUNCION tomar(evento) USA cuenta\n");
    expect(Blocks.insert(gone, after(gone, "IMPORTAR"), "\nmates <- 0").text.replace(/\n{2,}/g, "\n")).toBe(counter.replace(/\n{2,}/g, "\n"));
    const bare = lines("x <- 0", "y <- 0", 'b <- NUEVO pantalla.Boton("b")', "FUNCION f(evento) USA x, y, b", "  x <- x + y", '  b.texto <- "a"', "FIN FUNCION", 'b.cuando("tocar", f)');
    const program = Blocks.startOf(`IMPORTAR pantalla\n${bare}`);
    for (const head of ["x <- 0", "y <- 0", "b <-"]) {
      const path = at(program, head);
      const line = Blocks.blockAt(see(program), path)!.head.trim();
      expect(Blocks.insert(Blocks.remove(program, path), top(Number(path)), line).text, head).toBe(program.text);
    }
    // All of them, and back in another order.
    let all = program;
    for (const head of ["x <- 0", "y <- 0", "b <-"]) all = Blocks.remove(all, at(all, head));
    expect(all.text).toContain("f(evento)\n");
    for (const line of ['b <- NUEVO pantalla.Boton("b")', "y <- 0", "x <- 0"]) all = Blocks.insert(all, top(1), line);
    expect(all.text).toBe(program.text);
  });

  it("comes back too after typing by hand and after keeping the program", () => {
    const start = Blocks.startOf(counter);
    const gone = Blocks.remove(start, at(start, "mates <- 0"));
    const typed = Blocks.typed(gone, `// hola\n${gone.text}`);
    const again = Blocks.restore(Blocks.save(typed))!;
    expect(Blocks.insert(again, after(again, "IMPORTAR"), "mates <- 0").text).toContain("USA mates, cuenta\n");
  });

  it("does not ask for a variable that the function has as its own", () => {
    const start = Blocks.startOf(shy);
    expect(Blocks.insert(start, after(start, "IMPORTAR azar"), "x <- 0").text).toContain("escapar(evento) USA timido, ventana\n");
  });

  const plain = lines("total <- 0", "otra <- 1", "FUNCION sumar(n)", "  total <- total + n", "FIN FUNCION", "sumar(1)");
  it("is a field in a function that is not of a listener, and nobody else changes it", () => {
    const start = Blocks.startOf(plain);
    const path = at(start, "FUNCION");
    const one = Blocks.growUses(start, path);
    expect(one.text).toBe(plain.replace("sumar(n)", "sumar(n) USA total"));
    const both = Blocks.growUses(one, path);
    expect(both.text).toContain("sumar(n) USA total, otra\n");
    expect(Blocks.growUses(both, path).text).toBe(both.text);
    expect(Blocks.drop(both, path, "3").text).toBe(one.text);
    expect(Blocks.drop(one, path, "2").text).toBe(plain);
    const gone = Blocks.remove(one, at(one, "total <- 0"));
    expect(gone.text).toBe(one.text.replace("total <- 0\n", ""));
    const head = Blocks.blockAt(see(gone), at(gone, "FUNCION"))!;
    expect(Blocks.slotsOf(head.parts)[2]).toMatchObject({ strange: true });
    expect(Blocks.insert(gone, top(0), "total <- 0").text).toBe(one.text);
  });
});

describe("INICIO", () => {
  it("can be given to a program that started without it", () => {
    const start = Blocks.startOf('ESCRIBIR "Hola"');
    expect(Blocks.needsStart(start.text)).toBe(true);
    const made = add(start, "start", { place: top(0) });
    expect(made.text).toBe('INICIO\n  ESCRIBIR "Hola"\nFIN');
    expect(Blocks.needsStart(made.text)).toBe(false);
    expect(tracePseudocode(made.text.split("\n"), []).output).toEqual(["Hola"]);
  });

  it("goes around what is loose, and leaves what goes before it", () => {
    const text = lines("// Nota", "FUNCION f()", "  RETORNAR 1", "FIN FUNCION", "", "x <- f()", "", "SI x == 1 ENTONCES", "  ESCRIBIR x", "FIN SI");
    const made = Blocks.begin(Blocks.startOf(text));
    expect(made.text).toBe(lines("// Nota", "FUNCION f()", "  RETORNAR 1", "FIN FUNCION", "", "INICIO", "  x <- f()", "", "  SI x == 1 ENTONCES", "    ESCRIBIR x", "  FIN SI", "FIN"));
    expect(Blocks.begin(Blocks.startOf("")).text).toBe("INICIO\nFIN");
  });

  it("says why when what is loose is not together", () => {
    for (const text of [lines("x <- 1", "FUNCION f()", "FIN FUNCION", "x <- 2"), lines("x <- 1", "FUNCION f()", "FIN FUNCION")]) {
      const made = Blocks.begin(Blocks.startOf(text));
      expect([made.text, made.problem]).toEqual([text, expect.stringContaining("FUNCION f")]);
    }
  });

  it("is there in a new program, and is not missed in one that opens a window", () => {
    expect(Blocks.newProgram().text).toBe("INICIO\nFIN");
    expect(Blocks.needsStart("")).toBe(false);
    for (const { code: text } of WINDOWS) expect(Blocks.needsStart(text)).toBe(false);
  });
});

describe("what goes below a listener", () => {
  const small = lines("IMPORTAR pantalla", 'v <- NUEVO pantalla.Ventana("v")', 'b <- NUEVO pantalla.Boton("b")', "v.agregar(b)", "v.abrir()", "FUNCION f(evento)", "FIN FUNCION", 'b.cuando("tocar", f)');

  it("is written after the line that registers it", () => {
    for (const start of [Blocks.startOf(small), Blocks.startOf(shy)]) {
      const [piece, name] = start.text === small ? ["b", "f"] : ["timido", "escapar"];
      const event = start.text === small ? "tocar" : "acercar";
      const forget = `${piece}.olvidar("${event}", ${name})`;
      const made = Blocks.insert(start, after(start, `FUNCION ${name}`), forget);
      expect(made.text.indexOf(forget)).toBeGreaterThan(made.text.indexOf(`${piece}.cuando("${event}"`));
      expect(Blocks.blockAt(see(made), made.selected!)!.head.trim()).toBe(forget);
      expect(made.text.replace(`${forget}\n`, "").replace(`\n${forget}`, "")).toBe(start.text);
    }
  });

  it("is written there too when it is moved, or at the end of the program", () => {
    const start = Blocks.startOf(small);
    const moved = Blocks.move(start, at(start, "v.abrir"), after(start, "FUNCION f"));
    expect(moved.text.endsWith('b.cuando("tocar", f)\nv.abrir()')).toBe(true);
    expect(Blocks.endOf(see(start))).toBe(7);
    expect(Blocks.insert(Blocks.startOf(small), top(Blocks.endOf(see(start))), "x <- 1").text).toBe(`${small}\nx <- 1`);
  });
});

describe("pieces and their window", () => {
  const start = Blocks.startOf("IMPORTAR pantalla");
  const end = (edition: Edition) => ({ place: top(Blocks.endOf(see(edition))) });
  const open = (text: string) => openProgram(text.split("\n"), device);

  it("puts in the window the pieces that were there before it, and says so", () => {
    let now = add(start, "piece-Boton", end(start));
    expect(now.note).toContain("ventana");
    now = add(now, "piece-Texto", end(now));
    expect(Blocks.loosePieces(now.text)).toEqual(["boton", "texto"]);
    now = add(now, "piece-Ventana", end(now));
    expect(now.note).toMatch(/boton.*texto/);
    expect(Blocks.loosePieces(now.text)).toEqual([]);
    const { view, error } = open(`${now.text}\nventana.abrir()`);
    expect([error, view.pieces.map(({ id }) => id)]).toEqual([undefined, ["boton", "texto"]]);
  });

  it("works wherever the window and the piece are put", () => {
    for (const [first, second] of [["piece-Boton", "piece-Ventana"], ["piece-Ventana", "piece-Boton"]] as const) {
      for (const isAbove of [true, false]) {
        const one = add(start, first, end(start));
        const both = add(one, second, isAbove ? { place: top(1) } : end(one));
        const { view, error } = open(`${both.text}\nventana.abrir()`);
        expect([error, view.pieces.length], both.text).toEqual([undefined, 1]);
      }
    }
  });

  it("does not touch the ones that the program already uses in another way", () => {
    for (const { code: text } of WINDOWS) expect(Blocks.loosePieces(text)).toEqual([]);
    expect(Blocks.loosePieces('b <- NUEVO pantalla.Boton("b")\nl <- [b]')).toEqual([]);
    const loose = Blocks.startOf('IMPORTAR pantalla\nb <- NUEVO pantalla.Boton("b")\nventana <- NUEVO pantalla.Ventana("v")\nventana.abrir()');
    expect(Blocks.hold(loose, "b").text).toContain('Ventana("v")\nventana.agregar(b)\nventana.abrir()');
  });
});

describe("dropping a value", () => {
  const put = (text: string, slot: string, value: string) => Blocks.fill(Blocks.startOf(text), { path: "0", slot }, value);

  it("never takes the place of a block", () => {
    for (const [text, slot, value] of [["x <- 1 + y", "1", "0"], ["x <- f(1 + y)", "1.0", "azar.entre(1, 6)"], ["SI a > 1 ENTONCES\nFIN SI", "0", "VERDADERO"]] as const) {
      const made = put(text, slot, value);
      expect([made.text, made.problem]).toEqual([text, expect.stringContaining("Ahí ya hay un bloque")]);
    }
    const two = Blocks.startOf("x <- 1 + y * 2");
    for (const [from, to] of [["1.2", "1"], ["1.0", "1.2"]] as const) {
      const made = Blocks.carry(two, { path: "0", slot: from }, { path: "0", slot: to });
      expect([made.text, made.problem]).toEqual([two.text, expect.any(String)]);
    }
  });

  it("goes around the block when it is an operation", () => {
    expect(put("SI a > 1 ENTONCES\nFIN SI", "0", "NO VERDADERO").text).toBe("SI NO (a > 1) ENTONCES\nFIN SI");
    expect(put("SI a > 1 ENTONCES\nFIN SI", "0", "VERDADERO Y VERDADERO").text).toBe("SI (a > 1) Y VERDADERO ENTONCES\nFIN SI");
    expect(put("x <- f(2)", "1", "1 + 1").text).toBe("x <- f(2) + 1");
    expect(put("x <- 1 + y", "1", "2 * 2").text).toBe("x <- (1 + y) * 2");
  });

  it("goes in the place of what is only written", () => {
    expect(put("x <- 1", "1", "azar.entre(1, 6)").text).toBe("x <- azar.entre(1, 6)");
    expect(put('ESCRIBIR "a"', "0", "x").text).toBe("ESCRIBIR x");
  });

  it("is known before trying", () => {
    const block = see(Blocks.startOf("x <- 1 + y"))[0]!;
    const value = (text: string) => Blocks.valueOf(text) as Blocks.Value;
    const can = (slot: string, text: string, isNew = true) => Blocks.canFill(Blocks.slotAt(block, slot)!, value(text), isNew);
    expect([can("1", "0"), can("1", "1 + 1"), can("1", "1 + 1", false), can("1.1", "f(1)"), can("1.0", "f(1)")]).toEqual([false, true, false, false, true]);
  });
});

describe("what is said", () => {
  it("is not there any more after a good change", () => {
    const start = Blocks.startOf("x <- 1");
    const bad = Blocks.change(start, "0", "1", "1 +");
    expect(bad.problem).toBeTruthy();
    for (const good of [Blocks.change(bad, "0", "1", "2"), Blocks.insert(bad, top(1), "y <- 1"), Blocks.toScript(bad, "0"), Blocks.typed(bad, "x <- 3"), Blocks.move(bad, "0", top(1))]) {
      expect(good.problem).toBeUndefined();
    }
  });

  it("asks before deleting what others use, with the name of who uses it", () => {
    const start = Blocks.startOf(counter);
    const ask = (head: string) => Blocks.askToRemove(start, at(start, head));
    expect(ask("mates <- 0")).toMatch(/mates.*«Cuando tocar sumar»/);
    expect(ask("cuenta <-")).toMatch(/cuenta.*la línea 8.*«Cuando tocar sumar»/);
    expect(ask("sumar <-")).toMatch(/sumar/);
    expect(ask("ventana.abrir")).toBeUndefined();
    expect(ask("FUNCION tomar")).toBeUndefined();
    expect(Blocks.remove(start, at(start, "mates <- 0")).problem).toBeUndefined();
    const twice = Blocks.startOf("x <- 1\nx <- 2\nESCRIBIR x\nFUNCION f(x)\n  RETORNAR x\nFIN FUNCION\nESCRIBIR f(1)");
    expect(Blocks.askToRemove(twice, "0")).toBeUndefined();
    expect(Blocks.askToRemove(twice, "3")).toMatch(/f.*la línea 7/);
    const one = Blocks.remove(twice, "0");
    expect(Blocks.askToRemove(one, "0")).toMatch(/la línea 2\b/);
    expect(Blocks.askToRemove(one, "0")).not.toContain("función");
  });

  it("tells that a name is one word", () => {
    const start = Blocks.startOf(shy);
    for (const [head, slot] of [["timido <-", "0"], ["FUNCION escapar", "2"]] as const) {
      expect(Blocks.change(start, at(start, head), slot, "mi boton")).toMatchObject({ text: shy, problem: "Un nombre es una sola palabra, y «mi boton» tiene un espacio." });
    }
    expect(Blocks.change(Blocks.startOf("x <- 1"), "0", "0", "mi dato").problem).toContain("una sola palabra");
  });

  it("gives each thing its own name, to be heard", () => {
    for (const text of programs.filter((_, index) => index % 5 === 0)) {
      const blocks = see(Blocks.startOf(text));
      const all = Blocks.allBlocks(blocks);
      const names = all.filter(({ kind }) => kind !== "blank").map(Blocks.fullNameOf);
      expect(new Set(names).size).toBe(names.length);
      const slots = all.flatMap((block) => [...Blocks.slotNames(block).values()]);
      expect(slots.length).toBe(all.flatMap(({ parts }) => Blocks.slotsOf(parts, true)).length);
      expect(new Set(slots).size, slots.join("\n")).toBe(slots.length);
      const groups = [{ path: "", blocks }, ...all.flatMap(({ bodies }) => bodies)];
      const places = groups.flatMap(({ path, blocks: group }) => {
        const spots = group.flatMap(({ kind, within }, index) => (kind === "blank" || within !== undefined ? [] : [index]));
        return [...spots, Blocks.endOf(group)].map((place) => Blocks.placeName(blocks, { body: path, at: place }));
      });
      expect(new Set(places).size, places.join("\n")).toBe(places.length);
    }
  });
});

describe("a listener", () => {
  it("says that it stays registered", () => {
    const start = Blocks.startOf(shy);
    const made = add(start, "listener:tocar", { place: after(start, "FUNCION atrapado") });
    expect(made.note).toContain("cada vez que pasa");
  });

  it("has the name of its event and its piece also when they change", () => {
    const start = Blocks.startOf(shy);
    const end = () => top(Number(at(start, "FUNCION escapar")));
    const two = Blocks.listen(Blocks.listen(start, end(), "timido", "tocar"), end(), "timido", "tocar");
    const path = two.selected!;
    expect(two.text).toContain("al_tocar_timido2(evento)");
    expect(Blocks.change(two, path, "0", "arrastrar").text).toMatch(/FUNCION al_arrastrar_timido\(evento\)[^]*"arrastrar", al_arrastrar_timido\)/);
    const renamed = Blocks.change(two, at(two, "timido <-"), "0", "salir");
    expect(renamed.text).toMatch(/FUNCION al_tocar_salir\(evento\)/);
    expect(renamed.text).toContain('salir.cuando("tocar", al_tocar_salir2)');
    expect(renamed.text).not.toContain("timido");
    expect(renamed.text).toContain("FUNCION escapar(evento)");
  });

  it("says when its new piece does not have its event", () => {
    const start = Blocks.startOf(code("window-light"));
    const made = Blocks.change(start, at(start, "FUNCION cambiar"), "1", "foco");
    expect(made.text).toContain('foco.cuando("tocar", cambiar)');
    expect(made.note).toMatch(/segundo.*tocar/);
  });
});

describe("the words of the blocks", () => {
  const said = (text: string, before = "") => {
    const blocks = see(Blocks.startOf(before ? `${before}\n${text}` : text));
    return Blocks.sentence(blocks.at(-1)!.parts);
  };
  const made = lines("IMPORTAR pantalla", 'aviso <- NUEVO pantalla.Texto("a")', 'nombre <- NUEVO pantalla.Campo("b")');
  it.each([
    ["x <- 0", "", "guardar en x el valor 0"],
    ["x <- x + 1", "", "sumar 1 a x"],
    ['x <- x + "a"', "", "guardar en x el valor x + a"],
    ['b <- NUEVO pantalla.Boton("Tocame")', "", "crear botón Tocame llamado b"],
    ['aviso.texto <- "Hola"', made, "cambiar el texto de aviso a Hola"],
    ["x <- nombre.valor", made, "guardar en x el valor lo escrito en nombre"],
    ["ESCRIBIR 7 MOD 2", "", "ESCRIBIR resto de 7 MOD 2"]
  ])("of %s", (text, before, expected) => expect(said(text, before)).toBe(expected));

  it("change the text in every place that they stand for", () => {
    const start = Blocks.startOf("x <- x + 1 // uno\ny <- 0");
    expect(Blocks.change(start, "0", "0", "y").text).toBe("y <- y + 1 // uno\ny <- 0");
    expect(Blocks.change(start, "0", "1", "5").text).toBe("x <- x + 5 // uno\ny <- 0");
    expect(Blocks.change(start, "0", "1", "2 * y").text).toBe("x <- x + (2 * y) // uno\ny <- 0");
  });

  it("put what is hardly needed under «más»", () => {
    const more = Blocks.catalogOf(Blocks.startOf(shy)).filter(({ isMore }) => isMore).map(({ id }) => id);
    expect(more).toEqual(["listen"]);
    expect(entry(Blocks.startOf(""), "piece-Ventana").name).toBe("Ventana nueva");
  });
});

describe("looking for a block", () => {
  const all = Blocks.catalogOf(Blocks.startOf(shy));
  const look = (query: string) => Blocks.searchEntries(all, query);
  it.each([
    ["esperar", "listener:segundo"], ["decir", "print"], ["bandera", "open"], ["por siempre", "listener:segundo"], ["preguntar", "piece-Campo"],
    ["cada", "listener:segundo"], ["tiempo", "listener:segundo"], ["tecla", "listener:tecla"], ["clic", "listener:tocar"], ["aleatorio", "azar:entre"],
    ["dibujar", "piece-Lienzo"], ["contador", "change"], ["segundo", "listener:segundo"], ["sonido", "set-text"], ["Botón", "piece-Boton"], ["boton nuevo", "piece-Boton"]
  ])("finds something for %s", (query, id) => {
    expect(look(query).found.slice(0, 2).map((one) => one.id)).toContain(id);
  });

  it("says what does not exist instead of inventing it", () => {
    for (const query of ["sonido", "esperar", "por siempre", "bandera"]) expect(look(query).note).toMatch(/^No hay/);
    expect(look("tocar").note).toBeUndefined();
    expect(look("zzzz")).toEqual({ found: [], note: expect.stringContaining("zzzz") });
    expect(look("").found).toEqual(all);
  });
});

describe("keeping and going back", () => {
  it("keeps what is seen as text", () => {
    const start = Blocks.toScript(Blocks.startOf(shy), "0");
    expect(Blocks.restore(Blocks.save(start))).toMatchObject({ text: shy, scripts: [{ from: 1, to: 1 }] });
    for (const bad of [null, "", "{", "3", "null", '{"text":1}']) expect(Blocks.restore(bad)).toBeUndefined();
    expect(Blocks.restore('{"text":"x","scripts":[{"from":"a"},null,{"from":2,"to":1}],"lost":{"f":3}}')).toEqual({ text: "x", scripts: [] });
  });

  it("goes back as many times as there were changes", () => {
    let history = Blocks.historyOf(Blocks.startOf("x <- 0"));
    for (let step = 1; step <= 300; step += 1) history = Blocks.record(history, Blocks.change(history.now, "0", "1", String(step)));
    for (let step = 0; step < 300; step += 1) history = Blocks.undo(history);
    expect(history.now.text).toBe("x <- 0");
  });
});

describe("the programs of the course", () => {
  it("are shown whole, all but the ones made of facts", () => {
    const whole = programs.filter((text) => everyOf(Blocks.startOf(text)).every(({ kind }) => !["script", "unknown", "logic"].includes(kind)));
    expect(programs.length).toBeGreaterThanOrEqual(768);
    expect(whole.length).toBeGreaterThanOrEqual(758);
  });
});

describe("the new language", () => {
  const first = (text: string, line = 0) => see(Blocks.startOf(text))[line]!;

  it("gives a Campo its pista and its valor, and no texto", () => {
    const text = 'IMPORTAR pantalla\nc <- NUEVO pantalla.Campo("a")\nc.pista <- "b"';
    const block = first(text, 2);
    expect(Blocks.sentence(block.parts)).toBe("cambiar la pista de c a b");
    const options = Blocks.slotAt(block, "0.1")!.options!;
    expect(options).toEqual(expect.arrayContaining(["pista", "valor"]));
    expect(options).not.toContain("texto");
    const codes = Blocks.catalogOf(Blocks.startOf(text)).map(({ code, value }) => code ?? value ?? "");
    expect(codes.some((one) => one.startsWith("c.pista <-"))).toBe(true);
    expect(codes.filter((one) => one.includes("c.texto"))).toEqual([]);
  });

  it("has the modules json and numeros, also when JSON is in capitals", () => {
    const start = Blocks.startOf('d <- { "a": 1 }\nSI json.tiene(d, "a") ENTONCES\nFIN SI');
    expect(first(start.text, 1).needs).toBe("json");
    const ready = Blocks.importModule(start, "json");
    for (const id of ["json:claves", "json:valores", "json:cantidad", "json:obtener", "json:tiene"]) expect(entry(ready, id)).toMatchObject({ family: "datos", value: expect.stringContaining("(d") });
    const asked = Blocks.fill(Blocks.startOf("SI VERDADERO ENTONCES\nFIN SI"), { path: "0", slot: "0" }, 'numeros.es_numero("7")');
    expect(asked.text).toContain('SI numeros.es_numero("7") ENTONCES');
    const capitals = see(Blocks.startOf('IMPORTAR JSON\nx <- JSON.claves({ "a": 1 })'));
    expect([capitals[1]!.needs, Blocks.slotsOf(capitals[1]!.parts)[1]!.value.kind]).toEqual([undefined, "module"]);
  });

  it("goes over data with PARA CADA, a block with its body and one or two names", () => {
    const text = "l <- [1]\nPARA CADA x EN l HACER\n  ESCRIBIR x\nFIN PARA";
    const each = first(text, 1);
    expect([each.kind, each.family, each.bodies[0]!.blocks.length]).toEqual(["each", "repetir", 1]);
    expect(Blocks.sentence(each.parts)).toBe("PARA CADA x EN l HACER");
    const two = Blocks.grow(Blocks.startOf(text), "1");
    expect(two.text).toContain("PARA CADA clave, x EN l HACER");
    expect(Blocks.drop(two, "1", "0").text).toBe(text);
    expect(tracePseudocode(two.text.split("\n"), [], { fragment: true }).output).toEqual(["1"]);
    expect(Blocks.catalogOf(Blocks.startOf(text)).filter(({ id }) => id.startsWith("variable:")).map(({ value }) => value)).toEqual(["l", "x"]);
    for (const id of ["each", "each-two"]) expect(Blocks.insert(Blocks.startOf(text), top(1), entry(Blocks.startOf(text), id).code!).problem).toBeUndefined();
    expect(first("PARA cada <- 1 HASTA 2 HACER\nFIN PARA").kind).toBe("for");
  });

  it("makes a JSON from a map", () => {
    const start = Blocks.startOf("m <- MAPA()\nx <- 0");
    const made = Blocks.add(start, entry(start, "map-json"), { path: "1", slot: "1" });
    expect(made.text).toMatch(/x <- \w+\.obtener_json\(\)$/);
    expect(Blocks.sentence(first("x <- m.obtener_json()").parts)).toBe("guardar en x el valor el JSON de m");
  });

  it("is found with the words that people use", () => {
    const all = Blocks.catalogOf(Blocks.startOf(""));
    const ids = (query: string) => Blocks.searchEntries(all, query).found.map(({ id }) => id);
    for (const query of ["recorrer", "cada", "datos"]) expect(ids(query)).toEqual(expect.arrayContaining(["each", "each-two"]));
    expect(ids("datos")).toEqual(expect.arrayContaining(["json", "json:claves", "map-json"]));
    expect(ids("numero")).toContain("numeros:es_numero");
  });
});
