import { describe, expect, it } from "vitest";
import { openProgram, runPseudocode, tracePseudocode } from "../src/index.js";

const START = `IMPORTAR pantalla
ventana <- NUEVO pantalla.Ventana("V")
aviso <- NUEVO pantalla.Texto("Hola")
boton <- NUEVO pantalla.Boton("Tocar")
nombre <- NUEVO pantalla.Campo("Nombre")
ventana.agregar(aviso)
ventana.agregar(boton)
ventana.agregar(nombre)
veces <- 0
ventana.abrir()`;
/** The first line after the window. */
const NEXT = 11;
const open = (lines: string) =>
  openProgram(`${START}\n${lines}`.split("\n"), { now: () => new Date(0), random: () => 0, size: () => undefined, position: () => undefined });
const inFunction = (line: string, uses = "") => {
  const session = open(`FUNCION f(evento)${uses && ` USA ${uses}`}\n${line}\nFIN FUNCION\nboton.cuando("tocar", f)`);
  session.send({ type: "touch", piece: "boton", x: 1, y: 2 });
  return session;
};
const main = (lines: string) => tracePseudocode(["INICIO", ...lines.split("\n"), "FIN"]);

describe("names of outside", () => {
  const message = "veces está afuera de esta función, y la función no dice que lo usa.";

  it.each(["veces <- veces + 1", "x <- veces", "aviso.texto <- veces"])("tells that the function does not declare it: %s", (line) => {
    expect(inFunction(line, "aviso").error).toEqual({ line: NEXT + 1, code: "name-outside", message });
  });

  it("tells it of a function kept in a variable, of a SIEMPRE and in a program without a window", () => {
    expect(tracePseudocode("FUNCION f()\nRETORNAR doble(2)\nFIN FUNCION\nINICIO\ndoble <- (x) -> x * 2\nESCRIBIR f()\nFIN".split("\n"))).toMatchObject({
      code: "name-outside",
      error: { line: 2, message: "doble está afuera de esta función, y la función no dice que lo usa." }
    });
    expect(tracePseudocode("FUNCION f()\nRETORNAR s\nFIN FUNCION\nINICIO\nSIEMPRE s = 1\nESCRIBIR f()\nFIN".split("\n")).code).toBe("name-outside");
  });

  it("keeps the message of a name that does not exist, and the one of an action", () => {
    expect(inFunction("x <- falta").error?.message).toBe("El nombre falta no está definido: guardá un valor antes de usarlo.");
    expect(tracePseudocode("CLASE A\nACCION f()\nRETORNAR n\nFIN ACCION\nFIN CLASE\nINICIO\nn <- 1\na <- NUEVO A()\nESCRIBIR a.f()\nFIN".split("\n")).code).toBe("name-unknown");
  });
});

describe("a piece is not its text", () => {
  const clear = "nombre es un Campo, no un texto.";

  it.each(['aviso.texto <- "Hola " + nombre', 'x <- nombre + "!"', "aviso.texto <- nombre", 'ESCRIBIR "Hola ", nombre', "nombre.valor <- nombre"])("%s", (line) => {
    const before = open("").view;
    const session = open(line);
    expect(session.error).toEqual({ line: NEXT, code: "object-as-text", message: clear });
    expect(session.output).toEqual([]);
    expect(before.pieces[0]!.text).toBe("Hola");
  });

  it("says it of a Texto, of what has no name, of one inside a list and of an object", () => {
    expect(open('x <- "a" + aviso').error?.message).toBe("aviso es una pieza Texto, no un texto.");
    expect(open('x <- "a" + NUEVO pantalla.Boton("b")').error?.message).toBe("Eso es un Boton, no un texto.");
    expect(open("aviso.texto <- [1, nombre]").error?.message).toBe("Adentro de la lista hay un Campo, no un texto.");
    expect(open('CLASE Perro\nFIN CLASE\nrocco <- NUEVO Perro()\naviso.texto <- "a" + rocco').error?.message).toBe("rocco es un objeto Perro, no un texto.");
  });

  it("shows an object alone, and in a program without a window, as always", () => {
    expect(open("ESCRIBIR nombre\nESCRIBIR [nombre]").output).toEqual(["un objeto Campo", "[un objeto Campo]"]);
    expect(runPseudocode('CLASE Perro\nFIN CLASE\nINICIO\nrocco <- NUEVO Perro()\nESCRIBIR rocco\nESCRIBIR "a ", rocco\nESCRIBIR "a " + rocco\nFIN'.split("\n"))).toEqual({
      output: ["un objeto Perro", "a un objeto Perro", "a un objeto Perro"]
    });
  });
});

