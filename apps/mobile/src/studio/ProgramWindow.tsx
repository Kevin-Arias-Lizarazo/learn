import React, { useContext, useEffect, useRef, useState } from "react";
import { AppState, Platform, ScrollView, StyleSheet, Text, View, type GestureResponderEvent, type ViewProps } from "react-native";
import type { ProgramSession, WindowEvent, WindowView } from "@learn/shared";
import { WritingContext } from "../components/WritingScroll";
import { PAINT, reachOf, sameRun, type RunState } from "./drawing";
import type { LiveProgram, Stage } from "./live";
import { INK, Piece, type PagePoint, type PieceHost, type PieceNodes } from "./Piece";
import { createTouches, isIn, keyOf, type Box, type Target } from "./touches";

interface Props {
  live: LiveProgram;
  /** What the program says besides its pieces, each time it changes. */
  onRun: (run: RunState) => void;
}

const isWeb = Platform.OS === "web";
const PAD = 16;
const CLOSED: WindowView = { id: "", open: false, title: "", pieces: [] };

/** The fingers that an event is about; a mouse is always the same one. */
const fingersOf = ({ changedTouches, pageX, pageY }: GestureResponderEvent["nativeEvent"]) =>
  changedTouches?.length
    ? changedTouches.map((one) => ({ pageX: one.pageX, pageY: one.pageY, finger: Number(one.identifier) }))
    : [{ pageX, pageY, finger: 0 }];

/** Where something is on the screen, now. */
export const boxOf = (node: unknown): Box => (node as { getBoundingClientRect: () => Box }).getBoundingClientRect();

/**
 * The window of a program: it draws its view and says what happens to it. The
 * program starts when this is shown and waits when it goes, so it can go on in
 * another place; each program needs its own `key`. What the learner wrote is only ever a text.
 */
