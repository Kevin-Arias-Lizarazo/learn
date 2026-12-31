import { describe, expect, it } from "vitest";
import { addHappened, asJson, isRun, MAX_SHOWN, usesListener, type ShownEvent } from "../../../scripts/playground/events.js";
import { openProgram, type Happened, type WindowEvent } from "../src/index.js";

const START = `IMPORTAR pantalla
ventana <- NUEVO pantalla.Ventana("V")
sumar <- NUEVO pantalla.Boton("Sumar")
nombre <- NUEVO pantalla.Campo("Nombre")
ventana.agregar(sumar)
ventana.agregar(nombre)
ventana.abrir()
FUNCION f(evento)
FIN FUNCION
FUNCION g(evento)
  ESCRIBIR evento.nada
FIN FUNCION`;
const open = (lines: string) =>
  openProgram(`${START}\n${lines}`.split("\n"), {
    now: () => new Date(0),
    random: () => 0,
    size: () => ({ width: 10, height: 20 }),
    position: () => undefined
  });
const touch: WindowEvent = { type: "touch", piece: "sumar", x: 1, y: 2 };

describe("what a session tells about its events", () => {
  it("says what is registered now, in order", () => {
    const session = open('ventana.cuando("segundo", f)\nsumar.cuando("tocar", f)\nsumar.cuando("tocar", (e) -> 1)\nsumar.cuando("acercar", f)\nsumar.olvidar("acercar", f)');
    expect(session.listeners).toEqual([
      { piece: "ventana", event: "segundo", call: "f" },
      { piece: "sumar", event: "tocar", call: "f" },
      { piece: "sumar", event: "tocar", call: null }
    ]);
    expect(open("").listeners).toEqual([]);
  });

  it("says what happened in the last send and which functions were called", () => {
    const session = open('sumar.cuando("tocar", f)\nsumar.cuando("tocar", (e) -> 1)');
    expect(session.happened).toEqual([]);
    session.send(touch);
    expect(session.happened).toEqual([{ piece: "sumar", event: "tocar", data: { pieza: "sumar", x: 1, y: 2 }, calls: ["f", null], failed: false }]);
    session.send({ type: "write", piece: "nombre", value: "7" });
    expect(session.happened).toEqual([{ piece: "nombre", event: "escribir", data: { pieza: "nombre", valor: 7 }, calls: [], failed: false }]);
    session.send({ type: "key", key: "a" });
    expect(session.happened).toEqual([{ piece: "ventana", event: "tecla", data: { tecla: "a" }, calls: [], failed: false }]);
  });

  it("says nothing about what cannot happen", () => {
    const session = open("");
    session.send(touch);
    session.send({ ...touch, piece: "nadie" });
    expect(session.happened).toEqual([]);
  });

  it("marks the event of a failure, whose last function is the one that failed", () => {
    const session = open('sumar.cuando("tocar", f)\nsumar.cuando("tocar", g)\nsumar.cuando("tocar", (e) -> 1)');
    expect(session.send(touch).error?.code).toBe("json-lacks");
    const failed = [{ piece: "sumar", event: "tocar", data: { pieza: "sumar", x: 1, y: 2 }, calls: ["f", "g"], failed: true }];
    expect(session.happened).toEqual(failed);
    session.send(touch);
    expect(session.happened).toEqual(failed);
    expect(session.listeners).toHaveLength(3);
  });

  it("gives plain data that nobody can use to change the program", () => {
    const session = open('sumar.cuando("tocar", f)');
    session.send(touch);
    expect(JSON.parse(JSON.stringify([session.happened, session.listeners]))).toEqual([session.happened, session.listeners]);
    session.listeners.pop();
    session.happened[0]!.calls.pop();
    session.happened[0]!.data.x = 9;
    expect(session.listeners).toHaveLength(1);
    expect(session.happened[0]).toMatchObject({ data: { x: 1 }, calls: ["f"] });
  });
});

describe("the explanation of cuando", () => {
  it("is offered to a program that registers a function", () => {
    expect(usesListener('x <- 1\n  boton.cuando("tocar", f)')).toBe(true);
    expect(usesListener("casa.puerta . CUANDO (")).toBe(true);
    for (const other of ["CUANDO tocan b HACER", "cuando <- 1", '// b.cuando("tocar", f)', 'ESCRIBIR "b.cuando(", 1', "b.cuando"]) {
      expect(usesListener(other)).toBe(false);
    }
  });
});

describe("the last events of the panel", () => {
  const one = (event: string, x = 0, calls: (string | null)[] = []): Happened => ({ piece: "p", event, data: { pieza: "p", x }, calls, failed: false });
  const all = (events: Happened[]) => events.reduce<ShownEvent[]>(addHappened, []);

  it("keeps the last one of a run of moves, with its count, the newest first", () => {
    const shown = all([one("tocar"), one("arrastrar", 1), one("arrastrar", 2), one("arrastrar", 3), one("tocar"), one("tocar")]);
    expect(shown.map(({ event, times, data }) => [event, times, data.x])).toEqual([
      ["tocar", 1, 0],
      ["tocar", 1, 0],
      ["arrastrar", 3, 3],
      ["tocar", 1, 0]
    ]);
  });

  it("does not join moves of two pieces or of two functions", () => {
    expect(all([one("acercar"), { ...one("acercar"), piece: "q" }, one("acercar", 1, ["f"])])).toHaveLength(3);
    expect(["acercar", "arrastrar", "segundo", "redimensionar"].every(isRun)).toBe(true);
    expect(["tocar", "escribir", "tecla"].some(isRun)).toBe(false);
  });

  it("keeps 20", () => {
    const shown = all(Array.from({ length: 30 }, (_, x) => one("tocar", x)));
    expect(MAX_SHOWN).toBe(20);
    expect([shown.length, shown[0]!.data.x, shown.at(-1)!.data.x]).toEqual([20, 29, 10]);
  });

  it("writes the event as the language does, with long texts cut", () => {
    expect(asJson({ pieza: "timido", x: 120, y: 48 })).toBe('{ "pieza": "timido", "x": 120, "y": 48 }');
    expect(asJson({ pieza: null, valor: 'a "b"' })).toBe('{ "pieza": null, "valor": "a \\"b\\"" }');
    expect(asJson({ valor: "a".repeat(200) })).toBe(`{ "valor": "${"a".repeat(80)}…" }`);
  });
});
