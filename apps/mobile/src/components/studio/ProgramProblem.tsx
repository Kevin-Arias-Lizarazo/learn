import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { failureBlocks } from "../../logic/codeEditor";
import type { RunState } from "../../studio/drawing";
import { ProgramBlocks } from "../exercises/ProgramFeedback";
import { ErrorHelp } from "./ErrorHelp";

/** Why a program stopped, over the foot of its window: nothing moves from under the finger. */
export function ProgramProblem({ error }: { error?: RunState["error"] }) {
  return (
    <View role="alert" accessibilityLiveRegion="assertive" style={styles.over}>
      {error ? (
        <ScrollView>
          <ProgramBlocks tone="danger" blocks={failureBlocks(error)} />
          <ErrorHelp code={error.code} />
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  over: { position: "absolute", left: 8, right: 8, bottom: 8, maxHeight: "60%", pointerEvents: "box-none" }
});
