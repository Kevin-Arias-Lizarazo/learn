import type { Happened } from "../../packages/shared/src/index";

/** The last events of a window, as its panel shows them. */

export const MAX_SHOWN = 20;
const MAX_TEXT = 80;

export interface ShownEvent extends Happened {
  /** How many equal ones came one after the other; only the last one is kept. */
  times: number;
}

/** Events that come many together: moves of the pointer, seconds and changes of size. */
export const isRun = (event: string) => ["acercar", "arrastrar", "segundo", "redimensionar"].includes(event);

/** Whether a program registers a function for an event, out of its texts and comments. */
export const usesListener = (code: string) =>
  code.split(/\r\n|\r|\n/).some((line) => /\.\s*cuando\s*\(/i.test(line.replace(/"[^"]*"?/g, '""').split("//")[0]!));

/** The newest one goes first. */
export function addHappened(shown: readonly ShownEvent[], one: Happened): ShownEvent[] {
  const [last, ...others] = shown;
  const kind = ({ piece, event, calls }: Happened) => JSON.stringify([piece, event, calls]);
  if (last && isRun(one.event) && kind(last) === kind(one)) return [{ ...one, times: last.times + 1 }, ...others];
  return [{ ...one, times: 1 }, ...shown].slice(0, MAX_SHOWN);
}

/** `{ "pieza": "timido", "x": 120 }`, as ESCRIBIR shows it. */
export function asJson(data: Happened["data"]): string {
  const cut = (value: unknown) => (typeof value === "string" && value.length > MAX_TEXT ? `${value.slice(0, MAX_TEXT)}…` : value);
  return `{ ${Object.entries(data).map(([name, value]) => `${JSON.stringify(name)}: ${JSON.stringify(cut(value))}`).join(", ")} }`;
}
