import {
  allBlocks,
  blockAt,
  blocksOf,
  carry,
  catalogOf,
  change,
  drop,
  duplicate,
  FAMILIES,
  fits,
  fitsSlot,
  grow,
  historyOf,
  importModule,
  insert,
  isHere,
  listen,
  move,
  otherwise,
  previewsOf,
  quoted,
  record,
  redo,
  remove,
  rewrite,
  slotAt,
  startOf,
  take,
  toBlocks,
  toScript,
  typed,
  undo,
  valueOf,
  wrap,
  type Block,
  type Edition,
  type Entry,
  type Family,
  type Goes,
  type History,
  type Place,
  type Slot,
  type Value
} from "../../packages/shared/src/blocks/index";
import { hasWindow, openProgram, programLines, tracePseudocode } from "../../packages/shared/src/index";
import { fold } from "../../packages/shared/src/pseudocode/lexer";
import { windowOn } from "../playground/window";
import { WINDOWS } from "../playground/windows";
import { drawBlock, drawBody, drawValue, el, familyName, fit, icon, nameOf, scriptText, sentence, type Look } from "./draw";

const find = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const [canvas, palette, entriesBox, tools, notices, status] = ["canvas", "palette", "entries", "tools", "notices", "status"].map((id) => find(id)) as [
  HTMLElement, HTMLElement, HTMLElement, HTMLElement, HTMLElement, HTMLElement
];
const editor = find<HTMLTextAreaElement>("editor");
const search = find<HTMLInputElement>("search");
const picker = find<HTMLSelectElement>("picker");

/** What is being taken to another place: a new block, one of the program, or the value of a slot. */
type Load = { entry: Entry } | { path: string; slot?: string };
type Target = { place: Place } | { path: string; slot: string };

let history: History = historyOf(startOf(""));
let blocks: Block[] = [];
let entries: Entry[] = [];
let looks = new Map<string, Block | Value>();
/** The value that is chosen inside the block that is chosen. */
let chosenSlot: string | undefined;
let family: Family = "eventos";
let load: Load | undefined;
let stopped: Look["stopped"];

// ---------------------------------------------------------------------------
// What changes
// ---------------------------------------------------------------------------

function say(text: string, isBad = false) {
  status.textContent = text;
  status.classList.toggle("bad", isBad);
}

/** Keeps an edition, or says why it was not made. */
function apply(next: Edition, said = "", focus = true) {
  if (next.problem) {
    say(next.problem, true);
    return draw(focus);
  }
  if (next.text !== history.now.text) changed();
  history = record(history, next);
  if (said) say(said);
  draw(focus);
}

/** What is running is not this program any more. */
function changed() {
  stopped = undefined;
  if (find("live").hasChildNodes()) find("live-title").textContent = "Cambió el programa: «Probar» abre el nuevo";
}

function choose(path: string | undefined, slot?: string, focus = true) {
  chosenSlot = slot;
  history = { ...history, now: { ...history.now, selected: path, problem: undefined } };
  draw(focus);
}

const chosen = () => (history.now.selected === undefined ? undefined : blockAt(blocks, history.now.selected));

function goesOf(what: Load): Goes | undefined {
  if ("entry" in what) return what.entry.code !== undefined || what.entry.listens ? what.entry.goes : undefined;
  return what.slot === undefined ? blockAt(blocks, what.path)?.goes : undefined;
}

function valueIn(what: Load): Value | undefined {
  if (!("entry" in what)) return what.slot === undefined ? undefined : slotAt(blockAt(blocks, what.path), what.slot)?.value;
  const value = what.entry.value === undefined ? undefined : valueOf(what.entry.value);
  return typeof value === "string" ? undefined : value;
}

/** Where something can go. Asked for many places in a row, so what does not change is read once. */
function holderOf(what: Load) {
  const [goes, value] = [goesOf(what), valueIn(what)];
  return {
    canHold: (place: Place) => goes !== undefined && fits(blocks, place, goes) && ("entry" in what || !isHere(what.path, place)),
    canFill: (path: string, slot: Slot) => {
      // The name that something is given is written, not brought from another place.
      if (!value || slot.names || !fitsSlot(slot, value)) return false;
      if ("entry" in what || what.path !== path) return true;
      return slot.id !== what.slot && !slot.id.startsWith(`${what.slot}.`);
    }
  };
}

