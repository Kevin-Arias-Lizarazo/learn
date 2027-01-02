import { Blocks, PROGRAM_MAX_CHARS } from "@learn/shared";

/**
 * What can be done with a program while it is seen as blocks, apart from how
 * it is drawn. The text is what counts; the blocks are only a way of seeing it.
 */

type Block = Blocks.Block;
type Edition = Blocks.Edition;
type Entry = Blocks.Entry;
type Place = Blocks.Place;

export interface Bench {
  history: Blocks.History;
  /** What to tell about the last thing that was done. */
  said?: { text: string; isProblem: boolean };
  /** What to answer before something that others use is deleted. */
  asking?: string;
}

export const startBench = (text: string): Bench => ({ history: Blocks.historyOf(Blocks.startOf(text)) });

/** The text as it is now, that may have been written somewhere else: the blocks can undo that too. */
export function follow(bench: Bench, text: string): Bench {
  const { now } = bench.history;
  return text === now.text ? bench : { history: Blocks.record(bench.history, Blocks.typed(now, text)) };
}

export const blocksIn = ({ history: { now } }: Bench): Block[] => Blocks.blocksOf(now.text, now.scripts);

export function chosenBlock(bench: Bench): Block | undefined {
  const { selected } = bench.history.now;
  return selected === undefined ? undefined : Blocks.blockAt(blocksIn(bench), selected);
}

export const select = ({ history }: Bench, path: string | undefined): Bench => ({
  history: { ...history, now: { ...history.now, selected: path } }
});

/** Keeps a change, or says why it was not made. */
export function make(bench: Bench, next: Edition, said = ""): Bench {
  const { history } = bench;
  const isLong = next.text.length > PROGRAM_MAX_CHARS && next.text.length > history.now.text.length;
  const problem = next.problem ?? (isLong ? "No entra: un programa tiene hasta 8.000 caracteres." : undefined);
  if (problem) return { history, said: { text: problem, isProblem: true } };
  const text = next.note ?? said;
  return { history: Blocks.record(history, next), ...(text && { said: { text, isProblem: false } }) };
}

export function travel({ history }: Bench, way: "undo" | "redo"): Bench {
  const next = Blocks[way](history);
  return next === history ? { history } : { history: next, said: { text: way === "undo" ? "Deshecho." : "Rehecho.", isProblem: false } };
}

// ---------------------------------------------------------------------------
// Places
// ---------------------------------------------------------------------------

/** All the places between blocks, from the first line to the last one. */
function placesIn(group: readonly Block[], body = ""): Place[] {
  const all = group.flatMap((block, at) => [
    ...(block.kind === "blank" || block.within !== undefined ? [] : [{ body, at }]),
    ...block.bodies.flatMap((one) => placesIn(one.blocks, one.path))
  ]);
  return [...all, { body, at: Blocks.endOf(group) }];
}

const cutPath = (path: string) => {
  const cut = path.lastIndexOf("/");
  return { body: path.slice(0, Math.max(0, cut)), at: Number(path.slice(cut + 1)) };
};

/** Under the chosen block, or at the end of the program. */
export function belowChosen(bench: Bench): Place {
  const block = chosenBlock(bench);
  if (!block) return { body: "", at: Blocks.endOf(blocksIn(bench)) };
  const { body, at } = cutPath(block.path);
  return { body, at: at + 1 };
}

/** At the end of what the chosen block has inside; 1 is its SI NO. */
export function insideOf(bench: Bench, which: number): Place | undefined {
  const body = chosenBlock(bench)?.bodies[which];
  return body && { body: body.path, at: Blocks.endOf(body.blocks) };
}

/** The same place or, when it does not fit there, the nearest one below or above. */
function placeFor(blocks: readonly Block[], wanted: Place, goes: Blocks.Goes): Place | undefined {
  const isGood = (place: Place) => Blocks.fits(blocks, place, goes);
  if (isGood(wanted)) return wanted;
  const all = placesIn(blocks);
  const here = all.findIndex(({ body, at }) => body === wanted.body && at >= wanted.at);
  return all.slice(here).find(isGood) ?? all.slice(0, here).filter(isGood).at(-1);
}

// ---------------------------------------------------------------------------
// Adding
// ---------------------------------------------------------------------------

