import { FOREIGN_STARTS } from "../pseudocode/foreign.js";
import { fold, INSTRUCTIONS, Problem, readRows, type Row, type Token } from "../pseudocode/lexer.js";
import { isLogic, parseLogic } from "../pseudocode/logic.js";
import { isImport, opensWindow, parse } from "../pseudocode/parser.js";
import { moduleNamed } from "../pseudocode/modules.js";
import { PIECES } from "../pseudocode/window.js";
import { dataOf, LineReader, slotsOf, type Grow, type Names, type Part, type Scope, type Slot } from "./read.js";
import { MODULES, type Family } from "./words.js";

/**
 * A program seen as blocks. The text is what counts: each block keeps its own
 * lines letter by letter, so what nobody touches never changes.
 */

/** Where a block can go. `any` is for what the program does not read. */
export type Goes = "import" | "definition" | "instruction" | "return" | "member" | "signature" | "row" | "any";
/** What goes in a group of blocks. */
export type Holds = "program" | "instructions" | "members" | "signatures" | "rows";

export interface Block {
  /** Where it is: `3`, or `3/0/2` for the third one in the first group of the block 3. */
  path: string;
  kind: string;
  family: Family;
  goes: Goes;
  /** First line, counted from 1, and how many it takes with what it has inside. */
  line: number;
  lines: number;
  /** Its first line as it is written; all of them in a script. */
  head: string;
  parts: Part[];
  bodies: Body[];
  /** What the comment at the end of its line says. */
  note?: string;
  grows?: Grow;
  /** Where and how a function says one more variable in USA, when there is one that it does not say. */
  growsUses?: Grow;
  /** The module that it uses and the program does not import. */
  needs?: string;
  /** Why the lines of a script cannot be read. */
  wrong?: string;
  /** Whether it is a script because someone asked for it. */
  pinned?: boolean;
  /** Path of the block of the listener that already shows it. */
  within?: string;
  /** Path of the line that registers this listener. */
  listens?: string;
  /** What this listener says in USA. */
  uses?: string[];
}

export interface Body {
  path: string;
  holds: Holds;
  /** Whether RETORNAR has something to answer to. */
  inFunction: boolean;
  blocks: Block[];
  /** The line that finishes it: `SI NO`, `FIN SI`... */
  foot: string;
}

/** Lines that are shown as text although they could be blocks, both included. */
export interface Script {
  from: number;
  to: number;
}

/** What opens a block of lines, with what goes in it. */
const OPENS: ReadonlyMap<string, Holds> = new Map([
  ["INICIO", "instructions"],
  ["SI", "instructions"],
  ["MIENTRAS", "instructions"],
  ["PARA", "instructions"],
  ["FUNCION", "instructions"],
  ["ACCION", "instructions"],
  ["CONSTRUIR", "instructions"],
  ["CUANDO", "instructions"],
  ["CLASE", "members"],
  ["OBJETO", "members"],
  ["CONTRATO", "signatures"],
  ["TABLA", "rows"]
]);
const TOP = new Set(["INICIO", "FUNCION", "CLASE", "CONTRATO", "OBJETO", "CUANDO"]);
const RETURNS = new Set(["FUNCION", "ACCION", "CONSTRUIR"]);

/**
 * The same answer for the same text, without making it again: each change asks
 * many times about the program before and after it. Nobody changes an answer.
 */
function remembered<T>(make: (text: string) => T, most: number): (text: string) => T {
  const known = new Map<string, { answer: T }>();
  return (text) => {
    const old = known.get(text);
    if (old) return old.answer;
    const answer = make(text);
    if (known.size >= most) known.delete(known.keys().next().value!);
    known.set(text, { answer });
    return answer;
  };
}

interface Line {
  text: string;
  end: string;
  row?: Row;
  head?: string;
  kind: "row" | "blank" | "comment" | "wrong";
  wrong?: string;
}

const isWord = (token: Token | undefined, word: string) => token?.type === "word" && fold(token.text) === word;
const isSign = (token: Token | undefined, sign: string) => token?.type === "sign" && token.text === sign;

