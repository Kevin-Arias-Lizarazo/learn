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
    readonly message: string
  ) {}
}

/** Words of the language are the same in lower case and with accents. */
export const fold = (word: string) => word.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

/** What the learner wrote, short enough for a message. */
export const clip = (text: string) => (text.length > 30 ? `${text.slice(0, 30)}…` : text);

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
  ..."+-*/(),><[].:=?¿←%&|!;"
];
/** Signs that other languages put at the end of a line. */
const LAST_SIGNS: ReadonlyMap<string, string> = new Map([
  [".", "El punto del final no hace falta: borralo."],
  [";", "El punto y coma del final no hace falta: borralo."],
  [":", "Los dos puntos del final no hacen falta: borralos."]
]);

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
    if (line > MAX_LINES) throw new Problem(line, "El programa pasa las 200 líneas.");
    chars += raw.length + (index > 0 ? 1 : 0);
    if (chars > MAX_CHARS) throw new Problem(line, "El programa pasa los 8.000 caracteres.");
    const source = raw.normalize("NFC");
    const tokens = readLine(source, line);
    if (tokens.length === 0) return;
    const last = tokens.at(-1)!;
    const extra = last.type === "sign" && fold(tokens[0]!.text) !== "TABLA" ? LAST_SIGNS.get(last.text) : undefined;
    if (extra) throw new Problem(line, extra);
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
      if (end === source.length) throw new Problem(line, "Falta la comilla que cierra el texto.");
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
      if ("'‘’`".includes(symbol)) throw new Problem(line, 'Los textos van entre comillas dobles: "así".');
      if ("{}".includes(symbol)) throw new Problem(line, "Las llaves no se usan: cada bloque se cierra con FIN y su nombre.");
      const isText = tokens[0] && fold(tokens[0].text) === "ESCRIBIR";
      throw new Problem(line, `No entiendo el símbolo "${symbol}"${isText ? ": si es parte de un texto, va entre comillas" : ""}.`);
    }
    add("sign", SAME.get(sign) ?? sign, sign.length);
  }
  return tokens;
}
