import type { Entry } from "./catalog.js";
import { fill, finish, INDENT, indentOf, insert, listen, refused, splice, startOf, toScript, view, type Edition, type Place, type SlotPlace } from "./edit.js";
import { slotsOf } from "./read.js";
import { allBlocks, blockAt, namesOf, rowsIn, type Block } from "./tree.js";
import type { PieceKind } from "../pseudocode/window.js";

/** Where something new goes: between blocks, or in a slot. */
export type Target = { place: Place } | SlotPlace;

/** What someone who starts from nothing has. */
export const newProgram = (): Edition => startOf("INICIO\nFIN");

/** Puts a block of the palette in the program. */
export function add(edition: Edition, entry: Entry, target: Target): Edition {
  const { id, code = "", value = "", listens, makes } = entry;
  if ("slot" in target) {
    const next = fill(edition, target, value);
    return next.problem ? next : { ...next, selected: target.path };
  }
  if (id === "start") return begin(edition);
  if (listens && !listens.piece) return refused(edition, "Todavía no hay una pieza a la que le pueda pasar eso.");
  if (listens) return listen(edition, target.place, listens.piece, listens.event);
  if (makes) return addPiece(edition, code.split("\n")[0]!, makes, target.place);
  const next = insert(edition, target.place, code);
  return id === "script" && next.selected !== undefined ? toScript(next, next.selected) : next;
}

const isLoose = ({ goes, kind }: Block) => goes === "instruction" || goes === "return" || kind === "script";

/** Puts INICIO and FIN around what is loose in a program that does not have them. */
export function begin(edition: Edition): Edition {
  const blocks = view(edition);
  if (blocks.some(({ kind }) => kind === "start")) return refused(edition, "Este programa ya tiene su INICIO.");
  if (blocks.every(({ kind }) => kind === "blank")) return { ...finish(edition, { ...edition, ...newProgram() }), selected: "0" };
  const first = blocks.findIndex(isLoose);
  if (first < 0) return insert(edition, { body: "", at: blocks.length }, "INICIO\nFIN");
  const last = blocks.map(isLoose).lastIndexOf(true);
  const below = blocks.slice(first).find(({ goes }) => goes === "definition");
  if (below) {
    const name = [below.head.trim().split(/\s+/)[0], slotsOf(below.parts).find(({ names, takes }) => names === "function" || takes === "name")?.value.text];
    return refused(edition, `INICIO y FIN van alrededor de las instrucciones sueltas, y ${name.join(" ").trim()} está debajo de alguna: va más arriba que todas ellas.`);
  }
  const [from, to] = [blocks[first]!, blocks[last]!];
  const at = from.line - 1;
  const remove = to.line - 1 + to.lines - at;
  const lines = blocks
    .slice(first, last + 1)
    .flatMap((block) => edition.text.split(/\r\n|\r|\n/).slice(block.line - 1, block.line - 1 + block.lines))
    .map((line) => (line.trim() ? INDENT + line : line));
  const indent = indentOf(from.head);
  const splices = [
    { at, remove, lines },
    { at, remove: 0, lines: [`${indent}INICIO`] },
    { at: at + remove, remove: 0, lines: [`${indent}FIN`] }
  ];
  return finish(edition, splice(edition, splices), from.line);
}

// ---------------------------------------------------------------------------
// Pieces and their window
// ---------------------------------------------------------------------------

/** Pieces that no window has, and that are not used as a value that could take them there. */
export function loosePieces(text: string): string[] {
  const held = new Set<string>();
  for (const { tokens, head } of rowsIn(text)) {
    if (head === "FUNCION") continue;
    tokens.forEach(({ type, text: word }, at) => {
      const [before, next] = [tokens[at - 1]?.text, tokens[at + 1]?.text];
      if (type === "word" && before !== "." && next !== "." && next !== "<-") held.add(word);
    });
  }
  return [...namesOf(text).pieces].filter(([name, kind]) => kind !== "Ventana" && !held.has(name)).map(([name]) => name);
}

/** The block that makes a piece. */
const makerOf = (edition: Edition, name: string) =>
  allBlocks(view(edition)).filter(({ kind, parts }) => kind === "make" && slotsOf(parts)[0]!.value.text === name).at(-1);

const windowOf = ({ text }: Edition) => [...namesOf(text).pieces].filter(([, kind]) => kind === "Ventana").at(-1)?.[0];

/** Puts a piece in the window of the program, as soon as the two of them exist. */
export function hold(edition: Edition, name: string): Edition {
  const window = windowOf(edition);
  const [piece, maker] = [makerOf(edition, name), makerOf(edition, window ?? "")];
  if (!piece || !maker) return refused(edition, "Todavía no hay una ventana donde ponerla.");
  const last = piece.line > maker.line ? piece : maker;
  const line = `${indentOf(last.head)}${window}.agregar(${name})`;
  return finish(edition, splice(edition, [{ at: last.line - 1 + last.lines, remove: 0, lines: [line] }]));
}

/** A new piece goes to the window that there is; a new window takes the pieces that had none. */
function addPiece(edition: Edition, code: string, kind: PieceKind, place: Place): Edition {
  const made = insert(edition, place, code);
  if (made.problem) return made;
  const { line } = blockAt(view(made), made.selected!)!;
  const isWindow = kind === "Ventana";
  const names = isWindow ? loosePieces(edition.text) : [code.split(" ")[0]!];
  if (!isWindow && windowOf(made) === undefined) {
    return { ...made, note: "Listo. Todavía no hay una ventana: cuando agregues una, esta pieza va a entrar sola." };
  }
  let next = made;
  // The last one first, so they end up in the order of the program.
  for (const name of [...names].reverse()) {
    const held = hold(next, name);
    if (held.problem) return held;
    next = held;
  }
  const own = allBlocks(view(next)).find((block) => block.kind === "make" && block.head.trim() === code && block.line >= line);
  const note = isWindow && names.length > 0 ? `Listo. También ${names.length > 1 ? "entraron" : "entró"} en la ventana: ${names.join(", ")}.` : undefined;
  return { ...next, selected: own?.path ?? made.selected, ...(note && { note }) };
}
