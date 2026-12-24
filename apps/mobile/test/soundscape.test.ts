import { describe, expect, it } from "vitest";
import {
  initialSoundState,
  soundOutput,
  soundReducer,
  type SoundAction,
  type SoundState
} from "../src/logic/soundscape";
import {
  EFFECTS_KEY,
  MUSIC_KEY,
  migrateAudioPrefs,
  parseStoredBool,
  type StoredAudioPrefs
} from "../src/logic/audioPrefs";

function run(actions: SoundAction[], start: SoundState = initialSoundState): SoundState {
  return actions.reduce(soundReducer, start);
}

describe("soundscape state machine", () => {
  it("stays silent in a lesson until a user gesture happened", () => {
    const inLesson = run([{ type: "enterLesson", soundscape: "orbit" }]);
    expect(soundOutput(inLesson).ambient).toBeNull();
    const afterGesture = soundReducer(inLesson, { type: "gesture" });
    expect(soundOutput(afterGesture).ambient).toBe("orbit");
  });

  it("keeps one ambient and switches to the latest lesson on fast navigation", () => {
    const state = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: "orbit" },
      { type: "enterLesson", soundscape: "terminal" }
    ]);
    expect(soundOutput(state).ambient).toBe("terminal");
    const left = soundReducer(state, { type: "leaveLesson" });
    expect(soundOutput(left).ambient).toBeNull();
  });

  it("is silent for lessons without soundscape and after leaving", () => {
    const silent = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: null }
    ]);
    expect(soundOutput(silent).ambient).toBeNull();
  });

  it("stops on app background and on music mute, then resumes", () => {
    const playing = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: "memory" }
    ]);
    const background = soundReducer(playing, { type: "appStatus", status: "background" });
    expect(soundOutput(background).ambient).toBeNull();
    expect(soundOutput(background).effectsAllowed).toBe(false);
    const foreground = soundReducer(background, { type: "appStatus", status: "active" });
    expect(soundOutput(foreground).ambient).toBe("memory");

    const mutedMusic = soundReducer(playing, { type: "setMusic", enabled: false });
    expect(soundOutput(mutedMusic).ambient).toBeNull();
    expect(soundOutput(mutedMusic).effectsAllowed).toBe(true);
    const unmutedMusic = soundReducer(mutedMusic, { type: "setMusic", enabled: true });
    expect(soundOutput(unmutedMusic).ambient).toBe("memory");
  });

  it("mutes effects independently and ducks ambient while an effect plays", () => {
    const playing = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: "engine" }
    ]);
    const normalVolume = soundOutput(playing).volume;

    const ducked = soundReducer(playing, { type: "effectStarted" });
    expect(soundOutput(ducked).ambient).toBe("engine");
    expect(soundOutput(ducked).volume).toBeLessThan(normalVolume);
    expect(soundOutput(ducked).effectsPlaying).toBe(1);

    const restored = soundReducer(ducked, { type: "effectEnded" });
    expect(soundOutput(restored).volume).toBe(normalVolume);

    const noEffects = soundReducer(playing, { type: "setEffects", enabled: false });
    expect(soundOutput(noEffects).effectsAllowed).toBe(false);
    expect(soundOutput(noEffects).ambient).toBe("engine");

    const unmatched = soundReducer(noEffects, { type: "effectEnded" });
    expect(soundOutput(unmatched).effectsPlaying).toBe(0);
  });

  it("never lets effect count go negative or survive backgrounding", () => {
    const state = run([
      { type: "gesture" },
      { type: "effectStarted" },
      { type: "appStatus", status: "background" }
    ]);
    expect(soundOutput(state).effectsPlaying).toBe(0);
    const ended = soundReducer(state, { type: "effectEnded" });
    expect(soundOutput(ended).effectsPlaying).toBe(0);
  });
});

describe("audio preference migration", () => {
  it("parses stored booleans and treats gaps as absent", () => {
    expect(parseStoredBool("1")).toBe(true);
    expect(parseStoredBool("true")).toBe(true);
    expect(parseStoredBool("0")).toBe(false);
    expect(parseStoredBool("false")).toBe(false);
    expect(parseStoredBool(null)).toBeNull();
    expect(parseStoredBool(undefined)).toBeNull();
    expect(parseStoredBool("raro")).toBeNull();
  });

  it("migrates the legacy learn.feedback.muted value to both switches", () => {
    const muted: StoredAudioPrefs = { legacyMuted: "1" };
    const migratedMuted = migrateAudioPrefs(muted);
    expect(migratedMuted.prefs).toEqual({ music: false, effects: false });
    expect(migratedMuted.write).toEqual({
      [MUSIC_KEY]: "0",
      [EFFECTS_KEY]: "0"
    });

    const unmuted = migrateAudioPrefs({ legacyMuted: "false" });
    expect(unmuted.prefs).toEqual({ music: true, effects: true });
    expect(unmuted.write).toEqual({
      [MUSIC_KEY]: "1",
      [EFFECTS_KEY]: "1"
    });
  });

  it("defaults to both enabled when nothing is stored", () => {
    const fresh = migrateAudioPrefs({});
    expect(fresh.prefs).toEqual({ music: true, effects: true });
    expect(fresh.write).toEqual({});
  });

  it("keeps existing new keys and fills only missing ones from legacy", () => {
    const partial = migrateAudioPrefs({
      music: "0",
      legacyMuted: "0"
    });
    expect(partial.prefs).toEqual({ music: false, effects: true });
    expect(partial.write).toEqual({ [EFFECTS_KEY]: "1" });

    const both = migrateAudioPrefs({ music: "1", effects: "0", legacyMuted: "1" });
    expect(both.prefs).toEqual({ music: true, effects: false });
    expect(both.write).toEqual({});
  });
});
