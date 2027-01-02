import { DELAY_MS, RETRY_MS, type SaveState } from "../logic/autosave";
import { cleanTitle, freeTitle, isGivenTitle, NEW_TITLE, sameProgram, sameWriting, StudioFull, type createStudio, type Creation, type Mine } from "./creations";
import { EXAMPLES } from "./examples";

/**
 * The creations that are open. What the learner wrote stays here for the whole
 * life of the app, whatever happens with the storage or with another tab.
 */

/** The address of one that is not kept yet. */
export const NEW_ID = "nueva";

/** How a screen asks for a creation. */
export interface Address {
  id: string;
  /** What a new one starts from. */
  example?: string;
}

export interface WorkState extends Mine {
  /** Nothing was changed: it is kept from the first change. */
  isBlank: boolean;
  /** `saved` only when the device has exactly this. */
  save: SaveState;
  /** Why it is not saved: no room in the device, or too many creations. */
  problem?: "room" | "full";
  /** What happened to it in another place. */
  notice?: string;
}

export type Work = ReturnType<typeof createWork>;
export type Listed = Creation & { /** Only in memory. */ isUnsaved?: boolean };
type Studio = ReturnType<typeof createStudio>;

/** Another creation has that name. */
export class TitleTaken extends Error {
  constructor(readonly title: string) {
    super("The title is taken");
  }
}

let opened = 0;

function createWork(studio: Studio, first: Mine, kept: Creation | undefined, onMove: (from: string, work: Work) => void) {
  /** What the device had when it was read or written for the last time. */
  let base = kept;
  let now: WorkState = { ...first, isBlank: !kept, save: kept ? "saved" : "pending" };
  /** Counts the changes, and which of them is the last one on the device. */
  let change = 0;
  let saved = 0;
  let isDropped = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let sending: Promise<void> = Promise.resolve();
  const listeners = new Set<() => void>();
  /** Every address it had: its screen may still be in the one of before. */
  const addresses = new Set([first.id]);

  const set = (next: Partial<WorkState>) => {
    const { id } = now;
    now = { ...now, ...next };
    addresses.add(now.id);
    if (now.id !== id) onMove(id, work);
    for (const tell of listeners) tell();
  };
  const isDirty = () => change !== saved && !isDropped;
  const later = (time: number) => {
    clearTimeout(timer);
    timer = setTimeout(() => void work.flush(), time);
  };

  const send = async () => {
    if (!isDirty()) return;
    const at = change;
    const { id, title, code, data } = now;
    const sent = { id, title, code, data };
    try {
      const { creation, isCopy } = await studio.save(sent, base);
      const isWhole = change === at;
      const notice = isCopy ? `«${title}» cambió en otra pestaña. Lo tuyo quedó aparte, como «${creation.title}».` : now.notice;
      // What came from another tab while one was writing here is still to be joined.
      base = isWhole || sameProgram(creation, sent) ? creation : { ...creation, code: base!.code, data: base!.data };
      saved = at;
      set({
        id: creation.id,
        title: now.title === title ? creation.title : now.title,
        ...(isWhole && { code: creation.code, data: creation.data }),
        save: isWhole ? "saved" : "pending",
        problem: undefined,
        notice
      });
    } catch (cause) {
      set({ save: "failed", problem: cause instanceof StudioFull ? "full" : "room" });
      if (!isDropped) later(RETRY_MS);
    }
  };

  const work = {
    /** The same one while it is open, whatever its address is. */
    key: `work ${(opened += 1)}`,
    get: () => now,
    answersTo: (id: string) => addresses.has(id),
    subscribe(tell: () => void) {
      listeners.add(tell);
      return () => void listeners.delete(tell);
    },
    isDirty,
    /** What is on the screen; it is saved when the keys stop. */
    write(next: Partial<Pick<Mine, "title" | "code" | "data">>): void {
      change += 1;
      const wasBlank = now.isBlank;
      set({ ...next, isBlank: false, ...(now.save === "saved" && { save: "pending" }) });
      if (wasBlank) onMove(NEW_ID, work);
      later(DELAY_MS);
    },
    /** Saves what is left now; false when it is still only here. */
    async flush(): Promise<boolean> {
      clearTimeout(timer);
      // One at a time: an older text never arrives last.
      sending = sending.then(send);
      await sending;
      return !isDirty();
    },
    /** Looks at what the device has, which another tab may have changed. */
    async look(): Promise<void> {
      if (now.isBlank) return;
      // What is being saved now is not from another place.
      await sending;
      const there = await studio.read(now.id);
      if (isDropped || !base) return;
      if (isDirty()) {
        if (!there || !sameWriting(there, base)) await work.flush();
      } else if (!there) {
        set({ save: "pending", notice: "Ya no está guardada: la borraste en otra pestaña. Si la cambiás, se guarda de nuevo." });
      } else if (!sameWriting(there, base)) {
        const isOther = !sameProgram(there, base);
        base = there;
        const { title, code, data } = there;
        set({ title, code, data, save: "saved", ...(isOther && { notice: "La cambiaste en otra pestaña: esto es lo último." }) });
      }
    },
    dismiss: () => set({ notice: undefined }),
    /** It was deleted here: nothing of it is written again. */
    drop(): void {
      isDropped = true;
      clearTimeout(timer);
    }
  };
  return work;
}

