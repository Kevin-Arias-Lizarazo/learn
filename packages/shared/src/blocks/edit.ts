import type { Token } from "../pseudocode/lexer.js";
import { slotsOf, type Grow, type Slot, type Value } from "./read.js";
import {
  allBlocks,
  blockAt,
  blocksOf,
  namesOf,
  readLine,
  readProblem,
  splitLines,
  type Block,
  type Body,
  type Goes,
  type Script
} from "./tree.js";
import { nameOf } from "./say.js";
import { eventsOf } from "./words.js";

/**
 * Changes to a program made with blocks. Each one takes the text and gives
 * another: only the lines it is about are different. One that would leave a
 * text that cannot be read gives the same as before, with the reason.
 */

export interface Edition {
  text: string;
  /** Lines that are shown as text although they could be blocks. */
  scripts: readonly Script[];
  /** Path of the block that is chosen. */
  selected?: string;
  /** What the functions of listeners said in USA before their variables were deleted, by the name of each one. */
  lost?: Readonly<Record<string, readonly string[]>>;
  /** What is good to know about the last change, that was made. */
  note?: string;
  /** Why the last change was not made. */
  problem?: string;
}

/** Between the blocks of a group: before the one that is `at` that position. */
export interface Place {
  /** Path of the group, or nothing for the program. */
  body: string;
  at: number;
}

export interface SlotPlace {
  path: string;
  slot: string;
}

export const INDENT = "  ";

export const startOf = (text: string): Edition => ({ text, scripts: [] });

export const refused = (edition: Edition, problem: string): Edition => ({ ...edition, note: undefined, problem });
/** The same program without what was said about its last change. */
const same = ({ text, scripts, lost }: Edition): Edition => ({ text, scripts, ...(lost && { lost }) });
export const view = ({ text, scripts }: Edition) => blocksOf(text, scripts);

// ---------------------------------------------------------------------------
// Lines
// ---------------------------------------------------------------------------

/** Lines that go away from one position, counted from 0, and the ones that come. */
export interface Splice {
  at: number;
  remove: number;
  lines: readonly string[];
}

/** Of several at the same position, the last one ends up above. */
export function splice({ text, scripts }: Edition, splices: readonly Splice[]): Edition {
  const lines = splitLines(text);
  const newLine = lines.find(({ end }) => end)?.end ?? "\n";
  let kept = [...scripts];
  for (const { at, remove, lines: added } of [...splices].sort((a, b) => b.at - a.at || b.remove - a.remove)) {
    const old = lines.slice(at, at + remove);
    lines.splice(at, remove, ...added.map((line, i) => ({ text: line, end: old[i]?.end ?? newLine })));
    kept = moveScripts(kept, { at, remove, lines: added });
  }
  if (lines.length === 0) lines.push({ text: "", end: "" });
  lines.forEach((line, i) => {
    if (i === lines.length - 1) line.end = "";
    else line.end ||= newLine;
  });
  return { text: lines.map((line) => line.text + line.end).join(""), scripts: kept };
}

function moveScripts(scripts: readonly Script[], { at, remove, lines }: Splice): Script[] {
  const more = lines.length - remove;
  if (more === 0) return [...scripts];
  return scripts.flatMap(({ from, to }) => {
    if (at + remove < from) return [{ from: from + more, to: to + more }];
    if (at >= to) return [{ from, to }];
    const isInside = at >= from - 1 && at + remove <= to && to + more >= from;
    return isInside ? [{ from, to: to + more }] : [];
  });
}

interface Change {
  line: number;
  start: number;
  end: number;
  text: string;
}

/** Changes parts of lines, that do not touch each other. */
function rewriteParts(edition: Edition, changes: readonly Change[], isRaw = false): Edition {
  const lines = splitLines(edition.text).map(({ text }) => text);
  const touched = new Set(changes.map(({ line }) => line));
  return splice(
    edition,
    [...touched].map((line) => {
      const source = isRaw ? lines[line - 1]! : lines[line - 1]!.normalize("NFC");
      const mine = changes.filter((change) => change.line === line).sort((a, b) => b.start - a.start);
      const text = mine.reduce((now, change) => now.slice(0, change.start) + change.text + now.slice(change.end), source);
      return { at: line - 1, remove: 1, lines: [text] };
    })
  );
}

export const indentOf = (line: string) => /^\s*/.exec(line)![0];

/** The same lines, with the spaces that the first one has to have. */
export function indented(lines: readonly string[], indent: string): string[] {
  const old = indentOf(lines.find((line) => line.trim()) ?? "");
  if (old === indent) return [...lines];
  return lines.map((line) => {
    if (!line.trim()) return line;
    return indent + (line.startsWith(old) ? line.slice(old.length) : line.trimStart());
  });
}

const linesOf = ({ text }: Edition, { line, lines }: Pick<Block, "line" | "lines">) =>
  splitLines(text).slice(line - 1, line - 1 + lines).map((one) => one.text);

/** Words of a line that are not the name of something of another. */
const wordsOf = (tokens: readonly Token[]) =>
  tokens.filter((token, at) => token.type === "word" && !(tokens[at - 1]?.type === "sign" && tokens[at - 1]!.text === "."));

const tokensOf = (line: string): readonly Token[] => readLine(line).row?.tokens ?? [];

// ---------------------------------------------------------------------------
// Places
// ---------------------------------------------------------------------------

