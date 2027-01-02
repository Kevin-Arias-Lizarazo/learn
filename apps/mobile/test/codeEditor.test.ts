import { describe, expect, it } from "vitest";
import {
  EDITOR_KEYS,
  insertWithin,
  signsFor,
  STUDIO_KEYS,
  typedWithin,
  failureBlocks,
  indentAfter,
  insertAt,
  lineAt,
  markedLine,
  shownLines,
  tabLeaves,
  textAfterTyping,
  wordRules
} from "../src/logic/codeEditor";

const at = (start: number, end = start) => ({ start, end });

describe("inserting", () => {
  it("puts the piece at the cursor and leaves the cursor after it", () => {
    expect(insertAt("x  3", at(2), "<-")).toEqual({ text: "x <- 3", cursor: 4 });
    expect(insertAt("", at(0), "(")).toEqual({ text: "(", cursor: 1 });
  });

  it("replaces what is selected", () => {
    expect(insertAt("SI a > b", at(5, 6), "<=")).toEqual({ text: "SI a <= b", cursor: 7 });
  });

  it("does not trust a cursor outside the text", () => {
    expect(insertAt("ab", at(9), "[")).toEqual({ text: "ab[", cursor: 3 });
  });
});

describe("indentation after Enter", () => {
  const cases: [line: string, indent: string][] = [
    ["ESCRIBIR 1", ""],
    ["  ESCRIBIR 1", "  "],
    ["INICIO", "  "],
    ["  SI x > 1 ENTONCES", "    "],
    ["  SI NO", "    "],
    ["mientras x > 1 hacer", "  "],
    ["PARA i <- 1 HASTA 3 HACER", "  "],
    ["FUNCIÓN doble(n)", "  "],
    ["CLASE Perro", "  "],
    ["  ACCION ladrar()", "    "],
    ["  CONSTRUIR(n)", "    "],
    ["  FIN SI", "  "],
    ["FIN", ""],
    ["  inicio <- 1", "  "],
    ["  para[1] <- 2", "  "],
    ["SILLA <- 3", ""],
    ["", ""],
    ["    ", "    "]
  ];
  it.each(cases)("%j", (line, indent) => expect(indentAfter(line)).toBe(indent));

  it("is added when a line break was typed", () => {
    expect(textAfterTyping("INICIO", "INICIO\n", at(6))).toEqual({ text: "INICIO\n  ", cursor: 9 });
    expect(textAfterTyping("  x <- 1\nFIN", "  x <- 1\n\nFIN", at(8))).toEqual({ text: "  x <- 1\n  \nFIN", cursor: 11 });
  });

  it("looks only at what is before the cursor and replaces the selection", () => {
    expect(textAfterTyping("SI a ENTONCES b", "SI a ENTONCES\n", at(13, 15))).toEqual({ text: "SI a ENTONCES\n  ", cursor: 16 });
    expect(textAfterTyping("INICIO", "\nINICIO", at(0))).toEqual({ text: "\nINICIO" });
  });

  it("also works when the cursor was already told to be after the break", () => {
    expect(textAfterTyping("  SI a ENTONCES", "  SI a ENTONCES\n", at(16))).toEqual({ text: "  SI a ENTONCES\n    ", cursor: 20 });
  });

  it("changes nothing else that is typed, deleted or pasted", () => {
    expect(textAfterTyping("INICI", "INICIO", at(5))).toEqual({ text: "INICIO" });
    expect(textAfterTyping("INICIO\n", "INICIO", at(7))).toEqual({ text: "INICIO" });
    expect(textAfterTyping("", "INICIO\nFIN", at(0))).toEqual({ text: "INICIO\nFIN" });
  });
});

describe("the cursor", () => {
  it("knows its line and column", () => {
    expect(lineAt("INICIO\n  x\nFIN", 0)).toEqual({ line: 1, column: 0 });
    expect(lineAt("INICIO\n  x\nFIN", 9)).toEqual({ line: 2, column: 2 });
    expect(lineAt("INICIO\n  x\nFIN", 11)).toEqual({ line: 3, column: 0 });
  });

  it("leaves the field with Tab only after Escape or backwards", () => {
    expect(tabLeaves({ afterEscape: false, shift: false })).toBe(false);
    expect(tabLeaves({ afterEscape: true, shift: false })).toBe(true);
    expect(tabLeaves({ afterEscape: false, shift: true })).toBe(true);
  });
});

describe("the row of keys", () => {
  it("has the signs that are hard to type and no word of the language", () => {
    expect(EDITOR_KEYS.map((key) => key.label)).toEqual(["←", '"', "(", ")", "[", "]", ",", "<=", ">=", "==", "!=", "⇥"]);
    for (const { text, name } of EDITOR_KEYS) {
      expect(text).not.toMatch(/[a-z]/i);
      expect(name).not.toBe("");
    }
    expect(EDITOR_KEYS[0]!.text).toBe("<-");
    expect(EDITOR_KEYS.at(-1)!.text).toBe("  ");
  });

  it("has the signs of a JSON only in the studio, after the others", () => {
    expect(STUDIO_KEYS.slice(0, EDITOR_KEYS.length)).toEqual(EDITOR_KEYS);
    expect(STUDIO_KEYS.slice(EDITOR_KEYS.length).map((key) => key.label)).toEqual(["{", "}", ":", "."]);
    expect(new Set(STUDIO_KEYS.map((key) => key.label)).size).toBe(STUDIO_KEYS.length);
  });
});

