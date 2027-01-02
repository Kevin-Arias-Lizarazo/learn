import { beforeEach, describe, expect, it } from "vitest";
import type { WindowEvent } from "@learn/shared";
import { createTouches, keyOf, type Target } from "../src/studio/touches";

const target = (id: string, type: Target["type"], left: number, top: number, width: number, height: number): Target => ({
  id,
  type,
  box: { left, top, width, height }
});

let pieces: Target[];
let sent: WindowEvent[];
let time: number;
const setUp = () =>
  createTouches({ window: () => "ventana", pieces: () => pieces, send: (event) => sent.push(event), now: () => time });
let touches: ReturnType<typeof setUp>;

beforeEach(() => {
  pieces = [
    target("aviso", "texto", 16, 16, 200, 24),
    target("sumar", "boton", 16, 100, 120, 48),
    target("hoja", "lienzo", 16, 300, 300, 240)
  ];
  sent = [];
  time = 1_000;
  touches = setUp();
});

const types = () => sent.map((event) => ("piece" in event ? `${event.type} ${event.piece}` : event.type));

describe("touching a piece", () => {
  it("is sent when it is released, from the corner of the window", () => {
    expect(touches.start({ x: 50, y: 120 }, false)).toBe(true);
    expect(sent).toEqual([]);
    expect(touches.holds()).toEqual(["sumar"]);
    expect(touches.end({ x: 52, y: 121 })).toBe("sumar");
    expect(sent).toEqual([{ type: "touch", piece: "sumar", x: 52, y: 121 }]);
  });

  it("is not sent when the piece ran away or it is released outside", () => {
    touches.start({ x: 50, y: 120 }, false);
    pieces[1] = target("sumar", "boton", 200, 200, 120, 48);
    expect(touches.end({ x: 50, y: 120 })).toBeUndefined();
    expect(sent).toEqual([]);
  });

  it("goes to the piece on top", () => {
    pieces.push(target("encima", "dibujo", 40, 110, 40, 60));
    touches.start({ x: 50, y: 120 }, false);
    touches.end({ x: 50, y: 120 });
    expect(types()).toEqual(["touch encima"]);
  });

  it("goes to the window where there is no piece", () => {
    touches.start({ x: 300, y: 200 }, false);
    expect(touches.holds()).toEqual([]);
    touches.end({ x: 300, y: 200 });
    expect(sent).toEqual([{ type: "touch", piece: "ventana", x: 300, y: 200 }]);
  });

  it("is not sent when the system takes the finger away", () => {
    touches.start({ x: 50, y: 120 }, false);
    touches.cancel();
    expect(touches.holds()).toEqual([]);
    expect(touches.end({ x: 50, y: 120 })).toBeUndefined();
    expect(sent).toEqual([]);
  });

  it("gives a small piece 44 px for a finger, and only its size for a mouse", () => {
    pieces = [target("chico", "boton", 100, 100, 20, 20)];
    touches.start({ x: 91, y: 91 }, true);
    touches.end({ x: 91, y: 91 });
    expect(types().at(-1)).toBe("touch chico");
    touches.start({ x: 91, y: 91 }, false);
    touches.end({ x: 91, y: 91 });
    expect(types().at(-1)).toBe("touch ventana");
  });

  it("answers in a Lienzo when it is pressed, from its own corner, and only once", () => {
    touches.start({ x: 26, y: 320 }, false);
    expect(sent).toEqual([{ type: "touch", piece: "hoja", x: 10, y: 20 }]);
    touches.end({ x: 26, y: 320 });
    expect(sent).toHaveLength(1);
  });

  it("leaves the place where one writes to the keyboard, but not its label", () => {
    pieces = [{ ...target("nombre", "campo", 16, 16, 300, 74), field: { left: 16, top: 42, width: 300, height: 48 } }];
    expect(touches.start({ x: 40, y: 60 }, false)).toBe(false);
    expect(touches.holds()).toEqual([]);
    expect(touches.start({ x: 40, y: 20 }, false)).toBe(true);
    expect(touches.end({ x: 40, y: 20 })).toBe("nombre");
  });

});

