import { Path } from "@learn/shared";
import { stageTGS } from "./stage1-tgs.js";
import { stagePseudocode } from "./stage2-pseudocode.js";
import { stage2 } from "./stage2-data-structures.js";
import { stage3 } from "./stage3-algorithms.js";

export const CONTENT_VERSION = "0.2.0";

/**
 * The learning path: single route from systems thinking to architecture.
 * Stages are authored data validated against the shared Zod schema, so a
 * content mistake fails loudly at load time instead of in the app.
 */
export const LEARN_PATH = Path.parse({
  id: "learn-path",
  title: "Camino de algoritmia y desarrollo",
  version: CONTENT_VERSION,
  stages: [stageTGS, stagePseudocode, stage2, stage3]
});

/**
 * Roadmap: planned stages that are not built yet. Shown in the roadmap
 * screen as locked future steps so learners see where the path goes.
 */
export const PLANNED_STAGES: Array<{ id: string; title: string; description: string; dependsOn: string[] }> = [
  {
    id: "planned-algorithms-real",
    title: "Algoritmos avanzados",
    description: "Recursión, grafos, programación dinámica.",
    dependsOn: ["stage-3"]
  },
  {
    id: "planned-paradigms",
    title: "Paradigmas de programación",
    description: "Qué es un paradigma: imperativo, declarativo y sus familias.",
    dependsOn: ["stage-2", "planned-algorithms-real"]
  },
  {
    id: "planned-oop",
    title: "Programación orientada a objetos",
    description: "Objetos, clases, herencia, polimorfismo y diseño con objetos.",
    dependsOn: ["planned-paradigms"]
  },
  {
    id: "planned-functional",
    title: "Programación funcional",
    description: "Funciones puras, inmutabilidad, composición.",
    dependsOn: ["planned-paradigms"]
  },
  {
    id: "planned-requirements",
    title: "Requerimientos y procesos",
    description: "Qué es un requerimiento, una feature, cómo levantarlos y hacer mapas de procesos.",
    dependsOn: ["stage-tgs", "planned-paradigms"]
  },
  {
    id: "planned-architecture",
    title: "Arquitecturas",
    description: "Capas, modularidad y estilos de arquitectura.",
    dependsOn: ["planned-oop", "planned-requirements"]
  },
  {
    id: "planned-patterns",
    title: "Patrones de diseño",
    description: "Soluciones reutilizables a problemas comunes de diseño.",
    dependsOn: ["planned-architecture"]
  }
];

/** Stages in the built path, exported for the roadmap screen. */
export const BUILT_STAGE_IDS: string[] = LEARN_PATH.stages.map((s) => s.id);
