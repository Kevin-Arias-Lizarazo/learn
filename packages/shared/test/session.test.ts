import { describe, expect, it, vi } from "vitest";
import {
  COLOURS,
  hasWindow,
  KEYS,
  openProgram,
  runPseudocode,
  tracePseudocode,
  type ProgramDevice,
  type ProgramSession,
  type WindowEvent,
  type WindowView
} from "../src/index.js";

const device: ProgramDevice = {
  now: () => new Date(2025, 5, 15, 9, 30, 12),
  random: () => 0.5,
  size: (piece) => (piece ? { width: 120, height: 48 } : { width: 360, height: 640 }),
  position: () => ({ x: 20, y: 80 })
};
const SETUP = `IMPORTAR pantalla
IMPORTAR reloj
IMPORTAR azar
ventana <- NUEVO pantalla.Ventana("Mi ventana")
aviso <- NUEVO pantalla.Texto("Hola")
sumar <- NUEVO pantalla.Boton("Sumar")
nombre <- NUEVO pantalla.Campo("Tu nombre")
cara <- NUEVO pantalla.Dibujo("🙂")
hoja <- NUEVO pantalla.Lienzo("Hoja")
ventana.agregar(aviso)
ventana.agregar(sumar)
ventana.agregar(nombre)
ventana.agregar(cara)
ventana.agregar(hoja)
ventana.abrir()`;
/** The first line after the window. */
const NEXT = 16;
const raw = (text: string, other: Partial<ProgramDevice> = {}) => openProgram(text.split("\n"), { ...device, ...other });
const open = (text: string, other: Partial<ProgramDevice> = {}) => raw(`${SETUP}\n${text}`, other);
const piece = ({ view }: { view: WindowView }, id: string) => view.pieces.find((one) => one.id === id)!;
const text = (from: { view: WindowView }, id = "aviso") => piece(from, id).text;
/** What some lines show, one ESCRIBIR each. */
const says = (lines: string, other: Partial<ProgramDevice> = {}) => {
  const session = open(lines, other);
  expect(session.error).toBeUndefined();
  return session.output;
};
const touch = (id: string, x = 1, y = 2): WindowEvent => ({ type: "touch", piece: id, x, y });
/** A function that shows its event, registered for one of them. */
const listen = (who: string, event: string) => `FUNCION oir(evento)\nESCRIBIR evento\nFIN FUNCION\n${who}.cuando("${event}", oir)`;

describe("IMPORTAR", () => {
  it("brings the names of a module and nothing else does", () => {
    expect(says("ESCRIBIR reloj.hora()\nESCRIBIR azar.entre(1, 6)")).toEqual(["9", "4"]);
    const without = raw('IMPORTAR pantalla\nv <- NUEVO pantalla.Ventana("V")\nv.abrir()\nESCRIBIR reloj.hora()');
    expect(without.error).toEqual({
      line: 4,
      code: "module-not-imported",
      message: "El nombre reloj no está definido: si es el módulo, falta IMPORTAR reloj al principio."
    });
    expect(runPseudocode(["ventana <- NUEVO pantalla.Ventana(1)"]).error).toEqual({
      line: 1,
      message: "El nombre pantalla no está definido: si es el módulo, falta IMPORTAR pantalla al principio."
    });
    for (const name of ["Boton", "hora", "entre", "Ventana"]) {
      expect(runPseudocode(["INICIO", `ESCRIBIR ${name}(1)`, "FIN"]).error?.message).toBe(`La función ${name} no existe.`);
    }
  });

  it("is read in lower case", () => {
    expect(raw('importar pantalla\nv <- nuevo pantalla.Ventana("V")\nv.abrir()').view.title).toBe("V");
  });

  it("works without a window, with INICIO and LEER as always", () => {
    const now = () => new Date(2025, 5, 15, 9, 30, 12);
    const program = ["IMPORTAR reloj", "IMPORTAR azar", "INICIO", "LEER n", "ESCRIBIR n + reloj.minuto() + azar.entre(1, 6)", "FIN"];
    expect(tracePseudocode(program, ["1"], { device: { now: now, random: () => 0 } }).output).toEqual(["32"]);
    expect(runPseudocode(["IMPORTAR azar", "INICIO", "ESCRIBIR azar.entre(3, 3)", "FIN"])).toEqual({ output: ["3"] });
    expect(runPseudocode(["IMPORTAR azar", "ESCRIBIR 1"]).error?.message).toBe("Falta INICIO: el programa empieza con esa palabra.");
  });

  it("does not clash with what the learner calls the same", () => {
    const own = [
      "CLASE Ventana",
      "texto",
      "CONSTRUIR(t)",
      "texto <- t",
      "FIN CONSTRUIR",
      "ACCION abrir()",
      'ESCRIBIR "abro ", texto',
      "FIN ACCION",
      "FIN CLASE",
      "FUNCION hora()",
      "RETORNAR 25",
      "FIN FUNCION"
    ];
    const use = ['mia <- NUEVO Ventana("la mía")', "mia.abrir()", "ESCRIBIR hora()", "Boton <- 1", "ESCRIBIR Boton"];
    const shown = ["abro la mía", "25", "1"];
    expect(runPseudocode([...own, "INICIO", ...use, "pantalla <- 3", "ESCRIBIR pantalla", "FIN"])).toEqual({ output: [...shown, "3"] });
    expect(says([...own, ...use, "ESCRIBIR reloj.hora()"].join("\n"))).toEqual([...shown, "9"]);
  });

  it("keeps its words as names where they are not imported", () => {
    const names = ["VENTANA", "ventana", "pantalla", "reloj", "azar", "IMPORTAR", "importar", "USA", "usa", "cuando", "HORA"];
    const lines = ["INICIO", ...names.map((name, i) => `${name} <- ${i}`), `ESCRIBIR ${names.join(" + ")}`, "FIN"];
    expect(runPseudocode(lines)).toEqual({ output: ["55"] });
    for (const name of ["pantalla", "IMPORTAR", "USA", "texto"]) {
      const house = ["CLASE Casa", name, "FIN CLASE", "INICIO", "c <- NUEVO Casa()", `c.${name} <- 2`, `ESCRIBIR c.${name}`, "FIN"];
      expect(runPseudocode(house)).toEqual({ output: ["2"] });
      expect(runPseudocode([`FUNCION ${name}(a)`, "RETORNAR a", "FIN FUNCION", "INICIO", `ESCRIBIR ${name}(1)`, "FIN"])).toEqual({ output: ["1"] });
    }
    expect(runPseudocode(["INICIO", "ESCRIBIR reloj", "FIN"]).error?.message).toBe(
      "El nombre reloj no está definido: guardá antes un valor o, si es un texto, escribilo entre comillas."
    );
  });

  it.each([
    "reloj <- 1",
    "FUNCION reloj(a)\nFIN FUNCION",
    "FUNCION f(reloj)\nFIN FUNCION",
    "CLASE reloj\nFIN CLASE",
    "OBJETO reloj\nFIN OBJETO",
    "CLASE A\nreloj <- 1\nFIN CLASE",
    "PARA reloj <- 1 HASTA 2 HACER\nFIN PARA",
    "SIEMPRE reloj = 1",
    "f <- (reloj) -> 1"
  ])("says that the name is taken: %s", (line) => {
    const { error } = open(line);
    expect(error).toMatchObject({ code: "name-of-module", message: "reloj es el nombre de un módulo importado: elegí otro nombre." });
  });

  it("knows which programs open a window", () => {
    expect(hasWindow(SETUP.split("\n"))).toBe(true);
    for (const other of ["IMPORTAR azar", "INICIO\npantalla <- 1\nFIN", 'ESCRIBIR "IMPORTAR pantalla"', "// IMPORTAR pantalla", 'ESCRIBIR "a', ""]) {
      expect(hasWindow(other.split("\n"))).toBe(false);
    }
    expect(runPseudocode(["", ...SETUP.split("\n")])).toEqual({
      output: [],
      error: { line: 2, message: 'Este programa abre una ventana: se mira con "Ver".' }
    });
  });

  it("does not run a program without the module as a window", () => {
    expect(raw("INICIO\nESCRIBIR 1\nFIN")).toMatchObject({
      output: [],
      error: { line: 1, code: "window-missing", message: "Este programa no abre una ventana: no importa pantalla." }
    });
    expect(raw("").error?.code).toBe("window-missing");
  });
});

