import React, { useEffect, useState, useCallback, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  RefreshControl
} from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming
} from "react-native-reanimated";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { PathResponse, StageProgress, LessonProgress } from "@learn/shared";
import { api, ApiError } from "../api";
import type { RootStackParamList } from "../../App";
import { markUserGesture, playFeedback } from "../audio/service";
import {
  AnimatedCard,
  CountingNumber,
  Pressable3D,
  Reveal,
  ShakeView,
  Starfield
} from "../components/kit";
import { colors, motion, radii, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Path">;

/** First unlocked, not yet completed lesson in path order. */
function nextAvailableLessonId(stages: StageProgress[]): string | null {
  for (const stage of stages) {
    if (!stage.unlocked) continue;
    for (const lesson of stage.lessons) {
      if (lesson.unlocked && !lesson.completed) return lesson.lessonId;
    }
  }
  return null;
}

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
        <Starfield drift />
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (error || !path) {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield drift />
        <Text style={styles.errorText}>{error ?? "Error desconocido"}</Text>
      </View>
    );
  }

  const nextId = nextAvailableLessonId(path.stages);

  return (
    <View style={styles.root}>
      <Starfield drift />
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
          <Reveal delay={0} slide={12}>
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
          </Reveal>
        }
        renderItem={({ item, index }) => (
          <StageCard
            stage={item}
            index={index}
            nextLessonId={nextId}
            navigation={navigation}
          />
        )}
      />
    </View>
  );
}

function StageCard({
  stage,
  index,
  nextLessonId,
  navigation
}: {
  stage: StageProgress;
  index: number;
  nextLessonId: string | null;
  navigation: Props["navigation"];
}) {
  return (
    <AnimatedCard delay={index * motion.stagger.normal} style={[styles.stage, !stage.unlocked && styles.stageLocked]}>
      <Text style={styles.stageTitle}>
        {stage.unlocked ? "📖" : "🔒"} {stage.title}
      </Text>
      <Text style={styles.stageDescription}>{stage.description}</Text>
      {stage.lessons.map((lesson, lessonIndex) => (
        <Reveal
          key={lesson.lessonId}
          delay={index * motion.stagger.normal + 80 + lessonIndex * motion.stagger.fast}
          slide={12}
        >
          <LessonButton
            lesson={lesson}
            stageUnlocked={stage.unlocked}
            breathing={lesson.lessonId === nextLessonId}
            navigation={navigation}
          />
        </Reveal>
      ))}
    </AnimatedCard>
  );
}

const LOCKED_REASON_STAGE = "Este planeta todavía no se desbloqueó. Completá la misión anterior.";
const LOCKED_REASON_LESSON = "Completá la lección anterior para desbloquear esta.";
const REASON_MS = 2800;

function LessonButton({
  lesson,
  stageUnlocked,
  breathing,
  navigation
}: {
  lesson: LessonProgress;
  stageUnlocked: boolean;
  breathing: boolean;
  navigation: Props["navigation"];
}) {
  const reduced = useReducedMotion();
  const enabled = stageUnlocked && lesson.unlocked;
  const icon = lesson.completed ? "✅" : enabled ? "▶️" : "🔒";
  const lockReason = stageUnlocked ? LOCKED_REASON_LESSON : LOCKED_REASON_STAGE;
  const [reason, setReason] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const reasonTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const breath = useSharedValue(0);

  useEffect(() => {
    cancelAnimation(breath);
    if (!breathing || !enabled || reduced) {
      breath.value = 0;
      return;
    }
    breath.value = 0;
    breath.value = withRepeat(
      withTiming(1, { duration: motion.breathing.cycle, easing: Easing.inOut(Easing.quad) }),
      -1,
      true
    );
    return () => {
      cancelAnimation(breath);
    };
  }, [breathing, enabled, reduced, breath]);

  useEffect(() => {
    return () => {
      if (reasonTimer.current !== null) clearTimeout(reasonTimer.current);
    };
  }, []);

  const breathStyle = useAnimatedStyle(() => ({
    transform: reduced || !breathing ? [] : [{ scale: 1 + breath.value * 0.03 }],
    opacity: reduced || !breathing ? 1 : 0.92 + breath.value * 0.08
  }));

  const onPress = () => {
    if (!enabled) {
      playFeedback("tap");
      if (!reduced) setShakeKey((key) => key + 1);
      setReason(lockReason);
      if (reasonTimer.current !== null) clearTimeout(reasonTimer.current);
      reasonTimer.current = setTimeout(() => setReason(null), REASON_MS);
      return;
    }
    playFeedback("tap");
    navigation.navigate("Lesson", { lessonId: lesson.lessonId });
  };

  return (
    <View>
      <Animated.View style={breathStyle}>
        <ShakeView shakeKey={shakeKey}>
          <Pressable
            onPress={onPress}
            onPressIn={markUserGesture}
            accessibilityRole="button"
            accessibilityLabel={
              enabled
                ? `${lesson.title} · ${lesson.bestScore}/${lesson.totalExercises}`
                : `Lección bloqueada: ${lesson.title}`
            }
            accessibilityHint={enabled ? undefined : lockReason}
            style={[styles.lessonButton, enabled ? styles.lessonEnabled : styles.lessonDisabled]}
          >
            <Text style={styles.lessonText}>
              {icon} {lesson.title} · {lesson.bestScore}/
              {lesson.totalExercises}
            </Text>
          </Pressable>
        </ShakeView>
      </Animated.View>
      {reason ? (
        <Text style={styles.lockReason} accessibilityLiveRegion="polite">
          {reason}
        </Text>
      ) : null}
    </View>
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
  lessonDisabled: { opacity: 0.6 },
  lessonText: { ...typography.body, color: colors.text },
  lockReason: {
    ...typography.caption,
    color: colors.warning,
    marginTop: -spacing.xs,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.xs
  }
});
