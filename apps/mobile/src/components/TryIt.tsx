import React, { useState } from "react";
import { Keyboard, StyleSheet, Text, View } from "react-native";
import { PROGRAM_MAX_CHARS } from "@learn/shared";
import { failureBlocks, shownLines } from "../logic/codeEditor";
import { isProgramReady } from "../logic/completeness";
import { ProgramWindow } from "../studio/ProgramWindow";
import { useTrial } from "../studio/useTrial";
import { colors, spacing, typography } from "../theme";
import { ProgramEditor } from "./exercises/ProgramEditor";
import { ProgramBlocks } from "./exercises/ProgramFeedback";
import { Pressable3D } from "./kit/Pressable3D";
import { ErrorHelp } from "./studio/ErrorHelp";
import { useInSight } from "./studio/useInSight";
import { WindowFrame } from "./studio/WindowFrame";

/** A program of a theory card to run and change right there, without any grade. */
export function TryIt({ program, hint }: { program: string[]; hint?: string }) {
  const first = program.join("\n");
  const [code, setCode] = useState(first);
  const { live, run, start, stop, listen } = useTrial();
  const part = useInSight(run?.error ?? live?.id ?? run);

  return (
    <View style={styles.box}>
      <Text accessibilityRole="header" style={styles.title}>
        PROBALO
      </Text>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
      <ProgramEditor
        value={code}
        onChange={setCode}
        failure={run?.code === code ? run.error : undefined}
        maxLength={PROGRAM_MAX_CHARS}
      />
      <View ref={part} collapsable={false}>
        <View style={styles.buttons}>
          <Pressable3D
            label="Probar"
            onPress={() => {
              Keyboard.dismiss();
              start(code);
            }}
            disabled={!isProgramReady(code)}
            accessibilityHint="Corre este programa desde el principio, sin corregirlo"
          />
          <Pressable3D
            label="Empezar de nuevo"
            variant="secondary"
            onPress={() => {
              setCode(first);
              stop();
            }}
            disabled={code === first && !run && !live}
            accessibilityHint="Vuelve a dejar el programa como estaba"
          />
        </View>
        <View role="alert" accessibilityLiveRegion="assertive">
          {run?.error ? (
            <>
              <ProgramBlocks tone="danger" blocks={failureBlocks(run.error)} />
              <ErrorHelp code={run.error.code} />
            </>
          ) : null}
        </View>
        {live ? (
          <WindowFrame title={run?.title}>
            <ProgramWindow key={live.id} live={live} onRun={listen(live)} />
          </WindowFrame>
        ) : null}
        <View accessibilityLiveRegion="polite">
          {run && (run.output.length > 0 || (!live && !run.error)) ? (
            <ProgramBlocks blocks={[{ title: "Muestra", lines: shownLines(run.output) }]} />
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.sm },
  title: { ...typography.label, color: colors.accent },
  hint: { ...typography.body, color: colors.textSoft },
  buttons: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginTop: spacing.xs, marginBottom: spacing.xs }
});
