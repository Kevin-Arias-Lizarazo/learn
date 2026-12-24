import { describe, expect, it } from "vitest";
import type {
  LessonProgress,
  PathResponse,
  StageProgress,
  TopicProgress
} from "@learn/shared";
import {
  buildRoadmapGraph,
  buildRoadmapLayout,
  buildIntroSchedule,
  countCrossings,
  detectNewlyUnlocked,
  layoutRoadmap,
  parseRoadmapSeen,
  roadmapAccessibilityLabel,
  roadmapStateLabel,
  serializeRoadmapSeen,
  sheetAction,
  snapshotRoadmapSeen,
  unlockRequirement,
  type RoadmapLayout,
  type RoadmapNode
} from "../src/logic/roadmap";

const EPS = 0.01;

function lesson(id: string, completed = false): LessonProgress {
  return {
    lessonId: id,
    title: id,
    unlocked: true,
    completed,
    skipped: false,
    bestScore: 0,
    totalExercises: 4
  };
}

function topic(id: string, lessons: LessonProgress[]): TopicProgress {
  const completed = lessons.filter((item) => item.completed).length;
  return {
    topicId: id,
    title: id,
    description: id,
    unlocked: true,
    completed: completed === lessons.length && lessons.length > 0,
    completedLessons: completed,
    totalLessons: lessons.length,
    lessons
  };
}

function stage(
  id: string,
  title: string,
  overrides: Partial<StageProgress> = {}
): StageProgress {
  const lessons = overrides.lessons ?? [lesson(`${id}-l1`)];
  const topics = overrides.topics ?? [topic(`${id}-t`, lessons)];
  const completedLessons =
    overrides.completedLessons ?? lessons.filter((item) => item.completed).length;
  return {
    stageId: id,
    title,
    description: `${title}: descripción`,
    dependsOn: [],
    unlocked: true,
    completedLessons,
    totalLessons: lessons.length,
    exam: {
      available: true,
      passed: false,
      questionCount: 40,
      maxMistakes: 8,
      bestPercent: 0,
      openAttempt: false
    },
    topics,
    lessons,
    ...overrides
  };
}

const PLANNED: PathResponse["planned"] = [
  {
    id: "planned-algorithms",
    title: "Bases de algoritmos",
    description: "Qué es un algoritmo.",
    dependsOn: ["stage-pseudocode"]
  },
  {
    id: "planned-data-structures",
    title: "Estructuras de datos",
    description: "Vectores, listas, pilas, colas y mapas.",
    dependsOn: ["planned-algorithms"]
  },
  {
    id: "planned-paradigms",
    title: "Paradigmas de programación",
    description: "Qué es un paradigma.",
    dependsOn: ["stage-pseudocode"]
  },
  {
    id: "planned-oop",
    title: "Programación orientada a objetos",
    description: "Objetos, clases y encapsulamiento.",
    dependsOn: ["planned-paradigms"]
  },
  {
    id: "planned-functional",
    title: "Programación funcional",
    description: "Funciones puras e inmutabilidad.",
    dependsOn: ["planned-paradigms"]
  },
  {
    id: "planned-requirements",
    title: "Requerimientos y procesos",
    description: "Requerimientos, features y mapas de procesos.",
    dependsOn: ["stage-pseudocode"]
  },
  {
    id: "planned-architecture",
    title: "Arquitecturas",
    description: "Capas y modularidad.",
    dependsOn: [
      "planned-data-structures",
      "planned-oop",
      "planned-requirements"
    ]
  },
  {
    id: "planned-patterns",
    title: "Patrones de diseño",
    description: "Soluciones reutilizables.",
    dependsOn: ["planned-architecture"]
  }
];

