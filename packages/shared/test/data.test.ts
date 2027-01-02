import { describe, expect, it } from "vitest";
import { checkProgram, EVENT_CATALOG, MODULE_CATALOG, openProgram, PIECE_CATALOG, programLines, tracePseudocode, type WindowEvent } from "../src/index.js";

/** What the program shows, or its error. */
const run = (text: string, inputs: string[] = []) => {
  const { output, error, code } = tracePseudocode(text.split("\n"), inputs);
  return error ? { code, ...error } : output;
};
const main = (lines: string, inputs?: string[]) => run(`INICIO\n${lines}\nFIN`, inputs);
const withJson = (lines: string) => run(`IMPORTAR json\nINICIO\n${lines}\nFIN`);
const device = { now: () => new Date(0), random: () => 0, size: () => ({ width: 1, height: 1 }), position: () => undefined };
const open = (lines: string) =>
  openProgram(`IMPORTAR pantalla\nIMPORTAR numeros\nv <- NUEVO pantalla.Ventana("V")\nc <- NUEVO pantalla.Campo("Tu edad")\nv.agregar(c)\nv.abrir()\n${lines}`.split("\n"), device);

describe("a JSON from a map", () => {
  const MAP = 'm <- MAPA()\nPONER(m, "saludo", "Hola mundo")\nPONER(m, "notas", [7, [8]])\n';

  it("brings what the map has, in order and without reading what texts say", () => {
    expect(main(`${MAP}PONER(m, "edad", "80")\nESCRIBIR m.obtener_json()`)).toEqual(['{ "saludo": "Hola mundo", "notas": [7, [8]], "edad": "80" }']);
    expect(main("m <- MAPA()\nESCRIBIR m.obtener_json()")).toEqual(["{}"]);
  });

  it("is another thing: changing one does not change the other", () => {
    expect(
      main(`${MAP}d <- m.obtener_json()\nPONER(m, "saludo", "Chau")\nl <- OBTENER(m, "notas")\nl[1] <- 0\nd.nuevo <- 1\nESCRIBIR d\nESCRIBIR TIENE(m, "nuevo")`)
    ).toEqual(['{ "saludo": "Hola mundo", "notas": [7, [8]], "nuevo": 1 }', "falso"]);
  });

  it("takes neither functions, nor objects, nor names that are not texts", () => {
    const withFunction = (lines: string) => run(`FUNCION f()\nRETORNAR 1\nFIN FUNCION\nINICIO\nm <- MAPA()\n${lines}\nd <- m.obtener_json()\nFIN`);
    expect(withFunction('PONER(m, "hacer", f)')).toEqual({ code: "json-not-data", line: 7, message: 'En un JSON van datos, y "hacer" tiene una función.' });
    expect(withFunction('PONER(m, "otro", MAPA())')).toMatchObject({ code: "json-not-data", message: 'En un JSON van datos, y "otro" tiene un mapa.' });
    expect(withFunction("PONER(m, 7, 1)")).toMatchObject({ code: "json-name", message: "En un JSON los nombres son textos, y este mapa tiene de nombre el número 7." });
  });

  it("tells when it is asked in another way", () => {
    expect(main("m <- MAPA()\nd <- m.getJSON()")).toEqual({ code: "member-unknown", line: 3, message: "El mapa no sabe getJSON." });
    expect(main("m <- MAPA()\nd <- m.obtener_json(1)")).toMatchObject({ code: "data-count" });
  });
});

