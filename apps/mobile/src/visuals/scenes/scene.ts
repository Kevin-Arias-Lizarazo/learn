import type { LessonCardVisual } from "@learn/shared";
import type { TimelineBeatInput } from "../../logic/timeline";
import type { VisualBox, VisualLayout, VisualText } from "../layout";
import type { VisualSpec } from "../specs";

/**
 * A diagram written as data: boxes with their texts and, beat by beat, what
 * appears, travels and changes. Operations of a beat run one after another, so
 * the cause always comes before its effect; `together` runs them at once.
 * `compileScene` turns it into the same layout and timeline as every diagram.
 */
export type Tone = "accent" | "warning" | "success" | "danger" | "primaryBright" | "textMuted";

/** `box.left`, `box.right`, `box.top`, `box.bottom`, `box.center` or a point. */
export type Anchor = string | readonly [number, number];

export type SceneOp =
  | { op: "show"; ids: string[]; tone?: Tone }
  | { op: "write"; ids: string[]; tone?: Tone }
  | { op: "set"; id: string; text: string; tone?: Tone }
  | { op: "send"; text: string; path: Anchor[]; tone?: Tone; keep?: boolean }
  | { op: "link"; from: Anchor; to: Anchor; tone?: Tone; arrow: boolean }
  | { op: "light"; ids: string[]; tone?: Tone; keep?: boolean }
  | { op: "fade"; ids: string[]; to: number }
  | { op: "together"; ops: SceneOp[] };

export interface SceneBeat {
  caption: string;
  ops: SceneOp[];
}

/**
 * Box: x, y, width, height and its lines, spread from top to bottom.
 * A line `name:=text` can be changed with `set`; `?` at the front keeps it
 * hidden until `write`; the rest appear with their box.
 */
export type SceneBox = readonly [number, number, number, number, ...string[]];

export type SceneShape = "oval" | "diamond";

export interface Scene {
  /** What a person who cannot see the diagram needs to know. */
  label: string;
  /** Concepts a card must have taught before this diagram is shown. */
  draws: readonly string[];
  boxes: Record<string, SceneBox>;
  /** Boxes with another outline; the rest are rounded rectangles. */
  shapes?: Record<string, SceneShape>;
  /** Texts outside every box: text, x, y and size. Always shown with `write`. */
  free?: Record<string, readonly [string, number, number, number?]>;
  /** Closing sentence under the drawing; it appears in the last beat. */
  note?: string;
  beats: readonly SceneBeat[];
}

const words = (ids: string) => ids.split(" ").filter(Boolean);
export const beat = (caption: string, ...ops: SceneOp[]): SceneBeat => ({ caption, ops });
/** Boxes appear one after another, with their texts. */
export const show = (ids: string, tone?: Tone): SceneOp => ({ op: "show", ids: words(ids), tone });
/** Texts that were waiting appear. */
export const write = (ids: string, tone?: Tone): SceneOp => ({ op: "write", ids: words(ids), tone });
/** A value changes in its place; an empty text removes it. */
export const set = (id: string, text: string, tone?: Tone): SceneOp => ({ op: "set", id, text, tone });
/** A labelled pill travels from one place to the next ones. */
export const send = (text: string, path: Anchor[], tone?: Tone, keep?: boolean): SceneOp => ({ op: "send", text, path, tone, keep });
export const link = (from: Anchor, to: Anchor, tone?: Tone, arrow = true): SceneOp => ({ op: "link", from, to, tone, arrow });
/** Boxes light up for a moment. */
export const light = (ids: string, tone?: Tone): SceneOp => ({ op: "light", ids: words(ids), tone });
/** Boxes stay outlined until the end. */
export const keep = (ids: string, tone: Tone = "success"): SceneOp => ({ op: "light", ids: words(ids), tone, keep: true });
/** Boxes with their texts, texts or links (`a.right>b.left`) fade to an opacity and stay there. */
export const fade = (ids: string, to = 0.25): SceneOp => ({ op: "fade", ids: words(ids), to });
export const together = (...ops: SceneOp[]): SceneOp => ({ op: "together", ops });
/** Boxes of one size in a row: ids are the prefix plus 1, 2, 3... */
export function row(prefix: string, [x, y, w, h, gap]: readonly [number, number, number, number, number], texts: readonly (string | string[])[]): Record<string, SceneBox> {
  return Object.fromEntries(texts.map((text, index) => [`${prefix}${index + 1}`, [x + index * (w + gap), y, w, h, ...[text].flat()] as unknown as SceneBox]));
}

export const TIMES = { box: 450, stagger: 170, text: 300, rest: 260, leg: 800, link: 450, value: 260, light: 900, fade: 400 } as const;

