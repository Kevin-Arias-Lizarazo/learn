export type BlankToken =
  | { type: "text"; text: string }
  | { type: "blank"; blankIndex: number };

export interface ParsedCodeLine {
  tokens: BlankToken[];
  blankCount: number;
}

const BLANK_MARKER = "___";

/** Split one pseudocode line into text and blank tokens, numbering from startIndex. */
export function splitBlankLine(line: string, startIndex = 0): ParsedCodeLine {
  const parts = line.split(BLANK_MARKER);
  const tokens: BlankToken[] = [];
  let blankIndex = startIndex;
  let blankCount = 0;

  parts.forEach((part, index) => {
    if (part.length > 0) tokens.push({ type: "text", text: part });
    if (index < parts.length - 1) {
      tokens.push({ type: "blank", blankIndex });
      blankIndex += 1;
      blankCount += 1;
    }
  });

  return { tokens, blankCount };
}

export function splitBlankTemplate(lines: readonly string[]): {
  lines: BlankToken[][];
  blankCount: number;
} {
  let nextBlank = 0;
  const parsed = lines.map((line) => {
    const result = splitBlankLine(line, nextBlank);
    nextBlank += result.blankCount;
    return result.tokens;
  });
  return { lines: parsed, blankCount: nextBlank };
}