describe("the window", () => {
  it("opens with its pieces in the order they were added, without any reaction", () => {
    const session = open("");
    expect(session.error).toBeUndefined();
    expect(session.view).toEqual({
      id: "ventana",
      open: true,
      title: "Mi ventana",
      pieces: [
        { id: "aviso", type: "texto", text: "Hola", hidden: false },
        { id: "sumar", type: "boton", text: "Sumar", hidden: false },
        { id: "nombre", type: "campo", text: "Tu nombre", value: "", hidden: false },
        { id: "cara", type: "dibujo", text: "🙂", hidden: false },
        { id: "hoja", type: "lienzo", text: "Hoja", hidden: false, marks: [] }
      ]
    });
  });

  it("builds a piece from a JSON of its data", () => {
    const session = raw(`IMPORTAR pantalla
v <- NUEVO pantalla.Ventana({ "texto": "V", "color": "negro" })
b <- NUEVO pantalla.Boton({ "texto": "Acá", "color": "rosa", "visible": falso, "x": 5, "y": 6, "ancho": 200, "alto": 50 })
c <- NUEVO pantalla.Campo({ "pista": "Edad", "valor": 7 })
v.agregar(b)
v.agregar(c)
v.abrir()`);
    expect(session.error).toBeUndefined();
    expect(session.view).toEqual({
      id: "v",
      open: true,
      title: "V",
      colour: "negro",
      pieces: [
        { id: "b", type: "boton", text: "Acá", colour: "rosa", hidden: true, x: 5, y: 6, width: 200, height: 50 },
        { id: "c", type: "campo", text: "Edad", value: "7", hidden: false }
      ]
    });
  });

  it("does not need INICIO, and runs it in its place", () => {
    const session = raw('IMPORTAR pantalla\nESCRIBIR 1\nINICIO\nv <- NUEVO pantalla.Ventana("V")\nESCRIBIR 2\nFIN\nv.abrir()\nESCRIBIR 3');
    expect(session.error).toBeUndefined();
    expect(session.output).toEqual(["1", "2", "3"]);
  });

  it("gives a view that can be sent as JSON and that nobody can use to change the program", () => {
    const session = open('hoja.punto(1, 2, "rojo")\nsumar.mover(3, 4)\nsumar.ancho <- 5\naviso.texto <- [1, 2]\nsumar.cuando("tocar", (e) -> 1)');
    expect(JSON.parse(JSON.stringify(session.view))).toStrictEqual(session.view);
    expect(text(session)).toBe("[1, 2]");
    const first = session.view;
    (first.pieces[0] as { text: string }).text = "otro";
    expect(text(session.send(touch("sumar")))).toBe("[1, 2]");
  });

  it("adds, takes out and puts back a piece while it is open", () => {
    const ids = (session: ProgramSession) => session.view.pieces.map(({ id }) => id).join(" ");
    const session = open(
      'FUNCION sacar(e) USA ventana, sumar\nventana.quitar(sumar)\nFIN FUNCION\nFUNCION poner(e) USA ventana, sumar\nventana.agregar(sumar)\nFIN FUNCION\nsumar.cuando("tocar", sacar)\ncara.cuando("tocar", poner)'
    );
    session.send(touch("sumar"));
    expect(ids(session)).toBe("aviso nombre cara hoja");
    session.send(touch("sumar"));
    session.send(touch("cara"));
    expect(session.error).toBeUndefined();
    expect(ids(session)).toBe("aviso nombre cara hoja sumar");
  });

  it("shows the last window that was opened, and the one before when it is closed", () => {
    const session = open(
      'otra <- NUEVO pantalla.Ventana("Otra")\nFUNCION abrir(e) USA otra\notra.abrir()\nFIN FUNCION\nFUNCION cerrar(e) USA otra, ventana\notra.cerrar()\nventana.cerrar()\nventana.cerrar()\nventana.abrir()\notra.cerrar()\nFIN FUNCION\nsumar.cuando("tocar", abrir)\notra.cuando("tocar", cerrar)'
    );
    expect(session.send(touch("sumar")).view.title).toBe("Otra");
    expect(session.send(touch("sumar")).view.title).toBe("Otra");
    expect(session.send(touch("otra")).view.title).toBe("Mi ventana");
  });

  it("is over when its window is closed", () => {
    const session = open(
      `FUNCION adios(e) USA ventana\nventana.cerrar()\nFIN FUNCION\nsumar.cuando("tocar", adios)\n${listen("ventana", "segundo")}`
    );
    expect(session.send(touch("sumar"))).toEqual({ view: { id: "", open: false, title: "", pieces: [] } });
    session.send({ type: "second" });
    expect(session.output).toEqual([]);
  });

  it("says that it was never opened", () => {
    expect(raw('IMPORTAR pantalla\nv <- NUEVO pantalla.Ventana("V")\nx <- 1').error).toEqual({
      line: 2,
      code: "window-not-opened",
      message: "El programa terminó y esta ventana nunca se abrió: eso lo hace abrir()."
    });
    expect(raw("IMPORTAR pantalla").error).toEqual({
      line: 1,
      code: "window-not-opened",
      message: "El programa terminó sin abrir ninguna ventana."
    });
  });
});

