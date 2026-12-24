import { Path, PlannedStage, validateStageGraph } from "@learn/shared";
import { stageTGS } from "./stage1-tgs.js";
import { stagePseudocode } from "./stage2-pseudocode.js";

export const CONTENT_VERSION = "0.3.0";

/**
 * The learning path: single route from systems thinking to architecture.
 * Stages are authored data validated against the shared Zod schema, so a
 * content mistake fails loudly at load time instead of in the app.
 *
 * Only TGS and pseudocode are playable for now; the remaining authored
 * previews (data structures, algorithms) stay in the repo, unused, until
 * they are promoted into the path.
 */
export const LEARN_PATH = Path.parse({
  id: "learn-path",
  title: "Camino de algoritmia y desarrollo",
  version: CONTENT_VERSION,
  stages: [stageTGS, stagePseudocode]
});

/**
 * Roadmap: planned sections that are not built yet. Shown in the roadmap
 * screen as locked future steps so learners see where the path goes.
 * Every section ultimately depends on pseudocode; the graph branches and
 * rejoins instead of being a single line.
 */
export const PLANNED_STAGES: PlannedStage[] = PlannedStage.array().parse([
  {
    id: "planned-algorithms",
    title: "Bases de algoritmos",
    description: "Qué es un algoritmo, cómo se construye paso a paso y cómo evaluar su lógica.",
    dependsOn: ["stage-pseudocode"]
  },
  {
    id: "planned-data-structures",
    title: "Estructuras de datos",
    description: "Vectores, listas, pilas, colas y mapas: cómo organizar la información para operar con ella.",
    dependsOn: ["planned-algorithms"]
  },
  {
    id: "planned-paradigms",
    title: "Paradigmas de programación",
    description: "Qué es un paradigma de programación y cómo se diferencian el imperativo, el declarativo y sus familias.",
    dependsOn: ["stage-pseudocode"]
  },
  {
    id: "planned-oop",
    title: "Programación orientada a objetos",
    description: "Objetos, clases, encapsulamiento, herencia y polimorfismo para modelar dominios.",
    dependsOn: ["planned-paradigms"]
  },
  {
    id: "planned-functional",
    title: "Programación funcional",
    description: "Funciones puras, inmutabilidad y composición como forma de pensar el código.",
    dependsOn: ["planned-paradigms"]
  },
  {
    id: "planned-requirements",
    title: "Requerimientos y procesos",
    description: "Qué es un requerimiento y una feature, cómo levantar un requerimiento y cómo hacer un mapa de procesos.",
    dependsOn: ["stage-pseudocode"]
  },
  {
    id: "planned-architecture",
    title: "Arquitecturas",
    description: "Capas, modularidad y estilos de arquitectura para organizar sistemas completos.",
    dependsOn: ["planned-data-structures", "planned-oop", "planned-requirements"]
  },
  {
    id: "planned-patterns",
    title: "Patrones de diseño",
    description: "Soluciones reutilizables a problemas comunes de diseño de software.",
    dependsOn: ["planned-architecture"]
  }
]);

// Fail loudly at load time if the authored playable + planned graph is broken.
validateStageGraph([...LEARN_PATH.stages, ...PLANNED_STAGES]);

/** Stages in the built path, exported for the roadmap screen. */
export const BUILT_STAGE_IDS: string[] = LEARN_PATH.stages.map((s) => s.id);
