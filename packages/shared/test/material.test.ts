import { describe, expect, it } from "vitest";
import {
  compareVersions,
  LatestMaterial,
  LessonCard,
  LessonResponse,
  MaterialPack,
  MaterialVersions,
  Path,
  SceneSource
} from "../src/index.js";

const scene = {
  label: "Diagrama: una caja",
  draws: ["caja"],
  boxes: { a: [10, 10, 80, 40, "Caja", "?n:=1"] },
  shapes: { a: "oval" },
  free: { t: ["Texto", 100, 20], u: ["Otro", 100, 40, 9] },
  note: "Fin",
  beats: [
    {
      caption: "Aparece",
      ops: [
        { op: "show", ids: ["a"], tone: "accent" },
        { op: "together", ops: [{ op: "set", id: "n", text: "2" }, { op: "fade", ids: ["a"], to: 0.3 }] },
        { op: "send", text: "x", path: ["a.right", [200, 40]], keep: true },
        { op: "link", from: "a.right", to: [200, 40], arrow: true }
      ]
    }
  ]
};

function path(visual?: string) {
  return {
    id: "p",
    title: "Camino",
    version: "1.2.0",
    stages: [
      {
        id: "s",
        title: "S",
        description: "d",
        dependsOn: [] as string[],
        topics: [
          {
            id: "t",
            title: "T",
            description: "d",
            lessons: [
              {
                id: "l",
                title: "L",
                summary: "s",
                difficulty: 1,
                cards: [{ title: "c", text: "x", teaches: ["caja"], ...(visual ? { visual } : {}) }],
                exercises: [
                  { kind: "mc", id: "e", prompt: "p", options: ["a", "b"], correctIndex: 0, explanation: "e", concept: "caja", requires: [] as string[] }
                ]
              }
            ]
          }
        ]
      }
    ]
  };
}
const pack = (visual?: string) => ({ format: 1, version: "1.2.0", path: path(visual), scenes: { nuevo: scene } });

const latest = {
  format: 1,
  version: "1.2.0",
  minApp: "0.2.0",
  file: "material-1.2.0.json",
  sha256: "a".repeat(64),
  size: 10,
  images: [{ name: "foto-1.png", sha256: "b".repeat(64), size: 5 }],
  notes: "Nuevo"
};

describe("material pack", () => {
  it("accepts a drawing name the build does not know, while authored content stays strict", () => {
    expect(MaterialPack.parse(pack("nuevo")).path.stages[0]!.topics[0]!.lessons[0]!.cards![0]!.visual).toBe("nuevo");
    expect(Path.safeParse(path("nuevo")).success).toBe(false);
    expect(Path.safeParse(path()).success).toBe(true);
  });

  it("rejects another format, a version that is not the one of its path and a malformed version", () => {
    expect(MaterialPack.safeParse({ ...pack(), format: 2 }).success).toBe(false);
    expect(MaterialPack.safeParse({ ...pack(), version: "1.3.0" }).success).toBe(false);
    expect(MaterialPack.safeParse({ ...pack(), version: "nueva" }).success).toBe(false);
  });

  it("checks the stage graph and the learning order as authored content does", () => {
    const unknownStage = pack();
    unknownStage.path.stages[0]!.dependsOn = ["otra"];
    expect(MaterialPack.safeParse(unknownStage).error?.issues[0]?.message).toContain('Unknown dependency "otra"');
    const early = pack();
    early.path.stages[0]!.topics[0]!.lessons[0]!.exercises[0]!.requires = ["despues"];
    expect(MaterialPack.safeParse(early).error?.issues[0]?.message).toContain('uses concept "despues"');
  });
});

describe("scene source", () => {
  it("accepts every operation and keeps it as it was written", () => {
    expect(SceneSource.parse(scene)).toEqual(scene);
  });

  it("rejects an unknown operation, a box without size and a scene without beats", () => {
    expect(SceneSource.safeParse({ ...scene, beats: [{ caption: "c", ops: [{ op: "spin" }] }] }).success).toBe(false);
    expect(SceneSource.safeParse({ ...scene, boxes: { a: [1, 2, "x"] } }).success).toBe(false);
    expect(SceneSource.safeParse({ ...scene, beats: [] }).success).toBe(false);
  });
});

describe("latest and versions", () => {
  it("validates the published index and the version list", () => {
    expect(LatestMaterial.parse(latest)).toEqual(latest);
    const versions = [{ version: "1.2.0", date: "2026-01-02", notes: "Nuevo", phases: 1 }];
    expect(MaterialVersions.parse(versions)).toEqual(versions);
  });

  it("rejects file and image names that could leave the folder", () => {
    for (const file of ["../material-1.2.0.json", "https://x.test/material-1.2.0.json", "otra.json"]) {
      expect(LatestMaterial.safeParse({ ...latest, file }).success, file).toBe(false);
    }
    for (const name of ["../a.png", "a/b.png", "a.svg", "A.png", "a.png\n", "..png", "a\\b.png"]) {
      const images = [{ ...latest.images[0]!, name }];
      expect(LatestMaterial.safeParse({ ...latest, images }).success, name).toBe(false);
    }
  });

  it("compares versions by number", () => {
    expect(compareVersions("0.10.0", "0.9.9")).toBeGreaterThan(0);
    expect(compareVersions("1.0.0", "1.0.0")).toBe(0);
    expect(compareVersions("0.2.0", "1.0.0")).toBeLessThan(0);
  });
});

describe("card images", () => {
  const card = { title: "c", text: "x", teaches: ["a"] };

  it("allows an image besides or instead of a drawing, with a safe name and a description", () => {
    const image = { name: "arbol-1.webp", alt: "Un árbol" };
    expect(LessonCard.parse({ ...card, image }).image).toEqual(image);
    expect(LessonCard.parse({ ...card, image, visual: "counter" }).image).toEqual(image);
    expect(LessonCard.safeParse({ ...card, image: { name: "../x.png", alt: "x" } }).success).toBe(false);
    expect(LessonCard.safeParse({ ...card, image: { name: "x.png", alt: "" } }).success).toBe(false);
  });

  it("reaches the client with the scenes of the lesson", () => {
    const parsed = LessonResponse.parse({
      lessonId: "l",
      title: "t",
      summary: "s",
      cards: [{ title: "c", text: "x", visual: "nuevo", image: { name: "a.png", alt: "x" } }],
      scenes: { nuevo: scene },
      exercises: []
    });
    expect(parsed.cards![0]).toMatchObject({ visual: "nuevo", image: { name: "a.png" } });
    expect(parsed.scenes).toEqual({ nuevo: scene });
  });
});