describe("the variable of a piece in an open window", () => {
  it.each([
    ['"Chau"', "un texto"],
    ["3", "un número"],
    ["NADA", "NADA"],
    ['{ "texto": "a" }', "un JSON"]
  ])("cannot be replaced by %s", (value, what) => {
    const session = inFunction(`aviso <- ${value}`, "aviso");
    expect(session.error).toEqual({
      line: NEXT + 1,
      code: "piece-replaced",
      message: `aviso es un Texto de la ventana: esto lo reemplazaba por ${what}.`
    });
    expect(session.view.pieces[0]!.text).toBe("Hola");
  });

  it("says it of the window and of a field of an object", () => {
    expect(open("ventana <- 1").error?.message).toBe("ventana es la Ventana que está abierta: esto la reemplazaba por un número.");
    expect(open('CLASE Juego\nboton\nFIN CLASE\nj <- NUEVO Juego()\nj.boton <- boton\nj.boton <- "a"').error?.code).toBe("piece-replaced");
  });

  it("can be used again for another piece, or when the piece is not there", () => {
    expect(open('boton <- NUEVO pantalla.Texto("b")\nventana.agregar(boton)').error).toBeUndefined();
    expect(open("ventana.quitar(boton)\nboton <- 1").error).toBeUndefined();
    expect(open("ventana.cerrar()\naviso <- 1").error).toBeUndefined();
  });
});

describe("what is written in a Campo", () => {
  const written = (value: string) => {
    const session = open('FUNCION f(evento)\nESCRIBIR evento\nFIN FUNCION\nnombre.cuando("escribir", f)');
    session.send({ type: "write", piece: "nombre", value });
    return (JSON.parse(session.output[0]!) as { valor: unknown }).valor;
  };

  it.each(["7", "0", "-3", "2.5", "100"])("is a number: %s", (value) => expect(written(value)).toBe(Number(value)));
  it.each(["007", "1e3", "", " ", " 7", "7 ", "7.0", "-0", "+7", ".5", "1,5", "Infinity", "NaN", "0x1", "12345678901234567890", "9".repeat(400)])("is a text: %j", (value) =>
    expect(written(value)).toBe(value)
  );

  it("does not change LEER", () => {
    expect(runPseudocode(["INICIO", "LEER n", "ESCRIBIR n + 1", "FIN"], ["007"])).toEqual({ output: ["8"] });
  });

  it.each(["x <- nombre.valor * 2", "n <- nombre.valor\nx <- 2 - n", "n <- evento.valor\nm <- n\nSI m > 3 ENTONCES\nFIN SI", "boton.mover(nombre.valor, 0)"])(
    "is named with its Campo when it is not the number of an operation: %s",
    (lines) => {
      const session = open(`FUNCION f(evento) USA nombre, boton\n${lines}\nFIN FUNCION\nnombre.cuando("escribir", f)`);
      session.send({ type: "write", piece: "nombre", value: "mil" });
      expect(session.error).toMatchObject({ code: "written-not-number", message: 'Acá hace falta un número, y en nombre estaba escrito "mil".' });
    }
  );

  it("says that nothing was written, with the right Campo of several, and does not guess", () => {
    const two = (line: string) => open(`otro <- NUEVO pantalla.Campo("Otro")\nventana.agregar(otro)\n${line}`).error?.message;
    expect(two("x <- otro.valor * 2")).toBe("Acá hace falta un número, y en otro no había nada escrito.");
    expect(two("n <- otro.valor\nx <- n * 2")).toBe("Acá hace falta un número, y en otro no había nada escrito.");
    expect(two('x <- "" * 2')).toBe("Acá hace falta un número y llegó un texto.");
    expect(two('x <- "hola" * 2')).toBe("Acá hace falta un número y llegó un texto.");
  });
});