describe("more than one finger", () => {
  const touched = () => types().filter((one) => one.startsWith("touch"));
  beforeEach(() => {
    pieces = [target("a", "boton", 0, 0, 100, 48), target("b", "boton", 200, 0, 100, 48), pieces[2]!];
  });

  it("touches the second button before the first one is released", () => {
    touches.start({ x: 50, y: 20 }, true, 0);
    touches.start({ x: 250, y: 20 }, true, 1);
    expect(touches.holds()).toEqual(["a", "b"]);
    expect(touches.end({ x: 50, y: 20 }, 0)).toBe("a");
    expect(touches.holds()).toEqual(["b"]);
    expect(touches.end({ x: 250, y: 20 }, 1)).toBe("b");
    expect(touched()).toEqual(["touch a", "touch b"]);
  });

  it("loses none of the touches of two thumbs that take turns", () => {
    let down = 0;
    for (let count = 0; count < 20; count += 1) {
      const [finger, x] = count % 2 ? [1, 250] : [0, 50];
      touches.start({ x, y: 20 }, true, finger);
      if (count > 0) touches.end({ x: x === 50 ? 250 : 50, y: 20 }, 1 - finger);
      down += 1;
    }
    touches.end({ x: 250, y: 20 }, 1);
    expect(touched()).toHaveLength(down);
  });

  it("touches a button while another one rests on the background", () => {
    touches.start({ x: 150, y: 200 }, true, 0);
    touches.start({ x: 50, y: 20 }, true, 1);
    touches.move({ x: 150, y: 200 }, 0);
    expect(touches.end({ x: 50, y: 20 }, 1)).toBe("a");
    expect(touched()).toEqual(["touch a"]);
  });

  it("drags with each one on its own", () => {
    touches.start({ x: 50, y: 20 }, true, 0);
    touches.start({ x: 250, y: 20 }, true, 1);
    touches.move({ x: 250, y: 60 }, 1);
    expect(types().at(-1)).toBe("drag b");
    expect(touches.end({ x: 50, y: 20 }, 0)).toBe("a");
    expect(touches.end({ x: 250, y: 60 }, 1)).toBeUndefined();
  });

  it("draws with only one in each Lienzo, or its lines would jump from one to the other", () => {
    touches.start({ x: 50, y: 320 }, true, 0);
    expect(touches.start({ x: 200, y: 400 }, true, 1)).toBe(false);
    touches.move({ x: 210, y: 400 }, 1);
    touches.end({ x: 50, y: 320 }, 0);
    expect(touched()).toEqual(["touch hoja"]);
    expect(types()).not.toContain("drag hoja");
  });

  it("does not drag with the one that did not move", () => {
    touches.start({ x: 50, y: 320 }, true, 0);
    touches.move({ x: 50, y: 320 }, 0);
    expect(types()).not.toContain("drag hoja");
  });

  it("lets go of all of them when the system takes them", () => {
    touches.start({ x: 50, y: 20 }, true, 0);
    touches.start({ x: 250, y: 20 }, true, 1);
    touches.cancel();
    expect(touches.holds()).toEqual([]);
    expect(touches.end({ x: 50, y: 20 }, 0)).toBeUndefined();
  });
});

describe("coming close", () => {
  it("is every piece at 40 px of a finger, before the touch", () => {
    pieces.splice(1, 0, target("lejos", "boton", 16, 190, 120, 48));
    touches.start({ x: 50, y: 149 }, true);
    expect(types()).toEqual(["near ventana", "near sumar"]);
    sent = [];
    touches.cancel();
    touches.start({ x: 50, y: 150 }, true);
    expect(types()).toEqual(["near ventana", "near lejos", "near sumar"]);
  });

  it("is the pointer over it on the web, and not while something is pressed", () => {
    touches.over("sumar", { x: 20, y: 101 });
    expect(sent).toEqual([{ type: "near", piece: "sumar", x: 20, y: 101 }]);
    touches.over("hoja", { x: 20, y: 301 });
    expect(sent[1]).toEqual({ type: "near", piece: "hoja", x: 4, y: 1 });
    touches.over("ventana", { x: 1, y: 2 });
    expect(sent[2]).toEqual({ type: "near", piece: "ventana", x: 1, y: 2 });
    touches.start({ x: 50, y: 120 }, false);
    touches.over("aviso", { x: 20, y: 20 });
    expect(sent).toHaveLength(3);
  });
});

