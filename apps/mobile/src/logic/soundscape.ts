import type { LessonSoundscape } from "@learn/shared";
import {
  DEFAULT_MUSIC,
  DEFAULT_MUSIC_VOLUME,
  DEFAULT_NATURE,
  DEFAULT_NATURE_VOLUME,
  DEFAULT_SOUND_MODE,
  autoMix,
  clampVolume,
  isNatureChoice,
  isMusicChoice,
  isTrackId,
  type MusicChoice,
  type NatureChoice,
  type SoundMix,
  type SoundMode,
  type TrackId,
} from "../audio/catalog";

/**
 * Pure audio routing state machine: which recordings should play, at what
 * volumes, and whether effects are allowed. Runtime players live in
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
  mode: SoundMode;
  music: MusicChoice;
  nature: NatureChoice;
  musicVolume: number;
  natureVolume: number;
  effectsEnabled: boolean;
  effectsPlaying: number;
  /** Audition outside lessons; cleared when the picker unmounts. */
  previewing: boolean;
}

export type SoundAction =
  | { type: "gesture" }
  | { type: "enterLesson"; soundscape: LessonSoundscape | null }
  | { type: "leaveLesson" }
  | { type: "appStatus"; status: AppStatus }
  | { type: "setMode"; mode: SoundMode }
  | { type: "setMusic"; enabled: boolean }
  | { type: "selectMusic"; choice: MusicChoice }
  | { type: "selectNature"; choice: NatureChoice }
  | { type: "setMusicVolume"; volume: number }
  | { type: "setNatureVolume"; volume: number }
  | { type: "setEffects"; enabled: boolean }
  | { type: "effectStarted" }
  | { type: "effectEnded" }
  | { type: "stopPreview" };

/** How much an effect lowers the ambient mix; a slight duck. */
export const DUCK_FACTOR = 0.75;

export const initialSoundState: SoundState = {
  gestureSeen: false,
  screenActive: false,
  lessonSoundscape: null,
  appStatus: "active",
  mode: DEFAULT_SOUND_MODE,
  music: DEFAULT_MUSIC,
  nature: DEFAULT_NATURE,
  musicVolume: DEFAULT_MUSIC_VOLUME,
  natureVolume: DEFAULT_NATURE_VOLUME,
  effectsEnabled: true,
  effectsPlaying: 0,
  previewing: false
};

/** The music/nature pair that should sound for the current state (before gating). */
export function resolveSelection(state: SoundState): SoundMix {
  if (state.mode === "manual") {
    return { music: state.music, nature: state.nature };
  }
  return autoMix(state.lessonSoundscape);
}

export function soundReducer(state: SoundState, action: SoundAction): SoundState {
  switch (action.type) {
    case "gesture":
      return state.gestureSeen ? state : { ...state, gestureSeen: true };
    case "enterLesson":
      return {
        ...state,
        screenActive: true,
        lessonSoundscape: action.soundscape,
        effectsPlaying: 0,
        previewing: false
      };
    case "leaveLesson":
      return {
        ...state,
        screenActive: false,
        lessonSoundscape: null,
        effectsPlaying: 0,
        previewing: false
      };
    case "appStatus":
      return {
        ...state,
        appStatus: action.status,
        effectsPlaying: action.status === "active" ? state.effectsPlaying : 0
      };
    case "setMode": {
      if (action.mode === state.mode) return state;
      if (action.mode === "manual") {
        // Start manual mode from what is currently sounding in the lesson.
        const current = state.mode === "auto" ? autoMix(state.lessonSoundscape) : null;
        return {
          ...state,
          mode: "manual",
          music: current ? current.music : state.music,
          nature: current ? current.nature : state.nature,
          previewing: false
        };
      }
      return { ...state, mode: "auto", previewing: false };
    }
    case "setMusic":
      return { ...state, music: action.enabled ? DEFAULT_MUSIC : "none", previewing: false };
    case "selectMusic": {
      if (!isMusicChoice(action.choice)) return state;
      const seed =
        state.mode === "auto"
          ? autoMix(state.lessonSoundscape)
          : { music: state.music, nature: state.nature };
      return {
        ...state,
        mode: "manual",
        music: action.choice,
        nature: seed.nature,
        previewing: !state.screenActive
      };
    }
    case "selectNature": {
      if (!isNatureChoice(action.choice)) return state;
      const seed =
        state.mode === "auto"
          ? autoMix(state.lessonSoundscape)
          : { music: state.music, nature: state.nature };
      return {
        ...state,
        mode: "manual",
        music: seed.music,
        nature: action.choice,
        previewing: !state.screenActive
      };
    }
    case "setMusicVolume":
      return { ...state, musicVolume: clampVolume(action.volume) };
    case "setNatureVolume":
      return { ...state, natureVolume: clampVolume(action.volume) };
    case "setEffects":
      return { ...state, effectsEnabled: action.enabled };
    case "effectStarted":
      return { ...state, effectsPlaying: state.effectsPlaying + 1 };
    case "effectEnded":
      return { ...state, effectsPlaying: Math.max(0, state.effectsPlaying - 1) };
    case "stopPreview":
      return state.previewing ? { ...state, previewing: false } : state;
    default:
      return state;
  }
}

export interface SoundOutput {
  /** Mix audible right now (lesson, or the picker preview), or null for silence. */
  ambient: SoundMix | null;
  /** Per-track target volumes (0..1) after ducking; 0 for `none` or silence. */
  ambientVolumes: { music: number; nature: number };
  /** Whether short effects/feedback sounds may play. */
  effectsAllowed: boolean;
  effectsPlaying: number;
}

export function soundOutput(state: SoundState): SoundOutput {
  const foreground = state.appStatus === "active";
  const duck = state.effectsPlaying > 0 ? DUCK_FACTOR : 1;
  const selection = resolveSelection(state);
  const audible = state.gestureSeen && foreground && (state.screenActive || state.previewing);
  const ambient: SoundMix | null =
    audible && (selection.music !== "none" || selection.nature !== "none")
      ? selection
      : null;
  const ambientVolumes = {
    music: ambient && ambient.music !== "none" ? clampVolume(state.musicVolume) * duck : 0,
    nature: ambient && ambient.nature !== "none" ? clampVolume(state.natureVolume) * duck : 0
  };

  const effectsAllowed = state.gestureSeen && foreground && state.effectsEnabled;
  return { ambient, ambientVolumes, effectsAllowed, effectsPlaying: state.effectsPlaying };
}
