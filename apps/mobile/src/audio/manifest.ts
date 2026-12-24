/** Generated short effects and feedback sounds (no ambients are generated). */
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

/** Default playback volume for the subtle diagram beat effects. */
export const SFX_VOLUME = 0.32;

/** Default playback volumes for lesson feedback; kept soft and low. */
export const FEEDBACK_VOLUMES: Record<FeedbackSoundKind, number> = {
  tap: 0.28,
  correct: 0.4,
  wrong: 0.3,
  combo: 0.4
};

/** How long an effect ducks the ambient mix, in ms. */
export const DUCK_MS = 280;
