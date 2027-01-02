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
import { stagePatterns } from "./patterns/index.js";
import { stageInterfaces } from "./interfaces/index.js";
import { projects } from "./projects.js";

export const CONTENT_VERSION = "0.16.0";

/**
 * The learning path: single route from systems thinking to architecture.
 * Stages are authored data validated against the shared Zod schema, so a
 * content mistake fails loudly at load time instead of in the app.
 *
 * The order goes from one instruction to a whole system: write programs, organize
 * their data, organize their code, decide what to build and design it.
 *
 * Every stage here is playable. Each section lives in its own folder with one file per topic and an index
 * that orders the topics.
 */
export const LEARN_PATH = Path.parse({
  id: "learn-path",
  title: "Camino de algoritmia y desarrollo",
  version: CONTENT_VERSION,
  stages: [stageTGS, stagePseudocode, stageAlgorithms, stageStructures, stageParadigms, stageObjects, stageFunctional, stagePatterns, stageInterfaces, stageRequirements, stageArchitecture],
  projects
});

/**
 * Sections announced on the roadmap before they are built, shown as locked
 * future steps. Every section is built today; add the next ones here.
 */
export const PLANNED_STAGES: PlannedStage[] = PlannedStage.array().parse([]);

// Fail loudly at load time if the authored playable + planned graph is broken.
validateStageGraph([...LEARN_PATH.stages, ...PLANNED_STAGES]);

/** Stages in the built path, exported for the roadmap screen. */
export const BUILT_STAGE_IDS: string[] = LEARN_PATH.stages.map((s) => s.id);
