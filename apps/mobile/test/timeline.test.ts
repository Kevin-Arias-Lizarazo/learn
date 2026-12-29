import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { LESSON_CARD_VISUALS, SCENE_VISUALS } from "@learn/shared";
import {
  activeBeat,
  ambientStrength,
  beatIndexAt,
  beatProgressAt,
  buildTimeline,
  segment
} from "../src/logic/timeline";
import { VISUAL_SPECS } from "../src/visuals/specs";

const ALGORITHM_VISUALS = [
  "list-boxes",
  "list-traverse",
  "list-maximum",
  "linear-search",
  "binary-search",
  "selection-sort",
  "bubble-sort",
  "insertion-sort",
  "growth-curves",
  "step-counter",
  "recursion-stack",
  "divide-conquer",
  "test-cases",
  "algorithm-properties"
] as const satisfies readonly (typeof LESSON_CARD_VISUALS)[number][];

describe("timeline helper", () => {
  const timeline = buildTimeline([
    { caption: "uno", duration: 1000, sfx: "travel" },
    { caption: "dos", duration: 2000 },
    { caption: "tres", duration: 1500, sfx: "arrive" }
  ]);

  it("builds contiguous beat ranges and a total duration", () => {
    expect(timeline.total).toBe(4500);
    expect(timeline.beats).toEqual([
      { index: 0, start: 0, end: 1000, duration: 1000, caption: "uno", sfx: "travel" },
      { index: 1, start: 1000, end: 3000, duration: 2000, caption: "dos", sfx: undefined },
      { index: 2, start: 3000, end: 4500, duration: 1500, caption: "tres", sfx: "arrive" }
    ]);
  });

  it("finds the active beat clamped at both ends", () => {
    expect(beatIndexAt(-500, timeline)).toBe(0);
    expect(beatIndexAt(0, timeline)).toBe(0);
    expect(beatIndexAt(999, timeline)).toBe(0);
    expect(beatIndexAt(1000, timeline)).toBe(1);
    expect(beatIndexAt(2999, timeline)).toBe(1);
    expect(beatIndexAt(3000, timeline)).toBe(2);
    expect(beatIndexAt(99999, timeline)).toBe(2);
    expect(activeBeat(3200, timeline).caption).toBe("tres");
  });

  it("computes beat progress and arbitrary segments clamped to 0..1", () => {
    expect(beatProgressAt(500, timeline, 0)).toBeCloseTo(0.5);
    expect(beatProgressAt(2000, timeline, 1)).toBeCloseTo(0.5);
    expect(beatProgressAt(0, timeline, 2)).toBe(0);
    expect(beatProgressAt(5000, timeline, 2)).toBe(1);
    expect(segment(150, 100, 200)).toBeCloseTo(0.5);
    expect(segment(0, 100, 200)).toBe(0);
    expect(segment(999, 100, 200)).toBe(1);
    expect(segment(150, 100, 100)).toBe(1);
  });

  it("keeps the diagram static until the story ends, then ambient ramps in", () => {
    expect(ambientStrength(0, timeline)).toBe(0);
    expect(ambientStrength(3000, timeline)).toBe(0);
    expect(ambientStrength(3999, timeline)).toBe(0);
    expect(ambientStrength(4500, timeline)).toBe(1);
    expect(ambientStrength(5000, timeline)).toBe(1);
    expect(ambientStrength(4250, timeline, 500)).toBeCloseTo(0.5);
  });
});

describe("visual implementation registry", () => {
  it("maps every LESSON_CARD_VISUAL to a component in LessonVisual.tsx", () => {
    const source = readFileSync(
      join(__dirname, "..", "src", "components", "visuals", "LessonVisual.tsx"),
      "utf8"
    );
    // Scenes share one component; the rest have their own.
    expect(source).toContain("<SceneVisual scene=");
    for (const id of LESSON_CARD_VISUALS) {
      if (SCENE_VISUALS.some((scene) => scene === id)) continue;
      expect(source, id).toContain(id);
    }
  });
});

describe("visual source hygiene", () => {
  const dir = join(__dirname, "..", "src", "components", "visuals");
  const files = readdirSync(dir).filter((file) => file.endsWith(".tsx"));

  it("uses svgFontFamily in every SVG text element", () => {
    for (const file of files) {
      const source = readFileSync(join(dir, file), "utf8");
      const tags = source.match(/<(?:SvgText|AnimatedText)\b[\s\S]*?>/g) ?? [];
      for (const tag of tags) {
        expect(tag, `${file}: ${tag.slice(0, 60)}`).toContain(
          "fontFamily={svgFontFamily}"
        );
      }
    }
  });

  it("has no hand-typed reveal dash arrays", () => {
    for (const file of files) {
      const source = readFileSync(join(dir, file), "utf8");
      expect(source, file).not.toMatch(/strokeDasharray="\d+(?:\.\d+)? \d+(?:\.\d+)?"/);
    }
  });
});

describe("visual specs cover every shared visual with a staged story", () => {
  it("has an entry for every LESSON_CARD_VISUAL and no extras", () => {
    const specIds = Object.keys(VISUAL_SPECS).sort();
    expect(specIds).toEqual([...LESSON_CARD_VISUALS].sort());
    for (const id of LESSON_CARD_VISUALS) {
      expect(VISUAL_SPECS[id].id).toBe(id);
      expect(VISUAL_SPECS[id].label.trim().length).toBeGreaterThan(10);
    }
  });

  it("gives each visual 3-5 beats, a 5-9 second story and a caption per beat", () => {
    for (const id of LESSON_CARD_VISUALS) {
      const spec = VISUAL_SPECS[id];
      expect(spec.beats.length, id).toBeGreaterThanOrEqual(3);
      expect(spec.beats.length, id).toBeLessThanOrEqual(5);
      const timeline = buildTimeline(spec.beats);
      expect(timeline.total, id).toBeGreaterThanOrEqual(5000);
      expect(timeline.total, id).toBeLessThanOrEqual(SCENE_VISUALS.some((scene) => scene === id) ? 17000 : 9000);
      for (const beat of spec.beats) {
        expect(beat.duration, id).toBeGreaterThanOrEqual(900);
        expect(beat.caption.trim().length, id).toBeGreaterThan(8);
        expect(beat.caption.trim().split(/\s+/).length, id).toBeLessThanOrEqual(12);
        if (beat.sfx) {
          expect([
            "travel",
            "process",
            "arrive",
            "drop",
            "branch",
            "tick",
            "unlock"
          ]).toContain(beat.sfx);
        }
      }
    }
  });
});


describe("algorithms section visual specs", () => {
  it("gives each algorithm visual 4-6 beats, 7-10 seconds and Spanish captions", () => {
    for (const id of ALGORITHM_VISUALS) {
      const spec = VISUAL_SPECS[id];
      expect(spec.beats.length, id).toBeGreaterThanOrEqual(4);
      expect(spec.beats.length, id).toBeLessThanOrEqual(6);
      const timeline = buildTimeline(spec.beats);
      expect(timeline.total, id).toBeGreaterThanOrEqual(7000);
      expect(timeline.total, id).toBeLessThanOrEqual(10000);
      expect(spec.label.trim().length, id).toBeGreaterThan(20);
      for (const beat of spec.beats) {
        expect(beat.caption.trim().split(/\s+/).length, `${id}: ${beat.caption}`).toBeLessThanOrEqual(12);
        expect(beat.caption.trim().length, id).toBeGreaterThan(8);
      }
    }
  });
});
