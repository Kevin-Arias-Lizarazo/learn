/**
 * Backwards-compatible feedback entry point. Sound/haptics/preferences now
 * live in the audio runtime (`src/audio/service.ts`).
 */
export {
  markUserGesture,
  playFeedback,
  playSfx
} from "./audio/service";
export type { FeedbackSoundKind as FeedbackKind } from "./audio/manifest";