describe("messages about how it is written", () => {
  it.each([
    ["boton.cuando(tocar, f)", "name-is-text", "tocar es el nombre de un evento, y acá está escrito como una variable: los eventos son textos."],
    ['x <- NUEVO pantalla.Texto({ "texto": "a", "color": rojo })', "name-is-text", "rojo es el nombre de un color, y acá está escrito como una variable: los colores son textos."],
    ["boton.color <- marron", "name-is-text", "marron es el nombre de un color, y acá está escrito como una variable: los colores son textos."],
    ['x <- NUEVO pantalla.Boton("texto": "Tocar")', "json-form", "Un dato con nombre va entre llaves, y acá está suelto entre los paréntesis."],
    ['x <- NUEVO pantalla.Boton("Tocar", "rojo")', "data-count", "La cantidad de datos no coincide: Boton recibe 1 (un texto o un JSON con sus datos) y le pasaste 2."],
    ["ventana.agregar(aviso, boton)", "data-count", "La cantidad de datos no coincide: agregar recibe 1 (la pieza) y le pasaste 2."],
    ['boton.cuando("tocar", "f")', "listener-not-function", 'A cuando le llegó el texto "f", y ahí va el nombre de una función.'],
    ['boton.olvidar("tocar", "f")', "listener-not-function", 'A olvidar le llegó el texto "f", y ahí va el nombre de una función.'],
    ['aviso.texto <- "Van ", veces', "comma-not-join", "Una coma no une textos: acá va uno solo, y quedó algo después de la coma."],
    ["veces++", "shortcut-sign", "En este lenguaje no existe ++: sumar es una cuenta y guardar es otro paso."],
    ["++veces", "shortcut-sign", "En este lenguaje no existe ++: sumar es una cuenta y guardar es otro paso."],
    ["x <- veces++", "shortcut-sign", "En este lenguaje no existe ++: sumar es una cuenta y guardar es otro paso."],
    ["veces--", "shortcut-sign", "En este lenguaje no existe --: restar es una cuenta y guardar es otro paso."],
    ['x <- NUEVO pantalla.Boton({ "tamaño": 200 })', "member-unknown", "Un Boton no tiene tamaño: tiene texto, color, visible, x, y, ancho y alto."],
    ["ventana.add(aviso)", "member-unknown", "Una Ventana no sabe add: sabe cuando, olvidar, agregar, quitar, abrir y cerrar."],
    ["ventana.add", "member-unknown", "Una Ventana no tiene add: tiene texto, color, ancho y alto, y sabe cuando, olvidar, agregar, quitar, abrir y cerrar."],
    ['x <- NUEVO pantalla.Imagen("a")', "class-unknown", "pantalla no tiene la clase Imagen: tiene Ventana, Texto, Boton, Campo, Dibujo y Lienzo."]
  ])("%s", (line, code, message) => {
    const { error } = open(`${line}\nFUNCION f(evento)\nFIN FUNCION`);
    expect(error).toEqual({ line: NEXT, code, message });
  });

  it("tells that a piece and a function have the same name", () => {
    const message = "saludar es a la vez un Boton y una función: con un solo nombre, acá llegó el Boton.";
    const program = 'saludar <- NUEVO pantalla.Boton("a")\nventana.agregar(saludar)\nFUNCION saludar(evento)\nFIN FUNCION\n';
    expect(open(`${program}saludar.cuando("tocar", saludar)`).error).toEqual({ line: NEXT + 4, code: "name-repeated", message });
    expect(open(`${program}FUNCION g()\nsaludar.texto <- 1\nFIN FUNCION\ng()`).error).toEqual({
      line: NEXT + 5,
      code: "name-repeated",
      message: "saludar es a la vez un Boton y una función: con un solo nombre, acá llegó la función."
    });
    expect(open(`${program}FUNCION g()\nx <- saludar.texto\nFIN FUNCION\ng()`).error?.code).toBe("name-repeated");
    expect(open(`${program}saludar(1)`).error).toBeUndefined();
  });

  it.each([
    ["FUNCION g()\nx <- 1\nFIN", NEXT + 2, "Este FIN no dice qué cierra: lo que está abierto es la FUNCION de la línea 11."],
    ["FUNCION g()\nSI 1 > 0 ENTONCES\nx <- 1\nFIN\nFIN FUNCION", NEXT + 3, "Este FIN no dice qué cierra: lo que está abierto es el SI de la línea 12."]
  ])("points at the FIN that says nothing", (lines, line, message) => {
    expect(open(lines).error).toEqual({ line, code: "end-bare", message });
  });

  it("keeps the message when the FIN is the one of INICIO", () => {
    expect(main("SI 1 > 0 ENTONCES\nx <- 1")).toMatchObject({ code: "end-missing", error: { line: 2, message: "Falta FIN SI para cerrar este SI." } });
  });

  it("keeps the messages of what is not about joining, naming nor windows", () => {
    expect(main("x <- 1, 2").error?.message).toBe('Sobra "," en esta línea.');
    expect(main("ESCRIBIR rojo").code).toBe("name-unknown");
    expect(open("ESCRIBIR segundo").error?.code).toBe("name-unknown");
    expect(open("aviso.texto").error?.message).toBe("Para guardar un valor en aviso.texto se escribe aviso.texto <- valor.");
    expect(main("d <- {}\nd.x").error?.message).toBe("Para guardar un valor en d.x se escribe d.x <- valor.");
  });
});
