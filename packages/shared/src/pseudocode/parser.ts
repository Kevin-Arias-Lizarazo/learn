import { BUILTINS } from "./builtins.js";
import { FOREIGN_BEFORE, FOREIGN_KINDS, FOREIGN_PARTS, FOREIGN_STARTS, writtenHere } from "./foreign.js";
import { clip, fold, Problem, type Row, type Token } from "./lexer.js";
import {
  DEVICE,
  KEY_EVENT,
  keyName,
  KEYS,
  MAX_PIECE_TEXT,
  MAX_PIECES,
  OTHER_EVENTS,
  PIECE_EVENTS,
  PIECE_USAGE,
  PIECES,
  type PieceDef,
  type PieceKind,
  type WindowDef
} from "./window.js";

/** What a program says, ready to run. */

export type Expr =
  | { kind: "value"; value: number | string | boolean | null }
  /** `folded` finds a word of the language however it was written. */
  | { kind: "name"; name: string; folded: string }
  | { kind: "self" }
  | { kind: "list"; items: Expr[] }
  | { kind: "not" | "minus"; of: Expr }
  /** Operators of the same level, from left to right. */
  | { kind: "chain"; first: Expr; rest: { op: string; right: Expr }[] }
  | { kind: "call"; name: string; folded: string; args: Expr[] }
  /** A function of the device; the name of its piece is not worked out as a value. */
  | { kind: "device"; name: string; piece?: string; args: Expr[] }
  | { kind: "new"; name: string; args: Expr[] }
  | { kind: "path"; base: Expr; links: Link[] }
  | { kind: "lambda"; params: string[]; body: Expr };

export type Link =
  | { kind: "index"; at: Expr }
  | { kind: "field"; name: string }
  | { kind: "action"; name: string; args: Expr[] };

export type Stmt = { line: number } & (
  | { kind: "assign"; target: Expr; value: Expr }
  | { kind: "print"; args: Expr[] }
  | { kind: "read"; target: Expr }
  | { kind: "if"; test: Expr; yes: Stmt[]; no: Stmt[] }
  | { kind: "while"; test: Expr; body: Stmt[] }
  | { kind: "for"; name: string; from: Expr; to: Expr; by?: Expr; body: Stmt[] }
  | { kind: "return"; value: Expr }
  | { kind: "call"; call: Expr }
  | { kind: "formula"; name: string; value: Expr }
  | { kind: "table"; name: string; columns: string[]; rows: { line: number; cells: Expr[] }[] }
  | { kind: "query"; columns: string[]; table: string; where?: Expr }
);

export interface Func {
  name: string;
  params: string[];
  body: Stmt[];
}

export interface ClassDef {
  name: string;
  parent?: ClassDef;
  contract?: { name: string; actions: string[] };
  fields: { line: number; name: string; value?: Expr }[];
  build?: Func;
  /** With the inherited ones. */
  actions: Map<string, Func>;
  /** Names of the private fields, with the inherited ones. */
  secrets: Set<string>;
}

export interface Program {
  functions: Map<string, Func>;
  classes: Map<string, ClassDef>;
  /** Each OBJETO is the only one of its class. */
  objects: ClassDef[];
  handlers: { event: string; body: Stmt[] }[];
  window?: WindowDef;
  main: Stmt[];
  /** Words of the language that the program uses as such. */
  used: Set<string>;
}

/** Blocks: what opens them and, after FIN, what closes them. */
const FEMALE = ["FUNCION", "CLASE", "ACCION", "TABLA", "VENTANA"];
const TOP_BLOCKS = ["INICIO", "FUNCION", "CLASE", "CONTRATO", "OBJETO", "CUANDO"];
const BLOCKS = ["SI", "MIENTRAS", "PARA", "ACCION", "CONSTRUIR", "TABLA", ...TOP_BLOCKS.slice(1)];
const ENDS = BLOCKS.map((word) => `FIN ${word}`);
export const INSTRUCTIONS = [...TOP_BLOCKS, ...BLOCKS, "FIN", "ESCRIBIR", "LEER", "RETORNAR", "SIEMPRE", "MOSTRAR", "PRIVADO"];
/** In capital letters they cannot be the name of anything. */
const RESERVED = new Set([
  ...INSTRUCTIONS, "ENTONCES", "HACER", "HASTA", "PASO", "Y", "O", "NO", "MOD", "DIV", "HEREDA", "CUMPLE", "NUEVO", "ESTE", "DE", "DONDE", "NADA"
]);
export const CONSTANTS: ReadonlyMap<string, boolean | null> = new Map([
  ["VERDADERO", true],
  ["FALSO", false],
  ["NADA", null]
]);
/** Operators by level, the last one is done first; NO goes at the empty one. */
const LEVELS = [["O"], ["Y"], [], ["==", "!=", "<", ">", "<=", ">="], ["+", "-"], ["*", "/", "MOD", "DIV"]];
/** What can come after a name, so a NO before them is a name too. */
const AFTER_NAME = new Set(["Y", "O", "MOD", "DIV", "ENTONCES", "HACER", "HASTA", "PASO"]);
const MAX_NEST = 50;

const NO_START = "Falta INICIO: el programa empieza con esa palabra.";
const ELSE_ALONE = "SI NO va solo en su línea: la otra condición va en un SI adentro, en la línea de abajo.";
const QUOTES_AND_COMMAS = "Un texto va entre comillas, y las cosas que se muestran se separan con comas.";
const ASK = "Para pedir un dato se usa LEER en su propia línea.";
const NO_ASK = "LEER no va en un programa con VENTANA: para pedir un dato se usa un CAMPO.";
const WINDOW_USAGE = 'VENTANA "Mi ventana"';

