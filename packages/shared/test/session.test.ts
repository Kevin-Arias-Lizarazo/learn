import { describe, expect, it } from "vitest";
import {
  COLOURS,
  hasWindow,
  KEYS,
  openProgram,
  runPseudocode,
  type ProgramDevice,
  type ProgramSession,
  type WindowEvent,
  type WindowView
} from "../src/index.js";

const device: ProgramDevice = {
  now: () => new Date(2025, 5, 15, 9, 30, 12),
  random: () => 0.5,
  size: () => ({ width: 360, height: 640 }),
  touch: () => ({ x: 3, y: 4 }),
  position: () => ({ x: 20, y: 80 }),
  name: () => "prueba"
};
const PIECES = `VENTANA "Mi ventana"
  TEXTO aviso "Hola"
  BOTON sumar "Sumar"
  CAMPO nombre "Tu nombre"
  DIBUJO cara "🙂"
  LIENZO hoja
FIN VENTANA`;
/** The first line after the window is line 8. */
const open = (text: string, other: Partial<ProgramDevice> = {}) =>
  openProgram(`${PIECES}\n${text}`.split("\n"), { ...device, ...other });
const raw = (text: string) => openProgram(text.split("\n"), device);
const piece = ({ view }: { view: WindowView }, id: string) => view.pieces.find((one) => one.id === id)!;
const text = (from: { view: WindowView }, id = "aviso") => piece(from, id).text;
/** What a line put in `aviso` when the window opens. */
const shown = (expression: string, other: Partial<ProgramDevice> = {}) => {
  const session = open(`aviso <- ${expression}`, other);
  expect(session.error).toBeUndefined();
  return text(session);
};
const touch = (id: string, x = 1, y = 2): WindowEvent => ({ type: "touch", piece: id, x, y });

describe("the window", () => {
  it("opens with its pieces in order, without any reaction", () => {
    const session = raw(PIECES);
    expect(session.error).toBeUndefined();
    expect(session.output).toEqual([]);
    expect(session.view).toEqual({
      title: "Mi ventana",
      pieces: [
        { id: "aviso", type: "texto", text: "Hola", hidden: false },
        { id: "sumar", type: "boton", text: "Sumar", hidden: false },
        { id: "nombre", type: "campo", text: "Tu nombre", value: "", hidden: false },
        { id: "cara", type: "dibujo", text: "🙂", hidden: false },
        { id: "hoja", type: "lienzo", text: "", hidden: false, marks: [] }
      ]
    });
  });

  it("reads its words in lower case and with accents", () => {
    const session = raw('ventana "V"\nbotón uno "1"\nfin ventana\ncuando TOCAN uno hacer\nuno <- 2\nfin cuando');
    expect(session.error).toBeUndefined();
    expect(text(session.send(touch("uno")), "uno")).toBe("2");
  });

  it("runs INICIO before the window opens, wherever it is written", () => {
    const session = open('CUANDO abren ventana HACER\naviso <- aviso + "b"\nESCRIBIR 2\nFIN CUANDO\nINICIO\naviso <- "a"\nESCRIBIR 1\nFIN');
    expect(session.error).toBeUndefined();
    expect(session.output).toEqual(["1", "2"]);
    expect(text(session)).toBe("ab");
  });

  it("gives a view that can be sent as JSON", () => {
    const session = open('PINTAR(hoja, 1, 2, "rojo")\nMOVER(sumar, 3, 4)\nCOLOR(cara, "azul")\naviso <- [1, 2]');
    expect(JSON.parse(JSON.stringify(session.view))).toStrictEqual(session.view);
    expect(text(session)).toBe("[1, 2]");
  });

  it("does not change a view already given, nor lets the host change the program", () => {
    const session = open('CUANDO tocan sumar HACER\naviso <- aviso + "!"\nFIN CUANDO');
    const first = session.view;
    const second = session.send(touch("sumar")).view;
    expect(first.pieces[0]!.text).toBe("Hola");
    (second.pieces[0] as { text: string }).text = "otro";
    expect(text(session.send(touch("sumar")))).toBe("Hola!!");
  });
});

