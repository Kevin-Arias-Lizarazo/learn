import React, { useContext, useEffect, useRef, useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TextInput, View, type TextStyle } from "react-native";
import type { ClientExercise, ProgramFailure, RunResponse } from "@learn/shared";
import { api, ApiError } from "../../api";
import {
  failureBlocks,
  INDENT,
  insertAt,
  lineAt,
  markedLine,
  MIN_LINES,
  shownLines,
  tabLeaves,
  textAfterTyping,
  wordRules,
  type Selection
} from "../../logic/codeEditor";
import { CODE_CHAR_RATIO } from "../../logic/codeLayout";
import { isAnswerComplete } from "../../logic/completeness";
import type { Answer } from "../../logic/types";
import { colors, radii, spacing, typography } from "../../theme";
import { CodeLines } from "../CodeLines";
import { Pressable3D } from "../kit/Pressable3D";
import { WritingContext } from "../WritingScroll";
import { ProgramBlocks } from "./ProgramFeedback";

type WriteExercise = Extract<ClientExercise, { kind: "write_code" }>;

interface Props {
  exercise: WriteExercise;
  answer: Answer | null;
  onChange: (answer: Answer) => void;
  disabled: boolean;
  canRun: boolean;
  failure?: ProgramFailure;
}

const LINE = typography.code.lineHeight;
const CHAR = typography.code.fontSize * CODE_CHAR_RATIO;
const PAD = spacing.md;
const isWeb = Platform.OS === "web";
/** The field is as wide as its longest line; this only stops the browser from cutting it. */
const webInput = { whiteSpace: "pre", overflow: "hidden", outlineStyle: "none" } as unknown as TextStyle;

/** A small editor for a program, with what it has to do and a button to try it. */
export function WriteCodeExercise({ exercise, answer, onChange, disabled, canRun, failure }: Props) {
  const { example } = exercise;
  const value = answer?.kind === "write_code" ? answer.code : "";
  const writing = useContext(WritingContext);
  const editor = useRef<React.ComponentRef<typeof View>>(null);
  const input = useRef<React.ComponentRef<typeof TextInput>>(null);
  const sideways = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const sidewaysAt = useRef(0);
  /** The text as it is now, also between two keys that come together. */
  const text = useRef(value);
  text.current = value;
  /** Unknown until the field is used: the keys write at the end. */
  const selection = useRef<Selection | null>(null);
  const cursor = () => selection.current ?? { start: text.current.length, end: text.current.length };
  const afterEscape = useRef(false);
  const [moved, setMoved] = useState<Selection | undefined>();
  const [focused, setFocused] = useState(false);
  const [width, setWidth] = useState(0);
  const [running, setRunning] = useState(false);
  const [run, setRun] = useState<RunResponse | null>(null);
  const [runError, setRunError] = useState<string | null>(null);
  const [marked, setMarked] = useState<number | undefined>();

  const lines = value.split("\n");
  const shown = Math.max(MIN_LINES, lines.length);
  const textWidth = Math.max(width, Math.ceil((Math.max(...lines.map((line) => line.length)) + 2) * CHAR) + PAD * 2);
  const mark = markedLine(failure) ?? marked;

  /** Keeps the cursor in sight, down and sideways. */
  const followCursor = () => {
    if (!editor.current) return;
    const { line, column } = lineAt(text.current, cursor().end);
    writing?.follow({ editor: editor.current, top: PAD + (line - 1) * LINE, height: LINE });
    const x = PAD + column * CHAR;
    const from = sidewaysAt.current;
    if (width > 0 && (x < from + PAD || x > from + width - PAD * 2)) {
      sideways.current?.scrollTo({ x: Math.max(0, x - (x < from + PAD ? PAD * 3 : width - PAD * 3)), animated: false });
    }
  };

  const change = (next: string, moveTo?: number) => {
    const fromEnd = text.current.length - cursor().end;
    const at = moveTo ?? Math.max(0, next.length - fromEnd);
    text.current = next;
    selection.current = { start: at, end: at };
    // Without a new place the cursor is left alone, or it would be stuck there.
    setMoved(moveTo === undefined ? undefined : { start: at, end: at });
    setMarked(undefined);
    onChange({ kind: "write_code", code: next });
  };

  const insert = (piece: string) => {
    const next = insertAt(text.current, cursor(), piece);
    change(next.text, next.cursor);
    input.current?.focus();
  };
  const insertRef = useRef(insert);
  insertRef.current = insert;

  const setOnKey = writing?.setOnKey;
  useEffect(() => {
    if (disabled || !setOnKey) return;
    setOnKey((piece) => insertRef.current(piece));
    return () => setOnKey(null);
  }, [disabled, setOnKey]);

  const forget = writing?.follow;
  useEffect(() => () => forget?.(null), [forget]);

  // The field grew or the cursor was moved by a key.
  useEffect(() => {
    if (focused) followCursor();
  }, [value, focused]);

  const pressKey = (event: { nativeEvent: { key: string; shiftKey?: boolean }; preventDefault: () => void }) => {
    const { key, shiftKey = false } = event.nativeEvent;
    if (key === "Tab" && !tabLeaves({ afterEscape: afterEscape.current, shift: shiftKey })) {
      event.preventDefault();
      insert(INDENT);
    }
    afterEscape.current = key === "Escape";
  };

  const tryIt = async () => {
    setRunning(true);
    setRunError(null);
    try {
      const result = await api.runProgram(exercise.id, text.current);
      setRun(result);
      setMarked(result.error?.line);
    } catch (error) {
      setRun(null);
      setMarked(undefined);
      setRunError(
        error instanceof ApiError && error.status === 403
          ? "Esta fase está bloqueada. Completá la fase anterior para desbloquearla."
          : "No se pudo probar. Revisá la conexión y probá de nuevo."
      );
    } finally {
      setRunning(false);
    }
  };

  return (
    <View>
      <View style={styles.goal}>
        {example.inputs.length > 0 ? (
          <View>
            <Text style={styles.label}>Con estos datos</Text>
            <CodeLines lines={example.inputs} color={colors.text} />
          </View>
        ) : null}
        <View>
          <Text style={styles.label}>Tiene que mostrar</Text>
          <CodeLines lines={shownLines(example.output)} color={colors.text} />
        </View>
        {wordRules(exercise).map((rule) => (
          <Text key={rule} style={styles.wordRule}>
            {rule}
          </Text>
        ))}
      </View>

      <View style={[styles.editor, focused && styles.editorFocused]}>
        <View style={styles.numbers} aria-hidden importantForAccessibility="no-hide-descendants">
          {Array.from({ length: shown }, (_, index) => (
            <Text key={index} style={[styles.number, mark === index + 1 && styles.numberMarked]}>
              {index < lines.length ? index + 1 : " "}
            </Text>
          ))}
        </View>
        <ScrollView
          ref={sideways}
          horizontal
          style={styles.sideways}
          keyboardShouldPersistTaps="always"
          scrollEventThrottle={16}
          onScroll={(event) => {
            sidewaysAt.current = event.nativeEvent.contentOffset.x;
          }}
          onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        >
          <View ref={editor} collapsable={false} style={{ width: textWidth, height: shown * LINE + PAD * 2 }}>
            {mark ? <View style={[styles.mark, { top: PAD + (mark - 1) * LINE }]} /> : null}
            <TextInput
              ref={input}
              style={[styles.input, isWeb && webInput]}
              multiline
              scrollEnabled={false}
              editable={!disabled}
              value={value}
              selection={moved}
              onChangeText={(next) => {
                const typed = textAfterTyping(text.current, next, cursor());
                change(typed.text, typed.cursor);
              }}
              onSelectionChange={(event) => {
                selection.current = event.nativeEvent.selection;
                if (moved) setMoved(undefined);
                if (focused) followCursor();
              }}
              onKeyPress={isWeb ? (event) => pressKey(event as unknown as Parameters<typeof pressKey>[0]) : undefined}
              onFocus={() => {
                afterEscape.current = false;
                setFocused(true);
              }}
              onBlur={() => {
                setFocused(false);
                writing?.follow(null);
              }}
              autoCorrect={false}
              autoCapitalize="none"
              autoComplete="off"
              spellCheck={false}
              smartInsertDelete={false}
              underlineColorAndroid="transparent"
              placeholder="Escribí acá tu programa"
              placeholderTextColor={colors.textDim}
              accessibilityLabel="Tu programa"
              accessibilityHint="Editor de varias líneas"
            />
          </View>
        </ScrollView>
      </View>
      {isWeb && !disabled ? (
        <Text style={styles.help}>Tab agrega sangría. Para salir del editor, Escape y después Tab.</Text>
      ) : null}

      {canRun && !disabled ? (
        <View style={styles.tryIt}>
          <Pressable3D
            label={running ? "Probando…" : "Probar"}
            variant="secondary"
            onPress={() => void tryIt()}
            disabled={running || !isAnswerComplete(exercise, answer)}
            accessibilityHint="Muestra qué hace tu programa, sin corregirlo"
          />
          <View accessibilityLiveRegion="polite">
            {runError ? <Text style={styles.runError}>{runError}</Text> : null}
            {run ? (
              <ProgramBlocks
                blocks={[
                  ...(run.error ? failureBlocks(run.error) : []),
                  ...(run.output.length > 0 || !run.error
                    ? [{ title: "Tu programa mostró", lines: shownLines(run.output) }]
                    : [])
                ]}
              />
            ) : null}
          </View>
        </View>
      ) : null}
    </View>
  );
}