export function bodyAt(blocks: readonly Block[], path: string): Pick<Body, "blocks" | "holds" | "inFunction"> | undefined {
  if (path === "") return { blocks: [...blocks], holds: "program", inFunction: false };
  const cut = path.lastIndexOf("/");
  return blockAt(blocks, path.slice(0, cut))?.bodies[Number(path.slice(cut + 1))];
}

export const size = (blocks: readonly Block[]) => blocks.reduce((sum, { lines }) => sum + lines, 0);

/** Position of the line, counted from 0, and the spaces for something new there. */
function spotOf(blocks: readonly Block[], { body: path, at }: Place): { line: number; indent: string } | undefined {
  const body = bodyAt(blocks, path);
  if (!body || at < 0 || at > body.blocks.length) return undefined;
  const owner = path && blockAt(blocks, path.slice(0, path.lastIndexOf("/")));
  let first = 0;
  if (owner) {
    first = owner.line;
    for (const one of owner.bodies.slice(0, Number(path.slice(path.lastIndexOf("/") + 1)))) first += size(one.blocks) + 1;
  }
  const near = body.blocks.find(({ kind }) => kind !== "blank" && kind !== "script" && kind !== "comment");
  const indent = near ? indentOf(near.head) : owner ? indentOf(owner.head) + INDENT : "";
  return { line: first + size(body.blocks.slice(0, at)), indent };
}

/** After the last thing that a group has, leaving the empty lines at its end below. */
export const endOf = (group: readonly Block[]): number => group.map(({ kind }) => kind !== "blank").lastIndexOf(true) + 1;

/**
 * A listener is seen where its function is, but it starts to count in the line
 * that registers it: what runs and is put below it goes after that line.
 */
function belowListener(blocks: readonly Block[], place: Place, runs: boolean): Place {
  const { body, at } = place;
  if (body !== "" || !runs) return place;
  const above = blocks.slice(0, at).filter(({ kind, within }) => kind !== "blank" && kind !== "comment" && within === undefined).at(-1);
  const line = above?.listens;
  return line === undefined || line.includes("/") ? place : { body, at: Math.max(at, Number(line) + 1) };
}

/** Whether lines do something when the program gets to them. */
const runs = (code: string) => blocksOf(code).some(({ goes, kind }) => goes === "instruction" || kind === "script");

/** Whether a block of a kind can go in a place, so it can be shown before trying. */
export function fits(blocks: readonly Block[], { body: path, at }: Place, goes: Goes): boolean {
  const body = bodyAt(blocks, path);
  if (!body) return false;
  const { holds, inFunction } = body;
  if (holds === "members") return goes === "member" || goes === "any";
  if (holds === "signatures") return goes === "signature" || goes === "any";
  if (holds === "rows") return goes === "row" || goes === "any";
  if (holds === "instructions") return goes === "instruction" || goes === "any" || (goes === "return" && inFunction);
  const isImport = ({ kind }: Block) => kind === "import";
  if (goes === "import") return blocks.slice(0, at).every((block) => isImport(block) || block.kind === "comment" || block.kind === "blank");
  if (goes === "any") return true;
  if (blocks.slice(at).some(isImport)) return false;
  const start = blocks.findIndex(({ kind }) => kind === "start");
  const isFree = allBlocks(blocks).some(
    ({ kind, parts }) => ["table", "query", "when"].includes(kind) || (kind === "import" && slotsOf(parts)[0]!.value.text === "pantalla")
  );
  if (goes === "definition") return start < 0 || isFree || at <= start;
  return goes === "instruction" && (start < 0 || isFree);
}

/** Whether a value can go in a slot. */
export function fitsSlot({ takes, options }: Pick<Slot, "takes" | "options">, { kind, gives }: Pick<Value, "kind" | "gives">): boolean {
  // The name of a piece or of a function, that a number or a text cannot be.
  const isNamed = options !== undefined && !options[0]?.startsWith('"');
  if (takes === "value") return !isNamed || (gives === "any" && kind !== "event");
  if (takes === "condition") return gives !== "value";
  const isPlace = ["name", "item", "field"].includes(kind);
  return takes === "place" ? isPlace : takes === "base" && (isPlace || kind === "call" || kind === "builtin");
}

const isOperation = ({ kind }: Value) => kind === "operation" || kind === "not";

/** Of a new operation, what the block that is already in a slot would be: its first value. */
function aroundOf(slot: Slot, value: Value): Slot | undefined {
  const first = isOperation(value) ? slotsOf(value.parts)[0] : undefined;
  if (!first || first.value.parts.length > 0) return undefined;
  const isSameKind = first.takes === "condition" ? fitsSlot(first, slot.value) : slot.value.gives !== "condition";
  return isSameKind ? first : undefined;
}

/**
 * Whether a value can be dropped in a slot: one that has a block inside only
 * takes a new operation (`isNew`), that goes around it. Nothing is destroyed.
 */
export function canFill(slot: Slot, value: Value, isNew: boolean): boolean {
  if (slot.names || !fitsSlot(slot, value)) return false;
  return slot.value.parts.length === 0 || (isNew && aroundOf(slot, value) !== undefined);
}

export const slotAt = (block: Block | undefined, id: string): Slot | undefined =>
  block && slotsOf(block.parts, true).find((slot) => slot.id === id);

