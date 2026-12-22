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
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#7c5cff" />
      </View>
    );
  }

  if (error || !path) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>{error ?? "Error desconocido"}</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.listContent}
      data={path.stages}
      keyExtractor={(s) => s.stageId}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.xpText}>⭐ {path.xp} XP</Text>
          <Text style={styles.streakText}>🔥 {path.streakDays} días</Text>
          <Pressable style={styles.reviewButton} onPress={() => navigation.navigate("Review")}>
            <Text style={styles.reviewButtonText}>Repasar conceptos</Text>
          </Pressable>
        </View>
      }
      renderItem={({ item }) => <StageCard stage={item} navigation={navigation} />}
    />
  );
}

function StageCard({ stage, navigation }: { stage: StageProgress; navigation: Props["navigation"] }) {
  return (
    <View style={[styles.stage, !stage.unlocked && styles.stageLocked]}>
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
    </View>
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
      style={[styles.lessonButton, enabled ? styles.lessonEnabled : styles.lessonDisabled]}
    >
      <Text style={styles.lessonText}>
        {icon} {lesson.completed ? "Completada" : "Lección"} · {lesson.bestScore}/
        {lesson.totalExercises}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0e0e14" },
  center: { alignItems: "center", justifyContent: "center", padding: 24 },
  listContent: { padding: 16, paddingBottom: 40 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
    flexWrap: "wrap"
  },
  xpText: { color: "#fff", fontSize: 18, fontWeight: "700" },
  streakText: { color: "#ff9f43", fontSize: 18, fontWeight: "700" },
  reviewButton: {
    marginLeft: "auto",
    backgroundColor: "#7c5cff",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  reviewButtonText: { color: "#fff", fontWeight: "600" },
  errorText: { color: "#ff6b6b", textAlign: "center", fontSize: 15 },
  stage: {
    backgroundColor: "#181822",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16
  },
  stageLocked: { opacity: 0.55 },
  stageTitle: { color: "#fff", fontSize: 18, fontWeight: "700", marginBottom: 4 },
  stageDescription: { color: "#9a9aad", fontSize: 13, marginBottom: 12 },
  lessonButton: {
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
    backgroundColor: "#23232f"
  },
  lessonEnabled: { backgroundColor: "#2a2a3d" },
  lessonDisabled: { opacity: 0.5 },
  lessonText: { color: "#fff", fontSize: 15 }
});
