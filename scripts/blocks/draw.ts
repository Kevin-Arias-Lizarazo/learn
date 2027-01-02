import { Blocks } from "../../packages/shared/src/index";

const { endOf, FAMILIES, fullNameOf, placeName, saidOf, sentence, slotNames, slotsOf } = Blocks;
type Block = Blocks.Block;
type Body = Blocks.Body;
type Family = Blocks.Family;
type Part = Blocks.Part;
type Slot = Blocks.Slot;
type Value = Blocks.Value;

/** Turns blocks into elements. What the learner wrote only enters as text or as the value of a field. */

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = "", text = ""): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/** One drawing for each family, so its colour is never the only sign. */
const ICONS: Record<Family, string> = {
  pantalla: "M2 3h12v8H2zM6 14h4M8 11v3",
  eventos: "M9 1 3 9h4l-1 6 7-9H8z",
  dispositivo: "M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM8 5v3l2 2",
  decidir: "M8 14V9M8 9 3 4M8 9l5-5M3 7V4h3M13 7V4h-3",
  repetir: "M13 8a5 5 0 1 1-2-4M13 1v4H9",
  datos: "M3 4c0-3 10-3 10 0v8c0 3-10 3-10 0zM3 4c0 3 10 3 10 0M3 8c0 3 10 3 10 0",
  funciones: "M10 2C6 1 7 5 7 8s1 7-3 6M4 7h6",
  cuentas: "M8 2v5M5.500 4.500h5M4 11h8M4 14h8",
  script: "M5 4 1 8l4 4M11 4l4 4-4 4"
};

export function icon(family: Family): SVGElement {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", ICONS[family]);
  svg.append(path);
  return svg;
}

export const familyName = (family: Family) => FAMILIES.find(({ id }) => id === family)!.name;

export interface Look {
  /** Nothing for the ones of the palette, that only show themselves. */
  path?: string;
  slot?: string;
  /** Whether a place between blocks, or a slot, can take what is being placed. */
  canHold?: (place: { body: string; at: number }) => boolean;
  canFill?: (path: string, slot: Slot) => boolean;
  /** The blocks of the program, to name what is next to a place. */
  all?: readonly Block[];
  /** Line where the program stopped. */
  stopped?: { line: number; message: string };
}

const HATS = ["listener", "when", "function", "start", "class", "object", "contract", "table"];
const TEXTS = ["script", "logic"];

export function drawBody(body: Pick<Body, "path" | "blocks">, look: Look | undefined, isMain = false): HTMLElement {
  const node = el("div", isMain ? "stack main" : "stack");
  const { blocks } = body;
  const isSeen = ({ kind, within }: Block) => kind !== "blank" && within === undefined;
  blocks.forEach((block, at) => {
    if (block.kind === "blank") return node.append(el("div", "space"));
    if (!isSeen(block)) return;
    node.append(spot({ body: body.path, at }, look), drawBlock(block, look));
  });
  if (!blocks.some(isSeen) && !isMain) node.append(el("span", "hint", "vacío"));
  node.append(spot({ body: body.path, at: endOf(blocks) }, look));
  return node;
}

function spot(place: { body: string; at: number }, look?: Look): HTMLElement {
  if (!look?.canHold?.(place)) return el("div", "spot closed");
  const node = el("button", "spot", "Acá");
  node.type = "button";
  node.dataset.body = place.body;
  node.dataset.at = String(place.at);
  node.setAttribute("aria-label", placeName(look.all ?? [], place));
  return node;
}

