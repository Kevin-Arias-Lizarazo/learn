import type { LessonSoundscape } from "@learn/shared";

/** Diagram/screen effects plus the existing feedback sounds. */
export const SFX_KINDS = [
  "travel",
  "process",
  "arrive",
  "drop",
  "branch",
  "tick",
  "unlock"
] as const;
export type SfxKind = (typeof SFX_KINDS)[number];

export const FEEDBACK_KINDS = ["tap", "correct", "wrong", "combo"] as const;
export type FeedbackSoundKind = (typeof FEEDBACK_KINDS)[number];

/** Asset file names, kept pure so tests can inspect the generated WAVs. */
export const SOUNDSCAPE_FILES: Record<LessonSoundscape, string> = {
  orbit: "ambient-orbit.wav",
  machine: "ambient-machine.wav",
  network: "ambient-network.wav",
  terminal: "ambient-terminal.wav",
  memory: "ambient-memory.wav",
  crossroads: "ambient-crossroads.wav",
  engine: "ambient-engine.wav"
};

/** Target loop length in seconds per soundscape. */
export const AMBIENT_SECONDS: Record<LessonSoundscape, number> = {
  orbit: 16,
  machine: 14,
  network: 15,
  terminal: 14,
  memory: 17,
  crossroads: 18,
  engine: 13
};

export const SFX_FILES: Record<SfxKind, string> = {
  travel: "sfx-travel.wav",
  process: "sfx-process.wav",
  arrive: "sfx-arrive.wav",
  drop: "sfx-drop.wav",
  branch: "sfx-branch.wav",
  tick: "sfx-tick.wav",
  unlock: "sfx-unlock.wav"
};

export const FEEDBACK_FILES: Record<FeedbackSoundKind, string> = {
  tap: "tap.wav",
  correct: "correct.wav",
  wrong: "wrong.wav",
  combo: "combo.wav"
};

/** How long an effect ducks the ambient loop, in ms. */
export const DUCK_MS = 280;