describe("names of the pieces", () => {
  it("shares variables and pieces between the reactions", () => {
    const session = open("n <- 0\nCUANDO tocan sumar HACER\nn <- n + 1\nFIN CUANDO\nCUANDO tocan cara HACER\naviso <- n\nFIN CUANDO");
    session.send(touch("sumar"));
    session.send(touch("sumar"));
    expect(text(session.send(touch("cara")))).toBe("2");
  });

  it("reads a CAMPO as LEER does", () => {
    const session = open("CUANDO escriben nombre HACER\nSI nombre == 7 ENTONCES\naviso <- nombre + 1\nSI NO\naviso <- nombre\nFIN SI\nFIN CUANDO");
    const write = (value: string) => session.send({ type: "write", piece: "nombre", value });
    expect(text(write("7"))).toBe("8");
    expect(text(write("Ana"))).toBe("Ana");
    expect(piece(session, "nombre")).toMatchObject({ text: "Tu nombre", value: "Ana" });
    expect(text(write("9".repeat(400)))).toBe("9".repeat(400));
  });

  it("empties a CAMPO by assigning it and keeps its label", () => {
    const session = open('CUANDO tocan sumar HACER\nnombre <- ""\nFIN CUANDO');
    session.send({ type: "write", piece: "nombre", value: "Ana" });
    expect(piece(session.send(touch("sumar")), "nombre")).toMatchObject({ text: "Tu nombre", value: "" });
  });

  it("changes a piece from a function, where a parameter with that name wins", () => {
    const session = open(
      'FUNCION saludar(quien)\naviso <- "Hola, " + quien\nFIN FUNCION\nFUNCION nada(cara)\ncara <- 1\nFIN FUNCION\nsaludar("Ana")\nnada(2)'
    );
    expect(session.error).toBeUndefined();
    expect([text(session), text(session, "cara")]).toEqual(["Hola, Ana", "🙂"]);
  });

  it("lets a function have the name of a piece", () => {
    const session = open("FUNCION sumar(a, b)\nRETORNAR a + b\nFIN FUNCION\naviso <- sumar(1, 2)");
    expect([text(session), text(session, "sumar")]).toEqual(["3", "Sumar"]);
  });

  it("keeps a TEXTO up to date with SIEMPRE", () => {
    const session = open('n <- 1\nSIEMPRE aviso = "Van " + n\nCUANDO tocan sumar HACER\nn <- n + 1\nFIN CUANDO');
    expect(text(session)).toBe("Van 1");
    expect(text(session.send(touch("sumar")))).toBe("Van 2");
  });

  it("works out a SIEMPRE of the clock each second, without any reaction", () => {
    let second = 1;
    const session = open("SIEMPRE aviso = SEGUNDO()", { now: () => new Date(2025, 0, 1, 0, 0, second) });
    second = 2;
    expect(text(session.send({ type: "second" }))).toBe("2");
  });

  it("points at the SIEMPRE that fails", () => {
    const session = open("n <- 1\nSIEMPRE aviso = 10 / n\nCUANDO tocan sumar HACER\nn <- 0\nFIN CUANDO");
    const { view, error } = session.send(touch("sumar"));
    expect(error).toEqual({ line: 9, message: "No se puede dividir por cero." });
    expect(text({ view })).toBe("10");
  });

  it("treats the names of JavaScript as any other", () => {
    const session = raw(
      'VENTANA "V"\nBOTON __proto__ "a"\nTEXTO constructor "b"\nFIN VENTANA\nCUANDO tocan __proto__ HACER\nconstructor <- __proto__\nFIN CUANDO'
    );
    expect(session.error).toBeUndefined();
    expect(text(session.send(touch("__proto__")), "constructor")).toBe("a");
    expect(session.send(touch("toString")).error).toBeUndefined();
  });

  it("works with classes and objects", () => {
    const session = open(
      "OBJETO caja\ntotal <- 0\nACCION sumar(n)\ntotal <- total + n\naviso <- total\nFIN ACCION\nFIN OBJETO\nCUANDO tocan sumar HACER\ncaja.sumar(5)\nFIN CUANDO"
    );
    session.send(touch("sumar"));
    expect(text(session.send(touch("sumar")))).toBe("10");
  });
});

