import { Path } from "@learn/shared";
import { stage1 } from "./stage1-pseudocode.js";
import { stage2 } from "./stage2-data-structures.js";
import { stage3 } from "./stage3-algorithms.js";

export const CONTENT_VERSION = "0.1.0";

/**
 * The learning path: single integral route from pseudocode to architecture.
 * Stages are authored data validated against the shared Zod schema, so a
 * content mistake fails loudly at load time instead of in the app.
 */
export const LEARN_PATH = Path.parse({
  id: "learn-path",
  title: "Camino de algoritmia y desarrollo",
  version: CONTENT_VERSION,
  stages: [stage1, stage2, stage3]
});
