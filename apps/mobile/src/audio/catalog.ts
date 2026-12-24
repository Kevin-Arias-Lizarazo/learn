import type { LessonSoundscape } from "@learn/shared";

/**
 * Approved relaxing recordings and sound selection catalog. Pure data so tests
 * can compare the table against the files on disk and the credits document.
 */

export const MUSIC_TRACK_IDS = ["piano-calm", "piano-lofi", "calm-melody"] as const;
export type MusicTrackId = (typeof MUSIC_TRACK_IDS)[number];
export type MusicChoice = "none" | MusicTrackId;

export const NATURE_TRACK_IDS = ["rain", "lake", "forest", "river"] as const;
export type NatureTrackId = (typeof NATURE_TRACK_IDS)[number];
export type NatureChoice = "none" | NatureTrackId;

export type TrackId = MusicTrackId | NatureTrackId;
export type TrackKind = "music" | "nature";

export interface TrackInfo {
  id: TrackId;
  kind: TrackKind;
  /** Spanish label shown in the picker. */
  label: string;
  /** File name inside `assets/sounds/relax/`. */
  file: string;
  /** Measured length in seconds; used for the loop crossfade schedule. */
  durationSeconds: number;
  /** End of audible content when the recording has trailing silence. */
  contentEndSeconds?: number;
}

export const TRACKS: Record<TrackId, TrackInfo> = {
  "piano-calm": {
    id: "piano-calm",
    kind: "music",
    label: "Piano calmo",
    file: "piano-calm.mp3",
    durationSeconds: 109,
    // The recording carries ~4.2 s of silence at the end; loop before it.
    contentEndSeconds: 104.5
  },
  "piano-lofi": {
    id: "piano-lofi",
    kind: "music",
    label: "Piano lo-fi",
    file: "piano-lofi.mp3",
    durationSeconds: 36.92
  },
  "calm-melody": {
    id: "calm-melody",
    kind: "music",
    label: "Melodía tranquila",
    file: "calm-melody.mp3",
    durationSeconds: 19.38
  },
  rain: {
    id: "rain",
    kind: "nature",
    label: "Lluvia",
    file: "rain.mp3",
    durationSeconds: 87.6
  },
  lake: {
    id: "lake",
    kind: "nature",
    label: "Olas de lago",
    file: "lake.mp3",
    durationSeconds: 90
  },
  forest: {
    id: "forest",
    kind: "nature",
    label: "Bosque",
    file: "forest.mp3",
    durationSeconds: 44.7
  },
  river: {
    id: "river",
    kind: "nature",
    label: "Río",
    file: "river.mp3",
    durationSeconds: 19.48
  }
};

export interface ChoiceOption<T extends string> {
  id: T;
  label: string;
}

export const MUSIC_OPTIONS: readonly ChoiceOption<MusicChoice>[] = [
  { id: "none", label: "Ninguna" },
  { id: "piano-calm", label: "Piano calmo" },
  { id: "piano-lofi", label: "Piano lo-fi" },
  { id: "calm-melody", label: "Melodía tranquila" }
];

export const NATURE_OPTIONS: readonly ChoiceOption<NatureChoice>[] = [
  { id: "none", label: "Ninguna" },
  { id: "rain", label: "Lluvia" },
  { id: "lake", label: "Olas de lago" },
  { id: "forest", label: "Bosque" },
  { id: "river", label: "Río" }
];

export const SOUND_MODES = ["auto", "manual"] as const;
export type SoundMode = (typeof SOUND_MODES)[number];

export const SOUND_MODE_OPTIONS: readonly ChoiceOption<SoundMode>[] = [
  { id: "auto", label: "Automático" },
  { id: "manual", label: "Elegir sonidos" }
];

export const DEFAULT_SOUND_MODE: SoundMode = "auto";
export const DEFAULT_MUSIC: MusicChoice = "piano-calm";
export const DEFAULT_NATURE: NatureChoice = "none";
export const DEFAULT_MUSIC_VOLUME = 0.5;
export const DEFAULT_NATURE_VOLUME = 0.4;

export function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function isMusicChoice(value: string): value is MusicChoice {
  return value === "none" || (MUSIC_TRACK_IDS as readonly string[]).includes(value);
}

export function isNatureChoice(value: string): value is NatureChoice {
  return value === "none" || (NATURE_TRACK_IDS as readonly string[]).includes(value);
}

export function isTrackId(value: string): value is TrackId {
  return Object.prototype.hasOwnProperty.call(TRACKS, value);
}

export interface SoundMix {
  music: MusicChoice;
  nature: NatureChoice;
}

/**
 * Gentle automatic combination per lesson soundscape. Each soundscape gets a
 * distinct pairing and every approved recording is used at least once.
 */
export const AUTO_SOUNDSCAPES: Record<LessonSoundscape, SoundMix> = {
  orbit: { music: "calm-melody", nature: "none" },
  machine: { music: "piano-lofi", nature: "rain" },
  network: { music: "piano-calm", nature: "forest" },
  terminal: { music: "piano-lofi", nature: "river" },
  memory: { music: "piano-calm", nature: "none" },
  crossroads: { music: "calm-melody", nature: "river" },
  engine: { music: "piano-lofi", nature: "lake" }
};

export const SILENT_MIX: SoundMix = { music: "none", nature: "none" };

export function autoMix(soundscape: LessonSoundscape | null | undefined): SoundMix {
  if (!soundscape) return { ...SILENT_MIX };
  const mix = AUTO_SOUNDSCAPES[soundscape];
  return mix ? { ...mix } : { ...SILENT_MIX };
}

export function labelForChoice(kind: TrackKind, choice: MusicChoice | NatureChoice): string {
  const options = kind === "music" ? MUSIC_OPTIONS : NATURE_OPTIONS;
  const option = options.find((item) => item.id === choice);
  if (option) return option.label;
  return choice === "none" ? "Ninguna" : choice;
}