function put(what: Load, target: Target) {
  load = undefined;
  chosenSlot = undefined;
  const { now } = history;
  if ("entry" in what) {
    const { id, code = "", value = "", listens, needs } = what.entry;
    let next: Edition;
    if ("slot" in target) next = change(now, target.path, target.slot, value);
    else if (listens) next = listen(now, target.place, listens.piece, listens.event);
    else next = insert(now, target.place, code);
    if (id === "script" && next.selected !== undefined) next = toScript(next, next.selected);
    if ("slot" in target && !next.problem) next = { ...next, selected: target.path };
    return apply(next, needs ? `Listo, pero falta IMPORTAR ${needs}: el aviso de arriba lo agrega.` : "Listo.");
  }
  if (what.slot === undefined) return "place" in target ? apply(move(now, what.path, target.place), "Movido.") : undefined;
  if ("slot" in target) apply(carry(now, { path: what.path, slot: what.slot }, target), "Movido.");
}

/** Starts to look for a place, by touch or with the keyboard. */
function pick(what: Load) {
  if ("entry" in what && what.entry.listens && !what.entry.listens.piece) {
    return say("Primero poné una pieza de la familia Pantalla: el «Cuando» necesita algo que escuchar.", true);
  }
  load = what;
  showTab("program");
  draw(false);
  const spots = [...canvas.querySelectorAll<HTMLElement>("button.spot, .fill")];
  if (spots.length === 0) {
    load = undefined;
    say(valueIn(what) ? "Ese bloque va adentro de otro, en un hueco: todavía no hay ninguno para él." : "Todavía no hay un lugar para ese bloque.", true);
    return draw();
  }
  say("Elegí el lugar: con el dedo, con el puntero o con las flechas y Enter. Escape cancela.");
  const from = history.now.selected && canvas.querySelector(`[data-path="${history.now.selected}"]`);
  const near = from ? spots.find((spot) => from.compareDocumentPosition(spot) & Node.DOCUMENT_POSITION_FOLLOWING) : spots.at(-1);
  (near ?? spots.at(-1)!).focus();
}

function cancel() {
  load = undefined;
  say("Cancelado.");
  draw();
}

function removeChosen() {
  const path = history.now.selected;
  if (path === undefined) return;
  const slot = chosenSlot;
  chosenSlot = undefined;
  if (slot !== undefined) apply(take(history.now, path, slot), "Sacado.");
  else apply(remove(history.now, path), "Borrado. «Deshacer» lo trae de vuelta.");
}

function travel(step: typeof undo) {
  const next = step(history);
  if (next === history) return;
  history = next;
  load = chosenSlot = undefined;
  changed();
  say(step === undo ? "Deshecho." : "Rehecho.");
  draw();
}

// ---------------------------------------------------------------------------
// What is seen
// ---------------------------------------------------------------------------

function draw(focus = false) {
  const { now, past, future } = history;
  blocks = blocksOf(now.text, now.scripts);
  const { scrollTop, scrollLeft } = canvas;
  const look: Look = { path: now.selected, slot: chosenSlot, stopped, ...(load && holderOf(load)) };
  canvas.classList.toggle("placing", Boolean(load));
  canvas.replaceChildren(drawBody({ path: "", blocks }, look, true));
  if (!load && blocks.every(({ kind }) => kind === "blank")) canvas.prepend(el("p", "hint", "Acá va tu programa. Elegí un bloque o arrastralo."));
  // Something has to be the way in for the keyboard.
  if (!canvas.querySelector('.block[tabindex="0"]')) canvas.querySelector<HTMLElement>(".block")?.setAttribute("tabindex", "0");
  canvas.scrollTo(scrollLeft, scrollTop);
  if (editor.value !== now.text) editor.value = now.text;
  drawNumbers();
  drawTools();
  drawNotices();
  drawPalette();
  find<HTMLButtonElement>("undo").disabled = past.length === 0;
  find<HTMLButtonElement>("redo").disabled = future.length === 0;
  if (focus && now.selected !== undefined) {
    const node = canvas.querySelector<HTMLElement>(chosenSlot === undefined ? `.block[data-path="${now.selected}"]` : `[data-path="${now.selected}"][data-pill="${chosenSlot}"]`);
    node?.focus({ preventScroll: true });
    node?.scrollIntoView({ block: "nearest" });
  }
}

