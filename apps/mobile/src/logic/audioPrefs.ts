import {
  DEFAULT_MUSIC,
  DEFAULT_MUSIC_VOLUME,
  DEFAULT_NATURE,
  DEFAULT_NATURE_VOLUME,
  DEFAULT_SOUND_MODE,
  clampVolume,
  isMusicChoice,
  isNatureChoice,
  type MusicChoice,
  type NatureChoice,
  type SoundMode
} from "../audio/catalog";

/** Persisted sound preferences and migration from the old boolean keys. */

export const MODE_KEY = "learn.audio.mode";
export const MUSIC_KEY = "learn.audio.music";
export const NATURE_KEY = "learn.audio.nature";
export const MUSIC_VOLUME_KEY = "learn.audio.musicVolume";
export const NATURE_VOLUME_KEY = "learn.audio.natureVolume";
export const EFFECTS_KEY = "learn.audio.effects";
export const LEGACY_MUTE_KEY = "learn.feedback.muted";

export type PersistedAudioKey =
  | typeof MODE_KEY
  | typeof MUSIC_KEY
  | typeof NATURE_KEY
  | typeof MUSIC_VOLUME_KEY
  | typeof NATURE_VOLUME_KEY
  | typeof EFFECTS_KEY;

export interface AudioPrefs {
  mode: SoundMode;
  music: MusicChoice;
  nature: NatureChoice;
  musicVolume: number;
  natureVolume: number;
  effects: boolean;
}

export interface StoredAudioPrefs {
  mode?: string | null;
  music?: string | null;
  nature?: string | null;
  musicVolume?: string | null;
  natureVolume?: string | null;
  effects?: string | null;
  legacyMuted?: string | null;
}

export function parseStoredBool(value: string | null | undefined): boolean | null {
  if (value === null || value === undefined) return null;
  if (value === "1" || value === "true") return true;
  if (value === "0" || value === "false") return false;
  return null;
}

export function parseStoredVolume(value: string | null | undefined): number | null {
  if (value === null || value === undefined || value.trim() === "") return null;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return null;
  return clampVolume(parsed);
}

export function parseStoredMode(value: string | null | undefined): SoundMode | null {
  if (value === "auto" || value === "manual") return value;
  return null;
}

/**
 * Resolve current prefs from stored strings:
 * - explicit new keys win when valid;
 * - the old boolean `learn.audio.music` value is migrated: `1` keeps the
 *   automatic default, `0` stays silent as `manual` + `none`;
 * - the legacy single mute key fills a missing effects switch;
 * - with nothing stored, mode is automatic, volumes are gentle, effects on.
 * `write` lists the key/value pairs to persist after migrating old values.
 */
export function migrateAudioPrefs(stored: StoredAudioPrefs): {
  prefs: AudioPrefs;
  write: Partial<Record<PersistedAudioKey, string>>;
} {
  const legacyMuted = parseStoredBool(stored.legacyMuted);
  const storedEffects = parseStoredBool(stored.effects);
  const storedMode = parseStoredMode(stored.mode);

  const rawMusic = (stored.music ?? "").trim();
  const storedMusicChoice = isMusicChoice(rawMusic) ? rawMusic : null;
  const storedNatureChoice = isNatureChoice((stored.nature ?? "").trim())
    ? ((stored.nature ?? "").trim() as NatureChoice)
    : null;
  const legacyMusicBool = storedMusicChoice === null ? parseStoredBool(rawMusic) : null;

  const music = legacyMusicBool === false ? "none" : storedMusicChoice ?? DEFAULT_MUSIC;
  const nature =
    legacyMusicBool === false
      ? storedNatureChoice ?? "none"
      : storedNatureChoice ?? DEFAULT_NATURE;
  const mode: SoundMode =
    storedMode ?? (legacyMusicBool === false ? "manual" : DEFAULT_SOUND_MODE);

  const legacyEffects = legacyMuted === null ? true : !legacyMuted;
  const effects = storedEffects ?? legacyEffects;
  const musicVolume = parseStoredVolume(stored.musicVolume) ?? DEFAULT_MUSIC_VOLUME;
  const natureVolume = parseStoredVolume(stored.natureVolume) ?? DEFAULT_NATURE_VOLUME;

  const write: Partial<Record<PersistedAudioKey, string>> = {};
  if (legacyMusicBool !== null) {
    // Normalize the old boolean value into the new choice key.
    write[MUSIC_KEY] = music;
    if (storedMode === null) write[MODE_KEY] = mode;
    if (legacyMusicBool === false && storedNatureChoice === null) write[NATURE_KEY] = "none";
  }
  if (legacyMuted !== null && storedEffects === null) {
    write[EFFECTS_KEY] = effects ? "1" : "0";
  }

  return {
    prefs: {
      mode,
      music,
      nature,
      musicVolume,
      natureVolume,
      effects
    },
    write
  };
}

export function serializeBool(value: boolean): string {
  return value ? "1" : "0";
}

export function serializeVolume(value: number): string {
  return String(clampVolume(value));
}
