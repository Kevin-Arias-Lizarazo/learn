/**
 * Geometry helpers for SVG stroke reveal animations. A dashed stroke that is
 * shorter than the real shape perimeter leaves the border half drawn, so every
 * reveal computes its dash length from the shape dimensions.
 */

export type Point = readonly [x: number, y: number];

export function roundedRectPerimeter(
  width: number,
  height: number,
  radius = 0
): number {
  const r = Math.max(0, Math.min(radius, width / 2, height / 2));
  return (
    2 * (width - 2 * r) +
    2 * (height - 2 * r) +
    2 * Math.PI * r
  );
}

export function circleCircumference(radius: number): number {
  return 2 * Math.PI * radius;
}

export function lineLength(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  return Math.hypot(x2 - x1, y2 - y1);
}

/** Numeric arc length of a cubic Bézier curve, sampled finely enough for strokes. */
export function cubicBezierLength(
  p0: Point,
  p1: Point,
  p2: Point,
  p3: Point,
  steps = 48
): number {
  const count = Math.max(1, Math.floor(steps));
  let length = 0;
  let prevX = p0[0];
  let prevY = p0[1];
  for (let i = 1; i <= count; i += 1) {
    const t = i / count;
    const mt = 1 - t;
    const x =
      mt * mt * mt * p0[0] +
      3 * mt * mt * t * p1[0] +
      3 * mt * t * t * p2[0] +
      t * t * t * p3[0];
    const y =
      mt * mt * mt * p0[1] +
      3 * mt * mt * t * p1[1] +
      3 * mt * t * t * p2[1] +
      t * t * t * p3[1];
    length += Math.hypot(x - prevX, y - prevY);
    prevX = x;
    prevY = y;
  }
  return length;
}

export function dashArray(length: number): string {
  const value = Number(length.toFixed(2));
  return `${value} ${value}`;
}