describe("events", () => {
  const cases: [written: string, event: WindowEvent][] = [
    ["tocan sumar", touch("sumar")],
    ["tocan hoja", touch("hoja")],
    ["escriben nombre", { type: "write", piece: "nombre", value: "a" }],
    ["acercan sumar", { type: "near", piece: "sumar", x: 1, y: 2 }],
    ["arrastran hoja", { type: "drag", piece: "hoja", x: 1, y: 2 }],
    ["pasa segundo", { type: "second" }],
    ["cambia ventana", { type: "resize" }],
    ["aprietan a", { type: "key", key: "a" }],
    ["aprietan A", { type: "key", key: "a" }],
    ["aprietan ñ", { type: "key", key: "Ñ" }],
    ["aprietan 7", { type: "key", key: "7" }],
    ...KEYS.map((key): [string, WindowEvent] => [`aprietan ${key}`, { type: "key", key }])
  ];
  it.each(cases)("answers %s and nothing else", (written, event) => {
    const session = open(`CUANDO ${written} HACER\nESCRIBIR 1\nFIN CUANDO`);
    expect(session.error).toBeUndefined();
    for (const [, other] of cases) session.send(other);
    const mine = cases.filter(([, other]) => JSON.stringify(other).toLowerCase() === JSON.stringify(event).toLowerCase());
    expect(session.output).toEqual(mine.map(() => "1"));
  });

  it("runs every reaction to the same event, in order", () => {
    const session = open("CUANDO tocan sumar HACER\nESCRIBIR 1\nFIN CUANDO\nCUANDO tocan sumar HACER\nESCRIBIR 2\nFIN CUANDO");
    session.send(touch("sumar"));
    expect(session.output).toEqual(["1", "2"]);
  });

  it("ignores what happens to a hidden or unknown piece, and what makes no sense", () => {
    const session = open(
      "ESCONDER(sumar)\nCUANDO tocan sumar HACER\nESCRIBIR 1\nFIN CUANDO\nCUANDO escriben nombre HACER\nESCRIBIR 2\nFIN CUANDO"
    );
    const before = session.view;
    const strange = [
      touch("sumar"),
      touch("otro"),
      { type: "write", piece: "sumar", value: "x" },
      { type: "write", piece: "nombre", value: 3 },
      { type: "key", key: "F13" },
      { type: "key" },
      { type: "abren" },
      { type: "__proto__" },
      {},
      null
    ] as WindowEvent[];
    for (const event of strange) expect(session.send(event).error).toBeUndefined();
    expect(session.output).toEqual([]);
    expect(session.view).toEqual(before);
  });

  it("keeps two sessions apart", () => {
    const program = "n <- 0\nCUANDO tocan sumar HACER\nn <- n + 1\naviso <- n\nFIN CUANDO";
    const [a, b] = [open(program), open(program)];
    a.send(touch("sumar"));
    a.send(touch("sumar"));
    b.send(touch("sumar"));
    expect([text(a), text(b)]).toEqual(["2", "1"]);
  });

  it("takes no more events once closed", () => {
    const session = open("CUANDO tocan sumar HACER\nESCRIBIR 1\nFIN CUANDO");
    session.close();
    expect(session.send(touch("sumar"))).toEqual({ view: session.view });
    expect(session.output).toEqual([]);
  });

  it("makes the events that arrive during another one wait, at most 50", () => {
    let session: ProgramSession | undefined;
    let sent = false;
    session = open("n <- 0\nCUANDO tocan sumar HACER\nx <- HORA()\nn <- n + 1\naviso <- n\nFIN CUANDO", {
      now: () => {
        if (!sent) {
          sent = true;
          for (let i = 0; i < 80; i += 1) session!.send(touch("sumar"));
        }
        return new Date(0);
      }
    });
    expect(text(session.send(touch("sumar")))).toBe("51");
  });

  it("ends although the host sends an event inside each event", () => {
    let session: ProgramSession | undefined;
    session = open("CUANDO tocan sumar HACER\nx <- HORA()\nFIN CUANDO", {
      now: () => {
        session!.send(touch("sumar"));
        return new Date(0);
      }
    });
    expect(session.send(touch("sumar")).error).toBeUndefined();
  });
});

