import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { LESSON_CARD_VISUALS, type LessonCardVisual } from "@learn/shared";
import type { RootStackParamList } from "../../App";
import { LessonVisual } from "../components/visuals/LessonVisual";
import { StoryFreeze } from "../components/visuals/story";
import { buildTimeline } from "../logic/timeline";
import { colors, spacing, typography } from "../theme";
import { VISUAL_SPECS } from "../visuals/specs";

/**
 * Development only: every beat of a diagram on one sheet, at its middle and at
 * its end, plus the live story. /dibujos/<id>
 */
export function GalleryScreen({ route }: NativeStackScreenProps<RootStackParamList, "Gallery">) {
  const id = LESSON_CARD_VISUALS.find((item) => item === route.params?.visual);
  if (!id) return <Text style={styles.label}>{LESSON_CARD_VISUALS.join("  ·  ")}</Text>;
  return <Sheet id={id} />;
}

function Sheet({ id }: { id: LessonCardVisual }) {
  const { beats } = buildTimeline(VISUAL_SPECS[id].beats);
  const moments = beats.flatMap((beat) => [
    { beat, time: beat.start + beat.duration * 0.5, name: "mitad" },
    { beat, time: beat.end - 1, name: "final" }
  ]);
  return (
    <ScrollView contentContainerStyle={styles.sheet}>
      {moments.map(({ beat, time, name }) => (
        <View key={`${beat.index}-${name}`} style={styles.frame}>
          <Text style={styles.label}>
            Paso {beat.index + 1} · {name} · {Math.round(time)} ms
          </Text>
          <StoryFreeze.Provider value={time}>
            <LessonVisual visual={id} />
          </StoryFreeze.Provider>
        </View>
      ))}
      <View style={styles.frame}>
        <Text style={styles.label}>En vivo</Text>
        <LessonVisual visual={id} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sheet: { flexDirection: "row", flexWrap: "wrap", padding: spacing.sm, gap: spacing.sm },
  frame: { width: 360 },
  label: { ...typography.caption, color: colors.textMuted, padding: spacing.xs }
});
