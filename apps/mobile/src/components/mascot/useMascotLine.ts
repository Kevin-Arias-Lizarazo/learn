import { useRef } from "react";
import { pickLine, type MascotSituation } from "../../logic/mascot";

/**
 * Deterministic line picker for a component: keeps the previous line so the
 * same situation never repeats twice in a row.
 */
export function useMascotLine(
  situation: MascotSituation,
  key: number | string = 0
): string {
  const stateRef = useRef<{
    situation: MascotSituation;
    key: number | string;
    line: string;
    turn: number;
  }>({
    situation,
    key,
    line: pickLine(situation, null, 0),
    turn: 0
  });

  if (stateRef.current.situation !== situation || stateRef.current.key !== key) {
    const nextTurn = stateRef.current.turn + 1;
    const line = pickLine(situation, stateRef.current.line, nextTurn);
    stateRef.current = { situation, key, line, turn: nextTurn };
  }

  return stateRef.current.line;
}