function realPath(overrides: {
  tgsCompleted?: boolean;
  pseudoCompleted?: boolean;
  titles?: Record<string, string>;
} = {}): PathResponse {
  const tgs = stage("stage-tgs", overrides.titles?.["stage-tgs"] ?? "Sistemas y TGS", {
    unlocked: true,
    completedLessons: overrides.tgsCompleted ? 50 : 0,
    totalLessons: 50,
    lessons: [lesson("tgs-l1", overrides.tgsCompleted ?? false)]
  });
  const pseudo = stage(
    "stage-pseudocode",
    overrides.titles?.["stage-pseudocode"] ?? "Pseudocódigo",
    {
      dependsOn: ["stage-tgs"],
      unlocked: overrides.tgsCompleted ?? false,
      completedLessons: overrides.pseudoCompleted ? 50 : 0,
      totalLessons: 50,
      lessons: [lesson("pseudo-l1", overrides.pseudoCompleted ?? false)]
    }
  );
  const planned = PLANNED.map((item) => ({
    ...item,
    title: overrides.titles?.[item.id] ?? item.title
  }));
  return {
    contentVersion: "0.4.0",
    xp: 0,
    streakDays: 0,
    stages: [tgs, pseudo],
    planned
  };
}

function overlap(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number }
): boolean {
  return (
    Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) > EPS &&
    Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) > EPS
  );
}

function planetRect(node: RoadmapLayout["nodes"][number]) {
  return {
    x: node.cx - node.radius,
    y: node.cy - node.radius,
    width: node.radius * 2,
    height: node.radius * 2
  };
}

function expectNoOverlap(layout: RoadmapLayout, width: number) {
  expect(layout.width).toBeCloseTo(width, 4);
  expect(layout.height).toBeGreaterThan(0);
  for (const node of layout.nodes) {
    expect(Number.isFinite(node.cx)).toBe(true);
    expect(Number.isFinite(node.cy)).toBe(true);
    const planet = planetRect(node);
    for (const rect of [node.cell, node.label, planet]) {
      expect(rect.x).toBeGreaterThanOrEqual(-EPS);
      expect(rect.y).toBeGreaterThanOrEqual(-EPS);
      expect(rect.x + rect.width).toBeLessThanOrEqual(width + EPS);
      expect(rect.y + rect.height).toBeLessThanOrEqual(layout.height + EPS);
    }
    expect(node.label.y).toBeGreaterThanOrEqual(node.cy + node.radius);
    expect(node.labelLines.join(" ").replace(/\s+/g, " ")).toBe(
      node.title.replace(/\s+/g, " ")
    );
  }
  for (const a of layout.nodes) {
    for (const b of layout.nodes) {
      if (a.id !== b.id) {
        expect(overlap(planetRect(a), planetRect(b))).toBe(false);
        expect(overlap(a.label, b.label)).toBe(false);
        expect(overlap(a.label, planetRect(b))).toBe(false);
        expect(overlap(b.label, planetRect(a))).toBe(false);
      }
    }
  }
}