describe("the name of a piece", () => {
  it("is the one of the variable where it was first saved", () => {
    const session = open(
      `${listen("sumar", "tocar")}\notro <- sumar\notro.cuando("acercar", oir)\nFUNCION crear()\ninterno <- NUEVO pantalla.Boton("x")\nRETORNAR interno\nFIN FUNCION\nb <- crear()\nventana.agregar(b)\nb.cuando("tocar", oir)`
    );
    session.send(touch("sumar"));
    session.send({ type: "near", piece: "sumar", x: 3, y: 4 });
    session.send(touch("interno"));
    expect(session.output).toEqual([
      '{ "pieza": "sumar", "x": 1, "y": 2 }',
      '{ "pieza": "sumar", "x": 3, "y": 4 }',
      '{ "pieza": "interno", "x": 1, "y": 2 }'
    ]);
  });

  it("is the one of the field of an object where it was made", () => {
    const session = open(
      "CLASE Juego\nboton <- NUEVO pantalla.Boton(\"x\")\nFIN CLASE\nj <- NUEVO Juego()\nventana.agregar(j.boton)\nFUNCION oir(evento)\nESCRIBIR evento\nFIN FUNCION\nj.boton.cuando(\"tocar\", oir)"
    );
    session.send(touch("boton"));
    expect(session.output).toEqual(["{ \"pieza\": \"boton\", \"x\": 1, \"y\": 2 }"]);
  });

  it("tells apart the pieces that share it or have none", () => {
    const session = open(
      `${listen("cara", "tocar")}\nPARA i <- 1 HASTA 3 HACER\nb <- NUEVO pantalla.Boton(i)\nventana.agregar(b)\nb.cuando("tocar", oir)\nFIN PARA\nl <- [NUEVO pantalla.Texto("sin nombre")]\nventana.agregar(l[1])\nl[1].cuando("tocar", oir)`
    );
    expect(session.error).toBeUndefined();
    const added = session.view.pieces.slice(5);
    expect(new Set(session.view.pieces.map(({ id }) => id)).size).toBe(9);
    expect(added.map((one) => one.text)).toEqual(["1", "2", "3", "sin nombre"]);
    for (const { id } of added) session.send(touch(id));
    expect(session.output).toEqual([
      ...Array(3).fill('{ "pieza": "b", "x": 1, "y": 2 }'),
      '{ "pieza": null, "x": 1, "y": 2 }'
    ]);
  });
});