function drawNumbers() {
  const mine = chosen();
  const line = mine && blockAt(blocks, mine.listens ?? "")?.line;
  const lines = programLines(editor.value);
  find("numbers").replaceChildren(
    ...lines.map((_, i) => {
      const at = i + 1;
      const isMine = mine && ((at >= mine.line && at < mine.line + mine.lines) || at === line);
      return el("div", at === stopped?.line ? "wrong" : isMine ? "mine" : "", String(at));
    })
  );
  editor.rows = lines.length;
  editor.cols = Math.max(20, ...lines.map((text) => text.length + 2));
}

function button(text: string, title: string, work: () => void): HTMLButtonElement {
  const node = el("button", "", text);
  node.type = "button";
  node.title = title;
  node.addEventListener("click", work);
  return node;
}

const WRAPS = [
  ["SI", "SI VERDADERO ENTONCES\nFIN SI"],
  ["PARA", "PARA i <- 1 HASTA 10 HACER\nFIN PARA"],
  ["MIENTRAS", "MIENTRAS FALSO HACER\nFIN MIENTRAS"]
] as const;

function drawTools() {
  const block = chosen();
  if (load) {
    const name = "entry" in load ? load.entry.name : nameOf(blockAt(blocks, load.path)!);
    return tools.replaceChildren(el("p", "", `¿Dónde va? ${name}`), button("Cancelar", "Escape", cancel));
  }
  if (!block) return tools.replaceChildren(el("span", "hint", "Tocá un bloque para cambiarlo. Con el teclado: flechas, Enter, M mueve, D duplica y Supr borra."));
  const { path, kind, pinned, bodies, goes } = block;
  const mover = button("Mover", "Tecla M", () => pick({ path, slot: chosenSlot }));
  if (chosenSlot !== undefined) return tools.replaceChildren(mover, button("Sacar", "Supr", removeChosen));
  const all: HTMLElement[] = [
    mover,
    button("Duplicar", "Tecla D", () => apply(duplicate(history.now, path), "Duplicado.")),
    button("Borrar", "Supr", removeChosen)
  ];
  if (goes === "instruction" || goes === "return") {
    const around = el("select");
    around.setAttribute("aria-label", "Meter adentro de otro bloque");
    around.append(new Option("Meter en…", ""), ...WRAPS.map(([name, code]) => new Option(name, code)));
    around.addEventListener("change", () => apply(wrap(history.now, path, around.value), "Listo."));
    all.push(around);
  }
  if (kind === "if") all.push(button(bodies.length > 1 ? "Sacar SI NO" : "Agregar SI NO", "", () => apply(otherwise(history.now, path))));
  if (pinned) all.push(button("Ver como bloques", "", () => apply(toBlocks(history.now, path), "Lo que se puede leer ahora son bloques.")));
  if (!["script", "comment", "logic"].includes(kind)) {
    all.push(button("Ver como texto", "", () => apply(toScript(history.now, path), "Ahora es un script: su texto no cambió.")));
  }
  tools.replaceChildren(...all);
}

/** The modules that are missing: adding them is always a choice. */
function drawNotices() {
  const missing = new Map<string, number>();
  for (const { needs } of allBlocks(blocks)) if (needs) missing.set(needs, (missing.get(needs) ?? 0) + 1);
  notices.replaceChildren(
    ...[...missing].map(([name, count]) => {
      const node = el("div", "", `${count === 1 ? "Un bloque usa" : `${count} bloques usan`} el módulo ${name}, que no está importado.`);
      node.append(button(`Agregar IMPORTAR ${name}`, "", () => apply(importModule(history.now, name), `Se agregó IMPORTAR ${name}.`)));
      return node;
    })
  );
}

