/**
 * Pure loop crossfade schedule: the mp3 recordings have silence at their ends,
 * so the next player starts before the current one finishes and the two fade
 * into each other with equal power. Shorter files get a shorter overlap.
 */

export const CROSSFADE_SECONDS = 2;
export const CROSSFADE_RATIO = 0.1;
export const MIN_CROSSFADE_SECONDS = 0.25;

export function crossfadeSeconds(durationSeconds: number): number {
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) return 0;
  const proportional = Math.max(MIN_CROSSFADE_SECONDS, durationSeconds * CROSSFADE_RATIO);
  return Math.min(CROSSFADE_SECONDS, proportional, durationSeconds / 2);
}

export interface LoopCrossfade {
  /** Audible end of the recording, trimmed of known trailing silence. */
  contentEnd: number;
  /** Overlap between the outgoing and incoming player, in seconds. */
  crossfade: number;
  /** Seconds after a player starts when the next player starts. */
  switchAt: number;
  /** Seconds after a player starts when it is fully faded out and released. */
  releaseAt: number;
}

export function loopCrossfade(
  durationSeconds: number,
  contentEndSeconds?: number
): LoopCrossfade {
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return { contentEnd: 0, crossfade: 0, switchAt: 0, releaseAt: 0 };
  }
  const knownEnd =
    typeof contentEndSeconds === "number" &&
    Number.isFinite(contentEndSeconds) &&
    contentEndSeconds > 0 &&
    contentEndSeconds < durationSeconds
      ? contentEndSeconds
      : durationSeconds;
  const contentEnd = knownEnd;
  const crossfade = crossfadeSeconds(contentEnd);
  return {
    contentEnd,
    crossfade,
    switchAt: Math.max(0, contentEnd - crossfade),
    releaseAt: contentEnd
  };
}

function clampProgress(progress: number): number {
  if (!Number.isFinite(progress)) return 0;
  return Math.max(0, Math.min(1, progress));
}

/** Equal-power fade-in gain for an incoming player. */
export function fadeInGain(progress: number): number {
  return Math.sin((clampProgress(progress) * Math.PI) / 2);
}

/** Equal-power fade-out gain for the outgoing player. */
export function fadeOutGain(progress: number): number {
  return Math.cos((clampProgress(progress) * Math.PI) / 2);
}