describe("the module json", () => {
  const DATA = 'd <- { "nombre": "Ana", "edad": 7, "nada": NADA }\n';

  it("gives names, values and how many there are, in order", () => {
    expect(withJson(`${DATA}ESCRIBIR json.claves(d)\nESCRIBIR json.valores(d)\nESCRIBIR json.cantidad(d)`)).toEqual(["[nombre, edad, nada]", "[Ana, 7, NADA]", "3"]);
    expect(withJson("ESCRIBIR json.claves({})\nESCRIBIR json.valores({})\nESCRIBIR json.cantidad({})")).toEqual(["[]", "[]", "0"]);
  });

  it("gives a value by its name or by its position, and says whether a name is there", () => {
    expect(withJson(`${DATA}ESCRIBIR json.obtener(d, "edad") + 1\nESCRIBIR json.obtener(d, 1)\nESCRIBIR json.obtener(d, "nada")\nESCRIBIR json.tiene(d, "nada")\nESCRIBIR json.tiene(d, "Nada")`)).toEqual([
      "8", "Ana", "NADA", "verdadero", "falso"
    ]);
  });

  it("goes over a JSON by position, as the user asked", () => {
    expect(withJson(`${DATA}PARA i <- 1 HASTA json.cantidad(d) HACER\nESCRIBIR json.obtener(d, i)\nFIN PARA`)).toEqual(["Ana", "7", "NADA"]);
  });

  it("gives new lists: changing them does not change the JSON", () => {
    expect(withJson('d <- { "a": 1 }\nl <- json.claves(d)\nm <- json.valores(d)\nl[1] <- "z"\nm[1] <- 9\nESCRIBIR d')).toEqual(['{ "a": 1 }']);
  });

  it("is accepted in capitals, where it is imported and where it is used", () => {
    for (const [imported, used] of [["JSON", "JSON"], ["JSON", "json"], ["json", "JSON"]]) {
      expect(run(`IMPORTAR ${imported}\nINICIO\nESCRIBIR ${used}.claves({ "a": 1 })\nFIN`)).toEqual(["[a]"]);
    }
    expect(run("IMPORTAR JSON\nIMPORTAR json")).toMatchObject({ line: 2, code: "import-repeated" });
    expect(run("IMPORTAR json\nINICIO\nJSON <- 1\nFIN")).toMatchObject({ code: "name-of-module" });
  });

  it.each([
    ['x <- json.obtener(d, "apellido")', "json-lacks", "El JSON no trae apellido: trae nombre, edad, nada."],
    ['x <- json.obtener({}, "a")', "json-lacks", "El JSON no trae a: está vacío."],
    ["x <- json.obtener(d, 4)", "position-out", "La posición 4 está fuera de rango: el JSON tiene 3 elementos."],
    ["x <- json.obtener(d, 0)", "position-out", "La posición 0 está fuera de rango: el JSON tiene 3 elementos."],
    ["x <- json.obtener(d, 1.5)", "position-out", "La posición 1.5 está fuera de rango: el JSON tiene 3 elementos."],
    ["x <- json.obtener(d, NADA)", "wrong-type", "Acá hace falta el nombre o la posición de un dato y llegó NADA."],
    ["x <- json.tiene(d, 1)", "wrong-type", "Acá hace falta el nombre de un dato, entre comillas, y llegó un número."],
    ["x <- json.claves([1])", "wrong-type", "Acá hace falta un JSON y llegó una lista."],
    ["x <- json.valores(MAPA())", "wrong-type", "Acá hace falta un JSON y llegó un mapa."],
    ['x <- json.cantidad("{}")', "wrong-type", "Acá hace falta un JSON y llegó un texto."],
    ["x <- json.obtener(d)", "data-count", "La cantidad de datos no coincide: obtener recibe 2 (un JSON y el nombre o la posición de un dato) y le pasaste 1."]
  ])("%s", (line, code, message) => {
    expect(withJson(DATA + line)).toEqual({ line: 4, code, message });
  });

  it("does not exist without importing it, and the rest of a JSON needs no module", () => {
    expect(main(`${DATA}x <- json.claves(d)`)).toMatchObject({ code: "module-not-imported" });
    expect(main('d <- { "a": 1 }\nd.a <- d.a + 1\nd.b <- 3\nESCRIBIR d')).toEqual(['{ "a": 2, "b": 3 }']);
  });

  it("leaves CLAVES and TIENE for the others", () => {
    expect(main('m <- MAPA()\nPONER(m, "a", 1)\nc <- CONJUNTO()\nAGREGAR(c, 2)\nESCRIBIR CLAVES(m), TIENE(m, "a"), TIENE(c, 3)')).toEqual(["[a]verdaderofalso"]);
    expect(main("x <- CLAVES({})")).toEqual({ line: 2, code: "json-by-module", message: "CLAVES es de los mapas, y llegó un JSON: eso es del módulo json, con json.claves." });
    expect(main('x <- TIENE({}, "a")')).toEqual({
      line: 2,
      code: "json-by-module",
      message: "TIENE es de los mapas y los conjuntos, y llegó un JSON: eso es del módulo json, con json.tiene."
    });
  });

  it("treats the names of JavaScript, and the ones of the modules, as any other", () => {
    for (const name of ["__proto__", "constructor", "toString"]) {
      expect(withJson(`d <- {}\nESCRIBIR json.tiene(d, "${name}")\nd.${name} <- 1\nESCRIBIR json.obtener(d, "${name}")`)).toEqual(["falso", "1"]);
      expect(withJson(`x <- json.${name}({})`)).toMatchObject({ code: "member-unknown" });
    }
    for (const name of ["json", "JSON", "numeros", "pista", "cada", "en", "CADA", "EN"]) {
      expect(main(`${name} <- { "a": 1 }\n${name}.a <- 2\nESCRIBIR ${name}.a`)).toEqual(["2"]);
      expect(run(`FUNCION ${name}(a)\nRETORNAR a\nFIN FUNCION\nINICIO\nESCRIBIR ${name}(1)\nFIN`)).toEqual(["1"]);
    }
  });
});

