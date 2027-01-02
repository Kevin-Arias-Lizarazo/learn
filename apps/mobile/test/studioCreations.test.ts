import { beforeEach, describe, expect, it } from "vitest";
import { asksData, cleanTitle, createStudio, dataLines, freeTitle, KEY, MAX_CREATIONS, roomLabel, sizeLabel, StudioFull } from "../src/studio/creations";

let kept: Map<string, string>;
let time: number;
let ids: number;
const storage = {
  getAllKeys: async () => [...kept.keys()],
  getItem: async (key: string) => kept.get(key) ?? null,
  setItem: async (key: string, value: string) => void kept.set(key, value),
  removeItem: async (key: string) => void kept.delete(key)
};
const setUp = () => createStudio(storage, { now: () => (time += 1), newId: () => `c${(ids += 1)}` });
let studio: ReturnType<typeof setUp>;

beforeEach(() => {
  kept = new Map([["learn.projects.seen", "[]"]]);
  time = 0;
  ids = 0;
  studio = setUp();
});

describe("names", () => {
  it("have one space between words and at most 40 characters", () => {
    expect(cleanTitle("  Mi \n  juego ")).toBe("Mi juego");
    expect(cleanTitle("   ")).toBe("");
    expect(cleanTitle("á".repeat(50))).toBe("á".repeat(40));
    // An emoji is never cut in two.
    expect(cleanTitle("🙂".repeat(50))).toBe("🙂".repeat(40));
  });

  it("get a number when they are taken", () => {
    expect(freeTitle("Dado", [])).toBe("Dado");
    expect(freeTitle("Dado", ["Dado"])).toBe("Dado 2");
    expect(freeTitle("Dado", ["dado", "Dado 2"])).toBe("Dado 3");
    const long = "a".repeat(40);
    expect(freeTitle(long, [long])).toBe(`${"a".repeat(38)} 2`);
  });

  it("say how much room is left, before there is none", () => {
    expect(roomLabel("a".repeat(7_800))).toBeUndefined();
    expect(roomLabel("a".repeat(7_801))).toBe("Quedan 199 caracteres.");
    expect(roomLabel("a".repeat(7_999))).toBe("Queda 1 carácter.");
    expect(roomLabel("a".repeat(8_000))).toBe("Llegaste a los 8.000 caracteres: no entra más.");
    expect(roomLabel("\n".repeat(199))).toBeUndefined();
    expect(roomLabel("\n".repeat(200))).toBe("Un programa tiene hasta 200 líneas, y este tiene 201: así no se puede probar.");
  });

  it("say how long the program is", () => {
    expect(sizeLabel(" \n")).toBe("Vacía");
    expect(sizeLabel("a")).toBe("1 línea");
    expect(sizeLabel("a\nb")).toBe("2 líneas");
  });
});