/** `fragment` accepts a program without INICIO, as the ones on some cards. */
export function parse(rows: Row[], fragment = false): Program {
  return new Parser(rows).program(fragment);
}

/** A program that has to have a VENTANA. */
export function parseWindow(rows: Row[]): Program & { window: WindowDef } {
  const program = new Parser(rows, true).program(false);
  const { window } = program;
  if (!window) throw new Problem(rows[0]?.line ?? 1, `Falta VENTANA: se escribe ${WINDOW_USAGE} y se cierra con FIN VENTANA.`);
  return { ...program, window };
}

/** The words of a window are only words of the language in a program that has one. */
export function isWindowRow({ tokens: [first, second] }: Row): boolean {
  if (first?.type !== "word" || fold(first.text) !== "VENTANA") return false;
  return second?.type === "text" || (first.text === "VENTANA" && second?.type === "word");
}

/** `VENTANA` alone: elsewhere it can be the name of a field. */
export const isBareWindow = ({ tokens }: Row) => tokens.length === 1 && tokens[0]!.text === "VENTANA";

interface Block {
  word: string;
  line: number;
  /** Line of a `SI NO` with a condition that is inside this SI. */
  other?: number;
}

class Parser {
  private at = 0;
  /** Position in the line that is being read. */
  private pos = 0;
  private row: Row;
  private nest = 0;
  private readonly open: Block[] = [];
  /** Names of functions. */
  private readonly declared: Set<string>;
  /** Names that get a value somewhere. */
  private readonly given: Set<string>;
  /** What can only be known at the end, when every piece was read. */
  private readonly later: { line: number; check: () => void }[] = [];
  private readonly contracts = new Map<string, { name: string; actions: string[] }>();
  private readonly result: Program = {
    functions: new Map(),
    classes: new Map(),
    objects: [],
    handlers: [],
    main: [],
    used: new Set()
  };

  constructor(
    private readonly rows: Row[],
    private readonly windowed = rows.some(isWindowRow)
  ) {
    this.row = rows[0] ?? { line: 1, source: "", tokens: [] };
    this.declared = new Set(
      rows.flatMap(({ tokens: [first, second] }) =>
        first?.type === "word" && second?.type === "word" && fold(first.text) === "FUNCION" ? [second.text] : []
      )
    );
    this.given = new Set(
      rows.flatMap(({ tokens }) => tokens.filter((_, i) => this.isSign("<-", tokens[i + 1])).map(({ text }) => text))
    );
  }

  program(fragment: boolean): Program {
    const { result } = this;
    /** First line of the program that is not inside INICIO and FIN. */
    let outside = 0;
    let started = false;
    let finished = false;
    // Tables and reactions are complete without INICIO.
    const free = this.windowed || this.rows.some(
      ({ tokens: [first, second] }) =>
        first?.type === "word" && second?.type === "word" && ["TABLA", "MOSTRAR", "CUANDO"].includes(fold(first.text))
    );
    while (this.at < this.rows.length) {
      this.enter();
      const { line } = this.row;
      const head = this.head();
      if (head && head !== "INICIO") this.result.used.add(head);
      if (head === "INICIO") {
        if (started) this.fail("INICIO va una sola vez.");
        started = true;
        this.useWord();
        this.lineEnd();
        result.main.push(...this.block("INICIO", line));
        finished = true;
      } else if (finished && !free) {
        this.fail(
          head && TOP_BLOCKS.includes(head) ? `${head} va antes de INICIO, no después de FIN.` : "Después de FIN no va nada más."
        );
      }
      else if (head === "FUNCION") this.addNew(result.functions, this.func("FUNCION"));
      else if (head === "CLASE") this.readClass();
      else if (head === "CONTRATO") this.readContract();
      else if (head === "OBJETO") this.readObject();
      else if (head === "CUANDO") result.handlers.push(this.readHandler());
      else if (head === "VENTANA") this.readWindow();
      else {
        const end = this.closing();
        if (end === "FIN" && !free) this.fail(NO_START, outside || line);
        if (end) this.strayEnd(end);
        outside ||= line;
        result.main.push(this.statement());
      }
    }
    if (!free && (started ? outside > 0 : !fragment)) {
      this.fail(NO_START, outside || this.row.line);
    }
    if (result.window) for (const { check } of this.later.sort((a, b) => a.line - b.line)) check();
    return result;
  }

  // -------------------------------------------------------------------------
  // Lines
  // -------------------------------------------------------------------------

  /** What stopped the reading may be written as in another language: that explains more. */
  private fail(message: string, line = this.row.line): never {
    throw new Problem(line, (line === this.row.line && this.foreign()) || message);
  }

  /** How the part where the reading stopped is written here. */
  private foreign(): string | undefined {
    const { token, pos } = this;
    const { tokens } = this.row;
    if (!token || pos === 0) return undefined;
    if (this.isSign(";")) return "El punto y coma no se usa: cada instrucción va en su línea.";
    // At the end of a line it is part of a text without quotes.
    if (this.isSign("!") && !tokens[pos + 1]) return undefined;
    if (this.isSign("=>") && this.isArrow()) return writtenHere("=>", "->");
    const before = tokens[pos - 1]!;
    const missed = before.type === "word" ? FOREIGN_BEFORE.get(fold(before.text)) : undefined;
    if (missed && token.type === "word") return writtenHere(before.text, missed);
    const here = token.type === "text" ? undefined : FOREIGN_PARTS.get(fold(token.text));
    return here && writtenHere(token.text, here);
  }