export function splitLines(text: string): { text: string; end: string }[] {
  const parts = text.split(/(\r\n|\r|\n)/);
  return Array.from({ length: (parts.length + 1) / 2 }, (_, at) => ({ text: parts[at * 2]!, end: parts[at * 2 + 1] ?? "" }));
}

/** What a line says alone, or why it cannot be read. */
export const readLine = remembered(cutLine, 4_000);

function cutLine(text: string): { row?: Row; wrong?: string } {
  try {
    return { row: readRows([text])[0] };
  } catch (cause) {
    if (cause instanceof Problem) return { wrong: cause.message };
    throw cause;
  }
}

function linesOf(text: string): Line[] {
  const lines = splitLines(text).map((line): Line => {
    const { row, wrong } = readLine(line.text);
    if (wrong) return { ...line, kind: "wrong", wrong };
    if (!row) return { ...line, kind: line.text.trim() ? "comment" : "blank" };
    return { ...line, row, kind: "row" };
  });
  const declared = new Set(rowsOf(lines).flatMap(({ tokens: [first, second] }) => (isWord(first, "FUNCION") && second ? [second.text] : [])));
  for (const line of lines) if (line.row) line.head = headOf(line.row, declared);
  return lines;
}

/** The lines that say something, with the instruction that each one starts with. */
export const rowsIn = (text: string): { tokens: readonly Token[]; head?: string }[] =>
  linesOf(text).flatMap(({ row, head }) => (row ? [{ tokens: row.tokens, head }] : []));

const rowsOf = (lines: readonly Line[]) => lines.flatMap(({ row }) => (row ? [row] : []));

/** The instruction that a line starts with, as the parser decides it. */
function headOf(row: Row, declared: ReadonlySet<string>): string | undefined {
  const [first, second] = row.tokens;
  if (first?.type !== "word") return undefined;
  if (isImport(row)) return "IMPORTAR";
  const word = fold(first.text);
  if (!INSTRUCTIONS.includes(word)) return undefined;
  if (word === first.text || !second) return word;
  if (isSign(second, "<-") || isSign(second, "=")) return undefined;
  if (isSign(second, "(") && declared.has(first.text)) return undefined;
  const isPart = isSign(second, "[") || isSign(second, ".");
  return isPart && row.tokens.some((token) => isSign(token, "<-")) ? undefined : word;
}

/** `SI` for `FIN SI`, `INICIO` for `FIN`, `else` for `SI NO`. */
function endOf({ row }: Line): string | undefined {
  const [first, second, more] = row?.tokens ?? [];
  if (more || first?.type !== "word") return undefined;
  if (isWord(first, "SI") && isWord(second, "NO")) return "else";
  if (!isWord(first, "FIN")) return undefined;
  if (!second) return "INICIO";
  const word = fold(second.text);
  return second.type === "word" && OPENS.has(word) && word !== "INICIO" ? word : undefined;
}

interface Pair {
  other?: number;
  end: number;
}

/** Which line closes each one that opens. The ones left alone are wrong. */
function pairs(lines: Line[], isPinned: (at: number) => boolean): Map<number, Pair> {
  const found = new Map<number, Pair>();
  let open: { at: number; word: string; other?: number }[] = [];
  const alone = (at: number, wrong: string) => (lines[at]!.wrong = wrong);
  const unclosed = ({ at, word }: { at: number; word: string }) =>
    alone(at, `Falta ${word === "INICIO" ? "FIN" : `FIN ${word}`} para cerrar este ${word}.`);
  lines.forEach((line, at) => {
    if (!line.row || isPinned(at)) return;
    const end = endOf(line);
    if (end) {
      const isMine = ({ word, other }: (typeof open)[number]) => (end === "else" ? word === "SI" && other === undefined : word === end);
      const mine = open.map(isMine).lastIndexOf(true);
      if (mine < 0) return alone(at, end === "else" ? "Este SI NO no tiene un SI que lo espere." : "Este FIN no cierra nada.");
      open.splice(mine + 1).forEach(unclosed);
      if (end === "else") open[mine]!.other = at;
      else {
        const { at: from, other } = open.pop()!;
        found.set(from, { other, end: at });
      }
      return;
    }
    const { head = "" } = line;
    if (TOP.has(head)) {
      open.forEach(unclosed);
      open = [];
    }
    if (OPENS.has(head) && !(head === "ACCION" && open.at(-1)?.word === "CONTRATO")) open.push({ at, word: head });
  });
  open.forEach(unclosed);
  return found;
}