describe("roadmap graph levels and ordering", () => {
  it("computes dependency depth levels for the real graph, including a three-parent node", () => {
    const graph = buildRoadmapGraph(realPath());
    const levels = new Map(graph.nodes.map((node) => [node.id, node.level]));
    expect(levels.get("stage-tgs")).toBe(0);
    expect(levels.get("stage-pseudocode")).toBe(1);
    expect(levels.get("planned-algorithms")).toBe(2);
    expect(levels.get("planned-paradigms")).toBe(2);
    expect(levels.get("planned-requirements")).toBe(2);
    expect(levels.get("planned-data-structures")).toBe(3);
    expect(levels.get("planned-oop")).toBe(3);
    expect(levels.get("planned-functional")).toBe(3);
    expect(levels.get("planned-architecture")).toBe(4);
    expect(levels.get("planned-patterns")).toBe(5);
    const architecture = graph.nodes.find((node) => node.id === "planned-architecture")!;
    expect(architecture.dependsOn).toEqual([
      "planned-data-structures",
      "planned-oop",
      "planned-requirements"
    ]);
  });

  it("orders layers with minimal crossings for the real graph", () => {
    const graph = buildRoadmapGraph(realPath());
    expect(graph.crossings).toBe(0);
    expect(graph.levels[2]).toEqual([
      "planned-algorithms",
      "planned-paradigms",
      "planned-requirements"
    ]);
    expect(graph.levels[3]).toEqual([
      "planned-data-structures",
      "planned-oop",
      "planned-functional"
    ]);
    expect(graph.levels[4]).toEqual(["planned-architecture"]);
    expect(graph.levels[5]).toEqual(["planned-patterns"]);
  });

  it("reduces crossings on a graph that starts out crossed", () => {
    const edges = [
      { from: "a", to: "y" },
      { from: "b", to: "x" }
    ];
    expect(countCrossings([["a", "b"], ["x", "y"]], edges)).toBe(1);
    const path: PathResponse = {
      contentVersion: "0.4.0",
      xp: 0,
      streakDays: 0,
      stages: [
        stage("a", "A"),
        stage("b", "B"),
        stage("x", "X", { dependsOn: ["b"] }),
        stage("y", "Y", { dependsOn: ["a"] })
      ],
      planned: []
    };
    const graph = buildRoadmapGraph(path);
    expect(graph.crossings).toBe(0);
    expect(graph.levels[1]).toEqual(["y", "x"]);
  });

  it("lists nodes in dependency order for accessibility", () => {
    const graph = buildRoadmapGraph(realPath());
    const levels = graph.nodes.map((node) => node.level);
    const sorted = [...levels].sort((a, b) => a - b);
    expect(levels).toEqual(sorted);
    expect(graph.nodes[0]?.id).toBe("stage-tgs");
    expect(graph.nodes[graph.nodes.length - 1]?.id).toBe("planned-patterns");
  });
});

describe("roadmap layout bounds", () => {
  for (const width of [320, 390, 1200]) {
    it(`lays out the real graph without overlaps at ${width}px`, () => {
      const layout = buildRoadmapLayout(realPath(), width);
      expectNoOverlap(layout, width);
      expect(layout.nodes).toHaveLength(10);
    });

    it(`lays out long titles without overlaps at ${width}px`, () => {
      const titles = {
        "stage-tgs": "Sistemas y Teoría General de Sistemas aplicada",
        "stage-pseudocode": "Pseudocódigo y resolución de problemas complejos",
        "planned-data-structures": "Estructuras de datos avanzadas y colecciones",
        "planned-oop": "Programación orientada a objetos y diseño modular",
        "planned-requirements": "Requerimientos, features y mapas de procesos",
        "planned-architecture": "Arquitecturas de software en capas y microservicios",
        "planned-patterns": "Patrones de diseño y soluciones reutilizables"
      };
      const layout = buildRoadmapLayout(realPath({ titles }), width);
      expectNoOverlap(layout, width);
      for (const node of layout.nodes) {
        expect(node.labelLines.length).toBeGreaterThanOrEqual(1);
      }
    });
  }

  it("routes edges with finite cubic lengths and open flags", () => {
    const layout = buildRoadmapLayout(realPath({ tgsCompleted: true }), 390);
    expect(layout.edges.length).toBe(11);
    for (const edge of layout.edges) {
      expect(edge.path.startsWith("M ")).toBe(true);
      expect(edge.length).toBeGreaterThan(0);
      expect(Number.isFinite(edge.length)).toBe(true);
    }
    const pseudoEdge = layout.edges.find(
      (edge) => edge.from === "stage-tgs" && edge.to === "stage-pseudocode"
    )!;
    expect(pseudoEdge.open).toBe(true);
    const plannedEdge = layout.edges.find(
      (edge) => edge.from === "stage-pseudocode" && edge.to === "planned-algorithms"
    )!;
    expect(plannedEdge.open).toBe(false);
  });
});