describe("PARA CADA", () => {
  it("goes over each kind of data, with one name and with two", () => {
    const map = 'm <- MAPA()\nPONER(m, "a", 1)\nPONER(m, 2, "b")\n';
    const set = 'c <- CONJUNTO()\nAGREGAR(c, "x")\nAGREGAR(c, "y")\n';
    const one = (data: string) => `PARA CADA k EN ${data} HACER\nESCRIBIR k\nFIN PARA`;
    const two = (data: string) => `PARA CADA k, v EN ${data} HACER\nESCRIBIR k, "=", v\nFIN PARA`;
    expect(main(one("[7, 9]"))).toEqual(["7", "9"]);
    expect(main(two("[7, 9]"))).toEqual(["1=7", "2=9"]);
    expect(main(one('{ "a": 1, "b": NADA }'))).toEqual(["a", "b"]);
    expect(main(two('{ "a": 1, "b": NADA }'))).toEqual(["a=1", "b=NADA"]);
    expect(main(map + one("m"))).toEqual(["a", "2"]);
    expect(main(map + two("m"))).toEqual(["a=1", "2=b"]);
    expect(main(set + one("c"))).toEqual(["x", "y"]);
    expect(main(set + two("c"))).toEqual(["1=x", "2=y"]);
    for (const empty of ["[]", "{}", "MAPA()", "CONJUNTO()"]) expect(main(`${two(empty)}\nESCRIBIR "fin"`)).toEqual(["fin"]);
  });

  it("is written in lower case, over several lines and in any block, and can be left with RETORNAR", () => {
    expect(main("para cada x en [1, 2] hacer\nescribir x\nfin para")).toEqual(["1", "2"]);
    expect(main("PARA CADA x EN [\n1,\n2\n] HACER\nPARA CADA y EN [x, 9] HACER\nESCRIBIR y\nFIN PARA\nFIN PARA")).toEqual(["1", "9", "2", "9"]);
    expect(run("FUNCION f(l)\nPARA CADA i, x EN l HACER\nSI x > 5 ENTONCES\nRETORNAR i\nFIN SI\nFIN PARA\nRETORNAR 0\nFIN FUNCION\nINICIO\nESCRIBIR f([1, 8, 9])\nESCRIBIR f([])\nFIN")).toEqual(["2", "0"]);
  });

  it("goes over what there was when it started", () => {
    expect(main("l <- [1, 2, 3]\nPARA CADA x EN l HACER\nAGREGAR(l, x)\nl[3] <- 0\nESCRIBIR x\nFIN PARA\nESCRIBIR l")).toEqual(["1", "2", "3", "[1, 2, 0, 1, 2, 3]"]);
    expect(main("l <- [1, 2, 3]\nPARA CADA x EN l HACER\ny <- QUITAR(l, 1)\nESCRIBIR x\nFIN PARA\nESCRIBIR l")).toEqual(["1", "2", "3", "[]"]);
    expect(main('d <- { "a": 1, "b": 2 }\nPARA CADA k, v EN d HACER\nd.b <- 9\nd.c <- 3\nESCRIBIR k, v\nFIN PARA')).toEqual(["a1", "b2"]);
    expect(main("m <- MAPA()\nPONER(m, 1, 1)\nPONER(m, 2, 2)\nPARA CADA k EN m HACER\nBORRAR(m, k)\nPONER(m, k + 10, 0)\nESCRIBIR k\nFIN PARA\nESCRIBIR CLAVES(m)")).toEqual(["1", "2", "[11, 12]"]);
  });

  it("does not change the data when something is saved in its names, which are kept after it", () => {
    expect(main('l <- [1, 2]\nPARA CADA i, x EN l HACER\nx <- 0\ni <- 7\nFIN PARA\nESCRIBIR l, i, x\nd <- { "a": 1 }\nPARA CADA k, v EN d HACER\nv <- 5\nFIN PARA\nESCRIBIR d')).toEqual(["[1, 2]70", '{ "a": 1 }']);
  });

  it("shares its names with the functions that say USA", () => {
    expect(run("FUNCION f() USA x\nESCRIBIR x\nFIN FUNCION\nINICIO\nPARA CADA x EN [4, 5] HACER\nf()\nFIN PARA\nFIN")).toEqual(["4", "5"]);
  });

  it("leaves CADA and EN as names everywhere else", () => {
    expect(main("PARA cada <- 1 HASTA 2 HACER\nESCRIBIR cada\nFIN PARA\nPARA CADA <- 3 HASTA 3 HACER\nESCRIBIR CADA\nFIN PARA")).toEqual(["1", "2", "3"]);
    expect(main("en <- [5, 6]\nPARA CADA cada EN en HACER\nESCRIBIR cada\nFIN PARA\nPARA CADA en EN en HACER\nESCRIBIR en\nFIN PARA")).toEqual(["5", "6", "5", "6"]);
    expect(main("cada <- 1\nESCRIBIR cada + 1")).toEqual(["2"]);
  });

  it.each([
    ["PARA CADA x [1] HACER\nFIN PARA", "each-form", "Falta EN en este PARA CADA: va antes de lo que se recorre."],
    ["PARA CADA x HACER\nFIN PARA", "each-form", "Falta EN en este PARA CADA: va antes de lo que se recorre."],
    ["PARA CADA x DE [1] HACER\nFIN PARA", "each-form", "En un PARA CADA, antes de lo que se recorre va EN, no DE."],
    ["PARA CADA x in [1] HACER\nFIN PARA", "each-form", "En un PARA CADA, antes de lo que se recorre va EN, no in."],
    ["PARA CADA x, y, z EN [1] HACER\nFIN PARA", "each-form", "Un PARA CADA lleva uno o dos nombres, y este tiene más."],
    ["PARA CADA x, x EN [1] HACER\nFIN PARA", "each-form", "El nombre x está dos veces en este PARA CADA."],
    ["PARA x EN [1] HACER\nFIN PARA", "each-form", "Falta CADA: para recorrer datos se escribe PARA CADA x EN."],
    ["PARA k, v EN [1] HACER\nFIN PARA", "each-form", "Falta CADA: para recorrer datos se escribe PARA CADA k, v EN."],
    ["PARA x IN [1] HACER\nFIN PARA", "each-form", "Falta CADA: para recorrer datos se escribe PARA CADA x EN."],
    ["PARA CADA EN [1] HACER\nFIN PARA", "name-missing", "Falta el nombre antes de EN."],
    ["PARA CADA\nFIN PARA", "name-missing", "Falta el nombre después de CADA."],
    ["PARA CADA x EN\nFIN PARA", "value-missing", undefined],
    ["PARA CADA x EN [1]\nFIN PARA", "header-end-missing", "Falta HACER al final de este PARA."],
    ["PARA CADA x EN [1] HACER", "end-missing", "Falta FIN PARA para cerrar este PARA."],
    ["FOR EACH x IN [1] HACER\nFIN PARA", "foreign-word", "En este lenguaje, FOR EACH se escribe PARA CADA."],
    ["foreach x IN [1] HACER\nFIN PARA", "foreign-word", "En este lenguaje, foreach se escribe PARA CADA."],
    ["PARA CADA x EN 3 HACER\nFIN PARA", "each-value", "PARA CADA recorre una lista, un conjunto, un mapa o un JSON, y acá llegó un número."],
    ['PARA CADA x EN "hola" HACER\nFIN PARA', "each-value", "PARA CADA recorre una lista, un conjunto, un mapa o un JSON, y acá llegó un texto."],
    ["PARA CADA x EN PILA() HACER\nFIN PARA", "each-value", "PARA CADA recorre una lista, un conjunto, un mapa o un JSON, y acá llegó una pila."]
  ])("%s", (lines, code, message) => {
    expect(main(lines)).toMatchObject({ line: 2, code, ...(message && { message }) });
  });

  it("keeps the errors of the PARA that counts", () => {
    expect(main("PARA i = 1 HASTA 2 HACER\nFIN PARA")).toMatchObject({ code: "for-arrow-missing" });
    expect(main("PARA cada = 1 HASTA 2 HACER\nFIN PARA")).toMatchObject({ code: "for-arrow-missing" });
    expect(main("PARA i 1 HASTA 2 HACER\nFIN PARA")).toMatchObject({ code: "for-arrow-missing" });
    expect(main("FOR i <- 1")).toMatchObject({ message: "En este lenguaje, FOR se escribe PARA." });
    expect(main("SIEMPRE x = 1\nPARA CADA x EN [1] HACER\nFIN PARA")).toMatchObject({ line: 3, code: "value-from-always" });
  });

  it("counts as PARA for what an exercise asks for or forbids", () => {
    const lines = ["INICIO", "PARA CADA x EN [1] HACER", "ESCRIBIR x", "FIN PARA", "FIN"];
    const tests = [{ inputs: [], output: ["1"] }];
    expect(checkProgram(lines, { tests, mustUse: ["PARA"] })).toBeUndefined();
    expect(checkProgram(lines, { tests, mustUse: ["PARA CADA"] })).toBeUndefined();
    expect(checkProgram(lines, { tests, avoid: ["PARA"] })).toEqual({ forbidden: "PARA" });
    const counts = ["INICIO", "PARA x <- 1 HASTA 1 HACER", "ESCRIBIR x", "FIN PARA", "FIN"];
    expect(checkProgram(counts, { tests, mustUse: ["PARA CADA"] })).toEqual({ missing: "PARA CADA" });
  });

  it("has the limits of any repetition", () => {
    expect(main("l <- VECTOR(10000)\nPARA CADA a EN l HACER\nPARA CADA b EN l HACER\nFIN PARA\nFIN PARA")).toMatchObject({ code: "too-many-steps" });
  });

  it("goes over pieces mixed with other things", () => {
    const session = open('b <- NUEVO pantalla.Boton("b")\nv.agregar(b)\nPARA CADA p EN [b, c, 3] HACER\nESCRIBIR p\nFIN PARA');
    expect(session.error).toBeUndefined();
    expect(session.output).toEqual(["un objeto Boton", "un objeto Campo", "3"]);
    expect(open("PARA CADA c EN [1] HACER\nFIN PARA").error?.code).toBe("piece-replaced");
  });
});

