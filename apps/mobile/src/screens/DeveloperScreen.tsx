import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { DeveloperResponse, PathResponse } from "@learn/shared";
import { api } from "../api";
import type { RootStackParamList } from "../../App";
import { ChoiceList } from "../components/ChoiceList";
import { Pressable3D, Starfield } from "../components/kit";
import { choosePlace, developerError, showsDeveloper, type Place } from "../logic/developer";
import { colors, radii, screenBottom, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Developer">;
type ListName = "stage" | "topic" | "lesson";

/** Unlocks the developer mode with a code; once unlocked, puts the app at any level. */
export default function DeveloperScreen({ navigation }: Props) {
  const [developer, setDeveloper] = useState<DeveloperResponse | null>(null);
  const [path, setPath] = useState<PathResponse | null>(null);
  const [code, setCode] = useState("");
  const [place, setPlace] = useState<Place>({});
  const [openList, setOpenList] = useState<ListName | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** Runs one request at a time and shows why it failed. */
  const run = useCallback(async (action: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (e) {
      setError(developerError(e));
    } finally {
      setBusy(false);
    }
  }, []);

  // Once per visit: while it is locked, asking again would change the text to sign.
  const load = useCallback(
    () =>
      run(async () => {
        const [data, state] = await Promise.all([api.getPath(), api.getDeveloper()]);
        if (!showsDeveloper(state)) {
          navigation.replace("Path", {});
          return;
        }
        setPath(data);
        setDeveloper(state);
      }),
    [run, navigation]
  );
  useEffect(() => {
    void load();
  }, [load]);

  const goBack = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.replace("Path", {});
  };

  const chosen = path ? choosePlace(path, place) : null;

  const go = (stageId: string, lessonId: string) =>
    run(async () => {
      await api.goToLevel(lessonId);
      // From the start: the open screens show the progress from before.
      navigation.reset({ index: 1, routes: [{ name: "Welcome" }, { name: "Path", params: { stageId } }] });
    });

  const toggle = (name: ListName) => setOpenList((open) => (open === name ? null : name));
  const choose = (next: Place) => {
    setPlace(next);
    setOpenList(null);
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.root}>
      <Starfield />
      <View style={styles.header}>
        <View style={styles.headerInner}>
          <Pressable
            onPress={goBack}
            focusable
            accessibilityRole="button"
            accessibilityLabel="Volver"
            style={({ pressed }) => [styles.back, pressed && styles.backPressed]}
          >
            <Text style={styles.backText}>← Volver</Text>
          </Pressable>
          <Text accessibilityRole="header" style={styles.title}>
            Desarrollador
          </Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {!developer && busy ? <ActivityIndicator size="large" color={colors.accent} /> : null}
        {!developer && error ? <Pressable3D label="Reintentar" onPress={() => void load()} /> : null}

        {developer && !developer.unlocked ? (
          <>
            <View style={styles.group}>
              <Text style={styles.label}>Código de esta pantalla</Text>
              <Text selectable style={styles.challenge}>
                {developer.challenge}
              </Text>
            </View>
            <View style={styles.group}>
              <Text style={styles.label}>Código de desbloqueo</Text>
              <TextInput
                style={styles.input}
                value={code}
                onChangeText={setCode}
                multiline
                autoCapitalize="none"
                autoCorrect={false}
                spellCheck={false}
                accessibilityLabel="Código de desbloqueo"
              />
            </View>
            <Pressable3D
              label="Desbloquear"
              disabled={busy || code.trim() === ""}
              onPress={() =>
                void run(async () => {
                  setDeveloper(await api.unlockDeveloper(code));
                  setCode("");
                })
              }
            />
            <Text style={styles.note}>Este modo no se puede quitar.</Text>
          </>
        ) : null}

        {developer?.unlocked && path && chosen ? (
          <>
            <View accessibilityRole="radiogroup" accessibilityLabel="Progreso en uso" style={styles.switch}>
              {[false, true].map((testing) => {
                const label = testing ? "Progreso de prueba" : "Mi progreso";
                const checked = developer.testing === testing;
                return (
                  <Pressable
                    key={label}
                    disabled={busy}
                    focusable
                    accessibilityRole="radio"
                    accessibilityLabel={label}
                    accessibilityState={{ checked, disabled: busy }}
                    aria-checked={checked}
                    onPress={() => {
                      if (!checked) void run(async () => setDeveloper(await api.setTestProgress(testing)));
                    }}
                    style={[styles.half, checked && styles.halfChecked]}
                  >
                    <Text style={[styles.halfText, checked && styles.halfTextChecked]}>{label}</Text>
                  </Pressable>
                );
              })}
            </View>
            <ChoiceList
              label="Sección"
              options={path.stages.map((stage) => ({ id: stage.stageId, title: stage.title }))}
              selectedId={chosen.stage.stageId}
              open={openList === "stage"}
              onToggle={() => toggle("stage")}
              onSelect={(stageId) => choose({ stageId })}
            />
            <ChoiceList
              label="Tema"
              options={chosen.stage.topics.map((topic) => ({ id: topic.topicId, title: topic.title }))}
              selectedId={chosen.topic.topicId}
              open={openList === "topic"}
              onToggle={() => toggle("topic")}
              onSelect={(topicId) => choose({ stageId: chosen.stage.stageId, topicId })}
            />
            <ChoiceList
              label="Nivel"
              options={chosen.topic.lessons.map((lesson, i) => ({ id: lesson.lessonId, title: `${i + 1}. ${lesson.title}` }))}
              selectedId={chosen.lesson.lessonId}
              open={openList === "lesson"}
              onToggle={() => toggle("lesson")}
              onSelect={(lessonId) => choose({ stageId: chosen.stage.stageId, topicId: chosen.topic.topicId, lessonId })}
            />
            <Pressable3D
              label="Ir ahí"
              disabled={busy}
              onPress={() => void go(chosen.stage.stageId, chosen.lesson.lessonId)}
            />
          </>
        ) : null}

        {error ? (
          <Text role="alert" accessibilityLiveRegion="polite" style={styles.error}>
            {error}
          </Text>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + spacing.sm : spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: colors.bgGlow,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft
  },
  headerInner: {
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  back: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.primaryBright,
    backgroundColor: colors.surfaceRaised
  },
  backPressed: { backgroundColor: colors.surfacePressed },
  backText: { ...typography.caption, color: colors.text },
  title: { ...typography.subtitle, color: colors.text, flex: 1, minWidth: 0 },
  scroll: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    padding: spacing.lg,
    paddingBottom: screenBottom,
    gap: spacing.lg
  },
  group: { gap: spacing.xs },
  label: { ...typography.caption, color: colors.textMuted },
  challenge: { ...typography.title, fontSize: 22, letterSpacing: 1.5, color: colors.accent },
  input: {
    ...typography.code,
    minHeight: 88,
    textAlignVertical: "top",
    color: colors.text,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md
  },
  note: { ...typography.caption, color: colors.textMuted },
  error: { ...typography.bodyStrong, color: colors.danger },
  switch: {
    flexDirection: "row",
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    overflow: "hidden"
  },
  half: { flex: 1, minHeight: 48, alignItems: "center", justifyContent: "center", padding: spacing.sm },
  halfChecked: { backgroundColor: colors.primary },
  halfText: { ...typography.caption, color: colors.textMuted, textAlign: "center" },
  halfTextChecked: { color: colors.textOnPrimary }
});
