import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedReaction,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
  type SharedValue
} from "react-native-reanimated";
import { markUserGesture, playSfx } from "../../audio/service";
import {
  ambientStrength,
  beatIndexAt,
  buildTimeline,
  type Timeline
} from "../../logic/timeline";
import { colors, motion, radii, spacing, typography } from "../../theme";
import type { VisualSpec } from "../../visuals/specs";

export const STORY_HEIGHT = 190;

/** Development gallery: a fixed moment, in ms, for every story below it. */
export const StoryFreeze = createContext<number | null>(null);

export interface StoryState {
  time: SharedValue<number>;
  ambient: SharedValue<number>;
  timeline: Timeline;
  beatIndex: number;
  paused: boolean;
  reduced: boolean;
  togglePause: () => void;
}

/**
 * Drives a diagram story: plays the timeline once at wall-clock speed, fires
 * beat effects in sync, keeps a gentle ambient loop after the story ends and
 * exposes pause. Reduced motion jumps straight to the final composed state.
 */
export function useVisualStory(spec: VisualSpec, replayKey: number): StoryState {
  const timeline = useMemo(() => buildTimeline(spec.beats), [spec]);
  const reduced = useReducedMotion();
  const time = useSharedValue(reduced ? timeline.total : 0);
  const ambient = useSharedValue(0);
  const [beatIndex, setBeatIndex] = useState(reduced ? timeline.beats.length - 1 : 0);
  const [paused, setPaused] = useState(false);
  const firedRef = useRef("");
  const frozenAt = useContext(StoryFreeze);

  const fireBeat = useCallback(
    (index: number, replay: number) => {
      const key = `${replay}:${index}`;
      if (firedRef.current === key) return;
      firedRef.current = key;
      const sfx = timeline.beats[index]?.sfx;
      if (sfx) playSfx(sfx);
    },
    [timeline]
  );

  useEffect(() => {
    cancelAnimation(time);
    cancelAnimation(ambient);
    setPaused(false);
    firedRef.current = "";

    if (frozenAt !== null) {
      time.value = frozenAt;
      setBeatIndex(beatIndexAt(frozenAt, timeline));
      return undefined;
    }

    if (reduced) {
      time.value = timeline.total;
      ambient.value = 0;
      setBeatIndex(timeline.beats.length - 1);
      return () => {
        cancelAnimation(time);
        cancelAnimation(ambient);
      };
    }

    setBeatIndex(0);
    time.value = 0;
    firedRef.current = `${replayKey}:0`;
    const firstSfx = timeline.beats[0]?.sfx;
    if (firstSfx) playSfx(firstSfx);
    time.value = withTiming(timeline.total, {
      duration: timeline.total,
      easing: Easing.linear
    });
    ambient.value = 0;
    ambient.value = withRepeat(
      withTiming(1, { duration: motion.visual.ambientCycle, easing: Easing.linear }),
      -1,
      false
    );

    return () => {
      cancelAnimation(time);
      cancelAnimation(ambient);
    };
  }, [replayKey, reduced, timeline, time, ambient, frozenAt]);

  const onBeat = useCallback(
    (index: number) => {
      setBeatIndex(index);
      if (reduced || frozenAt !== null || index === 0) return;
      fireBeat(index, replayKey);
    },
    [reduced, frozenAt, fireBeat, replayKey]
  );

  useAnimatedReaction(
    () => beatIndexAt(time.value, timeline),
    (index, previous) => {
      if (index !== previous) runOnJS(onBeat)(index);
    }
  );

  const togglePause = useCallback(() => {
    if (reduced) return;
    if (!paused) {
      cancelAnimation(time);
      cancelAnimation(ambient);
      setPaused(true);
      return;
    }
    const current = time.value;
    setPaused(false);
    if (current >= timeline.total) return;
    time.value = withTiming(timeline.total, {
      duration: timeline.total - current,
      easing: Easing.linear
    });
    ambient.value = withRepeat(
      withTiming(1, { duration: motion.visual.ambientCycle, easing: Easing.linear }),
      -1,
      false
    );
  }, [paused, reduced, time, ambient, timeline]);

  return { time, ambient, timeline, beatIndex, paused, reduced, togglePause };
}

interface FrameProps {
  story: StoryState;
  label: string;
  children: ReactNode;
}

/** Shared SVG frame, fixed-height caption area, pause control and static reduced view. */
export function VisualStoryFrame({ story, label, children }: FrameProps) {
  const { timeline, beatIndex, reduced, paused } = story;
  const index = Math.min(Math.max(beatIndex, 0), Math.max(0, timeline.beats.length - 1));
  const beat = timeline.beats[index];

  return (
    <View style={styles.wrapper}>
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={label}
        style={styles.frame}
      >
        <Svg width="100%" height={STORY_HEIGHT} viewBox="0 0 320 190">
          {children}
        </Svg>
      </View>

      {reduced ? (
        <View style={styles.captionList}>
          {timeline.beats.map((item, i) => (
            <Text key={i} style={styles.staticCaption}>
              {item.caption}
            </Text>
          ))}
        </View>
      ) : (
        <View style={styles.captionBox} accessibilityLiveRegion="polite">
          <Text style={styles.caption}>{beat?.caption ?? ""}</Text>
        </View>
      )}

      {!reduced ? (
        <View style={styles.controlsRow}>
          <Pressable
            onPress={() => {
              markUserGesture();
              story.togglePause();
            }}
            accessibilityRole="button"
            accessibilityLabel={paused ? "Reanudar animación" : "Pausar animación"}
            style={styles.controlButton}
          >
            {/* Drawn: Android turns the text symbols into colour emoji. */}
            <Svg width={12} height={12} viewBox="0 0 12 12">
              <Path d={paused ? "M2 1l9 5-9 5z" : "M2 1h3v10H2zM7 1h3v10H7z"} fill={colors.primaryBright} />
            </Svg>
            <Text style={styles.controlText}>{paused ? "Reanudar" : "Pausar"}</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

export { ambientStrength };

/** 0..1 window helper used inside animated props. */
export function windowProgress(
  elapsed: number,
  start: number,
  end: number
): number {
  "worklet";
  if (end <= start) return elapsed >= end ? 1 : 0;
  const value = (elapsed - start) / (end - start);
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

/** Smooth 0..1 ambient pulse that only breathes once the story is complete. */
export function ambientPulse(ambient: number, done: number): number {
  "worklet";
  if (done <= 0) return 0;
  return done * (0.5 + 0.5 * Math.sin(ambient * Math.PI * 2));
}

export function ambientDrift(ambient: number, done: number): number {
  "worklet";
  if (done <= 0) return 0;
  return done * Math.sin(ambient * Math.PI * 2);
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs },
  frame: {
    width: "100%",
    height: STORY_HEIGHT,
    borderRadius: radii.lg,
    backgroundColor: colors.bgGlow,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    overflow: "hidden"
  },
  captionBox: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: spacing.sm
  },
  caption: {
    ...typography.caption,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSoft
  },
  captionList: {
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  staticCaption: {
    ...typography.caption,
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSoft
  },
  controlsRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: spacing.xs
  },
  controlButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    minHeight: 32,
    flexDirection: "row",
    gap: spacing.xs,
    alignItems: "center",
    justifyContent: "center"
  },
  controlText: { ...typography.caption, color: colors.primaryBright }
});
