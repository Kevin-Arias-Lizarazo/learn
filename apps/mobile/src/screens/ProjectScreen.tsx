import React, { useEffect, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator, AppState, Keyboard, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { ProjectCheckResponse, ProjectResponse } from "@learn/shared";
import { api } from "../api";
import type { RootStackParamList } from "../../App";
import { markUserGesture } from "../audio/service";
import { BackHeader } from "../components/BackHeader";
import { ProgramEditor } from "../components/exercises/ProgramEditor";
import { ProgramBlocks, ProgramSolution } from "../components/exercises/ProgramFeedback";
import { ProgramGoal } from "../components/exercises/ProgramGoal";
import { WindowExercise } from "../components/exercises/WindowExercise";
import { Fold } from "../components/Fold";
import { Pressable3D, Starfield } from "../components/kit";
import { ProjectSolved } from "../components/projects/ProjectSolved";
import { WritingScroll } from "../components/WritingScroll";
import { playFeedback } from "../feedback";
import { createAutosave, saveLabel, savesDone, unsentText, type Autosave, type SaveState } from "../logic/autosave";
import { failureBlocks } from "../logic/codeEditor";
import { deliveryHint, projectError, resultTitle } from "../logic/projects";
import { colors, radii, screenBottom, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Project">;

/** From this width the statement and the editor go side by side. */
const WIDE = 900;

/** One problem and an empty editor; what is written is saved by itself. */
export default function ProjectScreen({ route, navigation }: Props) {
  const { projectId } = route.params;
  const wide = useWindowDimensions().width >= WIDE;
  const [project, setProject] = useState<ProjectResponse | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [code, setCode] = useState("");
  const [saveState, setSaveState] = useState<SaveState>("pending");
  const [result, setResult] = useState<{ code: string; grade: ProjectCheckResponse } | null>(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const saver = useRef<Autosave | null>(null);
  const sendLock = useRef(false);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);

  useEffect(() => {
    let left = false;
    const draftKey = `learn.project.draft.${projectId}`;
    setProject(null);
    setLoadError(null);
    setResult(null);
    setSendError(false);
    setCelebrating(false);
    setSaveState("pending");
    // What was sent when leaving has to arrive before it is read again.
    savesDone()
      .then(() => Promise.all([api.getProject(projectId), AsyncStorage.getItem(draftKey).catch(() => null)]))
      .then(
        ([data, kept]) => {
          if (left) return;
          saver.current = createAutosave(
            (text) => api.saveProject(projectId, text),
            data.code,
            (state) => {
              if (!left) setSaveState(state);
            },
            (unsent) => {
              const done = unsent === null ? AsyncStorage.removeItem(draftKey) : AsyncStorage.setItem(draftKey, unsent);
              // Without storage it is still saved in the server.
              done.catch(() => undefined);
            }
          );
          const unsent = unsentText(kept, data.code);
          if (unsent !== null) saver.current.change(unsent);
          setCode(unsent ?? data.code);
          setProject(data);
        },
        (error: unknown) => {
          if (!left) setLoadError(projectError(error));
        }
      );
    // Also when the app goes to the background or the page is closed.
    const app = AppState.addEventListener("change", (state) => {
      if (state !== "active") void saver.current?.flush();
    });
    return () => {
      left = true;
      app.remove();
      saver.current?.close();
      saver.current = null;
    };
  }, [projectId, attempt]);

  // The answer is under the editor: it could be out of sight.
  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => {
      if (celebrating) scroll.current?.scrollTo({ y: 0, animated: false });
      else scroll.current?.scrollToEnd({ animated: false });
    }, 50);
    return () => clearTimeout(timer);
  }, [result, celebrating]);

  const goBack = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.replace("Projects");
  };

  const write = (next: string) => {
    setCode(next);
    saver.current?.change(next);
  };

  const deliver = async () => {
    const own = saver.current;
    if (!own || sendLock.current) return;
    sendLock.current = true;
    setSending(true);
    setSendError(false);
    Keyboard.dismiss();
    const sent = code;
    try {
      // The delivery also saves: no older text may arrive after it.
      await own.flush();
      const grade = await api.checkProject(projectId, sent);
      // Another project may be on the screen now.
      if (saver.current !== own) return;
      own.saved(sent);
      setResult({ code: sent, grade });
      if (grade.solution) setProject((now) => now && { ...now, completed: true, solution: grade.solution, ending: grade.ending });
      if (grade.xpEarned > 0) setCelebrating(true);
      else playFeedback(grade.correct ? "correct" : "wrong");
    } catch {
      if (saver.current === own) setSendError(true);
    } finally {
      sendLock.current = false;
      setSending(false);
    }
  };

  if (!project) {
    return (
      <View style={styles.root}>
        <Starfield />
        <BackHeader title="Proyecto" onBack={goBack} />
        <View style={styles.center}>
          {loadError ? (
            <>
              <Text role="alert" accessibilityLiveRegion="polite" style={styles.error}>
                {loadError}
              </Text>
              <Pressable3D label="Reintentar" onPress={() => setAttempt((count) => count + 1)} />
            </>
          ) : (
            <ActivityIndicator size="large" color={colors.accent} />
          )}
        </View>
      </View>
    );
  }

  const hint = deliveryHint(code);
  const paragraphs = (
    <View style={styles.statement}>
      {project.statement.map((paragraph, index) => (
        <Text key={index} style={styles.paragraph}>
          {paragraph}
        </Text>
      ))}
    </View>
  );
  const { example } = project;
  const failure = result?.code === code ? result.grade.failure : undefined;
  /** A window tells its own steps, beside the editor. */
  const goal = "steps" in example ? null : <ProgramGoal asked={project} />;
  /** A window that was solved is of whoever made it: it is not graded again. */
  const isFree = "steps" in example && project.completed;
  const ending = project.ending ? (
    <View style={styles.statement}>
      {project.ending.map((paragraph, index) => (
        <Text key={index} style={styles.ending}>
          {paragraph}
        </Text>
      ))}
    </View>
  ) : null;
  const editor = (
    <>
      {"steps" in example ? (
        <WindowExercise asked={{ ...project, example }} code={code} onChange={write} disabled={false} canRun failure={failure} />
      ) : (
        <ProgramEditor
          value={code}
          onChange={write}
          onRun={(text) => api.runProject(projectId, text)}
          lockedMessage="Este proyecto está bloqueado: se abre al terminar su sección."
          failure={failure}
        />
      )}
      {isFree ? (
        ending
      ) : (
        <>
          <Pressable3D
            label={sending ? "Corrigiendo…" : "Entregar"}
            onPress={() => void deliver()}
            disabled={sending || hint !== undefined}
            accessibilityHint="Corre todas las pruebas de tu programa"
            style={styles.deliver}
          />
          {hint ? <Text style={styles.hint}>{hint}</Text> : null}
        </>
      )}
      <View accessibilityLiveRegion="polite">
        {sendError ? <Text style={styles.sendError}>No se pudo entregar. Revisá la conexión y probá de nuevo.</Text> : null}
        {result ? (
          <View style={[styles.result, result.grade.correct && styles.resultRight]}>
            <Text style={styles.resultTitle}>{resultTitle(result.grade)}</Text>
            {result.grade.failure ? <ProgramBlocks blocks={failureBlocks(result.grade.failure, "este proyecto")} /> : null}
          </View>
        ) : null}
      </View>
      {project.solution ? (
        <Fold title="Ver una forma de hacerlo">
          <ProgramSolution lines={project.solution} />
        </Fold>
      ) : null}
    </>
  );

  return (
    <View style={styles.root} onTouchStart={markUserGesture}>
      <Starfield />
      <BackHeader title={project.title} onBack={goBack}>
        <Text style={styles.under}>
          {project.stageTitle}
          {project.completed ? " · Resuelto" : ""}
          {saveState === "saved" ? <Text style={styles.saved}>{` · ${saveLabel(saveState)}`}</Text> : null}
        </Text>
        {saveState === "failed" ? (
          <Text role="alert" accessibilityLiveRegion="polite" style={styles.notSaved}>
            {saveLabel(saveState)}
          </Text>
        ) : null}
      </BackHeader>
      {celebrating && result ? (
        <ScrollView ref={scroll} style={styles.fill} contentContainerStyle={styles.content}>
          {ending}
          <ProjectSolved
            title={project.title}
            grade={result.grade}
            onList={() => navigation.popTo("Projects")}
            onStay={() => setCelebrating(false)}
          />
        </ScrollView>
      ) : wide ? (
        <View style={styles.columns}>
          <ScrollView style={styles.fill} contentContainerStyle={styles.content}>
            {paragraphs}
            {goal}
          </ScrollView>
          <View style={styles.fill}>
            <WritingScroll scrollRef={scroll} contentContainerStyle={styles.content}>
              {editor}
            </WritingScroll>
          </View>
        </View>
      ) : (
        <WritingScroll scrollRef={scroll} contentContainerStyle={styles.content}>
          <Fold title="Enunciado" startsOpen>
            {paragraphs}
          </Fold>
          {goal}
          {editor}
        </WritingScroll>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  fill: { flex: 1, minWidth: 0 },
  center: { flex: 1, justifyContent: "center", padding: spacing.xxl, gap: spacing.lg },
  columns: { flex: 1, width: "100%", maxWidth: 1280, alignSelf: "center", flexDirection: "row" },
  content: { padding: spacing.lg, paddingBottom: screenBottom },
  error: { ...typography.body, color: colors.danger, textAlign: "center" },
  under: { ...typography.caption, color: colors.textMuted },
  saved: { color: colors.success },
  notSaved: { ...typography.caption, color: colors.warning },
  statement: { gap: spacing.md, marginBottom: spacing.lg },
  paragraph: { ...typography.body, color: colors.textSoft },
  ending: { ...typography.body, color: colors.success },
  deliver: { marginTop: spacing.md },
  hint: { ...typography.caption, color: colors.textDim, marginTop: spacing.sm, textAlign: "center" },
  sendError: { ...typography.caption, color: colors.warning, marginTop: spacing.md },
  result: {
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.danger,
    backgroundColor: colors.dangerSoft
  },
  resultRight: { borderColor: colors.success, backgroundColor: colors.successSoft },
  resultTitle: { ...typography.bodyStrong, color: colors.text }
});