describe("roadmap states", () => {
  it("marks complete, in progress, available, locked and planned sections", () => {
    const path: PathResponse = {
      contentVersion: "0.4.0",
      xp: 0,
      streakDays: 0,
      stages: [
        stage("done", "Completa", {
          completedLessons: 2,
          totalLessons: 2,
          lessons: [lesson("d1", true), lesson("d2", true)]
        }),
        stage("current", "Actual"),
        stage("open", "Disponible"),
        stage("blocked", "Bloqueada", {
          dependsOn: ["done"],
          unlocked: false
        })
      ],
      planned: [PLANNED[0]!]
    };
    const graph = buildRoadmapGraph(path);
    const state = new Map(graph.nodes.map((node) => [node.id, node.state]));
    expect(state.get("done")).toBe("complete");
    expect(state.get("current")).toBe("in_progress");
    expect(state.get("open")).toBe("available");
    expect(state.get("blocked")).toBe("locked");
    expect(state.get("planned-algorithms")).toBe("planned");
    const current = graph.nodes.find((node) => node.id === "current")!;
    expect(roadmapStateLabel(current.state)).toContain("Estás acá");
    expect(roadmapStateLabel("planned")).toBe("Próximamente");
    expect(roadmapStateLabel("locked")).toBe("Bloqueada");
    expect(roadmapStateLabel("complete")).toBe("Completada");
    expect(roadmapStateLabel("available")).toBe("Disponible");
  });

  it("moves the current marker to pseudocode after systems completes", () => {
    const graph = buildRoadmapGraph(realPath({ tgsCompleted: true }));
    const state = new Map(graph.nodes.map((node) => [node.id, node.state]));
    expect(state.get("stage-tgs")).toBe("complete");
    expect(state.get("stage-pseudocode")).toBe("in_progress");
    expect(state.get("planned-algorithms")).toBe("planned");
  });

  it("labels every state with text and progress, not color alone", () => {
    const graph = buildRoadmapGraph(realPath({ tgsCompleted: true }));
    const pseudo = graph.nodes.find((node) => node.id === "stage-pseudocode")!;
    const label = roadmapAccessibilityLabel(pseudo, graph.nodes);
    expect(label).toContain("Estás acá");
    expect(label).toContain("Pseudocódigo");
    expect(label).toContain("0 de 50");
    expect(label).toContain("%");
    const planned = graph.nodes.find((node) => node.id === "planned-oop")!;
    expect(roadmapAccessibilityLabel(planned, graph.nodes)).toContain("Próximamente");
  });
});

describe("newly unlocked detection", () => {
  it("detects a playable section that unlocked since the previous snapshot", () => {
    const before = buildRoadmapGraph(realPath());
    const after = buildRoadmapGraph(realPath({ tgsCompleted: true }));
    const previous = snapshotRoadmapSeen(before.nodes);
    expect(detectNewlyUnlocked(previous, after.nodes)).toEqual(["stage-pseudocode"]);
  });

  it("returns nothing on the first visit or when nothing changed", () => {
    const graph = buildRoadmapGraph(realPath());
    expect(detectNewlyUnlocked(null, graph.nodes)).toEqual([]);
    const snapshot = snapshotRoadmapSeen(graph.nodes);
    expect(detectNewlyUnlocked(snapshot, graph.nodes)).toEqual([]);
  });

  it("serializes and parses the last seen state safely", () => {
    const graph = buildRoadmapGraph(realPath({ tgsCompleted: true }));
    const raw = serializeRoadmapSeen(graph.nodes);
    const parsed = parseRoadmapSeen(raw);
    expect(parsed).not.toBeNull();
    expect(parsed?.["stage-pseudocode"]).toBe("in_progress");
    expect(parseRoadmapSeen("not json")).toBeNull();
    expect(parseRoadmapSeen(null)).toBeNull();
    expect(parseRoadmapSeen("{}")).toEqual({});
  });
});

