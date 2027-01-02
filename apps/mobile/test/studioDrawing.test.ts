import { describe, expect, it } from "vitest";
import { COLOURS, openProgram, programLines, type CanvasMark, type PieceView } from "@learn/shared";
import { PAINT, reachOf, createStrokes, samePiece, sameRun } from "../src/studio/drawing";
import { EXAMPLES } from "../src/studio/examples";

const device = {
  now: () => new Date(2026, 0, 2, 3, 4, 5),
  random: () => 0.5,
  size: () => ({ width: 360, height: 440 }),
  position: () => ({ x: 16, y: 16 })
};
const button: PieceView = { id: "a", type: "boton", text: "Sumar", hidden: false };
const canvas = (marks: CanvasMark[]): PieceView => ({ id: "h", type: "lienzo", text: "", hidden: false, marks });
const mark = (x: number, colour: CanvasMark["colour"] = "azul"): CanvasMark => ({ x, y: 1, x2: x + 1, y2: 2, colour });

describe("what changed in a piece", () => {
  it("is nothing in a new copy with the same data", () => {
    expect(samePiece(button, { ...button })).toBe(true);
    const one = mark(1);
    expect(samePiece(canvas([one]), canvas([one]))).toBe(true);
  });

  it("is any of its data, also one that appears or goes", () => {
    const changes: Partial<PieceView>[] = [{ text: "B" }, { hidden: true }, { x: 0, y: 0 }, { width: 5 }, { height: 5 }, { colour: "rojo" }, { value: "" }];
    for (const change of changes) {
      expect(samePiece(button, { ...button, ...change })).toBe(false);
      expect(samePiece({ ...button, ...change }, button)).toBe(false);
    }
  });

  it("is a mark more, a clean canvas, or another last mark when it is full", () => {
    const [one, two] = [mark(1), mark(2)];
    expect(samePiece(canvas([one]), canvas([one, two]))).toBe(false);
    expect(samePiece(canvas([one]), canvas([]))).toBe(false);
    expect(samePiece(canvas([one]), canvas([two]))).toBe(false);
  });

  it("leaves the other pieces of a running program alone", () => {
    const session = openProgram(programLines(EXAMPLES[0]!.code), device);
    const before = session.view.pieces;
    const after = session.send({ type: "touch", piece: "sumar", x: 1, y: 1 }).view.pieces;
    expect(after.map((piece, at) => samePiece(before[at]!, piece))).toEqual([false, true]);
  });
});

describe("what a program says", () => {
  it("is the same with the same title, lines and error", () => {
    const error = { line: 1, message: "x" };
    const run = { title: "A", output: ["1"], error };
    expect(sameRun(run, { title: "A", output: ["1"], error })).toBe(true);
    expect(sameRun(run, { ...run, title: "B" })).toBe(false);
    expect(sameRun(run, { ...run, output: ["2"] })).toBe(false);
    expect(sameRun(run, { ...run, output: ["1", "2"] })).toBe(false);
    expect(sameRun(run, { ...run, error: undefined })).toBe(false);
  });
});

describe("the strokes of a canvas", () => {
  const strokes = (marks: CanvasMark[]) => createStrokes()(marks).map(({ colour, path }) => ({ colour, path }));

  it("draws again only a few when the canvas is full and the oldest leave", () => {
    const all = Array.from({ length: 6_000 }, (_, at) => mark(at, at % 1_000 < 500 ? "azul" : "rojo"));
    const draw = createStrokes();
    const before = draw(all.slice(0, 5_000));
    for (let count = 1; count <= 1_000; count += 1) {
      const last = new Map(before.map(({ key, path }) => [key, path]));
      const now = draw(all.slice(count, 5_000 + count));
      expect(now.filter(({ key, path }) => last.get(key) !== path).length).toBeLessThanOrEqual(2);
      before.splice(0, before.length, ...now);
    }
    // And it is still the same drawing.
    expect(before.map(({ path }) => path).join("")).toBe(strokes(all.slice(1_000)).map(({ path }) => path).join(""));
  });

  it("starts again when it was cleaned or it is another drawing", () => {
    const draw = createStrokes();
    draw([mark(1), mark(2)]);
    expect(draw([])).toEqual([]);
    expect(draw([mark(7)]).map(({ path }) => path)).toEqual(["M7 1L8 2"]);
    expect(draw([mark(8), mark(9)]).map(({ path }) => path)).toEqual(["M8 1L9 2M9 1L10 2"]);
  });

  it("joins the marks of one colour that go together", () => {
    const all = strokes([mark(1), mark(2), mark(3, "rojo"), mark(4)]);
    expect(all.map(({ colour }) => colour)).toEqual(["azul", "rojo", "azul"]);
    expect(all[0]!.path).toBe("M1 1L2 2M2 1L3 2");
    expect(strokes([])).toEqual([]);
  });

  it("draws a dot, which has no length, as one that every platform shows", () => {
    expect(strokes([{ x: 5, y: 6, colour: "azul" }])[0]!.path).toBe("M5 6L5.01 6");
  });

  it("does not change the first ones when more marks come", () => {
    const marks = Array.from({ length: 450 }, (_, at) => mark(at));
    const before = strokes(marks);
    const after = strokes([...marks, mark(450)]);
    expect(before.length).toBeGreaterThan(1);
    expect(after.slice(0, before.length - 1)).toEqual(before.slice(0, -1));
  });
});

describe("the look", () => {
  it("has every colour of the catalog", () => {
    expect(Object.keys(PAINT)).toEqual([...COLOURS]);
  });

  it("makes the window as high as the lowest piece that was moved", () => {
    const heights = (id: string) => (id === "a" ? 48 : undefined);
    expect(reachOf([button], heights)).toBe(0);
    expect(reachOf([{ ...button, x: 0, y: 900 }, { ...button, id: "b", x: 0, y: 910, height: 10 }], heights)).toBe(948);
    expect(reachOf([{ ...button, x: 0, y: 900, hidden: true }], heights)).toBe(0);
  });
});

describe("the examples", () => {
  it("open without an error and fit in a creation", () => {
    expect(EXAMPLES).toHaveLength(6);
    for (const { code, title } of EXAMPLES) {
      const { view, error } = openProgram(programLines(code), device);
      expect(error).toBeUndefined();
      expect(view.open).toBe(true);
      expect(code.length).toBeLessThan(8_000);
      expect(title.length).toBeLessThan(40);
    }
  });
});
