/** Where a piece is in the page. */
export interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** How near a finger is near, in pixels. */
export const NEAR = 40;

export const isWithin = ({ x, y }: { x: number; y: number }, { left, right, top, bottom }: Box, by = 0) =>
  x >= left - by && x <= right + by && y >= top - by && y <= bottom + by;

/** Whether a finger is around a piece and not on it: over it, it touches. */
export const closeBy = (finger: { x: number; y: number }, box: Box) => isWithin(finger, box, NEAR) && !isWithin(finger, box);