describe("dragging", () => {
  it("starts after what a hand trembles, and then it is not a touch", () => {
    touches.start({ x: 50, y: 120 }, false);
    touches.move({ x: 54, y: 120 });
    expect(sent).toEqual([]);
    touches.move({ x: 55, y: 120 });
    touches.move({ x: 54, y: 120 });
    expect(touches.end({ x: 54, y: 120 })).toBeUndefined();
    expect(sent).toEqual([
      { type: "drag", piece: "sumar", x: 55, y: 120 },
      { type: "drag", piece: "sumar", x: 54, y: 120 }
    ]);
  });

  it("lets a finger tremble more than a mouse", () => {
    touches.start({ x: 50, y: 120 }, true);
    touches.move({ x: 60, y: 120 });
    expect(types()).not.toContain("drag sumar");
    touches.move({ x: 61, y: 120 });
    expect(types()).toContain("drag sumar");
  });

  it("starts at once in a Lienzo and goes on outside it", () => {
    touches.start({ x: 26, y: 320 }, false);
    touches.move({ x: 27, y: 320 });
    touches.move({ x: 6, y: 290 });
    expect(sent.slice(1)).toEqual([
      { type: "drag", piece: "hoja", x: 11, y: 20 },
      { type: "drag", piece: "hoja", x: -10, y: -10 }
    ]);
  });

  it("does nothing when nothing is pressed or the piece is gone", () => {
    touches.move({ x: 1, y: 1 });
    touches.start({ x: 26, y: 320 }, false);
    pieces = [];
    touches.move({ x: 30, y: 330 });
    expect(types()).toEqual(["touch hoja"]);
  });
});

describe("pressing without a finger", () => {
  it("touches the centre of the piece", () => {
    touches.press("sumar");
    expect(sent).toEqual([{ type: "touch", piece: "sumar", x: 76, y: 124 }]);
  });

  it("is where the field of a Campo was touched, also right after another touch", () => {
    touches.start({ x: 50, y: 120 }, false);
    touches.end({ x: 50, y: 120 });
    touches.press("aviso", { x: 20, y: 30 });
    expect(sent.at(-1)).toEqual({ type: "touch", piece: "aviso", x: 20, y: 30 });
  });

  it("is not the click that a browser adds after a touch", () => {
    touches.start({ x: 50, y: 120 }, false);
    touches.end({ x: 50, y: 120 });
    touches.press("sumar");
    expect(sent).toHaveLength(1);
    time += 500;
    touches.press("sumar");
    expect(sent).toHaveLength(2);
  });
});

describe("the keyboard of the web", () => {
  it("names the keys as the language does", () => {
    expect(keyOf({ key: "a" }, "window")).toEqual({ key: "a", taken: false });
    expect(keyOf({ key: "ArrowUp" }, "window")).toEqual({ key: "flecha_arriba", taken: true });
    expect(keyOf({ key: " " }, "window")).toEqual({ key: "espacio", taken: true });
    expect(keyOf({ key: "Shift" }, "window")).toBeUndefined();
  });

  it("leaves the shortcuts of the browser alone", () => {
    for (const held of ["ctrlKey", "metaKey", "altKey"]) expect(keyOf({ key: "r", [held]: true }, "window")).toBeUndefined();
  });

  it("leaves what is written in a field to the field", () => {
    expect(keyOf({ key: "a" }, "field")).toBeUndefined();
    expect(keyOf({ key: "ArrowLeft" }, "field")).toBeUndefined();
    expect(keyOf({ key: "Enter" }, "field")).toEqual({ key: "enter", taken: false });
  });

  it("still presses a button with Enter and the space bar", () => {
    expect(keyOf({ key: "Enter" }, "button")).toEqual({ key: "enter", taken: false });
    expect(keyOf({ key: " " }, "button")).toEqual({ key: "espacio", taken: false });
    expect(keyOf({ key: "ArrowUp" }, "button")).toEqual({ key: "flecha_arriba", taken: true });
  });
});
