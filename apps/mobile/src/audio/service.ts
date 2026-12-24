import { useCallback, useEffect, useState } from "react";
import { AppState, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { createAudioPlayer, setAudioModeAsync } from "expo-audio";
import type { LessonSoundscape } from "@learn/shared";
import { motion } from "../theme";
import {
  DUCK_MS,
  FEEDBACK_VOLUMES,
  SFX_VOLUME,
  type FeedbackSoundKind,
  type SfxKind
} from "./manifest";
import { FEEDBACK_SOURCES, SFX_SOURCES, TRACK_SOURCES } from "./sources";
import {
  TRACKS,
  clampVolume,
  DEFAULT_MUSIC,
  type MusicChoice,
  type NatureChoice,
  type SoundMode,
  type TrackId,
  type TrackInfo
} from "./catalog";
import {
  fadeInGain,
  fadeOutGain,
  loopCrossfade,
  type LoopCrossfade
} from "./crossfade";
import {
  EFFECTS_KEY,
  LEGACY_MUTE_KEY,
  MODE_KEY,
  MUSIC_KEY,
  MUSIC_VOLUME_KEY,
  NATURE_KEY,
  NATURE_VOLUME_KEY,
  migrateAudioPrefs,
  serializeBool,
  serializeVolume,
  type AudioPrefs
} from "../logic/audioPrefs";
import {
  initialSoundState,
  soundOutput,
  soundReducer,
  type AppStatus,
  type SoundAction,
  type SoundOutput,
  type SoundState
} from "../logic/soundscape";

/**
 * Audio runtime: up to one music and one nature track (crossfaded loops,
 * independent volumes, ducked under effects), a preview channel outside
 * lessons, pooled one-shot effects/feedback, persisted preferences and
 * app-state/foreground handling. All failures are swallowed so audio can
 * never break a lesson.
 */

type Player = ReturnType<typeof createAudioPlayer>;
type ChannelKey = "music" | "nature" | "preview";

let state: SoundState = initialSoundState;
const listeners = new Set<() => void>();

interface Ramp {
  from: number;
  to: number;
  startAt: number;
  ms: number;
}

interface LoopSlot {
  player: Player;
  startedAt: number;
  crossfadeIn: number | null;
  nextStarted: boolean;
}

interface Channel {
  key: ChannelKey;
  track: TrackInfo;
  plan: LoopCrossfade;
  slots: LoopSlot[];
  gain: Ramp;
  volume: Ramp;
  releasing: boolean;
}

const channels = new Map<ChannelKey, Channel>();
let ticker: ReturnType<typeof setInterval> | null = null;
const players = new Map<string, Player>();
const effectTimers = new Set<ReturnType<typeof setTimeout>>();
const pendingWrites = new Map<
  string,
  { value: string; timer: ReturnType<typeof setTimeout> }
>();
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

function rampAt(ramp: Ramp, now: number): number {
  if (ramp.ms <= 0) return ramp.to;
  const k = Math.max(0, Math.min(1, (now - ramp.startAt) / ramp.ms));
  return ramp.from + (ramp.to - ramp.from) * k;
}

function rampDone(ramp: Ramp, now: number): boolean {
  return now >= ramp.startAt + ramp.ms;
}

function applyPlayerVolume(player: Player, value: number): void {
  try {
    player.volume = Math.max(0, Math.min(1, value));
  } catch {
    // Ignore volume failures on unsupported platforms.
  }
}

function createSlot(
  trackId: TrackId,
  now: number,
  crossfadeIn: number | null
): LoopSlot | null {
  let player: Player;
  try {
    player = createAudioPlayer(TRACK_SOURCES[trackId]);
    player.loop = false;
    player.volume = 0;
    player.play();
  } catch {
    return null;
  }
  return { player, startedAt: now, crossfadeIn, nextStarted: false };
}

function releaseSlot(slot: LoopSlot): void {
  try {
    slot.player.pause();
  } catch {
    // Ignore release failures.
  }
  try {
    slot.player.remove();
  } catch {
    // Ignore release failures.
  }
}

function releaseChannel(key: ChannelKey): void {
  const channel = channels.get(key);
  if (!channel) return;
  channels.delete(key);
  for (const slot of channel.slots) releaseSlot(slot);
  channel.slots = [];
}

function createChannel(
  key: ChannelKey,
  trackId: TrackId,
  volume: number,
  now: number
): void {
  const track = TRACKS[trackId];
  if (!track) return;
  const plan = loopCrossfade(track.durationSeconds, track.contentEndSeconds);
  const slot = createSlot(trackId, now, null);
  if (!slot) return;
  channels.set(key, {
    key,
    track,
    plan,
    slots: [slot],
    gain: { from: 0, to: 1, startAt: now, ms: motion.audio.fadeIn },
    volume: { from: 0, to: clampVolume(volume), startAt: now, ms: motion.audio.duck },
    releasing: false
  });
}

function startTicker(): void {
  if (ticker !== null) return;
  ticker = setInterval(() => {
    try {
      tickChannels();
    } catch {
      // Audio tick failures stay silent.
    }
  }, motion.audio.rampStep);
}

function stopTicker(): void {
  if (ticker !== null) {
    clearInterval(ticker);
    ticker = null;
  }
}

/**
 * Advances every channel: fades out/releases outgoing crossfade slots, starts
 * the next overlapping copy of the same recording just before the content end
 * and applies the combined gain/volume/duck envelope.
 */
function tickChannels(): void {
  if (channels.size === 0) {
    stopTicker();
    return;
  }
  const now = Date.now();
  for (const [key, channel] of [...channels.entries()]) {
    const gain = rampAt(channel.gain, now);
    const base = rampAt(channel.volume, now);
    if (channel.releasing && rampDone(channel.gain, now)) {
      releaseChannel(key);
      continue;
    }
    const plan = channel.plan;

    // Outgoing slots fade out over the crossfade window and are released.
    let index = 0;
    while (channel.slots.length > 1 && index < channel.slots.length - 1) {
      const slot = channel.slots[index];
      if (!slot) break;
      const elapsed = (now - slot.startedAt) / 1000;
      const progress =
        plan.crossfade > 0 ? (elapsed - plan.switchAt) / plan.crossfade : 1;
      if (progress >= 1 || elapsed >= plan.releaseAt) {
        releaseSlot(slot);
        channel.slots.splice(index, 1);
        continue;
      }
      applyPlayerVolume(slot.player, base * gain * fadeOutGain(progress));
      index += 1;
    }

    const newest = channel.slots[channel.slots.length - 1];
    if (!newest) {
      releaseChannel(key);
      continue;
    }
    const elapsed = (now - newest.startedAt) / 1000;
    if (!newest.nextStarted && plan.contentEnd > 0 && elapsed >= plan.switchAt) {
      const next = createSlot(channel.track.id, now, plan.crossfade);
      if (next) {
        newest.nextStarted = true;
        channel.slots.push(next);
      }
    }
    const current = channel.slots[channel.slots.length - 1];
    if (current) {
      const currentElapsed = (now - current.startedAt) / 1000;
      const env =
        current.crossfadeIn !== null && current.crossfadeIn > 0
          ? fadeInGain(currentElapsed / current.crossfadeIn)
          : 1;
      applyPlayerVolume(current.player, base * gain * env);
    }
  }
  if (channels.size === 0) stopTicker();
}

function rampChannelVolume(channel: Channel, target: number, now: number): void {
  const next = clampVolume(target);
  if (Math.abs(channel.volume.to - next) < 0.0005) return;
  const current = rampAt(channel.volume, now);
  channel.volume = {
    from: current,
    to: next,
    startAt: now,
    ms: motion.audio.duck
  };
}

function rampChannelGain(channel: Channel, target: number, ms: number, now: number): void {
  if (channel.gain.to === target) return;
  channel.gain = {
    from: rampAt(channel.gain, now),
    to: target,
    startAt: now,
    ms
  };
}

function syncAudio(): void {
  const now = Date.now();
  const output = soundOutput(state);
  const desired = new Map<ChannelKey, { trackId: TrackId; volume: number }>();

  if (output.ambient) {
    if (output.ambient.music !== "none") {
      desired.set("music", {
        trackId: output.ambient.music,
        volume: output.ambientVolumes.music
      });
    }
    if (output.ambient.nature !== "none") {
      desired.set("nature", {
        trackId: output.ambient.nature,
        volume: output.ambientVolumes.nature
      });
    }
  }
  if (output.preview) {
    desired.set("preview", {
      trackId: output.preview.id,
      volume: output.preview.volume
    });
  }

  // Never play two copies of the same recording outside the crossfade window.
  const previewTrack = desired.get("preview")?.trackId;
  if (previewTrack) {
    for (const [key, channel] of [...channels.entries()]) {
      if (key !== "preview" && channel.track.id === previewTrack) {
        releaseChannel(key);
      }
    }
  }

  for (const [key, channel] of [...channels.entries()]) {
    const want = desired.get(key);
    if (!want) {
      if (!channel.releasing) {
        channel.releasing = true;
        rampChannelGain(channel, 0, motion.audio.fadeOut, now);
      }
      continue;
    }
    if (channel.track.id !== want.trackId) {
      releaseChannel(key);
      continue;
    }
    if (channel.releasing) {
      channel.releasing = false;
      rampChannelGain(channel, 1, motion.audio.fadeIn, now);
    }
    rampChannelVolume(channel, want.volume, now);
  }

  for (const [key, want] of desired) {
    if (channels.has(key)) continue;
    createChannel(key, want.trackId, want.volume, now);
  }

  if (channels.size > 0) {
    startTicker();
    tickChannels();
  } else {
    stopTicker();
  }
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
  if (existing) {
    applyPlayerVolume(existing, volume);
    return existing;
  }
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
  playOneShot(`feedback:${kind}`, FEEDBACK_SOURCES[kind], FEEDBACK_VOLUMES[kind], duckMs);
}

export function playSfx(kind: SfxKind): void {
  const duckMs = kind === "unlock" || kind === "arrive" ? 420 : DUCK_MS;
  playOneShot(`sfx:${kind}`, SFX_SOURCES[kind], SFX_VOLUME, duckMs);
}

export function enterLessonSoundscape(soundscape: LessonSoundscape | null): void {
  dispatch({ type: "enterLesson", soundscape }, true);
}

export function leaveLessonSoundscape(): void {
  dispatch({ type: "leaveLesson" }, true);
}

export function getAudioPrefs(): AudioPrefs {
  return {
    mode: state.mode,
    music: state.music,
    nature: state.nature,
    musicVolume: state.musicVolume,
    natureVolume: state.natureVolume,
    effects: state.effectsEnabled
  };
}

function persistValue(key: string, value: string): void {
  try {
    AsyncStorage.setItem(key, value).catch(() => {
      // Preference persistence is best-effort.
    });
  } catch {
    // Preference persistence is best-effort.
  }
}

function persistSoon(key: string, value: string): void {
  const pending = pendingWrites.get(key);
  if (pending) clearTimeout(pending.timer);
  const timer = setTimeout(() => {
    pendingWrites.delete(key);
    persistValue(key, value);
  }, 250);
  pendingWrites.set(key, { value, timer });
}

function flushPendingWrites(): void {
  for (const [key, pending] of pendingWrites) {
    clearTimeout(pending.timer);
    persistValue(key, pending.value);
  }
  pendingWrites.clear();
}

function persistSelection(): void {
  persistValue(MODE_KEY, state.mode);
  persistValue(MUSIC_KEY, state.music);
  persistValue(NATURE_KEY, state.nature);
}

export function setSoundMode(mode: SoundMode): void {
  markUserGesture();
  dispatch({ type: "setMode", mode }, true);
  persistSelection();
}

export function selectMusic(choice: MusicChoice): void {
  markUserGesture();
  dispatch({ type: "selectMusic", choice }, true);
  persistSelection();
}

export function selectNature(choice: NatureChoice): void {
  markUserGesture();
  dispatch({ type: "selectNature", choice }, true);
  persistSelection();
}

/** Legacy boolean bridge: true picks the default music, false picks none. */
export function setMusicEnabled(enabled: boolean): void {
  selectMusic(enabled ? DEFAULT_MUSIC : "none");
}

export function setMusicVolume(volume: number): void {
  markUserGesture();
  dispatch({ type: "setMusicVolume", volume }, true);
  persistSoon(MUSIC_VOLUME_KEY, serializeVolume(state.musicVolume));
}

export function setNatureVolume(volume: number): void {
  markUserGesture();
  dispatch({ type: "setNatureVolume", volume }, true);
  persistSoon(NATURE_VOLUME_KEY, serializeVolume(state.natureVolume));
}

export function setEffectsEnabled(enabled: boolean): void {
  markUserGesture();
  dispatch({ type: "setEffects", enabled }, true);
  persistValue(EFFECTS_KEY, serializeBool(enabled));
}

export function stopPreview(): void {
  dispatch({ type: "stopPreview" }, true);
}

async function hydratePreferences(): Promise<void> {
  try {
    const [mode, music, nature, musicVolume, natureVolume, effects, legacyMuted] =
      await Promise.all([
        AsyncStorage.getItem(MODE_KEY),
        AsyncStorage.getItem(MUSIC_KEY),
        AsyncStorage.getItem(NATURE_KEY),
        AsyncStorage.getItem(MUSIC_VOLUME_KEY),
        AsyncStorage.getItem(NATURE_VOLUME_KEY),
        AsyncStorage.getItem(EFFECTS_KEY),
        AsyncStorage.getItem(LEGACY_MUTE_KEY)
      ]);
    const { prefs, write } = migrateAudioPrefs({
      mode,
      music,
      nature,
      musicVolume,
      natureVolume,
      effects,
      legacyMuted
    });
    state = {
      ...state,
      mode: prefs.mode,
      music: prefs.music,
      nature: prefs.nature,
      musicVolume: prefs.musicVolume,
      natureVolume: prefs.natureVolume,
      effectsEnabled: prefs.effects
    };
    for (const [key, value] of Object.entries(write)) {
      if (typeof value === "string") persistValue(key, value);
    }
    syncAudio();
    notifyListeners();
  } catch {
    // Storage failure keeps default preferences.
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
  for (const key of [...channels.keys()]) releaseChannel(key);
  stopTicker();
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
  flushPendingWrites();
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

export function getSoundState(): SoundState {
  return state;
}

/** Subscribe to the full sound state (preferences, lesson soundscape, preview). */
export function useSoundState(): SoundState {
  const [snapshot, setSnapshot] = useState<SoundState>(() => state);

  useEffect(() => {
    void initAudio();
    const onChange = () => setSnapshot(state);
    listeners.add(onChange);
    onChange();
    return () => {
      listeners.delete(onChange);
    };
  }, []);

  return snapshot;
}

/** Subscribe to the persisted sound preferences with their setters. */
export function useAudioPrefs(): AudioPrefs & {
  setMode: (mode: SoundMode) => void;
  setMusic: (choice: MusicChoice) => void;
  setNature: (choice: NatureChoice) => void;
  setMusicVolume: (volume: number) => void;
  setNatureVolume: (volume: number) => void;
  setEffects: (next: boolean) => void;
} {
  const snapshot = useSoundState();
  const setMode = useCallback((mode: SoundMode) => setSoundMode(mode), []);
  const setMusic = useCallback((choice: MusicChoice) => selectMusic(choice), []);
  const setNature = useCallback((choice: NatureChoice) => selectNature(choice), []);
  const setMusicVolumeCb = useCallback((volume: number) => setMusicVolume(volume), []);
  const setNatureVolumeCb = useCallback(
    (volume: number) => setNatureVolume(volume),
    []
  );
  const setEffects = useCallback((next: boolean) => setEffectsEnabled(next), []);
  return {
    mode: snapshot.mode,
    music: snapshot.music,
    nature: snapshot.nature,
    musicVolume: snapshot.musicVolume,
    natureVolume: snapshot.natureVolume,
    effects: snapshot.effectsEnabled,
    setMode,
    setMusic,
    setNature,
    setMusicVolume: setMusicVolumeCb,
    setNatureVolume: setNatureVolumeCb,
    setEffects
  };
}

/** Lesson hook: routes the lesson's soundscape to the ambient channels. */
export function useLessonAudio(soundscape: LessonSoundscape | null | undefined): void {
  useEffect(() => {
    void initAudio();
    enterLessonSoundscape(soundscape ?? null);
    return () => {
      leaveLessonSoundscape();
    };
  }, [soundscape]);
}

export type { SoundOutput };
