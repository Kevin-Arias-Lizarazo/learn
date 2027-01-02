import React, { createContext, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Keyboard, Platform, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import { EDITOR_KEYS } from "../logic/codeEditor";
import { colors, radii, spacing, typography } from "../theme";

type OnKey = (piece: string) => void;

interface Writing {
  /** Shows the row of keys, which write with this function; null hides it. */
  setOnKey: (onKey: OnKey | null) => void;
  /** Keeps a line of an editor in sight, also when the keyboard opens; null forgets it. */
  follow: (line: { editor: React.ComponentRef<typeof View>; top: number; height: number } | null) => void;
}

export const WritingContext = createContext<Writing | null>(null);

interface Props {
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  scrollRef?: React.RefObject<React.ComponentRef<typeof ScrollView> | null>;
  /** The signs of the row of keys. */
  signs?: typeof EDITOR_KEYS;
  /** Always in sight, over the row of keys. */
  footer?: ReactNode;
}

/** On the web a touch would take the focus from the editor before the key works. */
const keepFocus = Platform.OS === "web" ? { onMouseDown: (event: { preventDefault: () => void }) => event.preventDefault() } : {};

/** How much of a view the keyboard covers; its `onLayout` has to measure it again. */
export function useCovered(root: React.RefObject<React.ComponentRef<typeof View> | null>) {
  /** Where the keyboard starts, from the top of the window. */
  const keyboardTop = useRef<number | null>(null);
  const [covered, setCovered] = useState(0);

  const measureCovered = useCallback(() => {
    root.current?.measureInWindow((_x, y, _width, height) => {
      const top = keyboardTop.current;
      setCovered(top === null ? 0 : Math.max(0, Math.round(y + height - top)));
    });
  }, [root]);

  useEffect(() => {
    const move = (top: number | null) => {
      keyboardTop.current = top;
      measureCovered();
    };
    if (Platform.OS === "web") {
      const viewport = window.visualViewport;
      if (!viewport) return;
      // Zooming in also makes it smaller, without any keyboard.
      const update = () => move(viewport.scale > 1.01 ? null : viewport.offsetTop + viewport.height);
      viewport.addEventListener("resize", update);
      viewport.addEventListener("scroll", update);
      return () => {
        viewport.removeEventListener("resize", update);
        viewport.removeEventListener("scroll", update);
      };
    }
    const shown = Keyboard.addListener("keyboardDidShow", (event) => move(event.endCoordinates.screenY));
    const hidden = Keyboard.addListener("keyboardDidHide", () => move(null));
    return () => {
      shown.remove();
      hidden.remove();
    };
  }, [measureCovered]);

  return { covered, measureCovered };
}

/** Content of a screen where one can write: the keyboard never covers it. */
export function WritingScroll({ children, contentContainerStyle, scrollRef, signs = EDITOR_KEYS, footer }: Props) {
  const ownRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const scroll = scrollRef ?? ownRef;
  const root = useRef<React.ComponentRef<typeof View>>(null);
  const frame = useRef<React.ComponentRef<typeof View>>(null);
  const offset = useRef(0);
  const followed = useRef<Parameters<Writing["follow"]>[0]>(null);
  const { covered, measureCovered } = useCovered(root);
  const [onKey, setHandler] = useState<OnKey | null>(null);
  const keys = useRef({ width: 0, shown: 0 });
  const [hidesKeys, setHidesKeys] = useState(false);
  const measureKeys = (size: Partial<typeof keys.current>) => {
    Object.assign(keys.current, size);
    setHidesKeys(keys.current.shown > 0 && keys.current.width > keys.current.shown + 1);
  };

  const showFollowed = useCallback(() => {
    const line = followed.current;
    if (!line) return;
    frame.current?.measureInWindow((_x, frameTop, _width, frameHeight) => {
      line.editor.measureInWindow((_left, editorTop) => {
        const top = editorTop + line.top - spacing.sm;
        const bottom = editorTop + line.top + line.height + spacing.sm;
        const move = top < frameTop ? top - frameTop : Math.max(0, bottom - frameTop - frameHeight);
        if (move !== 0) scroll.current?.scrollTo({ y: Math.max(0, offset.current + move), animated: false });
      });
    });
  }, [scroll]);

  const writing = useMemo<Writing>(
    () => ({
      setOnKey: (next) => setHandler(() => next),
      follow: (line) => {
        followed.current = line;
        showFollowed();
      }
    }),
    [showFollowed]
  );

  return (
    <WritingContext.Provider value={writing}>
      <View ref={root} onLayout={measureCovered} style={[styles.fill, { paddingBottom: covered }]}>
        <View ref={frame} onLayout={showFollowed} style={styles.fill}>
          <ScrollView
            ref={scroll}
            style={styles.fill}
            contentContainerStyle={contentContainerStyle}
            keyboardShouldPersistTaps="handled"
            scrollEventThrottle={16}
            onScroll={(event) => {
              offset.current = event.nativeEvent.contentOffset.y;
            }}
          >
            {children}
          </ScrollView>
        </View>
        {footer}
        {onKey ? (
          <View style={styles.keys} {...keepFocus}>
            <ScrollView
              horizontal
              style={styles.keysRow}
              onLayout={({ nativeEvent }) => measureKeys({ shown: nativeEvent.layout.width })}
              onContentSizeChange={(width) => measureKeys({ width })}
              showsHorizontalScrollIndicator={false}
              keyboardShouldPersistTaps="always"
              contentContainerStyle={styles.keysContent}
            >
              {signs.map(({ label, text, name }) => (
                <Pressable
                  key={label}
                  onPress={() => onKey(text)}
                  accessibilityRole="button"
                  accessibilityLabel={name}
                  style={({ pressed }) => [styles.key, pressed && styles.keyPressed]}
                >
                  <Text style={styles.keyText}>{label}</Text>
                </Pressable>
              ))}
            </ScrollView>
            {hidesKeys ? (
              <Text aria-hidden importantForAccessibility="no" style={styles.slides}>
                ‹ ›
              </Text>
            ) : null}
          </View>
        ) : null}
      </View>
    </WritingContext.Provider>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  keys: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border
  },
  keysRow: { flex: 1, minWidth: 0 },
  slides: {
    ...typography.bodyStrong,
    color: colors.textMuted,
    paddingHorizontal: spacing.sm,
    borderLeftWidth: 1,
    borderLeftColor: colors.border
  },
  keysContent: {
    flexGrow: 1,
    justifyContent: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  key: {
    minWidth: 40,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.sm,
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border
  },
  keyPressed: { backgroundColor: colors.surfacePressed },
  keyText: { ...typography.bodyStrong, color: colors.text }
});
