import React, { useMemo, useRef, useState, type ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from "react-native";
import { Blocks, PROGRAM_MAX_CHARS } from "@learn/shared";
import { addAt, blocksIn, catalogFor, choicesOf, make, pickedFor, scriptText, valuesFor, writeScript, writeSlot, type Bench } from "../../../studio/bench";
import { colors, radii, spacing, typography } from "../../../theme";
import { Fold } from "../../Fold";
import { Pressable3D } from "../../kit/Pressable3D";
import { Sheet } from "../../section/Sheet";
import { useCovered } from "../../WritingScroll";
import { FAMILY_PAINT, FamilyIcon, type Family } from "./family";
import type { BenchView } from "./useBench";

type Entry = Blocks.Entry;

/** What is open over the blocks: the ones to add, a value or the text of a script. */
export function BlocksSheets({ view }: { view: BenchView }) {
  const { sheet, setSheet, latest, done } = view;
  const close = () => setSheet(null);
  /** Closes with what was done; with a problem it stays, and says it. */
  const finish = (next: Bench): string | undefined => {
    if (next.said?.isProblem) return next.said.text;
    close();
    done(next, true);
    return undefined;
  };
  if (!sheet) return null;
  const title = sheet.kind === "add" ? sheet.title : sheet.kind === "value" ? "Cambiar el valor" : "Cambiar el script";
  return (
    <Sheet visible onClose={close} side="bottom" title={title}>
      <OverKeyboard>
        {sheet.kind === "add" ? (
          <AddBlock bench={latest()} place={sheet.place} onDone={finish} />
        ) : sheet.kind === "value" ? (
          <EditValue bench={latest()} path={sheet.path} slot={sheet.slot} onDone={finish} />
        ) : (
          <EditScript bench={latest()} path={sheet.path} onDone={finish} />
        )}
      </OverKeyboard>
    </Sheet>
  );
}

/** The keyboard never covers what is written in a sheet. */
function OverKeyboard({ children }: { children: ReactNode }) {
  const root = useRef<React.ComponentRef<typeof View>>(null);
  const { covered, measureCovered } = useCovered(root);
  return (
    <View ref={root} collapsable={false} onLayout={measureCovered} style={[styles.sheet, { paddingBottom: covered }]}>
      {children}
    </View>
  );
}

function Problem({ text }: { text?: string }) {
  return (
    <View role="alert" accessibilityLiveRegion="assertive">
      {text ? <Text style={styles.problem}>{text}</Text> : null}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Choosing a block
// ---------------------------------------------------------------------------

function AddBlock({ bench, place, onDone }: { bench: Bench; place: Blocks.Place; onDone: (next: Bench) => string | undefined }) {
  const [problem, setProblem] = useState<string | undefined>();
  const entries = useMemo(() => catalogFor(bench), [bench]);
  const values = useMemo(() => Blocks.catalogOf(bench.history.now).filter(({ id }) => !entries.some((entry) => entry.id === id)), [bench, entries]);
  return (
    <>
      <Problem text={problem} />
      <EntryPicker bench={bench} entries={entries} values={values} onPick={(entry) => setProblem(onDone(addAt(bench, entry, place)))} />
    </>
  );
}

interface PickerProps {
  bench: Bench;
  entries: readonly Entry[];
  /** The ones that only go in a value: they are not offered, but it is said where they are. */
  values?: readonly Entry[];
  onPick: (entry: Entry) => void;
}

function EntryPicker({ bench, entries, values = [], onPick }: PickerProps) {
  const { height } = useWindowDimensions();
  const [query, setQuery] = useState("");
  const families = useMemo(() => Blocks.FAMILIES.filter(({ id }) => entries.some((entry) => entry.family === id)), [entries]);
  const [family, setFamily] = useState<Family | undefined>(families[0]?.id);
  const looks = useMemo(() => Blocks.previewsOf(bench.history.now, entries), [bench, entries]);
  const isSearching = query.trim() !== "";
  const { found, note } = isSearching
    ? Blocks.searchEntries(entries, query)
    : { found: entries.filter((entry) => entry.family === family), note: undefined };
  const draw = (entry: Entry) => <EntryButton key={entry.id} entry={entry} seen={looks.get(entry.id)} onPress={() => onPick(entry)} />;
  const others = isSearching ? Blocks.searchEntries(values, query) : undefined;
  const hasOthers = others !== undefined && !others.note && others.found.length > 0;
  const hidden = isSearching ? [] : found.filter(({ isMore }) => isMore);
  return (
    <ScrollView style={[styles.scroll, { height: Math.round(height * 0.7) }]} contentContainerStyle={styles.list} keyboardShouldPersistTaps="handled">
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Buscar un bloque"
        placeholderTextColor={colors.textDim}
        accessibilityLabel="Buscar un bloque"
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        style={styles.input}
      />
      <View style={styles.families}>
        {families.map(({ id, name }) => {
          const isNow = !isSearching && id === family;
          return (
            <Pressable
              key={id}
              onPress={() => {
                setQuery("");
                setFamily(id);
              }}
              focusable
              accessibilityRole="button"
              accessibilityLabel={`Familia ${name}`}
              accessibilityState={{ selected: isNow }}
              aria-pressed={isNow}
              style={[styles.family, { backgroundColor: FAMILY_PAINT[id].fill }, isNow && styles.familyNow]}
            >
              <FamilyIcon family={id} />
              <Text style={styles.familyText}>{name}</Text>
            </Pressable>
          );
        })}
      </View>
      <View accessibilityLiveRegion="polite">
        {isSearching ? <Text style={styles.note}>{note ?? (found.length === 1 ? "1 bloque" : `${found.length} bloques`)}</Text> : null}
        {hasOthers ? <Text style={styles.note}>Hay otros que van adentro de un bloque: tocá un valor del programa para ponerlos.</Text> : null}
      </View>
      {found.filter((entry) => !hidden.includes(entry)).map(draw)}
      {hidden.length > 0 ? (
        <Fold title="Más bloques">
          <View style={styles.list}>{hidden.map(draw)}</View>
        </Fold>
      ) : null}
    </ScrollView>
  );
}

function EntryButton({ entry, seen, onPress }: { entry: Entry; seen?: Blocks.Block | Blocks.Value; onPress: () => void }) {
  const { name, family, needs } = entry;
  const says = !seen || entry.id === "script" ? "" : "bodies" in seen ? Blocks.nameOf(seen) : seen.parts.length > 0 ? Blocks.sentence(seen.parts) : seen.text;
  const { fill, edge } = FAMILY_PAINT[family];
  return (
    <Pressable
      onPress={onPress}
      focusable
      accessibilityRole="button"
      accessibilityLabel={says ? `${name}. ${says}` : name}
      accessibilityHint={needs ? `Necesita IMPORTAR ${needs}` : undefined}
      style={({ pressed }) => [styles.entry, { backgroundColor: fill, borderColor: edge }, pressed && styles.pressed]}
    >
      <FamilyIcon family={family} />
      <View style={styles.entryTexts}>
        <Text style={styles.entryName}>{name}</Text>
        {says && says !== name ? <Text style={styles.entrySays}>{says}</Text> : null}
        {needs ? <Text style={styles.entryNeeds}>{`Necesita IMPORTAR ${needs}`}</Text> : null}
      </View>
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// A value
// ---------------------------------------------------------------------------

interface EditValueProps {
  bench: Bench;
  path: string;
  slot: string;
  onDone: (next: Bench) => string | undefined;
}

function EditValue({ bench, path, slot: id, onDone }: EditValueProps) {
  const block = Blocks.blockAt(blocksIn(bench), path);
  const slot = Blocks.slotAt(block, id);
  const [draft, setDraft] = useState(slot?.value.text ?? "");
  const [problem, setProblem] = useState<string | undefined>();
  const [isPicking, setIsPicking] = useState(false);
  const entries = useMemo(() => valuesFor(bench, path, id), [bench, path, id]);
  if (!block || !slot) return null;
  const name = Blocks.slotNames(block).get(id) ?? "";
  const isBlock = slot.value.parts.length > 0;
  const choices = isBlock ? undefined : choicesOf(slot);
  const finish = (next: Bench) => setProblem(onDone(next));
  const save = () => finish(writeSlot(bench, path, id, draft));
  const { now } = bench.history;

  if (isPicking) {
    return (
      <>
        <Problem text={problem} />
        <EntryPicker bench={bench} entries={entries} onPick={(entry) => finish(pickedFor(bench, entry, path, id))} />
      </>
    );
  }
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.list} keyboardShouldPersistTaps="handled">
      <Text style={styles.note}>{name}</Text>
      {isBlock ? <Text style={styles.now}>{Blocks.sentence(slot.value.parts)}</Text> : null}
      {choices?.map((one) => (
        <Pressable
          key={one.value}
          onPress={() => finish(writeSlot(bench, path, id, one.value))}
          focusable
          accessibilityRole="radio"
          accessibilityLabel={one.name}
          accessibilityState={{ checked: one.isNow }}
          aria-checked={one.isNow}
          style={({ pressed }) => [styles.choice, one.isNow && styles.choiceNow, pressed && styles.choicePressed]}
        >
          <Text style={styles.choiceText}>{one.name}</Text>
        </Pressable>
      ))}
      {!isBlock && !choices ? (
        <>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            autoFocus
            selectTextOnFocus
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="done"
            submitBehavior="submit"
            onSubmitEditing={save}
            accessibilityLabel="Valor"
            accessibilityHint={name}
            style={styles.input}
          />
          <Problem text={problem} />
          <Pressable3D label="Guardar" onPress={save} />
        </>
      ) : (
        <Problem text={problem} />
      )}
      {entries.length > 0 ? (
        <Pressable3D label={isBlock ? "Poner un bloque alrededor" : "Poner un bloque"} variant="secondary" onPress={() => setIsPicking(true)} />
      ) : null}
      {slot.value.grows ? <Pressable3D label="Agregar uno más" variant="secondary" onPress={() => finish(make(bench, Blocks.grow(now, path, id), "Listo."))} /> : null}
      {isBlock && (slot.takes === "value" || slot.takes === "condition") ? (
        <Pressable3D label="Sacar el bloque" variant="secondary" onPress={() => finish(make(bench, Blocks.take(now, path, id), "Sacado."))} />
      ) : null}
      {slot.drop ? <Pressable3D label="Sacar este dato" variant="secondary" onPress={() => finish(make(bench, Blocks.drop(now, path, id), "Sacado."))} /> : null}
    </ScrollView>
  );
}

function EditScript({ bench, path, onDone }: Omit<EditValueProps, "slot">) {
  const block = Blocks.blockAt(blocksIn(bench), path);
  const [draft, setDraft] = useState(() => (block ? scriptText(block).text : ""));
  const [problem, setProblem] = useState<string | undefined>();
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.list} keyboardShouldPersistTaps="handled">
      <TextInput
        value={draft}
        onChangeText={setDraft}
        multiline
        autoFocus
        maxLength={PROGRAM_MAX_CHARS}
        autoCorrect={false}
        autoCapitalize="none"
        spellCheck={false}
        placeholder="Escribí pseudocódigo"
        placeholderTextColor={colors.textDim}
        accessibilityLabel="Pseudocódigo del script"
        style={[styles.input, styles.script]}
      />
      <Problem text={problem} />
      <Pressable3D label="Guardar" onPress={() => setProblem(onDone(writeScript(bench, path, draft)))} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sheet: { flexShrink: 1, minHeight: 0 },
  scroll: { flexGrow: 0, flexShrink: 1 },
  list: { gap: spacing.sm, paddingBottom: spacing.lg },
  input: {
    ...typography.body,
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.accent
  },
  script: { ...typography.code, fontFamily: "monospace", minHeight: 140, textAlignVertical: "top" },
  families: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  family: {
    flexGrow: 1,
    flexBasis: "30%",
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.xs,
    borderRadius: radii.sm,
    borderWidth: 2,
    borderColor: colors.transparent
  },
  familyNow: { borderColor: "#ffffff" },
  familyText: { ...typography.caption, fontSize: 12, lineHeight: 16, color: "#ffffff", textAlign: "center" },
  note: { ...typography.caption, color: colors.textMuted },
  now: { ...typography.bodyStrong, color: colors.text },
  problem: { ...typography.body, color: colors.danger },
  entry: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderBottomWidth: 3
  },
  pressed: { opacity: 0.8 },
  entryTexts: { flex: 1, minWidth: 0 },
  entryName: { ...typography.bodyStrong, fontSize: 15, lineHeight: 21, color: "#ffffff" },
  entrySays: { ...typography.caption, color: "#ffffff" },
  entryNeeds: { ...typography.caption, color: "#ffe3a3" },
  choice: {
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceRaised
  },
  choiceNow: { borderColor: colors.accent, borderWidth: 2 },
  choicePressed: { backgroundColor: colors.surfacePressed },
  choiceText: { ...typography.bodyStrong, color: colors.text }
});