// ---------------------------------------------------------------------------
// What every change does at the end
// ---------------------------------------------------------------------------

interface Uses {
  line: number;
  isListener: boolean;
  uses: string[];
  words: Set<string>;
}

function usesOf(edition: Edition): Map<string, Uses> {
  const all = new Map<string, Uses>();
  for (const block of view(edition)) {
    if (block.kind !== "listener" && block.kind !== "function") continue;
    const tokens = tokensOf(block.head.trimEnd());
    const at = tokens.findIndex(({ type, text }) => type === "word" && text.toUpperCase() === "USA");
    const uses = at < 0 ? [] : wordsOf(tokens.slice(at + 1)).map(({ text }) => text);
    const words = new Set(linesOf(edition, block).slice(1).flatMap((line) => wordsOf(tokensOf(line)).map(({ text }) => text)));
    all.set(tokens[1]!.text, { line: block.line, isListener: block.kind === "listener", uses, words });
  }
  return all;
}

/** `uses` with some of the names of `order`, each one where it was. */
function backIn(uses: readonly string[], order: readonly string[], back: readonly string[]): string[] {
  const all = [...uses];
  for (const name of order) {
    if (!back.includes(name) || all.includes(name)) continue;
    const at = order.indexOf(name);
    const next = order.slice(at + 1).find((one) => all.includes(one));
    const last = order.slice(0, at).filter((one) => all.includes(one)).at(-1);
    all.splice(next !== undefined ? all.indexOf(next) : last !== undefined ? all.indexOf(last) + 1 : all.length, 0, name);
  }
  return all;
}

/**
 * The function of a listener says in USA what its blocks need: what this
 * change put in or took out. The rest of what it says is not touched, and a
 * variable that is deleted and comes back is there again.
 */
function withUses(before: Edition, after: Edition): Edition {
  const old = usesOf(before);
  const [had, has] = [namesOf(before.text).shared, namesOf(after.text)];
  const lines = splitLines(after.text);
  const changes: Splice[] = [];
  const lost = { ...(after.lost ?? before.lost) };
  for (const [name, { line, isListener, uses, words }] of usesOf(after)) {
    const mine = old.get(name);
    if (!isListener || !mine) continue;
    const params = has.functions.get(name)!.params;
    const order = lost[name] ?? [];
    const back = order.filter((word) => !had.has(word) && has.shared.has(word) && words.has(word) && !uses.includes(word) && !params.includes(word));
    const added = [...words].filter(
      (word) => !mine.words.has(word) && has.shared.has(word) && !params.includes(word) && !uses.includes(word) && !back.includes(word)
    );
    const gone = uses.filter((word) => had.has(word) && !has.shared.has(word));
    if (gone.length > 0) lost[name] = backIn(uses, order, order);
    else if (back.length > 0) {
      lost[name] = order.filter((word) => !back.includes(word));
      // The ones that are still missing have to know where they go.
      if (lost[name]!.length > 0) lost[name] = order;
    }
    const left = backIn(uses, order, back).filter((word) => !(mine.words.has(word) && !words.has(word)) && !gone.includes(word));
    const all = [...left, ...added];
    if (all.join() === uses.join()) continue;
    const source = lines[line - 1]!.text.normalize("NFC");
    const tokens = tokensOf(source);
    const close = tokens.find(({ type, text }) => type === "sign" && text === ")")!;
    const text = `${source.slice(0, close.end)}${all.length > 0 ? ` USA ${all.join(", ")}` : ""}${source.slice(tokens.at(-1)!.end)}`;
    changes.push({ at: line - 1, remove: 1, lines: [text] });
  }
  const next = changes.length > 0 ? splice(after, changes) : after;
  for (const name of Object.keys(lost)) if (lost[name]!.length === 0) delete lost[name];
  return { ...next, lost: Object.keys(lost).length > 0 ? lost : undefined };
}

const wrongLines = (blocks: readonly Block[]) => allBlocks(blocks).filter(({ wrong }) => wrong);

/** `line`, counted from 1, is the one of the block that stays chosen; `isLoss` when what goes away may still be in USA. */
export function finish(before: Edition, after: Edition, line?: number, isLoss = false): Edition {
  const next = withUses(before, after);
  const problem = readProblem(next.text, isLoss);
  const blocks = view(next);
  if (problem) {
    const was = readProblem(before.text);
    if (!was) return refused(before, problem);
    // It was wrong already: at least it cannot be worse.
    const [now, then] = [wrongLines(blocks), wrongLines(view(before))];
    if (size(now) > size(then)) return refused(before, now.find(({ wrong }) => !then.some((one) => one.wrong === wrong))?.wrong ?? problem);
  }
  const selected = line === undefined ? before.selected : allBlocks(blocks).filter((block) => block.line <= line && line < block.line + block.lines).at(-1)?.path;
  return { ...next, ...(selected !== undefined && { selected }) };
}

// ---------------------------------------------------------------------------
// Blocks
// ---------------------------------------------------------------------------

const NOT_THERE = "Ese bloque no va en ese lugar.";

/** Puts one or more lines in a place. */
export function insert(edition: Edition, place: Place, code: string): Edition {
  const blocks = view(edition);
  const spot = spotOf(blocks, belowListener(blocks, place, code.trim() === "" || runs(code)));
  if (!spot) return refused(edition, NOT_THERE);
  const isEmpty = edition.text.trim() === "";
  const lines = indented(code.split("\n"), spot.indent);
  const splices = [{ at: isEmpty ? 0 : spot.line, remove: isEmpty ? splitLines(edition.text).length : 0, lines }];
  return finish(edition, splice(edition, splices), (isEmpty ? 0 : spot.line) + 1);
}

