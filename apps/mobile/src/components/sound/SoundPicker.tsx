import React, { useCallback, useEffect, useMemo, useRef } from "react";
import {
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent
} from "react-native";
import {
  MUSIC_OPTIONS,
  NATURE_OPTIONS,
  SOUND_MODE_OPTIONS,
  autoMix,
  clampVolume,
  labelForChoice,
  type MusicChoice,
  type NatureChoice,
  type SoundMode
} from "../../audio/catalog";
import {
  selectMusic,
  selectNature,
  setEffectsEnabled,
  setMusicVolume,
  setNatureVolume,
  setSoundMode,
  stopPreview,
  useSoundState
} from "../../audio/service";
import { resolveSelection } from "../../logic/soundscape";
import { AnimatedCard } from "../kit/AnimatedCard";
import { colors, radii, spacing, typography } from "../../theme";

interface RadioOptionProps {
  label: string;
  checked: boolean;
  onPress: () => void;
}

/** Accessible radio option with keyboard activation on web. */
function RadioOption({ label, checked, onPress }: RadioOptionProps) {
  return (
    <Pressable
      onPress={onPress}
      onKeyDown={(event) => {
        const key = event.nativeEvent.key;
        if (key === "Enter" || key === " ") {
          event.preventDefault();
          onPress();
        }
      }}
      accessibilityRole="radio"
      role="radio"
      accessibilityLabel={label}
      accessibilityState={{ checked, selected: checked }}
      aria-checked={checked}
      focusable
      tabIndex={0}
      style={({ pressed }) => [
        styles.option,
        checked ? styles.optionOn : styles.optionOff,
        pressed && styles.pressed
      ]}
    >
      <View style={[styles.dot, checked ? styles.dotOn : styles.dotOff]} />
      <Text style={[styles.optionLabel, checked && styles.optionLabelOn]}>{label}</Text>
    </Pressable>
  );
}

interface SliderProps {
  label: string;
  value: number;
  onChange: (next: number) => void;
}

const SLIDER_STEP = 0.05;

/** Simple accessible volume slider: touch/mouse drag, arrows, screen readers. */
function VolumeSlider({ label, value, onChange }: SliderProps) {
  const widthRef = useRef(0);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const percent = Math.round(clampVolume(value) * 100);

  const setFromLocation = useCallback((x: number) => {
    const width = widthRef.current;
    if (width <= 0) return;
    onChangeRef.current(clampVolume(x / width));
  }, []);

  const responder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: (event: GestureResponderEvent) => {
          setFromLocation(event.nativeEvent.locationX);
        },
        onPanResponderMove: (event: GestureResponderEvent) => {
          setFromLocation(event.nativeEvent.locationX);
        }
      }),
    [setFromLocation]
  );

  const step = useCallback(
    (delta: number) => {
      onChangeRef.current(clampVolume(value + delta));
    },
    [value]
  );

  return (
    <View style={styles.sliderBlock}>
      <View style={styles.sliderHeader}>
        <Text style={styles.sliderLabel}>{label}</Text>
        <Text style={styles.sliderValue}>{percent}%</Text>
      </View>
      <View
        {...responder.panHandlers}
        onLayout={(event) => {
          widthRef.current = event.nativeEvent.layout.width;
        }}
        accessible
        focusable
        tabIndex={0}
        accessibilityRole="adjustable"
        role="slider"
        accessibilityLabel={label}
        accessibilityValue={{ min: 0, max: 100, now: percent, text: `${percent}%` }}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={`${percent}%`}
        accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
        onAccessibilityAction={(event) => {
          const action = event.nativeEvent.actionName;
          if (action === "increment") step(SLIDER_STEP);
          else if (action === "decrement") step(-SLIDER_STEP);
        }}
        onKeyDown={(event) => {
          const key = event.nativeEvent.key;
          let next: number | null = null;
          if (key === "ArrowLeft" || key === "ArrowDown") next = value - SLIDER_STEP;
          else if (key === "ArrowRight" || key === "ArrowUp") next = value + SLIDER_STEP;
          else if (key === "Home") next = 0;
          else if (key === "End") next = 1;
          if (next !== null) {
            event.preventDefault();
            onChangeRef.current(clampVolume(next));
          }
        }}
        style={styles.sliderHit}
      >
        <View style={styles.sliderTrack}>
          <View style={[styles.sliderFill, { width: `${percent}%` }]} />
        </View>
        <View style={[styles.sliderKnob, { left: `${percent}%` }]} />
      </View>
    </View>
  );
}

function autoHint(lessonSoundscape: Parameters<typeof autoMix>[0]): string {
  if (!lessonSoundscape) {
    return "En las lecciones suena una combinación suave según el tema.";
  }
  const mix = autoMix(lessonSoundscape);
  const parts: string[] = [];
  if (mix.music !== "none") parts.push(labelForChoice("music", mix.music));
  if (mix.nature !== "none") parts.push(labelForChoice("nature", mix.nature));
  if (parts.length === 0) return "Automático: silencio en esta lección.";
  return `Según esta lección: ${parts.join(" + ")}.`;
}

/**
 * Self-contained sound selector: mode, music, nature, independent volumes and
 * effects. No required props, so the quick menu can render it directly; tapping
 * an option persists it and previews it at once.
 */
