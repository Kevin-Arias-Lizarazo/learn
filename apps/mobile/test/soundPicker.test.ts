import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { LESSON_SOUNDSCAPES } from "@learn/shared";
import {
  AUTO_SOUNDSCAPES,
  DEFAULT_MUSIC,
  DEFAULT_MUSIC_VOLUME,
  DEFAULT_NATURE,
  DEFAULT_NATURE_VOLUME,
  DEFAULT_SOUND_MODE,
  MUSIC_OPTIONS,
  NATURE_OPTIONS,
  SOUND_MODE_OPTIONS,
  TRACKS,
  autoMix,
  clampVolume,
  isMusicChoice,
  isNatureChoice
} from "../src/audio/catalog";
import {
  CROSSFADE_SECONDS,
  crossfadeSeconds,
  fadeInGain,
  fadeOutGain,
  loopCrossfade
} from "../src/audio/crossfade";
import {
  EFFECTS_KEY,
  MODE_KEY,
  MUSIC_KEY,
  MUSIC_VOLUME_KEY,
  NATURE_KEY,
  NATURE_VOLUME_KEY,
  migrateAudioPrefs,
  parseStoredBool,
  parseStoredVolume
} from "../src/logic/audioPrefs";

const SOUNDS_DIR = join(__dirname, "..", "assets", "sounds");
const RELAX_DIR = join(SOUNDS_DIR, "relax");

describe("sound option catalog", () => {
  it("offers exactly the approved music choices in order", () => {
    expect(MUSIC_OPTIONS.map((option) => option.id)).toEqual([
      "none",
      "piano-calm",
      "piano-lofi",
      "calm-melody"
    ]);
    expect(MUSIC_OPTIONS.map((option) => option.label)).toEqual([
      "Ninguna",
      "Piano calmo",
      "Piano lo-fi",
      "Melodía tranquila"
    ]);
  });

  it("offers exactly the approved nature choices in order", () => {
    expect(NATURE_OPTIONS.map((option) => option.id)).toEqual([
      "none",
      "rain",
      "lake",
      "forest",
      "river"
    ]);
    expect(NATURE_OPTIONS.map((option) => option.label)).toEqual([
      "Ninguna",
      "Lluvia",
      "Olas de lago",
      "Bosque",
      "Río"
    ]);
  });

  it("starts in Automático mode and exposes the mode choices in Spanish", () => {
    expect(DEFAULT_SOUND_MODE).toBe("auto");
    expect(SOUND_MODE_OPTIONS).toEqual([
      { id: "auto", label: "Automático" },
      { id: "manual", label: "Elegir sonidos" }
    ]);
  });

  it("validates choices and clamps volumes", () => {
    expect(isMusicChoice("piano-calm")).toBe(true);
    expect(isMusicChoice("rain")).toBe(false);
    expect(isMusicChoice("none")).toBe(true);
    expect(isNatureChoice("river")).toBe(true);
    expect(isNatureChoice("calm-melody")).toBe(false);
    expect(clampVolume(0.4)).toBe(0.4);
    expect(clampVolume(2)).toBe(1);
    expect(clampVolume(-1)).toBe(0);
  });
});

