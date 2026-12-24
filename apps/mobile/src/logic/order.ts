/** Return a new list with the item at `from` moved to `to`. Invalid moves are no-ops. */
export function reorderSteps(steps: readonly string[], from: number, to: number): string[] {
  if (
    from === to ||
    from < 0 ||
    to < 0 ||
    from >= steps.length ||
    to >= steps.length
  ) {
    return [...steps];
  }
  const next = [...steps];
  const [moved] = next.splice(from, 1);
  if (moved === undefined) return [...steps];
  next.splice(to, 0, moved);
  return next;
}

/** Move one step up (-1) or down (+1); edges are no-ops. */
export function moveStep(
  steps: readonly string[],
  index: number,
  direction: -1 | 1
): string[] {
  return reorderSteps(steps, index, index + direction);
}

/**
 * Given row heights and a vertical drag translation, find the row index whose
 * center is closest to the dragged row's center.
 */
export function dropTargetIndex(
  rowHeights: readonly number[],
  fromIndex: number,
  translationY: number
): number {
  if (rowHeights.length === 0) return 0;
  const safeFrom = Math.min(Math.max(fromIndex, 0), rowHeights.length - 1);
  let draggedCenter = 0;
  for (let i = 0; i < safeFrom; i += 1) {
    draggedCenter += rowHeights[i] ?? 0;
  }
  draggedCenter += (rowHeights[safeFrom] ?? 0) / 2 + translationY;

  let cursor = 0;
  let bestIndex = safeFrom;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (let i = 0; i < rowHeights.length; i += 1) {
    const height = rowHeights[i] ?? 0;
    const center = cursor + height / 2;
    const distance = Math.abs(center - draggedCenter);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestIndex = i;
    }
    cursor += height;
  }
  return bestIndex;
}