describe("a Campo", () => {
  it("has a pista, that a text builds too, and a valor", () => {
    const session = open('d <- NUEVO pantalla.Campo({ "pista": "Nombre", "valor": "Ana" })\nv.agregar(d)\nc.pista <- c.pista + "?"\nESCRIBIR d.pista, d.valor, c.pista, c.valor');
    expect(session.error).toBeUndefined();
    expect(session.output).toEqual(["NombreAnaTu edad?"]);
    expect(session.view.pieces).toMatchObject([{ type: "campo", text: "Tu edad?", value: "" }, { type: "campo", text: "Nombre", value: "Ana" }]);
  });

  const HAS = "tiene pista, valor, color, visible, x, y, ancho y alto";
  it.each([
    ["x <- c.texto", `Un Campo no tiene texto: ${HAS}, y sabe mover, cuando y olvidar.`],
    ['c.texto <- "a"', `Un Campo no tiene texto: ${HAS}.`],
    ['x <- NUEVO pantalla.Campo({ "texto": "a" })', `Un Campo no tiene texto: ${HAS}.`],
    ['x <- NUEVO pantalla.Boton({ "pista": "a" })', "Un Boton no tiene pista: tiene texto, color, visible, x, y, ancho y alto."],
    ['h <- NUEVO pantalla.Lienzo("Hoja")\nh.texto <- "a"', "Un Lienzo no tiene texto: tiene color, visible, x, y, ancho y alto."]
  ])("%s", (line, message) => expect(open(line).error).toMatchObject({ code: "member-unknown", message }));
});

