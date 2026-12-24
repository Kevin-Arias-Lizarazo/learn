import type { TrackInfo } from "./catalog";
import { loopCrossfade, type LoopCrossfade } from "./crossfade";

/**
 * Music loops are cut to whole bars: overlapping them would restart the piece
 * early and off the beat, so the player repeats the complete file. Nature
 * recordings have no beat and hide their seam with a crossfade.
 */
export function repeatsNatively(track: TrackInfo): boolean {
  return track.kind === "music";
}

/** Crossfade schedule of a track; all zeros means "never start a second player". */
export function loopPlanFor(track: TrackInfo): LoopCrossfade {
  return repeatsNatively(track) ? loopCrossfade(0) : loopCrossfade(track.durationSeconds);
}
