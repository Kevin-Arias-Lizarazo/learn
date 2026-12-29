import { describe, expect, it } from "vitest";
import { LESSON_CARD_VISUALS, SCENE_VISUALS, SceneSource } from "@learn/shared";
import { materialNotice } from "../src/logic/material";
import { drawingFor } from "../src/visuals/drawing";
import { SCENES, SCENE_SOURCES } from "../src/visuals/scenes";
import { compileScene } from "../src/visuals/scenes/scene";

const scene = SceneSource.parse({
  label: "Diagrama: una caja nueva",
  draws: ["caja"],
  boxes: { a: [10, 10, 80, 40, "Caja"] },
  beats: [{ caption: "Aparece la caja", ops: [{ op: "show", ids: ["a"] }] }]
});
/** Right shape, but it names a box that does not exist. */
const broken = SceneSource.parse({ ...scene, beats: [{ caption: "x", ops: [{ op: "show", ids: ["b"] }] }] });

describe("scenes that travel as JSON", () => {
  it("passes the scene schema and compiles to the same result after a round trip", () => {
    for (const id of SCENE_VISUALS) {
      const travelled = SceneSource.parse(JSON.parse(JSON.stringify(SCENE_SOURCES[id])));
      expect(compileScene(id, travelled), id).toEqual(compileScene(id, SCENE_SOURCES[id]));
      // Nothing was dropped by the schema.
      expect(JSON.parse(JSON.stringify(travelled)), id).toEqual(JSON.parse(JSON.stringify(SCENE_SOURCES[id])));
    }
  });
});

describe("the drawing of a card", () => {
  it("prefers the scene of the lesson, also over one of the build", () => {
    expect(drawingFor("nuevo", { nuevo: scene })).toMatchObject({ spec: { label: scene.label } });
    expect(drawingFor("stack-lifo", { "stack-lifo": scene })).toMatchObject({ spec: { label: scene.label } });
  });

  it("uses the scene of the build, then a component of the build", () => {
    expect(drawingFor("stack-lifo", {})).toBe(SCENES["stack-lifo"]);
    expect(drawingFor("stack-lifo")).toBe(SCENES["stack-lifo"]);
    expect(drawingFor("counter", {})).toBe("component");
  });

  it("falls back from a broken scene and draws nothing when nobody knows the name", () => {
    expect(drawingFor("stack-lifo", { "stack-lifo": broken })).toBe(SCENES["stack-lifo"]);
    expect(drawingFor("counter", { counter: broken })).toBe("component");
    expect(drawingFor("nuevo", { nuevo: broken })).toBeNull();
    for (const name of ["nuevo", "constructor", "toString", "__proto__"]) expect(drawingFor(name, {}), name).toBeNull();
  });

  it("has a drawing for every name of authored content", () => {
    for (const visual of LESSON_CARD_VISUALS) expect(drawingFor(visual, {}), visual).not.toBeNull();
  });
});

describe("material notice", () => {
  it("offers downloaded material with its notes and asks for a newer app when it is needed", () => {
    expect(materialNotice({ version: "0.12.0", status: "ready", next: { version: "0.13.0", notes: "Más fases" } })).toEqual({
      title: "Hay material nuevo",
      notes: "Más fases",
      action: "Usar ahora"
    });
    expect(materialNotice({ version: "0.12.0", status: "app-too-old" })).toEqual({
      title: "Hay una versión nueva de la app para descargar"
    });
  });

  it("says nothing in any other state", () => {
    for (const status of ["current", "checking", "offline", "failed"] as const) {
      expect(materialNotice({ version: "0.12.0", status }), status).toBeNull();
    }
    expect(materialNotice(null)).toBeNull();
  });
});
