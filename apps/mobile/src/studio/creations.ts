import { PROGRAM_MAX_CHARS, PROGRAM_MAX_LINES, programLines } from "@learn/shared";

/**
 * What the learner makes, only on this device: one key for each creation, so
 * one that is damaged takes nothing else with it.
 */

export const KEY = "learn.studio.creation.";
export const MAX_CREATIONS = 100;
export const MAX_TITLE = 40;
export const NEW_TITLE = "Mi creación";

export interface Creation {
  id: string;
  title: string;
  code: string;
  /** What LEER reads, one for each line. */
  data: string;
  changedAt: number;
  /** One more each time it is written, so who read it before can know that it changed. */
  revision?: number;
}

/** What is on the screen, to be written. */
export type Mine = Pick<Creation, "id" | "title" | "code" | "data">;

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

/** The name with something after it, which is never what gets cut. */
const withEnd = (title: string, end: string) => cut(title, MAX_TITLE - end.length) + end;

export const sameProgram = (a: Pick<Creation, "code" | "data">, b: Pick<Creation, "code" | "data">) =>
  a.code === b.code && a.data === b.data;

/** Whether it is the very same writing of it. */
export const sameWriting = (a: Creation, b: Creation) =>
  (a.revision ?? 0) === (b.revision ?? 0) && a.changedAt === b.changedAt && a.title === b.title && sameProgram(a, b);

export function sizeLabel(code: string): string {
  if (code.trim() === "") return "Vacía";
  const count = code.split("\n").length;
  return count === 1 ? "1 línea" : `${count} líneas`;
}

/** Whether some line of a program reads a data. */
export const asksData = (code: string) => /^[ \t]*leer(?![\w\u00c0-\u024f])(?!\s*(<-|←))/im.test(code);

/** Whether some line of a program writes, more or less: what it writes needs a place. */
export const writesLines = (code: string) => /(^|\s)escribir(?![\w\u00c0-\u024f])(?!\s*(<-|←))/im.test(code);

/** The one that takes the place of one that is deleted; undefined when there is no other. */
export function afterRemoving(ids: readonly string[], id: string): string | undefined {
  const at = ids.indexOf(id);
  return ids[at + 1] ?? ids[at - 1];
}

/** A name that the app gave, and not the learner. */
export const isGivenTitle = (title: string) => new RegExp(`^${NEW_TITLE}( \\d+)?$`).test(title);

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
    const { title, code, data = "", changedAt, revision } = JSON.parse(raw) as Record<string, unknown>;
    const isWhole =
      typeof title === "string" &&
      cleanTitle(title) !== "" &&
      typeof code === "string" &&
      code.length <= PROGRAM_MAX_CHARS &&
      typeof data === "string" &&
      typeof changedAt === "number";
    return isWhole
      ? { id, title: cleanTitle(title), code, data, changedAt, ...(typeof revision === "number" && { revision }) }
      : undefined;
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
  /** Over `before`, if there is one; a new name alone does not move it in the list. */
  const write = async ({ id, title, code, data }: Mine, before?: Creation): Promise<Creation> => {
    if (code.length > PROGRAM_MAX_CHARS) throw new Error("The program is too long");
    const isNamed = before !== undefined && before.title !== title && sameProgram(before, { code, data });
    const changedAt = isNamed ? before.changedAt : now();
    const creation = { id, title, code, data, changedAt, revision: (before?.revision ?? 0) + 1 };
    const { id: _, ...kept } = creation;
    await storage.setItem(KEY + id, JSON.stringify(kept));
    return creation;
  };
  const add = async (title: string, code: string, data = "", id = newId()) => {
    const { creations } = await list();
    if (creations.length >= MAX_CREATIONS) throw new StudioFull();
    // What is damaged also has a place, and nothing is written over it.
    while ((await read(id)).raw !== null) id = newId();
    return write({ id, title: freeTitle(title, creations.map((one) => one.title)), code, data });
  };

  /** A name that no other creation has. */
  const ownTitle = async ({ id, title }: Mine) =>
    freeTitle(title, (await list()).creations.filter((one) => one.id !== id).map((one) => one.title));

  return {
    /**
     * Writes what is on the screen, which comes from `base`; without it, it is new. What was
     * written meanwhile in another place is never lost: if both changed the program, this one
     * is kept as another creation.
     */
    save: (mine: Mine, base?: Creation): Promise<{ creation: Creation; isCopy: boolean }> =>
      inTurn(async () => {
        if (!base) return { creation: await add(mine.title, mine.code, mine.data, mine.id), isCopy: false };
        const { raw, creation: there } = await read(mine.id);
        // Deleted meanwhile: what is on the screen is not lost, nor its name.
        if (raw === null) return { creation: await write({ ...mine, title: await ownTitle(mine) }, base), isCopy: false };
        const isKept = sameProgram(mine, base);
        if (!there || !(isKept || sameProgram(there, base) || sameProgram(there, mine))) {
          return { creation: await add(withEnd(mine.title, " (otra copia)"), mine.code, mine.data), isCopy: true };
        }
        const title = mine.title === base.title ? there.title : await ownTitle(mine);
        const { code, data } = isKept ? there : mine;
        return { creation: await write({ id: mine.id, title, code, data }, there), isCopy: false };
      }),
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
        await write(
          {
            id,
            title: cleanTitle(title ?? "") || (creation?.title ?? NEW_TITLE),
            code: code ?? creation?.code ?? "",
            data: data ?? creation?.data ?? ""
          },
          creation
        );
      }),
    /** Or a copy of `shown`, when what is seen is not on the device. */
    duplicate: (id: string, shown?: Mine) =>
      inTurn(async () => {
        const creation = shown ?? (await read(id)).creation;
        return creation && add(withEnd(creation.title, " (copia)"), creation.code, creation.data);
      }),
    remove: (id: string) => inTurn(() => storage.removeItem(KEY + id))
  };
}