let drawnPalette = "";
function drawPalette() {
  const query = fold(search.value.trim());
  const { now } = history;
  const taken = load && "entry" in load ? load.entry.id : "";
  const key = JSON.stringify([now.text, now.scripts, now.selected, query, family, taken]);
  if (key === drawnPalette) return;
  drawnPalette = key;
  entries = catalogOf(now, now.selected);
  looks = previewsOf(now, entries);
  const shown = entries.filter((entry) => (query ? fold(`${entry.name} ${entry.code ?? ""} ${entry.value ?? ""}`).includes(query) : entry.family === family));
  const { scrollTop } = entriesBox;
  for (const node of find("families").children) node.setAttribute("aria-pressed", String(!query && (node as HTMLElement).dataset.family === family));
  const title = el("h3", "", query ? `${shown.length} ${shown.length === 1 ? "bloque" : "bloques"} con «${search.value.trim()}»` : familyName(family));
  entriesBox.replaceChildren(
    title,
    ...shown.map((entry) => {
      const node = el("button", `entry ${entry.id === taken ? "taken" : ""}`);
      node.type = "button";
      node.dataset.entry = entry.id;
      const seen = looks.get(entry.id)!;
      if (entry.id === "script") {
        const script = el("div", "block script");
        const head = el("div", "head");
        head.append(icon("script"), el("span", "words", "script: pseudocódigo escrito a mano"));
        script.append(head);
        node.append(script);
      } else node.append("bodies" in seen ? drawBlock(seen, undefined, entry.family) : drawValue(seen, undefined, undefined, entry.family));
      node.setAttribute("aria-label", `${"bodies" in seen ? nameOf(seen) : seen.parts.length > 0 ? sentence(seen.parts) : seen.text}. ${entry.name}`);
      if (entry.needs) node.append(el("small", "", `Necesita IMPORTAR ${entry.needs}`));
      return node;
    })
  );
  entriesBox.scrollTop = scrollTop;
}

function showTab(name: string) {
  for (const part of ["palette", "program", "side"]) {
    find(part).classList.toggle("shown", part === name);
    find(`tab-${part}`).setAttribute("aria-selected", String(part === name));
    find(`tab-${part}`).tabIndex = part === name ? 0 : -1;
  }
}

// ---------------------------------------------------------------------------
// The program running
// ---------------------------------------------------------------------------

let stop = () => {};

function show(output: readonly string[], error?: { line: number; message: string }) {
  const nodes: HTMLElement[] = [];
  if (output.length > 0) nodes.push(el("strong", "", "Mostró"), el("pre", "", output.join("\n")));
  if (error) nodes.push(el("p", "bad", `Se cortó en la línea ${error.line}. ${error.message}`));
  find("result").replaceChildren(...nodes);
}

function run() {
  stop();
  showTab("side");
  const lines = programLines(history.now.text);
  const mark = (error?: { line: number; message: string }) => {
    if (error?.line === stopped?.line && error?.message === stopped?.message) return;
    stopped = error && { line: error.line, message: error.message };
    draw();
  };
  const live = find("live");
  if (!hasWindow(lines)) {
    live.replaceChildren();
    find("live-title").textContent = "Lo que mostró";
    const { output, error } = tracePseudocode(lines, ["3", "2", "1"]);
    show(output.length > 0 || error ? output : ["(nada)"], error);
    return mark(error);
  }
  const page = windowOn(live, (event) => {
    session.send(event);
    draw_();
  });
  const session = openProgram(lines, page.device);
  let told = "";
  const draw_ = () => {
    page.draw(session.view);
    find("live-title").textContent = session.view.title || "Tu ventana";
    const { output, error } = session;
    const news = JSON.stringify([output, error]);
    if (news === told) return;
    told = news;
    show(output, error);
    mark(error);
  };
  draw_();
  stop = () => {
    session.close();
    page.close();
    stop = () => {};
  };
}

// ---------------------------------------------------------------------------
// Pointer
// ---------------------------------------------------------------------------

interface Drag {
  what: Load;
  source: HTMLElement;
  x: number;
  y: number;
  dx: number;
  dy: number;
  id: number;
  ghost?: HTMLElement;
  spots: { node: HTMLElement; target: Target }[];
  here?: { node: HTMLElement; target: Target };
}
let drag: Drag | undefined;
/** A click comes after letting go: it is not another choice. */
let wasDragged = false;
/** What moves without wanting to. */
const TREMBLE = 5;

function loadAt(node: Element): { what: Load; source: HTMLElement } | undefined {
  const entry = node.closest<HTMLElement>("[data-entry]");
  if (entry) return { what: { entry: entries.find(({ id }) => id === entry.dataset.entry)! }, source: entry.firstElementChild as HTMLElement };
  const pill = node.closest<HTMLElement>("[data-pill]");
  const block = node.closest<HTMLElement>(".block[data-path]");
  if (pill && block?.contains(pill)) {
    const slot = slotAt(blockAt(blocks, pill.dataset.path!), pill.dataset.pill!);
    if (slot?.takes === "value" || slot?.takes === "condition") return { what: { path: pill.dataset.path!, slot: pill.dataset.pill! }, source: pill };
  }
  return block ? { what: { path: block.dataset.path! }, source: block } : undefined;
}

