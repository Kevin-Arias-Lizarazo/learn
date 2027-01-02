import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DELAY_MS, RETRY_MS } from "../src/logic/autosave";
import { createStudio, KEY, MAX_CREATIONS } from "../src/studio/creations";
import { createDesk, TitleTaken, type Work } from "../src/studio/desk";

let kept: Map<string, string>;
let isFull: boolean;
let time: number;
let ids: number;
const storage = {
  getAllKeys: async () => [...kept.keys()],
  getItem: async (key: string) => kept.get(key) ?? null,
  setItem: async (key: string, value: string) => {
    if (isFull) throw new Error("QuotaExceededError");
    kept.set(key, value);
  },
  removeItem: async (key: string) => void kept.delete(key)
};
/** One tab of the app: what is kept is the same for all of them. */
const tab = () => {
  const newId = () => `c${(ids += 1)}`;
  const studio = createStudio(storage, { now: () => (time += 1), newId });
  return { studio, desk: createDesk(studio, newId) };
};
let here: ReturnType<typeof tab>;
let there: ReturnType<typeof tab>;

beforeEach(() => {
  vi.useFakeTimers();
  kept = new Map();
  isFull = false;
  time = 0;
  ids = 0;
  here = tab();
  there = tab();
});
afterEach(() => {
  vi.useRealTimers();
});

const opened = async (from: ReturnType<typeof tab>, id: string) => (await from.desk.open({ id }))!;
const made = async (code = "uno", title = "Dado") => (await here.studio.create({ title, code })).id;
const stored = (id: string) => JSON.parse(kept.get(KEY + id)!) as { title: string; code: string };
const look = (work: Work) => {
  const { title, code, save } = work.get();
  return [title, code, save];
};

describe("something new", () => {
  it("leaves nothing behind until its first change", async () => {
    const work = (await here.desk.open({ id: "nueva" }))!;
    expect(work.get()).toMatchObject({ title: "Mi creación", code: "", isBlank: true, save: "pending" });
    await work.flush();
    expect([kept.size, (await here.desk.list()).creations]).toEqual([0, []]);

    work.write({ code: "hola" });
    expect(work.get()).toMatchObject({ isBlank: false, save: "pending" });
    await vi.advanceTimersByTimeAsync(DELAY_MS);
    expect(work.get().save).toBe("saved");
    expect(stored(work.get().id)).toMatchObject({ title: "Mi creación", code: "hola" });
    // And the next one is another.
    const next = (await here.desk.open({ id: "nueva" }))!;
    expect(next.get()).toMatchObject({ title: "Mi creación 2", code: "", isBlank: true });
  });

  it("is called as the example it starts from", async () => {
    const work = (await here.desk.open({ id: "nueva", example: "window-dice" }))!;
    expect(work.get()).toMatchObject({ title: "Dado", isBlank: true });
    expect(work.get().code).toContain("Dado sin trampa");
    // Another screen of the same one shows the same.
    expect(await here.desk.open({ id: "nueva", example: "window-dice" })).toBe(work);
    expect((await here.desk.open({ id: "nueva", example: "nada" }))!.get()).toMatchObject({ title: "Mi creación", code: "" });
  });

  it("is found by its own address from the first change", async () => {
    const work = (await here.desk.open({ id: "nueva" }))!;
    work.write({ code: "x" });
    expect(await here.desk.open({ id: work.get().id })).toBe(work);
  });
});

describe("starting an empty one from an example", () => {
  it("names it as the example, unless it already has a name of its own", async () => {
    await made("x", "Dado");
    const work = (await here.desk.open({ id: "nueva" }))!;
    await here.desk.startFrom(work, "window-dice");
    await work.flush();
    expect(stored(work.get().id)).toMatchObject({ title: "Dado 2" });
    expect(work.get().code).toContain("Dado sin trampa");
    const named = (await here.desk.open({ id: "nueva" }))!;
    await here.desk.rename(named.get().id, "Mi juego");
    await here.desk.startFrom(named, "window-dice");
    expect(named.get()).toMatchObject({ title: "Mi juego", code: work.get().code });
  });
});

describe("when the device cannot be read", () => {
  it("still shows what was open", async () => {
    const id = await made();
    const work = await opened(here, id);
    const { getItem } = storage;
    storage.getItem = () => Promise.reject(new Error("SecurityError"));
    try {
      expect(await here.desk.open({ id })).toBe(work);
      await expect(there.desk.open({ id })).rejects.toThrow();
    } finally {
      storage.getItem = getItem;
    }
  });
});

