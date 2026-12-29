import { LESSON_CARD_VISUALS, type SceneSource } from "@learn/shared";
import { SCENES, type SceneVisualId } from "./scenes";
import { compileScene, type CompiledScene } from "./scenes/scene";

/**
 * How to draw a card: the scene that came with the lesson, else a scene of the
 * build, else a component of the build, else nothing (null).
 */
export function drawingFor(
  visual: string,
  scenes: Record<string, SceneSource> = {}
): CompiledScene | "component" | null {
  if (Object.hasOwn(scenes, visual)) {
    try {
      return compileScene(visual, scenes[visual]!);
    } catch {
      // Published with a mistake: the build may still know how to draw it.
    }
  }
  if (Object.hasOwn(SCENES, visual)) return SCENES[visual as SceneVisualId];
  return LESSON_CARD_VISUALS.some((known) => known === visual) ? "component" : null;
}