describe("the signs of an exercise", () => {
  const written = { kind: "write_code" as const, id: "w", prompt: "p" };
  it("are those of the studio only where a window is written", () => {
    expect(signsFor({ ...written, example: { steps: [{ see: { aviso: { text: "1" } } }] } })).toBe(STUDIO_KEYS);
    expect(signsFor({ ...written, example: { inputs: [], output: [] } })).toBe(EDITOR_KEYS);
    expect(signsFor(undefined)).toBe(EDITOR_KEYS);
  });
});

describe("a text with a limit", () => {
  const at = (place: number) => ({ start: place, end: place });

  it("takes a sign only when all of it fits, and never loses the end", () => {
    expect(insertWithin("abc", at(1), "<-", 5)).toEqual({ text: "a<-bc", cursor: 3 });
    expect(insertWithin("abc", at(1), "<-", 4)).toBeUndefined();
    expect(insertWithin("abc", at(1), "<-")).toEqual({ text: "a<-bc", cursor: 3 });
  });

  it("leaves out the indentation that does not fit", () => {
    expect(typedWithin("INICIO", "INICIO\n", at(6), 9)).toEqual({ text: "INICIO\n  ", cursor: 9 });
    expect(typedWithin("INICIO", "INICIO\n", at(6), 8)).toEqual({ text: "INICIO\n" });
  });
});

describe("why a program is wrong", () => {
  it("shows the line and the message of an error", () => {
    const failure = { line: 3, message: "No se puede dividir por cero." };
    expect(failureBlocks(failure)).toEqual([{ title: "Línea 3", text: "No se puede dividir por cero." }]);
    expect(markedLine(failure)).toBe(3);
  });

  it("shows the data, what was expected and what came out", () => {
    const failure = { inputs: ["3"], expected: ["3", "6"], got: [] };
    expect(failureBlocks(failure)).toEqual([
      { title: "Con estos datos", lines: ["3"] },
      { title: "Tenía que mostrar", lines: ["3", "6"] },
      { title: "Mostró", lines: ["(nada)"] }
    ]);
    expect(failureBlocks({ ...failure, inputs: [] }).map((block) => block.title)).toEqual(["Tenía que mostrar", "Mostró"]);
    expect(markedLine(failure)).toBeUndefined();
  });

  it("says what was done in the window, what had to be seen and what was", () => {
    const failure = {
      scene: 1,
      step: 2,
      steps: [{ send: { type: "second" as const } }, { see: { aviso: { text: "1" } } }],
      expected: { aviso: { text: "1" } },
      got: { aviso: { text: "0" } }
    };
    expect(failureBlocks(failure)).toEqual([
      { title: "Con estos pasos", lines: ["Pasa un segundo."] },
      { title: "Tenía que verse", lines: ["aviso tiene que decir «1»"] },
      { title: "Se vio", lines: ["aviso dice «0»"] }
    ]);
    expect(failureBlocks({ ...failure, step: 1, steps: failure.steps.slice(1) }).map((block) => block.title)).toEqual(["Tenía que verse", "Se vio"]);
    expect(markedLine(failure)).toBeUndefined();
  });

  it("says what had just happened when the program failed in its window", () => {
    const event = { type: "touch" as const, piece: "comer", x: 5, y: 5 };
    expect(failureBlocks({ line: 9, message: "El nombre quedan no está definido.", event })).toEqual([
      { title: "Se cortó con este paso", lines: ["Tocá comer."] },
      { title: "Línea 9", text: "El nombre quedan no está definido." }
    ]);
  });

  it("names the word that is missing", () => {
    expect(failureBlocks({ missing: "PARA" })).toEqual([{ title: "Falta usar PARA", text: "El resultado está bien, pero este ejercicio pide usar PARA." }]);
  });

  it("names the word that is not allowed", () => {
    expect(failureBlocks({ forbidden: "PARA" })).toEqual([{ title: "No uses PARA", text: "El resultado está bien, pero este ejercicio pide hacerlo sin PARA." }]);
  });

  it("says which words to use and which not", () => {
    expect(wordRules({ mustUse: ["PARA", "SI"], avoid: ["MIENTRAS"] })).toEqual(["Usá: PARA, SI", "No uses: MIENTRAS"]);
    expect(wordRules({ avoid: ["PARA"] })).toEqual(["No uses: PARA"]);
    expect(wordRules({})).toEqual([]);
  });

  it("shortens what would not fit on a phone", () => {
    const lines = shownLines(Array.from({ length: 500 }, (_, i) => String(i)));
    expect(lines).toHaveLength(21);
    expect(lines.at(-1)).toBe("… y 480 líneas más");
    expect(shownLines(["a".repeat(5000)])[0]).toHaveLength(201);
    expect(shownLines(["a", ""])).toEqual(["a", ""]);
  });
});
