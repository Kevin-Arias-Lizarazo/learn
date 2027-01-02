import { describe, expect, it } from "vitest";
import type { Scene } from "@learn/shared";
import { createPlay, failedMarks, type Play } from "../src/studio/play";

const program = (inside: string) => `IMPORTAR pantalla
quedan <- 2
ventana <- NUEVO pantalla.Ventana("Alfajores")
aviso <- NUEVO pantalla.Texto("Quedan 2")
comer <- NUEVO pantalla.Boton("Comer uno")
ventana.agregar(aviso)
ventana.agregar(comer)
FUNCION morder(evento) USA quedan, aviso
  ${inside}
FIN FUNCION
comer.cuando("tocar", morder)
ventana.abrir()`;
const GOOD = program('quedan <- quedan - 1\n  aviso.texto <- "Quedan " + quedan');
const touch = { send: { type: "touch" as const, piece: "comer", x: 5, y: 5 } };
const see = (text: string) => ({ see: { aviso: { text } } });
const scene: Scene = { steps: [see("Quedan 2"), touch, see("Quedan 1"), touch, see("Quedan 0")] };

/** What is told and what is seen in each moment. */
function moments(code: string, asked = scene): Play[] {
  const play = createPlay(code, asked);
  const all = [play.state()];
  while (!all.at(-1)!.isOver) all.push(play.advance());
  return all;
}
const textOf = ({ view }: Play) => view.pieces[0]?.text;

describe("the steps of a scene, played one by one", () => {
  it("lights each sentence before it happens and marks it after", () => {
    const all = moments(GOOD);
    expect(all).toHaveLength(11);
    expect(all[0]).toMatchObject({ marks: [], isOver: false, view: { title: "Alfajores", open: true } });
    expect(all[1]).toMatchObject({ marks: ["now"], step: 1, sentence: "aviso tiene que decir «Quedan 2»" });
    expect(all[2]!.marks).toEqual(["right"]);
    // The button is pressed while it is said, and only then it answers.
    expect(all[3]).toMatchObject({ marks: ["right", "now"], step: 2, sentence: "Tocá comer, el botón «Comer uno»", piece: "comer", isPressed: true });
    expect(textOf(all[3]!)).toBe("Quedan 2");
    expect(all[4]).toMatchObject({ marks: ["right", "right"], isPressed: false });
    expect(textOf(all[4]!)).toBe("Quedan 1");
    expect(all.at(-1)).toMatchObject({ marks: Array(5).fill("right"), isOver: true });
    expect(all.at(-1)).not.toHaveProperty("failure");
  });

  it("stops at the step that is not so, with what was seen", () => {
    const last = moments(program('aviso.texto <- "Quedan 1"')).at(-1)!;
    expect(last.marks).toEqual(["right", "right", "right", "right", "wrong"]);
    expect(last.failure).toEqual({
      scene: 1,
      step: 5,
      steps: [],
      expected: { aviso: { text: "Quedan 0" } },
      got: { aviso: { text: "Quedan 1" } }
    });
  });

  it("stops where the program fails, with its line", () => {
    const last = moments(program("aviso.texto <- otro")).at(-1)!;
    expect(last.marks).toEqual(["right", "wrong"]);
    expect(last.failure).toMatchObject({ line: 9, event: touch.send });
  });

  it("does no step of a program that cannot even open", () => {
    for (const [code, line] of [["ESCRIBIR 1", 1], [GOOD.replace("ventana.abrir()", ""), 3]] as const) {
      expect(moments(code)).toEqual([expect.objectContaining({ marks: [], isOver: true, failure: expect.objectContaining({ line }) })]);
    }
  });

  it("finds a piece by its type and text, and nothing for what is not of a piece", () => {
    const byText: Scene = { steps: [{ send: { ...touch.send, piece: "boton:Comer uno" } }, { send: { type: "second" } }, see("Quedan 1")] };
    const all = moments(GOOD, byText);
    expect(all[1]).toMatchObject({ piece: "comer", isPressed: true });
    expect(all[3]).toMatchObject({ sentence: "Pasa un segundo", isPressed: false });
    expect(all[3]).not.toHaveProperty("piece");
    expect(all[5]).toMatchObject({ piece: "aviso", isPressed: false });
  });
});

describe("the width of the window that is played", () => {
  it("is the one of the scene, and changes when the scene says so", () => {
    const steps = [{ send: { type: "resize" as const, width: 500, height: 300 } }, see("Quedan 2")];
    expect(moments(GOOD, { steps }).map(({ width }) => width)).toEqual([360, 360, 500, 500, 500]);
    expect(moments(GOOD, { steps, size: { width: 200, height: 300 } })[0]!.width).toBe(200);
  });
});

describe("the marks of a wrong answer", () => {
  const failure = { scene: 1, step: 3, steps: [], expected: {}, got: {} };
  it("are those of the example, when it failed there", () => {
    expect(failedMarks(failure)).toEqual(["right", "right", "wrong"]);
    expect(failedMarks({ ...failure, scene: 2 })).toEqual([]);
    expect(failedMarks({ line: 1, message: "x" })).toEqual([]);
    expect(failedMarks(undefined)).toEqual([]);
  });
});