export function drawBlock(block: Block, look?: Look, family = block.family): HTMLElement {
  const { path, kind, bodies, line, lines } = block;
  const node = el("div", `block ${family} ${HATS.includes(kind) ? "hat" : ""} ${kind === "comment" ? "note" : ""}`);
  if (look) {
    node.dataset.path = path;
    node.tabIndex = look.path === path && look.slot === undefined ? 0 : -1;
    node.setAttribute("role", "group");
    node.setAttribute("aria-roledescription", `bloque de ${familyName(family)}`);
    node.setAttribute("aria-label", fullNameOf(block));
    if (look.path === path) {
      node.setAttribute("aria-current", "true");
      if (look.slot === undefined) node.classList.add("chosen");
    }
  }
  const isStopped = look?.stopped && look.stopped.line >= line && look.stopped.line < line + lines && (bodies.length === 0 || look.stopped.line === line);
  if (isStopped) node.classList.add("stopped");
  const head = el("div", "head");
  const grip = el("span", "grip");
  grip.append(icon(family));
  if (look) grip.title = "Arrastrar";
  head.append(grip);
  if (TEXTS.includes(kind)) head.append(...drawScript(block, look));
  else head.append(...drawParts(block.parts, block, look));
  if (block.grows && look?.path === path) head.append(more(block));
  if (block.growsUses && look?.path === path) {
    const uses = el("button", "mini wide", "+ USA");
    uses.type = "button";
    uses.dataset.uses = "";
    uses.title = "Nombrar una variable del programa que esta función usa";
    uses.setAttribute("aria-label", `Nombrar en USA otra variable del programa, en «${fullNameOf(block)}»`);
    head.append(uses);
  }
  if (block.uses?.length) head.append(el("small", "aside", `usa ${block.uses.join(", ")}`));
  if (block.note) head.append(el("small", "aside", `// ${block.note}`));
  if (block.needs && look) head.append(el("small", "warn", `Falta IMPORTAR ${block.needs}`));
  node.append(head);
  bodies.forEach((body, at) => {
    if (at > 0) node.append(el("div", "head middle", "SI NO"));
    node.append(drawBody(body, look));
  });
  if (bodies.length > 0) node.append(el("div", "foot"));
  if (isStopped) node.append(el("p", "problem", look.stopped!.message));
  return node;
}

function drawScript(block: Block, look?: Look): HTMLElement[] {
  const text = scriptText(block).text;
  if (!look) return [el("span", "words", "script")];
  const field = el("textarea");
  // Also by default: it is what there was before typing.
  field.defaultValue = text;
  field.rows = Math.max(1, text.split("\n").length);
  field.cols = Math.min(60, Math.max(18, ...text.split("\n").map((line) => line.length + 1)));
  field.spellcheck = false;
  field.dataset.script = block.path;
  field.tabIndex = look.path === block.path ? 0 : -1;
  field.placeholder = "Escribí pseudocódigo";
  field.setAttribute("aria-label", `Pseudocódigo del script de la línea ${block.line}`);
  return [field, ...(block.wrong ? [el("small", "warn", block.wrong)] : [])];
}

/** The lines of a script without the spaces that all of them have, and those spaces. */
export function scriptText({ head }: Block): { text: string; indent: string } {
  const lines = head.replace(/(\r\n|\r|\n)$/, "").split(/\r\n|\r|\n/);
  const indent = /^\s*/.exec(lines.find((line) => line.trim()) ?? "")![0];
  return { text: lines.map((line) => (line.startsWith(indent) ? line.slice(indent.length) : line)).join("\n"), indent };
}

function more(block: Block, slot?: Slot): HTMLElement {
  const node = el("button", "mini", "+");
  node.type = "button";
  node.dataset.grow = slot?.id ?? "";
  node.setAttribute("aria-label", `Agregar uno más a «${slot ? sentence([slot]) : fullNameOf(block)}»`);
  node.title = "Agregar uno más";
  return node;
}

function drawParts(parts: readonly Part[], block: Block | undefined, look?: Look): HTMLElement[] {
  return parts.flatMap((part) => {
    if (typeof part === "string") return part === "." ? [] : [el("span", "words", part)];
    const nodes: HTMLElement[] = part.label ? [el("span", "label", part.label)] : [];
    nodes.push(drawSlot(part, block, look));
    if (part.drop && block && look?.path === block.path) {
      const less = el("button", "mini", "×");
      less.type = "button";
      less.dataset.drop = part.id;
      less.setAttribute("aria-label", `Sacar ${sentence([part])}: ${slotNames(block).get(part.id)}`);
      less.title = "Sacar";
      nodes.push(less);
    }
    return nodes;
  });
}