document.addEventListener("pointerdown", (event) => {
  wasDragged = false;
  const target = event.target as Element;
  if (event.button !== 0 || drag || load || target.closest("input, select, textarea, .mini, .spot, .fill")) return;
  // A finger scrolls everywhere but on the drawing of the block.
  if (event.pointerType !== "mouse" && !target.closest(".grip, .entry .icon")) return;
  const found = loadAt(target);
  if (!found) return;
  const { left, top } = found.source.getBoundingClientRect();
  drag = { ...found, x: event.clientX, y: event.clientY, dx: event.clientX - left, dy: event.clientY - top, id: event.pointerId, spots: [] };
});

function lift(now: Drag) {
  const { what, source } = now;
  const width = source.getBoundingClientRect().width;
  now.ghost = source.cloneNode(true) as HTMLElement;
  now.ghost.id = "ghost";
  now.ghost.style.width = `${Math.min(width + 1, 420)}px`;
  now.ghost.setAttribute("aria-hidden", "true");
  document.body.append(now.ghost);
  if (!("entry" in what)) source.classList.add("lifted");
  document.body.classList.add("dragging");
  document.body.classList.toggle("owns", !("entry" in what));
  document.body.setPointerCapture(now.id);
  if ("entry" in what && matchMedia("(max-width: 1020px)").matches) showTab("program");
  const { canHold, canFill } = holderOf(what);
  // The places are always there, with no height: nothing moves while dragging.
  canvas.querySelectorAll<HTMLElement>(".stack").forEach((stack) => {
    const owner = stack.parentElement!.closest<HTMLElement>(".block")?.dataset.path;
    const bodies = owner === undefined ? undefined : [...stack.parentElement!.children].filter((node) => node.classList.contains("stack"));
    const body = owner === undefined ? "" : `${owner}/${bodies!.indexOf(stack)}`;
    const group = owner === undefined ? blocks : blockAt(blocks, owner)!.bodies[bodies!.indexOf(stack)]!.blocks;
    stack.querySelectorAll<HTMLElement>(":scope > .spot").forEach((node) => {
      const next = node.nextElementSibling as HTMLElement | null;
      const last = group.findLastIndex(({ kind, within }) => kind !== "blank" && within === undefined);
      const at = next?.dataset.path === undefined ? last + 1 : Number(next.dataset.path.slice(next.dataset.path.lastIndexOf("/") + 1));
      const place = { body, at };
      if (canHold(place) || (!("entry" in what) && what.slot === undefined && isHere(what.path, place) && !body.startsWith(`${what.path}/`))) {
        now.spots.push({ node, target: { place } });
      }
    });
  });
  canvas.querySelectorAll<HTMLElement>(".slot[data-slot]").forEach((node) => {
    const { path, slot: id } = node.dataset as { path: string; slot: string };
    const slot = slotAt(blockAt(blocks, path), id);
    if (!slot || !canFill(path, slot)) return;
    node.classList.add("open-now");
    now.spots.push({ node, target: { path, slot: id } });
  });
}

/** The slot under the pointer, or the nearest place between blocks. */
function under(now: Drag, x: number, y: number): Drag["here"] {
  const box = canvas.getBoundingClientRect();
  if (x < box.left - 30 || x > box.right || y < box.top - 20 || y > box.bottom) return undefined;
  let best: Drag["here"];
  let least = Infinity;
  for (const spot of now.spots) {
    const { left, right, top, bottom, width, height } = spot.node.getBoundingClientRect();
    if (!("slot" in spot.target)) continue;
    const far = Math.hypot(Math.max(left - x, 0, x - right), Math.max(top - y, 0, y - bottom));
    // Of two that are one inside the other, the smallest.
    const score = far * 1000 + (width * height) / 1000;
    if (far <= 14 && score < least) [best, least] = [spot, score];
  }
  if (best) return best;
  // Inside the group that the pointer is over, the deepest one; the nearest of all when it is over none.
  let depth = -1;
  for (const spot of now.spots) {
    if ("slot" in spot.target) continue;
    const group = spot.node.parentElement!.getBoundingClientRect();
    const isOver = x >= group.left && x <= group.right && y >= group.top && y <= group.bottom;
    const level = isOver ? spot.target.place.body.length : -1;
    const score = Math.abs(y - spot.node.getBoundingClientRect().top);
    if (level > depth || (level === depth && score < least)) [best, least, depth] = [spot, score, level];
  }
  return best;
}

