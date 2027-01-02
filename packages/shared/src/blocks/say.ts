import { blockAt, type Block } from "./tree.js";
import { slotsOf, type Part, type Slot } from "./read.js";

/** What the parts of a program are called, to be read aloud: each one with its own name. */

const SIGNS: Readonly<Record<string, string>> = { "←": "el valor", "→": "da" };

/** What is written in a slot, as it is said. */
export const saidOf = ({ value, words }: Slot): string => words?.[value.text] ?? value.text;

/** What a block says. */
export function sentence(parts: readonly Part[]): string {
  const words = parts.map((part) => {
    if (typeof part === "string") return SIGNS[part] ?? part;
    const { value, label = "" } = part;
    return `${label} ${value.parts.length > 0 ? sentence(value.parts) : saidOf(part) || "vacío"}`;
  });
  return words.join(" ").replace(/\s+/g, " ").trim();
}

/** What a block says, without where it is. */
export function nameOf(block: Block): string {
  const { kind, lines, parts } = block;
  if (kind === "script" || kind === "logic") return `Script de ${lines} ${lines === 1 ? "línea" : "líneas"}`;
  return kind === "comment" ? `Comentario: ${sentence(parts)}` : sentence(parts);
}

/** The name of a block that no other one has: two that say the same are in different lines. */
export const fullNameOf = (block: Block): string => `${nameOf(block)}, línea ${block.line}`;

const NAMES = { function: "nombre de la función", piece: "nombre de la pieza", param: "dato que recibe" } as const;

/** What each slot of a block is for, by its id. No two are the same in a program. */
export function slotNames(block: Block): Map<string, string> {
  const names = new Map<string, string>();
  const counts = new Map<string, number>();
  const visit = (parts: readonly Part[], owner: string) => {
    const slots = slotsOf(parts);
    for (const slot of slots) {
      const before = parts[parts.indexOf(slot) - 1];
      const word = typeof before === "string" && /^\p{L}/u.test(before) ? before : "";
      const order = slots.length > 1 ? `parte ${slots.indexOf(slot) + 1}` : "parte";
      const what =
        slot.label || (slot.names && NAMES[slot.names]) || { event: "evento", key: "nombre del dato", option: "opción", free: "texto" }[slot.takes as string] || (word && `lo que va después de ${word}`) || order;
      const name = `${what} en ${owner}`;
      const count = (counts.get(name) ?? 0) + 1;
      counts.set(name, count);
      names.set(slot.id, `${name}${count > 1 ? ` (${count})` : ""}, línea ${block.line}`);
      if (slot.value.parts.length > 0) visit(slot.value.parts, `«${sentence(slot.value.parts)}»`);
    }
  };
  visit(block.parts, `«${nameOf(block)}»`);
  return names;
}

/** Where a place between blocks is, by what it has next to it. */
export function placeName(blocks: readonly Block[], { body, at }: { body: string; at: number }): string {
  const cut = body.lastIndexOf("/");
  const owner = body === "" ? undefined : blockAt(blocks, body.slice(0, cut));
  const isElse = owner !== undefined && body.slice(cut + 1) === "1";
  const group = owner ? owner.bodies[Number(body.slice(cut + 1))]!.blocks : blocks;
  const above = group.slice(0, at).filter(({ kind, within }) => kind !== "blank" && within === undefined).at(-1);
  if (above) return `Poner después de «${fullNameOf(above)}»`;
  return owner ? `Poner al principio de «${isElse ? "SI NO de " : ""}${fullNameOf(owner)}»` : "Poner al principio del programa";
}
