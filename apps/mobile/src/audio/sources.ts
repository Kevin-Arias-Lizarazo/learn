import type { LessonSoundscape } from "@learn/shared";
import type { FeedbackSoundKind, SfxKind } from "./manifest";

/**
 * Metro asset map: explicit require() calls so bundlers can resolve each WAV.
 * File names mirror `manifest.ts`; typecheck keeps keys exhaustive.
 */
export const SOUNDSCAPE_SOURCES: Record<LessonSoundscape, number> = {
  orbit: require("../../assets/sounds/ambient-orbit.wav"),
  machine: require("../../assets/sounds/ambient-machine.wav"),
  network: require("../../assets/sounds/ambient-network.wav"),
  terminal: require("../../assets/sounds/ambient-terminal.wav"),
  memory: require("../../assets/sounds/ambient-memory.wav"),
  crossroads: require("../../assets/sounds/ambient-crossroads.wav"),
  engine: require("../../assets/sounds/ambient-engine.wav")
};

export const SFX_SOURCES: Record<SfxKind, number> = {
  travel: require("../../assets/sounds/sfx-travel.wav"),
  process: require("../../assets/sounds/sfx-process.wav"),
  arrive: require("../../assets/sounds/sfx-arrive.wav"),
  drop: require("../../assets/sounds/sfx-drop.wav"),
  branch: require("../../assets/sounds/sfx-branch.wav"),
  tick: require("../../assets/sounds/sfx-tick.wav"),
  unlock: require("../../assets/sounds/sfx-unlock.wav")
};

export const FEEDBACK_SOURCES: Record<FeedbackSoundKind, number> = {
  tap: require("../../assets/sounds/tap.wav"),
  correct: require("../../assets/sounds/correct.wav"),
  wrong: require("../../assets/sounds/wrong.wav"),
  combo: require("../../assets/sounds/combo.wav")
};
