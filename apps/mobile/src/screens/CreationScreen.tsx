import React, { useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, AppState, Keyboard, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { hasWindow, PROGRAM_MAX_CHARS, programLines } from "@learn/shared";
import type { RootStackParamList } from "../../App";
import { markUserGesture } from "../audio/service";
import { BackHeader } from "../components/BackHeader";
import { ProgramEditor } from "../components/exercises/ProgramEditor";
import { ProgramBlocks } from "../components/exercises/ProgramFeedback";
import { Fold } from "../components/Fold";
import { Pressable3D, Starfield } from "../components/kit";
import { ExampleList } from "../components/studio/ExampleList";
import { ProgramData } from "../components/studio/ProgramData";
import { WindowsWindow } from "../components/studio/WindowsWindow";
import { WritingScroll } from "../components/WritingScroll";
import { createAutosave, saveLabel, type Autosave, type SaveState } from "../logic/autosave";
import { failureBlocks, shownLines, STUDIO_KEYS } from "../logic/codeEditor";
import { isProgramReady } from "../logic/completeness";
import { asksData, dataLines, roomLabel, type Creation } from "../studio/creations";
import { lend, lent, LiveProgram } from "../studio/live";
import { ProgramWindow } from "../studio/ProgramWindow";
import { studio } from "../studio/studio";
import { useCreation } from "../studio/useCreation";
import { useTrial } from "../studio/useTrial";
import { colors, radii, screenBottom, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Creation">;

/** From this width the window goes beside the editor. */
const WIDE = 900;

/** What is saved by itself, as one text. */
const pack = ({ code, data }: Pick<Creation, "code" | "data">) => JSON.stringify({ code, data });

/** Where a creation is written and tried. */
export default function CreationScreen({ route, navigation }: Props) {
  const { creation, error } = useCreation(route.params.id);
  const goBack = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.replace("Studio");
  };
  if (creation) return <Workshop key={creation.id} creation={creation} navigation={navigation} onBack={goBack} />;
  return (
    <View style={styles.root}>
      <Starfield />
      <BackHeader title="Creación" onBack={goBack} />
      <View style={styles.center}>
        {error ? (
          <>
            <Text role="alert" accessibilityLiveRegion="polite" style={styles.error}>
              {error}
            </Text>
            <Pressable3D label="Ir al Estudio" onPress={() => navigation.popTo("Studio")} />
          </>
        ) : (
          <ActivityIndicator size="large" color={colors.accent} />
        )}
      </View>
    </View>
  );
}

function Workshop({ creation, navigation, onBack }: { creation: Creation; navigation: Props["navigation"]; onBack: () => void }) {
  const { id } = creation;
  const wide = useWindowDimensions().width >= WIDE;
  const isSeen = useIsFocused();
  const [code, setCode] = useState(creation.code);
  const [data, setData] = useState(creation.data);
  const [saveState, setSaveState] = useState<SaveState>("pending");
  const trial = useTrial();
  const { live, run } = trial;
  const saver = useRef<Autosave | null>(null);
  const isSaved = useRef(true);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const resultTop = useRef(0);

  useEffect(() => {
    let left = false;
    const own = createAutosave(
      (text) => studio.change(id, JSON.parse(text)),
      pack(creation),
      (state) => {
        isSaved.current = state !== "failed";
        if (!left) setSaveState(state);
      },
      // It is already on the device: there is no other place to keep it.
      () => undefined
    );
    saver.current = own;
    // Also when the app goes to the background or the page is closed.
    const app = AppState.addEventListener("change", (state) => {
      if (state !== "active") void own.flush();
    });
    return () => {
      left = true;
      app.remove();
      own.close();
    };
  }, [id, creation]);
  useEffect(() => () => lend(id, undefined), [id]);

  const lines = useMemo(() => programLines(code), [code]);
  const opensWindow = useMemo(() => hasWindow(lines), [lines]);
  const isReady = isProgramReady(code);

  const write = (next: string) => {
    setCode(next);
    saver.current?.change(pack({ code: next, data }));
  };
  const writeData = (next: string) => {
    setData(next);
    saver.current?.change(pack({ code, data: next }));
  };

  const tryIt = () => {
    Keyboard.dismiss();
    trial.start(code, dataLines(data));
    // On a phone it is under the editor: it could be out of sight.
    if (!wide) setTimeout(() => scroll.current?.scrollTo({ y: Math.max(0, resultTop.current - spacing.sm), animated: false }), 50);
  };

  const openFull = async () => {
    Keyboard.dismiss();
    await saver.current?.flush();
    // The header already says when it could not be saved.
    if (!isSaved.current) return;
    const shown = live?.code === code && live.isGoing ? live : new LiveProgram(code);
    lend(id, shown);
    if (shown !== live) trial.stop();
    navigation.navigate("CreationView", { id });
  };
  // What was started there goes on here; before, it would have started with the size of this one.
  useEffect(() => {
    const shown = isSeen && lent(id);
    if (shown && shown !== live) trial.follow(shown);
  }, [isSeen]);

  const room = roomLabel(code);
  const failure = run?.error;
  const preview = opensWindow || live ? (
    <View style={styles.preview}>
      <Text accessibilityRole="header" style={styles.windowTitle} numberOfLines={2}>
        {run?.title || "Tu ventana"}
      </Text>
      <View style={styles.window}>
        {live && isSeen ? (
          <ProgramWindow key={live.id} live={live} onRun={trial.listen(live)} />
        ) : (
          <View style={styles.center}>
            <Text style={styles.note}>«Probar» la abre acá, desde el principio.</Text>
          </View>
        )}
      </View>
    </View>
  ) : null;
  const said = (
    <View accessibilityLiveRegion="polite">
      {run && (run.output.length > 0 || (!live && !failure)) ? (
        <ProgramBlocks blocks={[{ title: "Tu programa mostró", lines: shownLines(run.output) }]} />
      ) : null}
    </View>
  );
  const editor = (
    <>
      {code.trim() === "" ? (
        <View style={styles.start}>
          <Fold title="Empezar desde un ejemplo">
            <ExampleList onPick={(example) => write(example.code)} />
          </Fold>
        </View>
      ) : null}
      <ProgramEditor
        value={code}
        onChange={write}
        maxLength={PROGRAM_MAX_CHARS}
        failure={run?.code === code ? failure : undefined}
      />
      {room ? (
        <Text accessibilityLiveRegion="polite" style={styles.room}>
          {room}
        </Text>
      ) : null}
      {!opensWindow && asksData(code) ? <ProgramData value={data} onChange={writeData} /> : null}
      <View style={styles.buttons}>
        <Pressable3D label="Probar" onPress={tryIt} disabled={!isReady} style={styles.button} accessibilityHint="Corre tu programa desde el principio" />
        <Pressable3D
          label="Ver"
          variant="secondary"
          onPress={() => void openFull()}
          disabled={!isReady || !opensWindow}
          style={styles.button}
          accessibilityHint="Muestra solo tu ventana, en toda la pantalla"
        />
      </View>
      {isReady && !opensWindow ? <Text style={styles.hint}>«Ver» es para los programas que abren una ventana.</Text> : null}
      {isReady && opensWindow ? (
        <View style={styles.native}>
          <WindowsWindow code={code} />
        </View>
      ) : null}
      <View
        role="alert"
        accessibilityLiveRegion="assertive"
        onLayout={({ nativeEvent }) => {
          resultTop.current = nativeEvent.layout.y;
        }}
      >
        {failure ? <ProgramBlocks blocks={failureBlocks(failure)} /> : null}
      </View>
    </>
  );

  return (
    <View style={styles.root} onTouchStart={markUserGesture}>
      <Starfield />
      <BackHeader title={creation.title} onBack={onBack}>
        {saveState === "pending" ? null : (
          <Text accessibilityLiveRegion="polite" style={saveState === "saved" ? styles.saved : styles.notSaved}>
            {saveLabel(saveState)}
          </Text>
        )}
      </BackHeader>
      {wide ? (
        <View style={styles.columns}>
          <View style={styles.fill}>
            <WritingScroll scrollRef={scroll} signs={STUDIO_KEYS} contentContainerStyle={styles.content}>
              {editor}
            </WritingScroll>
          </View>
          <View style={styles.fill}>
            <WritingScroll contentContainerStyle={styles.content}>
              {preview ?? <Text style={styles.note}>Acá se ve lo que hace tu programa cuando lo probás.</Text>}
              {said}
            </WritingScroll>
          </View>
        </View>
      ) : (
        <WritingScroll scrollRef={scroll} signs={STUDIO_KEYS} contentContainerStyle={styles.content}>
          {editor}
          {preview}
          {said}
        </WritingScroll>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  fill: { flex: 1, minWidth: 0 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: spacing.xxl, gap: spacing.lg },
  columns: { flex: 1, width: "100%", maxWidth: 1280, alignSelf: "center", flexDirection: "row" },
  content: { padding: spacing.lg, paddingBottom: screenBottom },
  error: { ...typography.body, color: colors.danger, textAlign: "center" },
  note: { ...typography.body, color: colors.textMuted },
  saved: { ...typography.caption, color: colors.success },
  notSaved: { ...typography.caption, color: colors.warning },
  start: { marginBottom: spacing.sm },
  room: { ...typography.caption, color: colors.warning, marginTop: spacing.sm },
  native: { marginTop: spacing.md },
  buttons: { flexDirection: "row", gap: spacing.sm, marginTop: spacing.md },
  button: { flex: 1 },
  hint: { ...typography.caption, color: colors.textDim, marginTop: spacing.sm },
  preview: { marginTop: spacing.lg, gap: spacing.sm },
  windowTitle: { ...typography.subtitle, color: colors.text },
  window: {
    height: 440,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    overflow: "hidden"
  }
});
