import React, { useEffect, useRef, useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, View, type ViewProps } from "react-native";
import { PAINT, reachOf } from "./drawing";
import { INK, Piece, type PieceHost, type PieceNodes } from "./Piece";
import type { Play } from "./play";
import { boxOf, WINDOW_FILL, windowStyles } from "./ProgramWindow";

const PAD = 16;
/** What is played is told in words beside it: nobody can touch it nor get lost in it. */
const untouched = (Platform.OS === "web"
  ? { ref: (node: HTMLElement | null) => void (node && (node.inert = true)) }
  : { pointerEvents: "none", importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true }) as unknown as ViewProps;

/** The window of a program while the steps of a scene are done in it, as wide as the scene says. */
export function PlayedWindow({ play: { view, piece, step, isPressed, width } }: { play: Play }) {
  const [frame, setFrame] = useState(0);
  const area = useRef<React.ComponentRef<typeof View>>(null);
  const content = useRef<React.ComponentRef<typeof View>>(null);
  const scroller = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const nodes = useRef(new Map<string, PieceNodes>()).current;
  const host = useRef<PieceHost>({
    nodes: (id) => {
      if (!nodes.has(id)) nodes.set(id, {});
      return nodes.get(id)!;
    },
    over: () => {},
    press: () => {},
    write: () => {},
    focus: () => {}
  }).current;
  const scale = frame > 0 ? Math.min(1, frame / width) : 1;
  const paint = view.colour && PAINT[view.colour];

  // The piece that the step is about has to be seen.
  useEffect(() => {
    const node = piece === undefined ? undefined : nodes.get(piece)?.box;
    if (!node || !area.current || !content.current) return;
    const [box, shown, all] = [boxOf(node), boxOf(area.current), boxOf(content.current)];
    if (box.height === 0 || (box.top >= shown.top && box.top + box.height <= shown.top + shown.height)) return;
    scroller.current?.scrollTo({ y: Math.max(0, (box.top - all.top) / scale - PAD), animated: false });
  }, [piece, step, frame, scale, nodes]);

  return (
    <View style={styles.frame} onLayout={({ nativeEvent }) => setFrame(nativeEvent.layout.width)}>
      <View
        ref={area}
        collapsable={false}
        style={[
          styles.window,
          paint && { backgroundColor: paint.fill },
          { width, height: `${100 / scale}%`, transform: [{ scale }], transformOrigin: "top left" },
          scale === 1 && styles.centered
        ]}
      >
        <ScrollView ref={scroller} style={windowStyles.scroll} contentContainerStyle={windowStyles.grow} nestedScrollEnabled>
          <View {...untouched} style={styles.fill}>
            <View
              ref={content}
              collapsable={false}
              style={[windowStyles.content, { minHeight: reachOf(view.pieces, () => 48) + PAD }]}
            >
              {view.pieces.map((one) => (
                <Piece key={one.id} view={one} ink={paint?.on} pressed={isPressed && one.id === piece} host={host} />
              ))}
              {view.open ? null : <Text style={[windowStyles.closed, { color: paint?.on ?? INK }]}>La ventana está cerrada.</Text>}
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { flex: 1, overflow: "hidden" },
  window: { flexShrink: 0, backgroundColor: WINDOW_FILL, overflow: "hidden" },
  fill: { flexGrow: 1 },
  centered: { alignSelf: "center" }
});