describe("attributes", () => {
  it("reads all of them", () => {
    expect(
      says(
        "PARA i <- 1 HASTA 1 HACER\nESCRIBIR sumar.texto\nESCRIBIR nombre.valor\nESCRIBIR sumar.color\nESCRIBIR sumar.visible\nESCRIBIR [sumar.x, sumar.y, sumar.ancho, sumar.alto]\nESCRIBIR [ventana.texto, ventana.color, ventana.ancho, ventana.alto]\nFIN PARA"
      )
    ).toEqual(["Sumar", "", "NADA", "verdadero", "[20, 80, 120, 48]", "[Mi ventana, NADA, 360, 640]"]);
  });

  it("changes all of them and reads the change at once", () => {
    const session = open(
      'sumar.texto <- 5\nsumar.color <- "ROJO"\nsumar.visible <- falso\nsumar.x <- 1.5\nsumar.ancho <- 300\nsumar.alto <- 60\nnombre.valor <- "Ana"\nventana.texto <- "Otra"\nventana.color <- "azul"\nESCRIBIR sumar.texto + 1\nESCRIBIR [sumar.color, sumar.visible, sumar.x, sumar.y, sumar.ancho, sumar.alto, nombre.valor]'
    );
    expect(session.output).toEqual(["6", "[rojo, falso, 1.5, 80, 300, 60, Ana]"]);
    expect(piece(session, "sumar")).toEqual({
      id: "sumar", type: "boton", text: "5", colour: "rojo", hidden: true, x: 1.5, y: 80, width: 300, height: 60
    });
    expect(piece(session, "nombre").value).toBe("Ana");
    expect(session.view).toMatchObject({ title: "Otra", colour: "azul" });
  });

  it.each([...COLOURS])("gives the colour %s", (colour) => {
    expect(piece(open(`sumar.color <- "${colour}"`), "sumar").colour).toBe(colour);
  });

  it("takes the colour out with NADA", () => {
    expect(piece(open('sumar.color <- "rojo"\nsumar.color <- NADA'), "sumar").colour).toBeUndefined();
  });

  it("reads a CAMPO as LEER does", () => {
    const session = open('FUNCION leer(e) USA aviso, nombre\nSI e.valor == 7 ENTONCES\naviso.texto <- nombre.valor + 1\nSI NO\naviso.texto <- nombre.valor\nFIN SI\nFIN FUNCION\nnombre.cuando("escribir", leer)');
    const write = (value: string) => session.send({ type: "write", piece: "nombre", value });
    expect(text(write("7"))).toBe("8");
    expect(text(write("Ana"))).toBe("Ana");
    expect(piece(session, "nombre")).toMatchObject({ text: "Tu nombre", value: "Ana" });
    expect(text(write("9".repeat(400)))).toBe("9".repeat(400));
  });

  it("can be used before the piece is in a window", () => {
    const session = raw(`IMPORTAR pantalla
v <- NUEVO pantalla.Ventana()
b <- NUEVO pantalla.Boton()
b.texto <- "Listo"
b.mover(3, 4)
ESCRIBIR [b.x, b.ancho]
b.cuando("tocar", (e) -> b.texto)
v.agregar(b)
v.abrir()`);
    expect(session.error).toBeUndefined();
    expect(session.output).toEqual(["[3, 0]"]);
    expect(session.view.pieces[0]).toMatchObject({ text: "Listo", x: 3, y: 4 });
  });

  it.each([NaN, Infinity, -Infinity, -5, 1e300, undefined, "x"])("survives a host that gives %s", (value) => {
    const strange = value as number;
    const session = open(
      `${listen("sumar", "tocar")}\nESCRIBIR [ventana.ancho, sumar.x, sumar.alto, reloj.hora(), azar.entre(1, 6)]\nsumar.mover(sumar.x, sumar.y)`,
      {
        now: () => new Date(strange),
        random: () => strange,
        size: () => ({ width: strange, height: strange }),
        position: () => ({ x: strange, y: strange })
      }
    );
    session.send(touch("sumar", strange, strange));
    expect(session.error).toBeUndefined();
    const numbers = JSON.parse(session.output[0]!) as number[];
    expect(numbers.every((one) => Number.isInteger(one) && Math.abs(one) <= 100_000)).toBe(true);
    expect(numbers[4]).toBeGreaterThanOrEqual(1);
    expect(numbers[4]).toBeLessThanOrEqual(6);
    expect(Math.abs((JSON.parse(session.output[1]!) as { x: number }).x)).toBeLessThanOrEqual(100_000);
    expect(JSON.parse(JSON.stringify(session.view))).toStrictEqual(session.view);
  });

  it("does not break when the host throws or does not know a position", () => {
    expect(says("ESCRIBIR sumar.x", { position: () => undefined })).toEqual(["0"]);
    const now = () => {
      throw new Error("no clock");
    };
    expect(open("x <- reloj.hora()", { now }).error).toEqual({
      line: NEXT,
      code: "line-failed",
      message: "No se pudo seguir con esta línea."
    });
  });
});

describe("a LIENZO", () => {
  it("is painted and erased", () => {
    const session = open(
      'hoja.punto(1, 2, "rojo")\nhoja.linea(1, 2, 3, 4, "azul")\nFUNCION borrar(e) USA hoja\nhoja.limpiar()\nFIN FUNCION\nsumar.cuando("tocar", borrar)'
    );
    expect(piece(session, "hoja").marks).toEqual([
      { x: 1, y: 2, colour: "rojo" },
      { x: 1, y: 2, x2: 3, y2: 4, colour: "azul" }
    ]);
    expect(piece(session.send(touch("sumar")), "hoja").marks).toEqual([]);
  });

  it("keeps the last 5,000 marks", () => {
    const session = open('PARA i <- 1 HASTA 12000 HACER\nhoja.punto(i, 0, "rojo")\nFIN PARA');
    const marks = piece(session, "hoja").marks!;
    expect([marks.length, marks[0]!.x, marks.at(-1)!.x]).toEqual([5_000, 7_001, 12_000]);
  });
});