export function move(edition: Edition, path: string, wanted: Place): Edition {
  const blocks = view(edition);
  const block = blockAt(blocks, path);
  const place = belowListener(blocks, wanted, block?.goes === "instruction" || block?.kind === "script");
  const spot = spotOf(blocks, place);
  if (!block || !spot || !fits(blocks, place, block.goes)) return refused(edition, NOT_THERE);
  const at = block.line - 1;
  const end = at + block.lines;
  if (isHere(path, place, blocks)) return { ...same(edition), selected: path };
  const lines = indented(linesOf(edition, block), spot.indent);
  const moved = splice(edition, [{ at, remove: block.lines, lines: [] }, { at: spot.line, remove: 0, lines }]);
  const to = spot.line > at ? spot.line - block.lines : spot.line;
  const carried = edition.scripts
    .filter(({ from, to: last }) => from > at && last <= end)
    .map(({ from, to: last }) => ({ from: from - at + to, to: last - at + to }));
  return finish(edition, { ...moved, scripts: [...moved.scripts, ...carried] }, to + 1);
}

/** Whether a place is right before a block, right after it or inside: nothing that is seen would change. */
export function isHere(path: string, { body, at }: Place, blocks: readonly Block[] = []): boolean {
  const cut = path.lastIndexOf("/");
  const index = Number(path.slice(cut + 1));
  if (body.startsWith(`${path}/`)) return true;
  if (body !== path.slice(0, Math.max(0, cut)) || at < index) return false;
  const between = bodyAt(blocks, body)?.blocks.slice(index + 1, at) ?? [];
  return at <= index + 1 || (between.length > 0 && between.every(({ within }) => within !== undefined));
}

const registration = (blocks: readonly Block[], { listens }: Block) => (listens === undefined ? undefined : blockAt(blocks, listens));

export function remove(edition: Edition, path: string): Edition {
  const blocks = view(edition);
  const block = blockAt(blocks, path);
  if (!block) return edition;
  const gone = [block, registration(blocks, block)].flatMap((one) => (one ? [{ at: one.line - 1, remove: one.lines, lines: [] }] : []));
  const next = finish(edition, splice(edition, gone), undefined, true);
  if (next.problem) return next;
  const cut = path.lastIndexOf("/") + 1;
  const at = Number(path.slice(cut));
  const after = view(next);
  const near = [path, `${path.slice(0, cut)}${at - 1}`, path.split("/").slice(0, -2).join("/")].find((one) => one && blockAt(after, one));
  return { ...same(next), ...(near !== undefined && { selected: near }) };
}

/** What the program has with a name that can be used in other parts. */
const definedIn = (text: string): string[] => {
  const { shared, functions, classes } = namesOf(text);
  return [...new Set([...shared, ...functions.keys(), ...classes.keys()])];
};

/** What to ask before deleting a block with something that others use, naming who uses it. */
export function askToRemove(edition: Edition, path: string): string | undefined {
  const blocks = view(edition);
  const block = blockAt(blocks, path);
  if (!block) return undefined;
  const register = registration(blocks, block);
  const gone = [block, register].flatMap((one) => (one ? [{ at: one.line - 1, remove: one.lines, lines: [] }] : []));
  const left = new Set(definedIn(splice(edition, gone).text));
  const asked = definedIn(edition.text)
    .filter((name) => !left.has(name))
    .flatMap((name) => {
      const users = usersOf(edition, blocks, name, (line) => gone.some(({ at, remove }) => line > at && line <= at + remove));
      return users ? [`A ${name} lo ${users.length > 1 ? "usan" : "usa"} ${listed(users)}.`] : [];
    });
  return asked.length > 0 ? `${asked.join(" ")} ¿Borrar igual?` : undefined;
}

/** Who says a name, out of the lines that go away: lines of the program, listeners, functions and classes. */
function usersOf(edition: Edition, blocks: readonly Block[], name: string, isGone: (line: number) => boolean): string[] | undefined {
  const { shared } = namesOf(edition.text);
  const isVariable = shared.has(name);
  const said = (from: number, lines: number) =>
    Array.from({ length: lines }, (_, at) => from + at).filter(
      (line) => !isGone(line) && wordsOf(tokensOf(all[line - 1]!.text)).some(({ text }) => text === name)
    );
  const all = splitLines(edition.text);
  const uses = usesOf(edition);
  const users = new Set<string>();
  const loose: number[] = [];
  for (const block of blocks) {
    const owner = block.within === undefined ? block : blockAt(blocks, block.within)!;
    const found = said(block.line, block.lines);
    if (found.length === 0) continue;
    const isOwn = owner.kind === "listener" || owner.kind === "function";
    const own = isOwn ? tokensOf(owner.head.trimEnd())[1]!.text : "";
    // Without USA, the same name inside a function is another variable.
    if (isVariable && owner === block && (owner.kind === "class" || owner.kind === "object" || (isOwn && !uses.get(own)!.uses.includes(name)))) continue;
    if (owner.kind === "listener") users.add(`«${nameOf(owner).replace(/ hacer .*$/, "")}»`);
    else if (owner.kind === "function") users.add(`la función ${own}`);
    else if (owner.kind === "class" || owner.kind === "object") users.add(`${slotsOf(owner.parts)[0]!.value.text}`);
    else loose.push(...found);
  }
  if (loose.length > 0) return [loose.length > 1 ? `las líneas ${listed(loose.map(String))}` : `la línea ${loose[0]}`, ...users];
  return users.size > 0 ? [...users] : undefined;
}