describe("automatic soundscape mapping", () => {
  const expected = {
    orbit: { music: "calm-melody", nature: "none" },
    machine: { music: "piano-lofi", nature: "rain" },
    network: { music: "piano-calm", nature: "forest" },
    terminal: { music: "piano-lofi", nature: "river" },
    memory: { music: "piano-calm", nature: "none" },
    crossroads: { music: "calm-melody", nature: "river" },
    engine: { music: "piano-lofi", nature: "lake" }
  } as const;

  it("maps every lesson soundscape to a gentle combination of approved tracks", () => {
    expect(Object.keys(AUTO_SOUNDSCAPES).sort()).toEqual([...LESSON_SOUNDSCAPES].sort());
    for (const soundscape of LESSON_SOUNDSCAPES) {
      const mix = autoMix(soundscape);
      expect(mix, soundscape).toEqual(expected[soundscape]);
      expect(isMusicChoice(mix.music), `${soundscape} music`).toBe(true);
      expect(isNatureChoice(mix.nature), `${soundscape} nature`).toBe(true);
      expect(mix.music === "none" && mix.nature === "none", soundscape).toBe(false);
      if (mix.music !== "none") expect(TRACKS[mix.music].kind).toBe("music");
      if (mix.nature !== "none") expect(TRACKS[mix.nature].kind).toBe("nature");
    }
  });

  it("uses every approved recording in at least one lesson", () => {
    const used = new Set<string>();
    for (const soundscape of LESSON_SOUNDSCAPES) {
      const mix = autoMix(soundscape);
      if (mix.music !== "none") used.add(mix.music);
      if (mix.nature !== "none") used.add(mix.nature);
    }
    expect([...used].sort()).toEqual(Object.keys(TRACKS).sort());
  });

  it("is silent outside a lesson", () => {
    expect(autoMix(null)).toEqual({ music: "none", nature: "none" });
    expect(autoMix(undefined)).toEqual({ music: "none", nature: "none" });
  });
});

