import { BUILTINS } from "./builtins.js";
import { FOREIGN_BEFORE, FOREIGN_KINDS, FOREIGN_PARTS, FOREIGN_STARTS, writtenHere } from "./foreign.js";
import type { ErrorCode } from "./codes.js";
import { BLOCKS, clip, closest, didYouMean, fold, INSTRUCTIONS, Problem, TOP_BLOCKS, type Row, type Token } from "./lexer.js";
import { isModule, moduleNamed, notImported, unknownModule } from "./modules.js";
import { isAction, missingMember } from "./window.js";

/** What a program says, ready to run. */

export type Expr =
  | { kind: "value"; value: number | string | boolean | null }
  /** `folded` finds a word of the language however it was written. */
  | { kind: "name"; name: string; folded: string }
  | { kind: "self" }
  /** `lines` has the one of each value, when it takes several. */
  | { kind: "list"; items: Expr[]; lines?: number[] }
  | { kind: "not" | "minus"; of: Expr }
  /** Operators of the same level, from left to right. */
  | { kind: "chain"; first: Expr; rest: { op: string; right: Expr }[] }
  | { kind: "call"; name: string; folded: string; args: Expr[] }
  | { kind: "json"; entries: [name: string, value: Expr][]; lines?: number[] }
  /** `module` when it is `NUEVO pantalla.Boton(...)`. */
  | { kind: "new"; module?: string; name: string; args: Expr[] }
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
  /** With two names, the first one is for the key or the position. */
  | { kind: "each"; names: string[]; of: Expr; body: Stmt[] }
  | { kind: "return"; value: Expr }
  | { kind: "call"; call: Expr }
  | { kind: "formula"; name: string; value: Expr }
  | { kind: "table"; name: string; columns: string[]; rows: { line: number; cells: Expr[] }[] }
  | { kind: "query"; columns: string[]; table: string; where?: Expr }
);

export interface Func {
  name: string;
  params: string[];
  /** The variables of the program that it uses. */
  uses?: ReadonlySet<string>;
  line: number;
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
  /** Modules, with the line that imports each one. */
  imports: Map<string, number>;
  main: Stmt[];
  /** Names that get a value out of any function, before or after they have it. */
  shared?: ReadonlySet<string>;
  /** Words of the language that the program uses as such. */
  used: Set<string>;
}

const FEMALE = ["FUNCION", "CLASE", "ACCION", "TABLA"];
const ENDS = BLOCKS.map((word) => `FIN ${word}`);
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
/** What other languages, and other instructions, write where PARA CADA has EN. */
const OTHER_IN = new Set(["DE", "IN", "OF"]);
const MAX_NEST = 50;

const NO_START = "Falta INICIO: el programa empieza con esa palabra.";
const ELSE_ALONE = "SI NO va solo en su línea: la otra condición va en un SI adentro, en la línea de abajo.";
const QUOTES_AND_COMMAS = "Un texto va entre comillas, y las cosas que se muestran se separan con comas.";
const ASK = "Para pedir un dato se usa LEER en su propia línea.";
const NO_WHEN = 'En un programa con ventana se usa pieza.cuando("tocar", funcion) en lugar de CUANDO.';
const NO_ASK = "LEER no va en un programa que abre una ventana: para pedir un dato se usa un Campo.";

/** `fragment` accepts a program without INICIO, as the ones on some cards. */
export function parse(rows: Row[], fragment = false): Program {
  return new Parser(rows).program(fragment);
}

/** `IMPORTAR pantalla`: anywhere else that word is a name. */
export function isImport({ tokens: [first, second] }: Row): boolean {
  return first?.type === "word" && fold(first.text) === "IMPORTAR" && second?.type !== "sign";
}

