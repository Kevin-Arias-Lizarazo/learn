import React, { useMemo, useRef, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { RootStackParamList } from "../../App";
import { BackHeader } from "../components/BackHeader";
import { ProgramBlocks } from "../components/exercises/ProgramFeedback";
import { Pressable3D } from "../components/kit";
import { ProgramProblem } from "../components/studio/ProgramProblem";
import { WindowsWindow } from "../components/studio/WindowsWindow";
import { useCovered } from "../components/WritingScroll";
import { lastLines } from "../logic/codeEditor";
import { writesLines } from "../studio/creations";
import type { RunState } from "../studio/drawing";
import { lent, LiveProgram } from "../studio/live";
import { ProgramWindow } from "../studio/ProgramWindow";
import { useCreation } from "../studio/useCreation";
import { colors, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "CreationView">;

/** Only what was made, as it was in the screen of the creation; opened by its address, from the beginning. */
export default function CreationViewScreen({ route, navigation }: Props) {
  const { work, error } = useCreation(route.params);
  // As it was when it was opened: nothing is written here.
  const live = useMemo(() => work && (lent(work.key) ?? new LiveProgram(work.get().code)), [work]);
  const [run, setRun] = useState<RunState | null>(null);
  const root = useRef<React.ComponentRef<typeof View>>(null);
  const said = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const { covered, measureCovered } = useCovered(root);
  const { bottom } = useSafeAreaInsets();
  const output = run?.output ?? [];
  // Its place is there from the beginning, or the window would move with the first line.
  const writes = output.length > 0 || (live !== undefined && writesLines(live.code));

  const goBack = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.replace("Creation", route.params);
  };

  return (
    <View ref={root} onLayout={measureCovered} style={[styles.root, { paddingBottom: Math.max(covered, bottom) }]}>
      <BackHeader title={run?.title || work?.get().title || "Tu ventana"} onBack={goBack} />
      <View style={styles.fill}>
        {live ? (
          <ProgramWindow key={live.id} live={live} onRun={setRun} />
        ) : error ? (
          <View style={styles.center}>
            <Text role="alert" accessibilityLiveRegion="polite" style={styles.problem}>
              {error}
            </Text>
            <Pressable3D label="Ir al Estudio" onPress={() => navigation.popTo("Studio")} />
          </View>
        ) : (
          <ActivityIndicator size="large" color={colors.accent} />
        )}
        <ProgramProblem error={run?.error} />
      </View>
      {writes ? (
        <ScrollView
          ref={said}
          accessibilityLiveRegion="polite"
          style={styles.said}
          contentContainerStyle={styles.saidContent}
          onContentSizeChange={() => said.current?.scrollToEnd({ animated: false })}
        >
          <ProgramBlocks blocks={[{ title: "Tu programa mostró", lines: output.length > 0 ? lastLines(output) : ["(nada todavía)"] }]} />
        </ScrollView>
      ) : null}
      {live ? (
        <View style={styles.native}>
          <WindowsWindow code={live.code} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  fill: { flex: 1, minHeight: 0, justifyContent: "center" },
  center: { alignItems: "center", gap: spacing.lg, padding: spacing.xxl },
  native: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  said: { flexGrow: 0, flexShrink: 0, height: 132, borderTopWidth: 1, borderTopColor: colors.borderSoft },
  saidContent: { paddingHorizontal: spacing.lg, paddingBottom: spacing.sm },
  problem: { ...typography.body, color: colors.danger, textAlign: "center" }
});