export function createDesk(studio: Studio, newId: () => string) {
  /** By their id, and those that nobody changed yet by what they start from. */
  const works = new Map<string, Work>();
  const blanks = new Map<string, Work>();

  const list = async (): Promise<{ creations: Listed[]; damaged: number }> => {
    const { creations, damaged } = await studio.list();
    const unsaved = [...works.values()].filter((work) => work.isDirty()).map((work): Listed => {
      const { id, title, code, data } = work.get();
      return { id, title, code, data, changedAt: Infinity, isUnsaved: true };
    });
    return { creations: [...unsaved, ...creations.filter(({ id }) => !unsaved.some((one) => one.id === id))], damaged };
  };
  const onMove = (from: string, work: Work) => {
    for (const [example, blank] of blanks) if (blank === work) blanks.delete(example);
    if (works.get(from) === work) works.delete(from);
    works.set(work.get().id, work);
  };
  /** Those of the others; none when they cannot be read, as they are looked at again when it is saved. */
  const titlesBesides = (id?: string) =>
    list().then(
      ({ creations }) => creations.filter((one) => one.id !== id).map((one) => one.title),
      () => []
    );
  const openNew = async (example: string) => {
    const from = EXAMPLES.find(({ id }) => id === example);
    const titles = await titlesBesides();
    const before = blanks.get(example);
    if (before) return before;
    const first = { id: newId(), title: freeTitle(from?.title ?? NEW_TITLE, titles), code: from?.code ?? "", data: "" };
    const work = createWork(studio, first, undefined, onMove);
    blanks.set(example, work);
    return work;
  };
  const find = (id: string) => works.get(id) ?? [...blanks.values()].find((work) => work.get().id === id);

  return {
    /** Undefined when it is not on this device. */
    async open({ id, example = "" }: Address): Promise<Work | undefined> {
      if (id === NEW_ID) return openNew(example);
      const open = works.get(id);
      // What is only here is shown even if the device cannot be read.
      if (open?.isDirty()) return open;
      let creation: Creation | undefined;
      try {
        creation = await studio.read(id);
      } catch (cause) {
        if (open) return open;
        throw cause;
      }
      const work = works.get(id);
      if (!creation) {
        if (work?.isDirty()) return work;
        works.delete(id);
        return undefined;
      }
      if (work) {
        await work.look();
        return works.get(id) ?? work;
      }
      const made = createWork(studio, creation, creation, onMove);
      works.set(id, made);
      return made;
    },
    /** Puts an example in one that is empty. */
    async startFrom(work: Work, example: string): Promise<void> {
      const from = EXAMPLES.find(({ id }) => id === example);
      if (!from) return;
      const { id, title } = work.get();
      const titles = isGivenTitle(title) ? await titlesBesides(id) : undefined;
      work.write({ code: from.code, ...(titles && { title: freeTitle(from.title, titles) }) });
    },
    /** All of them, with those that could not be saved first. */
    list,
    /** Throws `TitleTaken`, or what stopped it from being saved. */
    async rename(id: string, text: string): Promise<void> {
      const title = cleanTitle(text);
      const taken = (await titlesBesides(id)).find((one) => one.toLowerCase() === title.toLowerCase());
      if (taken !== undefined) throw new TitleTaken(taken);
      const work = find(id);
      if (!work) return studio.change(id, { title });
      if (title === "" || title === work.get().title) return;
      work.write({ title });
      if (!(await work.flush())) throw new Error("The name is only in memory");
    },
    async duplicate(id: string): Promise<Creation | undefined> {
      const work = works.get(id);
      return studio.duplicate(id, work?.isDirty() ? work.get() : undefined);
    },
    async remove(id: string): Promise<void> {
      await studio.remove(id);
      works.get(id)?.drop();
      works.delete(id);
    },
    /** Another tab wrote one of them; null when it can be any. */
    async changed(id: string | null): Promise<void> {
      await Promise.allSettled([...works].filter(([own]) => id === null || own === id).map(([, work]) => work.look()));
    },
    flush: async () => void (await Promise.all([...works.values()].map((work) => work.flush()))),
    /** Something would be lost by closing the app. */
    hasFailed: () => [...works.values()].some((work) => work.isDirty() && work.get().save === "failed")
  };
}