/** What goes between other blocks. */
export const catalogFor = ({ history: { now } }: Bench): Entry[] =>
  Blocks.catalogOf(now, now.selected).filter(({ code, listens }) => code !== undefined || listens !== undefined);

/** What is still missing to use something new. */
const withNeeds = (next: Edition, { needs }: Entry): Edition =>
  needs && !next.problem ? { ...next, note: `${next.note ?? "Listo."} Falta IMPORTAR ${needs}: el aviso de arriba lo agrega.` } : next;

export function addAt(bench: Bench, entry: Entry, wanted: Place): Bench {
  const { now } = bench.history;
  const place = placeFor(blocksIn(bench), wanted, entry.goes);
  if (!place) return make(bench, { ...now, problem: "Todavía no hay un lugar para ese bloque." });
  const next = Blocks.add(now, entry, { place });
  const isThere = place.body === wanted.body && place.at === wanted.at;
  const line = next.selected === undefined ? undefined : Blocks.blockAt(Blocks.blocksOf(next.text, next.scripts), next.selected)?.line;
  const moved = !isThere && !next.note && line !== undefined ? { ...next, note: `Listo. Ahí no iba: quedó en la línea ${line}.` } : next;
  return make(bench, withNeeds(moved, entry), "Listo.");
}

// ---------------------------------------------------------------------------
// The chosen block
// ---------------------------------------------------------------------------

/** To the place before or after among those where it fits; undefined when there is none. */
export function nudge(bench: Bench, by: 1 | -1): Bench | undefined {
  const block = chosenBlock(bench);
  if (!block) return undefined;
  const blocks = blocksIn(bench);
  const own = cutPath(block.path);
  const all = placesIn(blocks);
  const mine = all.findIndex(({ body, at }) => body === own.body && at === own.at);
  const isGood = (place: Place) => Blocks.fits(blocks, place, block.goes) && !Blocks.isHere(block.path, place, blocks);
  const place = by < 0 ? all.slice(0, mine).filter(isGood).at(-1) : all.slice(mine + 1).find(isGood);
  return place && make(bench, Blocks.move(bench.history.now, block.path, place), "Movido.");
}

export function deleteNow(bench: Bench): Bench {
  const { now } = bench.history;
  return now.selected === undefined ? bench : make(bench, Blocks.remove(now, now.selected), "Borrado. «Deshacer» lo trae de vuelta.");
}

/** Deletes it, or asks when others use something of it. */
export function askDelete(bench: Bench): Bench {
  const { now } = bench.history;
  const asking = now.selected === undefined ? undefined : Blocks.askToRemove(now, now.selected);
  return asking === undefined ? deleteNow(bench) : { history: bench.history, asking };
}

/** The block of a line, the deepest one. */
export const blockOfLine = (blocks: readonly Block[], line: number): string | undefined => {
  const block = Blocks.allBlocks(blocks)
    .filter((one) => one.kind !== "blank" && one.line <= line && line < one.line + one.lines)
    .at(-1);
  return block?.within ?? block?.path;
};

// ---------------------------------------------------------------------------
// Values
// ---------------------------------------------------------------------------

/** What someone wrote or chose in a slot. */
export function writeSlot(bench: Bench, path: string, id: string, written: string): Bench {
  const { now } = bench.history;
  const slot = Blocks.slotAt(Blocks.blockAt(blocksIn(bench), path), id);
  if (!slot) return bench;
  const isText = slot.value.kind === "text" && slot.takes !== "free" && !choicesOf(slot);
  return make(bench, Blocks.change(now, path, id, isText ? Blocks.quoted(written) : written), "Listo.");
}

/** What can be chosen in a slot; undefined when it is written. */
export function choicesOf({ options, takes, value, words }: Blocks.Slot): { value: string; name: string; isNow: boolean }[] | undefined {
  if (!options?.length || (takes === "value" && value.kind === "number")) return undefined;
  const written = value.kind === "text" && takes === "value" ? `"${value.text}"` : value.text;
  const all = options.includes(written) ? options : [written, ...options];
  return all.map((one) => ({ value: one, name: words?.[one] ?? one.replace(/^"(.*)"$/, "$1"), isNow: one === written }));
}

