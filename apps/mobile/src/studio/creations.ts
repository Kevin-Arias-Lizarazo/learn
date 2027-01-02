import { PROGRAM_MAX_CHARS, PROGRAM_MAX_LINES, programLines } from "@learn/shared";

/**
 * What the learner makes, only on this device: one key for each creation, so
 * one that is damaged takes nothing else with it.
 */

export const KEY = "learn.studio.creation.";
export const MAX_CREATIONS = 100;
export const MAX_TITLE = 40;
const NEW_TITLE = "Mi creación";

export interface Creation {
  id: string;
  title: string;
  code: string;
  /** What LEER reads, one for each line. */
  data: string;
  changedAt: number;
}

interface Storage {
  getAllKeys: () => Promise<readonly string[]>;
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
}

/** There is no room for another creation. */
export class StudioFull extends Error {}

const cut = (text: string, length: number) => Array.from(text).slice(0, length).join("").trim();
/** A name as it is kept; empty when there is nothing in it. */
export const cleanTitle = (text: string) => cut(text.replace(/\s+/g, " ").trim(), MAX_TITLE);

/** The name, with a number when another creation has it. */
export function freeTitle(title: string, taken: readonly string[]): string {
  const used = new Set(taken.map((one) => one.toLowerCase()));
  let free = cleanTitle(title);
  for (let count = 2; used.has(free.toLowerCase()); count += 1) {
    const end = ` ${count}`;
    free = cut(cleanTitle(title), MAX_TITLE - end.length) + end;
  }
  return free;
}

export function sizeLabel(code: string): string {
  if (code.trim() === "") return "Vacía";
  const count = code.split("\n").length;
  return count === 1 ? "1 línea" : `${count} líneas`;
}

/** Whether some line of a program reads a data. */
export const asksData = (code: string) => /^[ \t]*leer(?![\w\u00c0-\u024f])(?!\s*(<-|←))/im.test(code);

export const MAX_DATA = 2_000;
/** What is written in the last line may still be nothing. */
export const dataLines = (data: string) => (data.trim() === "" ? [] : programLines(data.replace(/[\r\n]+$/, "")));

/** From how many characters left it is said. */
const SOON = 200;

/** What does not fit in the program, or is about to. */
export function roomLabel(code: string): string | undefined {
  const lines = programLines(code).length;
  if (lines > PROGRAM_MAX_LINES) {
    return `Un programa tiene hasta ${PROGRAM_MAX_LINES} líneas, y este tiene ${lines}: así no se puede probar.`;
  }
  const left = PROGRAM_MAX_CHARS - code.length;
  if (left <= 0) return "Llegaste a los 8.000 caracteres: no entra más.";
  if (left >= SOON) return undefined;
  return left === 1 ? "Queda 1 carácter." : `Quedan ${left} caracteres.`;
}

/** Undefined when it is not a creation, or not a whole one. */
function parse(id: string, raw: string): Creation | undefined {
  try {
    const { title, code, data = "", changedAt } = JSON.parse(raw) as Record<string, unknown>;
    const isWhole =
      typeof title === "string" &&
      cleanTitle(title) !== "" &&
      typeof code === "string" &&
      code.length <= PROGRAM_MAX_CHARS &&
      typeof data === "string" &&
      typeof changedAt === "number";
    return isWhole ? { id, title: cleanTitle(title), code, data, changedAt } : undefined;
  } catch {
    return undefined;
  }
}

export function createStudio(storage: Storage, { now, newId }: { now: () => number; newId: () => string }) {
  let last: Promise<unknown> = Promise.resolve();
  /** One thing at a time, or two could take the same name or the same last place. */
  const inTurn = <T>(work: () => Promise<T>): Promise<T> => {
    const done = last.then(work, work);
    last = done.catch(() => undefined);
    return done;
  };
  const read = async (id: string) => {
    const raw = await storage.getItem(KEY + id);
    return { raw, creation: raw === null ? undefined : parse(id, raw) };
  };
  const list = async () => {
    const keys = (await storage.getAllKeys()).filter((key) => key.startsWith(KEY));
    const found = await Promise.all(keys.map((key) => read(key.slice(KEY.length))));
    const creations = found.flatMap(({ creation }) => creation ?? []).sort((a, b) => b.changedAt - a.changedAt);
    return { creations, damaged: found.filter(({ raw, creation }) => raw !== null && !creation).length };
  };
  const write = async ({ id, title, code, data }: Omit<Creation, "changedAt">): Promise<Creation> => {
    if (code.length > PROGRAM_MAX_CHARS) throw new Error("The program is too long");
    const creation = { id, title, code, data, changedAt: now() };
    const { id: _, ...kept } = creation;
    await storage.setItem(KEY + id, JSON.stringify(kept));
    return creation;
  };
  const add = async (title: string, code: string, data = "") => {
    const { creations } = await list();
    if (creations.length >= MAX_CREATIONS) throw new StudioFull();
    let id = newId();
    // What is damaged also has a place, and nothing is written over it.
    while ((await read(id)).raw !== null) id = newId();
    return write({ id, title: freeTitle(title, creations.map((one) => one.title)), code, data });
  };

  return {
    /** The last changed first, and how many could not be read. */
    list: () => inTurn(list),
    read: (id: string) => inTurn(async () => (await read(id)).creation),
    create: ({ title = NEW_TITLE, code = "" }: Partial<Pick<Creation, "title" | "code">> = {}) =>
      inTurn(() => add(title, code)),
    /** One that was deleted meanwhile is written again: what is on the screen is not lost. */
    change: (id: string, { title, code, data }: Partial<Pick<Creation, "title" | "code" | "data">>) =>
      inTurn(async () => {
        const { raw, creation } = await read(id);
        if (raw !== null && !creation) throw new Error("The creation is damaged");
        await write({
          id,
          title: cleanTitle(title ?? "") || (creation?.title ?? NEW_TITLE),
          code: code ?? creation?.code ?? "",
          data: data ?? creation?.data ?? ""
        });
      }),
    duplicate: (id: string) =>
      inTurn(async () => {
        const { creation } = await read(id);
        return creation && add(`${creation.title} (copia)`, creation.code, creation.data);
      }),
    remove: (id: string) => inTurn(() => storage.removeItem(KEY + id))
  };
}
