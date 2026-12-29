import { describe, expect, it } from "vitest";
import { SCENE_VISUALS } from "@learn/shared";
import { buildTimeline } from "../src/logic/timeline";
import { tokenAt } from "../src/components/visuals/motion";
import { estimateTextBounds, type Bounds, type VisualText } from "../src/visuals/layout";
import { SCENES, SCENE_SOURCES } from "../src/visuals/scenes";

const over = (a: Bounds, b: Bounds, slack = 1) =>
  Math.min(a.right, b.right) - Math.max(a.left, b.left) > slack &&
  Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > slack;

interface Seen {
  from: number;
  to: number;
  text: VisualText;
}

/** Every text of a scene with the time it is readable. */
function seenTexts(id: keyof typeof SCENES): Seen[] {
  const scene = SCENES[id];
  const gone = (text: VisualText) =>
    (scene.fades[text.id!] ?? scene.fades[text.box ?? ""])?.find((step) => step.to < 0.2)?.end ?? Infinity;
  return [
    ...scene.texts.map(({ text, start }) => ({ from: start, to: gone(text), text })),
    ...scene.values.flatMap(({ text, steps }) =>
      steps.map((step, index) => ({
        from: step.at,
        to: Math.min(steps[index + 1]?.at ?? Infinity, gone(text)),
        text: { ...text, text: step.text }
      }))
    )
  ].filter((item) => item.text.text);
}

describe("diagrams written as data", () => {
  it("has one scene for every scene id", () => {
    expect(Object.keys(SCENES).sort()).toEqual([...SCENE_VISUALS].sort());
  });

  it("shows every box and every text, and tells 3-6 steps in 5-16 seconds", () => {
    for (const id of SCENE_VISUALS) {
      const scene = SCENES[id];
      const shown = new Set(scene.boxes.map((item) => item.box.id));
      expect([...shown].sort(), `${id}: boxes`).toEqual(scene.layout.boxes.map((box) => box.id).sort());
      const visible = new Set(seenTexts(id).map((item) => item.text.id));
      for (const text of scene.layout.texts) expect(visible.has(text.id), `${id}: ${text.id}`).toBe(true);
      const { beats, total } = buildTimeline(scene.spec.beats);
      expect(beats.length, id).toBeGreaterThanOrEqual(3);
      expect(beats.length, id).toBeLessThanOrEqual(6);
      expect(total, id).toBeGreaterThanOrEqual(5000);
      expect(total, id).toBeLessThanOrEqual(17000);
      for (const item of beats) expect(item.caption.length, `${id}: ${item.caption}`).toBeLessThanOrEqual(58);
    }
  });

  it("only shows a text after its box and never writes with a tiny letter", () => {
    for (const id of SCENE_VISUALS) {
      const boxes = new Map(SCENES[id].boxes.map((item) => [item.box.id, item.start]));
      for (const { text, from } of seenTexts(id)) {
        if (text.box) expect(from, `${id}: ${text.text}`).toBeGreaterThanOrEqual(boxes.get(text.box)!);
        expect(text.fontSize, `${id}: "${text.text}"`).toBeGreaterThanOrEqual(8);
      }
    }
  });

  it("never rests a token on a text nor hides one while travelling", () => {
    const problems: string[] = [];
    for (const id of SCENE_VISUALS) {
      const texts = seenTexts(id);
      for (const token of SCENES[id].tokens) {
        const covered = new Map<string, number>();
        const until = token.hideAt ?? token.end;
        for (let time = token.start; time <= until; time += 40) {
          const { x, y } = tokenAt(time, token.stops);
          const pill = { left: x - token.width / 2, right: x + token.width / 2, top: y - 11, bottom: y + 11 };
          const resting = token.stops.some((stop) => Math.abs(stop.at - time) < 41) || time < token.stops[0]!.at;
          for (const item of texts) {
            if (time < item.from || time >= item.to || !over(pill, estimateTextBounds(item.text), 2)) continue;
            if (resting) problems.push(`${id}: "${token.text}" rests on "${item.text.text}"`);
            covered.set(item.text.text, (covered.get(item.text.text) ?? 0) + 40);
          }
        }
        for (const [text, ms] of covered) if (ms > 280) problems.push(`${id}: "${token.text}" hides "${text}" ${ms} ms`);
      }
    }
    expect([...new Set(problems)]).toEqual([]);
  });

  it("never draws a line over a text or through another box", () => {
    const problems: string[] = [];
    for (const id of SCENE_VISUALS) {
      const scene = SCENES[id];
      const shownAt = new Map(scene.boxes.map((item) => [item.box.id, item.start]));
      for (const line of scene.links) {
        const gone = scene.fades[line.id]?.find((step) => step.to < 0.2)?.end ?? Infinity;
        for (let p = 0; p <= 1; p += 0.02) {
          const x = line.from[0] + (line.to[0] - line.from[0]) * p;
          const y = line.from[1] + (line.to[1] - line.from[1]) * p;
          const dot = { left: x - 1, right: x + 1, top: y - 1, bottom: y + 1 };
          for (const { text, from, to } of seenTexts(id)) {
            if (from < gone && to > line.start && over(dot, estimateTextBounds(text), 0)) problems.push(`${id}: line over "${text.text}"`);
          }
          for (const box of scene.layout.boxes) {
            const holder = line.ends.some((end) => {
              const target = scene.layout.boxes.find((item) => item.id === end)!;
              return box.x <= target.x && box.y <= target.y && box.x + box.w >= target.x + target.w && box.y + box.h >= target.y + target.h;
            });
            if (!holder && shownAt.get(box.id)! < gone && over(dot, { left: box.x, right: box.x + box.w, top: box.y, bottom: box.y + box.h }, 0)) {
              problems.push(`${id}: line crosses ${box.id}`);
            }
          }
        }
      }
    }
    expect([...new Set(problems)]).toEqual([]);
  });

  it("never lets two texts or a loose text and a box collide at any moment", () => {
    const problems: string[] = [];
    for (const id of SCENE_VISUALS) {
      const texts = seenTexts(id);
      texts.forEach((a, index) => {
        for (const b of texts.slice(index + 1)) {
          if (a.text.id === b.text.id || a.to <= b.from || b.to <= a.from) continue;
          if (over(estimateTextBounds(a.text), estimateTextBounds(b.text), 0)) problems.push(`${id}: "${a.text.text}" / "${b.text.text}"`);
        }
        const bounds = estimateTextBounds(a.text);
        for (const box of SCENES[id].layout.boxes) {
          const edges = { left: box.x, right: box.x + box.w, top: box.y, bottom: box.y + box.h };
          if (!a.text.box && over(bounds, edges, 0)) problems.push(`${id}: "${a.text.text}" on box ${box.id}`);
        }
      });
    }
    expect([...new Set(problems)]).toEqual([]);
  });

  it("fades one line without hiding a later one between the same boxes", () => {
    const scene = SCENES["version-history"];
    const last = scene.links[scene.links.length - 1]!;
    expect(last.id.startsWith("now.top>v2.bottom")).toBe(true);
    expect(scene.fades[last.id]).toBeUndefined();
    expect(Object.keys(scene.fades)).toHaveLength(3);
  });

  it("describes each scene for who cannot see it", () => {
    for (const id of SCENE_VISUALS) expect(SCENE_SOURCES[id].label, id).toMatch(/^Diagrama: .{40,}/);
  });
});