const listed = (names: readonly string[]) => (names.length > 1 ? `${names.slice(0, -1).join(", ")} y ${names.at(-1)}` : (names[0] ?? ""));

/** A name that the program does not use yet. */
export function freshName(text: string, name: string): string {
  const used = new Set(splitLines(text).flatMap((line) => tokensOf(line.text).map((token) => token.text)));
  if (!used.has(name)) return name;
  const base = name.replace(/\d+$/, "");
  let next = 2;
  while (used.has(`${base}${next}`)) next += 1;
  return `${base}${next}`;
}

function renamed(line: string, from: string, to: string): string {
  const source = line.normalize("NFC");
  return wordsOf(tokensOf(source))
    .filter(({ text }) => text === from)
    .reduceRight((now, { start, end }) => now.slice(0, start) + to + now.slice(end), source);
}

/** What cannot be twice with the same name. */
const NAMED = ["function", "listener", "class", "object", "contract", "action-of", "make"];

export function duplicate(edition: Edition, path: string): Edition {
  const blocks = view(edition);
  const block = blockAt(blocks, path);
  if (!block) return edition;
  let lines = linesOf(edition, block);
  const splices: Splice[] = [];
  const line = registration(blocks, block);
  if (NAMED.includes(block.kind)) {
    const name = slotsOf(block.parts)[block.kind === "listener" ? 2 : 0]!.value.text;
    const other = freshName(edition.text, name);
    lines = lines.map((one) => renamed(one, name, other));
    if (line) splices.push({ at: line.line, remove: 0, lines: linesOf(edition, line).map((one) => renamed(one, name, other)) });
  }
  const at = block.line - 1 + block.lines;
  splices.push({ at, remove: 0, lines });
  return finish(edition, splice(edition, splices), at + 1 + (line && line.line <= at ? 1 : 0));
}

/** Puts a block inside the first group of another, that is written as its first and its last lines. */
export function wrap(edition: Edition, path: string, code: string): Edition {
  const block = blockAt(view(edition), path);
  if (!block) return edition;
  const lines = linesOf(edition, block);
  const indent = indentOf(lines[0]!);
  const [open, ...close] = code.split("\n").map((line) => indent + line);
  const at = block.line - 1;
  const splices = [
    { at, remove: block.lines, lines: indented(lines, indent + INDENT) },
    { at, remove: 0, lines: [open!] },
    { at: at + block.lines, remove: 0, lines: close }
  ];
  return finish(edition, splice(edition, splices), block.line);
}

/** Gives a SI its `SI NO`, or takes it out when it has nothing inside. */
export function otherwise(edition: Edition, path: string): Edition {
  const block = blockAt(view(edition), path);
  if (block?.kind !== "if") return edition;
  const at = block.line + size(block.bodies[0]!.blocks);
  const [, no] = block.bodies;
  if (!no) return finish(edition, splice(edition, [{ at, remove: 0, lines: [`${indentOf(block.head)}SI NO`] }]), block.line);
  if (no.blocks.some(({ kind }) => kind !== "blank")) return refused(edition, "Para sacar el SI NO, primero sacá lo que tiene adentro.");
  return finish(edition, splice(edition, [{ at, remove: 1 + size(no.blocks), lines: [] }]), block.line);
}

/** Adds the block that imports a module, after the ones that are there. */
export function importModule(edition: Edition, name: string): Edition {
  const blocks = view(edition);
  const last = blocks.map(({ kind }) => kind).lastIndexOf("import");
  const first = blocks.findIndex(({ kind }) => kind !== "comment" && kind !== "blank");
  const at = last >= 0 ? last + 1 : first >= 0 ? first : blocks.length;
  return insert(edition, { body: "", at }, `IMPORTAR ${name}`);
}

// ---------------------------------------------------------------------------
// Listeners
// ---------------------------------------------------------------------------

const autoName = (event: string, piece: string) => `al_${event}_${piece}`;
const isAutoName = (name: string, event: string, piece: string) => {
  const own = autoName(event, piece);
  return name.startsWith(own) && /^\d*$/.test(name.slice(own.length));
};
const WAITS = "Listo. Queda registrado: el programa sigue de largo, y llama a la función cada vez que pasa.";

/** The function that is called when something happens to a piece, and the line that registers it. */
export function listen(edition: Edition, place: Place, piece: string, event: string): Edition {
  const blocks = view(edition);
  const spot = spotOf(blocks, place);
  if (!spot || !fits(blocks, place, "definition")) return refused(edition, "Un «Cuando» va suelto en el programa, no adentro de otro bloque.");
  const name = freshName(edition.text, autoName(event, piece));
  const all = splitLines(edition.text);
  const lines = [`FUNCION ${name}(evento)`, "FIN FUNCION"];
  const isFilled = (at: number) => Boolean(all[at]?.text.trim());
  const gap = isFilled(spot.line - 1) ? 1 : 0;
  if (gap) lines.unshift("");
  if (isFilled(spot.line)) lines.push("");
  const register = registerSpot(blocks, piece);
  const after = splice(edition, [
    { at: register.line, remove: 0, lines: [`${register.indent}${piece}.cuando("${event}", ${name})`] },
    { at: spot.line, remove: 0, lines }
  ]);
  const next = finish(edition, after, spot.line + 1 + gap + (register.line < spot.line ? 1 : 0));
  return next.problem ? next : { ...next, note: WAITS };
}

