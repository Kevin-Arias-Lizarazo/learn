import { describe, expect, it } from "vitest";
import { WINDOWS } from "../../../scripts/playground/windows.js";
import { openProgram, programLines, type WindowEvent } from "../src/index.js";

/** The examples of the playground, used as a person would. */
function start(id: string) {
  let random = 0;
  const session = openProgram(programLines(WINDOWS.find((one) => one.id === id)!.code), {
    now: () => new Date(2025, 5, 15, 9, 30, 12),
    random: () => random,
    size: () => ({ width: 330, height: 400 }),
    touch: () => ({ x: 0, y: 0 }),
    position: () => ({ x: 0, y: 0 }),
    name: () => "prueba"
  });
  expect(session.error).toBeUndefined();
  const piece = (name: string) => session.view.pieces.find((one) => one.id === name)!;
  const send = (event: WindowEvent) => expect(session.send(event).error).toBeUndefined();
  return {
    piece,
    text: (name: string) => piece(name).text,
    send,
    touch: (name: string, x = 0, y = 0) => send({ type: "touch", piece: name, x, y }),
    luck: (value: number) => (random = value)
  };
}

describe("examples of windows", () => {
  it("are six, each one with its own title", () => {
    expect(new Set(WINDOWS.map(({ title }) => title)).size).toBe(6);
  });

  it("counts mates", () => {
    const { touch, text, piece } = start("window-counter");
    expect(text("cuenta")).toBe("Mates de hoy: 0");
    expect(piece("sumar").colour).toBe("verde");
    for (let i = 0; i < 5; i += 1) touch("sumar");
    expect([text("cuenta"), text("consejo")]).toEqual(["Mates de hoy: 5", "Convidá, che."]);
    for (let i = 0; i < 5; i += 1) touch("sumar");
    expect(text("consejo")).toBe("Ya sos más yerba que persona.");
    touch("borrar");
    expect(text("cuenta")).toBe("Mates de hoy: 0");
  });

  it("throws a dice", () => {
    const { touch, text, luck } = start("window-dice");
    luck(0.4);
    touch("tirar");
    expect([text("dado"), text("aviso")]).toEqual(["⚂", "Salió un 3. La culpa es del dado."]);
    luck(0.99);
    touch("tirar");
    expect([text("dado"), text("aviso")]).toEqual(["⚅", "¡Un 6! Decí que fue talento."]);
  });

  it("plays to guess the number", () => {
    const { touch, text, piece, send, luck } = start("window-guess");
    const attempt = (value: string) => {
      send({ type: "write", piece: "intento", value });
      touch("probar");
      return text("aviso");
    };
    expect(piece("otra").hidden).toBe(true);
    expect(attempt("hola")).toBe("Eso no es un número del 1 al 100. Buen intento igual.");
    luck(0.5);
    expect(attempt("50")).toBe("Más bajo. Te fuiste al techo.");
    expect(attempt("1")).toBe("¡Era el 1! Intentos: 2");
    expect([piece("probar").hidden, piece("otra").hidden]).toEqual([true, false]);
    touch("otra");
    expect(piece("intento").value).toBe("");
    expect(attempt("50")).toBe("Más alto. Con confianza.");
    expect(attempt("51")).toBe("¡Era el 51! Intentos: 2");
  });

  it("changes the light every three seconds", () => {
    const { text, piece, send } = start("window-light");
    const lights = () => ["rojo", "amarillo", "verde"].map((name) => piece(name).colour);
    const wait = () => [1, 2, 3].forEach(() => send({ type: "second" }));
    expect([text("aviso"), ...lights()]).toEqual(["Rojo: frená.", "rojo", "gris", "gris"]);
    wait();
    expect([text("aviso"), ...lights()]).toEqual(["Verde: pasá.", "gris", "gris", "verde"]);
    wait();
    expect([text("aviso"), ...lights()]).toEqual(["Amarillo: dudá.", "gris", "amarillo", "gris"]);
    wait();
    expect(text("aviso")).toBe("Rojo: frená.");
  });

  it("runs away from the pointer, inside the window", () => {
    const { text, piece, send, touch, luck } = start("window-shy");
    luck(0.999);
    send({ type: "near", piece: "timido", x: 1, y: 1 });
    expect(piece("timido")).toMatchObject({ x: 200, y: 340 });
    expect(text("aviso")).toBe("Es tímido. Probá otra vez.");
    for (let i = 0; i < 9; i += 1) send({ type: "near", piece: "timido", x: 1, y: 1 });
    expect([text("aviso"), text("timido")]).toEqual(["Se escapó 10 veces.", "Basta"]);
    touch("timido");
    expect(text("aviso")).toBe("¡Lo agarraste! Ahora le da vergüenza.");
  });

  it("draws a line that follows the pointer", () => {
    const { text, piece, send, touch } = start("window-draw");
    touch("rojo");
    touch("hoja", 5, 6);
    send({ type: "drag", piece: "hoja", x: 7, y: 8 });
    send({ type: "drag", piece: "hoja", x: 9, y: 9 });
    expect(piece("hoja").marks).toEqual([
      { x: 5, y: 6, colour: "rojo" },
      { x: 5, y: 6, x2: 7, y2: 8, colour: "rojo" },
      { x: 7, y: 8, x2: 9, y2: 9, colour: "rojo" }
    ]);
    send({ type: "key", key: "escape" });
    expect(piece("hoja").marks).toEqual([]);
    touch("borrar");
    expect(text("aviso")).toBe("Hoja nueva. La anterior valía millones.");
  });
});