export function ProgramWindow({ live, onRun }: Props) {
  const writing = useContext(WritingContext);
  const area = useRef<React.ComponentRef<typeof View>>(null);
  const scroller = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const content = useRef<React.ComponentRef<typeof View>>(null);
  const session = useRef<ProgramSession | null>(null);
  const size = useRef<{ width: number; height: number } | null>(null);
  const field = useRef<string | undefined>(undefined);
  const told = useRef<RunState | null>(null);
  const [view, setView] = useState<WindowView>(live.session?.view ?? CLOSED);
  const [pressed, setPressed] = useState<readonly string[]>([]);
  /** The last touch that was asked about: it is told again when it starts. */
  const asked = useRef<unknown>(undefined);
  const [reach, setReach] = useState(0);
  const latest = useRef({ onRun, writing });
  latest.current = { onRun, writing };

  /** Everything that lasts as long as the program. */
  const own = useRef<ReturnType<typeof setUp> | null>(null);
  own.current ??= setUp();
  const { nodes, host, touches, send, start, leave, place, showField, measureReach } = own.current;

  function setUp() {
    const nodes = new Map<string, PieceNodes>();
    const now = () => session.current?.view ?? CLOSED;
    /** From the corner of the window, also when it is scrolled. */
    const inside = (node: unknown): Box => {
      const [box, corner] = [boxOf(node), boxOf(content.current)];
      return { left: box.left - corner.left, top: box.top - corner.top, width: box.width, height: box.height };
    };
    const seen = (id: string) => {
      const box = nodes.get(id)?.box;
      return box && content.current && !now().pieces.find((one) => one.id === id)?.hidden ? inside(box) : undefined;
    };
    const place = ({ pageX, pageY }: PagePoint) => {
      const { left, top } = boxOf(content.current);
      return { x: pageX - left, y: pageY - top };
    };
    const show = () => {
      const { view, output, error } = session.current!;
      setView(view);
      const run = { title: view.title, output, error };
      if (told.current && sameRun(told.current, run)) return;
      told.current = run;
      latest.current.onRun(run);
    };
    const send = (event: WindowEvent) => {
      if (!session.current) return;
      session.current.send(event);
      show();
    };
    const touches = createTouches({
      window: () => now().id,
      pieces: () =>
        // Those that were moved are over the others.
        [...now().pieces]
          .sort((a, b) => Number(a.x !== undefined) - Number(b.x !== undefined))
          .flatMap(({ id, type }): Target[] => {
            const box = seen(id);
            const input = nodes.get(id)?.field;
            return box ? [{ id, type, box, ...(input && { field: inside(input) }) }] : [];
          }),
      send,
      now: Date.now
    });
    /** The keyboard, or the end of the window, may hide what is being written. */
    const showField = () => {
      const node = field.current === undefined ? null : nodes.get(field.current)?.box;
      if (!node || !area.current || !content.current) return;
      const [box, frame] = [boxOf(node), boxOf(area.current)];
      const under = box.top + box.height + PAD - frame.top - frame.height;
      const move = box.top < frame.top ? box.top - frame.top - PAD : Math.max(0, under);
      if (move !== 0) {
        const from = frame.top - boxOf(content.current).top;
        scroller.current?.scrollTo({ y: Math.max(0, from + move), animated: false });
      }
      latest.current.writing?.follow({ editor: node, top: 0, height: box.height });
    };
    const host: PieceHost = {
      nodes: (id) => {
        if (!nodes.has(id)) nodes.set(id, {});
        return nodes.get(id)!;
      },
      over: (id, at) => touches.over(id, place(at)),
      press: (id, at) => touches.press(id, at && place(at)),
      write: (id, value) => send({ type: "write", piece: id, value }),
      focus: (id) => {
        field.current = id;
        if (id === undefined) latest.current.writing?.follow(null);
        else showField();
      }
    };
    const measureReach = () => {
      const lowest = reachOf(now().pieces, (id) => seen(id)?.height);
      setReach(lowest && Math.ceil(lowest) + PAD);
    };
    const stage: Stage = {
      size: (id) => {
        if (id !== undefined) return seen(id);
        // Without the bar that scrolls it.
        return size.current && content.current ? { ...size.current, width: boxOf(content.current).width } : undefined;
      },
      position: (id) => {
        const box = seen(id);
        return box && { x: box.left, y: box.top };
      }
    };
    const start = () => {
      live.enter(stage);
      session.current = live.session!;
      show();
      // For the keys, on the web.
      if (isWeb) (area.current as unknown as HTMLElement).focus({ preventScroll: true });
    };
    const leave = () => {
      live.leave(stage);
      session.current = null;
      latest.current.writing?.follow(null);
    };
    return { nodes, host, touches, send, start, leave, place, showField, measureReach };
  }

  // The clock of the program waits while the app is in the background.
  useEffect(() => {
    let clock: ReturnType<typeof setInterval> | undefined;
    const follow = (state: string) => {
      clearInterval(clock);
      if (state !== "background" && state !== "inactive") clock = setInterval(() => send({ type: "second" }), 1_000);
    };
    follow(AppState.currentState ?? "active");
    const app = AppState.addEventListener("change", follow);
    return () => {
      clearInterval(clock);
      app.remove();
      leave();
    };
  }, [send, leave]);

  useEffect(() => {
    for (const id of nodes.keys()) if (!view.pieces.some((piece) => piece.id === id)) nodes.delete(id);
    if (session.current) measureReach();
  }, [view, nodes, measureReach]);

  const letGo = () => {
    touches.cancel();
    setPressed([]);
  };
  const startAll = (nativeEvent: GestureResponderEvent["nativeEvent"]) => {
    asked.current = nativeEvent;
    const isFinger = (nativeEvent as { type?: string }).type !== "mousedown";
    const frame = boxOf(area.current);
    // With a finger already here, those that touch another part of the screen also arrive.
    const own = fingersOf(nativeEvent).filter(({ pageX, pageY }) => isIn({ x: pageX, y: pageY }, frame));
    return own.map((one) => touches.start(place(one), isFinger, one.finger)).some(Boolean);
  };
  const liftAll = (nativeEvent: GestureResponderEvent["nativeEvent"]) => {
    for (const one of fingersOf(nativeEvent)) {
      const id = touches.end(place(one), one.finger);
      // The label of a field is also a way to it.
      if (id !== undefined) nodes.get(id)?.field?.focus();
    }
    setPressed(touches.holds());
  };
  const paint = view.colour && PAINT[view.colour];

  return (
    <View
      ref={area}
      role="group"
      accessibilityLabel={view.open ? `Ventana: ${view.title}` : "Ventana cerrada"}
      style={[windowStyles.area, paint && { backgroundColor: paint.fill }]}
      onLayout={({ nativeEvent }) => {
        const { width, height } = nativeEvent.layout;
        const before = size.current;
        if (width === 0 || height === 0 || (before?.width === width && before.height === height)) return;
        size.current = { width, height };
        if (!before) return start();
        send({ type: "resize" });
        showField();
      }}
      {...(isWeb && webArea(send, (at) => session.current && touches.over(session.current.view.id, place(at))))}
    >
      <ScrollView
        ref={scroller}
        style={windowStyles.scroll}
        contentContainerStyle={windowStyles.grow}
        nestedScrollEnabled
        keyboardShouldPersistTaps="handled"
      >
        <View
          ref={content}
          collapsable={false}
          onLayout={measureReach}
          style={[windowStyles.content, { minHeight: reach }]}
          onStartShouldSetResponderCapture={({ nativeEvent }) => startAll(nativeEvent)}
          // The answer says whether the views of the phone have to let go of the finger.
          onResponderGrant={() => {
            setPressed(touches.holds());
            return touches.holds().length > 0;
          }}
          // Nobody is asked about a second finger: it only starts.
          onResponderStart={({ nativeEvent }) => {
            if (nativeEvent !== asked.current) startAll(nativeEvent);
            setPressed(touches.holds());
          }}
          // Only from the window itself can a finger scroll.
          onResponderTerminationRequest={() => touches.holds().length === 0}
          onResponderMove={({ nativeEvent }) => {
            for (const one of fingersOf(nativeEvent)) touches.move(place(one), one.finger);
          }}
          // One of several; of the last one it is said below whether it was released or taken away.
          onResponderEnd={({ nativeEvent }) => {
            if (nativeEvent.touches.length > 0 && (nativeEvent as { type?: string }).type !== "touchcancel") liftAll(nativeEvent);
          }}
          onResponderRelease={({ nativeEvent }) => {
            liftAll(nativeEvent);
            letGo();
          }}
          onResponderTerminate={letGo}
        >
          {view.pieces.map((piece) => (
            <Piece key={piece.id} view={piece} ink={paint?.on} pressed={pressed.includes(piece.id)} host={host} />
          ))}
          {session.current && !view.open ? <Text style={windowStyles.closed}>La ventana está cerrada.</Text> : null}
        </View>
      </ScrollView>
    </View>
  );
}