describe("cuando", () => {
  const cases: [who: string, name: string, event: WindowEvent, data: string][] = [
    ["sumar", "tocar", touch("sumar"), '{ "pieza": "sumar", "x": 1, "y": 2 }'],
    ["hoja", "tocar", touch("hoja"), '{ "pieza": "hoja", "x": 1, "y": 2 }'],
    ["ventana", "tocar", touch("ventana"), '{ "pieza": "ventana", "x": 1, "y": 2 }'],
    ["sumar", "acercar", { type: "near", piece: "sumar", x: 1, y: 2 }, '{ "pieza": "sumar", "x": 1, "y": 2 }'],
    ["hoja", "arrastrar", { type: "drag", piece: "hoja", x: 1, y: 2 }, '{ "pieza": "hoja", "x": 1, "y": 2 }'],
    ["nombre", "escribir", { type: "write", piece: "nombre", value: "a" }, '{ "pieza": "nombre", "valor": "a" }'],
    ["ventana", "tecla", { type: "key", key: "Ñ" }, '{ "tecla": "ñ" }'],
    ...KEYS.map((key): [string, string, WindowEvent, string] => ["ventana", "tecla", { type: "key", key }, `{ "tecla": "${key}" }`]),
    ["ventana", "redimensionar", { type: "resize" }, '{ "ancho": 360, "alto": 640 }'],
    ["ventana", "segundo", { type: "second" }, '{ "segundos": 1 }']
  ];
  it.each(cases)("calls the function of %s when %s", (who, name, event, data) => {
    const session = open(listen(who, name));
    expect(session.error).toBeUndefined();
    const others = cases.filter(([one, other]) => one !== who || other !== name).map(([, , other]) => other);
    for (const other of [...others, event]) session.send(other);
    expect(session.output).toEqual([data]);
  });

  it("counts the seconds that the window has been open", () => {
    const session = open(listen("ventana", "segundo"));
    for (let i = 0; i < 3; i += 1) session.send({ type: "second" });
    expect(session.output.at(-1)).toBe('{ "segundos": 3 }');
  });

  it("takes a function for two events and two functions for one, in order", () => {
    const session = open(
      `${listen("sumar", "tocar")}\nsumar.cuando("acercar", oir)\nFUNCION dos(e)\nESCRIBIR 2\nFIN FUNCION\nsumar.cuando("tocar", dos)`
    );
    session.send(touch("sumar"));
    session.send({ type: "near", piece: "sumar", x: 0, y: 0 });
    expect(session.output).toEqual(['{ "pieza": "sumar", "x": 1, "y": 2 }', "2", '{ "pieza": "sumar", "x": 0, "y": 0 }']);
  });

  it("calls once a function that was registered twice for the same", () => {
    const session = open(`${listen("sumar", "tocar")}\nsumar.cuando("tocar", oir)`);
    session.send(touch("sumar"));
    expect(session.output).toHaveLength(1);
  });

  it("takes a function without a name", () => {
    const session = open('f <- (e) -> aviso.texto\nsumar.cuando("tocar", f)\nsumar.cuando("tocar", (e) -> e.x)\nsumar.olvidar("tocar", f)');
    expect(session.send(touch("sumar")).error).toBeUndefined();
  });

  it("ignores what a function without a name gives, or that it gives nothing", () => {
    const session = open(
      "FUNCION g(e) USA aviso\naviso.texto <- aviso.texto + \"!\"\nFIN FUNCION\nsumar.cuando(\"tocar\", (e) -> g(e))\nsumar.cuando(\"tocar\", (e) -> cara.mover(1, 2))\nf <- (e) -> g(e)"
    );
    session.send(touch("sumar"));
    expect(session.send(touch("sumar")).error).toBeUndefined();
    expect(text(session)).toBe("Hola!!");
    expect(piece(session, "cara")).toMatchObject({ x: 1, y: 2 });
    expect(open("FUNCION g(e)\nFIN FUNCION\nf <- (e) -> g(e)\nx <- f(1)").error).toMatchObject({ code: "no-result", message: "g no devuelve ningún valor." });
  });

  it("gives each function its own copy of the event", () => {
    const session = open(
      `guardado <- []\nFUNCION cambiar(e) USA guardado\ne.x <- 99\ne.nuevo <- [1]\nAGREGAR(guardado, e)\nFIN FUNCION\nsumar.cuando("tocar", cambiar)\n${listen("sumar", "tocar")}\nFUNCION ver(e) USA guardado\nESCRIBIR guardado\nFIN FUNCION\ncara.cuando("tocar", ver)`
    );
    const event = touch("sumar");
    session.send(event);
    session.send(touch("sumar", 7));
    session.send(touch("cara"));
    expect(event).toEqual(touch("sumar"));
    const changed = '{ "pieza": "sumar", "x": 99, "y": 2, "nuevo": [1] }';
    expect(session.output).toEqual(['{ "pieza": "sumar", "x": 1, "y": 2 }', '{ "pieza": "sumar", "x": 7, "y": 2 }', `[${changed}, ${changed}]`]);
  });

  it("registers inside a reaction, from the next event on", () => {
    const session = open(
      'FUNCION segunda(e)\nESCRIBIR 2\nFIN FUNCION\nFUNCION primera(e) USA sumar\nESCRIBIR 1\nsumar.cuando("tocar", segunda)\nFIN FUNCION\nsumar.cuando("tocar", primera)'
    );
    session.send(touch("sumar"));
    expect(session.output).toEqual(["1"]);
    session.send(touch("sumar"));
    expect(session.output).toEqual(["1", "1", "2"]);
  });

  it("forgets while the event runs: itself, and one that was still to be called", () => {
    const session = open(
      'FUNCION tres(e)\nESCRIBIR 3\nFIN FUNCION\nFUNCION dos(e)\nESCRIBIR 2\nFIN FUNCION\nFUNCION uno(e) USA sumar\nESCRIBIR 1\nsumar.olvidar("tocar", uno)\nsumar.olvidar("tocar", dos)\nFIN FUNCION\nsumar.cuando("tocar", uno)\nsumar.cuando("tocar", dos)\nsumar.cuando("tocar", tres)'
    );
    session.send(touch("sumar"));
    session.send(touch("sumar"));
    expect(session.error).toBeUndefined();
    expect(session.output).toEqual(["1", "3", "3"]);
  });

  it("asks for what the event does not bring", () => {
    const session = open('FUNCION f(evento)\nESCRIBIR evento.valor\nFIN FUNCION\nsumar.cuando("tocar", f)');
    expect(session.send(touch("sumar")).error).toEqual({
      line: NEXT + 1,
      code: "json-lacks",
      message: "evento no trae valor: trae pieza, x, y."
    });
  });

  it("ignores what happens to a hidden or unknown piece, and what makes no sense", () => {
    const session = open(`${listen("sumar", "tocar")}\nnombre.cuando("escribir", oir)\nventana.cuando("tecla", oir)\nsumar.visible <- falso`);
    const before = session.view;
    const strange = [
      touch("sumar"),
      touch("otro"),
      touch("__proto__"),
      { type: "write", piece: "sumar", value: "x" },
      { type: "write", piece: "nombre", value: 3 },
      { type: "write", piece: "ventana", value: "x" },
      { type: "key", key: "F13" },
      { type: "key" },
      { type: "tocar", piece: "sumar" },
      { type: "__proto__" },
      {},
      null
    ] as WindowEvent[];
    for (const event of strange) expect(session.send(event).error).toBeUndefined();
    expect(session.output).toEqual([]);
    expect(session.view).toEqual(before);
  });
});