// ---------------------------------------------------------------------------
// Names
// ---------------------------------------------------------------------------

/** Names between the parentheses that come after a word. */
function paramsOf(tokens: readonly Token[]): string[] {
  const from = tokens.findIndex((token) => isSign(token, "("));
  const to = tokens.findIndex((token) => isSign(token, ")"));
  return from < 0 ? [] : tokens.slice(from + 1, to < 0 ? undefined : to).filter(({ type }) => type === "word").map(({ text }) => text);
}

/** What the program defines, also inside its scripts. */
export const namesOf = remembered((text: string): Names => namesIn(linesOf(text)), 20);

function namesIn(lines: readonly Line[]): Names {
  const names: Names = { imports: new Set(), pieces: new Map(), functions: new Map(), classes: new Map(), shared: new Set(), heard: new Map() };
  let current: { answers: boolean } | undefined;
  let owner: { params: string[]; actions: Map<string, string[]> } | undefined;
  let inFunction = false;
  for (const line of lines) {
    if (!line.row) continue;
    const { tokens } = line.row;
    const [first, second, third] = tokens;
    const end = endOf(line);
    if (end && RETURNS.has(end)) inFunction = false;
    if (end === "CLASE" || end === "OBJETO") owner = undefined;
    if (end) continue;
    const { head } = line;
    if (head === "IMPORTAR" && second) names.imports.add(moduleNamed(second.text));
    else if (head === "FUNCION" && second) {
      current = { answers: false };
      names.functions.set(second.text, Object.assign(current, { params: paramsOf(tokens) }));
      inFunction = true;
    } else if (head === "CLASE" && second) {
      const parent = isWord(third, "HEREDA") ? names.classes.get(tokens[3]?.text ?? "") : undefined;
      names.classes.set(second.text, (owner = { params: parent?.params ?? [], actions: new Map(parent?.actions) }));
    } else if (head === "ACCION" || head === "CONSTRUIR") {
      if (head === "ACCION" && second) owner?.actions.set(second.text, paramsOf(tokens));
      else if (owner) owner.params = paramsOf(tokens);
      inFunction = true;
    } else if (head === "RETORNAR" && current && inFunction) current.answers = true;
    else if (!inFunction && !owner) {
      if (head === "PARA" && isWord(second, "CADA") && third?.type !== "sign") {
        const end = tokens.findIndex((token, at) => at > 2 && isWord(token, "EN"));
        for (const { type, text } of tokens.slice(2, end < 0 ? 3 : end)) if (type === "word") names.shared.add(text);
      } else if (head === "PARA" || head === "SIEMPRE" || (head === "LEER" && !third)) names.shared.add(second?.text ?? "");
      else if (!head && isSign(second, "<-")) names.shared.add(first!.text);
    }
    const [, , make, module, dot, kind] = tokens;
    if (isSign(second, "<-") && isWord(make, "NUEVO") && module?.text === "pantalla" && isSign(dot, ".")) {
      const piece = PIECES.find((one) => one === kind?.text);
      if (piece) names.pieces.set(first!.text, piece);
    }
    const heard = registered(tokens);
    if (heard) names.heard.set(heard.name, [...(names.heard.get(heard.name) ?? []), heard.event]);
  }
  return names;
}

/** `piece.cuando("event", name)`, when the line is exactly that. */
function registered(tokens: readonly Token[], action = "cuando"): { piece: string; event: string; name: string } | undefined {
  const [piece, dot, word, open, event, comma, name, close, more] = tokens;
  const isIt =
    piece?.type === "word" && isSign(dot, ".") && word?.text === action && isSign(open, "(") && event?.type === "text" &&
    isSign(comma, ",") && name?.type === "word" && isSign(close, ")") && !more;
  return isIt ? { piece: piece.text, event: event.text, name: name.text } : undefined;
}

