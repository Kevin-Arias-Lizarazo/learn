import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  RefreshControl
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { PathResponse, StageProgress, LessonProgress } from "@learn/shared";
import { api, ApiError } from "../api";
import type { RootStackParamList } from "../../App";
import { AnimatedCard, CountingNumber, Pressable3D, Starfield } from "../components/kit";
import { colors, radii, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Path">;

export default function PathScreen({ navigation }: Props) {
  const [path, setPath] = useState<PathResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setError(null);
    try {
      setPath(await api.getPath());
    } catch (e) {
      setError(
        e instanceof ApiError
          ? `Error de API (${e.status})`
          : "No se pudo conectar con la API. ¿Está corriendo? (pnpm --filter @learn/api dev)"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  // Refresh progress when returning from a lesson.
  useEffect(() => {
    const unsub = navigation.addListener("focus", () => void load());
    return unsub;
  }, [navigation, load]);

  if (loading) {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield />
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (error || !path) {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield />
        <Text style={styles.errorText}>{error ?? "Error desconocido"}</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <Starfield />
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.listContent}
        data={path.stages}
        keyExtractor={(s) => s.stageId}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={load}
            tintColor={colors.accent}
          />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.xpText}>
              ⭐ <CountingNumber value={path.xp} suffix=" XP" style={styles.xpText} />
            </Text>
            <Text style={styles.streakText}>🔥 {path.streakDays} días</Text>
            <Pressable3D
              label="Repasar conceptos"
              size="sm"
              variant="primary"
              onPress={() => navigation.navigate("Review")}
              style={styles.reviewButton}
            />
          </View>
        }
        renderItem={({ item }) => <StageCard stage={item} navigation={navigation} />}
      />
    </View>
  );
}

function StageCard({ stage, navigation }: { stage: StageProgress; navigation: Props["navigation"] }) {
  return (
    <AnimatedCard style={[styles.stage, !stage.unlocked && styles.stageLocked]}>
      <Text style={styles.stageTitle}>
        {stage.unlocked ? "📖" : "🔒"} {stage.title}
      </Text>
      <Text style={styles.stageDescription}>{stage.description}</Text>
      {stage.lessons.map((lesson) => (
        <LessonButton
          key={lesson.lessonId}
          lesson={lesson}
          stageUnlocked={stage.unlocked}
          navigation={navigation}
        />
      ))}
    </AnimatedCard>
  );
}

function LessonButton({
  lesson,
  stageUnlocked,
  navigation
}: {
  lesson: LessonProgress;
  stageUnlocked: boolean;
  navigation: Props["navigation"];
}) {
  const enabled = stageUnlocked && lesson.unlocked;
  const icon = lesson.completed ? "✅" : enabled ? "▶️" : "🔒";
  return (
    <Pressable
      disabled={!enabled}
      onPress={() => navigation.navigate("Lesson", { lessonId: lesson.lessonId })}
      accessibilityRole="button"
      accessibilityState={{ disabled: !enabled }}
      style={[styles.lessonButton, enabled ? styles.lessonEnabled : styles.lessonDisabled]}
    >
      <Text style={styles.lessonText}>
        {icon} {lesson.title} · {lesson.bestScore}/
        {lesson.totalExercises}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: { alignItems: "center", justifyContent: "center", padding: spacing.xxl },
  list: { flex: 1 },
  listContent: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.lg,
    flexWrap: "wrap"
  },
  xpText: { ...typography.bodyStrong, fontSize: 18, color: colors.warning },
  streakText: { ...typography.bodyStrong, fontSize: 18, color: colors.warning },
  reviewButton: { marginLeft: "auto" },
  errorText: {
    ...typography.body,
    color: colors.danger,
    textAlign: "center"
  },
  stage: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.lg
  },
  stageLocked: { opacity: 0.55 },
  stageTitle: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: spacing.xs
  },
  stageDescription: {
    ...typography.caption,
    color: colors.textMuted,
    marginBottom: spacing.md
  },
  lessonButton: {
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border
  },
  lessonEnabled: {
    backgroundColor: colors.surfaceSoft,
    borderColor: colors.primary
  },
  lessonDisabled: { opacity: 0.5 },
  lessonText: { ...typography.body, color: colors.text }
});
