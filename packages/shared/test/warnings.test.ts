import { describe, expect, it } from "vitest";
import { helpFor, openProgram, WARNING_CODES, type WindowEvent } from "../src/index.js";

const START = `IMPORTAR pantalla
ventana <- NUEVO pantalla.Ventana("V")
sumar <- NUEVO pantalla.Boton("Sumar")
ventana.agregar(sumar)
ventana.abrir()`;
/** The first line after the window. */
const NEXT = 6;
const open = (lines: string) =>
  openProgram(`${START}\n${lines}`.split("\n"), { now: () => new Date(0), random: () => 0, size: () => undefined, position: () => undefined });
const touch: WindowEvent = { type: "touch", piece: "sumar", x: 1, y: 2 };
const LISTEN = "FUNCION f(evento)\nFIN FUNCION";

describe("warnings of a window", () => {
  it("has none for a program that is right", () => {
    const session = open(`n <- 0\nFUNCION f(evento) USA n\nn <- n + 1\npropio <- n\nFIN FUNCION\nsumar.cuando("tocar", f)`);
    session.send(touch);
    expect(session.error).toBeUndefined();
    expect(session.warnings).toEqual([]);
    expect(session.unplaced).toEqual([]);
  });

  it("tells a piece that is in no window, without stopping", () => {
    const session = open('aviso <- NUEVO pantalla.Texto("a")\nl <- [NUEVO pantalla.Boton("b")]\nESCRIBIR 1');
    expect(session.error).toBeUndefined();
    expect(session.output).toEqual(["1"]);
    expect(session.warnings).toEqual([
      { line: NEXT, code: "piece-outside", message: "aviso no está en ninguna ventana: se creó, pero no se ve." },
      { line: NEXT + 1, code: "piece-outside", message: "Este Boton no está en ninguna ventana: se creó, pero no se ve." }
    ]);
    expect(JSON.parse(JSON.stringify(session.warnings))).toEqual(session.warnings);
  });

  it("waits for the end of the lines to look, and says nothing of a second window", () => {
    expect(open('otra <- NUEVO pantalla.Ventana("W")\naviso <- NUEVO pantalla.Texto("a")\notra.agregar(aviso)').warnings).toEqual([]);
  });

  it("tells one that an event creates, once however many there are, and not one that was taken out", () => {
    const session = open('FUNCION f(evento) USA ventana, sumar\nb <- NUEVO pantalla.Boton("b")\nventana.quitar(sumar)\nventana.agregar(sumar)\nFIN FUNCION\nsumar.cuando("tocar", f)');
    expect(session.warnings).toEqual([]);
    for (let i = 0; i < 300; i += 1) session.send(touch);
    expect(session.warnings).toEqual([{ line: NEXT + 1, code: "piece-outside", message: "b no está en ninguna ventana: se creó, pero no se ve." }]);
    expect(open("ventana.quitar(sumar)").warnings).toEqual([]);
  });

  it("stops telling what is not true any more", () => {
    const session = open('b <- NUEVO pantalla.Boton("b")\nFUNCION f(evento) USA ventana, b\nventana.agregar(b)\nFIN FUNCION\nsumar.cuando("tocar", f)');
    expect(session.warnings).toHaveLength(1);
    session.send(touch);
    expect(session.warnings).toEqual([]);
  });

  it("tells a piece that listens and is in no window", () => {
    expect(open(`b <- NUEVO pantalla.Boton("b")\n${LISTEN}\nb.cuando("tocar", f)\nb.cuando("acercar", (e) -> 1)`).warnings).toEqual([
      { line: NEXT + 3, code: "listener-outside", message: "f quedó registrada en b, que no está en ninguna ventana: nadie la va a llamar." }
    ]);
    expect(open('b <- NUEVO pantalla.Boton("b")\nb.cuando("acercar", (e) -> 1)').warnings).toEqual([
      { line: NEXT + 1, code: "listener-outside", message: "Una función quedó registrada en b, que no está en ninguna ventana: nadie la va a llamar." }
    ]);
    expect(open(`b <- NUEVO pantalla.Boton("b")\n${LISTEN}\nb.cuando("tocar", f)\nb.olvidar("tocar", f)`).warnings.map(({ code }) => code)).toEqual(["piece-outside"]);
  });

  it("tells a registered function that saves in a name of outside without declaring it", () => {
    const session = open('veces <- 0\nFUNCION f(evento)\nveces <- 1\nveces <- 2\nFIN FUNCION\nsumar.cuando("tocar", f)\nFUNCION ver(evento) USA veces\nESCRIBIR veces\nFIN FUNCION\nventana.cuando("tocar", ver)');
    expect(session.warnings).toEqual([]);
    session.send(touch);
    session.send(touch);
    session.send({ ...touch, piece: "ventana" });
    expect(session.output).toEqual(["0"]);
    expect(session.warnings).toEqual([{ line: NEXT + 2, code: "name-inside", message: "veces de esta función es otro: el de afuera no cambió." }]);
  });

  it("says nothing of what a function counts with, receives or has only inside, nor of one that is not registered", () => {
    const session = open('i <- 0\nk <- 0\nFUNCION otra(k)\nk <- 1\ni <- 3\nRETORNAR k\nFIN FUNCION\nFUNCION f(k)\nk <- 1\nmio <- otra(2)\nPARA i <- 1 HASTA 2 HACER\nFIN PARA\nFIN FUNCION\nsumar.cuando("tocar", f)');
    session.send(touch);
    expect(session.error).toBeUndefined();
    expect(session.warnings).toEqual([]);
  });

  it("does not tell of pieces that the program had no time to add", () => {
    expect(open('b <- NUEVO pantalla.Boton("b")\nx <- 1 / 0\nventana.agregar(b)').warnings).toEqual([]);
    const program = 'IMPORTAR pantalla\nb <- NUEVO pantalla.Boton("b")\nx <- 1';
    expect(openProgram(program.split("\n"), { now: () => new Date(0), random: () => 0, size: () => undefined, position: () => undefined }).warnings).toEqual([]);
  });

  it("tells what is registered in pieces that are in no window, apart from the others", () => {
    const session = open(`b <- NUEVO pantalla.Boton("b")\n${LISTEN}\nb.cuando("tocar", f)\nsumar.cuando("tocar", f)\nventana.quitar(sumar)\nNUEVO`.replace("\nNUEVO", ""));
    expect(session.listeners).toEqual([]);
    expect(session.unplaced).toEqual([
      { piece: "b", event: "tocar", call: "f" },
      { piece: "sumar", event: "tocar", call: "f" }
    ]);
  });

  it.each([...WARNING_CODES])("has a help for %s", (code) => {
    const { why, how } = helpFor(code);
    expect(why).toMatch(/^[¿A-ZÁÉÍÓÚ].*\.$/);
    expect(`${why} ${how}`.length).toBeLessThanOrEqual(320);
    const [, ...example] = how.split("\n");
    expect(example.length).toBeGreaterThan(0);
  });
});