interface WebKey {
  nativeEvent: KeyboardEvent;
  preventDefault: () => void;
}

/** What only a page has: the keyboard and a pointer that is not pressing. */
const webArea = (send: (event: WindowEvent) => void, over: (at: PagePoint) => void) =>
  ({
    tabIndex: 0,
    // Before the pieces: a field keeps its keys for itself.
    onKeyDownCapture: (event: WebKey) => {
      const { nativeEvent } = event;
      const target = nativeEvent.target as HTMLElement;
      const focus = target.tagName === "INPUT" ? "field" : target.getAttribute("role") === "button" ? "button" : "window";
      const pressed = keyOf(nativeEvent, focus);
      if (!pressed) return;
      if (pressed.taken) event.preventDefault();
      send({ type: "key", key: pressed.key });
    },
    onPointerEnter: ({ nativeEvent }: { nativeEvent: PagePoint & { pointerType: string } }) => {
      if (nativeEvent.pointerType !== "touch") over(nativeEvent);
    }
  }) as unknown as ViewProps;

/** A window that the program did not paint. */
export const WINDOW_FILL = "#f2f4fb";

export const windowStyles = StyleSheet.create({
  area: { flex: 1, backgroundColor: WINDOW_FILL, overflow: "hidden" },
  scroll: { flex: 1 },
  grow: { flexGrow: 1 },
  content: { flexGrow: 1, alignItems: "flex-start", gap: 12, padding: PAD },
  closed: { fontSize: 18, lineHeight: 27, color: INK }
});