/** With the others, or before the window opens; always after the piece exists. */
function registerSpot(blocks: readonly Block[], piece: string): { line: number; indent: string } {
  const start = blocks.find(({ kind }) => kind === "start");
  const main = (start ? [...blocks, ...start.bodies[0]!.blocks] : [...blocks]).filter(({ kind }) => kind !== "blank" && kind !== "start");
  const isOf = (block: Block, kind: string) => block.kind === kind;
  const made = main.filter((block) => isOf(block, "make") && slotsOf(block.parts)[0]!.value.text === piece).at(-1);
  const later = main.filter(({ line }) => line > (made?.line ?? 0));
  const last = later.filter((block) => isOf(block, "listen")).at(-1);
  if (last) return { line: last.line, indent: indentOf(last.head) };
  const opens = later.find((block) => isOf(block, "act") && block.parts.includes("abrir"));
  if (opens) return { line: opens.line - 1, indent: indentOf(opens.head) };
  if (start) {
    const body = start.bodies[0]!;
    return { line: start.line + size(body.blocks), indent: `${indentOf(start.head)}${INDENT}` };
  }
  const end = main.at(-1);
  return { line: end ? end.line - 1 + end.lines : 0, indent: "" };
}

/** Changes the event, the piece or the name of a listener. */
function changeListener(edition: Edition, block: Block, slot: Slot, written: string): Edition {
  const [event, piece, name] = slotsOf(block.parts).map(({ value }) => value.text) as [string, string, string];
  const now = [event, piece, name].map((one, at) => (String(at) === slot.id ? written : one));
  const { pieces } = namesOf(edition.text);
  const allowed = eventsOf(pieces.get(now[1]!));
  const isOther = slot.id === "1" && !allowed.includes(now[0]!);
  if (isOther) now[0] = "tocar";
  const [first, second] = slotsOf(block.parts) as [Slot, Slot];
  const changed = rewriteParts(edition, [
    { ...first, text: `"${now[0]}"` },
    { ...second, text: now[1]! }
  ]);
  const own = autoName(now[0]!, now[1]!);
  const isStale = isAutoName(name, event, piece) && !isAutoName(name, now[0]!, now[1]!);
  const next = isStale ? rename({ ...changed, lost: edition.lost }, block, name, freshName(edition.text, own), "function") : changed;
  return isOther ? { ...next, note: `A ${now[1]} no le pasa «${event}»: ahora el bloque escucha «tocar».` } : next;
}

/** The functions that have their name because of a piece, when it is called in another way. */
function withAutoNames(edition: Edition, from: string, to: string): Edition {
  let now = edition;
  for (;;) {
    const stale = view(now).find((block) => {
      if (block.kind !== "listener") return false;
      const [event, piece, name] = slotsOf(block.parts).map(({ value }) => value.text) as [string, string, string];
      return piece === to && isAutoName(name, event, from) && !isAutoName(name, event, to);
    });
    if (!stale) return now;
    const [event, , name] = slotsOf(stale.parts).map(({ value }) => value.text) as [string, string, string];
    now = rename(now, stale, name, freshName(now.text, autoName(event, to)), "function");
  }
}

// ---------------------------------------------------------------------------
// Slots
// ---------------------------------------------------------------------------

/** A text as it is written in a program. */
export const quoted = (text: string) => `"${text.replace(/["“”„]/g, "'").replace(/[\r\n]+/g, " ")}"`;

/** How a value is written, without the parentheses that it may have around. */
export const writtenOf = ({ kind, text }: Pick<Value, "kind" | "text">) => (kind === "text" ? `"${text}"` : text);

/** Reads a value alone; what it says when it cannot be read is a text. */
export function valueOf(text: string): Value | string {
  if (/[\r\n]/.test(text) || text.includes("//")) return "Un valor va en una sola línea y sin comentarios.";
  const problem = readProblem(`zz <- ${text}`);
  if (problem) return problem;
  const [block, more] = blocksOf(`zz <- ${text}`);
  const slot = block?.kind === "assign" && !more ? slotsOf(block.parts)[1] : undefined;
  return slot ? slot.value : "Eso no es un valor.";
}

const LOOSE = ["operation", "not", "minus", "lambda"];

/** What to write in a slot, or why it cannot go there. */
function fillOf(slot: Slot, written: string): { text: string } | string {
  const { takes, inner } = slot;
  if (/[\r\n]/.test(written)) return "Eso va en una sola línea.";
  if (takes === "free") return { text: written };
  const isName = takes === "name" || takes === "place" || slot.names !== undefined;
  if (isName && /^[\p{L}_][\p{L}\p{N}_]*(\s+[\p{L}\p{N}_]+)+$/u.test(written.trim())) {
    return `Un nombre es una sola palabra, y «${written.trim()}» tiene un espacio.`;
  }
  if (takes === "event" || takes === "key") return { text: quoted(written.replace(/^"(.*)"$/, "$1")) };
  if (takes === "name" || takes === "option") {
    return tokensOf(written).length === 1 && !written.includes("//") ? { text: written.trim() } : "Un nombre es una sola palabra, sin espacios.";
  }
  const value = valueOf(written);
  if (typeof value === "string") return value;
  if (!fitsSlot(slot, value)) return takes === "condition" ? "Acá va algo que sea verdadero o falso." : "Acá va un nombre, no un valor suelto.";
  const text = writtenOf(value);
  return { text: inner && LOOSE.includes(value.kind) ? `(${text})` : text };
}

