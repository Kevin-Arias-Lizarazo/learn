import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  BackHandler,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useReducedMotion } from "react-native-reanimated";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { PathResponse } from "@learn/shared";
import { api, ApiError } from "../api";
import type { RootStackParamList } from "../../App";
import { markUserGesture, playSfx } from "../audio/service";
import { playFeedback } from "../feedback";
import { Pressable3D, Starfield } from "../components/kit";
import { RoadmapPlanet } from "../components/roadmap/RoadmapPlanet";
import {
  RoadmapRoutes,
  type EdgeTiming
} from "../components/roadmap/RoadmapRoutes";
import { RoadmapSheet } from "../components/roadmap/RoadmapSheet";
import {
  ROADMAP_SEEN_KEY,
  buildIntroSchedule,
  buildRoadmapGraph,
  detectNewlyUnlocked,
  layoutRoadmap,
  parseRoadmapSeen,
  roadmapAccessibilityLabel,
  serializeRoadmapSeen,
  type RoadmapLayoutNode
} from "../logic/roadmap";
import { colors, radii, screenBottom, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Roadmap">;

/** Intro plays fully only the first time the roadmap is opened in this app session. */
let introPlayedThisSession = false;

function roadmapErrorMessage(error: unknown): string {
  return error instanceof ApiError
    ? `Error de API (${error.status})`
    : "No se pudo conectar con la API. ¿Está corriendo? (pnpm --filter @learn/api dev)";
}

export default function RoadmapScreen({ navigation }: Props) {
  const reduced = useReducedMotion();
  const { width } = useWindowDimensions();
  const [path, setPath] = useState<PathResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [sheetNodeId, setSheetNodeId] = useState<string | null>(null);
  const [introActive, setIntroActive] = useState(false);
  const [unlockKeys, setUnlockKeys] = useState<Record<string, number>>({});

  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  const pendingUnlockRef = useRef<string[]>([]);
  const navigateAwayRef = useRef(false);

  const clearTimers = useCallback(() => {
    for (const timer of timersRef.current) clearTimeout(timer);
    timersRef.current = [];
  }, []);

  const triggerUnlock = useCallback((ids: string[]) => {
    if (ids.length === 0) return;
    setUnlockKeys((previous) => {
      const next = { ...previous };
      for (const id of ids) next[id] = (next[id] ?? 0) + 1;
      return next;
    });
    playSfx("unlock");
  }, []);

  const loadInitial = useCallback(async () => {
    clearTimers();
    setLoading(true);
    setError(null);
    try {
      const [data, seenRaw] = await Promise.all([
        api.getPath(),
        AsyncStorage.getItem(ROADMAP_SEEN_KEY).catch(() => null)
      ]);
      const built = buildRoadmapGraph(data);
      const schedule = buildIntroSchedule(built);
      const previous = parseRoadmapSeen(seenRaw);
      const newly = detectNewlyUnlocked(previous, built.nodes);

      AsyncStorage.setItem(
        ROADMAP_SEEN_KEY,
        serializeRoadmapSeen(built.nodes)
      ).catch(() => {
        // Best-effort persistence.
      });

      setPath(data);
      pendingUnlockRef.current = reducedRef.current ? [] : newly;

      if (reducedRef.current) {
        setIntroActive(false);
        pendingUnlockRef.current = [];
        return;
      }

      if (!introPlayedThisSession) {
        introPlayedThisSession = true;
        setIntroActive(true);
        const timer = setTimeout(() => {
          setIntroActive(false);
          const pending = pendingUnlockRef.current;
          pendingUnlockRef.current = [];
          if (pending.length > 0) triggerUnlock(pending);
        }, schedule.totalMs + 100);
        timersRef.current.push(timer);
      } else {
        setIntroActive(false);
        if (newly.length > 0) {
          pendingUnlockRef.current = [];
          triggerUnlock(newly);
        }
      }
    } catch (e) {
      setError(roadmapErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [clearTimers, triggerUnlock]);

  useEffect(() => {
    void loadInitial();
  }, [loadInitial]);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  useEffect(() => {
    if (!reduced) return;
    clearTimers();
    setIntroActive(false);
    pendingUnlockRef.current = [];
    setUnlockKeys({});
  }, [reduced, clearTimers]);

  const graph = useMemo(() => (path ? buildRoadmapGraph(path) : null), [path]);
  const layout = useMemo(
    () => (graph ? layoutRoadmap(graph, Math.min(width, 1200)) : null),
    [graph, width]
  );
  const schedule = useMemo(
    () => (graph ? buildIntroSchedule(graph) : null),
    [graph]
  );
  const edgeTimings = useMemo(() => {
    const timings = new Map<string, EdgeTiming>();
    if (!schedule) return timings;
    for (const step of schedule.steps) {
      if (step.kind === "edge") {
        timings.set(step.id, { delay: step.delay, duration: step.duration });
      }
    }
    return timings;
  }, [schedule]);
  const nodeTimings = useMemo(() => {
    const timings = new Map<string, EdgeTiming>();
    if (!schedule) return timings;
    for (const step of schedule.steps) {
      if (step.kind === "node") {
        timings.set(step.id, { delay: step.delay, duration: step.duration });
      }
    }
    return timings;
  }, [schedule]);

  const skipIntro = useCallback(() => {
    clearTimers();
    setIntroActive(false);
    const pending = pendingUnlockRef.current;
    pendingUnlockRef.current = [];
    if (pending.length > 0) triggerUnlock(pending);
  }, [clearTimers, triggerUnlock]);

  const closeSheet = useCallback(() => {
    setSheetNodeId(null);
  }, []);

  // Android hardware back and browser back close an open sheet first.
  useEffect(() => {
    if (sheetNodeId === null) return;
    const close = () => closeSheet();
    const backSub =
      Platform.OS === "web"
        ? null
        : BackHandler.addEventListener("hardwareBackPress", () => {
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
  }, [sheetNodeId, closeSheet, navigation]);

  const openNode = (node: RoadmapLayoutNode) => {
    if (introActive) {
      skipIntro();
      return;
    }
    navigateAwayRef.current = false;
    playFeedback("tap");
    setSheetNodeId(node.id);
  };

  const handleGoBack = () => {
    navigateAwayRef.current = true;
    setSheetNodeId(null);
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate("Path", {});
    }
  };

  const goToStage = (stageId: string) => {
    navigateAwayRef.current = true;
    setSheetNodeId(null);
    navigation.navigate("Path", { stageId });
  };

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
      </View>
    );
  }

  if (!path || !graph || !layout || graph.nodes.length === 0) {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield drift />
        <Text style={styles.errorText}>No hay secciones para mostrar.</Text>
      </View>
    );
  }

  const sheetNode =
    sheetNodeId !== null
      ? graph.nodes.find((node) => node.id === sheetNodeId) ?? null
      : null;

  return (
    <View style={styles.root}>
      <Starfield drift />
      <View style={styles.header}>
        <View style={styles.headerInner}>
          <Pressable
            onPress={handleGoBack}
            focusable
            tabIndex={0}
            accessibilityRole="button"
            accessibilityLabel="Volver"
            style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}
          >
            <Text style={styles.backGlyph}>←</Text>
            <Text style={styles.backText}>Volver</Text>
          </Pressable>
          <View style={styles.headerCenter}>
            <Text accessibilityRole="header" style={styles.headerTitle} numberOfLines={2}>
              Hoja de ruta
            </Text>
            <Text style={styles.headerSubtitle} numberOfLines={2}>
              Cada sección es un planeta; las rutas son lo que desbloquean.
            </Text>
          </View>
          {introActive ? (
            <Pressable
              onPress={skipIntro}
              focusable
              tabIndex={0}
              accessibilityRole="button"
              accessibilityLabel="Saltar animación de entrada"
              style={({ pressed }) => [styles.skipButton, pressed && styles.buttonPressed]}
            >
              <Text style={styles.skipText}>Saltar</Text>
            </Pressable>
          ) : (
            <View style={styles.headerSpacer} />
          )}
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {error ? (
          <Text style={styles.bannerError} accessibilityLiveRegion="polite">
            {error}
          </Text>
        ) : null}
        <View
          style={[styles.map, { width: layout.width, height: layout.height }]}
          onTouchStart={() => {
            markUserGesture();
            if (introActive) skipIntro();
          }}
        >
          <RoadmapRoutes
            width={layout.width}
            height={layout.height}
            edges={layout.edges}
            edgeTimings={edgeTimings}
            animateIntro={introActive}
            reduced={reduced}
            unlockKeys={unlockKeys}
          />
          {layout.nodes.map((node) => (
            <RoadmapPlanet
              key={node.id}
              node={node}
              label={roadmapAccessibilityLabel(node, graph.nodes)}
              onPress={() => openNode(node)}
              animateIntro={introActive}
              appearDelay={nodeTimings.get(node.id)?.delay ?? 0}
              unlockKey={unlockKeys[node.id] ?? 0}
              reduced={reduced}
            />
          ))}
        </View>
        <Text style={styles.footerHint}>
          Tocá un planeta para ver qué necesita y cómo seguir.
        </Text>
      </ScrollView>

      <RoadmapSheet
        visible={sheetNode !== null}
        node={sheetNode}
        nodes={graph.nodes}
        onClose={closeSheet}
        onGoToStage={goToStage}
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
  errorText: {
    ...typography.body,
    color: colors.danger,
    textAlign: "center"
  },
  retryButton: { alignSelf: "stretch", maxWidth: 420, width: "100%" },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop:
      Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + spacing.sm : spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: colors.bgGlow,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft
  },
  headerInner: {
    width: "100%",
    maxWidth: 680,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm
  },
  backButton: {
    width: 68,
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xxs,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.primaryBright,
    backgroundColor: colors.surfaceRaised
  },
  buttonPressed: {
    backgroundColor: colors.surfacePressed,
    transform: [{ scale: 0.96 }]
  },
  backGlyph: {
    color: colors.text,
    fontSize: 20,
    lineHeight: 22,
    fontWeight: "800"
  },
  backText: {
    ...typography.caption,
    fontSize: 11,
    lineHeight: 14,
    color: colors.text
  },
  headerCenter: {
    flex: 1,
    minWidth: 0,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xxs
  },
  headerTitle: {
    ...typography.subtitle,
    fontSize: 18,
    lineHeight: 22,
    color: colors.text,
    textAlign: "center"
  },
  headerSubtitle: {
    ...typography.caption,
    fontSize: 11,
    lineHeight: 14,
    color: colors.textMuted,
    textAlign: "center"
  },
  skipButton: {
    width: 68,
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.accent,
    backgroundColor: colors.surfaceRaised
  },
  skipText: {
    ...typography.caption,
    fontSize: 12,
    color: colors.accent
  },
  headerSpacer: { width: 68 },
  scroll: { flex: 1 },
  content: {
    paddingTop: spacing.md,
    paddingBottom: screenBottom
  },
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
  map: {
    position: "relative",
    alignSelf: "center"
  },
  footerHint: {
    ...typography.caption,
    color: colors.textDim,
    textAlign: "center",
    paddingHorizontal: spacing.xl,
    marginTop: spacing.sm
  }
});
