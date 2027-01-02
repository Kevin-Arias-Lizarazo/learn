import React, { useContext, useEffect, useMemo, useRef } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Blocks } from "@learn/shared";
import { askDelete, blockOfLine, blocksIn, make, noticesOf, nudge, select, travel } from "../../../studio/bench";
import { colors, radii, spacing, typography } from "../../../theme";
import { WritingContext } from "../../WritingScroll";
import { focusOn } from "../focusOn";
import { BlockGroup, type BlockHost } from "./BlockView";
import type { BenchView } from "./useBench";

interface Props {
  view: BenchView;
  /** Where the program stopped, if it is this one. */
  failure?: { line: number; message: string };
}

/** The program as blocks, one inside the other, with what it lacks above. */
export function BlocksProgram({ view, failure }: Props) {
  const { bench, goal } = view;
  const { now } = bench.history;
  const writing = useContext(WritingContext);
  const nodes = useRef(new Map<string, React.ComponentRef<typeof View>>()).current;
  const latest = useRef({ view, writing });
  latest.current = { view, writing };

  const blocks = useMemo(() => blocksIn(bench), [now.text, now.scripts]);
  const notices = useMemo(() => noticesOf(bench), [now.text, now.scripts]);
  const stopped = useMemo(() => {
    const path = failure && blockOfLine(blocks, failure.line);
    return path === undefined ? undefined : { path, message: failure!.message };
  }, [blocks, failure]);

  const host = useRef<BlockHost>({
    hold: (path, node) => {
      if (node) nodes.set(path, node);
      else nodes.delete(path);
    },
    choose: (path) => {
      const { latest: read, set } = latest.current.view;
      const bench = read();
      set(select(bench, bench.history.now.selected === path ? undefined : path));
    },
    openValue: (path, slot) => {
      const { latest: read, set, setSheet } = latest.current.view;
      set(select(read(), path));
      setSheet({ kind: "value", path, slot });
    },
    openScript: (path) => {
      const { latest: read, set, setSheet } = latest.current.view;
      set(select(read(), path));
      setSheet({ kind: "script", path });
    },
    onKey: (path, event) => {
      const { latest: read, set, done } = latest.current.view;
      const { key, altKey } = event;
      const isCommand = event.ctrlKey || event.metaKey;
      const letter = key.toLowerCase();
      const bench = read();
      const act = (work: () => void) => {
        event.preventDefault();
        work();
      };
      if (isCommand) {
        if (letter === "z" || letter === "y") act(() => done(travel(bench, letter === "y" || event.shiftKey ? "redo" : "undo"), true));
        return;
      }
      if (key === "ArrowDown" || key === "ArrowUp") {
        const by = key === "ArrowDown" ? 1 : -1;
        if (altKey) return act(() => done(nudge(select(bench, path), by) ?? bench, true));
        const all = Blocks.allBlocks(blocksIn(bench)).filter((one) => one.kind !== "blank" && one.within === undefined);
        const next = all[all.findIndex((one) => one.path === path) + by];
        return act(() => next && done(select(bench, next.path), true));
      }
      if (altKey) return;
      if (key === "Delete") {
        const next = askDelete(select(bench, path));
        // The question takes the focus.
        return act(() => (next.asking ? set(next) : done(next, true)));
      }
      if (letter === "d") return act(() => done(make(bench, Blocks.duplicate(bench.history.now, path), "Duplicado."), true));
      if (key === "Escape") act(() => set(select(bench, undefined)));
    }
  }).current;

  useEffect(() => {
    if (!goal) return;
    // When what is new is drawn and the sheet is gone.
    const timer = setTimeout(() => {
      const node = nodes.get(goal.path);
      const { writing } = latest.current;
      if (!node) return;
      if (goal.isFocus) focusOn(node);
      writing?.follow({ editor: node, top: 0, height: 44 });
      writing?.follow(null);
    }, 60);
    return () => clearTimeout(timer);
  }, [goal, nodes]);

  return (
    <View style={styles.box}>
      {notices.map(({ text, action, solve }) => (
        <View key={action} style={styles.notice}>
          <Text style={styles.noticeText}>{text}</Text>
          <Pressable
            onPress={() => view.set(solve(view.latest()))}
            focusable
            accessibilityRole="button"
            accessibilityLabel={action}
            style={({ pressed }) => [styles.solve, pressed && styles.pressed]}
          >
            <Text style={styles.solveText}>{action}</Text>
          </Pressable>
        </View>
      ))}
      {blocks.every(({ kind }) => kind === "blank") ? (
        <Text style={styles.hint}>Acá va tu programa. Tocá «Agregar al final» para elegir un bloque.</Text>
      ) : (
        <BlockGroup blocks={blocks} isMain chosen={now.selected} stopped={stopped} host={host} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.sm },
  hint: { ...typography.body, color: colors.textMuted },
  notice: { gap: spacing.sm, padding: spacing.md, borderRadius: radii.md, backgroundColor: colors.warning },
  noticeText: { ...typography.caption, color: "#241800" },
  solve: { alignSelf: "flex-start", minHeight: 44, justifyContent: "center", paddingHorizontal: spacing.md, borderRadius: radii.md, backgroundColor: colors.surfaceRaised },
  pressed: { backgroundColor: colors.surfacePressed },
  solveText: { ...typography.bodyStrong, color: colors.text }
});
