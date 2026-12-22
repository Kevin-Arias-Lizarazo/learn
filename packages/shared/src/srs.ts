/**
 * Spaced repetition scheduler (simplified SM-2).
 * A failed exercise pushes its concept into the review queue; each correct
 * review grows the interval, a wrong one resets it. Pure rules, no I/O.
 */

/** Intervals in days after each consecutive correct review (ease ladder). */
export const SRS_INTERVALS_DAYS = [1, 3, 7, 14, 30] as const;
export const MAX_SRS_LEVEL = SRS_INTERVALS_DAYS.length - 1;

export interface SrsState {
  concept: string;
  /** Position in the ease ladder: 0..MAX_SRS_LEVEL. */
  level: number;
  /** ISO date-time when the concept is next due. */
  dueAt: string;
}

function addDays(from: Date, days: number): Date {
  const result = new Date(from.getTime());
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

export function toIsoDate(date: Date): string {
  return date.toISOString();
}

/**
 * Apply a review outcome. Mutates nothing: returns the next state, or null
 * when a mastered concept (past the last interval) should leave the queue.
 */
export function applyReview(
  state: Pick<SrsState, "concept" | "level">,
  correct: boolean,
  now: Date
): SrsState | null {
  if (!correct) {
    // Failed: back to the shortest interval.
    return {
      concept: state.concept,
      level: 0,
      dueAt: toIsoDate(addDays(now, SRS_INTERVALS_DAYS[0]!))
    };
  }
  const nextLevel = state.level + 1;
  if (nextLevel > MAX_SRS_LEVEL) {
    // Mastered: concept leaves the review queue.
    return null;
  }
  const interval = SRS_INTERVALS_DAYS[nextLevel] ?? SRS_INTERVALS_DAYS[MAX_SRS_LEVEL]!;
  return {
    concept: state.concept,
    level: nextLevel,
    dueAt: toIsoDate(addDays(now, interval))
  };
}

/** Concepts due for review right now, earliest first. */
export function isDue(state: Pick<SrsState, "dueAt">, now: Date): boolean {
  return new Date(state.dueAt).getTime() <= now.getTime();
}

export function sortDue(states: SrsState[]): SrsState[] {
  return [...states].sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime());
}
