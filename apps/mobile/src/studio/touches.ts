import type { KEYS, PieceView, WindowEvent } from "@learn/shared";

/**
 * What a finger, a mouse or a keyboard does over the window of a program, said
 * as the events of the engine. Nothing here knows how a piece is drawn.
 */

/** From the corner of the window, also of the part that is scrolled away. */
export interface Point {
  x: number;
  y: number;
}

export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** A piece that is seen and where it is. */
export interface Target {
  id: string;
  type: PieceView["type"];
  box: Box;
  /** Where one writes in a Campo; the rest of it is its label. */
  field?: Box;
}

interface Stage {
  /** What the program calls its window. */
  window: () => string;
  /** In the order they are painted: the last one is on top. */
  pieces: () => Target[];
  send: (event: WindowEvent) => void;
  now: () => number;
}

/** How near a finger is near, in pixels. */
const NEAR = 40;
/** What a hand moves without wanting to. */
const TREMBLE = { finger: 10, mouse: 4 };
/** The least that a finger can touch. */
const FINGER = 44;
/** A browser says "click" this soon after a touch, at most. */
const CLICK_MS = 400;

export const isIn = ({ x, y }: Point, { left, top, width, height }: Box, across = 0, down = across) =>
  x >= left - across && x <= left + width + across && y >= top - down && y <= top + height + down;
/** The same, with room for a finger around a small piece. */
const isTouched = (point: Point, box: Box, isFinger: boolean) =>
  isIn(point, box, ...(isFinger ? ([(FINGER - box.width) / 2, (FINGER - box.height) / 2] as const).map((room) => Math.max(0, room)) : []));

export function createTouches({ window, pieces, send, now }: Stage) {
  /** What each finger is pressing; the mouse is the finger 0. */
  const presses = new Map<number, { id: string; type?: Target["type"]; from: Point; last: Point; isFinger: boolean; moved: boolean }>();
  let endedAt = -Infinity;

  const tell = (type: "touch" | "near" | "drag", { x, y }: Point, target?: Target) => {
    // On a Lienzo it counts from its own corner.
    const corner = target?.type === "lienzo" ? target.box : { left: 0, top: 0 };
    send({ type, piece: target?.id ?? window(), x: x - corner.left, y: y - corner.top });
  };
  const find = (id: string) => pieces().find((one) => one.id === id);

  return {
    /** False when it is not for the window: writing in a field, or a second finger over a canvas. */
    start(point: Point, isFinger: boolean, finger = 0): boolean {
      const all = pieces();
      if (isFinger) {
        tell("near", point);
        for (const one of all) if (isIn(point, one.box, NEAR)) tell("near", point, one);
      }
      const onTop = [...all].reverse();
      const target =
        onTop.find(({ box }) => isIn(point, box)) ?? onTop.find(({ box }) => isTouched(point, box, isFinger));
      if (target?.field && isIn(point, target.field)) return false;
      if (target?.type === "lienzo" && [...presses.values()].some(({ id }) => id === target.id)) return false;
      presses.set(finger, { id: target?.id ?? window(), type: target?.type, from: point, last: point, isFinger, moved: false });
      // A canvas answers when it is pressed, so a line starts where the finger is.
      if (target?.type === "lienzo") tell("touch", point, target);
      return true;
    },
    move(point: Point, finger = 0): void {
      const press = presses.get(finger);
      // A phone tells about all the fingers when one of them moves.
      if (!press || (press.last.x === point.x && press.last.y === point.y)) return;
      press.last = point;
      const { id, type, from, isFinger } = press;
      const far = Math.hypot(point.x - from.x, point.y - from.y);
      if (!press.moved && type !== "lienzo" && far <= TREMBLE[isFinger ? "finger" : "mouse"]) return;
      press.moved = true;
      const target = type && find(id);
      // The piece may have left the window while it was being pressed.
      if (!type || target) tell("drag", point, target);
    },
    /** The piece that was touched, if any. */
    end(point: Point, finger = 0): string | undefined {
      const ended = presses.get(finger);
      presses.delete(finger);
      endedAt = now();
      if (!ended || ended.moved || ended.type === "lienzo") return undefined;
      if (!ended.type) return tell("touch", point), undefined;
      const target = find(ended.id);
      // It may have run away while it was being pressed.
      if (!target || !isTouched(point, target.box, ended.isFinger)) return undefined;
      tell("touch", point, target);
      return target.id;
    },
    /** The system took the fingers away. */
    cancel(): void {
      presses.clear();
    },
    /** The pieces that are being pressed. */
    holds: () => [...presses.values()].flatMap(({ id, type }) => (type ? [id] : [])),
    /** The pointer of a mouse is over it. */
    over(id: string, point: Point): void {
      if (presses.size === 0) tell("near", point, find(id));
    },
    /** Pressed with a keyboard or a screen reader or, with a point, in the field of a Campo. */
    press(id: string, point?: Point): void {
      const target = find(id);
      if (point && target) return tell("touch", point, target);
      if (!target || now() - endedAt < CLICK_MS) return;
      const { left, top, width, height } = target.box;
      tell("touch", { x: left + width / 2, y: top + height / 2 }, target);
    }
  };
}

const KEY_NAMES: ReadonlyMap<string, (typeof KEYS)[number]> = new Map([
  ["ArrowUp", "flecha_arriba"],
  ["ArrowDown", "flecha_abajo"],
  ["ArrowLeft", "flecha_izquierda"],
  ["ArrowRight", "flecha_derecha"],
  [" ", "espacio"],
  ["Enter", "enter"],
  ["Escape", "escape"],
  ["Backspace", "borrar"]
]);

interface Pressed {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
}

/** The key for the program; `taken` when the page must not do anything else with it. */
export function keyOf(
  { key, ctrlKey, metaKey, altKey }: Pressed,
  focus: "field" | "button" | "window"
): { key: string; taken: boolean } | undefined {
  if (ctrlKey || metaKey || altKey) return undefined;
  const name = KEY_NAMES.get(key);
  const said = name ?? (key.length === 1 ? key : undefined);
  if (!said) return undefined;
  if (focus === "field") return name === "enter" || name === "escape" ? { key: name, taken: false } : undefined;
  const presses = focus === "button" && (name === "enter" || name === "espacio");
  return { key: said, taken: name !== undefined && !presses };
}