describe("data of the device", () => {
  it.each([
    ["HORA()", "9"],
    ["hora()", "9"],
    ["MINUTO()", "30"],
    ["SEGUNDO()", "12"],
    ["DIA()", "15"],
    ["MES()", "6"],
    ["AZAR(1, 6)", "4"],
    ["AZAR(6, 1)", "4"],
    ["ANCHO()", "360"],
    ["ALTO()", "640"],
    ["TOQUE_X()", "3"],
    ["TOQUE_Y()", "4"],
    ["POSICION_X(sumar)", "20"],
    ["POSICION_Y(sumar)", "80"],
    ["DISPOSITIVO()", "prueba"]
  ])("reads %s", (expression, expected) => expect(shown(expression)).toBe(expected));

  it("lets a variable have the same name in lower case", () => {
    const session = open("hora <- HORA()\naviso <- hora");
    expect(session.error).toBeUndefined();
    expect(text(session)).toBe("9");
  });

  it("gives the last touch of the events", () => {
    const session = open('CUANDO arrastran hoja HACER\naviso <- TOQUE_X() + "," + TOQUE_Y()\nFIN CUANDO');
    expect(text(session.send({ type: "drag", piece: "hoja", x: 50, y: 60 }))).toBe("50,60");
    expect(text(session.send({ type: "drag", piece: "hoja", x: NaN, y: -1e300 }))).toBe("0,-100000");
  });

  it.each([NaN, Infinity, -Infinity, -5, 1e300, undefined, "x"])("survives a host that gives %s", (value) => {
    const strange = value as number;
    const point = () => ({ x: strange, y: strange });
    const session = open(
      "aviso <- [HORA(), MES(), AZAR(1, 6), ANCHO(), ALTO(), TOQUE_X(), POSICION_X(sumar)]\nMOVER(sumar, TOQUE_X(), POSICION_Y(cara))",
      { now: () => new Date(strange), random: () => strange, size: () => ({ width: strange, height: strange }), touch: point, position: point }
    );
    expect(session.error).toBeUndefined();
    const numbers = JSON.parse(text(session)) as number[];
    expect(numbers.every((one) => Number.isInteger(one) && Math.abs(one) <= 100_000)).toBe(true);
    expect(numbers[2]).toBeGreaterThanOrEqual(1);
    expect(numbers[2]).toBeLessThanOrEqual(6);
    expect(numbers[3]).toBeGreaterThanOrEqual(0);
    expect(JSON.parse(JSON.stringify(session.view))).toStrictEqual(session.view);
  });

  it("does not break when the host throws or does not know a position", () => {
    expect(shown("POSICION_X(sumar)", { position: () => undefined })).toBe("0");
    const session = open("aviso <- HORA()", {
      now: () => {
        throw new Error("no clock");
      }
    });
    expect(session.error).toEqual({ line: 8, message: "No se pudo seguir con esta línea." });
  });
});

describe("what a program does to a piece", () => {
  it("moves it out of the order and knows its new position at once", () => {
    const session = open('MOVER(sumar, 10, 25.5)\naviso <- POSICION_X(sumar) + "," + POSICION_Y(sumar)');
    expect(piece(session, "sumar")).toMatchObject({ x: 10, y: 25.5 });
    expect(text(session)).toBe("10,25.5");
  });

  it("hides it and shows it again", () => {
    const session = open("ESCONDER(cara)\nCUANDO tocan sumar HACER\nMOSTRARSE(cara)\nFIN CUANDO");
    expect(piece(session, "cara").hidden).toBe(true);
    expect(piece(session.send(touch("sumar")), "cara").hidden).toBe(false);
  });

  it.each([...COLOURS])("gives it the colour %s", (colour) => {
    expect(piece(open(`COLOR(sumar, "${colour}")`), "sumar").colour).toBe(colour);
  });

  it("reads a colour in capitals and without accents", () => {
    expect(piece(open('COLOR(sumar, "MARRON")'), "sumar").colour).toBe("marrón");
  });

  it("paints and erases a LIENZO", () => {
    const session = open('PINTAR(hoja, 1, 2, "rojo")\nLINEA(hoja, 1, 2, 3, 4, "azul")\nCUANDO tocan sumar HACER\nLIMPIAR(hoja)\nFIN CUANDO');
    expect(piece(session, "hoja").marks).toEqual([
      { x: 1, y: 2, colour: "rojo" },
      { x: 1, y: 2, x2: 3, y2: 4, colour: "azul" }
    ]);
    expect(piece(session.send(touch("sumar")), "hoja").marks).toEqual([]);
  });
});

