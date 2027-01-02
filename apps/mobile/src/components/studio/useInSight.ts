import { useContext, useEffect, useRef, type ComponentRef, type RefObject } from "react";
import { useWindowDimensions, type View } from "react-native";
import { WritingContext } from "../WritingScroll";

/** What the bars of a screen take, more or less. */
const BARS = 250;

/** Brings a part of the screen into sight each time that `news` is another one, but not at the start. */
export function useInSight(news: unknown): RefObject<ComponentRef<typeof View> | null> {
  const writing = useContext(WritingContext);
  const { height } = useWindowDimensions();
  const part = useRef<ComponentRef<typeof View>>(null);
  const latest = useRef({ writing, height });
  latest.current = { writing, height };

  useEffect(() => {
    if (news === undefined || news === null) return;
    // When what is new has its size.
    const timer = setTimeout(() => {
      part.current?.measureInWindow((_x, _y, _width, own) => {
        const { writing, height } = latest.current;
        if (!part.current || !writing) return;
        writing.follow({ editor: part.current, top: 0, height: Math.min(own, height - BARS) });
        writing.follow(null);
      });
    }, 50);
    return () => clearTimeout(timer);
  }, [news]);

  return part;
}