describe("when there is no room", () => {
  it("keeps the text in memory, says it, and saves it when there is", async () => {
    const id = await made();
    const work = await opened(here, id);
    isFull = true;
    work.write({ code: "dos" });
    expect(await work.flush()).toBe(false);
    expect(work.get()).toMatchObject({ code: "dos", save: "failed", problem: "room" });
    expect(here.desk.hasFailed()).toBe(true);
    // Leaving the screen and coming back.
    expect(await opened(here, id)).toBe(work);
    expect((await here.desk.list()).creations).toMatchObject([{ id, code: "dos", isUnsaved: true }]);
    work.write({ code: "tres" });
    expect(work.get().save).toBe("failed");

    isFull = false;
    await vi.advanceTimersByTimeAsync(RETRY_MS);
    expect(work.get()).toMatchObject({ save: "saved", problem: undefined });
    expect([stored(id).code, here.desk.hasFailed()]).toEqual(["tres", false]);
    expect((await here.desk.list()).creations[0]!.isUnsaved).toBeUndefined();
  });

  it("also shows in the list one that was never kept, which can be renamed, copied and deleted", async () => {
    const work = (await here.desk.open({ id: "nueva" }))!;
    isFull = true;
    work.write({ code: "x" });
    await work.flush();
    const { id } = work.get();
    expect((await here.desk.list()).creations).toMatchObject([{ id, title: "Mi creación", isUnsaved: true }]);
    await expect(here.desk.rename(id, "Otra")).rejects.toThrow();
    expect(work.get().title).toBe("Otra");
    isFull = false;
    expect((await here.desk.duplicate(id))!).toMatchObject({ title: "Otra (copia)", code: "x" });
    await here.desk.remove(id);
    await vi.advanceTimersByTimeAsync(RETRY_MS * 2);
    expect((await here.desk.list()).creations.map(({ title }) => title)).toEqual(["Otra (copia)"]);
  });

  it("says that it is for the count and not for the device", async () => {
    for (let count = 0; count < MAX_CREATIONS; count += 1) await here.studio.create();
    const work = (await here.desk.open({ id: "nueva" }))!;
    work.write({ code: "x" });
    expect(await work.flush()).toBe(false);
    expect(work.get()).toMatchObject({ code: "x", save: "failed", problem: "full" });
  });
});

