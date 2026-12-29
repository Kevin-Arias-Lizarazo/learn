import type { SceneVisualId } from "@learn/shared";
import type { VisualLayout } from "../layout";
import type { VisualSpec } from "../specs";
import { compileScene, type CompiledScene } from "./scene";
import { FUNCTIONAL_SCENES } from "./functional";
import { REQUIREMENT_SCENES } from "./requirements";
import { ARCHITECTURE_SCENES } from "./architecture";
import { PATTERN_SCENES } from "./patterns";
import { STRUCTURE_SCENES } from "./structures";

export type { SceneVisualId } from "@learn/shared";

/** Every diagram written as data, by section. */
export const SCENE_SOURCES = { ...STRUCTURE_SCENES, ...PATTERN_SCENES, ...ARCHITECTURE_SCENES, ...REQUIREMENT_SCENES, ...FUNCTIONAL_SCENES };

const each = <T>(make: (scene: CompiledScene) => T): Record<SceneVisualId, T> =>
  Object.fromEntries(Object.entries(SCENES).map(([id, scene]) => [id, make(scene)])) as Record<SceneVisualId, T>;

export const SCENES = Object.fromEntries(
  Object.entries(SCENE_SOURCES).map(([id, scene]) => [id, compileScene(id as SceneVisualId, scene)])
) as Record<SceneVisualId, CompiledScene>;
export const SCENE_SPECS: Record<SceneVisualId, VisualSpec> = each((scene) => scene.spec);
export const SCENE_LAYOUTS: Record<SceneVisualId, VisualLayout> = each((scene) => scene.layout);
export const SCENE_CONCEPTS = Object.fromEntries(
  Object.entries(SCENE_SOURCES).map(([id, scene]) => [id, scene.draws])
) as unknown as Record<SceneVisualId, readonly string[]>;
