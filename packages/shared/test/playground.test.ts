import { describe, expect, it } from "vitest";
import { closeBy, type Box } from "../../../scripts/playground/near.js";
import { grouped, isBlank, keeper, readsData } from "../../../scripts/playground/start.js";

describe("what the page shows for a program", () => {
  it("offers data only to the ones that read, out of texts and comments", () => {
    for (const code of ["INICIO\n  LEER x\nFIN", "leer x", "SI 1 > 0 ENTONCES\n\tLEER a[1]"]) expect(readsData(code)).toBe(true);
    for (const code of ["", "INICIO\nFIN", '// LEER x', 'ESCRIBIR "\nLEER"', "leer <- 1", "LEERLO x", "x <- LEER"]) expect(readsData(code)).toBe(false);
  });

  it("knows when there is nothing written yet", () => {
    for (const code of ["", "  \n\t\n", "// una idea\n  // otra"]) expect(isBlank(code)).toBe(true);
    for (const code of ["x", '"// a"', "// a\nINICIO"]) expect(isBlank(code)).toBe(false);
  });

  it("groups in the order in which they come", () => {
    const [a, b, c] = [{ id: "a", group: "2" }, { id: "b", group: "1" }, { id: "c", group: "2" }];
    expect(grouped([a, b, c])).toEqual([["2", [a, c]], ["1", [b]]]);
  });
});

describe("what is written stays", () => {
  const memory = () => {
    const all = new Map<string, string>();
    return {
      all,
      getItem: (key: string) => all.get(key) ?? null,
      setItem: (key: string, value: string) => void all.set(key, value),
      removeItem: (key: string) => void all.delete(key)
    };
  };
  const original = { code: "INICIO\nFIN", inputs: "Ana" };

  it("in each exercise, apart from the others", () => {
    const storage = memory();
    const mine = { code: 'x <- "é"\n', inputs: "" };
    expect(keeper(storage).write("a", mine, original)).toBe(true);
    expect(keeper(storage).read("a")).toEqual(mine);
    expect(keeper(storage).read("b")).toBeUndefined();
    expect(keeper(storage).read("")).toBeUndefined();
  });

  it("only while it is different from the original", () => {
    const storage = memory();
    const kept = keeper(storage);
    kept.write("a", { code: "", inputs: "Ana" }, original);
    expect(kept.read("a")).toEqual({ code: "", inputs: "Ana" });
    kept.write("a", { ...original }, original);
    expect(kept.read("a")).toBeUndefined();
    expect(storage.all.size).toBe(0);
    kept.write("a", { ...original, inputs: "Luz" }, original);
    kept.forget("a");
    expect(kept.read("a")).toBeUndefined();
  });

  it("says so when the browser does not let it, and ignores what is not its own", () => {
    const fail = () => {
      throw new Error("full");
    };
    const broken = keeper({ getItem: fail, setItem: fail, removeItem: fail });
    expect(broken.read("a")).toBeUndefined();
    expect(broken.write("a", { code: "x", inputs: "" }, original)).toBe(false);
    expect(() => broken.forget("a")).not.toThrow();
    expect(keeper(undefined).write("a", { code: "x", inputs: "" }, original)).toBe(false);
    const storage = memory();
    for (const strange of ["", "{", "null", "3", '{"code":1}', '{"inputs":""}']) {
      storage.getItem = () => strange;
      expect(keeper(storage).read("a")).toBeUndefined();
    }
  });
});

describe("a finger near a piece", () => {
  const box: Box = { left: 100, right: 200, top: 100, bottom: 150 };

  it("is near around it and not on it", () => {
    const near = (x: number, y: number) => closeBy({ x, y }, box);
    for (const [x, y] of [[95, 120], [60, 60], [240, 190], [150, 99]] as const) expect(near(x, y)).toBe(true);
    for (const [x, y] of [[150, 120], [100, 100], [200, 150], [59, 120], [150, 191]] as const) expect(near(x, y)).toBe(false);
  });
});