  /** `(x) => x + 1`: what follows uses the names between the parentheses. */
  private isArrow(): boolean {
    const { tokens } = this.row;
    let from = this.pos - 1;
    if (!this.isSign(")", tokens[from])) return false;
    while (from >= 0 && !this.isSign("(", tokens[from])) from -= 1;
    const names = tokens.slice(from + 1, this.pos - 1).filter(({ type }) => type === "word");
    return tokens.slice(this.pos + 1).some(({ text }) => names.some((name) => name.text === text));
  }

  /** Several words from here that were meant to be one name, or undefined. */
  private brokenName(from: number): { name: string; end: number } | undefined {
    const { tokens } = this.row;
    const parts = [tokens[from]?.type === "word" ? tokens[from].text : ""];
    let end = from + 1;
    for (;;) {
      const next = this.isSign("-", tokens[end]) ? end + 1 : end;
      const part = tokens[next];
      if ((part?.type !== "word" && part?.type !== "number") || RESERVED.has(part.text)) break;
      parts.push(part.text);
      end = next + 1;
    }
    return parts[0] && parts.length > 1 ? { name: parts.join("_"), end } : undefined;
  }

  private failName({ name }: { name: string }): never {
    this.fail(`Un nombre no lleva espacios ni guiones: podés escribir ${clip(name)}.`);
  }

  /** Starts to read the next line. */
  private enter(): void {
    this.row = this.rows[this.at++]!;
    this.pos = 0;
  }

  private get token(): Token | undefined {
    return this.row.tokens[this.pos];
  }

  private isSign(sign: string, token = this.token): boolean {
    return token?.type === "sign" && token.text === sign;
  }

  private isWord(word: string, token = this.token): boolean {
    return token?.type === "word" && fold(token.text) === word;
  }

  private takeSign(sign: string): boolean {
    if (!this.isSign(sign)) return false;
    this.pos += 1;
    return true;
  }

  private takeWord(word: string): boolean {
    if (!this.isWord(word)) return false;
    this.useWord();
    return true;
  }

  /** Goes over a word of the language. */
  private useWord(): void {
    this.result.used.add(fold(this.token!.text));
    this.pos += 1;
  }

  /** The instruction that starts this line, if it does not start with a name. */
  private head(): string | undefined {
    const [first, second] = this.row.tokens;
    if (first?.type !== "word") return undefined;
    const word = fold(first.text);
    if (this.windowed && (isWindowRow(this.row) || isBareWindow(this.row))) return word;
    if (!INSTRUCTIONS.includes(word)) return undefined;
    if (word === first.text || !second) return word;
    if (this.isSign("<-", second) || this.isSign("=", second)) return undefined;
    if (this.isSign("(", second) && this.declared.has(first.text)) return undefined;
    const isPart = this.isSign("[", second) || this.isSign(".", second);
    return isPart && this.row.tokens.some((token) => this.isSign("<-", token)) ? undefined : word;
  }

  /** `FIN`, `FIN SI`, `SI NO`... when the line is only that. */
  private closing(): string | undefined {
    const [first, second] = this.row.tokens;
    if (first?.type !== "word" || this.row.tokens.length > 2) return undefined;
    const text = [first, second].flatMap((token) => (token ? [fold(token.text)] : [])).join(" ");
    return text === "FIN" || text === "SI NO" || ENDS.includes(text) || (this.windowed && text === "FIN VENTANA")
      ? text
      : undefined;
  }

  private strayEnd(end: string): never {
    if (end === "SI NO") this.fail("Este SI NO sobra: no hay un SI que lo espere.");
    this.fail(`${end} no cierra nada: falta su ${end.slice(4) || "INICIO"} antes.`);
  }

  private unclosed({ word, line }: Block): never {
    const from = word === "SI" ? this.open.find((block) => block.other) : undefined;
    if (from) {
      this.fail(
        `Si este SI NO es del SI de la línea ${from.line}, va solo en su línea: la otra condición va en un SI adentro.`,
        from.other
      );
    }
    const end = word === "INICIO" ? "FIN" : `FIN ${word}`;
    this.fail(`Falta ${end} para cerrar ${FEMALE.includes(word) ? "esta" : "este"} ${word}.`, line);
  }

  /** Reads every line up to the end of a block that is already open. */
  private lines(word: string, line: number, read: () => void, canStop = false): "end" | "else" {
    const own: Block = { word, line };
    this.open.push(own);
    for (;;) {
      if (this.at >= this.rows.length) this.unclosed(own);
      this.enter();
      const end = this.closing();
      if (end === (word === "INICIO" ? "FIN" : `FIN ${word}`) || (canStop && end === "SI NO")) {
        this.result.used.add(end!);
        this.open.pop();
        return end === "SI NO" ? "else" : "end";
      }
      if (end) {
        const closes = end === "FIN" ? "INICIO" : end === "SI NO" ? "SI" : end.slice(4);
        const outer = this.open.slice(0, -1).some((block) => block.word === closes);
        if (outer || end === "FIN") this.unclosed(own);
        this.strayEnd(end);
      }
      const head = this.head();
      if (head && (TOP_BLOCKS.includes(head) || head === "VENTANA")) {
        if (head === "FUNCION" && word === "CLASE") {
          this.fail("Adentro de una CLASE se escribe ACCION en lugar de FUNCION; si la clase ya terminó, falta FIN CLASE.");
        }
        if (head === "FUNCION" && word === "OBJETO") {
          this.fail("Adentro de un OBJETO se escribe ACCION en lugar de FUNCION; si el objeto ya terminó, falta FIN OBJETO.");
        }
        if (this.open[0]!.word !== "INICIO") this.unclosed(own);
        this.fail(head === "INICIO" ? "INICIO va una sola vez." : `${head} va ${this.windowed ? "afuera" : "antes"} de INICIO.`);
      }
      if (head) this.result.used.add(head);
      read();
    }
  }