/** Whether a program opens a window instead of running to its end. */
export const opensWindow = (rows: readonly Row[]) => rows.some((row) => isImport(row) && row.tokens[1]?.text === "pantalla");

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
  /** Names that get a value out of any function: the ones that USA can ask for. */
  private readonly shared = new Set<string>();
  private readonly windowed: boolean;
  /** Names that keep a new piece somewhere, with its kind. */
  private readonly pieces: ReadonlyMap<string, string>;
  private readonly contracts = new Map<string, { name: string; actions: string[] }>();
  private readonly result: Program = {
    functions: new Map(),
    classes: new Map(),
    objects: [],
    handlers: [],
    imports: new Map(),
    main: [],
    shared: this.shared,
    used: new Set()
  };

  constructor(private readonly rows: Row[]) {
    this.windowed = opensWindow(rows);
    this.row = rows[0] ?? { line: 1, source: "", tokens: [] };
    this.declared = new Set(
      rows.flatMap(({ tokens: [first, second] }) =>
        first?.type === "word" && second?.type === "word" && fold(first.text) === "FUNCION" ? [second.text] : []
      )
    );
    this.pieces = new Map(
      rows.flatMap(({ tokens: [name, , make, module, , kind] }) =>
        name && kind && this.isWord("NUEVO", make) && module?.text === "pantalla" ? [[name.text, kind.text] as const] : []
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
      if (isImport(this.row)) {
        this.readImport();
        continue;
      }
      if (this.windowed && head === "CUANDO") this.fail("when-in-window", NO_WHEN);
      if (head && head !== "INICIO") this.result.used.add(head);
      if (head === "INICIO") {
        if (started) this.fail("start-repeated", "INICIO va una sola vez.");
        started = true;
        this.useWord();
        this.lineEnd();
        result.main.push(...this.block("INICIO", line));
        finished = true;
      } else if (finished && !free) {
        if (head && TOP_BLOCKS.includes(head)) this.fail("block-in-block", `${head} va antes de INICIO, no después de FIN.`);
        this.fail("after-end", "Después de FIN no va nada más.");
      }
      else if (head === "FUNCION") this.addNew(result.functions, this.func("FUNCION"));
      else if (head === "CLASE") this.readClass();
      else if (head === "CONTRATO") this.readContract();
      else if (head === "OBJETO") this.readObject();
      else if (head === "CUANDO") result.handlers.push(this.readHandler());
      else {
        const end = this.closing();
        if (end === "FIN" && !free) this.fail("start-missing", NO_START, outside || line);
        if (end) this.strayEnd(end);
        outside ||= line;
        result.main.push(this.statement());
      }
    }
    if (!free && (started ? outside > 0 : !fragment)) {
      this.fail("start-missing", NO_START, outside || this.row.line);
    }
    for (const func of result.functions.values()) this.checkUses(func);
    return result;
  }

  private readImport(): void {
    const { line, tokens } = this.row;
    const { imports } = this.result;
    const module = tokens[1];
    if (this.at - 1 > imports.size) this.fail("import-late", "IMPORTAR va al principio, antes que todo lo demás.");
    if (!module || module.type === "number") this.fail("import-form", "Falta el nombre del módulo: se escribe IMPORTAR pantalla.");
    if (module.type === "text") this.fail("import-form", `El nombre del módulo va sin comillas: IMPORTAR ${clip(module.text)}.`);
    if (tokens[2]) this.fail("import-form", "Cada módulo va en su propia línea, con su IMPORTAR.");
    if (!isModule(module.text)) this.fail("module-unknown", unknownModule(module.text));
    const name = moduleNamed(module.text);
    if (imports.has(name)) this.fail("import-repeated", `El módulo ${name} ya está importado más arriba.`);
    this.result.used.add("IMPORTAR");
    imports.set(name, line);
  }

  /** What a function says that it uses has to be a variable of the program. */
  private checkUses({ name, uses = new Set(), line }: Func): void {
    const { functions, objects, imports } = this.result;
    for (const used of uses) {
      if (this.shared.has(used)) continue;
      if (functions.has(used) || imports.has(moduleNamed(used)) || objects.some((object) => object.name === used)) {
        this.fail("uses-not-needed", `${clip(used)} no va en USA: ya se puede usar en cualquier parte.`, line);
      }
      const message = `${clip(name)} USA ${clip(used)}, pero el programa no tiene ninguna variable que se llame así.`;
      this.fail("uses-unknown", message + didYouMean(closest(used, this.shared)), line);
    }
  }

  // -------------------------------------------------------------------------
  // Lines
  // -------------------------------------------------------------------------

  /** What stopped the reading may be written as in another language: that explains more. */
  private fail(code: ErrorCode, message: string, line?: number): never {
    const here = (this.token ?? this.row.tokens.at(-1))?.line ?? this.row.line;
    const isHere = line === undefined || line === this.row.line;
    const foreign = isHere ? this.foreign() : undefined;
    if (foreign) throw new Problem(here, ...foreign);
    throw new Problem(line ?? here, code, message);
  }

  /** The line of what was read last: where something that is missing had to be. */
  private get lineBefore(): number {
    return this.row.tokens[this.pos - 1]!.line;
  }

  /** How the part where the reading stopped is written here. */
  private foreign(): [ErrorCode, string] | undefined {
    const { token, pos } = this;
    const { tokens } = this.row;
    if (!token || pos === 0) return undefined;
    const twice = this.shortcut();
    if (twice) return ["shortcut-sign", twice];
    if (this.isSign(";")) return ["semicolon", "El punto y coma no se usa: cada instrucción va en su línea."];
    // At the end of a line it is part of a text without quotes.
    if (this.isSign("!") && !tokens[pos + 1]) return undefined;
    if (this.isSign("=>") && this.isArrow()) return ["foreign-word", writtenHere("=>", "->")];
    const before = tokens[pos - 1]!;
    const missed = before.type === "word" ? FOREIGN_BEFORE.get(fold(before.text)) : undefined;
    if (missed && token.type === "word") return ["foreign-word", writtenHere(before.text, missed)];
    const here = token.type === "text" ? undefined : FOREIGN_PARTS.get(fold(token.text));
    return here ? ["foreign-word", writtenHere(token.text, here)] : undefined;
  }

  /** `n++` and `n--`, which count and keep at the same time. */
  private shortcut(): string | undefined {
    const next = this.row.tokens[this.pos + 1];
    const isLess = this.isSign("-") && next && this.isSign("-", next) && (this.pos === 0 || !this.row.tokens[this.pos + 2]);
    if (!isLess && !this.isSign("++")) return undefined;
    return `En este lenguaje no existe ${isLess ? "--" : "++"}: ${isLess ? "restar" : "sumar"} es una cuenta y guardar es otro paso.`;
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
    this.fail("name-broken", `Un nombre no lleva espacios ni guiones: podés escribir ${clip(name)}.`);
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
    return text === "FIN" || text === "SI NO" || ENDS.includes(text) ? text : undefined;
  }

  private strayEnd(end: string): never {
    if (end === "SI NO") this.fail("else-stray", "Este SI NO sobra: no hay un SI que lo espere.");
    this.fail("end-stray", `${end} no cierra nada: falta su ${end.slice(4) || "INICIO"} antes.`);
  }

  private unclosed({ word, line }: Block): never {
    const from = word === "SI" ? this.open.find((block) => block.other) : undefined;
    if (from) {
      this.fail(
        "else-condition",
        `Si este SI NO es del SI de la línea ${from.line}, va solo en su línea: la otra condición va en un SI adentro.`,
        from.other
      );
    }
    const end = word === "INICIO" ? "FIN" : `FIN ${word}`;
    this.fail("end-missing", `Falta ${end} para cerrar ${FEMALE.includes(word) ? "esta" : "este"} ${word}.`, line);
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
        const isBare = end === "FIN" && !this.open.some((block) => block.word === "INICIO" || block.other);
        if (isBare) {
          const what = `${FEMALE.includes(word) ? "la" : "el"} ${word} de la línea ${line}`;
          this.fail("end-bare", `Este FIN no dice qué cierra: lo que está abierto es ${what}.`);
        }
        if (outer || end === "FIN") this.unclosed(own);
        this.strayEnd(end);
      }
      if (isImport(this.row) && this.row.tokens[1]) this.readImport();
      const head = this.head();
      if (this.windowed && head === "CUANDO") this.fail("when-in-window", NO_WHEN);
      if (head && TOP_BLOCKS.includes(head)) {
        if (head === "FUNCION" && word === "CLASE") {
          this.fail("function-in-class", "Adentro de una CLASE se escribe ACCION en lugar de FUNCION; si la clase ya terminó, falta FIN CLASE.");
        }
        if (head === "FUNCION" && word === "OBJETO") {
          this.fail("function-in-class", "Adentro de un OBJETO se escribe ACCION en lugar de FUNCION; si el objeto ya terminó, falta FIN OBJETO.");
        }
        if (this.open[0]!.word !== "INICIO") this.unclosed(own);
        if (head === "INICIO") this.fail("start-repeated", "INICIO va una sola vez.");
        this.fail("block-in-block", `${head} va antes de INICIO.`);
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
    if (this.token) this.fail("surplus", `Sobra "${clip(this.token.text)}" en esta línea.`);
  }

  /** The word that finishes the header of a block. */
  private header(word: string, block: string): void {
    if (!this.takeWord(word)) {
      if (this.row.tokens.slice(this.pos).some((token) => this.isWord(word, token))) this.lineEnd();
      this.fail("header-end-missing", `Falta ${word} al final de ${FEMALE.includes(block) ? "esta" : "este"} ${block}.`);
    }
    if (this.token) this.fail("header-line", `Después de ${word} se sigue en la línea de abajo.`);
  }

  // -------------------------------------------------------------------------
  // Definitions
  // -------------------------------------------------------------------------

  private addNew<T extends { name: string }>(all: Map<string, T>, item: T, line = this.row.line): void {
    if (all.has(item.name)) this.fail("name-repeated", `El nombre ${clip(item.name)} ya está usado en otra definición.`, line);
    all.set(item.name, item);
  }

  /** `free` when it is not the name of something new. */
  private name(what: string, free = false): string {
    const { token } = this;
    if (token?.type !== "word") this.fail("name-missing", `Falta ${what}.`);
    if (RESERVED.has(token.text)) this.fail("name-reserved", `${token.text} es una palabra del lenguaje: elegí otro nombre.`);
    if (!free) this.notModule(token.text);
    this.pos += 1;
    return token.text;
  }

  private notModule(name: string): void {
    if (this.result.imports.has(moduleNamed(name))) this.fail("name-of-module", `${name} es el nombre de un módulo importado: elegí otro nombre.`);
  }

  private params(): string[] {
    if (!this.takeSign("(")) {
      const broken = this.brokenName(this.pos - 1);
      if (broken) this.failName(broken);
      this.fail("parentheses-missing", "Faltan los paréntesis después del nombre.");
    }
    const names: string[] = [];
    if (this.takeSign(")")) return names;
    do names.push(this.name("el nombre de un dato"));
    while (this.takeSign(","));
    if (!this.takeSign(")")) {
      const broken = this.brokenName(this.pos - 1);
      if (broken) this.failName(broken);
      this.fail("parenthesis-unclosed", "Falta cerrar un paréntesis.");
    }
    return names;
  }

  private func(word: "FUNCION" | "ACCION" | "CONSTRUIR"): Func {
    const { line } = this.row;
    this.pos = 1;
    const name = word === "CONSTRUIR" ? word : this.name(`el nombre de esta ${word}`);
    const params = this.params();
    const uses = word === "FUNCION" && this.takeWord("USA") ? this.uses(name, params) : undefined;
    this.lineEnd();
    return { name, params, uses, line, body: this.block(word, line) };
  }

  private uses(name: string, params: readonly string[]): Set<string> {
    const names = new Set<string>();
    do names.add(this.name("el nombre de una variable después de USA", true));
    while (this.takeSign(","));
    const both = params.find((param) => names.has(param));
    if (both) {
      const message = `${clip(both)} es a la vez un dato que recibe ${clip(name)} y una variable de su USA: ponele otro nombre al dato.`;
      this.fail("uses-parameter", message);
    }
    return names;
  }

  private readClass(): void {
    const { line } = this.row;
    const { classes } = this.result;
    this.pos = 1;
    const def = newClass(this.name("el nombre de esta CLASE"));
    if (this.takeWord("HEREDA")) {
      const parent = this.name("el nombre de la clase de la que hereda");
      def.parent = classes.get(parent) ?? this.fail("class-unknown", `La clase ${clip(parent)} no existe antes de esta línea.`);
    }
    if (this.takeWord("CUMPLE")) {
      const contract = this.name("el nombre del contrato");
      def.contract =
        this.contracts.get(contract) ?? this.fail("contract-unknown", `El contrato ${clip(contract)} no existe antes de esta línea.`);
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
      this.fail("name-repeated", `El nombre ${clip(def.name)} ya está usado en otra definición.`, line);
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
        else if (head) this.fail("class-line", `${head} no va suelto adentro de ${FEMALE.includes(word) ? "una" : "un"} ${word}.`);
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
      if (this.head() !== "ACCION") this.fail("contract-line", "Un CONTRATO solo nombra acciones.");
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
    if (!event) this.fail("event-missing", "Falta decir qué pasa en este CUANDO.");
    return { event, body: this.block("CUANDO", line) };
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
        if (!this.token) this.fail("print-empty", "ESCRIBIR necesita algo para mostrar.");
        const args = [this.expression()];
        while (this.takeSign(",")) args.push(this.expression());
        if (this.token && this.row.tokens[this.pos - 1]!.type === "word") {
          if (this.token.type === "word" || ["!", "?", "¿"].includes(this.token.text)) this.fail("quotes-missing", QUOTES_AND_COMMAS);
        }
        if (this.token && this.token.type !== "sign") this.fail("comma-missing", `Falta una coma antes de "${clip(this.token.text)}".`);
        this.lineEnd();
        return { kind: "print", line, args };
      }
      case "LEER": {
        if (this.windowed) this.fail("ask-in-window", NO_ASK);
        if (!this.token) this.fail("read-form", "Falta el nombre donde LEER guarda el dato.");
        const target = this.postfix();
        const broken = target.kind === "name" ? this.brokenName(1) : undefined;
        if (broken?.end === this.row.tokens.length) this.failName(broken);
        if (this.isSign(",")) this.fail("read-form", "LEER guarda un solo dato por vez.");
        if (!isPlace(target)) this.fail("read-form", "Después de LEER va el nombre donde se guarda el dato.");
        this.keepsIn(target);
        this.lineEnd();
        return { kind: "read", line, target };
      }
      case "SI": {
        const isOther = this.isWord("NO");
        const inside = this.open.at(-1);
        if (isOther) {
          const next = this.row.tokens[2];
          const isLine = next?.type === "word" && INSTRUCTIONS.includes(next.text);
          if (isLine || this.isWord("SI", next) || this.isWord("ENTONCES", next)) throw new Problem(line, "else-condition", ELSE_ALONE);
        }
        const test = this.expression();
        if (isOther && inside?.word === "SI") {
          if (!this.token) this.fail("else-condition", ELSE_ALONE);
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
        // `PARA cada <- 1` counts with a variable called like that.
        if (this.isWord("CADA") && this.row.tokens[2]?.type !== "sign") return this.each(line);
        this.lacksEach();
        const name = this.name("el nombre que cuenta en este PARA");
        const broken = this.brokenName(1);
        if (broken && this.isSign("<-", this.row.tokens[broken.end])) this.failName(broken);
        if (!this.takeSign("<-")) this.fail("for-arrow-missing", "Falta <- después del nombre de este PARA.");
        const from = this.expression();
        if (!this.takeWord("HASTA")) this.fail("until-missing", "Falta HASTA en este PARA.");
        this.share(name);
        const to = this.expression();
        const by = this.takeWord("PASO") ? this.expression() : undefined;
        this.header("HACER", "PARA");
        return { kind: "for", line, name, from, to, by, body: this.block("PARA", line) };
      }
      case "RETORNAR": {
        if (!this.isInFunction) {
          this.fail("return-outside", "RETORNAR solo va adentro de una función.");
        }
        const value = this.expression();
        this.valueEnd(1);
        return { kind: "return", line, value };
      }
      case "SIEMPRE": {
        const name = this.name("el nombre de este SIEMPRE");
        if (!this.takeSign("=")) this.fail("value-missing", "Falta = después del nombre de este SIEMPRE.");
        this.share(name);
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
        this.fail("class-line", `${head} va adentro de una CLASE.`);
    }
    return this.plain(line);
  }

  /** `x <- 1`, `l[1] <- 2`, `o.dato <- 3` or a call. */
  private plain(line: number): Stmt {
    const { tokens } = this.row;
    const [first, second] = tokens;
    const twice = this.shortcut();
    if (twice) this.fail("shortcut-sign", twice);
    if (first!.type !== "word") this.fail("line-start-sign", `Una línea no puede empezar con "${clip(first!.text)}".`);
    if (RESERVED.has(first!.text) && first!.text !== "ESTE") {
      if (this.isSign("<-", second)) this.name("el nombre");
      this.unknown();
    }
    this.otherLanguage(first!, second);
    const broken = this.brokenName(0);
    const isKept = (at: number) => this.isSign("<-", tokens[at]) || this.isSign("=", tokens[at]) || this.isSign(":=", tokens[at]);
    if (broken && isKept(broken.end) && !tokens.some((token) => this.isWord("HASTA", token))) {
      if (FOREIGN_KINDS.has(fold(first!.text)) && broken.end === 2) this.toKeep(second!.text);
      this.failName(broken);
    }
    if (second?.type !== "sign") this.unknown();
    const target = this.postfix();
    const isCall = target.kind === "call" || (target.kind === "path" && target.links.at(-1)!.kind === "action");
    if (this.isSign("<-") || (this.isSign("=") && isCall)) {
      if (!isPlace(target)) this.fail("assign-target", "Antes de <- va el nombre donde se guarda el valor.");
      this.keepsIn(target);
      this.pos += 1;
      const from = this.pos;
      const value = this.expression();
      this.valueEnd(from);
      return { kind: "assign", line, target, value };
    }
    const last = target.kind === "path" ? target.links.at(-1)! : undefined;
    if (this.windowed && last?.kind === "field" && isAction(last.name)) {
      this.fail("member-form", `Faltan los paréntesis después de ${last.name}.`);
    }
    const kind = target.kind === "path" && target.base.kind === "name" && target.links.length === 1 && this.pieces.get(target.base.name);
    const missing = kind && last?.kind === "field" && !this.token ? missingMember(kind, last.name) : undefined;
    if (missing) this.fail("member-unknown", missing);
    if (!isCall) this.toKeep(this.row.source.slice(first!.start, tokens[this.pos - 1]!.end));
    this.lineEnd();
    return { kind: "call", line, call: target };
  }

  /** `PARA CADA clave, valor EN dato HACER` */
  private each(line: number): Stmt {
    this.pos = 2;
    this.result.used.add("PARA CADA");
    if (!this.token) this.fail("name-missing", "Falta el nombre después de CADA.");
    const names: string[] = [];
    do {
      const next = this.row.tokens[this.pos + 1];
      const isName = next && (this.isWord("EN", next) || this.isSign(",", next));
      if (this.isWord("EN") && !isName) this.fail("name-missing", "Falta el nombre antes de EN.");
      names.push(this.name("un nombre en este PARA CADA"));
    } while (this.takeSign(","));
    if (names.length > 2) this.fail("each-form", "Un PARA CADA lleva uno o dos nombres, y este tiene más.");
    if (names[0] === names[1]) this.fail("each-form", `El nombre ${clip(names[0]!)} está dos veces en este PARA CADA.`);
    const other = this.token && OTHER_IN.has(fold(this.token.text)) ? this.token.text : undefined;
    if (other) this.fail("each-form", `En un PARA CADA, antes de lo que se recorre va EN, no ${other}.`);
    if (!this.isWord("EN")) this.fail("each-form", "Falta EN en este PARA CADA: va antes de lo que se recorre.");
    this.pos += 1;
    const of = this.expression();
    this.header("HACER", "PARA");
    for (const name of names) this.share(name);
    return { kind: "each", line, names, of, body: this.block("PARA", line) };
  }

  /** Stops at `PARA x EN lista`, which goes over something without saying CADA. */
  private lacksEach(): void {
    const { tokens, source } = this.row;
    const at = this.isSign(",", tokens[2] ?? tokens[0]) ? 4 : 2;
    const word = tokens[at];
    if (word?.type !== "word" || !["EN", "IN", "OF"].includes(fold(word.text)) || tokens.some((token) => this.isWord("HASTA", token))) return;
    const names = clip(source.slice(tokens[1]!.start, tokens[at - 1]!.end));
    this.fail("each-form", `Falta CADA: para recorrer datos se escribe PARA CADA ${names} EN.`);
  }

  private get isInFunction(): boolean {
    return this.open.some(({ word }) => ["FUNCION", "ACCION", "CONSTRUIR"].includes(word));
  }

  /** Remembers a name that all the functions can ask for with USA. */
  private share(name: string): void {
    if (!this.isInFunction) this.shared.add(name);
  }

  /** Looks at the place where a value is going to be kept. */
  private keepsIn(target: Expr): void {
    if (target.kind !== "name") return;
    this.notModule(target.name);
    this.share(target.name);
  }

  /** The end of a line that keeps or gives back one value, which starts at a position. */
  private valueEnd(from: number): void {
    if (this.isSign(",") && this.row.tokens.slice(from, this.pos).some(({ type }) => type === "text")) {
      this.fail("comma-not-join", "Una coma no une textos: acá va uno solo, y quedó algo después de la coma.");
    }
    this.lineEnd();
  }

  private toKeep(name: string): never {
    this.fail("assign-form", `Para guardar un valor en ${clip(name)} se escribe ${clip(name)} <- valor.`);
  }

  /** Stops at a line that starts with an instruction of another language. */
  private otherLanguage(first: Token, second: Token | undefined): void {
    const here = FOREIGN_STARTS.get(fold(first.text));
    const isName = this.declared.has(first.text) || this.given.has(first.text);
    if (!here || isName || this.isSign("=", second)) return;
    const isEach = second && this.isWord("FOR", first) && this.isWord("EACH", second);
    this.fail("foreign-word", isEach ? writtenHere(`${first.text} ${second.text}`, "PARA CADA") : writtenHere(first.text, here));
  }

  private table(line: number): Stmt {
    const name = this.name("el nombre de esta TABLA");
    if (!this.takeSign(":")) this.fail("table-form", "Faltan los dos puntos después del nombre de esta TABLA.");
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
        this.fail("table-form", `Esta fila tiene ${cells.length} datos y la tabla ${clip(name)} tiene ${columns.length} columnas.`);
      }
      rows.push({ line: this.row.line, cells });
    });
    return { kind: "table", line, name, columns, rows };
  }

  private query(line: number): Stmt {
    if (!this.row.tokens.some((token) => this.isWord("DE", token))) {
      throw new Problem(line, "show-form", "Para mostrar algo se usa ESCRIBIR: MOSTRAR es para las columnas de una TABLA.");
    }
    const columns: string[] = [];
    do columns.push(this.name("el nombre de la columna que se muestra"));
    while (this.takeSign(","));
    if (!this.takeWord("DE")) this.fail("show-form", "Falta DE con el nombre de la tabla en este MOSTRAR.");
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
    const close = closest(written, [...INSTRUCTIONS, "SI NO", ...ENDS, ...(second ? ["IMPORTAR"] : [])]);
    if (isEnd && close.replace(" ", "") === plain) this.fail("surplus", `Sobra "${clip(this.row.tokens[2]!.text)}" en esta línea.`);
    this.fail("instruction-unknown", `No conozco la instrucción "${clip(written)}".${didYouMean(close)}`);
  }

  // -------------------------------------------------------------------------
  // Expressions
  // -------------------------------------------------------------------------

  private expression(): Expr {
    return this.deeper(() => this.level(0));
  }

  private deeper(read: () => Expr): Expr {
    this.nest += 1;
    if (this.nest > MAX_NEST) this.fail("nested-too-deep", "Hay demasiadas partes una adentro de otra en esta línea.");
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
      this.fail("comparison-chained", "Cada comparación tiene dos partes: para juntar dos comparaciones se usa Y.");
    }
    if (operators.includes("==") && this.isSign("=")) this.fail("comparison-equals", "Para comparar se usa == en lugar de =.");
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
        if (!this.takeSign("]")) this.fail("bracket-unclosed", "Falta cerrar un corchete.", this.lineBefore);
      } else if (this.takeSign(".")) {
        const name = this.name("el nombre después del punto", true);
        links.push(this.isSign("(") ? { kind: "action", name, args: this.args() } : { kind: "field", name });
      } else break;
    }
    return links.length > 0 ? { kind: "path", base, links } : base;
  }

  /** What goes between parentheses, separated by commas. */
  private args(): Expr[] {
    this.pos += 1;
    const items: Expr[] = [];
    if (this.takeSign(")")) return items;
    do items.push(this.expression());
    while (this.takeSign(","));
    if (this.isSign(":") && this.row.tokens[this.pos - 1]!.type === "text") {
      this.fail("json-form", "Un dato con nombre va entre llaves, y acá está suelto entre los paréntesis.");
    }
    if (!this.takeSign(")")) this.fail("parenthesis-unclosed", "Falta cerrar un paréntesis.", this.lineBefore);
    return items;
  }

  /** `[1, 2]` */
  private list(): Expr {
    this.pos += 1;
    const items: Expr[] = [];
    const lines: number[] = [];
    if (this.takeSign("]")) return { kind: "list", items };
    do {
      lines.push(this.token?.line ?? this.lineBefore);
      items.push(this.expression());
    } while (this.takeSign(","));
    if (!this.takeSign("]")) {
      const line = this.lineBefore;
      const goesOn = this.token && this.token.line > line && this.token.type !== "sign";
      if (goesOn) this.fail("comma-missing", "Falta una coma al final de esta línea.", line);
      this.fail("bracket-unclosed", "Falta cerrar un corchete.", line);
    }
    return { kind: "list", items, ...this.several(lines) };
  }

  /** The line of each value, only when it is not the one where all of it starts. */
  private several(lines: number[]): { lines?: number[] } {
    return lines.some((line) => line !== this.row.line) ? { lines } : {};
  }

  private primary(): Expr {
    const { token } = this;
    if (!token && this.row.isOpen) this.fail("bracket-unclosed", "Falta cerrar un corchete.");
    if (!token) this.fail("value-missing", "Falta un valor al final de la línea.");
    if (token.type === "number" || token.type === "text") {
      this.pos += 1;
      return { kind: "value", value: token.type === "number" ? Number(token.text) : token.text };
    }
    if (this.isSign("[")) return this.list();
    if (this.isSign("{")) return this.json();
    if (this.isSign("(")) {
      if (this.isLambda()) {
        const params = this.params();
        this.pos += 1;
        return { kind: "lambda", params, body: this.expression() };
      }
      this.pos += 1;
      const inner = this.expression();
      if (!this.takeSign(")")) this.fail("parenthesis-unclosed", "Falta cerrar un paréntesis.", this.lineBefore);
      return inner;
    }
    if (this.isSign("!")) this.fail("foreign-word", writtenHere("!", "NO"));
    if (token.type === "sign") this.fail("value-missing", `Falta un valor antes de "${token.text}".`);
    return this.word(token);
  }

  /** `{ "nombre": "Ana", "edad": 7 }` */
  private json(): Expr {
    this.pos += 1;
    const entries = new Map<string, Expr>();
    const lines: number[] = [];
    if (this.takeSign("}")) return { kind: "json", entries: [] };
    do {
      const { token } = this;
      if (token?.type === "word") this.fail("json-form", `Los nombres de un JSON van entre comillas: "${clip(token.text)}".`);
      if (token?.type !== "text") this.fail("json-form", "Cada dato de un JSON empieza con su nombre entre comillas.");
      if (entries.has(token.text)) this.fail("json-name-repeated", `El nombre "${clip(token.text)}" está dos veces en este JSON.`);
      this.pos += 1;
      if (!this.takeSign(":")) this.fail("json-form", `Faltan los dos puntos después de "${clip(token.text)}".`, token.line);
      lines.push(this.token?.line ?? token.line);
      entries.set(token.text, this.expression());
    } while (this.takeSign(","));
    if (!this.takeSign("}")) this.fail("json-form", "Los datos de un JSON se separan con comas.", this.lineBefore);
    return { kind: "json", entries: [...entries], ...this.several(lines) };
  }

  private word({ text }: Token): Expr {
    const folded = fold(text);
    const next = this.row.tokens[this.pos + 1];
    if (folded === "NUEVO" && (text === "NUEVO" || next?.type === "word")) {
      this.useWord();
      const name = this.name("el nombre de la clase después de NUEVO", true);
      if (this.takeSign(".")) {
        if (!isModule(name)) this.fail("module-unknown", unknownModule(name));
        if (!this.result.imports.has(moduleNamed(name))) this.fail("module-not-imported", notImported(name));
        const kind = this.name("el nombre de la clase después del punto", true);
        if (!this.isSign("(")) this.fail("parentheses-missing", "Faltan los paréntesis después del nombre.");
        return { kind: "new", module: moduleNamed(name), name: kind, args: this.args() };
      }
      if (!this.isSign("(")) this.fail("parentheses-missing", "Faltan los paréntesis después del nombre.");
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
    if (asks && !this.declared.has(text) && !this.given.has(text)) {
      this.fail(this.windowed ? "ask-in-window" : "ask-as-value", this.windowed ? NO_ASK : ASK);
    }
    if (RESERVED.has(text)) this.fail("value-missing", `Falta un valor antes de ${text}.`);
    this.pos += 1;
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

/** Whether a function may give another one; when it cannot, calling it is not registering what it gives. */
export function mayGiveFunction({ body }: Func): boolean {
  const gives = (lines: readonly Stmt[]): boolean =>
    lines.some((line) => {
      if (line.kind === "return") return ["name", "call", "path", "lambda"].includes(line.value.kind);
      if (line.kind === "if") return gives(line.yes) || gives(line.no);
      return "body" in line && gives(line.body);
    });
  return gives(body);
}

/** Whether a value can be kept there: `x`, `l[1]` or `o.dato`. */
const isPlace = (expr: Expr) =>
  expr.kind === "name" || (expr.kind === "path" && expr.links.at(-1)!.kind !== "action");

const newClass = (name: string): ClassDef => ({ name, fields: [], actions: new Map(), secrets: new Set() });