/** The blocks that can go in a slot, in its place or around what it has. */
export function valuesFor(bench: Bench, path: string, id: string): Entry[] {
  const { now } = bench.history;
  const slot = Blocks.slotAt(Blocks.blockAt(blocksIn(bench), path), id);
  if (!slot) return [];
  return Blocks.catalogOf(now, path).filter((entry) => {
    const value = entry.value === undefined ? undefined : Blocks.valueOf(entry.value);
    return typeof value === "object" && Blocks.canFill(slot, value, true);
  });
}

export const pickedFor = (bench: Bench, entry: Entry, path: string, slot: string): Bench =>
  make(bench, withNeeds(Blocks.add(bench.history.now, entry, { path, slot }), entry), "Listo.");

/** The lines of a script without the spaces that all of them have, and those spaces. */
export function scriptText({ head }: Block): { text: string; indent: string } {
  const lines = head.replace(/(\r\n|\r|\n)$/, "").split(/\r\n|\r|\n/);
  const indent = /^\s*/.exec(lines.find((line) => line.trim()) ?? "")![0];
  return { text: lines.map((line) => (line.startsWith(indent) ? line.slice(indent.length) : line)).join("\n"), indent };
}

export function writeScript(bench: Bench, path: string, text: string): Bench {
  const block = Blocks.blockAt(blocksIn(bench), path);
  if (!block) return bench;
  const { indent } = scriptText(block);
  const lines = text.split("\n").map((line) => (line.trim() ? indent + line : line));
  const next = Blocks.rewrite(bench.history.now, path, lines.join("\n"));
  return make(bench, block.pinned ? next : Blocks.toBlocks(next, path), "Listo.");
}

// ---------------------------------------------------------------------------
// What the program does not have
// ---------------------------------------------------------------------------

export interface Notice {
  text: string;
  action: string;
  solve: (bench: Bench) => Bench;
}

/** Adding what is missing is always a choice. */
export function noticesOf(bench: Bench): Notice[] {
  const { text } = bench.history.now;
  const all = Blocks.allBlocks(blocksIn(bench));
  const missing = new Map<string, number>();
  for (const { needs } of all) if (needs) missing.set(needs, (missing.get(needs) ?? 0) + 1);
  const notices = [...missing].map(([name, count]): Notice => ({
    text: `${count === 1 ? "Un bloque usa" : `${count} bloques usan`} el módulo ${name}, que no está importado.`,
    action: `Agregar IMPORTAR ${name}`,
    solve: (now) => make(now, Blocks.importModule(now.history.now, name), `Se agregó IMPORTAR ${name}.`)
  }));
  if (Blocks.needsStart(text)) {
    notices.push({
      text: "Este programa no dice dónde empieza: así no se puede probar.",
      action: "Agregar INICIO y FIN",
      solve: (now) => make(now, Blocks.begin(now.history.now), "Se agregaron INICIO y FIN.")
    });
  }
  const hasWindow = all.some(({ kind, parts }) => kind === "make" && Blocks.sentence(parts).startsWith("crear ventana"));
  for (const name of hasWindow ? Blocks.loosePieces(text) : []) {
    notices.push({
      text: `${name} no está en ninguna ventana: no se va a ver.`,
      action: `Agregar ${name} a la ventana`,
      solve: (now) => make(now, Blocks.hold(now.history.now, name), `${name} ya está en la ventana.`)
    });
  }
  return notices;
}

// ---------------------------------------------------------------------------
// Drawing only what changed
// ---------------------------------------------------------------------------

const looks = new WeakMap<Block, string>();
/** All that is seen of a block, without what it has inside. */
function lookOf(block: Block): string {
  const known = looks.get(block);
  if (known !== undefined) return known;
  const { bodies, ...own } = block;
  const look = JSON.stringify([own, bodies.length]);
  looks.set(block, look);
  return look;
}

/** Whether two blocks are drawn the same, also what they have inside. */
export const sameBlock = (a: Block, b: Block): boolean =>
  a === b ||
  (lookOf(a) === lookOf(b) &&
    a.bodies.every((body, which) => {
      const other = b.bodies[which]!.blocks;
      return body.blocks.length === other.length && body.blocks.every((one, at) => sameBlock(one, other[at]!));
    }));
