import { describe, expect, it } from "vitest";
import { openProgram, tracePseudocode } from "../src/index.js";

const run = (text: string) => {
  const { output, error, code } = tracePseudocode(text.split("\n"));
  return error ? { line: error.line, message: error.message, code } : output;
};
const main = (lines: string) => run(`INICIO\n${lines}\nFIN`);
const device = { now: () => new Date(0), random: () => 0, size: () => ({ width: 1, height: 1 }), position: () => undefined };
const open = (lines: string) => openProgram(`IMPORTAR pantalla\nv <- NUEVO pantalla.Ventana("V")\nv.abrir()\n${lines}`.split("\n"), device);

describe("a JSON or a list in several lines", () => {
  it("goes on until it is closed, over comments and empty lines", () => {
    expect(main('d <- {\n  "a": 1, // one\n\n  "b": {\n    "c": [\n      2,\n      3\n    ]\n  }\n}\nESCRIBIR d')).toEqual([
      '{ "a": 1, "b": { "c": [2, 3] } }'
    ]);
    expect(main("l <- [\n  1,\n  2\n]\nESCRIBIR l[2] + LONGITUD([\n1])")).toEqual(["3"]);
    expect(main("d <- {\n}\nl <- [\n]\nESCRIBIR d, l")).toEqual(["{}[]"]);
    expect(main('d <-{ "a":\n[ { "b": 1 },\n{ "b": 2 } ] }\nESCRIBIR d.a[2].b')).toEqual(["2"]);
  });

  it("takes names that look like words of the language", () => {
    expect(main("para <- 1\nfin <- 2\nl <- [\npara,\nfin\n]\nESCRIBIR l")).toEqual(["[1, 2]"]);
  });

  it("builds a piece", () => {
    const session = open('b <- NUEVO pantalla.Boton({\n  "texto": "Acá",\n  "color": "rosa"\n})\nv.agregar(b)');
    expect(session.error).toBeUndefined();
    expect(session.view.pieces[0]).toMatchObject({ text: "Acá", colour: "rosa" });
  });

  const broken: [name: string, lines: string, line: number, code: string, message?: string][] = [
    ["after it", "l <- [\n1\n]\nESCRIBIR x", 5, "name-unknown"],
    ["a value", 'd <- {\n"a": 1,\n"b": x\n}', 4, "name-unknown"],
    ["a value of a list", "l <- [\n1,\n1 / 0\n]", 4, "divide-by-zero"],
    ["what comes after a value", "l <- [\n1\n][3]", 2, "position-out"],
    ["a function inside", "l <- [\nf(1),\n2\n]", 3, "function-unknown"],
    ["not data", 'd <- {\n"a": 1,\n"b": (x) -> x\n}', 4, "json-not-data"],
    ["a name without quotes", 'd <- {\n"a": 1,\nb: 2\n}', 4, "json-form"],
    ["a comma of a JSON, where it goes", 'd <- {\n"a": 1\n"b": 2\n}', 3, "json-form", "Los datos de un JSON se separan con comas."],
    ["a comma of a list, where it goes", "l <- [\n1\n2\n]", 3, "comma-missing", "Falta una coma al final de esta línea."],
    ["two dots, where they go", 'd <- {\n"a"\n1 }', 3, "json-form"],
    ["a text", 'd <- {\n"a": "b\n}', 3, "quotes-unclosed"],
    ["a symbol", "l <- [\n1,\n#\n]", 4, "symbol-unknown"],
    ["a name twice", 'd <- {\n"a": 1,\n"a": 2\n}', 4, "json-name-repeated"],
    ["a bracket never closed", "x <- 1\nl <- [\n1,\n2\nESCRIBIR l", 3, "bracket-unclosed", "Falta cerrar un corchete."],
    ["a bracket never closed before saving", "l <- [1, 2\nx <- l[1]\nESCRIBIR x", 2, "bracket-unclosed"],
    ["a brace never closed", 'x <- 1\nd <- {\n"a": 1\nESCRIBIR d # 2', 3, "json-unclosed", "Falta cerrar una llave: cada { tiene su }."],
    ["a brace never closed inside another", 'd <- {\n"a": {\n"b": 1\n}\nx.y <- 3', 2, "json-unclosed"],
    ["a bracket not closed inside a JSON", 'd <- {\n"a": [1, 2\n}\nESCRIBIR d', 3, "bracket-unclosed"]
  ];
  it.each(broken)("tells the line of %s", (_name, lines, line, code, message) => {
    expect(main(lines)).toMatchObject({ line, code, ...(message && { message }) });
  });

  it("tells the line of the data that a piece does not take", () => {
    expect(open('b <- NUEVO pantalla.Boton({\n"texto": "a",\n"colr": "rojo"\n})').error).toMatchObject({ line: 6, code: "member-unknown" });
    expect(open('b <- NUEVO pantalla.Boton({\n"texto": "a",\n"color": "roj"\n})').error).toMatchObject({ line: 6, code: "colour-unknown" });
  });

  it("keeps the errors of one line", () => {
    expect(main("l <- [1 2]")).toMatchObject({ line: 2, message: "Falta cerrar un corchete." });
    expect(main("x <- 1\nl <- [1")).toMatchObject({ line: 3, message: "Falta cerrar un corchete." });
    expect(main("SI 1 > 0 {\nFIN SI")).toMatchObject({ line: 2, code: "braces" });
    expect(main("x <- (1 +\n2)")).toMatchObject({ line: 2, code: "value-missing" });
  });
});

describe("the CUANDO of the course in a window", () => {
  const message = 'En un programa con ventana se usa pieza.cuando("tocar", funcion) en lugar de CUANDO.';
  it.each(["CUANDO tocan b HACER\nFIN CUANDO", 'cuando("tocar", f)', "INICIO\nCUANDO tocan b HACER\nFIN CUANDO\nFIN"])("%j", (lines) => {
    expect(open(lines).error).toEqual({ line: lines.startsWith("INICIO") ? 5 : 4, code: "when-in-window", message });
  });

  it("is still a name, and still works without a window", () => {
    expect(open("cuando <- 1\nESCRIBIR cuando").output).toEqual(["1"]);
    const program = ["IMPORTAR azar", "CUANDO tocan b HACER", "ESCRIBIR 1", "FIN CUANDO"];
    expect(tracePseudocode(program, [], { events: ["tocan b"] })).toMatchObject({ output: ["1"] });
  });
});