describe("roadmap unlock requirement and sheet action", () => {
  it("says what a section needs to open", () => {
    const graph = buildRoadmapGraph(realPath());
    const tgs = graph.nodes.find((node) => node.id === "stage-tgs")!;
    const architecture = graph.nodes.find((node) => node.id === "planned-architecture")!;
    expect(unlockRequirement(tgs, graph.nodes)).toBe("Se abre desde el inicio");
    const text = unlockRequirement(architecture, graph.nodes);
    expect(text).toBe(
      "Se abre al completar Estructuras de datos, Programación orientada a objetos y Requerimientos y procesos"
    );
  });

  it("offers an action for playable, locked and planned sections", () => {
    const graph = buildRoadmapGraph(realPath({ tgsCompleted: true }));
    const pseudo = graph.nodes.find((node) => node.id === "stage-pseudocode")!;
    expect(sheetAction(pseudo, graph.nodes)).toEqual({
      label: "Ir a la sección",
      targetStageId: "stage-pseudocode"
    });
    const planned = graph.nodes.find((node) => node.id === "planned-algorithms")!;
    expect(sheetAction(planned, graph.nodes)).toEqual({
      label: "Ir a la sección actual",
      targetStageId: "stage-pseudocode"
    });
    const lockedGraph = buildRoadmapGraph(realPath());
    const lockedPseudo = lockedGraph.nodes.find((node) => node.id === "stage-pseudocode")!;
    expect(sheetAction(lockedPseudo, lockedGraph.nodes)).toEqual({
      label: "Ir a la sección que la desbloquea",
      targetStageId: "stage-tgs"
    });
  });
});

describe("roadmap intro schedule", () => {
  it("draws routes in dependency order within the 2-3 second budget", () => {
    const graph = buildRoadmapGraph(realPath());
    const schedule = buildIntroSchedule(graph);
    expect(schedule.totalMs).toBeGreaterThanOrEqual(2000);
    expect(schedule.totalMs).toBeLessThanOrEqual(3000);
    const edgeSteps = schedule.steps.filter((step) => step.kind === "edge");
    expect(edgeSteps).toHaveLength(graph.edges.length);
    const levels = new Map(graph.nodes.map((node) => [node.id, node.level]));
    const delaysByTarget = edgeSteps
      .map((step) => {
        const edge = graph.edges.find((item) => item.id === step.id)!;
        return { level: levels.get(edge.to)!, delay: step.delay };
      })
      .sort((a, b) => a.delay - b.delay);
    for (let i = 1; i < delaysByTarget.length; i += 1) {
      expect(delaysByTarget[i]!.level).toBeGreaterThanOrEqual(
        delaysByTarget[i - 1]!.level
      );
    }
  });
});

describe("roadmap robustness", () => {
  it("does not crash on cycles, unknown dependencies or self dependencies", () => {
    const path: PathResponse = {
      contentVersion: "0.4.0",
      xp: 0,
      streakDays: 0,
      stages: [
        stage("a", "Ciclo A", { dependsOn: ["b"] }),
        stage("b", "Ciclo B", { dependsOn: ["a"] }),
        stage("c", "Huérfana", { dependsOn: ["missing", "c"] })
      ],
      planned: []
    };
    const graph = buildRoadmapGraph(path);
    expect(graph.nodes).toHaveLength(3);
    for (const node of graph.nodes) {
      expect(Number.isFinite(node.level)).toBe(true);
      expect(node.level).toBeGreaterThanOrEqual(0);
      expect(node.dependsOn).not.toContain("missing");
      expect(node.dependsOn).not.toContain(node.id);
    }
    const layout = layoutRoadmap(graph, 320);
    expectNoOverlap(layout, 320);
    const schedule = buildIntroSchedule(graph);
    expect(Number.isFinite(schedule.totalMs)).toBe(true);
  });
});
