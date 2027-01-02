import {
  KEYS,
  MAX_PIECE_TEXT,
  type CanvasMark,
  type Colour,
  type PieceView,
  type ProgramDevice,
  type WindowEvent,
  type WindowView
} from "../../packages/shared/src/index";
import { closeBy, isWithin } from "./near";

/**
 * The window of a program in a page: it draws a view with real elements and
 * says what happens to them. What the learner wrote only enters as text.
 */

/** `fill` for surfaces and drawings, `on` for what is written over it and `ink` for texts over the window. */
const PAINT: Record<Colour, { fill: string; on: string; ink: string }> = {
  rojo: { fill: "#d92d3a", on: "#ffffff", ink: "#b71c28" },
  naranja: { fill: "#f58220", on: "#1b1300", ink: "#a14a00" },
  amarillo: { fill: "#f7c600", on: "#1b1300", ink: "#7a5c00" },
  verde: { fill: "#1b8a3f", on: "#ffffff", ink: "#146c31" },
  celeste: { fill: "#4cc3f0", on: "#04222e", ink: "#0b6686" },
  azul: { fill: "#2456d6", on: "#ffffff", ink: "#2456d6" },
  violeta: { fill: "#7a3fd0", on: "#ffffff", ink: "#7a3fd0" },
  rosa: { fill: "#f58ab8", on: "#33071a", ink: "#a82763" },
  marrón: { fill: "#7a4a25", on: "#ffffff", ink: "#7a4a25" },
  gris: { fill: "#9aa3b5", on: "#0d1326", ink: "#5a6376" },
  negro: { fill: "#0d1326", on: "#ffffff", ink: "#0d1326" },
  blanco: { fill: "#ffffff", on: "#0d1326", ink: "#ffffff" }
};
const TAGS = { texto: "p", boton: "button", campo: "div", dibujo: "span", lienzo: "canvas" } as const;
const KEY_NAMES = new Map<string, string>([
  ["ArrowUp", "flecha_arriba"],
  ["ArrowDown", "flecha_abajo"],
  ["ArrowLeft", "flecha_izquierda"],
  ["ArrowRight", "flecha_derecha"],
  [" ", "espacio"],
  ["Enter", "enter"],
  ["Escape", "escape"],
  ["Backspace", "borrar"]
] satisfies [string, (typeof KEYS)[number]][]);
/** Of the window in index.html: where the order puts the left side of every piece. */
const PADDING = 16;
/** What a finger moves without wanting to. */
const TREMBLE = 4;

const EMOJI = /\p{Emoji_Presentation}|\uFE0F/u;

interface Shown {
  view: PieceView;
  node: HTMLElement;
}

export interface PageWindow {
  device: ProgramDevice;
  draw: (view: WindowView) => void;
  /** The program was cut: what is seen stays there, but nobody can use it. */
  halt: () => void;
  close: () => void;
}