describe("the same creation in two tabs", () => {
  it("shows the new one where nothing was left to save", async () => {
    const id = await made();
    const [one, two] = [await opened(here, id), await opened(there, id)];
    two.write({ code: "dos" });
    await two.flush();
    await here.desk.changed(id);
    expect(look(one)).toEqual(["Dado", "dos", "saved"]);
    expect(one.get().notice).toBe("La cambiaste en otra pestaña: esto es lo último.");
    one.dismiss();
    expect(one.get().notice).toBeUndefined();
    // And what is written now goes over it, without any copy.
    one.write({ code: "tres" });
    await one.flush();
    expect([kept.size, stored(id).code]).toEqual([1, "tres"]);
  });

  it("keeps both when both were written, and says it", async () => {
    const id = await made();
    const [one, two] = [await opened(here, id), await opened(there, id)];
    two.write({ code: "de allá" });
    one.write({ code: "de acá" });
    await two.flush();
    await here.desk.changed(id);
    expect(stored(id).code).toBe("de allá");
    expect(look(one)).toEqual(["Dado (otra copia)", "de acá", "saved"]);
    expect(one.get().id).not.toBe(id);
    expect(stored(one.get().id)).toMatchObject({ title: "Dado (otra copia)", code: "de acá" });
    expect(one.get().notice).toBe("«Dado» cambió en otra pestaña. Lo tuyo quedó aparte, como «Dado (otra copia)».");
    // From now on each address is its own.
    expect(await opened(here, one.get().id)).toBe(one);
    expect((await opened(here, id)).get().code).toBe("de allá");
  });

  it("is still the one of its screen after being new and after being kept apart", async () => {
    const one = (await here.desk.open({ id: "nueva" }))!;
    one.write({ code: "uno" });
    await one.flush();
    const { id } = one.get();
    const two = await opened(there, id);
    two.write({ code: "de allá" });
    await two.flush();
    one.write({ code: "de acá" });
    await one.flush();
    expect([id, one.get().id, "otra"].map((address) => one.answersTo(address))).toEqual([true, true, false]);
  });

  it("keeps both also when nobody warned", async () => {
    const id = await made();
    const [one, two] = [await opened(here, id), await opened(there, id)];
    two.write({ code: "de allá" });
    await two.flush();
    one.write({ code: "de acá" });
    await one.flush();
    expect([...kept.values()].map((raw) => (JSON.parse(raw) as { code: string }).code).sort()).toEqual(["de acá", "de allá"]);
  });

  it("never says that it is saved while the copy did not fit", async () => {
    const id = await made();
    const [one, two] = [await opened(here, id), await opened(there, id)];
    two.write({ code: "de allá" });
    await two.flush();
    isFull = true;
    one.write({ code: "de acá" });
    await here.desk.changed(id);
    expect(look(one)).toEqual(["Dado", "de acá", "failed"]);
    isFull = false;
    await one.flush();
    expect(look(one)).toEqual(["Dado (otra copia)", "de acá", "saved"]);
  });

  it("joins a name from one and a program from the other", async () => {
    const id = await made();
    const [one, two] = [await opened(here, id), await opened(there, id)];
    two.write({ title: "Dadito" });
    await two.flush();
    one.write({ code: "dos" });
    await one.flush();
    expect([kept.size, ...look(one)]).toEqual([1, "Dadito", "dos", "saved"]);
    await there.desk.changed(id);
    expect(look(two)).toEqual(["Dadito", "dos", "saved"]);
    one.write({ code: "tres" });
    await one.flush();
    two.write({ title: "Otro" });
    await two.flush();
    expect([kept.size, ...look(two)]).toEqual([1, "Otro", "tres", "saved"]);
  });

  it("does not lose what is written while it is being saved", async () => {
    const id = await made();
    const one = await opened(here, id);
    one.write({ code: "dos" });
    const saving = one.flush();
    one.write({ code: "tres" });
    await saving;
    await one.flush();
    expect([...look(one), stored(id).code]).toEqual(["Dado", "tres", "saved", "tres"]);
  });

  it("keeps the name of one that was deleted in the other", async () => {
    const id = await made();
    const one = await opened(here, id);
    await there.desk.remove(id);
    await here.desk.changed(id);
    expect(look(one)).toEqual(["Dado", "uno", "pending"]);
    expect(one.get().notice).toBe("Ya no está guardada: la borraste en otra pestaña. Si la cambiás, se guarda de nuevo.");
    one.write({ code: "dos" });
    await one.flush();
    expect(one.get().save).toBe("saved");
    expect(stored(id)).toMatchObject({ title: "Dado", code: "dos" });
  });

  it("does not open again one that was deleted", async () => {
    const id = await made();
    await opened(here, id);
    await there.desk.remove(id);
    expect(await here.desk.open({ id })).toBeUndefined();
    expect(await here.desk.open({ id: "nunca" })).toBeUndefined();
  });
});

describe("names", () => {
  it("are not repeated, and the one it has is not another", async () => {
    const id = await made();
    await made("x", "Semáforo");
    await expect(here.desk.rename(id, " semáforo ")).rejects.toBeInstanceOf(TitleTaken);
    expect(stored(id).title).toBe("Dado");
    await here.desk.rename(id, "DADO");
    expect(stored(id).title).toBe("DADO");
    await opened(here, id);
    await expect(here.desk.rename(id, "Semáforo")).rejects.toBeInstanceOf(TitleTaken);
    await here.desk.rename(id, "Dado");
    expect(stored(id).title).toBe("Dado");
  });

  it("do not move the creation in the list", async () => {
    const id = await made();
    const second = await made("x", "Semáforo");
    await here.desk.rename(id, "Otro");
    expect((await here.desk.list()).creations.map((one) => one.id)).toEqual([second, id]);
  });

  it("make a new one stay", async () => {
    const work = (await here.desk.open({ id: "nueva" }))!;
    await here.desk.rename(work.get().id, "Mi juego");
    expect(stored(work.get().id)).toMatchObject({ title: "Mi juego", code: "" });
  });

  it("keep their end when they are cut", async () => {
    const id = await made("x", "a".repeat(40));
    expect((await here.desk.duplicate(id))!.title).toBe(`${"a".repeat(32)} (copia)`);
  });
});