function drop_(isMade: boolean) {
  if (!drag) return;
  const { ghost, here, what, source, spots } = drag;
  drag = undefined;
  if (!ghost) return;
  wasDragged = true;
  ghost.remove();
  source.classList.remove("lifted");
  for (const { node } of spots) node.classList.remove("here", "open-now");
  document.body.classList.remove("dragging", "owns");
  if (!isMade) return say("Cancelado.");
  if (here) {
    if ("entry" in what && what.entry.listens && !what.entry.listens.piece) return pick(what);
    return put(what, here.target);
  }
  if ("entry" in what) return say("Soltalo adentro del programa, donde aparece la marca.", true);
}

document.addEventListener("pointermove", (event) => {
  if (!drag || event.pointerId !== drag.id) return;
  const { clientX: x, clientY: y } = event;
  if (!drag.ghost) {
    if (Math.hypot(x - drag.x, y - drag.y) < TREMBLE) return;
    lift(drag);
  }
  event.preventDefault();
  drag.ghost!.style.transform = `translate(${x - drag.dx}px, ${y - drag.dy}px)`;
  const box = canvas.getBoundingClientRect();
  if (x > box.left && x < box.right) {
    if (y < box.top + 40) canvas.scrollTop -= 12;
    if (y > box.bottom - 40) canvas.scrollTop += 12;
  }
  const here = under(drag, x, y);
  if (here !== drag.here) {
    drag.here?.node.classList.remove("here");
    here?.node.classList.add("here");
    drag.here = here;
  }
});
document.addEventListener("pointerup", (event) => {
  if (!drag || event.pointerId !== drag.id) return;
  const { what, ghost } = drag;
  const box = palette.getBoundingClientRect();
  const isInBin = box.width > 0 && event.clientX < box.right && event.clientX > box.left && event.clientY > box.top && event.clientY < box.bottom;
  drop_(true);
  if (ghost && isInBin && !("entry" in what)) {
    chosenSlot = what.slot;
    history = { ...history, now: { ...history.now, selected: what.path } };
    removeChosen();
  }
});
document.addEventListener("pointercancel", () => drop_(false));

// ---------------------------------------------------------------------------
// Touching and choosing
// ---------------------------------------------------------------------------

canvas.addEventListener("click", (event) => {
  if (wasDragged) return;
  const target = event.target as HTMLElement;
  const spot = target.closest<HTMLElement>("button.spot");
  if (load && spot) return put(load, { place: { body: spot.dataset.body!, at: Number(spot.dataset.at) } });
  const hole = target.closest<HTMLElement>(".fill");
  if (load && hole) return put(load, { path: hole.dataset.path!, slot: hole.dataset.fill! });
  if (load) return;
  const block = target.closest<HTMLElement>(".block");
  if (!block) return choose(undefined, undefined, false);
  const path = block.dataset.path!;
  const more = target.closest<HTMLElement>("[data-grow]");
  if (more) return apply(grow(history.now, path, more.dataset.grow || undefined));
  const less = target.closest<HTMLElement>("[data-drop]");
  if (less) return apply(drop(history.now, path, less.dataset.drop!));
  // A field chooses its block without losing where the cursor is.
  if (target.closest("input, select, textarea")) return;
  const pill = target.closest<HTMLElement>("[data-pill]");
  const isInside = pill && block.contains(pill);
  choose(path, isInside ? pill.dataset.pill : undefined);
});

/** Marks the block of a field without drawing everything again, that would close it. */
canvas.addEventListener("focusin", (event) => {
  const node = event.target as HTMLElement;
  if (load || !node.matches("input, select, textarea")) return;
  const path = node.dataset.path ?? node.dataset.script;
  if (path === undefined || path === history.now.selected) return;
  chosenSlot = undefined;
  history = { ...history, now: { ...history.now, selected: path } };
  canvas.querySelectorAll(".chosen").forEach((one) => one.classList.remove("chosen"));
  node.closest(".block")!.classList.add("chosen");
  canvas.querySelectorAll<HTMLElement>("[data-field], [data-pill], [data-script]").forEach((one) => (one.tabIndex = [one.dataset.path, one.dataset.script].includes(path) ? 0 : -1));
  drawNumbers();
  drawTools();
  drawPalette();
});

