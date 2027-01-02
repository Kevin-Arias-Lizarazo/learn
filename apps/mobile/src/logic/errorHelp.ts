import { helpFor, type ErrorCode } from "@learn/shared";

/** The help of a kind of mistake, piece by piece; it never talks about the program. */
export function helpParts(code: ErrorCode): { why: string; how: string; example: string[] } {
  const { why, how } = helpFor(code);
  const [first = "", ...example] = how.split("\n");
  return { why, how: first, example };
}
