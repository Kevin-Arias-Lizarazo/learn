import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import type { ProgramError } from "@learn/shared";
import { failureBlocks } from "../../logic/codeEditor";
import { ProgramBlocks } from "../exercises/ProgramFeedback";

/** Why a program stopped, over the foot of its window: nothing moves from under the finger. */
export function ProgramProblem({ error }: { error?: ProgramError }) {
  return (
    <View role="alert" accessibilityLiveRegion="assertive" style={styles.over}>
      {error ? (
        <ScrollView>
          <ProgramBlocks tone="danger" blocks={failureBlocks(error)} />
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  over: { position: "absolute", left: 8, right: 8, bottom: 8, maxHeight: "60%", pointerEvents: "box-none" }
});