describe("track asset table", () => {
  const diskFiles = readdirSync(RELAX_DIR)
    .filter((file) => file.endsWith(".mp3"))
    .sort();

  it("lists exactly the recordings present on disk with their kind and label", () => {
    expect(Object.values(TRACKS).map((track) => track.file).sort()).toEqual(diskFiles);
    for (const track of Object.values(TRACKS)) {
      expect(existsSync(join(RELAX_DIR, track.file)), track.file).toBe(true);
      expect(track.label.length).toBeGreaterThan(0);
      if (track.id === "piano-calm" || track.id === "piano-lofi" || track.id === "calm-melody") {
        expect(track.kind).toBe("music");
      } else {
        expect(track.kind).toBe("nature");
      }
      expect(track.durationSeconds).toBeGreaterThan(5);
    }
  });

  it("credits every sound file in CREDITS.md and nothing else", () => {
    const credits = readFileSync(join(RELAX_DIR, "CREDITS.md"), "utf8");
    const listed = [...credits.matchAll(/`([^`]+\.mp3)`/g)].map((match) => match[1]).sort();
    expect(listed).toEqual(diskFiles);
    for (const file of diskFiles) {
      expect(credits, file).toContain(file);
    }
  });

  it("references every approved recording from the runtime source map", () => {
    const sources = readFileSync(join(__dirname, "..", "src", "audio", "sources.ts"), "utf8");
    for (const track of Object.values(TRACKS)) {
      expect(sources, track.file).toContain(`assets/sounds/relax/${track.file}`);
    }
  });

  it("keeps the runtime source map free of generated ambient loops", () => {
    const sources = readFileSync(join(__dirname, "..", "src", "audio", "sources.ts"), "utf8");
    expect(sources).not.toMatch(/ambient-/);
  });
});

describe("crossfade loop schedule", () => {
  it("crossfades about two seconds and less for short files", () => {
    expect(CROSSFADE_SECONDS).toBe(2);
    expect(crossfadeSeconds(120)).toBe(CROSSFADE_SECONDS);
    expect(crossfadeSeconds(20)).toBe(CROSSFADE_SECONDS);
    const short = crossfadeSeconds(10);
    expect(short).toBeGreaterThan(0.5);
    expect(short).toBeLessThan(CROSSFADE_SECONDS);
    expect(crossfadeSeconds(4)).toBeLessThan(short);
    expect(crossfadeSeconds(0)).toBe(0);
    expect(crossfadeSeconds(-5)).toBe(0);
  });

  it("starts the next player before the current one ends and releases it at the content end", () => {
    const plan = loopCrossfade(100);
    expect(plan.contentEnd).toBe(100);
    expect(plan.crossfade).toBe(2);
    expect(plan.switchAt).toBe(98);
    expect(plan.releaseAt).toBe(100);
    expect(plan.switchAt + plan.crossfade).toBeCloseTo(plan.contentEnd, 5);

    const short = loopCrossfade(8);
    expect(short.crossfade).toBeLessThan(CROSSFADE_SECONDS);
    expect(short.switchAt).toBeCloseTo(short.contentEnd - short.crossfade, 5);
    expect(short.switchAt).toBeGreaterThan(0);
  });

  it("trims known trailing silence like the end of piano-calm", () => {
    const pianoCalm = TRACKS["piano-calm"];
    expect(pianoCalm.contentEndSeconds).toBeDefined();
    expect(pianoCalm.contentEndSeconds!).toBeLessThan(pianoCalm.durationSeconds);
    const plan = loopCrossfade(pianoCalm.durationSeconds, pianoCalm.contentEndSeconds);
    expect(plan.contentEnd).toBe(pianoCalm.contentEndSeconds);
    expect(plan.crossfade).toBe(CROSSFADE_SECONDS);
    expect(plan.switchAt).toBeCloseTo(pianoCalm.contentEndSeconds! - CROSSFADE_SECONDS, 5);
    expect(plan.releaseAt).toBe(pianoCalm.contentEndSeconds);

    const invalid = loopCrossfade(0);
    expect(invalid).toEqual({ contentEnd: 0, crossfade: 0, switchAt: 0, releaseAt: 0 });
  });

  it("gives every approved recording a valid, gap-free plan", () => {
    for (const track of Object.values(TRACKS)) {
      const plan = loopCrossfade(track.durationSeconds, track.contentEndSeconds);
      expect(plan.crossfade, track.id).toBeGreaterThan(0.5);
      expect(plan.crossfade, track.id).toBeLessThanOrEqual(CROSSFADE_SECONDS);
      expect(plan.switchAt, track.id).toBeGreaterThan(0);
      expect(plan.releaseAt, track.id).toBeLessThanOrEqual(track.durationSeconds);
      expect(plan.switchAt + plan.crossfade, track.id).toBeCloseTo(plan.contentEnd, 5);
    }
  });

  it("uses equal-power fades so the overlap never dips", () => {
    expect(fadeInGain(0)).toBeCloseTo(0, 5);
    expect(fadeOutGain(0)).toBeCloseTo(1, 5);
    expect(fadeInGain(1)).toBeCloseTo(1, 5);
    expect(fadeOutGain(1)).toBeCloseTo(0, 5);
    for (const progress of [0.1, 0.25, 0.5, 0.75, 0.9]) {
      const input = fadeInGain(progress);
      const output = fadeOutGain(progress);
      expect(input * input + output * output, `progress ${progress}`).toBeCloseTo(1, 5);
    }
    expect(fadeInGain(-1)).toBe(0);
    expect(fadeInGain(2)).toBeCloseTo(1, 5);
    expect(fadeOutGain(-1)).toBeCloseTo(1, 5);
    expect(fadeOutGain(2)).toBeCloseTo(0, 5);
  });
});

describe("audio preference migration", () => {
  it("parses stored booleans, volumes and treats gaps as absent", () => {
    expect(parseStoredBool("1")).toBe(true);
    expect(parseStoredBool("true")).toBe(true);
    expect(parseStoredBool("0")).toBe(false);
    expect(parseStoredBool("false")).toBe(false);
    expect(parseStoredBool(null)).toBeNull();
    expect(parseStoredBool(undefined)).toBeNull();
    expect(parseStoredBool("raro")).toBeNull();

    expect(parseStoredVolume("0.25")).toBe(0.25);
    expect(parseStoredVolume("1.5")).toBe(1);
    expect(parseStoredVolume("-1")).toBe(0);
    expect(parseStoredVolume("raro")).toBeNull();
    expect(parseStoredVolume(null)).toBeNull();
    expect(parseStoredVolume("")).toBeNull();
  });

  it("defaults to Automático with gentle volumes and effects on when nothing is stored", () => {
    const fresh = migrateAudioPrefs({});
    expect(fresh.prefs).toEqual({
      mode: "auto",
      music: DEFAULT_MUSIC,
      nature: DEFAULT_NATURE,
      musicVolume: DEFAULT_MUSIC_VOLUME,
      natureVolume: DEFAULT_NATURE_VOLUME,
      effects: true
    });
    expect(fresh.write).toEqual({});
  });

  it("keeps previously disabled music as none in manual mode", () => {
    const migrated = migrateAudioPrefs({ music: "0" });
    expect(migrated.prefs).toEqual({
      mode: "manual",
      music: "none",
      nature: "none",
      musicVolume: DEFAULT_MUSIC_VOLUME,
      natureVolume: DEFAULT_NATURE_VOLUME,
      effects: true
    });
    expect(migrated.write).toEqual({
      [MODE_KEY]: "manual",
      [MUSIC_KEY]: "none",
      [NATURE_KEY]: "none"
    });
  });

  it("migrates previously enabled music to Automático and normalizes the key", () => {
    const migrated = migrateAudioPrefs({ music: "1" });
    expect(migrated.prefs.mode).toBe("auto");
    expect(migrated.prefs.music).toBe(DEFAULT_MUSIC);
    expect(migrated.prefs.nature).toBe(DEFAULT_NATURE);
    expect(migrated.write).toEqual({
      [MODE_KEY]: "auto",
      [MUSIC_KEY]: DEFAULT_MUSIC
    });
  });

  it("mirrors the legacy mute key into effects and keeps music off when both were muted", () => {
    const muted = migrateAudioPrefs({ legacyMuted: "1" });
    expect(muted.prefs.effects).toBe(false);
    expect(muted.prefs.mode).toBe("auto");
    expect(muted.prefs.music).toBe(DEFAULT_MUSIC);
    expect(muted.write).toEqual({ [EFFECTS_KEY]: "0" });

    const oldMutedEverything = migrateAudioPrefs({ music: "0", legacyMuted: "1" });
    expect(oldMutedEverything.prefs).toMatchObject({
      mode: "manual",
      music: "none",
      nature: "none",
      effects: false
    });
    expect(oldMutedEverything.write).toEqual({
      [MODE_KEY]: "manual",
      [MUSIC_KEY]: "none",
      [NATURE_KEY]: "none",
      [EFFECTS_KEY]: "0"
    });

    const unmuted = migrateAudioPrefs({ legacyMuted: "false" });
    expect(unmuted.prefs.effects).toBe(true);
    expect(unmuted.write).toEqual({ [EFFECTS_KEY]: "1" });
  });

  it("keeps explicit new preferences and fills only missing legacy keys", () => {
    const partial = migrateAudioPrefs({ music: "piano-lofi", legacyMuted: "0" });
    expect(partial.prefs.music).toBe("piano-lofi");
    expect(partial.prefs.mode).toBe("auto");
    expect(partial.prefs.effects).toBe(true);
    expect(partial.write).toEqual({ [EFFECTS_KEY]: "1" });

    const full = migrateAudioPrefs({
      mode: "manual",
      music: "calm-melody",
      nature: "forest",
      musicVolume: "0.35",
      natureVolume: "0.6",
      effects: "0",
      legacyMuted: "0"
    });
    expect(full.prefs).toEqual({
      mode: "manual",
      music: "calm-melody",
      nature: "forest",
      musicVolume: 0.35,
      natureVolume: 0.6,
      effects: false
    });
    expect(full.write).toEqual({});
    expect(MUSIC_VOLUME_KEY).not.toBe(NATURE_VOLUME_KEY);
  });

  it("falls back to defaults for unknown stored values", () => {
    const weird = migrateAudioPrefs({
      mode: "raro",
      music: "raro",
      nature: "raro",
      musicVolume: "raro",
      natureVolume: "raro",
      effects: "raro"
    });
    expect(weird.prefs).toEqual({
      mode: "auto",
      music: DEFAULT_MUSIC,
      nature: DEFAULT_NATURE,
      musicVolume: DEFAULT_MUSIC_VOLUME,
      natureVolume: DEFAULT_NATURE_VOLUME,
      effects: true
    });
    expect(weird.write).toEqual({});
  });
});