  private block(word: string, line: number): Stmt[] {
    const body: Stmt[] = [];
    this.lines(word, line, () => body.push(this.statement()));
    return body;
  }

  private lineEnd(): void {
    if (this.token) this.fail(`Sobra "${clip(this.token.text)}" en esta línea.`);
  }

  /** The word that finishes the header of a block. */
  private header(word: string, block: string): void {
    if (!this.takeWord(word)) {
      if (this.row.tokens.slice(this.pos).some((token) => this.isWord(word, token))) this.lineEnd();
      this.fail(`Falta ${word} al final de ${FEMALE.includes(block) ? "esta" : "este"} ${block}.`);
    }
    if (this.token) this.fail(`Después de ${word} se sigue en la línea de abajo.`);
  }

  // -------------------------------------------------------------------------
  // Definitions
  // -------------------------------------------------------------------------

  private addNew<T extends { name: string }>(all: Map<string, T>, item: T, line = this.row.line): void {
    if (all.has(item.name)) this.fail(`El nombre ${clip(item.name)} ya está usado en otra definición.`, line);
    all.set(item.name, item);
  }

  private name(what: string): string {
    const { token } = this;
    if (token?.type !== "word") this.fail(`Falta ${what}.`);
    if (RESERVED.has(token.text)) this.fail(`${token.text} es una palabra del lenguaje: elegí otro nombre.`);
    if (this.windowed && DEVICE.has(token.text)) this.fail(`${token.text} es una función del dispositivo: elegí otro nombre.`);
    this.pos += 1;
    return token.text;
  }

  private params(): string[] {
    if (!this.takeSign("(")) {
      const broken = this.brokenName(this.pos - 1);
      if (broken) this.failName(broken);
      this.fail("Faltan los paréntesis después del nombre.");
    }
    const names: string[] = [];
    if (this.takeSign(")")) return names;
    do names.push(this.name("el nombre de un dato"));
    while (this.takeSign(","));
    if (!this.takeSign(")")) {
      const broken = this.brokenName(this.pos - 1);
      if (broken) this.failName(broken);
      this.fail("Falta cerrar un paréntesis.");
    }
    return names;
  }

  private func(word: "FUNCION" | "ACCION" | "CONSTRUIR"): Func {
    const { line } = this.row;
    this.pos = 1;
    const name = word === "CONSTRUIR" ? word : this.name(`el nombre de esta ${word}`);
    const params = this.params();
    this.lineEnd();
    return { name, params, body: this.block(word, line) };
  }

  private readClass(): void {
    const { line } = this.row;
    const { classes } = this.result;
    this.pos = 1;
    const def = newClass(this.name("el nombre de esta CLASE"));
    if (this.takeWord("HEREDA")) {
      const parent = this.name("el nombre de la clase de la que hereda");
      def.parent = classes.get(parent) ?? this.fail(`La clase ${clip(parent)} no existe antes de esta línea.`);
    }
    if (this.takeWord("CUMPLE")) {
      const contract = this.name("el nombre del contrato");
      def.contract =
        this.contracts.get(contract) ?? this.fail(`El contrato ${clip(contract)} no existe antes de esta línea.`);
    }
    this.lineEnd();
    this.members("CLASE", def, line);
    const { parent } = def;
    if (parent) {
      def.build ??= parent.build;
      for (const [name, action] of parent.actions) if (!def.actions.has(name)) def.actions.set(name, action);
      for (const name of parent.secrets) def.secrets.add(name);
    }
    this.addNew(classes, def, line);
  }

  private readObject(): void {
    const { line } = this.row;
    this.pos = 1;
    const def = newClass(this.name("el nombre de este OBJETO"));
    this.lineEnd();
    this.members("OBJETO", def, line);
    if (this.result.objects.some(({ name }) => name === def.name)) {
      this.fail(`El nombre ${clip(def.name)} ya está usado en otra definición.`, line);
    }
    this.result.objects.push(def);
  }

  /** The data and the actions of a CLASE or an OBJETO. */
  private members(word: "CLASE" | "OBJETO", def: ClassDef, line: number): void {
    this.lines(word, line, () => {
      const head = this.head();
      if (head === "ACCION") this.addNew(def.actions, this.func(head));
      else if (head === "CONSTRUIR") def.build = this.func(head);
      else {
        const secret = head === "PRIVADO";
        if (secret) this.pos = 1;
        else if (head) this.fail(`${head} no va suelto adentro de ${FEMALE.includes(word) ? "una" : "un"} ${word}.`);
        const field = { line: this.row.line, name: this.name("el nombre del dato") };
        if (secret) def.secrets.add(field.name);
        def.fields.push(this.takeSign("<-") ? { ...field, value: this.expression() } : field);
        this.lineEnd();
      }
    });
  }

  private readContract(): void {
    const { line } = this.row;
    this.pos = 1;
    const contract = { name: this.name("el nombre de este CONTRATO"), actions: [] as string[] };
    this.lineEnd();
    this.lines("CONTRATO", line, () => {
      if (this.head() !== "ACCION") this.fail("Un CONTRATO solo nombra acciones.");
      this.pos = 1;
      contract.actions.push(this.name("el nombre de esta ACCION"));
      this.params();
      this.lineEnd();
    });
    this.addNew(this.contracts, contract, line);
  }

  private readHandler(): Program["handlers"][number] {
    const { line, tokens, source } = this.row;
    this.pos = tokens.length - 1;
    const event = tokens.length > 2 ? source.slice(tokens[1]!.start, tokens.at(-2)!.end) : "";
    this.header("HACER", "CUANDO");
    if (!event) this.fail("Falta decir qué pasa en este CUANDO.");
    const known = this.windowed ? this.windowEvent(event, tokens.slice(1, -1)) : event;
    return { event: known, body: this.block("CUANDO", line) };
  }