export function SoundPicker() {
  const snapshot = useSoundState();
  const selection = resolveSelection(snapshot);

  useEffect(() => {
    return () => {
      // Stops the audition when the picker leaves the screen; an active lesson
      // keeps playing its own ambient mix.
      stopPreview();
    };
  }, []);

  const tagline =
    snapshot.mode === "auto"
      ? autoHint(snapshot.lessonSoundscape)
      : "Podés combinar una música y un sonido de la naturaleza.";

  return (
    <AnimatedCard style={styles.root}>
      <Text style={styles.title} accessibilityRole="header" role="heading">
        Sonido
      </Text>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Modo</Text>
        <View
          style={styles.optionsRow}
          accessibilityRole="radiogroup"
          role="radiogroup"
          accessibilityLabel="Modo"
        >
          {SOUND_MODE_OPTIONS.map((option) => (
            <RadioOption
              key={option.id}
              label={option.label}
              checked={snapshot.mode === option.id}
              onPress={() => setSoundMode(option.id as SoundMode)}
            />
          ))}
        </View>
        <Text style={styles.hint}>{tagline}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Música</Text>
        <View
          style={styles.optionsRow}
          accessibilityRole="radiogroup"
          role="radiogroup"
          accessibilityLabel="Música"
        >
          {MUSIC_OPTIONS.map((option) => (
            <RadioOption
              key={option.id}
              label={option.label}
              checked={selection.music === option.id}
              onPress={() => selectMusic(option.id as MusicChoice)}
            />
          ))}
        </View>
        <VolumeSlider
          label="Volumen de la música"
          value={snapshot.musicVolume}
          onChange={setMusicVolume}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Naturaleza</Text>
        <View
          style={styles.optionsRow}
          accessibilityRole="radiogroup"
          role="radiogroup"
          accessibilityLabel="Naturaleza"
        >
          {NATURE_OPTIONS.map((option) => (
            <RadioOption
              key={option.id}
              label={option.label}
              checked={selection.nature === option.id}
              onPress={() => selectNature(option.id as NatureChoice)}
            />
          ))}
        </View>
        <VolumeSlider
          label="Volumen de la naturaleza"
          value={snapshot.natureVolume}
          onChange={setNatureVolume}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Efectos</Text>
        <Pressable
          onPress={() => setEffectsEnabled(!snapshot.effectsEnabled)}
          onKeyDown={(event) => {
            const key = event.nativeEvent.key;
            if (key === "Enter" || key === " " || key === "Spacebar") {
              event.preventDefault();
              setEffectsEnabled(!snapshot.effectsEnabled);
            }
          }}
          accessibilityRole="switch"
          role="switch"
          accessibilityLabel="Efectos de sonido"
          accessibilityState={{ checked: snapshot.effectsEnabled }}
          aria-checked={snapshot.effectsEnabled}
          focusable
          tabIndex={0}
          style={({ pressed }) => [
            styles.switch,
            snapshot.effectsEnabled ? styles.optionOn : styles.optionOff,
            pressed && styles.pressed
          ]}
        >
          <View
            style={[
              styles.switchTrack,
              snapshot.effectsEnabled ? styles.switchTrackOn : styles.switchTrackOff
            ]}
          >
            <View
              style={[
                styles.switchKnob,
                snapshot.effectsEnabled ? styles.knobOn : styles.knobOff
              ]}
            />
          </View>
          <Text style={styles.optionLabel}>
            Efectos de sonido: {snapshot.effectsEnabled ? "Sí" : "No"}
          </Text>
        </Pressable>
      </View>
    </AnimatedCard>
  );
}

export default SoundPicker;

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    padding: spacing.lg,
    gap: spacing.md
  },
  title: {
    ...typography.subtitle,
    color: colors.text
  },
  section: {
    gap: spacing.sm
  },
  sectionLabel: {
    ...typography.label,
    color: colors.textMuted
  },
  optionsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    borderRadius: radii.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    minHeight: 36
  },
  optionOn: {
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.primary
  },
  optionOff: {
    backgroundColor: colors.surface,
    borderColor: colors.borderSoft
  },
  pressed: {
    opacity: 0.78
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1
  },
  dotOn: {
    backgroundColor: colors.accent,
    borderColor: colors.accent
  },
  dotOff: {
    backgroundColor: colors.transparent,
    borderColor: colors.border
  },
  optionLabel: {
    ...typography.caption,
    color: colors.textSoft
  },
  optionLabelOn: {
    color: colors.text
  },
  hint: {
    ...typography.caption,
    color: colors.textMuted
  },
  sliderBlock: {
    gap: spacing.xs,
    marginTop: spacing.xxs
  },
  sliderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  sliderLabel: {
    ...typography.caption,
    color: colors.textSoft
  },
  sliderValue: {
    ...typography.caption,
    color: colors.textMuted
  },
  sliderHit: {
    height: 32,
    justifyContent: "center"
  },
  sliderTrack: {
    height: 6,
    borderRadius: radii.pill,
    backgroundColor: colors.borderSoft,
    overflow: "hidden"
  },
  sliderFill: {
    height: 6,
    borderRadius: radii.pill,
    backgroundColor: colors.primaryBright
  },
  sliderKnob: {
    position: "absolute",
    top: 6,
    width: 20,
    height: 20,
    marginLeft: -10,
    borderRadius: 10,
    backgroundColor: colors.text,
    borderWidth: 2,
    borderColor: colors.primary
  },
  switch: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    alignSelf: "flex-start",
    minHeight: 36
  },
  switchTrack: {
    width: 30,
    height: 17,
    borderRadius: radii.pill,
    justifyContent: "center",
    paddingHorizontal: 2
  },
  switchTrackOn: { backgroundColor: colors.success },
  switchTrackOff: { backgroundColor: colors.border },
  switchKnob: {
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: colors.text
  },
  knobOn: { alignSelf: "flex-end" },
  knobOff: { alignSelf: "flex-start" }
});
