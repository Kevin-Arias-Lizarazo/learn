import type { TrackId } from "./catalog";
import type { FeedbackSoundKind, SfxKind } from "./manifest";

/**
 * Metro asset map: explicit require() calls so bundlers can resolve each file.
 * Approved relaxing recordings live under `assets/sounds/relax/`.
 */
export const TRACK_SOURCES: Record<TrackId, number> = {
  "piano-calm": require("../../assets/sounds/relax/piano-calm.mp3"),
  "piano-lofi": require("../../assets/sounds/relax/piano-lofi.mp3"),
  "calm-melody": require("../../assets/sounds/relax/calm-melody.mp3"),
  rain: require("../../assets/sounds/relax/rain.mp3"),
  lake: require("../../assets/sounds/relax/lake.mp3"),
  forest: require("../../assets/sounds/relax/forest.mp3"),
  river: require("../../assets/sounds/relax/river.mp3")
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