export function windowOn(host: HTMLElement, send: (event: WindowEvent) => void): PageWindow {
  const area = document.createElement("div");
  area.className = "window";
  area.tabIndex = 0;
  area.setAttribute("role", "group");
  host.classList.remove("halted");
  host.replaceChildren(area);
  const shown = new Map<string, Shown>();
  /** What the program calls its window. */
  let own = "";
  let press: { id: string; x: number; y: number; moved: boolean } | undefined;

  /** From the corner of the window or, in a Lienzo, from its own. */
  const point = ({ clientX, clientY }: MouseEvent, id: string) => {
    const one = shown.get(id);
    const isCanvas = one?.view.type === "lienzo";
    const corner = (isCanvas ? one!.node : area).getBoundingClientRect();
    return isCanvas
      ? { x: clientX - corner.left, y: clientY - corner.top }
      : { x: clientX - corner.left + area.scrollLeft, y: clientY - corner.top + area.scrollTop };
  };
  const isOn = ({ clientX, clientY }: MouseEvent, node: HTMLElement) => isWithin({ x: clientX, y: clientY }, node.getBoundingClientRect());
  /** The pieces that the finger is around now: getting near happens once. */
  let around = new Set<string>();

  function make({ id, type }: PieceView): HTMLElement {
    const node: HTMLElement = document.createElement(TAGS[type]);
    node.className = `piece ${type}`;
    if (node instanceof HTMLButtonElement) node.type = "button";
    if (type === "texto") node.setAttribute("aria-live", "polite");
    if (type === "lienzo") node.setAttribute("role", "img");
    if (type === "campo") {
      const input = document.createElement("input");
      input.maxLength = MAX_PIECE_TEXT;
      input.autocomplete = "off";
      input.enterKeyHint = "done";
      input.addEventListener("input", () => send({ type: "write", piece: id, value: input.value }));
      node.append(input);
    }
    node.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "touch") send({ type: "near", piece: id, ...point(event, id) });
    });
    node.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      press = { id, x: event.clientX, y: event.clientY, moved: false };
      // A canvas answers when it is pressed, so a line starts where the finger is.
      if (type === "lienzo") send({ type: "touch", piece: id, ...point(event, id) });
    });
    if (type !== "lienzo") {
      node.addEventListener("click", (event) => {
        const byKeyboard = event.detail === 0;
        const wasDragged = press?.id === id && press.moved;
        // It may have run away while it was being pressed.
        if (!byKeyboard && (wasDragged || !isOn(event, node))) return;
        const { left, top, width, height } = node.getBoundingClientRect();
        const where = byKeyboard ? new MouseEvent("click", { clientX: left + width / 2, clientY: top + height / 2 }) : event;
        send({ type: "touch", piece: id, ...point(where, id) });
      });
    }
    return node;
  }

  function update({ node, view }: Shown, before?: PieceView): void {
    const { type, text, value = "", colour, x, y, width, height, marks = [] } = view;
    node.hidden = view.hidden;
    if (type === "campo") {
      const input = node.querySelector("input")!;
      // The grey text goes away when somebody writes, but not what the field is called.
      input.placeholder = text;
      input.setAttribute("aria-label", text || "Campo");
      // Writing the same would move the cursor.
      if (input.value !== value) input.value = value;
    } else if (type === "lienzo") node.setAttribute("aria-label", text || "Lienzo");
    else if (node.textContent !== text) node.textContent = text;
    // With only its x it keeps its place among the others, and moves from there.
    const isInOrder = y === undefined;
    node.classList.toggle("moved", !isInOrder);
    node.style.position = x !== undefined && isInOrder ? "relative" : "";
    node.style.left = x === undefined ? "" : `${isInOrder ? x - PADDING : x}px`;
    node.style.top = y === undefined ? "" : `${y}px`;
    node.style.width = width === undefined ? "" : `${width}px`;
    node.style.height = height === undefined ? "" : `${height}px`;
    if (colour !== before?.colour || (type === "dibujo" && text !== before?.text)) {
      const { fill, on, ink } = colour ? PAINT[colour] : { fill: "", on: "", ink: "" };
      if (type === "boton" || type === "lienzo") node.style.background = fill;
      if (type === "campo") node.querySelector("input")!.style.borderColor = fill;
      else node.style.color = type === "texto" ? ink : type === "dibujo" ? fill : on;
      // White over a clear window would not be seen.
      if (type === "texto" || type === "dibujo") node.style.background = colour === "blanco" ? "#0d1326" : "";
      // An emoji has its own colours: the one that the program chose goes behind it.
      if (type === "dibujo" && EMOJI.test(text)) node.style.background = fill;
    }
    const drawn = before?.marks ?? [];
    const isResized = width !== before?.width || height !== before?.height || view.hidden !== before?.hidden;
    if (type === "lienzo" && (isResized || drawn.length !== marks.length || drawn.at(-1) !== marks.at(-1))) {
      paint(node as HTMLCanvasElement, marks);
    }
  }

  // A finger that lands on a piece touches it; it only gets near the ones around it.
  const approach = (event: PointerEvent) => {
    // A piece that is being dragged goes where the finger goes.
    if (event.pointerType !== "touch" || (press?.moved && press.id !== own)) return;
    const finger = { x: event.clientX, y: event.clientY };
    const near = [...shown].filter(([id, { node }]) => !node.hidden && id !== press?.id && closeBy(finger, node.getBoundingClientRect())).map(([id]) => id);
    const before = around;
    around = new Set(near);
    for (const id of near) if (!before.has(id)) send({ type: "near", piece: id, ...point(event, id) });
  };
  area.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") press = undefined;
    approach(event);
  }, true);
  area.addEventListener("pointermove", approach, true);
  for (const end of ["pointerup", "pointercancel"]) area.addEventListener(end, () => (around = new Set()), true);
  // Where there is no piece, it happens to the window.
  area.addEventListener("pointerenter", (event) => send({ type: "near", piece: own, ...point(event, own) }));
  area.addEventListener("pointerdown", (event) => {
    if (event.target === area && event.button === 0) press = { id: own, x: event.clientX, y: event.clientY, moved: false };
  });
  area.addEventListener("click", (event) => {
    if (event.target === area && !press?.moved) send({ type: "touch", piece: own, ...point(event, own) });
  });
  area.addEventListener("pointermove", (event) => {
    if (!press || event.buttons === 0) return;
    const one = shown.get(press.id);
    // The piece may have left the window while it was being pressed.
    if (!one && press.id !== own) return;
    const node = one?.node ?? area;
    const far = Math.hypot(event.clientX - press.x, event.clientY - press.y);
    if (!press.moved && one?.view.type !== "lienzo" && far <= TREMBLE) return;
    if (!press.moved) node.setPointerCapture(event.pointerId);
    press.moved = true;
    send({ type: "drag", piece: press.id, ...point(event, press.id) });
  });
  area.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    const name = KEY_NAMES.get(event.key);
    const key = name ?? (event.key.length === 1 ? event.key : undefined);
    if (!key) return;
    // What is written in a field is for the field.
    const inField = event.target instanceof HTMLInputElement;
    if (inField && key !== "enter" && key !== "escape") return;
    const inButton = event.target instanceof HTMLButtonElement;
    if (name && !inField && !(inButton && (name === "enter" || name === "espacio"))) event.preventDefault();
    send({ type: "key", key });
  });

  const clock = setInterval(() => send({ type: "second" }), 1_000);
  let size = "";
  const observer = new ResizeObserver(() => {
    const before = size;
    size = `${area.clientWidth}x${area.clientHeight}`;
    if (before === size) return;
    for (const { node, view } of shown.values()) if (view.type === "lienzo") paint(node as HTMLCanvasElement, view.marks!);
    if (before) send({ type: "resize" });
  });
  observer.observe(area);

  return {
    device: {
      now: () => new Date(),
      random: Math.random,
      size: (id) => {
        if (id === undefined) return { width: area.clientWidth, height: area.clientHeight };
        const node = shown.get(id)?.node;
        return node && { width: node.offsetWidth, height: node.offsetHeight };
      },
      position: (id) => {
        const node = shown.get(id)?.node;
        if (!node || node.hidden) return undefined;
        const [piece, corner] = [node.getBoundingClientRect(), area.getBoundingClientRect()];
        return { x: piece.left - corner.left + area.scrollLeft, y: piece.top - corner.top + area.scrollTop };
      }
    },
    draw({ id, open, title, colour, pieces }) {
      own = id;
      area.setAttribute("aria-label", open ? `Ventana: ${title}` : "Ventana cerrada");
      area.classList.toggle("closed", !open);
      area.style.background = colour ? PAINT[colour].fill : "";
      area.style.color = colour ? PAINT[colour].on : "";
      for (const [gone, { node }] of shown) {
        if (pieces.some((view) => view.id === gone)) continue;
        node.remove();
        shown.delete(gone);
      }
      pieces.forEach((view, at) => {
        const before = shown.get(view.id);
        const one = { view, node: before?.node ?? make(view) };
        // Only the ones out of place: moving a piece takes the focus from it.
        if (area.children[at] !== one.node) area.insertBefore(one.node, area.children[at] ?? null);
        shown.set(view.id, one);
        update(one, before?.view);
      });
    },
    halt() {
      area.inert = true;
      host.classList.add("halted");
    },
    close() {
      clearInterval(clock);
      observer.disconnect();
    }
  };
}

/** Draws everything again, as sharp as the screen can. */
function paint(canvas: HTMLCanvasElement, marks: readonly CanvasMark[]): void {
  const { clientWidth, clientHeight } = canvas;
  const context = canvas.getContext("2d")!;
  canvas.width = clientWidth * devicePixelRatio;
  canvas.height = clientHeight * devicePixelRatio;
  context.scale(devicePixelRatio, devicePixelRatio);
  context.lineWidth = 4;
  context.lineCap = "round";
  for (const { x, y, x2 = x, y2 = y, colour } of marks) {
    context.strokeStyle = context.fillStyle = PAINT[colour].fill;
    context.beginPath();
    // A line that goes nowhere is not painted by every browser.
    if (x === x2 && y === y2) {
      context.arc(x, y, context.lineWidth / 2, 0, Math.PI * 2);
      context.fill();
      continue;
    }
    context.moveTo(x, y);
    context.lineTo(x2, y2);
    context.stroke();
  }
}
