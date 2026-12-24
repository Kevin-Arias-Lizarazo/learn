import { useCallback, useEffect, useState } from "react";
import { AppState, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { createAudioPlayer, setAudioModeAsync } from "expo-audio";
import type { LessonSoundscape } from "@learn/shared";
import { motion } from "../theme";
import { DUCK_MS, type FeedbackSoundKind, type SfxKind } from "./manifest";
import { FEEDBACK_SOURCES, SFX_SOURCES, SOUNDSCAPE_SOURCES } from "./sources";
import {
  EFFECTS_KEY,
  LEGACY_MUTE_KEY,
  MUSIC_KEY,
  migrateAudioPrefs
} from "../logic/audioPrefs";
import {
  initialSoundState,
  soundOutput,
  soundReducer,
  type AppStatus,
  type SoundAction,
  type SoundState
} from "../logic/soundscape";

/**
 * Audio runtime: one ambient player at a time (looping, faded, ducked),
 * pooled one-shot effects/feedback, persisted music/effects switches and
 * app-state/foreground handling. All failures are swallowed so audio can
 * never break a lesson.
 */

type Player = ReturnType<typeof createAudioPlayer>;

let state: SoundState = initialSoundState;
const listeners = new Set<() => void>();

interface AmbientHandle {
  soundscape: LessonSoundscape;
  player: Player;
  timer: ReturnType<typeof setInterval> | null;
  volume: number;
  releasing: boolean;
}

let ambient: AmbientHandle | null = null;
const players = new Map<string, Player>();
const effectTimers = new Set<ReturnType<typeof setTimeout>>();
let appSubscription: { remove(): void } | null = null;
let hydration: Promise<void> | null = null;
let initialized = false;

function notifyListeners(): void {
  listeners.forEach((listener) => {
    try {
      listener();
    } catch {
      // A broken subscriber must not affect playback.
    }
  });
}

function applyVolume(handle: AmbientHandle, value: number): void {
  handle.volume = value;
  try {
    handle.player.volume = value;
  } catch {
    // Ignore volume failures on unsupported platforms.
  }
}

function stopAmbientTimer(handle: AmbientHandle): void {
  if (handle.timer !== null) {
    clearInterval(handle.timer);
    handle.timer = null;
  }
}

function releaseAmbient(handle: AmbientHandle): void {
  stopAmbientTimer(handle);
  try {
    handle.player.pause();
  } catch {
    // Ignore release failures.
  }
  try {
    handle.player.remove();
  } catch {
    // Ignore release failures.
  }
  if (ambient === handle) ambient = null;
}

/** Fade the ambient player to a target volume; runs at most one timer per handle. */
function rampAmbient(
  handle: AmbientHandle,
  target: number,
  ms: number,
  onDone?: () => void
): void {
  stopAmbientTimer(handle);
  const clamped = Math.max(0, Math.min(1, target));
  const start = handle.volume;
  if (ms <= 0) {
    applyVolume(handle, clamped);
    onDone?.();
    return;
  }
  const stepMs = motion.audio.rampStep;
  const steps = Math.max(1, Math.round(ms / stepMs));
  let step = 0;
  handle.timer = setInterval(() => {
    step += 1;
    const k = Math.min(1, step / steps);
    applyVolume(handle, start + (clamped - start) * k);
    if (k >= 1) {
      stopAmbientTimer(handle);
      onDone?.();
    }
  }, stepMs);
}

function startAmbient(soundscape: LessonSoundscape, volume: number): void {
  let player: Player;
  try {
    player = createAudioPlayer(SOUNDSCAPE_SOURCES[soundscape]);
    player.loop = true;
    player.volume = 0;
    player.play();
  } catch {
    return;
  }
  const handle: AmbientHandle = {
    soundscape,
    player,
    timer: null,
    volume: 0,
    releasing: false
  };
  ambient = handle;
  rampAmbient(handle, volume, motion.audio.fadeIn);
}

function syncAudio(): void {
  const output = soundOutput(state);
  const desired = output.ambient;

  if (!desired) {
    if (!ambient || ambient.releasing) return;
    ambient.releasing = true;
    const handle = ambient;
    rampAmbient(handle, 0, motion.audio.fadeOut, () => {
      if (ambient === handle && handle.releasing) releaseAmbient(handle);
    });
    return;
  }

  if (!ambient) {
    startAmbient(desired, output.volume);
    return;
  }

  if (ambient.soundscape !== desired) {
    // Fast navigation: stop the old ambient before starting the new one so
    // only one ambient player is ever audible.
    releaseAmbient(ambient);
    startAmbient(desired, output.volume);
    return;
  }

  ambient.releasing = false;
  try {
    if (!ambient.player.playing) ambient.player.play();
  } catch {
    // Ignore play failures.
  }
  rampAmbient(ambient, output.volume, motion.audio.duck);
}

function dispatch(action: SoundAction, notify = false): void {
  const next = soundReducer(state, action);
  if (next === state) return;
  state = next;
  syncAudio();
  if (notify) notifyListeners();
}

function getOneShotPlayer(key: string, source: number, volume: number): Player | null {
  const existing = players.get(key);
  if (existing) return existing;
  try {
    const player = createAudioPlayer(source);
    player.volume = volume;
    players.set(key, player);
    return player;
  } catch {
    return null;
  }
}

function playOneShot(key: string, source: number, volume: number, duckMs: number): void {
  const output = soundOutput(state);
  if (!output.effectsAllowed) return;
  const player = getOneShotPlayer(key, source, volume);
  if (!player) return;

  dispatch({ type: "effectStarted" });

  const start = () => {
    try {
      player.play();
    } catch {
      // Audio failure is silent and never breaks the lesson.
    }
  };
  try {
    const seek = player.seekTo(0);
    if (seek && typeof seek.then === "function") {
      seek.then(start).catch(start);
    } else {
      start();
    }
  } catch {
    start();
  }

  const timer = setTimeout(() => {
    effectTimers.delete(timer);
    dispatch({ type: "effectEnded" });
  }, duckMs);
  effectTimers.add(timer);
}

function triggerHaptic(kind: FeedbackSoundKind): void {
  if (Platform.OS === "web") return;
  try {
    let run: Promise<void>;
    if (kind === "correct" || kind === "combo") {
      run = Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else if (kind === "wrong") {
      run = Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else {
      run = Haptics.selectionAsync();
    }
    Promise.resolve(run).catch(() => {
      // Haptics may be unavailable on simulators/emulators.
    });
  } catch {
    // Haptics failure never breaks the lesson.
  }
}

export function markUserGesture(): void {
  if (state.gestureSeen) return;
  dispatch({ type: "gesture" });
}

export function playFeedback(kind: FeedbackSoundKind): void {
  markUserGesture();
  triggerHaptic(kind);
  const duckMs = kind === "correct" || kind === "combo" ? 560 : DUCK_MS;
  playOneShot(`feedback:${kind}`, FEEDBACK_SOURCES[kind], 0.85, duckMs);
}

export function playSfx(kind: SfxKind): void {
  const duckMs = kind === "unlock" || kind === "arrive" ? 420 : DUCK_MS;
  playOneShot(`sfx:${kind}`, SFX_SOURCES[kind], 0.8, duckMs);
}

export function enterLessonSoundscape(soundscape: LessonSoundscape | null): void {
  dispatch({ type: "enterLesson", soundscape });
}

export function leaveLessonSoundscape(): void {
  dispatch({ type: "leaveLesson" });
}

export function getAudioPrefs(): { music: boolean; effects: boolean } {
  return { music: state.musicEnabled, effects: state.effectsEnabled };
}

function persist(key: string, enabled: boolean): void {
  try {
    AsyncStorage.setItem(key, enabled ? "1" : "0").catch(() => {
      // Preference persistence is best-effort.
    });
  } catch {
    // Preference persistence is best-effort.
  }
}

export function setMusicEnabled(enabled: boolean): void {
  dispatch({ type: "setMusic", enabled }, true);
  persist(MUSIC_KEY, enabled);
}

export function setEffectsEnabled(enabled: boolean): void {
  dispatch({ type: "setEffects", enabled }, true);
  persist(EFFECTS_KEY, enabled);
}

async function hydratePreferences(): Promise<void> {
  try {
    const [music, effects, legacyMuted] = await Promise.all([
      AsyncStorage.getItem(MUSIC_KEY),
      AsyncStorage.getItem(EFFECTS_KEY),
      AsyncStorage.getItem(LEGACY_MUTE_KEY)
    ]);
    const { prefs, write } = migrateAudioPrefs({ music, effects, legacyMuted });
    state = { ...state, musicEnabled: prefs.music, effectsEnabled: prefs.effects };
    for (const [key, value] of Object.entries(write)) {
      if (typeof value === "string") {
        AsyncStorage.setItem(key, value).catch(() => {
          // Migration persistence is best-effort.
        });
      }
    }
    syncAudio();
    notifyListeners();
  } catch {
    // Storage failure keeps default enabled preferences.
  }
}

function configureAudioMode(): void {
  try {
    void setAudioModeAsync({
      playsInSilentMode: false,
      interruptionMode: "mixWithOthers",
      shouldPlayInBackground: false
    }).catch(() => {
      // Audio mode is best-effort on unsupported platforms.
    });
  } catch {
    // Audio mode is best-effort on unsupported platforms.
  }
}

function startAppStateListener(): void {
  if (appSubscription) return;
  try {
    appSubscription = AppState.addEventListener("change", (next) => {
      const status: AppStatus =
        next === "active" ? "active" : next === "background" ? "background" : "inactive";
      dispatch({ type: "appStatus", status });
    });
  } catch {
    appSubscription = null;
  }
}

export function initAudio(): Promise<void> {
  if (hydration) return hydration;
  initialized = true;
  startAppStateListener();
  configureAudioMode();
  hydration = hydratePreferences();
  return hydration;
}

/** Release every runtime player/timer (used when the app root unmounts). */
export function disposeAudio(): void {
  if (appSubscription) {
    appSubscription.remove();
    appSubscription = null;
  }
  if (ambient) releaseAmbient(ambient);
  for (const timer of effectTimers) clearTimeout(timer);
  effectTimers.clear();
  for (const player of players.values()) {
    try {
      player.pause();
      player.remove();
    } catch {
      // Ignore release failures.
    }
  }
  players.clear();
  initialized = false;
  hydration = null;
}

/** App-level hook: starts audio, listens to app state, cleans up on unmount. */
export function useAudioRuntime(): void {
  useEffect(() => {
    void initAudio();
    return () => {
      if (initialized) disposeAudio();
    };
  }, []);
}

/** Subscribe to the persisted music/effects switches. */
export function useAudioPrefs(): {
  music: boolean;
  effects: boolean;
  setMusic: (next: boolean) => void;
  setEffects: (next: boolean) => void;
} {
  const [prefs, setPrefs] = useState(() => getAudioPrefs());

  useEffect(() => {
    void initAudio();
    const onChange = () => setPrefs(getAudioPrefs());
    listeners.add(onChange);
    onChange();
    return () => {
      listeners.delete(onChange);
    };
  }, []);

  const setMusic = useCallback((next: boolean) => setMusicEnabled(next), []);
  const setEffects = useCallback((next: boolean) => setEffectsEnabled(next), []);
  return { ...prefs, setMusic, setEffects };
}

/** Lesson hook: routes the lesson's soundscape to the single ambient player. */
export function useLessonAudio(soundscape: LessonSoundscape | null | undefined): void {
  useEffect(() => {
    void initAudio();
    enterLessonSoundscape(soundscape ?? null);
    return () => {
      leaveLessonSoundscape();
    };
  }, [soundscape]);
}
