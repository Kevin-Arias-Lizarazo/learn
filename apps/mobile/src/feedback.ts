import { useCallback, useEffect, useState } from "react";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { createAudioPlayer } from "expo-audio";

export type FeedbackKind = "tap" | "correct" | "wrong" | "combo";

/**
 * Feedback service: short synthesized sounds + native haptics, with a persisted
 * mute toggle. Every audio/storage/haptics call is isolated so a failure can
 * never break a lesson.
 */
const MUTE_KEY = "learn.feedback.muted";

const SOUND_SOURCES: Record<FeedbackKind, number> = {
  tap: require("../assets/sounds/tap.wav"),
  correct: require("../assets/sounds/correct.wav"),
  wrong: require("../assets/sounds/wrong.wav"),
  combo: require("../assets/sounds/combo.wav")
};

type Player = ReturnType<typeof createAudioPlayer>;

let muted = false;
let hydrated = false;
const listeners = new Set<() => void>();
const players = new Map<FeedbackKind, Player>();

function notify(): void {
  listeners.forEach((listener) => {
    try {
      listener();
    } catch {
      // A broken subscriber must not affect feedback playback.
    }
  });
}

export function isFeedbackMuted(): boolean {
  return muted;
}

/** Load the persisted mute preference once (safe if storage is unavailable). */
export function hydrateFeedback(): void {
  if (hydrated) return;
  hydrated = true;
  try {
    AsyncStorage.getItem(MUTE_KEY)
      .then((stored: string | null) => {
        if (stored === null) return;
        const next = stored === "1" || stored === "true";
        if (next !== muted) {
          muted = next;
          notify();
        }
      })
      .catch(() => {
        // Keep the in-memory default when storage fails.
      });
  } catch {
    // Keep the in-memory default when storage fails.
  }
}

export function setFeedbackMuted(next: boolean): void {
  muted = next;
  notify();
  try {
    AsyncStorage.setItem(MUTE_KEY, next ? "1" : "0").catch(() => {
      // Preference persistence is best-effort.
    });
  } catch {
    // Preference persistence is best-effort.
  }
}

function getPlayer(kind: FeedbackKind): Player | null {
  const existing = players.get(kind);
  if (existing) return existing;
  try {
    const player = createAudioPlayer(SOUND_SOURCES[kind]);
    players.set(kind, player);
    return player;
  } catch {
    return null;
  }
}

function safePlay(kind: FeedbackKind): void {
  const player = getPlayer(kind);
  if (!player) return;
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
}

function triggerHaptic(kind: FeedbackKind): void {
  // Haptics are a silent no-op where unsupported (web).
  if (Platform.OS === "web") return;
  try {
    let run: Promise<void>;
    if (kind === "correct" || kind === "combo") {
      run = Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else if (kind === "wrong") {
      // Gentle warning-like tap, never a harsh error buzz.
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

export function playFeedback(kind: FeedbackKind): void {
  triggerHaptic(kind);
  if (muted) return;
  safePlay(kind);
}

/** Subscribe to the persisted mute toggle. */
export function useMuted(): [boolean, (next: boolean) => void] {
  const [value, setValue] = useState(muted);

  useEffect(() => {
    hydrateFeedback();
    setValue(muted);
    const onChange = () => setValue(muted);
    listeners.add(onChange);
    return () => {
      listeners.delete(onChange);
    };
  }, []);

  const update = useCallback((next: boolean) => setFeedbackMuted(next), []);
  return [value, update];
}
