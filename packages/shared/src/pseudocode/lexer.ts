import type { ErrorCode } from "./codes.js";

/** The text of a program cut into words, numbers, texts and signs. */

export const MAX_LINES = 200;
export const MAX_CHARS = 8_000;

export interface Token {
  type: "word" | "number" | "text" | "sign";
  text: string;
  start: number;
  end: number;
}

/** A line with something written, without its comment. */
export interface Row {
  line: number;
  source: string;
  tokens: Token[];
}

/** What stops a program, with its line. */
export class Problem {
  constructor(
    readonly line: number,
    readonly code: ErrorCode,
    readonly message: string
  ) {}
}

/** Words of the language are the same in lower case and with accents. */
export const fold = (word: string) => word.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

/** What the learner wrote, short enough for a message. */
export const clip = (text: string) => (text.length > 30 ? `${text.slice(0, 30)}…` : text);

export const didYouMean = (close: string | undefined) => (close ? ` ¿Quisiste escribir ${close}?` : "");

/** The one that is written almost like a word, or nothing. */
export function closest(written: string, words: Iterable<string>): string {
  const plain = fold(written).replace(" ", "");
  let close = "";
  let best = plain.length > 4 ? 3 : 2;
  if (plain.length < 2 || plain.length > 14) return close;
  for (const word of words) {
    const distance = changes(plain, fold(word).replace(" ", ""));
    if (distance < best) [best, close] = [distance, word];
  }
  return close;
}

/** Letters to add, remove or change to turn a word into another. */
function changes(a: string, b: string): number {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      current.push(Math.min(previous[j]! + 1, current[j - 1]! + 1, previous[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1)));
    }
    previous = current;
  }
  return previous[b.length]!;
}

const BRACES = "Las llaves no se usan: cada bloque se cierra con FIN y su nombre.";
const QUOTES = '"“”„';
/** The same sign written in another way. */
const SAME: ReadonlyMap<string, string> = new Map([
  ["←", "<-"],
  ["<>", "!="]
]);
const SIGNS = [
  // Only to say how they are written here.
  ..."=== !== => =< && || ++ += -= *= /= :=".split(" "),
  ..."== != >= <= <- -> <>".split(" "),
  ..."+-*/(),><[].:=?¿←%&|!;{}"
];
/** Signs that other languages put at the end of a line. */
const LAST_SIGNS: ReadonlyMap<string, string> = new Map([
  [".", "El punto del final no hace falta: borralo."],
  [";", "El punto y coma del final no hace falta: borralo."],
  [":", "Los dos puntos del final no hacen falta: borralos."]
]);

/** Words of the language that go before a value. */
const BEFORE_VALUE = new Set(["ESCRIBIR", "RETORNAR", "Y", "O"]);

/**
 * Each expression is anchored and has no choices to go back to. Letters are the
 * Latin ones, written as ranges: the app loads this file in engines without \p.
 */
const SPACE = /\s+/y;
const NUMBER = /\d+(?:\.\d+)?/y;
const WORD = /[A-Za-z_\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u024f][\w\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u024f]*/y;

export function readRows(lines: readonly string[]): Row[] {
  const rows: Row[] = [];
  let chars = 0;
  lines.forEach((raw, index) => {
    const line = index + 1;
    if (line > MAX_LINES) throw new Problem(line, "program-too-long", "El programa pasa las 200 líneas.");
    chars += raw.length + (index > 0 ? 1 : 0);
    if (chars > MAX_CHARS) throw new Problem(line, "program-too-long", "El programa pasa los 8.000 caracteres.");
    const source = raw.normalize("NFC");
    const tokens = readLine(source, line);
    if (tokens.length === 0) return;
    const last = tokens.at(-1)!;
    const extra = last.type === "sign" && fold(tokens[0]!.text) !== "TABLA" ? LAST_SIGNS.get(last.text) : undefined;
    if (extra) throw new Problem(line, "line-end-sign", extra);
    rows.push({ line, source, tokens });
  });
  return rows;
}

function readLine(source: string, line: number): Token[] {
  const tokens: Token[] = [];
  let at = 0;
  const match = (pattern: RegExp) => {
    pattern.lastIndex = at;
    return pattern.exec(source)?.[0];
  };
  const add = (type: Token["type"], text: string, length = text.length) => {
    tokens.push({ type, text, start: at, end: at + length });
    at += length;
  };
  /** Those of a JSON that are open. */
  let braces = 0;
  while (at < source.length) {
    const space = match(SPACE);
    if (space) {
      at += space.length;
      continue;
    }
    if (source.startsWith("//", at)) break;
    if (QUOTES.includes(source[at]!)) {
      let end = at + 1;
      while (end < source.length && !QUOTES.includes(source[end]!)) end += 1;
      if (end === source.length) throw new Problem(line, "quotes-unclosed", "Falta la comilla que cierra el texto.");
      add("text", source.slice(at + 1, end), end + 1 - at);
      continue;
    }
    const number = match(NUMBER);
    if (number) {
      add("number", number);
      continue;
    }
    const word = match(WORD);
    if (word) {
      add("word", word);
      continue;
    }
    const sign = SIGNS.find((item) => source.startsWith(item, at));
    if (!sign) {
      const symbol = String.fromCodePoint(source.codePointAt(at)!);
      if ("'‘’`".includes(symbol)) throw new Problem(line, "quotes-single", 'Los textos van entre comillas dobles: "así".');
      const isText = tokens[0] && fold(tokens[0].text) === "ESCRIBIR";
      throw new Problem(line, "symbol-unknown", `No entiendo el símbolo "${symbol}"${isText ? ": si es parte de un texto, va entre comillas" : ""}.`);
    }
    if (sign === "{") {
      if (!takesValue(tokens.at(-1))) throw new Problem(line, "braces", BRACES);
      braces += 1;
    } else if (sign === "}") {
      if (braces === 0) throw new Problem(line, "braces", BRACES);
      braces -= 1;
    }
    add("sign", SAME.get(sign) ?? sign, sign.length);
  }
  if (braces > 0) throw new Problem(line, "json-unclosed", "Falta cerrar una llave: un JSON va entero en su línea.");
  return tokens;
}

/** Whether a value can come after this, so a brace there opens a JSON and not a block. */
function takesValue(before: Token | undefined): boolean {
  if (before?.type === "sign") return !")]}".includes(before.text);
  return before?.type === "word" && BEFORE_VALUE.has(fold(before.text));
}
