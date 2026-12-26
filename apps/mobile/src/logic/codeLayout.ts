/** Width of one monospace character relative to its font size. */
export const CODE_CHAR_RATIO = 0.61;
const CODE_FONT = 14;
const MIN_CODE_FONT = 11.5;

/** Largest size, up to the normal one, at which the longest line fits. */
export function codeFontSize(lines: readonly string[], width: number): number {
  const longest = Math.max(1, ...lines.map((line) => line.length));
  if (width <= 0) return CODE_FONT;
  const fitting = Math.floor((width / (longest * CODE_CHAR_RATIO)) * 10) / 10;
  return Math.min(CODE_FONT, Math.max(MIN_CODE_FONT, fitting));
}

/** Leading spaces apart from the instruction, so wrapped lines stay indented. */
export function splitIndent(line: string): { indent: number; text: string } {
  const text = line.trimStart();
  return { indent: line.length - text.length, text };
}