// ---------------------------------------------------------------------------
// Whether a line is right
// ---------------------------------------------------------------------------

/** What the parser says about a program, or nothing when it can be read. A module that is not imported can be read. `isLoss` forgives a USA with a variable that is not there. */
export function readProblem(text: string, isLoss = false): string | undefined {
  const problem = problemOf(text, true);
  return isLoss && problem?.code === "uses-unknown" ? undefined : problem?.message;
}

/** Whether a program cannot run only because it does not say where it starts. */
export const needsStart = (text: string): boolean =>
  text.trim() !== "" && problemOf(text, true) === undefined && problemOf(text, false)?.code === "start-missing";

const problemOf = (text: string, isFragment: boolean): Problem | undefined => (isFragment ? problemOfPart(text) : problemOfWhole(text));
const problemOfPart = remembered((text) => findProblem(text, true), 20);
const problemOfWhole = remembered((text) => findProblem(text, false), 20);

function findProblem(text: string, isFragment: boolean): Problem | undefined {
  try {
    const lines = splitLines(text).map((line) => line.text);
    const rows = readRows(lines);
    if (rows.length === 0) return undefined;
    if (isLogic(rows)) parseLogic(rows);
    else parse(readRows([...missingImports(rows), ...lines]), isFragment);
    return undefined;
  } catch (cause) {
    if (cause instanceof Problem) return cause;
    throw cause;
  }
}

function missingImports(rows: readonly Row[]): string[] {
  const here = new Set(rows.filter(isImport).map(({ tokens }) => moduleNamed(tokens[1]?.text ?? "")));
  const used = rows.flatMap(({ tokens }) =>
    tokens.flatMap(({ text }, at) => (isWord(tokens[at - 1], "NUEVO") && isSign(tokens[at + 1], ".") && MODULES.has(moduleNamed(text)) ? [moduleNamed(text)] : []))
  );
  return [...new Set(used)].filter((name) => !here.has(name)).map((name) => `IMPORTAR ${name}`);
}

/** Asks the parser about one line, with just enough around it. */
class Checker {
  private readonly windowed: boolean;
  private readonly known: Map<string, string | undefined> = new Map();

  constructor(
    private readonly names: Names,
    rows: readonly Row[]
  ) {
    this.windowed = opensWindow(rows);
  }

  /** Why a line is wrong. `word` is what the lines around it are inside of. */
  problem(line: Line, holds: Holds, inFunction: boolean, word: string, outer: string): string | undefined {
    const key = `${line.text}\0${holds}${inFunction}${word}${outer}`;
    if (!this.known.has(key)) this.known.set(key, this.ask(line, holds, inFunction, word, outer));
    return this.known.get(key);
  }

  private ask({ text, row, head = "" }: Line, holds: Holds, inFunction: boolean, word: string, outer: string): string | undefined {
    if (head === "IMPORTAR") return holds === "program" ? read([text]) : "IMPORTAR va al principio, antes que todo lo demás.";
    const { tokens } = row!;
    const { functions, shared } = this.names;
    const stubs = [...functions.keys()]
      .filter((name) => head !== "FUNCION" && tokens.some((token) => token.text === name))
      .flatMap((name) => [`FUNCION ${name}()`, "FIN FUNCION"]);
    for (const [before, open, close] of [["HEREDA", "CLASE", "CLASE"], ["CUMPLE", "CONTRATO", "CONTRATO"]] as const) {
      const at = tokens.findIndex((token) => isWord(token, before));
      if (head === "CLASE" && at > 0 && tokens[at + 1]) stubs.push(`${open} ${tokens[at + 1]!.text}`, `FIN ${close}`);
    }
    const body = [text];
    if (OPENS.has(head) && holds !== "signatures") body.push(head === "INICIO" ? "FIN" : `FIN ${head}`);
    if (holds === "members") body.unshift("CLASE Zz") && body.push("FIN CLASE");
    else if (holds === "signatures") body.unshift("CONTRATO Zz") && body.push("FIN CONTRATO");
    else if (holds === "rows") body.unshift(outer) && body.push("FIN TABLA");
    else if (inFunction) body.unshift("FUNCION zz()") && body.push("FIN FUNCION");
    const imports = this.windowed ? new Set(["pantalla"]) : new Set<string>();
    for (const name of this.names.imports) if (MODULES.has(name)) imports.add(name);
    const top = [...imports].map((name) => `IMPORTAR ${name}`);
    const missing = missingImports([row!]).filter((line) => !top.includes(line));
    const problem = read([...missing, ...top, ...stubs, ...body]);
    // A word of another language can be the name of a variable of this program.
    const isName = problem && shared.has(tokens[0]!.text) && FOREIGN_STARTS.has(fold(tokens[0]!.text));
    return isName ? read([...missing, ...top, ...stubs, `${tokens[0]!.text} <- 0`, ...body]) : problem;
  }
}

