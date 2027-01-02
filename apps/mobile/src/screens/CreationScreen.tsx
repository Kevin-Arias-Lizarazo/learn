import React, { useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Keyboard, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useIsFocused, usePreventRemove, type NavigationAction } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { hasWindow, PROGRAM_MAX_CHARS, programLines } from "@learn/shared";
import type { RootStackParamList } from "../../App";
import { markUserGesture } from "../audio/service";
import { BackHeader } from "../components/BackHeader";
import { ProgramEditor } from "../components/exercises/ProgramEditor";
import { ProgramBlocks } from "../components/exercises/ProgramFeedback";
import { Fold } from "../components/Fold";
import { Pressable3D, Starfield } from "../components/kit";
import { BlocksBar } from "../components/studio/blocks/BlocksBar";
import { BlocksProgram } from "../components/studio/blocks/BlocksProgram";
import { BlocksSheets } from "../components/studio/blocks/BlocksSheets";
import { useBench } from "../components/studio/blocks/useBench";
import { ViewSwitch, type ProgramLook } from "../components/studio/blocks/ViewSwitch";
import { ErrorHelp } from "../components/studio/ErrorHelp";
import { ExampleList } from "../components/studio/ExampleList";
import { focusOn } from "../components/studio/focusOn";
import { LeaveCreationDialog } from "../components/studio/LeaveCreationDialog";
import { ProgramData } from "../components/studio/ProgramData";
import { ProgramProblem } from "../components/studio/ProgramProblem";
import { SaveBar } from "../components/studio/SaveBar";
import { TitleEditor } from "../components/studio/TitleEditor";
import { WindowsWindow } from "../components/studio/WindowsWindow";
import { WritingScroll } from "../components/WritingScroll";
import { saveLabel } from "../logic/autosave";
import { failureBlocks, shownLines, STUDIO_KEYS } from "../logic/codeEditor";
import { isProgramReady } from "../logic/completeness";
import { asksData, dataLines, roomLabel } from "../studio/creations";
import type { Address, Work, WorkState } from "../studio/desk";
import { lend, lent, LiveProgram } from "../studio/live";
import { ProgramWindow } from "../studio/ProgramWindow";
import { desk } from "../studio/studio";
import { useCreation } from "../studio/useCreation";
import { useTrial } from "../studio/useTrial";
import { colors, radii, screenBottom, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Creation">;

/** From this width the window goes beside the editor. */
const WIDE = 900;

/** Where a creation is written and tried. */
export default function CreationScreen({ route, navigation }: Props) {
  const { work, shown, error } = useCreation(route.params);
  const goBack = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.replace("Studio");
  };
  // From its first change it has its own address, and another one if it had to be kept apart.
  const ownId = shown && !shown.isBlank ? shown.id : undefined;
  useEffect(() => {
    if (ownId !== undefined && ownId !== route.params.id) navigation.setParams({ id: ownId, example: undefined });
  }, [ownId, route.params.id, navigation]);

  if (work && shown) {
    return <Workshop key={work.key} work={work} shown={shown} address={route.params} navigation={navigation} onBack={goBack} />;
  }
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

interface WorkshopProps {
  work: Work;
  shown: WorkState;
  address: Address;
  navigation: Props["navigation"];
  onBack: () => void;
}

function Workshop({ work, shown, address, navigation, onBack }: WorkshopProps) {
  const { title, code, data, save } = shown;
  const wide = useWindowDimensions().width >= WIDE;
  const isSeen = useIsFocused();
  const [isNaming, setIsNaming] = useState(false);
  const [look, setLook] = useState<ProgramLook>("text");
  const view = useBench(code, look === "blocks", (next) => work.write({ code: next }));
  const trial = useTrial();
  const { live, run } = trial;
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const nameButton = useRef<React.ComponentRef<typeof View>>(null);
  const resultTop = useRef(0);

  useEffect(
    () => () => {
      lend(work.key, undefined);
      void work.flush();
    },
    [work]
  );

  /** How the screen was being left when it had to ask. */
  const [leaving, setLeaving] = useState<NavigationAction | null>(null);
  const [isLeaving, setIsLeaving] = useState(false);
  usePreventRemove(save === "failed" && !isLeaving, ({ data: { action } }) => setLeaving(action));
  useEffect(() => {
    if (isLeaving && leaving) navigation.dispatch(leaving);
  }, [isLeaving, leaving, navigation]);
  const goBack = async () => {
    // With the last key too, so it is known whether it has to ask.
    await work.flush();
    onBack();
  };

  const lines = useMemo(() => programLines(code), [code]);
  const opensWindow = useMemo(() => hasWindow(lines), [lines]);
  const isReady = isProgramReady(code);

  const closeName = () => {
    setIsNaming(false);
    focusOn(nameButton.current);
  };

  const tryIt = () => {
    Keyboard.dismiss();
    trial.start(code, dataLines(data));
    // On a phone it is under the editor: it could be out of sight.
    if (!wide) setTimeout(() => scroll.current?.scrollTo({ y: Math.max(0, resultTop.current - spacing.sm), animated: false }), 50);
  };

  const openFull = () => {
    Keyboard.dismiss();
    void work.flush();
    const next = live?.code === code && live.isGoing ? live : new LiveProgram(code);
    lend(work.key, next);
    if (next !== live) trial.stop();
    navigation.navigate("CreationView", address);
  };
  // What was started there goes on here; before, it would have started with the size of this one.
  useEffect(() => {
    const next = isSeen && lent(work.key);
    if (next && next !== live) trial.follow(next);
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
        <ProgramProblem error={failure} />
      </View>
    </View>
  ) : null;
  const result = (
    <View
      onLayout={({ nativeEvent }) => {
        resultTop.current = nativeEvent.layout.y;
      }}
    >
      {preview ?? (
        <View role="alert" accessibilityLiveRegion="assertive">
          {failure ? (
            <>
              <ProgramBlocks blocks={failureBlocks(failure)} />
              <ErrorHelp code={failure.code} />
            </>
          ) : null}
        </View>
      )}
      {wide && !preview && !run ? <Text style={styles.note}>Acá se ve lo que hace tu programa cuando lo probás.</Text> : null}
      <View accessibilityLiveRegion="polite">
        {run && (run.output.length > 0 || (!live && !failure)) ? (
          <ProgramBlocks blocks={[{ title: "Tu programa mostró", lines: shownLines(run.output) }]} />
        ) : null}
      </View>
    </View>
  );
  // Any other way of writing the same program goes here: it only needs the text, how to change it and its failure.
  const ownFailure = run?.code === code ? failure : undefined;
  const editor = (
    <>
      <ViewSwitch look={look} onChange={setLook} view={view} />
      {look === "blocks" ? (
        <BlocksProgram view={view} failure={ownFailure} />
      ) : (
        <ProgramEditor value={code} onChange={(next) => work.write({ code: next })} maxLength={PROGRAM_MAX_CHARS} failure={ownFailure} />
      )}
    </>
  );
  const actions = (
    <>
      {look === "blocks" ? <BlocksBar view={view} /> : null}
      <View style={styles.footer}>
        <Pressable3D label="Probar" onPress={tryIt} disabled={!isReady} style={styles.button} accessibilityHint="Corre tu programa desde el principio" />
        <Pressable3D
          label="Ver"
          variant="secondary"
          onPress={openFull}
          disabled={!isReady || !opensWindow}
          style={styles.button}
          accessibilityHint="Muestra solo tu ventana, en toda la pantalla"
        />
      </View>
    </>
  );

  return (
    <View style={styles.root} onTouchStart={markUserGesture}>
      <Starfield />
      <BackHeader title={title} onBack={() => void goBack()}>
        <View style={styles.news}>
          <Pressable
            ref={nameButton}
            onPress={() => setIsNaming(!isNaming)}
            focusable
            accessibilityRole="button"
            accessibilityLabel="Cambiar nombre"
            accessibilityState={{ expanded: isNaming }}
            aria-expanded={isNaming}
            hitSlop={8}
            style={({ pressed }) => [styles.name, pressed && styles.pressed]}
          >
            <Text style={styles.nameText}>Cambiar nombre</Text>
          </Pressable>
          <Text accessibilityLiveRegion="polite" style={save === "saved" ? styles.saved : styles.notSaved}>
            {saveLabel(save)}
          </Text>
        </View>
      </BackHeader>
      {isNaming ? (
        <View style={styles.naming}>
          <TitleEditor title={title} onRename={(next) => desk.rename(work.get().id, next)} onClose={closeName} />
        </View>
      ) : null}
      <SaveBar work={work} shown={shown} />
      {/* The editor is always in the same place, so a wider window does not take the cursor out of it. */}
      <View style={styles.columns}>
        <View style={styles.fill}>
          <WritingScroll scrollRef={scroll} signs={STUDIO_KEYS} footer={actions} contentContainerStyle={styles.content}>
            {code.trim() === "" ? (
              <View style={styles.start}>
                <Fold title="Empezar desde un ejemplo">
                  <ExampleList onPick={({ id }) => void desk.startFrom(work, id)} />
                </Fold>
              </View>
            ) : null}
            {editor}
            {room ? (
              <Text accessibilityLiveRegion="polite" style={styles.room}>
                {room}
              </Text>
            ) : null}
            {!opensWindow && asksData(code) ? <ProgramData value={data} onChange={(next) => work.write({ data: next })} /> : null}
            {isReady && !opensWindow ? <Text style={styles.hint}>«Ver» es para los programas que abren una ventana.</Text> : null}
            {isReady && opensWindow ? (
              <View style={styles.native}>
                <WindowsWindow code={code} />
              </View>
            ) : null}
            {wide ? null : result}
          </WritingScroll>
        </View>
        {wide ? (
          <View style={styles.fill}>
            <WritingScroll contentContainerStyle={styles.content}>{result}</WritingScroll>
          </View>
        ) : null}
      </View>
      {look === "blocks" ? <BlocksSheets view={view} /> : null}
      <LeaveCreationDialog visible={leaving !== null && !isLeaving} onStay={() => setLeaving(null)} onLeave={() => setIsLeaving(true)} />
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
  news: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", columnGap: spacing.md },
  name: { minHeight: 44, justifyContent: "center" },
  pressed: { opacity: 0.7 },
  nameText: { ...typography.caption, color: colors.accent, textDecorationLine: "underline" },
  naming: { width: "100%", maxWidth: 560, paddingTop: spacing.md },
  saved: { ...typography.caption, color: colors.success },
  notSaved: { ...typography.caption, color: colors.warning },
  start: { marginBottom: spacing.sm },
  room: { ...typography.caption, color: colors.warning, marginTop: spacing.sm },
  native: { marginTop: spacing.md },
  footer: {
    flexDirection: "row",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
    backgroundColor: colors.bgGlow,
    borderTopWidth: 1,
    borderTopColor: colors.borderSoft
  },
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
