import React, { useEffect, useRef, useState } from "react";
import { Keyboard, StyleSheet, Text, View } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { PROGRAM_MAX_CHARS, type ProgramFailure, type Scene } from "@learn/shared";
import { failureBlocks, shownLines } from "../../logic/codeEditor";
import { isProgramReady } from "../../logic/completeness";
import { LiveProgram } from "../../studio/live";
import { createPlay, failedMarks, type Play } from "../../studio/play";
import { PlayedWindow } from "../../studio/PlayedWindow";
import { ProgramWindow } from "../../studio/ProgramWindow";
import { useTrial } from "../../studio/useTrial";
import { colors, spacing, typography } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";
import { useInSight } from "../studio/useInSight";
import { WindowFrame } from "../studio/WindowFrame";
import { ProgramEditor } from "./ProgramEditor";
import { ProgramBlocks } from "./ProgramFeedback";
import { ProgramGoal } from "./ProgramGoal";

interface Props {
  asked: { example: Scene; mustUse?: string[]; avoid?: string[] };
  code: string;
  onChange: (code: string) => void;
  disabled: boolean;
  canRun: boolean;
  failure?: ProgramFailure;
}

/** Between telling a step, doing it and telling the next one. */
const PACE_MS = 750;

/** A program with a window to write: what has to happen, the editor and the window. */
export function WindowExercise({ asked, code, onChange, disabled, canRun, failure }: Props) {
  const reduced = useReducedMotion();
  const trial = useTrial();
  const player = useRef<ReturnType<typeof createPlay> | null>(null);
  const [played, setPlayed] = useState<{ code: string; turn: number; now: Play } | null>(null);
  const isPlaying = played !== null && !played.now.isOver;
  const isTrying = canRun && !disabled;
  const { live, run, stop } = trial;
  const part = useInSight(live?.id ?? (played && `play ${played.turn}`));

  const advance = (toTheEnd: boolean) => {
    const own = player.current!;
    let now = own.advance();
    while (toTheEnd && !now.isOver) now = own.advance();
    setPlayed((before) => before && { ...before, now });
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => advance(false), PACE_MS);
    return () => clearTimeout(timer);
  }, [played, isPlaying]);

  // Once it is graded nothing goes on behind.
  useEffect(() => {
    if (isTrying) return;
    setPlayed(null);
    stop();
  }, [isTrying]);

  const tryIt = () => {
    Keyboard.dismiss();
    setPlayed(null);
    // Always as a window: that is what is asked, and what is graded.
    trial.follow(new LiveProgram(code));
  };
  const watch = () => {
    Keyboard.dismiss();
    stop();
    player.current = createPlay(code, asked.example);
    setPlayed({ code, turn: (played?.turn ?? 0) + 1, now: player.current.state() });
    if (reduced) advance(true);
  };

  const now = played?.now;
  // They are of the program as it was then.
  const ownPlay = played?.code === code ? now : undefined;
  const ownError = run?.code === code ? run.error : ownPlay?.failure;
  const problem = now ? now.failure : run?.error;
  const { steps } = asked.example;
  const total = steps.length;
  /** The step that failed was something to do; what has to be seen is told by its failure. */
  const isDone = now?.step !== undefined && "send" in steps[now.step - 1]!;

  return (
    <View>
      <ProgramGoal asked={asked} marks={ownPlay?.marks ?? failedMarks(failure)} />
      <ProgramEditor value={code} onChange={onChange} disabled={disabled} failure={failure ?? ownError} maxLength={PROGRAM_MAX_CHARS} />
      {isTrying ? (
        <View ref={part} collapsable={false} style={styles.trial}>
          <View style={styles.buttons}>
            <Pressable3D
              label="Probar"
              variant="secondary"
              onPress={tryIt}
              disabled={!isProgramReady(code)}
              style={styles.button}
              accessibilityHint="Abre tu ventana para que la uses, sin corregir"
            />
            <Pressable3D
              label={isPlaying ? "Ir al final" : "Ver los pasos"}
              variant="secondary"
              onPress={isPlaying ? () => advance(true) : watch}
              disabled={!isProgramReady(code)}
              style={styles.button}
              accessibilityHint={isPlaying ? "Hace juntos los pasos que faltan" : "Hace en tu ventana los pasos del ejemplo, de a uno"}
            />
          </View>
          {now && !problem ? (
            <View accessibilityLiveRegion="polite" style={styles.said}>
              <Text style={[styles.step, now.isOver && styles.right]}>
                {now.isOver ? "✓ El ejemplo salió bien" : now.step ? `Paso ${now.step} de ${total}` : "Se abre tu ventana"}
              </Text>
              <Text style={styles.sentence}>
                {now.isOver ? "Al corregir puede haber más casos." : `${now.sentence ?? ""}${now.marks.at(-1) === "right" ? " ✓" : ""}`}
              </Text>
            </View>
          ) : null}
          <View role="alert" accessibilityLiveRegion="assertive">
            {problem ? (
              <ProgramBlocks
                tone="danger"
                blocks={[
                  ...(now?.step ? [{ title: `✗ Paso ${now.step} de ${total}`, ...(isDone && { text: `${now.sentence}.` }) }] : []),
                  // The step has just been told.
                  ...failureBlocks("message" in problem ? { line: problem.line, message: problem.message } : problem)
                ]}
              />
            ) : null}
          </View>
          {now && (now.view.open || now.step) ? (
            <WindowFrame title={now.view.title}>
              <PlayedWindow key={played!.turn} play={now} />
            </WindowFrame>
          ) : live ? (
            <WindowFrame title={run?.title}>
              <ProgramWindow key={live.id} live={live} onRun={trial.listen(live)} />
            </WindowFrame>
          ) : null}
          <View accessibilityLiveRegion="polite">
            {run && run.output.length > 0 ? (
              <ProgramBlocks blocks={[{ title: "Tu programa mostró", lines: shownLines(run.output) }]} />
            ) : null}
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  trial: { marginTop: spacing.md, marginBottom: spacing.lg },
  buttons: { flexDirection: "row", gap: spacing.sm },
  button: { flex: 1 },
  // As tall with one line as with two, so the window stays where it is.
  said: { marginTop: spacing.md, minHeight: typography.caption.lineHeight + typography.body.lineHeight * 2 },
  step: { ...typography.caption, color: colors.accent },
  right: { color: colors.success },
  sentence: { ...typography.body, color: colors.text }
});