describe("messages of a window", () => {
  const list = "rojo, naranja, amarillo, verde, celeste, azul, violeta, rosa, marrón, gris, negro o blanco";
  const events = "tocan, escriben, acercan, arrastran, aprietan, pasa segundo, abren ventana y cambia ventana";
  const kinds = "Adentro de una VENTANA solo van piezas: TEXTO, BOTON, CAMPO, DIBUJO o LIENZO.";
  /** Whole programs. */
  const whole: [name: string, program: string, line: number, message: string][] = [
    ["a piece without name", 'VENTANA "V"\nBOTON "Sumar"\nFIN VENTANA', 2, 'Falta el nombre de este BOTON: se escribe BOTON sumar "Sumar".'],
    ["a piece without text", 'VENTANA "V"\nTEXTO aviso\nFIN VENTANA', 2, 'Falta el texto de este TEXTO entre comillas: se escribe TEXTO aviso "Hola".'],
    ["a name with spaces", 'VENTANA "V"\nBOTON mi boton "a"\nFIN VENTANA', 2, "Un nombre no lleva espacios ni guiones: podés escribir mi_boton."],
    ["a LIENZO with text", 'VENTANA "V"\nLIENZO hoja "a"\nFIN VENTANA', 2, 'Sobra "a" en esta línea.'],
    ["a repeated name", 'VENTANA "V"\nBOTON a "a"\nTEXTO a "b"\nFIN VENTANA', 3, "Ya hay una pieza que se llama a: elegí otro nombre."],
    ["the name of an OBJETO", 'OBJETO a\nx <- 1\nFIN OBJETO\nVENTANA "V"\nBOTON a "a"\nFIN VENTANA', 5, "Ya hay un OBJETO que se llama a: elegí otro nombre."],
    ["a piece outside VENTANA", 'VENTANA "V"\nFIN VENTANA\nBOTON a "a"', 3, "BOTON va adentro de una VENTANA, antes de FIN VENTANA."],
    ["a piece almost well written", 'VENTANA "V"\nBOTN a "a"\nFIN VENTANA', 2, `${kinds} ¿Quisiste escribir BOTON?`],
    ["an instruction inside VENTANA", 'VENTANA "V"\nESCRIBIR 1\nFIN VENTANA', 2, kinds],
    ["a window without title", "VENTANA\nFIN VENTANA", 1, 'Falta el título de esta VENTANA entre comillas: se escribe VENTANA "Mi ventana".'],
    ["a title without quotes", "VENTANA Hola\nFIN VENTANA", 1, 'Falta el título de esta VENTANA entre comillas: se escribe VENTANA "Mi ventana".'],
    ["a window without end", 'VENTANA "V"\nBOTON a "a"\nCUANDO tocan a HACER\nFIN CUANDO', 1, "Falta FIN VENTANA para cerrar esta VENTANA."],
    ["two windows", 'VENTANA "V"\nFIN VENTANA\nVENTANA "W"\nFIN VENTANA', 3, "VENTANA va una sola vez."],
    ["no window", "INICIO\nESCRIBIR 1\nFIN", 1, 'Falta VENTANA: se escribe VENTANA "Mi ventana" y se cierra con FIN VENTANA.'],
    ["nothing", "", 1, 'Falta VENTANA: se escribe VENTANA "Mi ventana" y se cierra con FIN VENTANA.'],
    ["a window almost well written", 'VENTAN "V"\nFIN VENTANA', 1, 'No conozco la instrucción "VENTAN". ¿Quisiste escribir VENTANA?'],
    ["a window inside INICIO", 'INICIO\nVENTANA "V"\nFIN VENTANA\nFIN', 2, "VENTANA va afuera de INICIO."],
    ["a name of the device for a piece", 'VENTANA "V"\nTEXTO HORA "a"\nFIN VENTANA', 2, "HORA es una función del dispositivo: elegí otro nombre."]
  ];
  it.each(whole)("explains %s", (_, program, line, message) => expect(raw(program).error).toEqual({ line, message }));

  /** Lines after the window of the tests. */
  const inside: [name: string, line: string, message: string][] = [
    ["an event almost well written", "CUANDO tocar sumar HACER\nFIN CUANDO", 'No existe el evento "tocar sumar". ¿Quisiste escribir tocan sumar?'],
    ["an event of the clock that does not exist", "CUANDO pasa minuto HACER\nFIN CUANDO", 'No existe el evento "pasa minuto". ¿Quisiste escribir pasa segundo?'],
    ["an event far from any other", "CUANDO suena timbre HACER\nFIN CUANDO", `No existe el evento "suena timbre": los que hay son ${events}.`],
    ["an event without its piece", "CUANDO tocan HACER\nFIN CUANDO", "Falta el nombre de la pieza después de tocan."],
    ["an event with too much", "CUANDO tocan sumar mucho HACER\nFIN CUANDO", 'Sobra "mucho" en esta línea.'],
    ["an event of a piece that is not there", "CUANDO tocan sumr HACER\nFIN CUANDO", "No hay una pieza que se llame sumr. ¿Quisiste escribir sumar?"],
    ["an event of a piece like no other", "CUANDO tocan zapallo HACER\nFIN CUANDO", "No hay una pieza que se llame zapallo."],
    ["writing where nobody can", "CUANDO escriben sumar HACER\nFIN CUANDO", "escriben solo funciona con un CAMPO, y sumar es un BOTON."],
    ["a key that does not exist", "CUANDO aprietan flecha_ariba HACER\nFIN CUANDO", 'No conozco la tecla "flecha_ariba". ¿Quisiste escribir flecha_arriba?'],
    ["a key like no other", "CUANDO aprietan volumen HACER\nFIN CUANDO", `No conozco la tecla "volumen": va una letra, un número o ${KEYS.slice(0, -1).join(", ")} o ${KEYS.at(-1)}.`],
    ["a colour that does not exist", 'COLOR(sumar, "fucsia")', `El color "fucsia" no existe: podés usar ${list}.`],
    ["a colour without quotes", "COLOR(sumar, rojo)", 'El color va entre comillas: "rojo".'],
    ["a colour that is a number", "COLOR(sumar, 3)", "Acá hace falta el nombre de un color y llegó un número."],
    ["HORA without parentheses", "aviso <- HORA", "HORA es una función del dispositivo: se escribe HORA()."],
    ["hora without parentheses", "aviso <- hora", "HORA es una función del dispositivo: se escribe HORA()."],
    ["AZAR without parentheses", "aviso <- AZAR", "AZAR es una función del dispositivo: se escribe AZAR(1, 6)."],
    ["a value saved in HORA", "HORA <- 5", "HORA es del dispositivo: se lee con HORA() y no se le puede guardar un valor."],
    ["a value saved in HORA()", "HORA() <- 5", "HORA es del dispositivo: se lee con HORA() y no se le puede guardar un valor."],
    ["a PARA that counts with HORA", "PARA HORA <- 1 HASTA 2 HACER\nFIN PARA", "HORA es una función del dispositivo: elegí otro nombre."],
    ["LEER", "LEER nombre", "LEER no va en un programa con VENTANA: para pedir un dato se usa un CAMPO."],
    ["LEER as a function", "aviso <- LEER()", "LEER no va en un programa con VENTANA: para pedir un dato se usa un CAMPO."],
    ["moving what is not there", "MOVER(sumr, 1, 2)", "No hay una pieza que se llame sumr. ¿Quisiste escribir sumar?"],
    ["moving a text", 'MOVER("sumar", 1, 2)', "Primero va el nombre de una pieza, sin comillas: se escribe MOVER(sumar, 10, 20)."],
    ["moving without data", "MOVER()", "Primero va el nombre de una pieza, sin comillas: se escribe MOVER(sumar, 10, 20)."],
    ["moving with less data", "MOVER(sumar, 1)", "La cantidad de datos no coincide: MOVER recibe 3 y le pasaste 2."],
    ["moving to a text", 'MOVER(sumar, "a", 2)', "Acá hace falta un número y llegó un texto."],
    ["painting on a button", 'PINTAR(sumar, 1, 2, "rojo")', "PINTAR solo funciona con un LIENZO, y sumar es un BOTON."],
    ["AZAR with decimals", "aviso <- AZAR(1, 2.5)", "AZAR recibe dos números enteros."],
    ["a function of the device almost well written", 'PINTA(hoja, 1, 2, "rojo")', "La función PINTA no existe. ¿Quisiste escribir PINTAR?"],
    ["a function that gives nothing", "aviso <- ESCONDER(sumar)", "ESCONDER no devuelve ningún valor."],
    ["a text in a LIENZO", 'hoja <- "a"', "hoja es un LIENZO: se usa con PINTAR, LINEA y LIMPIAR."],
    ["reading a LIENZO", "aviso <- hoja", "hoja es un LIENZO: se usa con PINTAR, LINEA y LIMPIAR."],
    ["a piece with other capitals", "aviso <- Nombre", "El nombre Nombre no está definido, pero existe nombre: las mayúsculas y los acentos cuentan."]
  ];
  it.each(inside)("explains %s", (_, program, message) => expect(open(program).error).toEqual({ line: 8, message }));

  it("explains a value saved over a SIEMPRE, also from a function", () => {
    const message = "El valor de aviso sale solo de su SIEMPRE: no se puede cambiar.";
    expect(open("SIEMPRE aviso = 1\naviso <- 2").error).toEqual({ line: 9, message });
    expect(open("FUNCION f()\naviso <- 2\nFIN FUNCION\nSIEMPRE aviso = 1\nf()").error).toEqual({ line: 9, message });
  });

  it("explains a SIEMPRE of a piece inside a function", () => {
    expect(open("FUNCION f()\nSIEMPRE aviso = 2\nFIN FUNCION\nf()").error).toEqual({
      line: 9,
      message: "El SIEMPRE de una pieza va afuera de las funciones."
    });
  });

  it("tells the first line that is wrong", () => {
    expect(open("MOVER(nada, 1, 2)\nCUANDO tocan nadie HACER\nFIN CUANDO").error?.line).toBe(8);
    expect(open("CUANDO tocan nadie HACER\nFIN CUANDO\nMOVER(nada, 1, 2)").error?.line).toBe(8);
  });

  it("shows nothing of a program that is badly written", () => {
    expect(raw("VENTANA").view).toEqual({ title: "", pieces: [] });
  });
});