describe("the session", () => {
  const COUNT = 'n <- 0\nFUNCION contar(e) USA n, aviso\nn <- n + 1\naviso.texto <- n\nFIN FUNCION\nsumar.cuando("tocar", contar)';

  it("keeps two sessions apart", () => {
    const [a, b] = [open(COUNT), open(COUNT)];
    a.send(touch("sumar"));
    a.send(touch("sumar"));
    b.send(touch("sumar"));
    expect([text(a), text(b)]).toEqual(["2", "1"]);
  });

  it("takes no more events once closed", () => {
    const session = open(listen("sumar", "tocar"));
    session.close();
    expect(session.send(touch("sumar"))).toEqual({ view: session.view });
    expect(session.output).toEqual([]);
  });

  it("makes the events that arrive during another one wait, at most 50", () => {
    let session: ProgramSession | undefined;
    let sent = false;
    session = open(COUNT.replace("n <- n + 1", "n <- n + 1 + 0 * reloj.hora()"), {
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
    session = open('sumar.cuando("tocar", (e) -> reloj.hora())', {
      now: () => {
        session!.send(touch("sumar"));
        return new Date(0);
      }
    });
    expect(session.send(touch("sumar")).error).toBeUndefined();
  });

  it("leaves the last good view after a reaction that fails and takes no more events", () => {
    const session = open(
      'n <- 2\nFUNCION f(e) USA n, aviso\nn <- n - 1\nESCRIBIR n\naviso.texto <- "a medias"\naviso.texto <- 10 / n\nFIN FUNCION\nsumar.cuando("tocar", f)'
    );
    session.send(touch("sumar"));
    const good = session.view;
    const error = { line: NEXT + 5, code: "divide-by-zero", message: "No se puede dividir por cero." };
    for (let i = 0; i < 2; i += 1) expect(session.send(touch("sumar"))).toEqual({ view: good, error });
    expect(text({ view: good })).toBe("10");
    expect(session.output).toEqual(["1", "0"]);
  });
});

describe("limits of a window", () => {
  it("stops an endless event, with the line of its MIENTRAS, by the count of its steps", () => {
    const session = open('FUNCION f(e)\nMIENTRAS 1 > 0 HACER\nx <- 1\nFIN MIENTRAS\nFIN FUNCION\nsumar.cuando("tocar", f)');
    const clock = vi.spyOn(Date, "now").mockReturnValue(0);
    const { error } = session.send(touch("sumar"));
    clock.mockRestore();
    expect(error).toMatchObject({ line: NEXT + 1, code: "endless-loop" });
  });

  it("counts steps and lines again for each event", () => {
    const session = open('FUNCION f(e)\nPARA i <- 1 HASTA 400 HACER\nESCRIBIR i\nFIN PARA\nFIN FUNCION\nsumar.cuando("tocar", f)');
    for (let i = 0; i < 300; i += 1) session.send(touch("sumar"));
    expect(session.error).toBeUndefined();
    expect(session.output).toHaveLength(500);
    expect(session.output.at(-1)).toBe("400");
  });

  it("answers thousands of events", () => {
    const session = open('n <- 0\nFUNCION f(e) USA n, aviso\nn <- n + 1\naviso.texto <- n\nFIN FUNCION\nsumar.cuando("tocar", f)');
    for (let i = 0; i < 20_000; i += 1) session.send(touch("sumar"));
    expect(text(session)).toBe("20000");
  });

  it("takes 100 pieces and no more", () => {
    const pieces = (amount: number) =>
      raw(`IMPORTAR pantalla\nv <- NUEVO pantalla.Ventana("V")\nPARA i <- 1 HASTA ${amount} HACER\nv.agregar(NUEVO pantalla.Boton(i))\nFIN PARA\nv.abrir()`);
    expect(pieces(100).view.pieces).toHaveLength(100);
    expect(pieces(101).error).toEqual({ line: 4, code: "too-many-pieces", message: "Una ventana tiene hasta 100 piezas." });
  });

  it("takes texts of 2,000 characters", () => {
    const grow = (times: number) => open(`t <- ""\nPARA i <- 1 HASTA ${times} HACER\nt <- t + "0123456789"\nFIN PARA\naviso.texto <- t`);
    expect(text(grow(200))).toHaveLength(2_000);
    const message = "El texto de una pieza pasa los 2.000 caracteres.";
    expect(grow(201).error).toEqual({ line: NEXT + 4, code: "piece-text-too-long", message });
    const long = "a".repeat(2_001);
    expect(open(`x <- NUEVO pantalla.Texto("${long}")`).error?.message).toBe(message);
    expect(piece(open("").send({ type: "write", piece: "nombre", value: long }), "nombre").value).toHaveLength(2_000);
  });

  it.each([
    ["a list", "l <- []\nFUNCION f(e) USA l\nPARA i <- 1 HASTA 90 HACER\nAGREGAR(l, VECTOR(10000))\nFIN PARA\nFIN FUNCION"],
    ["what a function remembers", "l <- []\nFUNCION g()\nv <- VECTOR(10000)\nRETORNAR (x) -> v\nFIN FUNCION\nFUNCION f(e) USA l\nPARA i <- 1 HASTA 90 HACER\nAGREGAR(l, g())\nFIN PARA\nFIN FUNCION"],
    ["what is registered", 'FUNCION g()\nv <- VECTOR(10000)\nRETORNAR (x) -> v\nFIN FUNCION\nFUNCION f(e) USA cara\nPARA i <- 1 HASTA 90 HACER\ncara.cuando("tocar", g())\nFIN PARA\nFIN FUNCION'],
    ["a JSON", 'd <- { "a": NADA }\nFUNCION f(e) USA d\nPARA i <- 1 HASTA 90 HACER\nd <- { "a": d, "b": VECTOR(5000) }\nFIN PARA\nFIN FUNCION']
  ])("stops a program that keeps more and more in %s", (_, program) => {
    const session = open(`${program}\nventana.cuando("segundo", f)`);
    let events = 0;
    while (!session.error && events < 100) {
      session.send({ type: "second" });
      events += 1;
    }
    expect(session.error?.code).toBe("keeps-too-much");
  });

  it("lets a program work hard for long when it keeps little", () => {
    const session = open('FUNCION f(e)\nPARA i <- 1 HASTA 90 HACER\nl <- VECTOR(10000)\nFIN PARA\nFIN FUNCION\nventana.cuando("segundo", f)');
    for (let i = 0; i < 20; i += 1) session.send({ type: "second" });
    expect(session.error).toBeUndefined();
  });
});

describe("reloj and azar", () => {
  it.each([
    ["reloj.hora()", "9"],
    ["reloj.minuto()", "30"],
    ["reloj.segundo()", "12"],
    ["reloj.dia()", "15"],
    ["reloj.mes()", "6"],
    ["azar.entre(1, 6)", "4"],
    ["azar.entre(6, 1)", "4"],
    ['azar.elegir(["a", "b", "c"])', "b"]
  ])("reads %s", (expression, expected) => expect(says(`ESCRIBIR ${expression}`)).toEqual([expected]));
});

describe("JSON", () => {
  const main = (lines: string) => runPseudocode(["INICIO", ...lines.split("\n"), "FIN"]);

  it("is written, nested, read and changed", () => {
    expect(
      main(
        'n <- 2\nd <- { "nombre": "Ana", "edad": n * 10 + 1, "notas": [7, { "a": verdadero }], "casa": { "calle": "Sol" }, "nada": NADA }\nESCRIBIR d.nombre, " ", d.edad + 1, " ", d.casa.calle, " ", d.notas[2].a\nd.casa.calle <- "Luna"\nd.edad <- d.edad + 1\nd.nuevo <- falso\nd.notas[1] <- 0.1 + 0.2\nESCRIBIR d'
      )
    ).toEqual({
      output: [
        "Ana 22 Sol verdadero",
        '{ "nombre": "Ana", "edad": 22, "notas": [0.3, { "a": true }], "casa": { "calle": "Luna" }, "nada": null, "nuevo": false }'
      ]
    });
  });

  it("is shown as standard JSON whatever it has inside", () => {
    const program = ["INICIO", "LEER t", 'd <- { "t": t, "vacio": {}, "lista": [], "raro \\ ": [[1], "a"] }', "ESCRIBIR d", 'ESCRIBIR [d.t, "a", {}]', "FIN"];
    const { output, error } = runPseudocode(program, ['a "b" \\ \n 🙂']);
    expect(error).toBeUndefined();
    expect(JSON.parse(output[0]!)).toEqual({ t: 'a "b" \\ \n 🙂', vacio: {}, lista: [], "raro \\ ": [[1], "a"] });
    expect(output[1]).toBe('[a "b" \\ \n 🙂, a, {}]');
  });

  it("is the same when it has the same, and is shared like a list", () => {
    expect(main('a <- { "x": 1, "y": [1] }\nb <- { "y": [1], "x": 1 }\nc <- a\nc.x <- 2\nESCRIBIR a == b, " ", a == c, " ", a.x, " ", { "x": 1 } == { "z": 1 }, " ", {} == []')).toEqual({
      output: ["falso verdadero 2 falso falso"]
    });
    expect(main('ESCRIBIR { "x": 1, "y": [1] } == { "y": [1], "x": 1 }')).toEqual({ output: ["verdadero"] });
  });

  it("treats the names of JavaScript as any other", () => {
    for (const name of ["__proto__", "constructor", "toString", "hasOwnProperty"]) {
      expect(main(`d <- {}\nd.${name} <- 1\nESCRIBIR d.${name}\nESCRIBIR { "${name}": { "a": 2 } }`)).toEqual({
        output: ["1", `{ "${name}": { "a": 2 } }`]
      });
      expect(main(`d <- {}\nESCRIBIR d.${name}`).error?.message).toBe(`d no trae ${name}: está vacío.`);
    }
  });

  it("does not take what cannot travel", () => {
    const wrong = (value: string, name = "a") => `En un JSON van datos, y "${name}" tiene ${value}.`;
    const own = ["CLASE Perro", "FIN CLASE", "FUNCION f()", "FIN FUNCION", "INICIO"];
    const cases: [string, string][] = [
      ['d <- { "a": NUEVO Perro() }', wrong("un objeto")],
      ['d <- { "a": f }', wrong("una función")],
      ['d <- { "a": (x) -> x }', wrong("una función")],
      ['d <- { "a": [1, [NUEVO Perro()]] }', wrong("un objeto")],
      ['d <- { "a": PILA() }', wrong("una pila")],
      ["d <- {}\nd.b <- f", wrong("una función", "b")],
      ['l <- []\nd <- { "l": l }\nAGREGAR(l, f)', "Esta lista está adentro de un JSON, donde van datos, y acá llegó una función."]
    ];
    for (const [lines, message] of cases) {
      const program = [...own, ...lines.split("\n"), "FIN"];
      expect(tracePseudocode(program)).toMatchObject({ code: "json-not-data", error: { line: program.length - 1, message } });
    }
    expect(open('d <- { "a": sumar }').error?.message).toBe(wrong("un Boton"));
    expect(open('d <- { "a": reloj }').error?.message).toBe(wrong("un módulo"));
  });

  it("ends when it has itself inside", () => {
    expect(main('d <- {}\nd.yo <- d\nESCRIBIR d == d\nESCRIBIR d').error?.message).toBe("Hay demasiadas listas o JSON uno adentro de otro para mostrarlos.");
    expect(main('l <- []\nAGREGAR(l, l)\nd <- { "l": l }\nESCRIBIR 1')).toEqual({ output: ["1"] });
  });

  it("keeps the message for the braces of other languages", () => {
    const message = "Las llaves no se usan: cada bloque se cierra con FIN y su nombre.";
    for (const line of ["SI 1 > 0 {", "}", "} else {", "function f() {", "while (x) { }", "{ }", '{ "a": 1 }', "x <- 1 }"]) {
      expect(main(line).error).toEqual({ line: 2, message });
    }
  });
});

describe("USA", () => {
  const main = (functions: string, lines: string) => runPseudocode([...functions.split("\n"), "INICIO", ...lines.split("\n"), "FIN"]);

  it("reads and changes the variables of the program", () => {
    expect(main("FUNCION f(a) USA n, l\nn <- n + a\nAGREGAR(l, n)\nLEER n\nFIN FUNCION".replace("LEER n\n", ""), "n <- 1\nl <- []\nf(2)\nf(3)\nESCRIBIR n, l")).toEqual({
      output: ["6[3, 6]"]
    });
    expect(main("FUNCION f() usa n\nPARA n <- 1 HASTA 3 HACER\nFIN PARA\nFIN FUNCION", "n <- 0\nf()\nESCRIBIR n")).toEqual({ output: ["3"] });
  });

  it("says that the function does not declare it without it", () => {
    expect(main("FUNCION f()\nRETORNAR n\nFIN FUNCION", "n <- 1\nx <- f()").error).toEqual({
      line: 2,
      message: "n está afuera de esta función, y la función no dice que lo usa."
    });
    expect(main("FUNCION f()\nn <- 2\nFIN FUNCION", "n <- 1\nf()\nESCRIBIR n")).toEqual({ output: ["1"] });
    expect(open('FUNCION f(e)\naviso.texto <- "a"\nFIN FUNCION\nsumar.cuando("tocar", f)').send(touch("sumar")).error).toEqual({
      line: NEXT + 1,
      code: "name-outside",
      message: "aviso está afuera de esta función, y la función no dice que lo usa."
    });
  });

  it("does not pass to the functions it calls, and sees what they change", () => {
    const functions = "FUNCION sube() USA n\nn <- n + 1\nFIN FUNCION\nFUNCION ciega()\nRETORNAR n\nFIN FUNCION\nFUNCION f() USA n\nantes <- n\nsube()\nsube()\nRETORNAR [antes, n]\nFIN FUNCION\nFUNCION g() USA n\nRETORNAR ciega()\nFIN FUNCION";
    expect(main(functions, "n <- 1\nESCRIBIR f()\nn <- 10\nESCRIBIR f()")).toEqual({ output: ["[1, 3]", "[10, 12]"] });
    expect(main(functions, "n <- 1\nESCRIBIR g()").error?.line).toBe(5);
  });

  it("works in recursion and inside a function without a name", () => {
    expect(main("FUNCION f(k) USA n\nSI k > 0 ENTONCES\nn <- n + k\nf(k - 1)\nFIN SI\nFIN FUNCION", "n <- 0\nf(4)\nESCRIBIR n")).toEqual({ output: ["10"] });
    expect(main("FUNCION f() USA n\nRETORNAR (x) -> x + n\nFIN FUNCION", "n <- 1\ng <- f()\nn <- 5\nESCRIBIR g(1)")).toEqual({ output: ["6"] });
  });

  it("calls a function kept in a variable and reads a SIEMPRE", () => {
    expect(main("FUNCION f() USA doble, total\nRETORNAR doble(total)\nFIN FUNCION", "n <- 1\ndoble <- (x) -> x * 2\nSIEMPRE total = n + 1\nn <- 4\nESCRIBIR f()")).toEqual({
      output: ["10"]
    });
    expect(main("FUNCION f() USA total\ntotal <- 1\nFIN FUNCION", "SIEMPRE total = 1\nf()").error?.message).toBe(
      "El valor de total sale solo de su SIEMPRE: no se puede cambiar."
    );
  });

  it("says that the variable has no value yet", () => {
    expect(main("FUNCION f() USA n\nRETORNAR n\nFIN FUNCION", "x <- f()\nn <- 1").error).toEqual({
      line: 2,
      message: "El nombre n no está definido: guardá un valor antes de usarlo."
    });
  });

  it("treats the names of JavaScript as any other", () => {
    expect(main("FUNCION f(toString) USA __proto__\n__proto__ <- __proto__ + toString\nFIN FUNCION", "__proto__ <- 1\nf(2)\nESCRIBIR __proto__")).toEqual({ output: ["3"] });
    expect(main("FUNCION f() USA __proto__\nFIN FUNCION", "f()").error?.message).toBe("f USA __proto__, pero el programa no tiene ninguna variable que se llame así.");
  });
});

describe("the names of JavaScript in a window", () => {
  it("are as any other", () => {
    const session = raw(`IMPORTAR pantalla
constructor <- NUEVO pantalla.Ventana("V")
__proto__ <- NUEVO pantalla.Boton("a")
constructor.agregar(__proto__)
FUNCION toString(evento) USA __proto__
__proto__.texto <- evento
FIN FUNCION
__proto__.cuando("tocar", toString)
constructor.abrir()`);
    expect(session.error).toBeUndefined();
    expect(text(session.send(touch("__proto__")), "__proto__")).toBe('{ "pieza": "__proto__", "x": 1, "y": 2 }');
  });

  it.each([
    ["sumar.__proto__ <- 1", "member-unknown"],
    ["x <- sumar.constructor", "member-unknown"],
    ["sumar.toString()", "member-unknown"],
    ["x <- reloj.constructor()", "member-unknown"],
    ["x <- NUEVO pantalla.__proto__()", "class-unknown"],
    ['sumar.cuando("__proto__", (e) -> 1)', "event-unknown"],
    ['sumar.color <- "__proto__"', "colour-unknown"],
    ['x <- NUEVO pantalla.Boton({ "__proto__": 1 })', "member-unknown"]
  ])("are not a way in: %s", (line, code) => expect(open(line).error).toMatchObject({ line: NEXT, code }));

  it("cannot be imported", () => {
    expect(raw("IMPORTAR __proto__").error?.code).toBe("module-unknown");
    expect(raw("IMPORTAR constructor").error?.code).toBe("module-unknown");
  });
});
