import React, { memo, useRef } from "react";
import { Platform, Pressable, StyleSheet, Text, TextInput, View, type ViewProps, type ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";
import { MAX_PIECE_TEXT, type CanvasMark, type PieceView } from "@learn/shared";
import { PAINT, createStrokes, samePiece } from "./drawing";

/** Where something happened on the screen. */
export interface PagePoint {
  pageX: number;
  pageY: number;
}

export interface PieceNodes {
  box?: React.ComponentRef<typeof View> | null;
  field?: React.ComponentRef<typeof TextInput> | null;
}

/** What a piece says; the same object while the window is open. */
export interface PieceHost {
  nodes: (id: string) => PieceNodes;
  over: (id: string, at: PagePoint) => void;
  press: (id: string, at?: PagePoint) => void;
  write: (id: string, value: string) => void;
  focus: (id: string | undefined) => void;
}

interface Props {
  view: PieceView;
  /** Colour of what is written over the window, when the program painted it. */
  ink?: string;
  pressed: boolean;
  host: PieceHost;
}

const isWeb = Platform.OS === "web";
/** A finger over a piece is for the piece, not to scroll the page. */
const webPiece = { touchAction: "none", userSelect: "none", cursor: "inherit" } as unknown as ViewStyle;

interface WebPointer extends PagePoint {
  pointerType: string;
  target: { tagName?: string };
}

/** What only a page tells: the pointer over a piece and a click in its field. */
const webEvents = ({ over, press }: PieceHost, id: string, isField: boolean) =>
  ({
    onPointerEnter: ({ nativeEvent }: { nativeEvent: WebPointer }) => {
      if (nativeEvent.pointerType !== "touch") over(id, nativeEvent);
    },
    ...(isField && {
      onClick: ({ nativeEvent }: { nativeEvent: WebPointer }) => {
        if (nativeEvent.target.tagName === "INPUT") press(id, nativeEvent);
      }
    })
  }) as unknown as ViewProps;

/** One piece of a window. It is only drawn again when its data changes. */
export const Piece = memo(
  function Piece({ view, ink, pressed, host }: Props) {
    const { id, type, text, x, y, width, height, hidden, colour } = view;
    const paint = colour && PAINT[colour];
    return (
      <View
        ref={(node) => {
          host.nodes(id).box = node;
        }}
        collapsable={false}
        {...(isWeb && webEvents(host, id, type === "campo"))}
        {...(type === "lienzo" && { accessible: true, accessibilityRole: "image", accessibilityLabel: text || "Lienzo" })}
        style={[
          styles.piece,
          isWeb && webPiece,
          styles[type],
          type === "boton" && pressed && styles.pressed,
          paint && (type === "boton" || type === "lienzo") && { backgroundColor: paint.fill },
          // White over a clear window would not be seen.
          colour === "blanco" && (type === "texto" || type === "dibujo") && { backgroundColor: PAINT.negro.fill },
          x !== undefined && { position: "absolute", left: x, top: y, zIndex: 1 },
          width !== undefined && { width },
          height !== undefined && { height },
          hidden && styles.hidden
        ]}
      >
        {type === "texto" ? (
          <Text accessibilityLiveRegion="polite" style={[styles.text, { color: paint?.ink ?? ink ?? INK }]}>
            {text}
          </Text>
        ) : type === "dibujo" ? (
          <Text style={[styles.picture, { color: paint?.fill ?? ink ?? INK }]}>{text}</Text>
        ) : type === "boton" ? (
          // A finger is followed by the window; this is for the keyboard and the screen readers.
          <Pressable onPress={() => host.press(id)} focusable accessibilityRole="button" accessibilityLabel={text} style={styles.face}>
            <Text style={[styles.buttonText, paint && { color: paint.on }]}>{text}</Text>
          </Pressable>
        ) : type === "campo" ? (
          <>
            <Text aria-hidden importantForAccessibility="no" style={[styles.label, ink ? { color: ink } : null]}>
              {text}
            </Text>
            <TextInput
              ref={(node) => {
                host.nodes(id).field = node;
              }}
              value={view.value}
              maxLength={MAX_PIECE_TEXT}
              onChangeText={(value) => host.write(id, value)}
              onPress={isWeb ? undefined : ({ nativeEvent }) => host.press(id, nativeEvent)}
              onFocus={() => host.focus(id)}
              onBlur={() => host.focus(undefined)}
              autoComplete="off"
              autoCorrect={false}
              underlineColorAndroid="transparent"
              accessibilityLabel={text}
              style={[styles.input, paint && { borderColor: paint.fill }]}
            />
          </>
        ) : (
          <Drawing marks={view.marks ?? []} />
        )}
      </View>
    );
  },
  (a, b) => a.ink === b.ink && a.pressed === b.pressed && samePiece(a.view, b.view)
);

function Drawing({ marks }: { marks: readonly CanvasMark[] }) {
  const strokes = useRef<ReturnType<typeof createStrokes> | null>(null);
  strokes.current ??= createStrokes();
  return (
    <Svg width="100%" height="100%" pointerEvents="none">
      {strokes.current(marks).map(({ key, colour, path }) => (
        <Stroke key={key} path={path} colour={PAINT[colour].fill} />
      ))}
    </Svg>
  );
}

const Stroke = memo(function Stroke({ path, colour }: { path: string; colour: string }) {
  return <Path d={path} stroke={colour} strokeWidth={4} strokeLinecap="round" fill="none" />;
});

/** What is written over a window without a colour. */
export const INK = PAINT.negro.fill;

const styles = StyleSheet.create({
  piece: { maxWidth: "100%", flexShrink: 0 },
  hidden: { display: "none" },
  texto: { borderRadius: 6 },
  text: { fontSize: 18, lineHeight: 27 },
  dibujo: {},
  picture: { fontSize: 64, lineHeight: 74 },
  boton: {
    minWidth: 120,
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#0d132633",
    backgroundColor: "#3a3f8f"
  },
  pressed: { opacity: 0.75 },
  face: { flexGrow: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  buttonText: { fontSize: 18, lineHeight: 24, fontWeight: "700", textAlign: "center", color: "#ffffff" },
  campo: { width: "100%", maxWidth: 320, gap: 4 },
  label: { fontSize: 15, lineHeight: 21, color: "#3b4562" },
  input: {
    minHeight: 48,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 18,
    color: INK,
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#7f8dbd",
    borderRadius: 12
  },
  lienzo: {
    width: "100%",
    height: 240,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    overflow: "hidden",
    // Outside, so a position still counts from the corner.
    boxShadow: "0 0 0 1px #7f8dbd"
  }
});
