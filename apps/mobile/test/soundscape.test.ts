import { describe, expect, it } from "vitest";
import {
  DUCK_FACTOR,
  initialSoundState,
  resolveSelection,
  soundOutput,
  soundReducer,
  type SoundAction,
  type SoundState
} from "../src/logic/soundscape";
import {
  DEFAULT_MUSIC,
  DEFAULT_MUSIC_VOLUME,
  DEFAULT_NATURE,
  DEFAULT_NATURE_VOLUME,
  autoMix
} from "../src/audio/catalog";

function run(actions: SoundAction[], start: SoundState = initialSoundState): SoundState {
  return actions.reduce(soundReducer, start);
}

describe("soundscape state machine", () => {
  it("starts in automatic mode with gentle independent default volumes", () => {
    expect(initialSoundState.mode).toBe("auto");
    expect(initialSoundState.music).toBe(DEFAULT_MUSIC);
    expect(initialSoundState.nature).toBe(DEFAULT_NATURE);
    expect(initialSoundState.musicVolume).toBe(DEFAULT_MUSIC_VOLUME);
    expect(initialSoundState.natureVolume).toBe(DEFAULT_NATURE_VOLUME);
    expect(initialSoundState.musicVolume).toBeGreaterThan(0);
    expect(initialSoundState.musicVolume).toBeLessThan(1);
    expect(initialSoundState.natureVolume).toBeGreaterThan(0);
    expect(initialSoundState.natureVolume).toBeLessThan(1);
    expect(initialSoundState.preview).toBeNull();
  });

  it("stays silent in a lesson until a user gesture happened", () => {
    const inLesson = run([{ type: "enterLesson", soundscape: "orbit" }]);
    expect(soundOutput(inLesson).ambient).toBeNull();
    const afterGesture = soundReducer(inLesson, { type: "gesture" });
    const mix = autoMix("orbit");
    const output = soundOutput(afterGesture);
    expect(output.ambient).toEqual(mix);
    expect(output.ambientVolumes.music).toBe(DEFAULT_MUSIC_VOLUME);
    expect(output.ambientVolumes.nature).toBe(mix.nature === "none" ? 0 : DEFAULT_NATURE_VOLUME);
  });

  it("picks the automatic combination of music and nature from the lesson soundscape", () => {
    const state = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: "machine" }
    ]);
    const output = soundOutput(state);
    expect(output.ambient).toEqual({ music: "piano-lofi", nature: "rain" });
    expect(output.ambientVolumes.music).toBe(DEFAULT_MUSIC_VOLUME);
    expect(output.ambientVolumes.nature).toBe(DEFAULT_NATURE_VOLUME);

    const switched = soundReducer(state, { type: "enterLesson", soundscape: "engine" });
    expect(soundOutput(switched).ambient).toEqual(autoMix("engine"));
  });

  it("plays one music and one nature track together with independent volumes", () => {
    const state = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: "orbit" },
      { type: "setMode", mode: "manual" },
      { type: "selectMusic", choice: "piano-calm" },
      { type: "selectNature", choice: "rain" },
      { type: "setMusicVolume", volume: 0.3 },
      { type: "setNatureVolume", volume: 0.8 }
    ]);
    const output = soundOutput(state);
    expect(output.ambient).toEqual({ music: "piano-calm", nature: "rain" });
    expect(output.ambientVolumes).toEqual({ music: 0.3, nature: 0.8 });
    expect(resolveSelection(state)).toEqual({ music: "piano-calm", nature: "rain" });
  });

  it("clamps volumes and stops the mix when both choices are none", () => {
    const state = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: "orbit" },
      { type: "setMode", mode: "manual" },
      { type: "selectMusic", choice: "none" },
      { type: "setMusicVolume", volume: 5 },
      { type: "setNatureVolume", volume: -2 }
    ]);
    expect(state.musicVolume).toBe(1);
    expect(state.natureVolume).toBe(0);
    expect(soundOutput(state).ambient).toBeNull();

    const natureOnly = soundReducer(state, { type: "selectNature", choice: "river" });
    const output = soundOutput(natureOnly);
    expect(output.ambient).toEqual({ music: "none", nature: "river" });
    expect(output.ambientVolumes).toEqual({ music: 0, nature: 0 });
  });

  it("seeds manual mode from the automatic mix in the lesson and ignores manual choices in auto", () => {
    const inLesson = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: "machine" }
    ]);
    const manual = soundReducer(inLesson, { type: "selectMusic", choice: "piano-calm" });
    expect(manual.mode).toBe("manual");
    expect(resolveSelection(manual)).toEqual({ music: "piano-calm", nature: "rain" });

    const backToAuto = soundReducer(manual, { type: "setMode", mode: "auto" });
    expect(resolveSelection(backToAuto)).toEqual(autoMix("machine"));
    expect(soundOutput(backToAuto).ambient).toEqual(autoMix("machine"));

    const manualAgain = soundReducer(backToAuto, { type: "setMode", mode: "manual" });
    expect(resolveSelection(manualAgain)).toEqual(autoMix("machine"));
  });

  it("is silent for lessons without soundscape and after leaving", () => {
    const silent = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: null }
    ]);
    expect(soundOutput(silent).ambient).toBeNull();

    const playing = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: "memory" }
    ]);
    expect(soundOutput(playing).ambient).toEqual(autoMix("memory"));
    const left = soundReducer(playing, { type: "leaveLesson" });
    expect(soundOutput(left).ambient).toBeNull();
    expect(soundOutput(left).preview).toBeNull();
  });

  it("stops on app background and on set to none, then resumes", () => {
    const playing = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: "memory" }
    ]);
    const background = soundReducer(playing, { type: "appStatus", status: "background" });
    expect(soundOutput(background).ambient).toBeNull();
    expect(soundOutput(background).effectsAllowed).toBe(false);
    const foreground = soundReducer(background, { type: "appStatus", status: "active" });
    expect(soundOutput(foreground).ambient).toEqual(autoMix("memory"));

    const off = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: "memory" },
      { type: "setMode", mode: "manual" },
      { type: "selectMusic", choice: "none" }
    ]);
    expect(soundOutput(off).ambient).toBeNull();

    const none = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: "memory" },
      { type: "setMode", mode: "manual" },
      { type: "selectMusic", choice: "none" },
      { type: "selectNature", choice: "none" }
    ]);
    expect(soundOutput(none).ambient).toBeNull();
  });

  it("mutes effects independently and ducks ambient slightly while an effect plays", () => {
    const playing = run([
      { type: "gesture" },
      { type: "enterLesson", soundscape: "engine" }
    ]);
    const normal = soundOutput(playing);
    expect(DUCK_FACTOR).toBeGreaterThanOrEqual(0.6);
    expect(DUCK_FACTOR).toBeLessThan(1);

    const ducked = soundReducer(playing, { type: "effectStarted" });
    const quiet = soundOutput(ducked);
    expect(quiet.ambient).toEqual(autoMix("engine"));
    expect(quiet.ambientVolumes.music).toBeLessThan(normal.ambientVolumes.music);
    expect(quiet.ambientVolumes.music).toBeGreaterThan(normal.ambientVolumes.music * 0.5);
    expect(quiet.effectsPlaying).toBe(1);

    const restored = soundReducer(ducked, { type: "effectEnded" });
    expect(soundOutput(restored).ambientVolumes).toEqual(normal.ambientVolumes);

    const noEffects = soundReducer(playing, { type: "setEffects", enabled: false });
    expect(soundOutput(noEffects).effectsAllowed).toBe(false);
    expect(soundOutput(noEffects).ambient).toEqual(autoMix("engine"));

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

  it("previews an option at once outside a lesson and stops on stopPreview", () => {
    const beforeGesture = soundReducer(initialSoundState, {
      type: "selectMusic",
      choice: "piano-lofi"
    });
    expect(soundOutput(beforeGesture).preview).toBeNull();

    const state = run([
      { type: "gesture" },
      { type: "selectMusic", choice: "piano-lofi" }
    ]);
    expect(state.mode).toBe("manual");
    expect(soundOutput(state).ambient).toBeNull();
    expect(soundOutput(state).preview).toEqual({
      kind: "music",
      id: "piano-lofi",
      volume: DEFAULT_MUSIC_VOLUME
    });

    const stopped = soundReducer(state, { type: "stopPreview" });
    expect(soundOutput(stopped).preview).toBeNull();

    const nature = soundReducer(stopped, { type: "selectNature", choice: "forest" });
    expect(soundOutput(nature).preview).toEqual({
      kind: "nature",
      id: "forest",
      volume: DEFAULT_NATURE_VOLUME
    });

    const silence = soundReducer(nature, { type: "selectMusic", choice: "none" });
    expect(soundOutput(silence).preview).toBeNull();
  });

  it("stops previews in background and never plays preview while a lesson is active", () => {
    const previewing = run([
      { type: "gesture" },
      { type: "selectNature", choice: "lake" }
    ]);
    const background = soundReducer(previewing, { type: "appStatus", status: "background" });
    expect(soundOutput(background).preview).toBeNull();
    const foreground = soundReducer(background, { type: "appStatus", status: "active" });
    expect(soundOutput(foreground).preview).toEqual({
      kind: "nature",
      id: "lake",
      volume: DEFAULT_NATURE_VOLUME
    });

    const inLesson = soundReducer(foreground, {
      type: "enterLesson",
      soundscape: "network"
    });
    // The manual audition choice persists into the lesson; no preview target.
    expect(inLesson.preview).toBeNull();
    expect(soundOutput(inLesson).preview).toBeNull();
    expect(soundOutput(inLesson).ambient).toEqual({ music: "none", nature: "lake" });

    const selected = soundReducer(inLesson, { type: "selectNature", choice: "rain" });
    expect(selected.preview).toBeNull();
    expect(soundOutput(selected).ambient).toEqual({
      music: "none",
      nature: "rain"
    });

    const left = soundReducer(selected, { type: "leaveLesson" });
    expect(soundOutput(left).ambient).toBeNull();
    expect(soundOutput(left).preview).toBeNull();
  });
});