export interface Timed {
  start: number;
  end: number;
  tone?: Tone;
}
export interface CompiledScene {
  layout: VisualLayout;
  spec: VisualSpec;
  boxes: (Timed & { box: VisualBox; shape?: SceneShape })[];
  texts: (Timed & { text: VisualText })[];
  values: { text: VisualText; steps: { at: number; text: string; tone?: Tone }[] }[];
  tokens: (Timed & { text: string; width: number; hideAt?: number; stops: { at: number; x: number; y: number }[] })[];
  links: (Timed & { from: readonly [number, number]; to: readonly [number, number]; arrow: boolean; ends: string[]; id: string })[];
  lights: (Timed & { box: VisualBox; keep: boolean })[];
  /** Opacity of a box and its texts over time. */
  fades: Record<string, { start: number; end: number; to: number }[]>;
}

export const tokenWidth = (text: string) => Math.max(26, Math.round(text.length * 6.4 + 14));
const TOKEN_HALF = 11;

function fittingSize(text: string, width: number, wanted: number): number {
  return Math.min(wanted, Math.floor(((width - 6) / (Math.max(1, text.length) * 0.66)) * 2) / 2);
}

export function compileScene(id: LessonCardVisual, scene: Scene): CompiledScene {
  const boxes = new Map<string, VisualBox>();
  const texts = new Map<string, VisualText & { late: boolean }>();
  for (const [boxId, [x, y, w, h, ...lines]] of Object.entries(scene.boxes)) {
    boxes.set(boxId, { id: boxId, x, y, w, h });
    const step = Math.min(17, (h - 6) / Math.max(1, lines.length));
    lines.forEach((raw, index) => {
      const late = raw.startsWith("?");
      const parts = /^(\w+):=(.*)$/s.exec(late ? raw.slice(1) : raw);
      const text = parts ? parts[2]! : late ? raw.slice(1) : raw;
      const wanted = index === 0 && lines.length > 1 ? 11.5 : 11;
      const fontSize = fittingSize(text, w, Math.min(wanted, step * 0.82));
      texts.set(parts?.[1] ?? `${boxId}.${index + 1}`, {
        id: parts?.[1] ?? `${boxId}.${index + 1}`,
        text,
        x: x + w / 2,
        y: y + h / 2 + (index - (lines.length - 1) / 2) * step + fontSize * 0.35,
        fontSize,
        anchor: "middle",
        box: boxId,
        late
      });
    });
  }
  const free = { ...scene.free, ...(scene.note ? { note: [scene.note, 160, 183, 10] as const } : {}) };
  for (const [textId, [text, x, y, fontSize = 10]] of Object.entries(free)) {
    texts.set(textId, { id: textId, text, x, y, fontSize, anchor: "middle", late: true });
  }
  const boxOf = (boxId: string) => boxes.get(boxId) ?? fail(`${id}: no box ${boxId}`);
  const textOf = (textId: string) => texts.get(textId) ?? fail(`${id}: no text ${textId}`);

  /** Point next to a side; `out` and `up` leave room for what goes there. */
  const point = (anchor: Anchor, out: number, up: number): readonly [number, number] => {
    if (typeof anchor !== "string") return anchor;
    const [boxId, side] = anchor.split(".") as [string, string];
    const box = boxOf(boxId);
    const [cx, cy] = [box.x + box.w / 2, box.y + box.h / 2];
    if (side === "left") return [box.x - out, cy];
    if (side === "right") return [box.x + box.w + out, cy];
    if (side === "top") return [cx, box.y - up];
    if (side === "bottom") return [cx, box.y + box.h + up];
    return side === "center" ? [cx, cy] : fail(`${id}: no side ${anchor}`);
  };

  const result: CompiledScene = {
    layout: { boxes: [], texts: [] },
    spec: { id, label: scene.label, beats: [] },
    boxes: [],
    texts: [],
    values: [],
    tokens: [],
    links: [],
    lights: [],
    fades: {}
  };
  const changing = new Map<string, CompiledScene["values"][number]>();
  const valueOf = (textId: string) => {
    const known = changing.get(textId);
    if (known) return known;
    const made = { text: textOf(textId), steps: [] };
    changing.set(textId, made);
    return made;
  };
  const everSet = new Set<string>();
  const collect = (ops: readonly SceneOp[]): void =>
    ops.forEach((item) => (item.op === "together" ? collect(item.ops) : item.op === "set" && everSet.add(item.id)));
  scene.beats.forEach((item) => collect(item.ops));

  const appear = (textId: string, start: number, tone?: Tone) => {
    const text = textOf(textId);
    if (everSet.has(textId)) {
      if (text.text) valueOf(textId).steps.push({ at: start, text: text.text, tone });
    } else if (text.text) result.texts.push({ text, start, end: start + TIMES.text, tone });
  };

  /** Runs one operation and returns when the next one may start and when it is over. */
  const run = (item: SceneOp, start: number): { next: number; over: number } => {
    switch (item.op) {
      case "show": {
        let over = start;
        item.ids.forEach((boxId, index) => {
          const from = start + index * TIMES.stagger;
          result.boxes.push({ box: boxOf(boxId), shape: scene.shapes?.[boxId], start: from, end: from + TIMES.box, tone: item.tone });
          over = from + TIMES.box;
          [...texts.values()]
            .filter((text) => text.box === boxId && !text.late)
            .forEach((text, line) => {
              appear(text.id!, from + 250 + line * 130);
              over = Math.max(over, from + 250 + line * 130 + TIMES.text);
            });
        });
        return { next: over, over };
      }
      case "write":
        item.ids.forEach((textId, index) => appear(textId, start + index * TIMES.stagger, item.tone));
        return { next: start + (item.ids.length - 1) * TIMES.stagger + TIMES.text, over: start + (item.ids.length - 1) * TIMES.stagger + TIMES.text };
      case "set":
        valueOf(item.id).steps.push({ at: start, text: item.text, tone: item.tone });
        return { next: start + TIMES.value, over: start + TIMES.value };
      case "send": {
        const width = tokenWidth(item.text);
        const stops: CompiledScene["tokens"][number]["stops"] = [];
        let time = start + TIMES.rest;
        item.path.forEach((anchor, index) => {
          const [x, y] = point(anchor, width / 2 + 3, TOKEN_HALF + 3);
          const inside = (value: number, half: number, limit: number) => Math.min(limit - half - 2, Math.max(half + 2, value));
          if (index > 0) time += TIMES.leg;
          stops.push({ at: time, x: inside(x, width / 2, 320), y: inside(y, TOKEN_HALF, 190) });
        });
        result.tokens.push({ text: item.text, width, stops, start, end: time, hideAt: item.keep ? undefined : time - 40, tone: item.tone });
        return { next: time, over: time + (item.keep ? 0 : 180) };
      }
      case "link":
        result.links.push({
          id: `${item.from}>${item.to}#${result.links.length}`,
          from: point(item.from, 4, 4),
          to: point(item.to, 4, 4),
          arrow: item.arrow,
          ends: [item.from, item.to].flatMap((anchor) => (typeof anchor === "string" ? [anchor.split(".")[0]!] : [])),
          start,
          end: start + TIMES.link,
          tone: item.tone
        });
        return { next: start + TIMES.link, over: start + TIMES.link + 80 };
      case "light":
        item.ids.forEach((boxId) => result.lights.push({ box: boxOf(boxId), start, end: start + (item.keep ? 350 : TIMES.light), tone: item.tone, keep: Boolean(item.keep) }));
        return { next: start + 350, over: start + (item.keep ? 350 : TIMES.light) };
      case "fade":
        item.ids.forEach((target) => {
          // The same two boxes can be joined twice: only the last line fades.
          const line = result.links.filter((item) => item.id.startsWith(`${target}#`)).pop();
          if (!boxes.has(target) && !line) textOf(target);
          (result.fades[line?.id ?? target] ??= []).push({ start, end: start + TIMES.fade, to: item.to });
        });
        return { next: start + TIMES.fade, over: start + TIMES.fade };
      case "together": {
        const ends = item.ops.map((inner) => run(inner, start));
        return { next: Math.max(...ends.map((end) => end.next)), over: Math.max(...ends.map((end) => end.over)) };
      }
    }
  };

  let start = 0;
  const beats: TimelineBeatInput[] = scene.beats.map((item, index) => {
    const last = index === scene.beats.length - 1;
    let time = start + 80;
    let over = time;
    for (const step of item.ops) {
      const done = run(step, time);
      time = done.next;
      over = Math.max(over, done.over);
    }
    if (last && scene.note) {
      appear("note", start + 250, "textMuted");
      over = Math.max(over, start + 550);
    }
    const duration = Math.round(Math.max(over - start + 420, 900 + item.caption.length * 22));
    start += duration;
    const travels = JSON.stringify(item.ops).includes('"op":"send"');
    return { caption: item.caption, duration, sfx: index === 0 ? "drop" : last ? "arrive" : travels ? "travel" : "process" };
  });

  // Big boxes go behind the small ones, whatever the order in which they appear.
  result.boxes.sort((a, b) => b.box.w * b.box.h - a.box.w * a.box.h);
  result.values = [...changing.values()];
  const extra = result.tokens.map((token) => token.text);
  const finals: VisualText[] = [];
  for (const { late: _late, ...text } of texts.values()) {
    const steps = changing.get(text.id!)?.steps;
    if (!steps) {
      if (text.text) finals.push(text);
      continue;
    }
    extra.push(...steps.slice(0, -1).map((step) => step.text).filter(Boolean));
    const box = text.box ? boxOf(text.box) : undefined;
    // Every value a place shows has to fit in it, not only the last one.
    const longest = steps.reduce((longer, step) => (step.text.length > longer.length ? step.text : longer), "");
    if (box) text.fontSize = fittingSize(longest, box.w, texts.get(text.id!)!.text ? text.fontSize : Math.min(11, (box.h - 6) * 0.82));
    texts.get(text.id!)!.fontSize = text.fontSize;
    const final = steps[steps.length - 1]!.text;
    if (final) finals.push({ ...text, text: final });
  }
  result.layout = { boxes: [...boxes.values()], texts: finals, ...(extra.length ? { extraTexts: [...new Set(extra)] } : {}) };
  result.spec = { id, label: scene.label, beats };
  return result;
}

function fail(message: string): never {
  throw new Error(message);
}