  // -------------------------------------------------------------------------
  // Windows
  // -------------------------------------------------------------------------

  private readWindow(): void {
    const { line } = this.row;
    if (this.result.window) this.fail("VENTANA va una sola vez.");
    this.pos = 1;
    const title = this.quoted("el título de esta VENTANA", WINDOW_USAGE);
    const pieces: PieceDef[] = [];
    this.result.window = { line, title, pieces };
    this.lines("VENTANA", line, () => {
      const piece = this.piece();
      if (pieces.some(({ name }) => name === piece.name)) {
        this.fail(`Ya hay una pieza que se llama ${clip(piece.name)}: elegí otro nombre.`);
      }
      if (pieces.length === MAX_PIECES) this.fail(`Una VENTANA tiene hasta ${MAX_PIECES} piezas.`);
      pieces.push(piece);
    });
  }

  /** The last thing of a line: a text of the window. */
  private quoted(what: string, usage: string): string {
    const { token } = this;
    if (token?.type !== "text") this.fail(`Falta ${what} entre comillas: se escribe ${usage}.`);
    if (token.text.length > MAX_PIECE_TEXT) this.fail("El texto pasa los 2.000 caracteres.");
    this.pos += 1;
    this.lineEnd();
    return token.text;
  }

  private piece(): PieceDef {
    const { line, tokens } = this.row;
    const kind = PIECES.find((word) => this.isWord(word, tokens[0]));
    if (!kind) {
      const close = closest(tokens[0]!.text, PIECES);
      this.fail(`Adentro de una VENTANA solo van piezas: ${PIECES.slice(0, -1).join(", ")} o LIENZO.${didYouMean(close)}`);
    }
    this.result.used.add(kind);
    this.pos = 1;
    if (this.token?.type !== "word") this.fail(`Falta el nombre de este ${kind}: se escribe ${PIECE_USAGE[kind]}.`);
    const name = this.name("el nombre");
    const broken = this.brokenName(1);
    if (broken) this.failName(broken);
    this.later.push({
      line,
      check: () => {
        if (!this.result.objects.some((object) => object.name === name)) return;
        throw new Problem(line, `Ya hay un OBJETO que se llama ${clip(name)}: elegí otro nombre.`);
      }
    });
    if (kind !== "LIENZO") return { line, name, kind, text: this.quoted(`el texto de este ${kind}`, PIECE_USAGE[kind]) };
    this.lineEnd();
    return { line, name, kind, text: "" };
  }

  /** Checks, once every piece was read, that this one is there and can do what is asked. */
  private mention(name: string, by: string, wanted?: PieceKind): void {
    const { line } = this.row;
    const check = () => {
      const { pieces } = this.result.window!;
      const piece = pieces.find((one) => one.name === name);
      if (!piece) {
        const close = closest(name, pieces.map((one) => one.name), 40);
        throw new Problem(line, `No hay una pieza que se llame ${clip(name)}.${didYouMean(close)}`);
      }
      if (wanted && piece.kind !== wanted) {
        throw new Problem(line, `${by} solo funciona con un ${wanted}, y ${clip(name)} es un ${piece.kind}.`);
      }
    };
    this.later.push({ line, check });
  }

  /** An event of the catalog, always written in the same way. */
  private windowEvent(written: string, words: Token[]): string {
    const [first, second] = words;
    const verbs = [...PIECE_EVENTS.keys(), KEY_EVENT];
    const verb = verbs.find((word) => this.isWord(fold(word), first));
    if (!verb) {
      const plain = words.map(({ text }) => text).join(" ");
      const other = OTHER_EVENTS.find((event) => fold(event) === fold(plain));
      if (other) return other;
      const near = closest(first!.text, verbs);
      const [start] = OTHER_EVENTS.filter((event) => fold(event.split(" ")[0]!) === fold(first!.text));
      const close = near ? [near, ...words.slice(1).map(({ text }) => text)].join(" ") : closest(plain, OTHER_EVENTS, 20) || start;
      if (close) this.fail(`No existe el evento "${clip(written)}".${didYouMean(clip(close))}`);
      this.fail(
        `No existe el evento "${clip(written)}": los que hay son ${[...verbs, ...OTHER_EVENTS.slice(0, -1)].join(", ")} y ${OTHER_EVENTS.at(-1)}.`
      );
    }
    if (words[2]) this.fail(`Sobra "${clip(words[2].text)}" en esta línea.`);
    if (verb === KEY_EVENT) {
      const key = second && keyName(second.text);
      if (key) return `${verb} ${key}`;
      const close = second && closest(second.text, KEYS, 20);
      const keys = `va una letra, un número o ${KEYS.slice(0, -1).join(", ")} o ${KEYS.at(-1)}.`;
      if (!second) this.fail(`Falta la tecla después de ${verb}: ${keys}`);
      this.fail(`No conozco la tecla "${clip(second.text)}"${close ? `.${didYouMean(close)}` : `: ${keys}`}`);
    }
    if (second?.type !== "word") this.fail(`Falta el nombre de la pieza después de ${verb}.`);
    this.mention(second.text, verb, PIECE_EVENTS.get(verb));
    return `${verb} ${second.text}`;
  }

