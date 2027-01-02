import { describe, expect, it } from "vitest";
import { Blocks, PROGRAM_MAX_CHARS } from "@learn/shared";
import { helpParts } from "../src/logic/errorHelp";
import {
  addAt,
  askDelete,
  belowChosen,
  blockOfLine,
  catalogFor,
  chosenBlock,
  deleteNow,
  follow,
  insideOf,
  noticesOf,
  nudge,
  pickedFor,
  sameBlock,
  select,
  startBench,
  travel,
  valuesFor,
  writeSlot,
  type Bench
} from "../src/studio/bench";

const CODE = `INICIO
  x <- 1
  SI x > 2 ENTONCES
    ESCRIBIR "a"
  FIN SI
FIN`;
const textOf = (bench: Bench) => bench.history.now.text;
const entry = (bench: Bench, id: string) => catalogFor(bench).find((one) => one.id === id)!;
const blocks = (text: string) => Blocks.blocksOf(text);

describe("the two views of a program", () => {
  it("are the same text, and what was typed can be undone in the blocks", () => {
    const bench = follow(startBench(CODE), CODE.replace("x <- 1", "x <- 5"));
    expect(textOf(bench)).toContain("x <- 5");
    expect(textOf(travel(bench, "undo"))).toBe(CODE);
    expect(textOf(travel(travel(bench, "undo"), "redo"))).toContain("x <- 5");
    expect(follow(bench, textOf(bench))).toBe(bench);
  });
});

describe("adding", () => {
  it("goes below the chosen one, or inside it, and the new one is chosen", () => {
    const first = select(startBench(CODE), "0/0/0");
    const below = addAt(first, entry(first, "print"), belowChosen(first));
    expect(textOf(below)).toContain('x <- 1\n  ESCRIBIR "Hola"\n  SI');
    expect(chosenBlock(below)!.line).toBe(3);
    const inside = addAt(first, entry(first, "print"), insideOf(select(first, "0/0/1"), 0)!);
    expect(textOf(inside)).toContain('ESCRIBIR "a"\n    ESCRIBIR "Hola"\n  FIN SI');
  });

  it("goes to the nearest place where it fits, and says where", () => {
    const bench = select(startBench(CODE), "0/0/0");
    const next = addAt(bench, entry(bench, "function"), belowChosen(bench));
    expect(textOf(next)).toMatch(/^FUNCION saludar/);
    expect(next.said?.text).toBe("Listo. Ahí no iba: quedó en la línea 1.");
    const nowhere = addAt(bench, entry(bench, "return"), belowChosen(bench));
    expect([textOf(nowhere), nowhere.said]).toEqual([CODE, { text: "Todavía no hay un lugar para ese bloque.", isProblem: true }]);
  });

  it("does not go over what fits in a program", () => {
    const long = `INICIO\n  // ${"a".repeat(PROGRAM_MAX_CHARS - 20)}\nFIN`;
    const bench = startBench(long);
    const next = addAt(bench, entry(bench, "print"), belowChosen(bench));
    expect([textOf(next), next.said?.isProblem]).toEqual([long, true]);
  });
});

describe("the chosen block", () => {
  it("moves up and down through the places where it fits, and stops at the ends", () => {
    const bench = select(startBench(CODE), "0/0/0");
    const down = nudge(bench, 1)!;
    expect(textOf(down)).toContain('SI x > 2 ENTONCES\n    x <- 1\n    ESCRIBIR "a"');
    expect(textOf(nudge(down, -1)!)).toBe(CODE);
    expect(nudge(bench, -1)).toBeUndefined();
  });

  it("asks before it is deleted when others use it", () => {
    const code = "FUNCION f()\nFIN FUNCION\nINICIO\n  f()\nFIN";
    const asked = askDelete(select(startBench(code), "0"));
    expect([textOf(asked), asked.asking]).toEqual([code, "A f lo usa la línea 4. ¿Borrar igual?"]);
    expect(textOf(deleteNow(asked))).not.toContain("FUNCION");
    expect(textOf(askDelete(select(startBench(CODE), "0/0/1/0/0")))).not.toContain('"a"');
  });

  it("is the deepest one of a line that failed, but not one that only contains it", () => {
    expect(blockOfLine(blocks(CODE), 4)).toBe("0/0/1/0/0");
    expect(blockOfLine(blocks(CODE), 3)).toBe("0/0/1");
    expect(blockOfLine(blocks(CODE), 5)).toBe("0/0/1");
    expect(blockOfLine(blocks(CODE), 9)).toBeUndefined();
  });
});

describe("a value", () => {
  it("is written as it is seen, and a wrong one changes nothing and says why", () => {
    const bench = startBench(CODE);
    expect(textOf(writeSlot(bench, "0/0/1/0/0", "0", 'dijo "hola"'))).toContain(`ESCRIBIR "dijo 'hola'"`);
    expect(textOf(writeSlot(bench, "0/0/0", "1", "20"))).toContain("x <- 20");
    const wrong = writeSlot(bench, "0/0/0", "1", "2 +");
    expect([textOf(wrong), wrong.said?.isProblem]).toEqual([CODE, true]);
  });

  it("takes only the blocks that fit in it", () => {
    const bench = startBench(CODE);
    const found = valuesFor(bench, "0/0/1", "0").map(({ id }) => id);
    expect(found).toContain("not");
    expect(found).not.toContain("number");
    const values = valuesFor(bench, "0/0/0", "1");
    expect(textOf(pickedFor(bench, values.find(({ id }) => id === "plus")!, "0/0/0", "1"))).toContain("x <- 1 + 1");
  });
});

describe("what the program lacks", () => {
  it("is said with a way to solve it, that is always a choice", () => {
    const bench = startBench("dado <- azar.entre(1, 6)");
    const [missing] = noticesOf(bench);
    expect(missing).toMatchObject({ text: "Un bloque usa el módulo azar, que no está importado.", action: "Agregar IMPORTAR azar" });
    expect(textOf(missing!.solve(bench))).toBe("IMPORTAR azar\ndado <- azar.entre(1, 6)");
    expect(noticesOf(startBench(CODE))).toEqual([]);
  });
});

describe("drawing again", () => {
  it("is only for the blocks that changed", () => {
    const [before] = blocks(CODE);
    const [after] = blocks(CODE.replace("x <- 1", "x <- 7"));
    const [a, b] = [before!.bodies[0]!.blocks, after!.bodies[0]!.blocks];
    expect([sameBlock(before!, after!), sameBlock(a[0]!, b[0]!), sameBlock(a[1]!, b[1]!)]).toEqual([false, false, true]);
  });
});

describe("the help of an error", () => {
  it("is general, with its example apart", () => {
    const { why, how, example } = helpParts("quotes-unclosed");
    expect(why).toContain("comillas");
    expect(how).not.toContain("\n");
    expect(example).toEqual(['ESCRIBIR "Hola"']);
  });
});
