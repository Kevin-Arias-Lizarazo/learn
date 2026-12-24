import type { LessonSoundscape } from "@learn/shared";

/**
 * Pure audio routing state machine: which ambient sound should play, at what
 * volume, and whether effects are allowed. Runtime players live in
 * `src/audio/service.ts` and only follow this state.
 */

export type AppStatus = "active" | "background" | "inactive";

export interface SoundState {
  /** Browser autoplay rules: no audio starts before the first user gesture. */
  gestureSeen: boolean;
  /** A lesson screen is on top. */
  screenActive: boolean;
  lessonSoundscape: LessonSoundscape | null;
  appStatus: AppStatus;
  musicEnabled: boolean;
  effectsEnabled: boolean;
  effectsPlaying: number;
}

export type SoundAction =
  | { type: "gesture" }
  | { type: "enterLesson"; soundscape: LessonSoundscape | null }
  | { type: "leaveLesson" }
  | { type: "appStatus"; status: AppStatus }
  | { type: "setMusic"; enabled: boolean }
  | { type: "setEffects"; enabled: boolean }
  | { type: "effectStarted" }
  | { type: "effectEnded" };

export const AMBIENT_VOLUME = 0.55;
export const DUCK_FACTOR = 0.35;

export const initialSoundState: SoundState = {
  gestureSeen: false,
  screenActive: false,
  lessonSoundscape: null,
  appStatus: "active",
  musicEnabled: true,
  effectsEnabled: true,
  effectsPlaying: 0
};

export function soundReducer(state: SoundState, action: SoundAction): SoundState {
  switch (action.type) {
    case "gesture":
      return state.gestureSeen ? state : { ...state, gestureSeen: true };
    case "enterLesson":
      return {
        ...state,
        screenActive: true,
        lessonSoundscape: action.soundscape,
        effectsPlaying: 0
      };
    case "leaveLesson":
      return {
        ...state,
        screenActive: false,
        lessonSoundscape: null,
        effectsPlaying: 0
      };
    case "appStatus":
      return {
        ...state,
        appStatus: action.status,
        effectsPlaying: action.status === "active" ? state.effectsPlaying : 0
      };
    case "setMusic":
      return { ...state, musicEnabled: action.enabled };
    case "setEffects":
      return { ...state, effectsEnabled: action.enabled };
    case "effectStarted":
      return { ...state, effectsPlaying: state.effectsPlaying + 1 };
    case "effectEnded":
      return { ...state, effectsPlaying: Math.max(0, state.effectsPlaying - 1) };
    default:
      return state;
  }
}

export interface SoundOutput {
  /** Soundscape that should be audible right now, or null for silence. */
  ambient: LessonSoundscape | null;
  /** Target ambient volume accounting for ducking. */
  volume: number;
  /** Whether short effects/feedback sounds may play. */
  effectsAllowed: boolean;
  effectsPlaying: number;
}

export function soundOutput(state: SoundState): SoundOutput {
  const foreground = state.appStatus === "active";
  const ambient =
    state.gestureSeen &&
    state.screenActive &&
    foreground &&
    state.musicEnabled &&
    state.lessonSoundscape
      ? state.lessonSoundscape
      : null;
  const ducked = state.effectsPlaying > 0;
  const volume = ambient ? AMBIENT_VOLUME * (ducked ? DUCK_FACTOR : 1) : 0;
  const effectsAllowed = state.gestureSeen && foreground && state.effectsEnabled;
  return { ambient, volume, effectsAllowed, effectsPlaying: state.effectsPlaying };
}
