import { Path, PlannedStage, validateStageGraph } from "@learn/shared";
import { stageTGS } from "./systems/index.js";
import { stagePseudocode } from "./pseudocode/index.js";
import { stageAlgorithms } from "./algorithms/index.js";
import { stageParadigms } from "./paradigms/index.js";
import { stageObjects } from "./objects/index.js";
import { stageStructures } from "./structures/index.js";
import { stageFunctional } from "./functional/index.js";
import { stageRequirements } from "./requirements/index.js";
import { stageArchitecture } from "./architecture/index.js";

export const CONTENT_VERSION = "0.11.0";

/**
 * The learning path: single route from systems thinking to architecture.
 * Stages are authored data validated against the shared Zod schema, so a
 * content mistake fails loudly at load time instead of in the app.
 *
 * Every stage here is playable. Each section lives in its own folder with one file per topic and an index
 * that orders the topics.
 */
export const LEARN_PATH = Path.parse({
  id: "learn-path",
  title: "Camino de algoritmia y desarrollo",
  version: CONTENT_VERSION,
  stages: [stageTGS, stagePseudocode, stageAlgorithms, stageParadigms, stageObjects, stageStructures, stageFunctional, stageRequirements, stageArchitecture]
});

/**
 * Roadmap: planned sections that are not built yet. Shown in the roadmap
 * screen as locked future steps so learners see where the path goes.
 * Every section ultimately depends on pseudocode; the graph branches and
 * rejoins instead of being a single line.
 */
export const PLANNED_STAGES: PlannedStage[] = PlannedStage.array().parse([
  {
    id: "planned-patterns",
    title: "Patrones de diseño",
    description: "Soluciones reutilizables a problemas comunes de diseño de software.",
    dependsOn: ["stage-architecture"]
  }
]);

// Fail loudly at load time if the authored playable + planned graph is broken.
validateStageGraph([...LEARN_PATH.stages, ...PLANNED_STAGES]);

/** Stages in the built path, exported for the roadmap screen. */
export const BUILT_STAGE_IDS: string[] = LEARN_PATH.stages.map((s) => s.id);
