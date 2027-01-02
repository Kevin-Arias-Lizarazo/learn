import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  BackHandler,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useReducedMotion } from "react-native-reanimated";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { DeveloperResponse, MaterialResponse, PathResponse, ProjectSummary, StageProgress, TopicProgress } from "@learn/shared";
import { api, ApiError } from "../api";
import type { RootStackParamList } from "../../App";
import { markUserGesture, playSfx } from "../audio/service";
import { Pressable3D, Starfield } from "../components/kit";
import { MaterialBar } from "../components/section/MaterialBar";
import { QuickMenu } from "../components/section/QuickMenu";
import { SectionHeader } from "../components/section/SectionHeader";
import { Sidebar } from "../components/section/Sidebar";
import { TopicPath } from "../components/section/TopicPath";
import { TopicSheet } from "../components/section/TopicSheet";
import {
  LAST_STAGE_KEY,
  resolveStageSelection,
  scrollTargetTopicIndex,
  topicStates,
  type TopicState
} from "../logic/section";
import { savesDone } from "../logic/autosave";
import { showsDeveloper } from "../logic/developer";
import { materialNotice } from "../logic/material";
import { hasNewProjects, PROJECTS_SEEN_KEY, solvedCount } from "../logic/projects";
import { colors, screenBottom, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Path">;
type SheetKind = "sidebar" | "menu" | "topic";

interface TopicSnapshot {
  unlocked: boolean;
  completed: boolean;
  completedLessons: number;
}

function snapshotTopics(path: PathResponse): Record<string, TopicSnapshot> {
  const snapshot: Record<string, TopicSnapshot> = {};
  for (const stage of path.stages) {
    for (const topic of stage.topics) {
      snapshot[topic.topicId] = {
        unlocked: topic.unlocked,
        completed: topic.completed,
        completedLessons: topic.completedLessons
      };
    }
  }
  return snapshot;
}

function pathErrorMessage(error: unknown): string {
  return error instanceof ApiError
    ? `Error de API (${error.status})`
    : "No se pudo conectar con la API. ¿Está corriendo? (pnpm --filter @learn/api dev)";
}

export default function PathScreen({ navigation, route }: Props) {
  const reduced = useReducedMotion();
  const [path, setPath] = useState<PathResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedStageId, setSelectedStageId] = useState("");
  const [material, setMaterial] = useState<MaterialResponse | null>(null);
  const [developer, setDeveloper] = useState<DeveloperResponse | null>(null);
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [newProjects, setNewProjects] = useState(false);
  const [applying, setApplying] = useState(false);
  const [sheet, setSheet] = useState<SheetKind | null>(null);
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [pulseKeys, setPulseKeys] = useState<Record<string, number>>({});

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const rowY = useRef<Record<number, number>>({});
  const pendingScroll = useRef(false);
  const previousSnapshot = useRef<Record<string, TopicSnapshot> | null>(null);
  const navigateAwayRef = useRef(false);

  const applySnapshot = useCallback((data: PathResponse) => {
    const previous = previousSnapshot.current;
    if (previous) {
      const newlyUnlocked: string[] = [];
      for (const stage of data.stages) {
        for (const topic of stage.topics) {
          const before = previous[topic.topicId];
          if (before && !before.unlocked && topic.unlocked) {
            newlyUnlocked.push(topic.topicId);
          }
        }
      }
      if (newlyUnlocked.length > 0) {
        setPulseKeys((keys) => {
          const next = { ...keys };
          for (const id of newlyUnlocked) next[id] = (next[id] ?? 0) + 1;
          return next;
        });
        playSfx("unlock");
      }
    }
    previousSnapshot.current = snapshotTopics(data);
  }, []);

  const loadInitial = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [data, remembered] = await Promise.all([
        api.getPath(),
        AsyncStorage.getItem(LAST_STAGE_KEY).catch(() => null)
      ]);
      previousSnapshot.current = snapshotTopics(data);
      setPath(data);

      const paramStage = route.params?.stageId;
      const paramStageValid =
        paramStage !== undefined &&
        data.stages.some((stage) => stage.stageId === paramStage && stage.unlocked);
      const resolved =
        (paramStageValid ? paramStage : null) ??
        resolveStageSelection(data.stages, remembered) ??
        data.stages[0]?.stageId ??
        "";

      const focusTopicId = route.params?.focusTopicId;
      let focusStageId: string | null = null;
      if (focusTopicId) {
        for (const stage of data.stages) {
          if (stage.unlocked && stage.topics.some((topic) => topic.topicId === focusTopicId)) {
            focusStageId = stage.stageId;
            break;
          }
        }
      }
      const initialStage = focusStageId ?? resolved;
      setSelectedStageId(initialStage);
      pendingScroll.current = true;
      rowY.current = {};
      if (initialStage) {
        AsyncStorage.setItem(LAST_STAGE_KEY, initialStage).catch(() => {
          // Best-effort persistence.
        });
      }
      if (focusTopicId && focusStageId) {
        setActiveTopicId(focusTopicId);
        navigateAwayRef.current = false;
        setSheet("topic");
      }
    } catch (e) {
      setError(pathErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [route.params?.stageId, route.params?.focusTopicId]);

  useEffect(() => {
    void loadInitial();
  }, [loadInitial]);

  const refresh = useCallback(async () => {
    try {
      const data = await api.getPath();
      applySnapshot(data);
      setPath(data);
      setError(null);
    } catch (e) {
      setError(pathErrorMessage(e));
    }
  }, [applySnapshot]);

  const refreshMaterial = useCallback(() => {
    // Only a notice: without an answer the screen stays quiet.
    api.getMaterial().then(setMaterial, () => setMaterial(null));
  }, []);

  const refreshProjects = useCallback(async () => {
    try {
      await savesDone();
      const [{ projects: list }, seen] = await Promise.all([
        api.getProjects(),
        AsyncStorage.getItem(PROJECTS_SEEN_KEY).catch(() => null)
      ]);
      setProjects(list);
      setNewProjects(hasNewProjects(list, seen));
    } catch {
      // The menu keeps what it had.
    }
  }, []);

  // The API looks for new material when it starts, often while this screen opens.
  useEffect(() => {
    if (material?.status !== "checking") return;
    const timer = setTimeout(refreshMaterial, 3000);
    return () => clearTimeout(timer);
  }, [material, refreshMaterial]);

  const applyMaterial = useCallback(async () => {
    setApplying(true);
    try {
      setMaterial(await api.applyMaterial());
      await Promise.all([refresh(), refreshProjects()]);
    } catch (e) {
      setError(pathErrorMessage(e));
    } finally {
      setApplying(false);
    }
  }, [refresh, refreshProjects]);

  // Reload progress and detect newly unlocked topics after a lesson or exam.
  useEffect(() => {
    const unsub = navigation.addListener("focus", () => {
      void refresh();
      refreshMaterial();
      void refreshProjects();
      api.getDeveloper().then(setDeveloper, () => setDeveloper(null));
    });
    return unsub;
  }, [navigation, refresh, refreshMaterial, refreshProjects]);

  const closeSheet = useCallback(() => {
    setSheet(null);
    setActiveTopicId(null);
  }, []);

  // Android hardware back and browser back close an open sheet first.
  useEffect(() => {
    if (sheet === null) return;
    const close = () => closeSheet();
    const backSub = Platform.OS === "web" ? null : BackHandler.addEventListener("hardwareBackPress", () => {
      close();
      return true;
    });
    const unsub = navigation.addListener("beforeRemove", (event) => {
      if (navigateAwayRef.current) return;
      event.preventDefault();
      close();
    });
    let onKey: ((event: KeyboardEvent) => void) | null = null;
    let onPop: (() => void) | null = null;
    if (Platform.OS === "web" && typeof window !== "undefined") {
      onKey = (event) => {
        if (event.key === "Escape") close();
      };
      onPop = () => {
        if (!navigateAwayRef.current) close();
      };
      window.addEventListener("keydown", onKey);
      window.addEventListener("popstate", onPop);
    }
    return () => {
      backSub?.remove();
      unsub();
      if (onKey) window.removeEventListener("keydown", onKey);
      if (onPop) window.removeEventListener("popstate", onPop);
    };
  }, [sheet, closeSheet, navigation]);

  const openSheet = (next: SheetKind) => {
    navigateAwayRef.current = false;
    setSheet(next);
  };

  const navigateAway = (action: () => void) => {
    navigateAwayRef.current = true;
    setSheet(null);
    setActiveTopicId(null);
    action();
  };

  const selectStage = (stageId: string) => {
    setSelectedStageId(stageId);
    rowY.current = {};
    pendingScroll.current = true;
    setSheet(null);
    setActiveTopicId(null);
    AsyncStorage.setItem(LAST_STAGE_KEY, stageId).catch(() => {
      // Best-effort persistence.
    });
  };

  const openTopic = (topic: TopicProgress) => {
    navigateAwayRef.current = false;
    setActiveTopicId(topic.topicId);
    setSheet("topic");
  };

  const selectedStage: StageProgress | null =
    path?.stages.find((stage) => stage.stageId === selectedStageId) ??
    path?.stages.find((stage) => stage.unlocked) ??
    path?.stages[0] ??
    null;

  const activeTopic =
    selectedStage?.topics.find((topic) => topic.topicId === activeTopicId) ?? null;
  const activeTopicState: TopicState = (() => {
    if (!selectedStage || !activeTopic) return "locked";
    const states = topicStates(selectedStage);
    const index = selectedStage.topics.findIndex(
      (topic) => topic.topicId === activeTopic.topicId
    );
    return states[index] ?? "locked";
  })();

  const scrollToCurrentIfPending = useCallback(
    (stage: StageProgress | null) => {
      if (!stage || !pendingScroll.current) return;
      const target = scrollTargetTopicIndex(stage);
      const y = rowY.current[target];
      if (y === undefined) return;
      pendingScroll.current = false;
      const targetY = Math.max(0, y - spacing.sm);
      setTimeout(() => {
        scrollRef.current?.scrollTo({ y: targetY, animated: !reduced });
      }, 0);
    },
    [reduced]
  );

  const handleRowLayout = (index: number, y: number) => {
    rowY.current[index] = y;
    scrollToCurrentIfPending(selectedStage);
  };

  useEffect(() => {
    scrollToCurrentIfPending(selectedStage);
  }, [selectedStage, selectedStageId, path, scrollToCurrentIfPending]);

  if (loading && !path) {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield drift />
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (error && !path) {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield drift />
        <Text style={styles.errorText}>{error}</Text>
        <Pressable3D
          label="Reintentar"
          onPress={() => void loadInitial()}
          style={styles.retryButton}
        />
        <Pressable3D
          label="Ir al Estudio"
          variant="secondary"
          onPress={() => navigation.navigate("Studio")}
          style={styles.retryButton}
          accessibilityHint="Funciona sin conexión"
        />
      </View>
    );
  }

  if (!path || !selectedStage) {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield drift />
        <Text style={styles.errorText}>No hay secciones disponibles.</Text>
      </View>
    );
  }

  const notice = materialNotice(material);
  const openDeveloper = () => navigateAway(() => navigation.navigate("Developer"));

  return (
    <View style={styles.root} onTouchStart={markUserGesture}>
      <Starfield drift />
      <SectionHeader
        stage={selectedStage}
        onOpenSidebar={() => openSheet("sidebar")}
        onOpenMenu={() => openSheet("menu")}
        newProjects={newProjects}
      />
      {developer?.testing ? (
        <MaterialBar
          label="Progreso en uso"
          notice={{ title: "Progreso de prueba", action: "Desarrollador" }}
          busy={false}
          onApply={openDeveloper}
        />
      ) : null}
      {notice ? (
        <MaterialBar notice={notice} busy={applying} onApply={() => void applyMaterial()} />
      ) : null}

      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              void refresh().finally(() => setRefreshing(false));
            }}
            tintColor={colors.accent}
          />
        }
      >
        {error ? (
          <Text style={styles.bannerError} accessibilityLiveRegion="polite">
            {error}
          </Text>
        ) : null}
        <TopicPath
          key={selectedStage.stageId}
          stage={selectedStage}
          pulseKeys={pulseKeys}
          onOpenTopic={openTopic}
          onRowLayout={handleRowLayout}
        />
        <Text style={styles.endHint} accessibilityElementsHidden importantForAccessibility="no">
          ↓
        </Text>
      </ScrollView>

      <Sidebar
        visible={sheet === "sidebar"}
        onClose={closeSheet}
        path={path}
        selectedStageId={selectedStage.stageId}
        onSelectStage={selectStage}
      />
      <QuickMenu
        visible={sheet === "menu"}
        onClose={closeSheet}
        stage={selectedStage}
        materialVersion={path.contentVersion}
        onOpenReview={() => navigateAway(() => navigation.navigate("Review"))}
        onOpenRoadmap={() =>
          navigateAway(() => navigation.navigate("Roadmap"))
        }
        onOpenExam={() =>
          navigateAway(() =>
            navigation.navigate("Exam", { stageId: selectedStage.stageId })
          )
        }
        projects={solvedCount(projects)}
        onOpenProjects={() => navigateAway(() => navigation.navigate("Projects"))}
        onOpenStudio={() => navigateAway(() => navigation.navigate("Studio"))}
        onOpenDeveloper={showsDeveloper(developer) ? openDeveloper : undefined}
      />
      <TopicSheet
        visible={sheet === "topic"}
        stage={selectedStage}
        topic={activeTopic}
        topicState={activeTopicState}
        onClose={closeSheet}
        onOpenLesson={(lessonId) =>
          navigateAway(() => navigation.navigate("Lesson", { lessonId }))
        }
        onSkipExam={(throughTopicId) =>
          navigateAway(() =>
            navigation.navigate("Exam", {
              stageId: selectedStage.stageId,
              throughTopicId
            })
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: {
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xxl,
    gap: spacing.lg
  },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: screenBottom
  },
  errorText: {
    ...typography.body,
    color: colors.danger,
    textAlign: "center"
  },
  retryButton: { alignSelf: "stretch", maxWidth: 420, width: "100%" },
  bannerError: {
    ...typography.caption,
    color: colors.warning,
    backgroundColor: colors.surface,
    borderRadius: spacing.md,
    borderWidth: 1,
    borderColor: colors.warning,
    padding: spacing.md,
    marginBottom: spacing.md,
    maxWidth: 560,
    alignSelf: "center",
    width: "100%"
  },
  endHint: {
    color: colors.textDim,
    fontSize: 18,
    textAlign: "center",
    marginTop: -spacing.sm,
    opacity: 0.7
  }
});