canvas.addEventListener("input", (event) => {
  const node = event.target;
  if (node instanceof HTMLInputElement) fit(node);
  if (node instanceof HTMLTextAreaElement) node.rows = node.value.split("\n").length;
});

canvas.addEventListener("change", (event) => {
  const node = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
  if (node instanceof HTMLTextAreaElement) {
    const path = node.dataset.script!;
    const block = blockAt(blocks, path)!;
    const { indent } = scriptText(block);
    const text = node.value.split("\n").map((line) => (line.trim() ? indent + line : line)).join("\n");
    const next = rewrite(history.now, path, text);
    return apply(block.pinned ? next : toBlocks(next, path), "", false);
  }
  const { path, field, text } = node.dataset as { path: string; field: string; text?: string };
  const written = text === undefined ? node.value : quoted(node.value);
  // Where the keyboard is now, to come back after drawing.
  const next = change(history.now, path, field, written);
  apply(next, "", false);
  setTimeout(() => {
    if (document.activeElement !== document.body) return;
    const same = canvas.querySelector<HTMLElement>(`[data-path="${next.selected ?? path}"][data-field="${field}"]`);
    (same ?? canvas.querySelector<HTMLElement>(`.block[data-path="${path}"]`))?.focus({ preventScroll: true });
  });
});

/** Blocks and values as the arrows go over them. */
function steps(): HTMLElement[] {
  return [...canvas.querySelectorAll<HTMLElement>(".block")];
}

function moveAlong(nodes: readonly HTMLElement[], from: Element | null, by: number) {
  const at = nodes.indexOf(from as HTMLElement);
  return nodes[Math.min(nodes.length - 1, Math.max(0, at + by))];
}

canvas.addEventListener("keydown", (event) => {
  const node = event.target as HTMLElement;
  if (load) {
    const by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (by === undefined) return;
    event.preventDefault();
    return moveAlong([...canvas.querySelectorAll<HTMLElement>("button.spot, .fill")], node, by)?.focus();
  }
  if (node.matches("input, select, textarea")) {
    if (event.key === "Escape" || (event.key === "Enter" && node instanceof HTMLInputElement)) {
      event.preventDefault();
      node.closest<HTMLElement>(".block")?.focus();
    }
    return;
  }
  const path = node.dataset.path;
  if (event.ctrlKey || event.metaKey || path === undefined || node.matches("button")) return;
  const pill = node.dataset.pill;
  const act = (work: () => void) => {
    event.preventDefault();
    if (history.now.selected !== path || chosenSlot !== pill) choose(path, pill);
    work();
  };
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (event.altKey && (key === "ArrowUp" || key === "ArrowDown")) return act(() => nudge(path, key === "ArrowUp" ? -1 : 1));
  if (event.altKey) return;
  if (key === "ArrowDown" || key === "ArrowUp") {
    const next = moveAlong(steps(), node.closest(".block"), key === "ArrowDown" ? 1 : -1);
    return act(() => next && choose(next.dataset.path));
  }
  if (key === "ArrowLeft") return act(() => choose(pill === undefined && path.includes("/") ? path.split("/").slice(0, -2).join("/") : path));
  if (key === "ArrowRight" || key === "Enter") {
    return act(() => canvas.querySelector<HTMLElement>(`[data-path="${path}"][data-field], [data-script="${path}"]`)?.focus());
  }
  if (key === "Delete" || key === "Backspace") return act(removeChosen);
  if (key === "m") return act(() => pick({ path, slot: pill }));
  if (key === "d" && pill === undefined) return act(() => apply(duplicate(history.now, path), "Duplicado."));
});