const codeText: TextStyle = {
  ...typography.code,
  fontFamily: Platform.select({ ios: "Menlo", default: "monospace" }),
  includeFontPadding: false
};

const styles = StyleSheet.create({
  goal: {
    backgroundColor: colors.bgGlow,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm
  },
  label: { ...typography.caption, color: colors.textMuted },
  wordRule: { ...typography.bodyStrong, color: colors.accent },
  editor: {
    flexDirection: "row",
    backgroundColor: colors.surfaceRaised,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden"
  },
  editorFocused: { borderColor: colors.accent },
  numbers: {
    paddingVertical: PAD,
    backgroundColor: colors.surface,
    borderRightWidth: 1,
    borderRightColor: colors.borderSoft
  },
  number: {
    ...codeText,
    height: LINE,
    minWidth: 30,
    paddingHorizontal: spacing.xs,
    textAlign: "right",
    color: colors.textDim
  },
  numberMarked: { backgroundColor: colors.danger, color: colors.bg },
  sideways: { flex: 1 },
  mark: { position: "absolute", left: 0, right: 0, height: LINE, backgroundColor: colors.dangerSoft },
  input: {
    ...codeText,
    flex: 1,
    // Over the mark of the line, which would hide the text on the web.
    position: "relative",
    zIndex: 1,
    margin: 0,
    paddingVertical: PAD,
    paddingHorizontal: PAD,
    textAlignVertical: "top",
    color: colors.text
  },
  help: { ...typography.caption, color: colors.textDim, marginTop: spacing.xs },
  tryIt: { marginTop: spacing.md },
  runError: { ...typography.caption, color: colors.warning, marginTop: spacing.sm }
});
