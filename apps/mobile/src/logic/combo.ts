export const COMBO_THRESHOLD = 2;

/** Consecutive-correct streak: a right answer extends it, a wrong one resets it. */
export function nextCombo(streak: number, correct: boolean): number {
  if (!correct) return 0;
  return Math.max(0, streak) + 1;
}

export function showComboBadge(streak: number): boolean {
  return streak >= COMBO_THRESHOLD;
}

export function comboLabel(streak: number): string | null {
  return showComboBadge(streak) ? `Combo x${streak}` : null;
}