  /** `HORA()` or `MOVER(sumar, 1, 2)`; undefined when this word is not of the device. */
  private deviceCall(text: string, folded: string): Expr | undefined {
    const found = this.windowed && !this.declared.has(text) ? DEVICE.get(folded) : undefined;
    if (!found) return undefined;
    const { usage, piece } = found;
    if (!this.isSign("(")) {
      // In lower case it can be a variable: only the program running knows.
      return text === folded ? this.fail(needsParentheses(text, usage)) : undefined;
    }
    this.result.used.add(folded);
    const args = this.args();
    if (!piece) return { kind: "device", name: folded, args };
    const [first, ...rest] = args;
    if (first?.kind !== "name") this.fail(`Primero va el nombre de una pieza, sin comillas: se escribe ${usage}.`);
    this.mention(first.name, folded, piece === "any" ? undefined : piece);
    return { kind: "device", name: folded, piece: first.name, args: rest };
  }

  // -------------------------------------------------------------------------
  // Instructions
  // -------------------------------------------------------------------------

  private statement(): Stmt {
    const { line } = this.row;
    const head = this.head();
    // In capital letters it is not a name, whatever comes after it.
    if (head && this.isSign("<-", this.row.tokens[1])) this.name("el nombre");
    this.pos = head ? 1 : 0;
    switch (head) {
      case "ESCRIBIR": {
        if (!this.token) this.fail("ESCRIBIR necesita algo para mostrar.");
        const args = [this.expression()];
        while (this.takeSign(",")) args.push(this.expression());
        if (this.token && this.row.tokens[this.pos - 1]!.type === "word") {
          if (this.token.type === "word" || ["!", "?", "¿"].includes(this.token.text)) this.fail(QUOTES_AND_COMMAS);
        }
        if (this.token && this.token.type !== "sign") this.fail(`Falta una coma antes de "${clip(this.token.text)}".`);
        this.lineEnd();
        return { kind: "print", line, args };
      }
      case "LEER": {
        if (this.windowed) this.fail(NO_ASK);
        if (!this.token) this.fail("Falta el nombre donde LEER guarda el dato.");
        const target = this.postfix();
        const broken = target.kind === "name" ? this.brokenName(1) : undefined;
        if (broken?.end === this.row.tokens.length) this.failName(broken);
        if (this.isSign(",")) this.fail("LEER guarda un solo dato por vez.");
        if (!isPlace(target)) this.fail("Después de LEER va el nombre donde se guarda el dato.");
        this.lineEnd();
        return { kind: "read", line, target };
      }
      case "SI": {
        const isOther = this.isWord("NO");
        const inside = this.open.at(-1);
        if (isOther) {
          const next = this.row.tokens[2];
          const isLine = next?.type === "word" && INSTRUCTIONS.includes(next.text);
          if (isLine || this.isWord("SI", next) || this.isWord("ENTONCES", next)) throw new Problem(line, ELSE_ALONE);
        }
        const test = this.expression();
        if (isOther && inside?.word === "SI") {
          if (!this.token) this.fail(ELSE_ALONE);
          inside.other ??= line;
        }
        this.header("ENTONCES", "SI");
        const yes: Stmt[] = [];
        const no: Stmt[] = [];
        if (this.lines("SI", line, () => yes.push(this.statement()), true) === "else") {
          no.push(...this.block("SI", line));
        }
        return { kind: "if", line, test, yes, no };
      }
      case "MIENTRAS": {
        const test = this.expression();
        this.header("HACER", "MIENTRAS");
        return { kind: "while", line, test, body: this.block("MIENTRAS", line) };
      }
      case "PARA": {
        const name = this.name("el nombre que cuenta en este PARA");
        const broken = this.brokenName(1);
        if (broken && this.isSign("<-", this.row.tokens[broken.end])) this.failName(broken);
        if (!this.takeSign("<-")) this.fail("Falta <- después del nombre de este PARA.");
        const from = this.expression();
        if (!this.takeWord("HASTA")) this.fail("Falta HASTA en este PARA.");
        const to = this.expression();
        const by = this.takeWord("PASO") ? this.expression() : undefined;
        this.header("HACER", "PARA");
        return { kind: "for", line, name, from, to, by, body: this.block("PARA", line) };
      }
      case "RETORNAR": {
        if (!this.open.some(({ word }) => ["FUNCION", "ACCION", "CONSTRUIR"].includes(word))) {
          this.fail("RETORNAR solo va adentro de una función.");
        }
        const value = this.expression();
        this.lineEnd();
        return { kind: "return", line, value };
      }
      case "SIEMPRE": {
        const name = this.name("el nombre de este SIEMPRE");
        if (!this.takeSign("=")) this.fail("Falta = después del nombre de este SIEMPRE.");
        const value = this.expression();
        this.lineEnd();
        return { kind: "formula", line, name, value };
      }
      case "TABLA":
        return this.table(line);
      case "MOSTRAR":
        return this.query(line);
      case "ACCION":
      case "CONSTRUIR":
      case "PRIVADO":
        this.fail(`${head} va adentro de una CLASE.`);
    }
    return this.plain(line);
  }

