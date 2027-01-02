import { describe, expect, it } from "vitest";
import { lastLines } from "../src/logic/codeEditor";
import { wholePath } from "../src/logic/address";
import { afterRemoving, writesLines } from "../src/studio/creations";

describe("an address with a broken %", () => {
  it("keeps it as it was written, so its screen says that it does not exist", () => {
    for (const [path, whole] of [
      ["/estudio/%zz", "/estudio/%25zz"],
      ["/leccion/100%", "/leccion/100%25"],
      ["/estudio/%ff/ver", "/estudio/%25ff/ver"],
      ["/estudio/nueva?example=%", "/estudio/nueva?example=%25"]
    ] as const) {
      expect(wholePath(path)).toBe(whole);
      expect(() => decodeURIComponent(wholePath(path))).not.toThrow();
    }
  });

  it("does not touch the others", () => {
    for (const path of ["/", "/estudio", "/leccion/a%C3%B1o", "/estudio/a%2Fb?example=x%20y"]) expect(wholePath(path)).toBe(path);
  });
});

describe("the focus after deleting", () => {
  it("goes to the next one, or to the one before when it was the last", () => {
    expect(afterRemoving(["a", "b", "c"], "b")).toBe("c");
    expect(afterRemoving(["a", "b", "c"], "c")).toBe("b");
    expect(afterRemoving(["a"], "a")).toBeUndefined();
  });
});

describe("what a program with a window writes", () => {
  it("has its place from the beginning when some line writes", () => {
    for (const code of ["ESCRIBIR 1", "x <- 1\n  escribir x", "SI a ENTONCES ESCRIBIR a"]) expect(writesLines(code), code).toBe(true);
    for (const code of ["", "escribir <- 1", "ESCRIBIRLO()", "x <- 1"]) expect(writesLines(code), code).toBe(false);
  });

  it("shows the last lines, and how many there were before", () => {
    expect(lastLines(["a", "b"])).toEqual(["a", "b"]);
    const many = Array.from({ length: 21 }, (_, at) => String(at));
    expect(lastLines(many)).toEqual(["… 1 línea antes", ...many.slice(1)]);
    expect(lastLines([...many, "x".repeat(300)])).toEqual(["… 2 líneas antes", ...many.slice(2), `${"x".repeat(200)}…`]);
  });
});
