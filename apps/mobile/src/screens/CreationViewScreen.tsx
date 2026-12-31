import React, { useRef, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { RootStackParamList } from "../../App";
import { BackHeader } from "../components/BackHeader";
import { useCovered } from "../components/WritingScroll";
import type { RunState } from "../studio/drawing";
import { ProgramWindow } from "../studio/ProgramWindow";
import { useCreation } from "../studio/useCreation";
import { colors, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "CreationView">;

/** Only what was made: it starts when it is opened and stops when it is left. */
export default function CreationViewScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const { creation, error } = useCreation(id);
  const [run, setRun] = useState<RunState | null>(null);
  const root = useRef<React.ComponentRef<typeof View>>(null);
  const { covered, measureCovered } = useCovered(root);
  const { bottom } = useSafeAreaInsets();
  const problem = error ?? (run?.error && `Se cortó en la línea ${run.error.line}. ${run.error.message}`);

  const goBack = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.replace("Creation", { id });
  };

  return (
    <View ref={root} onLayout={measureCovered} style={[styles.root, { paddingBottom: Math.max(covered, bottom) }]}>
      <BackHeader title={run?.title || creation?.title || "Tu ventana"} onBack={goBack} />
      <View style={styles.fill}>
        {creation ? (
          <ProgramWindow key={creation.id} code={creation.code} onRun={setRun} />
        ) : error ? null : (
          <ActivityIndicator size="large" color={colors.accent} />
        )}
      </View>
      <View role="alert" accessibilityLiveRegion="assertive">
        {problem ? <Text style={styles.problem}>{problem}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  fill: { flex: 1, minHeight: 0, justifyContent: "center" },
  problem: { ...typography.body, color: colors.danger, padding: spacing.lg }
});