describe("the module numeros", () => {
  const asks = (value: string) => {
    const session = open('FUNCION f(e) USA c\nESCRIBIR numeros.es_numero(e.valor), numeros.es_numero(c.valor)\nFIN FUNCION\nc.cuando("escribir", f)');
    session.send({ type: "write", piece: "c", value });
    expect(session.error).toBeUndefined();
    return session.output[0];
  };

  it("says whether what was written can be used in a sum", () => {
    for (const number of ["7", "-3", "2.5", "0"]) expect(asks(number)).toBe("verdaderoverdadero");
    for (const text of ["nueve", "", "1,5", "007", "7 años"]) expect(asks(text)).toBe("falsofalso");
    const read = (input: string) => run("IMPORTAR numeros\nINICIO\nLEER n\nESCRIBIR numeros.es_numero(n)\nFIN", [input]);
    expect([read("9"), read("nueve"), read("")]).toEqual([["verdadero"], ["falso"], ["falso"]]);
  });

  it("says that the piece itself is not what was written in it", () => {
    expect(open("x <- numeros.es_numero(c)").error).toMatchObject({ code: "object-as-text", message: "Eso es un Campo, no un texto." });
    expect(open("x <- numeros.es_numero()").error).toMatchObject({ code: "data-count" });
  });
});