function drawSlot(slot: Slot, block: Block | undefined, look?: Look): HTMLElement {
  const { value, takes, id } = slot;
  const isBlock = value.parts.length > 0;
  const node = el("span", `slot ${takes === "condition" ? "yes-no" : ""} ${isBlock ? "" : `leaf ${value.kind}`} ${slot.strange ? "strange" : ""}`);
  if (!look || !block) {
    node.append(isBlock ? drawValue(value) : el("span", "field", shown(slot)));
    return node;
  }
  node.dataset.path = block.path;
  node.dataset.slot = id;
  const isOpen = look.canFill?.(block.path, slot) ?? false;
  if (isOpen) node.classList.add("open");
  if (isBlock) {
    const pill = drawValue(value, block, look);
    const isChosen = look.path === block.path && look.slot === id;
    pill.dataset.path = block.path;
    pill.dataset.pill = id;
    pill.tabIndex = look.path === block.path ? 0 : -1;
    pill.setAttribute("role", "group");
    pill.setAttribute("aria-label", `${sentence(value.parts)}: ${slotNames(block).get(id)}`);
    if (isChosen) pill.classList.add("chosen");
    node.append(pill);
    if (isOpen) node.append(fill(slot, block.path, "alrededor", slotNames(block).get(id)));
    return node;
  }
  node.append(isOpen ? fill(slot, block.path, shown(slot), slotNames(block).get(id)) : field(slot, block, look));
  if (slot.strange) node.title = value.kind === "word" && block.kind === "function" ? "El programa no tiene ninguna variable que se llame así." : "Este evento no trae ese dato.";
  return node;
}

const shown = (slot: Slot) => saidOf(slot) || (slot.value.kind === "text" ? " " : "");

function fill(slot: Slot, path: string, text: string, name = ""): HTMLElement {
  const node = el("button", "fill", text);
  node.type = "button";
  node.dataset.path = path;
  node.dataset.fill = slot.id;
  node.setAttribute("aria-label", `${slot.value.parts.length > 0 ? "Poner alrededor de" : "Poner en lugar de"} ${sentence([slot])}: ${name}`);
  return node;
}

/** Something to write or to choose. */
function field(slot: Slot, block: Block, look: Look): HTMLElement {
  const { value, options, id, takes } = slot;
  const isText = value.kind === "text";
  const isCalm = look.path === block.path ? 0 : -1;
  const name = slotNames(block).get(id)!;
  if (options && options.length > 0 && (takes !== "value" || value.kind !== "number")) {
    const node = el("select", "field");
    const written = isText && takes === "value" ? `"${value.text}"` : value.text;
    const all = options.includes(written) ? options : [written, ...options];
    // Also by default: a copy of the block that is being dragged keeps only that.
    for (const option of all) node.append(new Option(slot.words?.[option] ?? option.replace(/^"(.*)"$/, "$1"), option, option === written, option === written));
    node.dataset.path = block.path;
    node.dataset.field = id;
    node.tabIndex = isCalm;
    node.setAttribute("aria-label", name);
    return node;
  }
  const node = el("input", "field");
  // Also by default: it is what there was before typing.
  node.defaultValue = value.text;
  node.dataset.path = block.path;
  node.dataset.field = id;
  if (isText && takes !== "free") node.dataset.text = "";
  node.tabIndex = isCalm;
  node.autocomplete = "off";
  node.spellcheck = false;
  node.setAttribute("aria-label", name);
  fit(node);
  return node;
}

export function fit(node: HTMLInputElement): void {
  node.style.width = `${Math.min(34, Math.max(2, [...node.value].length + 1))}ch`;
}

/** A value with blocks inside, or one of the palette. */
export function drawValue(value: Value, block?: Block, look?: Look, family = value.family): HTMLElement {
  const shape = { condition: "yes-no", value: "round", any: "any" }[value.gives];
  const node = el("span", `pill ${family} ${shape}`);
  if (look) node.append(grip(family));
  else node.append(icon(family));
  if (value.parts.length > 0) node.append(...drawParts(value.parts, block, look));
  else node.append(el("span", "words", value.kind === "text" ? `“${value.text}”` : value.text));
  if (value.grows && block && look?.path === block.path) {
    const slot = slotsOf(block.parts, true).find((one) => one.value === value);
    node.append(more(block, slot));
  }
  return node;
}

function grip(family: Family): HTMLElement {
  const node = el("span", "grip");
  node.append(icon(family));
  return node;
}
