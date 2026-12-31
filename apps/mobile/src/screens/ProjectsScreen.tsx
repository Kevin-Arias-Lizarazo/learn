import React, { useCallback, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { ProjectSummary } from "@learn/shared";
import { api } from "../api";
import type { RootStackParamList } from "../../App";
import { BackHeader } from "../components/BackHeader";
import { Pressable3D, Starfield } from "../components/kit";
import { ProjectMedal } from "../components/projects/ProjectMedal";
import { playFeedback } from "../feedback";
import { savesDone } from "../logic/autosave";
import { openedProjects, projectError, projectSections, PROJECTS_SEEN_KEY, projectState, solvedCount } from "../logic/projects";
import { colors, radii, screenBottom, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Projects">;

/** Every project of the material, by section. */
export default function ProjectsScreen({ navigation }: Props) {
  const [projects, setProjects] = useState<ProjectSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      await savesDone();
      const { projects: list } = await api.getProjects();
      setProjects(list);
      AsyncStorage.setItem(PROJECTS_SEEN_KEY, openedProjects(list)).catch(() => {
        // Best-effort persistence.
      });
    } catch (e) {
      setError(projectError(e));
    }
  }, []);
  // Also when coming back from one of them.
  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load])
  );

  const goBack = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.replace("Path", {});
  };

  return (
    <View style={styles.root}>
      <Starfield />
      <BackHeader title="Proyectos" onBack={goBack}>
        {projects ? <Text style={styles.count}>{solvedCount(projects)}</Text> : null}
      </BackHeader>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {error ? (
          <>
            <Text role="alert" accessibilityLiveRegion="polite" style={styles.error}>
              {error}
            </Text>
            <Pressable3D label="Reintentar" onPress={() => void load()} />
          </>
        ) : null}
        {!projects && !error ? <ActivityIndicator size="large" color={colors.accent} /> : null}
        {projects?.length === 0 ? <Text style={styles.note}>Este material no tiene proyectos.</Text> : null}
        {projects && projects.length > 0 ? (
          <Text style={styles.note}>Un problema, un editor vacío y tu programa. Cada uno da 100 XP y una medalla.</Text>
        ) : null}
        {projectSections(projects ?? []).map((section) => (
          <View key={section.id} style={styles.section}>
            <Text accessibilityRole="header" style={styles.sectionTitle}>
              {section.title}
            </Text>
            {section.projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onPress={() => {
                  playFeedback("tap");
                  navigation.navigate("Project", { projectId: project.id });
                }}
              />
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function ProjectCard({ project, onPress }: { project: ProjectSummary; onPress: () => void }) {
  const { kind, label } = projectState(project);
  const locked = kind === "locked";
  return (
    <Pressable
      onPress={onPress}
      disabled={locked}
      focusable
      accessibilityRole="button"
      accessibilityLabel={`${project.title}. ${label}`}
      accessibilityState={{ disabled: locked }}
      style={({ pressed }) => [styles.card, kind === "solved" && styles.cardSolved, locked && styles.cardLocked, pressed && styles.cardPressed]}
    >
      <View style={styles.cardTexts}>
        <Text style={styles.cardTitle}>{project.title}</Text>
        <Text style={[styles.cardState, stateColor[kind]]}>{locked ? `🔒 ${label}` : label}</Text>
      </View>
      {kind === "solved" ? <ProjectMedal /> : null}
    </Pressable>
  );
}

const stateColor = StyleSheet.create({
  locked: { color: colors.textMuted },
  new: { color: colors.accent },
  started: { color: colors.primaryBright },
  solved: { color: colors.warning }
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  count: { ...typography.caption, color: colors.textMuted },
  scroll: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: 680,
    alignSelf: "center",
    padding: spacing.lg,
    paddingBottom: screenBottom,
    gap: spacing.lg
  },
  error: { ...typography.body, color: colors.danger, textAlign: "center" },
  note: { ...typography.body, color: colors.textMuted },
  section: { gap: spacing.sm },
  sectionTitle: { ...typography.caption, color: colors.textMuted },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    minHeight: 68,
    padding: spacing.md,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceRaised
  },
  cardSolved: { borderColor: colors.warning },
  cardLocked: { backgroundColor: colors.surface, borderColor: colors.borderSoft },
  cardPressed: { backgroundColor: colors.surfacePressed },
  cardTexts: { flex: 1, minWidth: 0, gap: spacing.xxs },
  cardTitle: { ...typography.bodyStrong, color: colors.text },
  cardState: { ...typography.caption }
});