const read = (lines: readonly string[]): string | undefined => readPart(lines.join("\n"));
/** Of a program that changes, almost every line is the same as before. */
const readPart = remembered(readLines, 4_000);

function readLines(text: string): string | undefined {
  try {
    parse(readRows(text.split("\n")), true);
    return undefined;
  } catch (cause) {
    if (!(cause instanceof Problem)) throw cause;
    // Those are about the rest of the program, not about how the line is written.
    return cause.code === "uses-unknown" || cause.code === "uses-not-needed" ? undefined : cause.message;
  }
}

// ---------------------------------------------------------------------------
// Blocks
// ---------------------------------------------------------------------------

const GOES: ReadonlyMap<string, Goes> = new Map([
  ["IMPORTAR", "import"],
  ["RETORNAR", "return"],
  ...[...TOP].map((word) => [word, "definition"] as const)
]);

class Builder {
  private readonly pairs: Map<number, Pair>;
  private readonly checker: Checker;

  constructor(
    private readonly lines: Line[],
    private readonly names: Names,
    private readonly scripts: readonly Script[]
  ) {
    this.pairs = pairs(lines, (at) => this.scriptAt(at) !== undefined);
    this.checker = new Checker(names, rowsOf(lines));
  }

  blocks(): Block[] {
    return this.group(0, this.lines.length, { path: "", holds: "program", inFunction: false }, { ...this.names }, "", "");
  }

  private scriptAt(at: number): Script | undefined {
    return this.scripts.find(({ from, to }) => from - 1 <= at && at < to);
  }

  private raw(from: number, to: number): string {
    return this.lines.slice(from, to).map(({ text, end }) => text + end).join("");
  }

  private group(from: number, to: number, body: Omit<Body, "blocks" | "foot">, scope: Scope, word: string, header: string): Block[] {
    const blocks: Block[] = [];
    /** Closers of the blocks whose first line was wrong: what they had inside stays at this level. */
    const orphans = new Map<number, string>();
    const next = () => `${body.path && `${body.path}/`}${blocks.length}`;
    const add = (block: Omit<Block, "path">) => blocks.push({ path: next(), ...block });
    const script = (at: number, wrong: string) => {
      const last = blocks.at(-1);
      if (last?.kind === "script" && !last.pinned && last.line + last.lines === at + 1) {
        last.lines += 1;
        last.head += this.raw(at, at + 1);
      } else {
        const head = this.raw(at, at + 1);
        add({ kind: "script", family: "script", goes: "any", line: at + 1, lines: 1, head, parts: [], bodies: [], wrong });
      }
    };
    for (let at = from; at < to; at += 1) {
      const pinned = this.scriptAt(at);
      if (pinned) {
        const end = Math.min(to, pinned.to);
        const head = this.raw(at, end);
        add({ kind: "script", family: "script", goes: "any", line: at + 1, lines: end - at, head, parts: [], bodies: [], pinned: true });
        at = end - 1;
        continue;
      }
      const line = this.lines[at]!;
      const head = this.raw(at, at + 1);
      const base = { line: at + 1, lines: 1, head, bodies: [] };
      if (line.kind === "blank") add({ ...base, kind: "blank", family: "script", goes: "any", parts: [] });
      else if (line.kind === "comment") add({ ...base, kind: "comment", family: "script", goes: "any", parts: [comment(line.text, at + 1)] });
      else {
        const wrong = line.wrong ?? orphans.get(at) ?? this.checker.problem(line, body.holds, body.inFunction, word, header);
        const pair = this.pairs.get(at);
        if (wrong) {
          script(at, wrong);
          for (const end of [pair?.other, pair?.end]) if (end !== undefined) orphans.set(end, "Su primera línea está mal escrita.");
        } else {
          blocks.push(this.block(at, next(), body, scope, word));
          if (pair) at = pair.end;
        }
      }
    }
    return blocks;
  }

