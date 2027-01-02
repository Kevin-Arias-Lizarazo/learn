import React, { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Blocks } from "@learn/shared";
import { askDelete, belowChosen, chosenBlock, deleteNow, insideOf, make, nudge, type Bench } from "../../../studio/bench";
import { colors, radii, spacing, typography } from "../../../theme";
import { focusOn } from "../focusOn";
import type { BenchView } from "./useBench";

interface ToolProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  isStrong?: boolean;
  isOpen?: boolean;
  ref?: React.Ref<React.ComponentRef<typeof View>>;
}

function Tool({ label, onPress, disabled = false, isStrong = false, isOpen, ref }: ToolProps) {
  return (
    <Pressable
      ref={ref}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, ...(isOpen !== undefined && { expanded: isOpen }) }}
      aria-expanded={isOpen}
      style={({ pressed }) => [styles.tool, isStrong && styles.strong, pressed && styles.pressed, disabled && styles.disabled]}
    >
      <Text style={styles.toolText}>{label}</Text>
    </Pressable>
  );
}

/** What can be done with the chosen block, always in sight, and how the last thing went. */
export function BlocksBar({ view }: { view: BenchView }) {
  const { bench, done, set, setSheet } = view;
  const { said, asking } = bench;
  const block = chosenBlock(bench);
  const path = block?.path;
  const stay = useRef<React.ComponentRef<typeof View>>(null);
  /** The block whose other tools are seen. */
  const [more, setMore] = useState<string | undefined>();
  useEffect(() => {
    if (asking) focusOn(stay.current);
  }, [asking]);

  const change = (work: (now: Blocks.Edition, path: string) => Blocks.Edition, text: string) => {
    const now = view.latest();
    done(make(now, work(now.history.now, path!), text));
  };
  const add = (place: Blocks.Place, title: string) => setSheet({ kind: "add", place, title });
  const move = (by: 1 | -1) => {
    const next = nudge(view.latest(), by);
    if (next) done(next);
  };

  let tools: React.ReactNode;
  if (asking) {
    tools = (
      <>
        <Text role="alert" accessibilityLiveRegion="assertive" style={styles.question}>
          {asking}
        </Text>
        <View style={styles.row}>
          <Tool ref={stay} label="Dejarlo" onPress={() => done({ history: bench.history, said: { text: "Quedó como estaba.", isProblem: false } }, true)} />
          <Tool label="Borrar igual" onPress={() => done(deleteNow(bench), true)} />
        </View>
      </>
    );
  } else if (!block) {
    tools = (
      <View style={styles.row}>
        <Text style={styles.hint}>Tocá un bloque para cambiarlo.</Text>
        <Tool isStrong label="Agregar al final" onPress={() => add(belowChosen(bench), "Agregar al final")} />
      </View>
    );
  } else {
    const inside = insideOf(bench, 0);
    const otherwise = insideOf(bench, 1);
    const isMore = more === path;
    tools = (
      <>
        <View style={styles.row}>
          <Tool label="Subir" onPress={() => move(-1)} disabled={!nudge(bench, -1)} />
          <Tool label="Bajar" onPress={() => move(1)} disabled={!nudge(bench, 1)} />
          <Tool label="Duplicar" onPress={() => change(Blocks.duplicate, "Duplicado.")} />
          <Tool label="Borrar" onPress={() => done(askDelete(view.latest()))} />
        </View>
        <View style={styles.row}>
          <Tool isStrong label="Agregar abajo" onPress={() => add(belowChosen(bench), "Agregar abajo")} />
          {inside ? <Tool isStrong label="Agregar adentro" onPress={() => add(inside, "Agregar adentro")} /> : null}
          {otherwise ? <Tool isStrong label="Agregar en SI NO" onPress={() => add(otherwise, "Agregar en SI NO")} /> : null}
          <Tool label="Más" isOpen={isMore} onPress={() => setMore(isMore ? undefined : path)} />
        </View>
        {isMore ? <MoreTools block={block} change={change} /> : null}
      </>
    );
  }
  return (
    <View style={styles.bar}>
      <Said said={said} onClose={() => set({ history: bench.history })} />
      {tools}
    </View>
  );
}

function Said({ said, onClose }: { said: Bench["said"]; onClose: () => void }) {
  return (
    <View role="status" accessibilityLiveRegion="polite">
      {said ? (
        <View style={styles.said}>
          <Text style={[styles.saidText, said.isProblem && styles.problem]}>{said.text}</Text>
          <Pressable onPress={onClose} focusable accessibilityRole="button" accessibilityLabel="Cerrar el aviso" style={styles.close}>
            <Text style={styles.closeText}>×</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

interface MoreProps {
  block: Blocks.Block;
  change: (work: (now: Blocks.Edition, path: string) => Blocks.Edition, text: string) => void;
}

/** What only some blocks can do. */
function MoreTools({ block, change }: MoreProps) {
  const { kind, grows, growsUses, bodies, pinned } = block;
  return (
    <View style={styles.row}>
      {grows ? <Tool label="Agregarle un dato" onPress={() => change((now, path) => Blocks.grow(now, path), "Listo.")} /> : null}
      {growsUses ? <Tool label="Nombrar en USA" onPress={() => change(Blocks.growUses, "Listo.")} /> : null}
      {kind === "if" ? <Tool label={bodies.length > 1 ? "Sacar SI NO" : "Poner SI NO"} onPress={() => change(Blocks.otherwise, "Listo.")} /> : null}
      {pinned ? <Tool label="Ver como bloques" onPress={() => change(Blocks.toBlocks, "Lo que se puede leer ahora son bloques.")} /> : null}
      {["script", "comment", "logic"].includes(kind) ? null : (
        <Tool label="Ver como texto" onPress={() => change(Blocks.toScript, "Ahora es un script: su texto no cambió.")} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border
  },
  row: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: spacing.xs },
  tool: {
    flexGrow: 1,
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.sm,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceRaised
  },
  strong: { borderColor: colors.accent },
  pressed: { backgroundColor: colors.surfacePressed },
  disabled: { opacity: 0.45 },
  toolText: { ...typography.caption, color: colors.text },
  hint: { ...typography.caption, color: colors.textMuted, flexGrow: 1, flexShrink: 1 },
  question: { ...typography.caption, color: colors.text, padding: spacing.xs },
  said: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  saidText: { ...typography.caption, color: colors.textSoft, flex: 1, minWidth: 0 },
  problem: { color: colors.danger },
  close: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  closeText: { ...typography.subtitle, color: colors.textMuted }
});