  /** `x <- 1`, `l[1] <- 2`, `o.dato <- 3` or a call. */
  private plain(line: number): Stmt {
    const { tokens } = this.row;
    const [first, second] = tokens;
    if (first!.type !== "word") this.fail(`Una línea no puede empezar con "${clip(first!.text)}".`);
    if (RESERVED.has(first!.text) && first!.text !== "ESTE") {
      if (this.isSign("<-", second)) this.name("el nombre");
      this.unknown();
    }
    const kind = PIECES.find((word) => this.isWord(word, first));
    if (kind && second?.type === "word" && (tokens[2]?.type === "text" || (this.windowed && !tokens[2]))) {
      this.fail(`${kind} va adentro de una VENTANA, antes de FIN VENTANA.`);
    }
    const isKeep = this.isSign("<-", second) || (this.isSign("(", second) && tokens.some((token) => this.isSign("<-", token)));
    const device = this.windowed && isKeep ? DEVICE.get(first!.text) : undefined;
    if (device) this.fail(`${first!.text} es del dispositivo: se lee con ${device.usage} y no se le puede guardar un valor.`);
    this.otherLanguage(first!, second);
    const broken = this.brokenName(0);
    const isKept = (at: number) => this.isSign("<-", tokens[at]) || this.isSign("=", tokens[at]) || this.isSign(":=", tokens[at]);
    if (broken && isKept(broken.end) && !tokens.some((token) => this.isWord("HASTA", token))) {
      if (FOREIGN_KINDS.has(fold(first!.text)) && broken.end === 2) this.toKeep(second!.text);
      this.failName(broken);
    }
    if (second?.type !== "sign") this.unknown();
    const target = this.postfix();
    const isCall = target.kind === "call" || target.kind === "device" || (target.kind === "path" && target.links.at(-1)!.kind === "action");
    if (this.isSign("<-") || (this.isSign("=") && isCall)) {
      if (!isPlace(target)) this.fail("Antes de <- va el nombre donde se guarda el valor.");
      this.pos += 1;
      const value = this.expression();
      this.lineEnd();
      return { kind: "assign", line, target, value };
    }
    if (!isCall) this.toKeep(this.row.source.slice(first!.start, tokens[this.pos - 1]!.end));
    this.lineEnd();
    return { kind: "call", line, call: target };
  }

  private toKeep(name: string): never {
    this.fail(`Para guardar un valor en ${clip(name)} se escribe ${clip(name)} <- valor.`);
  }

  /** Stops at a line that starts with an instruction of another language. */
  private otherLanguage(first: Token, second: Token | undefined): void {
    const here = FOREIGN_STARTS.get(fold(first.text));
    const isName = this.declared.has(first.text) || this.given.has(first.text);
    if (here && !isName && !this.isSign("=", second)) this.fail(writtenHere(first.text, here));
  }

  private table(line: number): Stmt {
    const name = this.name("el nombre de esta TABLA");
    if (!this.takeSign(":")) this.fail("Faltan los dos puntos después del nombre de esta TABLA.");
    const columns: string[] = [];
    do columns.push(this.name("el nombre de una columna"));
    while (this.takeSign(","));
    this.lineEnd();
    const rows: { line: number; cells: Expr[] }[] = [];
    this.lines("TABLA", line, () => {
      const cells = [this.expression()];
      while (this.takeSign(",")) cells.push(this.expression());
      this.lineEnd();
      if (cells.length !== columns.length) {
        this.fail(`Esta fila tiene ${cells.length} datos y la tabla ${clip(name)} tiene ${columns.length} columnas.`);
      }
      rows.push({ line: this.row.line, cells });
    });
    return { kind: "table", line, name, columns, rows };
  }

  private query(line: number): Stmt {
    if (!this.row.tokens.some((token) => this.isWord("DE", token))) {
      throw new Problem(line, "Para mostrar algo se usa ESCRIBIR: MOSTRAR es para las columnas de una TABLA.");
    }
    const columns: string[] = [];
    do columns.push(this.name("el nombre de la columna que se muestra"));
    while (this.takeSign(","));
    if (!this.takeWord("DE")) this.fail("Falta DE con el nombre de la tabla en este MOSTRAR.");
    const table = this.name("el nombre de la tabla");
    const where = this.takeWord("DONDE") ? this.expression() : undefined;
    this.lineEnd();
    return { kind: "query", line, columns, table, where };
  }

  /** Names the word that starts the line and the closest one of the language. */
  private unknown(): never {
    const [first, second] = this.row.tokens;
    const isEnd = this.isWord("FIN", first) && second?.type === "word";
    const written = isEnd ? `${first!.text} ${second.text}` : first!.text;
    const plain = fold(written).replace(" ", "");
    const close = closest(written, [...INSTRUCTIONS, "SI NO", ...ENDS, ...(this.windowed ? ["VENTANA", "FIN VENTANA"] : [])]);
    if (isEnd && close.replace(" ", "") === plain) this.fail(`Sobra "${clip(this.row.tokens[2]!.text)}" en esta línea.`);
    this.fail(`No conozco la instrucción "${clip(written)}".${didYouMean(close)}`);
  }

  // -------------------------------------------------------------------------
  // Expressions
  // -------------------------------------------------------------------------

  private expression(): Expr {
    return this.deeper(() => this.level(0));
  }

  private deeper(read: () => Expr): Expr {
    this.nest += 1;
    if (this.nest > MAX_NEST) this.fail("Hay demasiadas partes una adentro de otra en esta línea.");
    const expr = read();
    this.nest -= 1;
    return expr;
  }

  private level(level: number): Expr {
    const operators = LEVELS[level];
    if (!operators) return this.unary();
    if (operators.length === 0) return this.negation(level);
    const first = this.level(level + 1);
    const rest: { op: string; right: Expr }[] = [];
    for (let op = this.operator(operators); op; op = this.operator(operators)) {
      rest.push({ op, right: this.level(level + 1) });
      // Comparisons are made in pairs.
      if (operators.includes("==")) break;
    }
    if (rest.length > 0 && this.token?.type === "sign" && operators.includes("==") && operators.includes(this.token.text)) {
      this.fail("Cada comparación tiene dos partes: para juntar dos comparaciones se usa Y.");
    }
    if (operators.includes("==") && this.isSign("=")) this.fail("Para comparar se usa == en lugar de =.");
    return rest.length > 0 ? { kind: "chain", first, rest } : first;
  }