  private block(at: number, path: string, { holds, inFunction }: Omit<Body, "blocks" | "foot">, scope: Scope, inside: string): Block {
    const line = this.lines[at]!;
    const { head = "", text } = line;
    const row = line.row!;
    const goes = { members: "member", signatures: "signature", rows: "row" }[holds as string] as Goes | undefined;
    const own: Block = {
      path,
      ...this.header(at, scope, inside),
      goes: goes ?? GOES.get(head) ?? "instruction",
      line: at + 1,
      lines: 1,
      head: this.raw(at, at + 1),
      bodies: []
    };
    const after = row.source.slice(row.tokens.at(-1)!.end).trim();
    if (after) own.note = after.replace(/^\/\/\s?/, "");
    const needs = this.missing(row.tokens);
    if (needs) own.needs = needs;
    const pair = this.pairs.get(at);
    if (!pair) return own;
    own.lines = pair.end - at + 1;
    if (head === "FUNCION") own.growsUses = this.moreUses(at, pair.end);
    const functions = inFunction || RETURNS.has(head);
    const events = head === "FUNCION" ? this.names.heard.get(row.tokens[1]!.text) : undefined;
    const params = events ? paramsOf(row.tokens) : [];
    const inner: Scope = events && params.length === 1 ? { ...scope, event: { name: params[0]!, data: dataOf(events) } } : scope;
    const cuts = pair.other === undefined ? [pair.end] : [pair.other, pair.end];
    let from = at + 1;
    for (const cut of cuts) {
      const body = { path: `${path}/${own.bodies.length}`, holds: OPENS.get(head)!, inFunction: functions };
      own.bodies.push({ ...body, blocks: this.group(from, cut, body, inner, head, text), foot: this.raw(cut, cut + 1) });
      from = cut + 1;
    }
    return own;
  }

  /** First what the function names and does not say; then any other variable of the program. */
  private moreUses(at: number, end: number): Grow | undefined {
    const { tokens } = this.lines[at]!.row!;
    const said = new Set(tokens.map(({ text }) => text));
    const isFree = (name: string) => this.names.shared.has(name) && !said.has(name);
    const inside = this.lines.slice(at + 1, end).flatMap(({ row }) => (row ? row.tokens.filter(({ type }) => type === "word") : []));
    const name = inside.find(({ text }) => isFree(text))?.text ?? [...this.names.shared].find(isFree);
    const hasUses = tokens.some((token) => isWord(token, "USA"));
    return name === undefined ? undefined : { line: at + 1, at: tokens.at(-1)!.end, text: `${hasUses ? "," : " USA"} ${name}` };
  }

  private header(at: number, scope: Scope, inside: string): Pick<Block, "kind" | "family" | "parts" | "grows"> {
    const { row, head } = this.lines[at]!;
    try {
      return new LineReader(at + 1, row!.source, row!.tokens, scope).header(head, inside);
    } catch {
      return { kind: "unknown", family: "script", parts: [row!.source.trim()] };
    }
  }

  private missing(tokens: readonly Token[]): string | undefined {
    const { imports, shared } = this.names;
    const found = tokens.find(
      ({ type, text }, at) =>
        type === "word" && MODULES.has(moduleNamed(text)) && !imports.has(moduleNamed(text)) && !shared.has(text) && isSign(tokens[at + 1], ".") && !isSign(tokens[at - 1], ".")
    );
    return found && moduleNamed(found.text);
  }
}

