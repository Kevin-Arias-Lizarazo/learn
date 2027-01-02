import { startOf, type Edition } from "./edit.js";

/** A program and how it is seen, as a text that can be kept in the device. */
export const save = ({ text, scripts, lost }: Edition): string => JSON.stringify({ text, scripts, lost });

/** What `save` gave, or nothing when it is not that. */
export function restore(saved: string | null | undefined): Edition | undefined {
  let read: unknown;
  try {
    read = JSON.parse(saved ?? "");
  } catch {
    return undefined;
  }
  const { text, scripts, lost } = (read ?? {}) as Record<string, unknown>;
  if (typeof text !== "string") return undefined;
  const isLine = (value: unknown) => Number.isInteger(value) && (value as number) > 0;
  const kept = Array.isArray(scripts) ? scripts.filter((one) => isLine(one?.from) && isLine(one?.to) && one.from <= one.to) : [];
  const isNames = (value: unknown) => Array.isArray(value) && value.every((one) => typeof one === "string");
  const names = Object.entries(lost && typeof lost === "object" ? lost : {}).filter(([, value]) => isNames(value));
  return { ...startOf(text), scripts: kept.map(({ from, to }) => ({ from, to })), ...(names.length > 0 && { lost: Object.fromEntries(names) }) };
}