/** What to change in a line so that a slot has something else. */
const writtenIn = (slot: Slot, text: string): Change[] => [
  { line: slot.line, start: slot.start, end: slot.end, text },
  ...(slot.also ? [{ line: slot.line, start: slot.also[0], end: slot.also[1], text }] : [])
];

const FULL = "Ahí ya hay un bloque: para poner otro en su lugar, primero sacalo.";

/** Drops a new value in a slot. Around the block that is there, or in the place of what is only written. */
export function fill(edition: Edition, { path, slot: id }: SlotPlace, written: string): Edition {
  const slot = slotAt(blockAt(view(edition), path), id);
  const value = valueOf(written);
  if (!slot || typeof value === "string") return refused(edition, typeof value === "string" ? value : NOT_THERE);
  if (slot.value.parts.length === 0) return change(edition, path, id, written);
  const first = aroundOf(slot, value);
  if (!first) return refused(edition, FULL);
  const old = writtenOf(slot.value);
  const own = writtenOf(value);
  // The value was read after `zz <- `.
  const from = first.start - "zz <- ".length;
  const inner = LOOSE.includes(slot.value.kind) ? `(${old})` : old;
  return change(edition, path, id, own.slice(0, from) + inner + own.slice(from + first.end - first.start));
}

/** Writes something in a slot: a value as pseudocode, the rest as it is seen. */
export function change(edition: Edition, path: string, id: string, written: string): Edition {
  const block = blockAt(view(edition), path);
  const slot = slotAt(block, id);
  if (!block || !slot) return edition;
  const fill = fillOf(slot, written);
  if (typeof fill === "string") return refused(edition, fill);
  const { line } = block;
  if (slot.names) {
    const { shared, functions } = namesOf(edition.text);
    const old = slot.value.text;
    const isTaken = slot.names !== "param" && fill.text !== old && (shared.has(fill.text) || functions.has(fill.text));
    if (isTaken) return refused(edition, `Ya hay algo que se llama ${fill.text}.`);
    const next = rename(edition, block, old, fill.text, slot.names);
    return settled(edition, slot.names === "piece" ? withAutoNames(next, old, fill.text) : next, line);
  }
  if (block.kind === "listener") return settled(edition, changeListener(edition, block, slot, written), line);
  return finish(edition, rewriteParts(edition, writtenIn(slot, fill.text), slot.takes === "free"), line);
}

/** The end of a change of name, where the same function is another one for USA. */
function settled(before: Edition, after: Edition, line: number): Edition {
  const problem = readProblem(after.text);
  if (problem && !readProblem(before.text)) return refused(before, problem);
  const next = { ...after, lost: after.lost ?? before.lost };
  const { note } = after;
  return { ...finish(next, next, line), ...(note && { note }) };
}

function rename(edition: Edition, block: Block, from: string, to: string, what: NonNullable<Slot["names"]>): Edition {
  const isTouched = (one: Block): boolean => {
    if (what === "function") return true;
    if (what === "param") return one.path === block.path;
    if (one.kind === "class" || one.kind === "object") return false;
    if (one.kind !== "function" && one.kind !== "listener") return true;
    const uses = usesOf(edition).get(tokensOf(one.head.trimEnd())[1]!.text);
    return uses!.uses.includes(from);
  };
  const splices = view(edition)
    .filter(isTouched)
    .map((one) => ({ at: one.line - 1, remove: one.lines, lines: linesOf(edition, one).map((line) => renamed(line, from, to)) }));
  const { [from]: mine, ...others } = edition.lost ?? {};
  const lost = what === "function" && mine ? { ...others, [to]: mine } : edition.lost;
  return { ...splice(edition, splices), lost };
}

/** What is left in a slot when its block goes away. */
function emptyOf({ takes, value }: Slot): string {
  if (takes === "condition") return "VERDADERO";
  return value.kind === "text" ? '""' : "0";
}

/** Takes the block out of a slot. */
export function take(edition: Edition, path: string, id: string): Edition {
  const block = blockAt(view(edition), path);
  const slot = slotAt(block, id);
  if (!block || !slot) return edition;
  if (slot.takes !== "value" && slot.takes !== "condition") return refused(edition, "Eso no se saca: elegí otra cosa en su lugar.");
  return finish(edition, rewriteParts(edition, [{ ...slot, text: emptyOf(slot) }]), block.line);
}

