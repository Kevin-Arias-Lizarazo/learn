import { closest, fold } from "../pseudocode/lexer.js";
import type { Entry } from "./catalog.js";

/** What people look for and the language does not have, with what is nearest. */
const ABSENT: readonly { words: readonly string[]; note: string; near: readonly string[] }[] = [
  {
    words: ["sonido", "musica", "ruido", "audio"],
    note: "No hay bloques de sonido. Lo más cercano para avisar algo es cambiar lo que se ve.",
    near: ["set-text", "set-colour"]
  },
  {
    words: ["esperar", "espera", "pausa", "dormir"],
    note: "No hay un bloque que espere. Lo más cercano es uno que escucha cada segundo.",
    near: ["listener:segundo"]
  },
  {
    words: ["por siempre", "para siempre", "infinito"],
    note: "No hay un «por siempre». Lo más cercano es algo que pasa cada segundo, o repetir mientras se cumpla algo.",
    near: ["listener:segundo", "while"]
  },
  {
    words: ["bandera", "bandera verde", "empezar"],
    note: "No hay una bandera: el programa empieza solo, desde INICIO o desde su primera línea.",
    near: ["start", "open"]
  }
];

export interface Search {
  found: Entry[];
  /** What to say about what was looked for. */
  note?: string;
}

/** The blocks of the palette that have to do with some words, the nearest ones first. */
export function searchEntries(entries: readonly Entry[], query: string): Search {
  const words = fold(query.trim()).split(/\s+/).filter(Boolean);
  if (words.length === 0) return { found: [...entries] };
  const look = (wanted: readonly string[]) => {
    const scored = entries.flatMap((entry) => {
      const [name, also, code] = [fold(entry.name), fold(entry.also ?? ""), fold(`${entry.code ?? ""} ${entry.value ?? ""}`)];
      const isIn = (text: string) => wanted.every((word) => text.includes(word));
      const starts = wanted.every((word) => name.split(/[^\p{L}\p{N}]+/u).some((one) => one.startsWith(word)));
      const score = starts ? 0 : isIn(name) ? 1 : isIn(also) ? 2 : isIn(`${name} ${also} ${code}`) ? 3 : undefined;
      return score === undefined ? [] : [{ entry, score }];
    });
    return scored.sort((a, b) => a.score - b.score).map(({ entry }) => entry);
  };
  const absent = ABSENT.find((one) => one.words.some((word) => fold(word) === words.join(" ")));
  if (absent) {
    const near = absent.near.flatMap((id) => entries.filter((entry) => entry.id === id));
    return { found: [...new Set([...near, ...look(words)])], note: absent.note };
  }
  const found = look(words);
  if (found.length > 0) return { found };
  const close = closest(query, entries.flatMap(({ name, also }) => `${name} ${also ?? ""}`.split(/[^\p{L}]+/u)));
  const near = close ? look([fold(close)]) : [];
  if (near.length > 0) return { found: near, note: `No hay nada con «${query.trim()}». Con «${close}» hay esto.` };
  return { found: [], note: `No hay ningún bloque que tenga que ver con «${query.trim()}».` };
}