describe("a reaction that fails", () => {
  it("leaves the last good view and takes no more events", () => {
    const session = open('n <- 2\nCUANDO tocan sumar HACER\nn <- n - 1\nESCRIBIR n\naviso <- "a medias"\naviso <- 10 / n\nFIN CUANDO');
    session.send(touch("sumar"));
    const good = session.view;
    const error = { line: 13, message: "No se puede dividir por cero." };
    expect(session.send(touch("sumar"))).toEqual({ view: good, error });
    expect(text({ view: good })).toBe("10");
    expect(session.output).toEqual(["1", "0"]);
    expect(session.send(touch("sumar"))).toEqual({ view: good, error });
    expect(session.output).toEqual(["1", "0"]);
    expect(session.error).toEqual(error);
  });

  it("leaves the window as it was written when the start fails", () => {
    const session = open('aviso <- "a"\nESCRIBIR 1 / 0');
    expect(session.error?.line).toBe(9);
    expect(text(session)).toBe("Hola");
  });
});

describe("limits of a window", () => {
  it("stops an endless event, with the line of its MIENTRAS, in less than two seconds", () => {
    const session = open("CUANDO tocan sumar HACER\nMIENTRAS 1 > 0 HACER\nx <- 1\nFIN MIENTRAS\nFIN CUANDO");
    const start = performance.now();
    const { error } = session.send(touch("sumar"));
    expect(performance.now() - start).toBeLessThan(2_000);
    expect(error).toEqual({ line: 9, message: "El programa no termina: revisá la condición del MIENTRAS." });
  });

  it("counts steps and lines again for each event", () => {
    const session = open("CUANDO tocan sumar HACER\nPARA i <- 1 HASTA 400 HACER\nESCRIBIR i\naviso <- i\nFIN PARA\nFIN CUANDO");
    for (let i = 0; i < 300; i += 1) session.send(touch("sumar"));
    expect(session.error).toBeUndefined();
    expect(session.output).toHaveLength(500);
    expect(session.output.at(-1)).toBe("400");
  });

  it("answers thousands of events", () => {
    const session = open("n <- 0\nCUANDO tocan sumar HACER\nn <- n + 1\naviso <- n\nFIN CUANDO");
    for (let i = 0; i < 20_000; i += 1) session.send(touch("sumar"));
    expect(text(session)).toBe("20000");
  });

  const pieces = (amount: number) =>
    raw(['VENTANA "V"', ...Array.from({ length: amount }, (_, i) => `BOTON b${i} "b"`), "FIN VENTANA"].join("\n"));
  it("takes 100 pieces and no more", () => {
    expect(pieces(100).view.pieces).toHaveLength(100);
    expect(pieces(101).error).toEqual({ line: 102, message: "Una VENTANA tiene hasta 100 piezas." });
  });

  it("keeps the last 5,000 marks", () => {
    const session = open('PARA i <- 1 HASTA 12000 HACER\nPINTAR(hoja, i, 0, "rojo")\nFIN PARA');
    const marks = piece(session, "hoja").marks!;
    expect([marks.length, marks[0]!.x, marks.at(-1)!.x]).toEqual([5_000, 7_001, 12_000]);
  });

  it("takes texts of 2,000 characters", () => {
    const grow = (times: number) => open(`t <- ""\nPARA i <- 1 HASTA ${times} HACER\nt <- t + "0123456789"\nFIN PARA\naviso <- t`);
    expect(text(grow(200))).toHaveLength(2_000);
    expect(grow(201).error).toEqual({ line: 12, message: "El texto de aviso pasa los 2.000 caracteres." });
    const long = "a".repeat(2_001);
    expect(raw(`VENTANA "V"\nTEXTO a "${long}"\nFIN VENTANA`).error).toEqual({ line: 2, message: "El texto pasa los 2.000 caracteres." });
    const session = open("");
    expect(piece(session.send({ type: "write", piece: "nombre", value: long }), "nombre").value).toHaveLength(2_000);
  });

  it("stops a program that keeps more and more", () => {
    const grow = [
      "l <- []\nCUANDO pasa segundo HACER\nPARA i <- 1 HASTA 90 HACER\nAGREGAR(l, VECTOR(10000))\nFIN PARA\nFIN CUANDO",
      // Hidden in what a function remembers.
      "l <- []\nFUNCION f()\nv <- VECTOR(10000)\nRETORNAR (x) -> v\nFIN FUNCION\nCUANDO pasa segundo HACER\nPARA i <- 1 HASTA 90 HACER\nAGREGAR(l, f())\nFIN PARA\nFIN CUANDO"
    ];
    for (const program of grow) {
      const session = open(program);
      let events = 0;
      while (!session.error && events < 50) {
        session.send({ type: "second" });
        events += 1;
      }
      expect(session.error?.message).toBe("El programa guarda demasiadas cosas: vaciá alguna lista.");
    }
  });

  it("lets a program work hard for long when it keeps little", () => {
    const session = open("CUANDO pasa segundo HACER\nPARA i <- 1 HASTA 90 HACER\nl <- VECTOR(10000)\nFIN PARA\nFIN CUANDO");
    for (let i = 0; i < 20; i += 1) session.send({ type: "second" });
    expect(session.error).toBeUndefined();
  });
});