/** To the place before or after, among the ones where it fits. */
function nudge(path: string, by: number) {
  const { canHold } = holderOf({ path });
  const places = (group: readonly Block[], body: string): Place[] => {
    const last = group.findLastIndex(({ kind, within }) => kind !== "blank" && within === undefined);
    return group.flatMap((block, at) => [
      ...(block.kind === "blank" || block.within !== undefined ? [] : [{ body, at }]),
      ...block.bodies.flatMap((one) => places(one.blocks, one.path)),
      ...(at === last ? [{ body, at: at + 1 }] : [])
    ]).concat(group.length === 0 || last < 0 ? [{ body, at: last + 1 }] : []);
  };
  const cut = path.lastIndexOf("/");
  const all = places(blocks, "");
  const mine = all.findIndex(({ body, at }) => body === path.slice(0, Math.max(0, cut)) && at === Number(path.slice(cut + 1)));
  const next = by < 0 ? all.slice(0, mine).findLast(canHold) : all.slice(mine + 1).find(canHold);
  if (next) apply(move(history.now, path, next), "Movido.");
}

document.addEventListener("keydown", (event) => {
  const isCommand = event.ctrlKey || event.metaKey;
  const key = event.key.toLowerCase();
  if (key === "escape") {
    if (drag) drop_(false);
    else if (load) cancel();
  } else if (isCommand && (key === "z" || key === "y")) {
    // A field that is being written undoes its own letters.
    const node = event.target;
    if (node instanceof HTMLInputElement && node !== search && node.value !== node.defaultValue && node.matches(":focus")) return;
    event.preventDefault();
    travel(key === "y" || event.shiftKey ? redo : undo);
  } else if (isCommand && key === "enter") {
    event.preventDefault();
    run();
  }
});

entriesBox.addEventListener("click", (event) => {
  if (wasDragged) return;
  const id = (event.target as Element).closest<HTMLElement>("[data-entry]")?.dataset.entry;
  const entry = entries.find((one) => one.id === id);
  if (entry) pick({ entry });
});
search.addEventListener("input", drawPalette);
for (const { id, name } of FAMILIES) {
  const node = el("button", id);
  node.type = "button";
  node.dataset.family = id;
  node.append(icon(id), name);
  node.addEventListener("click", () => {
    family = id;
    search.value = "";
    drawPalette();
    entriesBox.scrollTop = 0;
  });
  find("families").append(node);
}

editor.addEventListener("input", () => {
  load = chosenSlot = undefined;
  changed();
  const { value, selectionStart } = editor;
  history = record(history, typed(history.now, value), true);
  say("");
  draw();
  editor.selectionStart = editor.selectionEnd = selectionStart;
});
/** The block of the line where the cursor is. */
editor.addEventListener("click", () => {
  const line = programLines(editor.value.slice(0, editor.selectionStart)).length;
  const block = allBlocks(blocks).filter((one) => one.line <= line && line < one.line + one.lines && one.kind !== "blank").at(-1);
  if (!load) choose(block?.within ?? block?.path, undefined, false);
  canvas.querySelector(".chosen")?.scrollIntoView({ block: "nearest" });
});

for (const tab of document.querySelectorAll<HTMLElement>("[data-tab]")) {
  tab.addEventListener("click", () => showTab(tab.dataset.tab!));
  tab.addEventListener("keydown", (event) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!by) return;
    const next = moveAlong([...document.querySelectorAll<HTMLElement>("[data-tab]")], tab, by)!;
    showTab(next.dataset.tab!);
    next.focus();
  });
}
find("undo").addEventListener("click", () => travel(undo));
find("redo").addEventListener("click", () => travel(redo));
find("run").addEventListener("click", run);

const course: { id: string; group: string; title: string; code: string }[] = await (await fetch("/programs.json")).json();
const programs = [
  ...WINDOWS.map(({ id, title, code }) => ({ id, title, code, group: "Ventanas" })),
  { id: "empty", title: "Empezar de cero", code: "", group: "Ventanas" },
  ...course
];
for (const group of new Set(programs.map((one) => one.group))) {
  const options = el("optgroup");
  options.label = group;
  options.append(...programs.filter((one) => one.group === group).map(({ id, title }) => new Option(title, id)));
  picker.append(options);
}
picker.addEventListener("change", () => {
  stop();
  load = chosenSlot = stopped = undefined;
  find("live").replaceChildren();
  find("result").replaceChildren();
  find("live-title").textContent = "Tu ventana";
  // With "undo" what was there comes back.
  history = record(history, startOf(programs.find(({ id }) => id === picker.value)!.code));
  say("Se abrió otro programa. «Deshacer» trae el de antes.");
  draw();
});
picker.value = "window-shy";
history = historyOf(startOf(programs.find(({ id }) => id === picker.value)!.code));
showTab("program");
draw();
