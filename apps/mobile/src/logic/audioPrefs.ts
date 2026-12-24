/** Persisted sound preferences and migration from the old single mute key. */

export const MUSIC_KEY = "learn.audio.music";
export const EFFECTS_KEY = "learn.audio.effects";
export const LEGACY_MUTE_KEY = "learn.feedback.muted";

export interface AudioPrefs {
  music: boolean;
  effects: boolean;
}

export interface StoredAudioPrefs {
  music?: string | null;
  effects?: string | null;
  legacyMuted?: string | null;
}

export function parseStoredBool(value: string | null | undefined): boolean | null {
  if (value === null || value === undefined) return null;
  if (value === "1" || value === "true") return true;
  if (value === "0" || value === "false") return false;
  return null;
}

/**
 * Resolve current prefs from stored strings:
 * - new keys win when present;
 * - otherwise the legacy mute value is mirrored to both switches;
 * - with nothing stored, both switches start enabled.
 * `write` lists the key/value pairs that must be persisted (migration or defaults
 * discovered while reading), so callers can backfill storage once.
 */
export function migrateAudioPrefs(stored: StoredAudioPrefs): {
  prefs: AudioPrefs;
  write: Partial<Record<typeof MUSIC_KEY | typeof EFFECTS_KEY, string>>;
} {
  const legacy = parseStoredBool(stored.legacyMuted);
  const storedMusic = parseStoredBool(stored.music);
  const storedEffects = parseStoredBool(stored.effects);

  const fallback = legacy === null ? true : !legacy;
  const music = storedMusic ?? fallback;
  const effects = storedEffects ?? fallback;

  const write: Partial<Record<typeof MUSIC_KEY | typeof EFFECTS_KEY, string>> = {};
  // Backfill new keys only when the legacy single-mute value existed.
  if (legacy !== null) {
    if (storedMusic === null) write[MUSIC_KEY] = music ? "1" : "0";
    if (storedEffects === null) write[EFFECTS_KEY] = effects ? "1" : "0";
  }

  return { prefs: { music, effects }, write };
}