describe("programs without window", () => {
  it("says where a program with VENTANA is seen", () => {
    expect(runPseudocode(["", ...PIECES.split("\n")])).toEqual({
      output: [],
      error: { line: 2, message: 'Este programa tiene una VENTANA: se mira con "Ver".' }
    });
  });

  it("knows which programs have one", () => {
    expect(hasWindow(PIECES.split("\n"))).toBe(true);
    for (const other of ["INICIO\nventana <- 1\nFIN", 'INICIO\nESCRIBIR "VENTANA"\nFIN', '// VENTANA "a"', 'ESCRIBIR "a', ""]) {
      expect(hasWindow(other.split("\n"))).toBe(false);
    }
  });

  it("keeps the new words as names", () => {
    const names = ["VENTANA", "ventana", "TEXTO", "BOTON", "CAMPO", "HORA", "COLOR", "MOVER", "DIA"];
    const lines = ["INICIO", ...names.map((name, i) => `${name} <- ${i}`), `ESCRIBIR ${names.join(" + ")}`, "FIN"];
    expect(runPseudocode(lines)).toEqual({ output: ["36"] });
    expect(runPseudocode(["FUNCION MOVER(a)", "RETORNAR a", "FIN FUNCION", "INICIO", "ESCRIBIR MOVER(1)", "FIN"])).toEqual({ output: ["1"] });
    for (const field of ["ventana", "VENTANA", "texto", "LIENZO"]) {
      const house = ["CLASE Casa", field, "FIN CLASE", "INICIO", "c <- NUEVO Casa()", `c.${field} <- 2`, `ESCRIBIR c.${field}`, "FIN"];
      expect(runPseudocode(house)).toEqual({ output: ["2"] });
    }
    expect(runPseudocode(["INICIO", "ESCRIBIR HORA()", "FIN"]).error?.message).toBe("La función HORA no existe.");
  });
});
