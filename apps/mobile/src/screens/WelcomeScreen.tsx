import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import type { MascotMood } from "../logic/mascot";
import { Pressable3D, Reveal, Starfield } from "../components/kit";
import { MascotLine, RobotMascot } from "../components/mascot/RobotMascot";
import { useMascotLine } from "../components/mascot/useMascotLine";
import { colors, motion, radii, screenBottom, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Welcome">;

type Mode = "loading" | "intro" | "greeting";

export const WELCOME_SEEN_KEY = "learn.welcome.seen.v1";

interface IntroScene {
  /** What the mascot says in this scene. */
  line: string;
  id: string;
  mood: MascotMood;
  title: string;
  text: string;
}

const SCENES: readonly IntroScene[] = [
  {
    id: "learn",
    line: "¡Hola! Soy Orbit, tu copiloto en este viaje.",
    mood: "idle",
    title: "learn, tu viaje por la programación",
    text: "Aprendés algoritmia y desarrollo de software en un camino por planetas: cada sección es un planeta y cada tema, una parada."
  },
  {
    id: "phase",
    line: "Primero miramos, después practicamos.",
    mood: "thinking",
    title: "Cómo funciona una fase",
    text: "Cada fase arranca con tarjetas de teoría con dibujos animados y sigue con ejercicios para practicar lo que leíste."
  },
  {
    id: "exam",
    line: "Si ya lo sabés, no hace falta repetirlo.",
    mood: "encouraging",
    title: "¿Ya sabés la sección? Saltala",
    text: "Desde el menú rápido podés rendir un examen de la sección. Si lo aprobás, la sección queda completa sin hacer fase por fase."
  },
  {
    id: "pace",
    line: "Vamos paso a paso, sin apuro.",
    mood: "happy",
    title: "A tu ritmo",
    text: "La racha y el XP te acompañan, pero no te apuran: si un día no podés, retomás cuando quieras."
  }
] as const;

/** First-run animated intro with the mascot; later runs get a short greeting. */
export default function WelcomeScreen({ navigation }: Props) {
  const [mode, setMode] = useState<Mode>("loading");
  const [sceneIndex, setSceneIndex] = useState(0);
  const greetingLine = useMascotLine("welcome", mode);
  const { height } = useWindowDimensions();
  // The robot is the star on tall screens and steps back on short ones.
  const robotSize = Math.round(Math.max(84, Math.min(180, height * 0.2)));

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(WELCOME_SEEN_KEY)
      .then((seen) => {
        if (!cancelled) setMode(seen ? "greeting" : "intro");
      })
      .catch(() => {
        if (!cancelled) setMode("intro");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const goToPath = useCallback(() => {
    AsyncStorage.setItem(WELCOME_SEEN_KEY, "1").catch(() => {
      // Best-effort persistence; navigation still proceeds.
    });
    navigation.replace("Path");
  }, [navigation]);

  if (mode === "loading") {
    return (
      <View style={[styles.root, styles.center]}>
        <Starfield drift />
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (mode === "greeting") {
    return (
      <View style={styles.root}>
        <Starfield drift />
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.logo}>learn</Text>
          <View style={styles.sceneHero}>
            <RobotMascot mood="happy" size={robotSize} />
            <MascotLine style={styles.mascotLine}>{greetingLine}</MascotLine>
          </View>
          <Reveal delay={0} slide={14}>
            <Text style={styles.greetingTitle}>¡Qué bueno verte de nuevo!</Text>
            <Text style={styles.tagline}>
              Seguimos donde te quedaste, a tu ritmo.
            </Text>
          </Reveal>
          <Reveal delay={motion.stagger.normal} slide={16} scale={0.97} style={styles.greetingActions}>
            <Pressable3D label="Continuar" size="lg" onPress={goToPath} />
          </Reveal>
          <Pressable
            onPress={() => {
              setSceneIndex(0);
              setMode("intro");
            }}
            accessibilityRole="button"
            style={styles.replayButton}
          >
            <Text style={styles.replayText}>Volver a ver la introducción</Text>
          </Pressable>
        </ScrollView>
      </View>
    );
  }

  const scene = SCENES[sceneIndex] ?? SCENES[0]!;
  const isFirst = sceneIndex === 0;
  const isLast = sceneIndex === SCENES.length - 1;

  return (
    <View style={styles.root}>
      <Starfield drift />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.topRow}>
          <Text style={styles.logo}>learn</Text>
          <Pressable3D
            label="Saltar"
            variant="ghost"
            size="sm"
            onPress={goToPath}
            style={styles.skipButton}
          />
        </View>

        <View style={styles.sceneHero}>
          <RobotMascot mood={scene.mood} size={robotSize} />
          <MascotLine style={styles.mascotLine}>{scene.line}</MascotLine>
        </View>

        <Reveal key={`scene-${sceneIndex}`} delay={0} slide={14}>
          <View style={styles.sceneCard}>
            <Text style={styles.sceneStep}>
              ESCENA {sceneIndex + 1} DE {SCENES.length}
            </Text>
            <Text style={styles.sceneTitle}>{scene.title}</Text>
            <Text style={styles.sceneText}>{scene.text}</Text>
          </View>
        </Reveal>

        <View style={styles.dots} accessibilityRole="tablist">
          {SCENES.map((item, index) => {
            const active = index === sceneIndex;
            return (
              <Pressable
                key={item.id}
                onPress={() => setSceneIndex(index)}
                accessibilityRole="button"
                accessibilityLabel={`Ir a la escena ${index + 1}`}
                accessibilityState={{ selected: active }}
                hitSlop={8}
                style={styles.dotButton}
              >
                <View style={[styles.dot, active && styles.dotActive]} />
              </Pressable>
            );
          })}
        </View>

        <View style={styles.navRow}>
          <Pressable3D
            label="← Anterior"
            variant="secondary"
            size="md"
            disabled={isFirst}
            onPress={() => setSceneIndex((index) => Math.max(0, index - 1))}
            style={styles.navButton}
          />
          <Pressable3D
            label={isLast ? "Empezar" : "Siguiente →"}
            size="md"
            onPress={() => {
              if (isLast) {
                goToPath();
                return;
              }
              setSceneIndex((index) => Math.min(SCENES.length - 1, index + 1));
            }}
            style={styles.navButton}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: {
    alignItems: "center",
    justifyContent: "center"
  },
  container: {
    // Fill tall screens, scroll on short ones instead of overlapping.
    flexGrow: 1,
    padding: spacing.xxl,
    paddingTop: 56,
    paddingBottom: screenBottom,
    gap: spacing.lg
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md
  },
  logo: {
    color: colors.primaryBright,
    ...typography.display,
    fontSize: 38,
    lineHeight: 46,
    letterSpacing: -1
  },
  skipButton: { minHeight: 34 },
  sceneHero: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
    paddingVertical: spacing.sm
  },
  mascotLine: {
    ...typography.bodyStrong,
    maxWidth: 320,
    textAlign: "center"
  },
  sceneCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    gap: spacing.sm
  },
  sceneStep: {
    ...typography.label,
    color: colors.primaryBright
  },
  sceneTitle: {
    ...typography.title,
    color: colors.text
  },
  sceneText: {
    ...typography.body,
    color: colors.textSoft
  },
  dots: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm
  },
  dotButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xxs
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.border
  },
  dotActive: {
    width: 22,
    backgroundColor: colors.accent
  },
  navRow: {
    flexDirection: "row",
    gap: spacing.md,
  },
  navButton: { flex: 1 },
  greetingTitle: {
    ...typography.title,
    color: colors.text,
    textAlign: "center"
  },
  tagline: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: "center",
    marginTop: spacing.xs
  },
  greetingActions: {
    marginTop: spacing.lg
  },
  replayButton: {
    alignSelf: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 36,
    justifyContent: "center"
  },
  replayText: {
    ...typography.caption,
    color: colors.primaryBright
  }
});