function comment(text: string, line: number): Slot {
  const start = text.indexOf("//") + 2;
  const from = text[start] === " " ? start + 1 : start;
  const said = text.slice(from);
  return { id: "0", line, start: from, end: text.length, takes: "free", value: { kind: "word", family: "script", gives: "any", text: said, parts: [] } };
}

/** The same program, as blocks. It never fails: what cannot be read is shown as a script. */
export const blocksOf = (text: string, scripts: readonly Script[] = []): Block[] => seen(`${JSON.stringify(scripts)}\n${text}`);
const seen = remembered((key) => {
  const cut = key.indexOf("\n");
  return buildBlocks(key.slice(cut + 1), JSON.parse(key.slice(0, cut)) as Script[]);
}, 20);

function buildBlocks(text: string, scripts: readonly Script[]): Block[] {
  const lines = linesOf(text);
  const rows = rowsOf(lines);
  if (rows.length > 0 && isLogic(rows) && !readProblem(text)) {
    return [{ path: "0", kind: "logic", family: "script", goes: "any", line: 1, lines: lines.length, head: text, parts: [], bodies: [] }];
  }
  const names = namesIn(lines);
  const blocks = new Builder(lines, names, scripts).blocks();
  joinListeners(blocks, names, rows);
  return blocks;
}

export const textOf = (blocks: readonly Block[]): string =>
  blocks.map(({ head, bodies }) => head + bodies.map((body) => textOf(body.blocks) + body.foot).join("")).join("");

/** Every block, each one before what it has inside. */
export const allBlocks = (blocks: readonly Block[]): Block[] =>
  blocks.flatMap((block) => [block, ...block.bodies.flatMap((body) => allBlocks(body.blocks))]);

export function blockAt(blocks: readonly Block[], path: string): Block | undefined {
  const [first, body, ...rest] = path.split("/");
  const block = first ? blocks[Number(first)] : undefined;
  return body === undefined ? block : blockAt(block?.bodies[Number(body)]?.blocks ?? [], rest.join("/"));
}

/** A function that is only there for one event becomes one block with the line that registers it. */
function joinListeners(blocks: Block[], names: Names, rows: readonly Row[]): void {
  const main = [...blocks, ...blocks.filter(({ kind }) => kind === "start").flatMap(({ bodies }) => bodies[0]!.blocks)];
  const uses = new Map<string, number>();
  for (const { tokens } of rows) {
    const forgets = registered(tokens, "olvidar")?.name;
    tokens.forEach(({ type, text }, at) => {
      if (type !== "word" || text === forgets || isSign(tokens[at - 1], ".") || !names.functions.has(text)) return;
      uses.set(text, (uses.get(text) ?? 0) + 1);
    });
  }
  for (const line of main) {
    if (line.kind !== "listen") continue;
    const said = registered(readLine(line.head.replace(/[\r\n]+$/, "")).row?.tokens ?? []);
    // Its definition and this line.
    if (!said || uses.get(said.name) !== 2) continue;
    if (!names.pieces.has(said.piece) && names.shared.has(said.piece)) continue;
    const own = blocks.find(({ kind, parts }) => kind === "function" && slotsOf(parts)[0]!.value.text === said.name);
    if (!own || names.functions.get(said.name)!.params.length !== 1) continue;
    const [piece, event] = slotsOf(line.parts);
    const [name, ...others] = slotsOf(own.parts);
    const slots = [event!, piece!, name!].map((slot, at): Slot => ({ ...slot, id: String(at), label: undefined }));
    line.within = own.path;
    own.kind = "listener";
    own.family = "eventos";
    own.listens = line.path;
    own.uses = others.slice(1).map(({ value }) => value.text);
    own.needs ??= line.needs;
    own.parts = ["Cuando", slots[0]!, slots[1]!, "hacer", slots[2]!];
    delete own.grows;
    delete own.growsUses;
  }
}
