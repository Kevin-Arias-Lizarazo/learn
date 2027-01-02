import { describe, expect, it } from "vitest";
import { WINDOWS } from "../../../scripts/playground/windows.js";
import { openProgram, programLines, type WindowEvent } from "../src/index.js";

/** The examples of the playground, used as a person would. */
function start(id: string, luck = 0) {
  let random = luck;
  const session = openProgram(programLines(WINDOWS.find((one) => one.id === id)!.code), {
    now: () => new Date(2025, 5, 15, 9, 30, 12),
    random: () => random,
    size: () => ({ width: 330, height: 400 }),
    position: () => ({ x: 0, y: 0 })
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
  it("are six, each one with its own title, short and with everything imported by hand", () => {
    expect(new Set(WINDOWS.map(({ title }) => title)).size).toBe(6);
    for (const { code } of WINDOWS) {
      expect(code.startsWith("IMPORTAR pantalla\n")).toBe(true);
      expect(programLines(code).length).toBeLessThanOrEqual(40);
    }
  });

  it("counts mates", () => {
    const { touch, text } = start("window-counter");
    expect(text("cuenta")).toBe("Todavía ninguno.");
    touch("sumar");
    expect(text("cuenta")).toBe("Mates de hoy: 1");
    for (let i = 0; i < 9; i += 1) touch("sumar");
    expect(text("cuenta")).toBe("Diez. Ya sos más yerba que persona.");
    touch("sumar");
    expect(text("cuenta")).toBe("Mates de hoy: 11");
  });

  it("throws a dice", () => {
    const { touch, text, luck } = start("window-dice");
    luck(0.4);
    touch("tirar");
    expect([text("dado"), text("aviso")]).toEqual(["⚂", "Salió un 3. La culpa es del dado."]);
    luck(0.99);
    touch("tirar");
    expect(text("dado")).toBe("⚅");
  });

  it("plays to guess the number", () => {
    const { touch, text, send } = start("window-guess", 0.5);
    const attempt = (value: string) => {
      send({ type: "write", piece: "intento", value });
      touch("probar");
      return text("aviso");
    };
    for (const wrong of ["", "hola", "0", "101", "2.5"]) expect(attempt(wrong)).toBe("Eso no es un número del 1 al 100.");
    expect(attempt("50")).toBe("Más alto. Con confianza.");
    expect(attempt("52")).toBe("Más bajo. Te fuiste al techo.");
    expect(attempt("51")).toBe("¡Era el 51! Decí que fue talento.");
    send({ type: "write", piece: "intento", value: "99" });
    send({ type: "key", key: "a" });
    expect(text("aviso")).toBe("¡Era el 51! Decí que fue talento.");
    send({ type: "key", key: "enter" });
    expect(text("aviso")).toBe("Más bajo. Te fuiste al techo.");
  });

  it("changes the light every three seconds", () => {
    const { text, piece, send } = start("window-light");
    const seen = () => [piece("foco").colour, text("aviso")];
    const wait = () => [1, 2, 3].forEach(() => send({ type: "second" }));
    expect(seen()).toEqual(["rojo", "Frená."]);
    wait();
    expect(seen()).toEqual(["verde", "Pasá."]);
    wait();
    expect(seen()).toEqual(["amarillo", "Dudá."]);
    wait();
    expect(seen()).toEqual(["rojo", "Frená."]);
  });

  it("runs away from the pointer, inside the window", () => {
    const { text, piece, send, touch, luck } = start("window-shy");
    luck(0.999);
    send({ type: "near", piece: "timido", x: 1, y: 1 });
    expect(piece("timido")).toMatchObject({ x: 200, y: 340 });
    luck(0);
    send({ type: "near", piece: "timido", x: 1, y: 1 });
    expect(piece("timido")).toMatchObject({ x: 0, y: 80 });
    touch("timido", 120, 48);
    expect(text("aviso")).toBe("¡Me agarraste en 120!");
  });

  it("draws a line that follows the pointer", () => {
    const { piece, send, touch } = start("window-draw");
    touch("hoja", 5, 6);
    send({ type: "drag", piece: "hoja", x: 7, y: 8 });
    send({ type: "drag", piece: "hoja", x: 9, y: 9 });
    expect(piece("hoja").marks).toEqual([
      { x: 5, y: 6, x2: 7, y2: 8, colour: "azul" },
      { x: 7, y: 8, x2: 9, y2: 9, colour: "azul" }
    ]);
    touch("borrar");
    expect(piece("hoja").marks).toEqual([]);
  });
});