/** Takes the block of a slot to another one. */
export function carry(edition: Edition, from: SlotPlace, to: SlotPlace): Edition {
  const blocks = view(edition);
  const [slot, target] = [slotAt(blockAt(blocks, from.path), from.slot), slotAt(blockAt(blocks, to.path), to.slot)];
  if (!slot || !target) return edition;
  const isSame = from.path === to.path;
  if (isSame && from.slot === to.slot) return edition;
  if (isSame && to.slot.startsWith(`${from.slot}.`)) return refused(edition, "Un bloque no va adentro de sí mismo.");
  if (slot.takes !== "value" && slot.takes !== "condition") return refused(edition, "Eso no se saca: elegí otra cosa en su lugar.");
  if (["free", "event", "key", "name", "option"].includes(target.takes)) return refused(edition, "Eso se elige o se escribe: no recibe un bloque.");
  if (target.value.parts.length > 0) return refused(edition, FULL);
  const fill = fillOf(target, writtenOf(slot.value));
  if (typeof fill === "string") return refused(edition, fill);
  return finish(edition, rewriteParts(edition, [...writtenIn(target, fill.text), ...writtenIn(slot, emptyOf(slot))]), target.line);
}

/** One more value, name or data: at the end of the slot, or of the block. */
export function grow(edition: Edition, path: string, id?: string): Edition {
  const block = blockAt(view(edition), path);
  const grows: Grow | undefined = id === undefined ? block?.grows : slotAt(block, id)?.value.grows;
  if (!block || !grows) return edition;
  return finish(edition, rewriteParts(edition, [{ line: grows.line, start: grows.at, end: grows.at, text: grows.text }]), block.line);
}

/** One more variable of the program in the USA of a function. */
export function growUses(edition: Edition, path: string): Edition {
  const block = blockAt(view(edition), path);
  const grows = block?.growsUses;
  if (!block || !grows) return edition;
  return finish(edition, rewriteParts(edition, [{ line: grows.line, start: grows.at, end: grows.at, text: grows.text }]), block.line);
}

/** Takes out a value of a list, a data of a JSON or a name, with its comma. */
export function drop(edition: Edition, path: string, id: string): Edition {
  const block = blockAt(view(edition), path);
  const slot = slotAt(block, id);
  if (!block || !slot?.drop) return edition;
  const [start, end] = slot.drop;
  return finish(edition, rewriteParts(edition, [{ line: slot.line, start, end, text: "" }]), block.line);
}

// ---------------------------------------------------------------------------
// Scripts
// ---------------------------------------------------------------------------

/** Shows a block as the text that it is. */
export function toScript(edition: Edition, path: string): Edition {
  const block = blockAt(view(edition), path);
  if (!block || block.kind === "script") return edition;
  const mine = { from: block.line, to: block.line + block.lines - 1 };
  const others = edition.scripts.filter(({ from, to }) => to < mine.from || from > mine.to);
  return { ...same(edition), scripts: [...others, mine], selected: path };
}

/** Shows the lines of a script as blocks; the wrong ones stay as they are. */
export function toBlocks(edition: Edition, path: string): Edition {
  const block = blockAt(view(edition), path);
  if (!block?.pinned) return edition;
  return { ...same(edition), scripts: edition.scripts.filter(({ from }) => from !== block.line), selected: path };
}

/** Writes the lines of a script. What it says may be wrong: it is text. */
export function rewrite(edition: Edition, path: string, text: string): Edition {
  const block = blockAt(view(edition), path);
  if (!block) return edition;
  const lines = splitLines(text).map((line) => line.text);
  const next = splice(edition, [{ at: block.line - 1, remove: block.lines, lines }]);
  const mine = { from: block.line, to: block.line + lines.length - 1 };
  const others = next.scripts.filter(({ from, to }) => to < mine.from || from > mine.to);
  return { ...withUses(edition, { ...next, scripts: [...others, mine] }), selected: path };
}

/** The whole text, written by hand. */
export function typed(edition: Edition, text: string): Edition {
  const [old, now] = [edition.text, text].map((one) => splitLines(one).map((line) => line.text)) as [string[], string[]];
  const most = Math.min(old.length, now.length);
  let start = 0;
  while (start < most && old[start] === now[start]) start += 1;
  let end = 0;
  while (end < most - start && old[old.length - 1 - end] === now[now.length - 1 - end]) end += 1;
  const change = { at: start, remove: old.length - start - end, lines: now.slice(start, now.length - end) };
  return { ...same(edition), text, scripts: moveScripts(edition.scripts, change) };
}

// ---------------------------------------------------------------------------
// Undo and redo
// ---------------------------------------------------------------------------

export interface History {
  past: readonly Edition[];
  now: Edition;
  future: readonly Edition[];
  /** Whether the last change can take the next one with it. */
  isOpen?: boolean;
}

export const historyOf = (now: Edition): History => ({ past: [], now, future: [] });

/** `joins` puts together what is typed in a row. */
export function record(history: History, now: Edition, joins = false): History {
  const { past, now: before, isOpen } = history;
  now = { ...now, note: undefined, problem: undefined };
  const isSame = now.text === before.text && JSON.stringify(now.scripts) === JSON.stringify(before.scripts);
  if (isSame) return { ...history, now };
  const kept = joins && isOpen ? past : [...past, before];
  return { past: kept, now, future: [], isOpen: joins };
}

export function undo(history: History): History {
  const { past, now, future } = history;
  const before = past.at(-1);
  return before ? { past: past.slice(0, -1), now: before, future: [now, ...future] } : history;
}

export function redo(history: History): History {
  const { past, now, future } = history;
  const [after, ...rest] = future;
  return after ? { past: [...past, now], now: after, future: rest } : history;
}
