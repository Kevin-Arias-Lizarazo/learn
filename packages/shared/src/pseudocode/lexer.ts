import type { ErrorCode } from "./codes.js";

/** The text of a program cut into words, numbers, texts and signs. */

export const MAX_LINES = 200;
export const MAX_CHARS = 8_000;

export interface Token {
  type: "word" | "number" | "text" | "sign";
  text: string;
  start: number;
  end: number;
  line: number;
}

/** A line with something written, without its comment; several ones when a JSON or a list goes on in them. */
export interface Row {
  /** Where it starts. */
  line: number;
  source: string;
  tokens: Token[];
  /** Whether it has a bracket that nothing closes. */
  isOpen?: boolean;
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

/** Blocks out of any other, and those with a FIN. */
export const TOP_BLOCKS = ["INICIO", "FUNCION", "CLASE", "CONTRATO", "OBJETO", "CUANDO"];
export const BLOCKS = ["SI", "MIENTRAS", "PARA", "ACCION", "CONSTRUIR", "TABLA", ...TOP_BLOCKS.slice(1)];
export const INSTRUCTIONS = [...TOP_BLOCKS, ...BLOCKS, "FIN", "ESCRIBIR", "LEER", "RETORNAR", "SIEMPRE", "MOSTRAR", "PRIVADO"];

/** What the learner wrote, short enough for a message. */
export const clip = (text: string) => (text.length > 30 ? `${text.slice(0, 30)}…` : text);

/** `a, b y c` */
export const listed = (names: readonly string[]) =>
  names.length > 1 ? `${names.slice(0, -1).join(", ")} y ${names.at(-1)}` : names.join("");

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
  let next = 0;
  /** Lines with a bracket that was already looked for to the end: nothing closes it. */
  const lost = new Set<number>();
  /** Reads one line more as part of a row. */
  const take = (row: Row, open: Token[]) => {
    const raw = lines[next]!;
    next += 1;
    if (next > MAX_LINES) throw new Problem(next, "program-too-long", "El programa pasa las 200 líneas.");
    chars += raw.length + (next > 1 ? 1 : 0);
    if (chars > MAX_CHARS) throw new Problem(next, "program-too-long", "El programa pasa los 8.000 caracteres.");
    const from = row.source && `${row.source} `;
    row.source = from + raw.normalize("NFC");
    readLine(row, from.length, next, open);
  };
  while (next < lines.length) {
    const row: Row = { line: next + 1, source: "", tokens: [] };
    /** The brackets that are not closed yet, the last one at the end. */
    const open: Token[] = [];
    take(row, open);
    const { source } = row;
    const [size, end, read] = [row.tokens.length, next, chars];
    while (open.length > 0 && !lost.has(end) && next < lines.length && !startsInstruction(lines[next]!)) take(row, open);
    const brace = open.find(({ text }) => text === "{");
    if (brace) throw new Problem(brace.line, "json-unclosed", "Falta cerrar una llave: cada { tiene su }.");
    if (open.length > 0) {
      for (const { line } of open) lost.add(line);
      // The parser has the last word on a bracket, with its own line alone.
      row.source = source;
      row.tokens.length = size;
      row.isOpen = true;
      [next, chars] = [end, read];
    }
    const [first, last] = [row.tokens[0], row.tokens.at(-1)];
    if (!first || !last) continue;
    const extra = last.type === "sign" && fold(first.text) !== "TABLA" ? LAST_SIGNS.get(last.text) : undefined;
    if (extra) throw new Problem(last.line, "line-end-sign", extra);
    rows.push(row);
  }
  return rows;
}

/** Whether a line can only be an instruction, so the brackets before it were never closed. */
function startsInstruction(source: string): boolean {
  const [, word = "", dots = "", after = ""] = /^\s*([\w\u00c0-\u024f]*)([\w\u00c0-\u024f.]*)\s*(.{0,2})/.exec(source)!;
  if (word && (after === "<-" || after[0] === "←")) return true;
  const isWord = !dots && [...INSTRUCTIONS, "IMPORTAR"].includes(fold(word));
  return isWord && (word === fold(word) || /^[\w"“]/.test(after));
}

/** Adds the words of the line that starts at a position of the source of a row. */
function readLine({ source, tokens }: Row, at: number, line: number, open: Token[]): void {
  const match = (pattern: RegExp) => {
    pattern.lastIndex = at;
    return pattern.exec(source)?.[0];
  };
  const add = (type: Token["type"], text: string, length = text.length) => {
    tokens.push({ type, text, start: at, end: at + length, line });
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
      if (!takesValue(tokens.at(-1)) && !isBeforeData(tokens)) throw new Problem(line, "braces", BRACES);
    } else if (sign === "}") {
      if (!open.some(({ text }) => text === "{")) throw new Problem(line, "braces", BRACES);
      // A bracket inside that was not closed is for the parser to tell.
      while (open.pop()?.text !== "{");
    } else if (sign === "]" && open.at(-1)?.text === "[") open.pop();
    add("sign", SAME.get(sign) ?? sign, sign.length);
    if (sign === "{" || sign === "[") open.push(tokens.at(-1)!);
  }
}

/** `PARA CADA clave EN {`: anywhere else EN is a name. */
function isBeforeData(tokens: readonly Token[]): boolean {
  const [first, each] = tokens;
  const last = tokens.at(-1);
  return [first, each, last].map((token) => token && fold(token.text)).join(" ") === "PARA CADA EN";
}

/** Whether a value can come after this, so a brace there opens a JSON and not a block. */
function takesValue(before: Token | undefined): boolean {
  if (before?.type === "sign") return !")]}".includes(before.text);
  return before?.type === "word" && BEFORE_VALUE.has(fold(before.text));
}