describe("the creations of the device", () => {
  it("are kept after closing the app, the last changed first", async () => {
    const one = await studio.create();
    const two = await studio.create({ title: "Dado", code: "x" });
    expect([one.title, one.code, two.title, two.code]).toEqual(["Mi creación", "", "Dado", "x"]);
    await studio.change(one.id, { code: "hola" });
    studio = setUp();
    const { creations, damaged } = await studio.list();
    expect(creations.map(({ title, code }) => [title, code])).toEqual([["Mi creación", "hola"], ["Dado", "x"]]);
    expect(damaged).toBe(0);
    expect((await studio.read(one.id))?.code).toBe("hola");
  });

  it("never have the same name by themselves", async () => {
    await Promise.all([studio.create(), studio.create(), studio.create({ title: "Dado" }), studio.create({ title: "Dado" })]);
    const titles = (await studio.list()).creations.map(({ title }) => title).sort();
    expect(titles).toEqual(["Dado", "Dado 2", "Mi creación", "Mi creación 2"]);
  });

  it("change their name without touching the program, and never to nothing", async () => {
    const { id } = await studio.create({ code: "x" });
    await studio.change(id, { title: "  Otro   nombre " });
    expect(await studio.read(id)).toMatchObject({ title: "Otro nombre", code: "x" });
    await studio.change(id, { title: "  " });
    expect((await studio.read(id))!.title).toBe("Otro nombre");
  });

  it("can be duplicated and deleted, one apart from the other", async () => {
    const { id } = await studio.create({ title: "Dado", code: "x" });
    const copy = await studio.duplicate(id);
    expect(copy).toMatchObject({ title: "Dado (copia)", code: "x" });
    expect((await studio.duplicate(id))!.title).toBe("Dado (copia) 2");
    await studio.remove(id);
    expect(await studio.read(id)).toBeUndefined();
    expect((await studio.read(copy!.id))!.code).toBe("x");
    expect(await studio.duplicate(id)).toBeUndefined();
    expect(kept.get("learn.projects.seen")).toBe("[]");
  });

  it("are written again if they were deleted while they were open", async () => {
    const { id } = await studio.create({ title: "Dado", code: "x" });
    await studio.remove(id);
    await studio.change(id, { code: "y" });
    expect(await studio.read(id)).toMatchObject({ title: "Mi creación", code: "y" });
  });

  it("are at most 100, and the one that does not fit changes nothing", async () => {
    for (let count = 0; count < MAX_CREATIONS; count += 1) await studio.create();
    const { creations } = await studio.list();
    expect(creations).toHaveLength(100);
    await expect(studio.create()).rejects.toBeInstanceOf(StudioFull);
    await expect(studio.duplicate(creations[0]!.id)).rejects.toBeInstanceOf(StudioFull);
    expect((await studio.list()).creations).toHaveLength(100);
    // One that is there can still be changed.
    await studio.change(creations[0]!.id, { code: "z" });
    expect((await studio.read(creations[0]!.id))!.code).toBe("z");
    await studio.remove(creations[1]!.id);
    await expect(studio.create()).resolves.toBeDefined();
  });

  it("do not take more than 8,000 characters", async () => {
    const { id } = await studio.create({ code: "a".repeat(8_000) });
    await expect(studio.change(id, { code: "a".repeat(8_001) })).rejects.toThrow();
    expect((await studio.read(id))!.code).toHaveLength(8_000);
  });

  it("leave aside what is damaged, without deleting it nor writing over it", async () => {
    const good = { title: "A", code: "", changedAt: 1 };
    const broken = ["{", "null", "[]", '{"title":"A"}', JSON.stringify({ ...good, code: 3 }), JSON.stringify({ ...good, title: " " }), JSON.stringify({ ...good, changedAt: "x" })];
    broken.forEach((raw, at) => kept.set(`${KEY}c${at + 1}`, raw));
    const made = await studio.create({ code: "x" });
    const { creations, damaged } = await studio.list();
    expect(creations.map(({ id }) => id)).toEqual([made.id]);
    expect(damaged).toBe(broken.length);
    expect(await studio.read("c1")).toBeUndefined();
    await expect(studio.change("c1", { code: "y" })).rejects.toThrow();
    broken.forEach((raw, at) => expect(kept.get(`${KEY}c${at + 1}`)).toBe(raw));
  });

  it("go on after a write that failed", async () => {
    const { id } = await studio.create();
    const failing = createStudio({ ...storage, setItem: () => Promise.reject(new Error("full")) }, { now: () => 1, newId: () => "n" });
    await expect(failing.change(id, { code: "y" })).rejects.toThrow("full");
    await expect(failing.list()).resolves.toMatchObject({ damaged: 0 });
    expect((await studio.read(id))!.code).toBe("");
  });
});

describe("the data of a program that asks for it", () => {
  it("are asked for only when a line reads something", () => {
    for (const code of ["LEER edad", "x <- 1\n  leer nombre", "LEER"]) expect(asksData(code), code).toBe(true);
    for (const code of ["", 'ESCRIBIR "LEER"', "// LEER x", "LEERLO <- 1", "leer <- 1", "x <- LEER"]) expect(asksData(code), code).toBe(false);
  });

  it("are one for each line, without the empty ones of the end", () => {
    expect(dataLines("")).toEqual([]);
    expect(dataLines("Ana\r\n\n9\n\n")).toEqual(["Ana", "", "9"]);
  });

  it("are kept with the creation, also when only one of the two changes", async () => {
    const { id } = await studio.create({ code: "LEER x" });
    expect((await studio.read(id))!.data).toBe("");
    await studio.change(id, { data: "Ana\n9" });
    await studio.change(id, { title: "Edad" });
    await studio.change(id, { code: "LEER y" });
    studio = setUp();
    expect(await studio.read(id)).toMatchObject({ title: "Edad", code: "LEER y", data: "Ana\n9" });
    expect(await studio.duplicate(id)).toMatchObject({ data: "Ana\n9" });
  });

  it("are empty in a creation of before, and damaged when they are not a text", async () => {
    const old = { title: "A", code: "x", changedAt: 1 };
    kept.set(`${KEY}old`, JSON.stringify(old));
    kept.set(`${KEY}bad`, JSON.stringify({ ...old, data: 3 }));
    expect(await studio.read("old")).toEqual({ id: "old", ...old, data: "" });
    expect(await studio.read("bad")).toBeUndefined();
  });
});