describe("the catalogs", () => {
  it("are plain data that says all that a program can use", () => {
    for (const catalog of [MODULE_CATALOG, PIECE_CATALOG, EVENT_CATALOG]) expect(JSON.parse(JSON.stringify(catalog))).toEqual(catalog);
    expect(MODULE_CATALOG.map(({ name }) => name)).toEqual(["pantalla", "reloj", "azar", "json", "numeros"]);
    expect(MODULE_CATALOG.find(({ name }) => name === "json")).toEqual({
      name: "json",
      pieces: [],
      functions: [
        { name: "claves", takes: 1 },
        { name: "valores", takes: 1 },
        { name: "cantidad", takes: 1 },
        { name: "obtener", takes: 2 },
        { name: "tiene", takes: 2 }
      ]
    });
    expect(PIECE_CATALOG.find(({ name }) => name === "Campo")).toEqual({
      name: "Campo",
      type: "campo",
      attributes: ["pista", "valor", "color", "visible", "x", "y", "ancho", "alto"],
      actions: [{ name: "mover", takes: 2 }, { name: "cuando", takes: 2 }, { name: "olvidar", takes: 2 }],
      events: ["tocar", "acercar", "arrastrar", "escribir"]
    });
  });

  it("say what each event brings and how the host sends it", () => {
    for (const { name, sends, pieces, data } of EVENT_CATALOG) {
      const kind = pieces.at(-1)!;
      const own = kind === "Ventana" ? "" : `p <- NUEVO pantalla.${kind}("a")\nv.agregar(p)\n`;
      const session = open(`${own}${kind === "Ventana" ? "v" : "p"}.cuando("${name}", (e) -> 1)`);
      session.send({ type: sends, piece: kind === "Ventana" ? "v" : "p", x: 1, y: 1, value: "a", key: "a" } as WindowEvent);
      expect(session.happened.map(({ event, data: brought, calls }) => [event, Object.keys(brought), calls])).toEqual([[name, data, [null]]]);
    }
  });
});

describe("the examples of this round", () => {
  it("reads a program as it is in the specs", () => {
    const code = `IMPORTAR json
INICIO
  ana <- { "nombre": "Ana", "edad": 7 }
  PARA CADA clave, valor EN ana HACER
    ESCRIBIR clave, ": ", valor
  FIN PARA
  SI json.tiene(ana, "edad") ENTONCES
    ESCRIBIR json.cantidad(ana)
  FIN SI
FIN`;
    expect(tracePseudocode(programLines(code)).output).toEqual(["nombre: Ana", "edad: 7", "2"]);
  });
});