  private operator(operators: readonly string[]): string | undefined {
    const { token } = this;
    if (!token || token.type === "number" || token.type === "text") return undefined;
    // `x <-5` compares with a negative number.
    if (operators.includes("<") && this.isSign("<-") && this.row.tokens[this.pos + 1]?.start === token.end) {
      this.row.tokens.splice(this.pos, 1, { ...token, text: "<" }, { ...token, text: "-" });
    }
    const text = token.type === "word" ? fold(token.text) : this.token!.text;
    if (!operators.includes(text)) return undefined;
    if (token.type === "word") this.useWord();
    else this.pos += 1;
    return text;
  }

  private negation(level: number): Expr {
    if (!this.isWord("NO")) return this.level(level + 1);
    const next = this.row.tokens[this.pos + 1];
    const isName =
      this.token!.text !== "NO" &&
      (!next ||
        (next.type === "word" && AFTER_NAME.has(fold(next.text))) ||
        (next.type === "sign" && (next.text !== "(" || this.declared.has(this.token!.text))));
    if (isName) return this.level(level + 1);
    this.useWord();
    return { kind: "not", of: this.deeper(() => this.negation(level)) };
  }

  private unary(): Expr {
    if (!this.takeSign("-")) return this.postfix();
    return { kind: "minus", of: this.deeper(() => this.unary()) };
  }

  private postfix(): Expr {
    const base = this.primary();
    const links: Link[] = [];
    for (;;) {
      if (this.takeSign("[")) {
        links.push({ kind: "index", at: this.expression() });
        if (!this.takeSign("]")) this.fail("Falta cerrar un corchete.");
      } else if (this.takeSign(".")) {
        const name = this.name("el nombre después del punto");
        links.push(this.isSign("(") ? { kind: "action", name, args: this.args() } : { kind: "field", name });
      } else break;
    }
    return links.length > 0 ? { kind: "path", base, links } : base;
  }

  /** What goes between parentheses or brackets, separated by commas. */
  private args(close = ")"): Expr[] {
    this.pos += 1;
    const items: Expr[] = [];
    if (this.takeSign(close)) return items;
    do items.push(this.expression());
    while (this.takeSign(","));
    if (!this.takeSign(close)) this.fail(`Falta cerrar un ${close === ")" ? "paréntesis" : "corchete"}.`);
    return items;
  }

  private primary(): Expr {
    const { token } = this;
    if (!token) this.fail("Falta un valor al final de la línea.");
    if (token.type === "number" || token.type === "text") {
      this.pos += 1;
      return { kind: "value", value: token.type === "number" ? Number(token.text) : token.text };
    }
    if (this.isSign("[")) return { kind: "list", items: this.args("]") };
    if (this.isSign("(")) {
      if (this.isLambda()) {
        const params = this.params();
        this.pos += 1;
        return { kind: "lambda", params, body: this.expression() };
      }
      this.pos += 1;
      const inner = this.expression();
      if (!this.takeSign(")")) this.fail("Falta cerrar un paréntesis.");
      return inner;
    }
    if (this.isSign("!")) this.fail(writtenHere("!", "NO"));
    if (token.type === "sign") this.fail(`Falta un valor antes de "${token.text}".`);
    return this.word(token);
  }

  private word({ text }: Token): Expr {
    const folded = fold(text);
    const next = this.row.tokens[this.pos + 1];
    if (folded === "NUEVO" && (text === "NUEVO" || next?.type === "word")) {
      this.useWord();
      const name = this.name("el nombre de la clase después de NUEVO");
      if (!this.isSign("(")) this.fail("Faltan los paréntesis después del nombre.");
      return { kind: "new", name, args: this.args() };
    }
    if (text === "ESTE") {
      this.useWord();
      return { kind: "self" };
    }
    if (CONSTANTS.has(folded)) this.result.used.add(folded);
    if (text === "verdadero" || text === "falso" || text === "NADA") {
      this.pos += 1;
      return { kind: "value", value: CONSTANTS.get(folded)! };
    }
    const asks = ["LEER", "INPUT", "READ"].includes(folded) && (text === "LEER" || this.isSign("(", next));
    if (asks && !this.declared.has(text) && !this.given.has(text)) this.fail(this.windowed ? NO_ASK : ASK);
    if (RESERVED.has(text)) this.fail(`Falta un valor antes de ${text}.`);
    this.pos += 1;
    const device = this.deviceCall(text, folded);
    if (device) return device;
    if (!this.isSign("(")) return { kind: "name", name: text, folded };
    if (!this.declared.has(text) && BUILTINS.has(folded)) this.result.used.add(folded);
    return { kind: "call", name: text, folded, args: this.args() };
  }

  /** `(a, b) ->` */
  private isLambda(): boolean {
    const { tokens } = this.row;
    let at = this.pos + 1;
    while (tokens[at]?.type === "word") {
      at += 1;
      if (!this.isSign(",", tokens[at])) break;
      at += 1;
    }
    return this.isSign(")", tokens[at]) && this.isSign("->", tokens[at + 1]);
  }
}

/** Whether a value can be kept there: `x`, `l[1]` or `o.dato`. */
const isPlace = (expr: Expr) =>
  expr.kind === "name" || (expr.kind === "path" && expr.links.at(-1)!.kind !== "action");

const newClass = (name: string): ClassDef => ({ name, fields: [], actions: new Map(), secrets: new Set() });

export const didYouMean = (close: string | undefined) => (close ? ` ¿Quisiste escribir ${close}?` : "");
export const needsParentheses = (name: string, usage: string) =>
  `${fold(name)} es una función del dispositivo: se escribe ${usage}.`;

/** The one that is written almost like a word, or nothing. */
export function closest(written: string, words: Iterable<string>, longest = 14): string {
  const plain = fold(written).replace(" ", "");
  let close = "";
  let best = plain.length > 4 ? 3 : 2;
  if (plain.length < 2 || plain.length > longest) return close;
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
