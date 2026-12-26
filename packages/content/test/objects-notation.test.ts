import { describe, expect, it } from "vitest";
import { runObjectProgram } from "./helpers/objects.js";

const run = (text: string, inputs: string[] = []) => runObjectProgram(text.split("\n"), inputs);
const DOG = `CLASE Perro
  PRIVADO edad <- 0
  nombre
  CONSTRUIR(unNombre)
    nombre <- unNombre
  FIN CONSTRUIR
  ACCION cumplir()
    edad <- edad + 1
  FIN ACCION
  ACCION presentar()
    RETORNAR nombre + " tiene " + edad
  FIN ACCION
FIN CLASE`;

describe("class notation", () => {
  it("creates objects that keep their own data", () => {
    expect(
      run(`${DOG}
INICIO
  rocco <- NUEVO Perro("Rocco")
  nina <- NUEVO Perro("Nina")
  rocco.cumplir()
  ESCRIBIR rocco.presentar()
  ESCRIBIR nina.presentar()
FIN`)
    ).toEqual(["Rocco tiene 1", "Nina tiene 0"]);
  });

  it("two names can point to the same object", () => {
    expect(
      run(`${DOG}
INICIO
  a <- NUEVO Perro("Rocco")
  b <- a
  b.nombre <- "Toto"
  ESCRIBIR a.nombre
FIN`)
    ).toEqual(["Toto"]);
  });

  it("rejects private data from outside, for reading and for changing", () => {
    expect(() => run(`${DOG}\nINICIO\n  a <- NUEVO Perro("R")\n  ESCRIBIR a.edad\nFIN`)).toThrow(/privado/);
    expect(() => run(`${DOG}\nINICIO\n  a <- NUEVO Perro("R")\n  a.edad <- 9\nFIN`)).toThrow(/privado/);
  });

  it("inherits, adds and replaces actions", () => {
    expect(
      run(`CLASE Animal
  nombre <- "?"
  ACCION hablar()
    RETORNAR "..."
  FIN ACCION
  ACCION saludar()
    RETORNAR "Dice " + ESTE.hablar()
  FIN ACCION
FIN CLASE
CLASE Gato HEREDA Animal
  ACCION hablar()
    RETORNAR "miau"
  FIN ACCION
FIN CLASE
INICIO
  animales <- [NUEVO Animal(), NUEVO Gato()]
  PARA i <- 1 HASTA LONGITUD(animales) HACER
    ESCRIBIR animales[i].saludar()
  FIN PARA
FIN`)
    ).toEqual(["Dice ...", "Dice miau"]);
  });

  it("refuses an object that does not fulfil its contract", () => {
    const contract = `CONTRATO Pagable
  ACCION pagar(monto)
FIN CONTRATO
CLASE Cupon CUMPLE Pagable
  ACCION descontar()
    RETORNAR 1
  FIN ACCION
FIN CLASE
INICIO
  c <- NUEVO Cupon()
FIN`;
    expect(() => run(contract)).toThrow(/falta pagar/);
  });

  it("fails on what a learner must not write", () => {
    expect(() => run("INICIO\n  ESCRIBIR x\nFIN")).toThrow(/no está definido/);
    expect(() => run(`${DOG}\nINICIO\n  a <- NUEVO Perro()\nFIN`)).toThrow(/cantidad/);
    expect(() => run(`${DOG}\nINICIO\n  a <- NUEVO Perro("R")\n  a.volar()\nFIN`)).toThrow(/no sabe/);
    expect(() => run("INICIO\n  i <- 1\n  MIENTRAS i > 0 HACER\n    i <- 1\n  FIN MIENTRAS\nFIN")).toThrow(/no termina/);
  });
});
