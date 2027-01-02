import { fold, type Token } from "../pseudocode/lexer.js";
import { moduleNamed } from "../pseudocode/modules.js";
import { COLOURS, PIECES, type PieceKind } from "../pseudocode/window.js";
import { ACTIONS, ATTRIBUTES, attributesOf, BUILTIN_WORDS, EVENTS, eventsOf, MODULES, PIECE_WORDS, type Family } from "./words.js";

/**
 * Where each part of a line is. The parser of the language says what a line
 * means but not where; this only reads lines that the parser already accepted.
 */

/** What can go in a slot. `name`, `key`, `event`, `option` and `free` are written or chosen, never filled with a block. */
export type Takes = "value" | "condition" | "place" | "base" | "name" | "key" | "event" | "option" | "free";
export type Gives = "value" | "condition" | "any";

export interface Value {
  kind: string;
  family: Family;
  gives: Gives;
  /** As it is written, without the quotes of a text nor the parentheses around it. */
  text: string;
  /** Nothing when it has no blocks inside. */
  parts: Part[];
  grows?: Grow;
}

export interface Slot {
  /** Position among the slots of its block: `1`, or `1.0` for the first one inside it. */
  id: string;
  line: number;
  start: number;
  end: number;
  takes: Takes;
  label?: string;
  /** What can be chosen, as it is written in the text. */
  options?: string[];
  /** How what is written is said, when it is not the same. */
  words?: Readonly<Record<string, string>>;
  /** The same thing written in another part of the line: both change together. */
  also?: [start: number, end: number];
  /** Whether an operation needs parentheses here. */
  inner?: boolean;
  /** What to take out so that it is not there any more. */
  drop?: [start: number, end: number];
  /** What a name is the name of: changing it changes every use. */
  names?: "function" | "piece" | "param";
  /** Whether what is written is not one of the options that exist here. */
  strange?: boolean;
  value: Value;
}

export type Part = string | Slot;

/** What to write, and where, to have one more of something. */
export interface Grow {
  line: number;
  at: number;
  text: string;
}

export interface Names {
  imports: Set<string>;
  pieces: Map<string, PieceKind>;
  functions: Map<string, { params: string[]; answers: boolean }>;
  classes: Map<string, { params: string[]; actions: Map<string, string[]> }>;
  /** Variables of the program, the ones that USA can ask for. */
  shared: Set<string>;
  /** Events that call each function. */
  heard: Map<string, string[]>;
}

export interface Scope extends Names {
  /** What the function around calls its event, when some event calls it. */
  event?: { name: string; data: string[] };
}

export interface Header {
  parts: Part[];
  family: Family;
  kind: string;
  grows?: Grow;
}

const LEVELS = [["O"], ["Y"], [], ["==", "!=", "<", ">", "<=", ">="], ["+", "-"], ["*", "/", "MOD", "DIV"]];
const AFTER_NAME = new Set(["Y", "O", "MOD", "DIV", "ENTONCES", "HACER", "HASTA", "PASO"]);
const COMPARE = 3;
const KIND_WORDS = Object.fromEntries(Object.entries(PIECE_WORDS).map(([kind, { says }]) => [kind, says]));
const ATTRIBUTE_WORDS = Object.fromEntries([...ATTRIBUTES].map(([name, { says }]) => [name, says]));
const COLOUR_TEXTS = COLOURS.map((colour) => `"${colour}"`);

/** A value with the place where it is written, parentheses included. */
interface Read extends Value {
  start: number;
  end: number;
}

/** The line is not what was expected: whoever calls shows it whole. */
export class Unread extends Error {}

export class LineReader {
  private pos = 0;
  private readonly tokens: Token[];

  constructor(
    private readonly line: number,
    private readonly source: string,
    tokens: readonly Token[],
    private readonly scope: Scope
  ) {
    this.tokens = [...tokens];
  }

  /** `head` is the word of the language that the line starts with, if any. */
  header(head: string | undefined, inside: string | undefined): Header {
    const { parts, ...rest } = this.read(head, inside);
    if (this.token) throw new Unread();
    number(parts, "");
    return { ...rest, parts };
  }

  /** The whole line as a value, as the blocks of the palette that go in a slot. */
  value(): Slot {
    const read = this.expression();
    if (this.token) throw new Unread();
    const slot = this.slot(read, "value");
    number([slot], "");
    return slot;
  }

  private read(head: string | undefined, inside: string | undefined): Header {
    if (inside === "TABLA") return this.sequence("row", "datos", "", "value");
    if ((inside === "CLASE" || inside === "OBJETO") && !["ACCION", "CONSTRUIR"].includes(head ?? "")) return this.field(head);
    if (head) this.pos = 1;
    const word = head ? this.tokens[0]!.text : "";
    switch (head) {
      case "IMPORTAR":
        return { kind: "import", family: "script", parts: [word, this.word("option", { options: [...MODULES.keys()] })] };
      case "INICIO":
        return { kind: "start", family: "script", parts: [word] };
      case "ESCRIBIR":
        return this.sequence("print", "cuentas", word, "value");
      case "LEER":
        return { kind: "read", family: "cuentas", parts: [word, this.slot(this.postfix(), "place")] };
      case "SI":
        return { kind: "if", family: "decidir", parts: [word, this.slot(this.expression(), "condition"), this.take("ENTONCES")] };
      case "MIENTRAS":
        return { kind: "while", family: "repetir", parts: [word, this.slot(this.expression(), "condition"), this.take("HACER")] };
      case "PARA": {
        if (this.is("CADA") && this.tokens[2]?.type !== "sign") return this.each(word);
        const parts: Part[] = [word, this.word("name")];
        this.take("<-");
        parts.push("desde", this.slot(this.expression(), "value"), this.take("HASTA"), this.slot(this.expression(), "value"));
        if (this.is("PASO")) parts.push(this.take("PASO"), this.slot(this.expression(), "value"));
        return { kind: "for", family: "repetir", parts: [...parts, this.take("HACER")] };
      }
      case "RETORNAR":
        return { kind: "return", family: "funciones", parts: [word, this.slot(this.expression(), "value")] };
      case "SIEMPRE": {
        const name = this.word("name");
        this.take("=");
        return { kind: "formula", family: "datos", parts: [word, name, "=", this.slot(this.expression(), "value")] };
      }
      case "FUNCION":
      case "ACCION":
      case "CONSTRUIR":
        return this.function(head, word);
      case "CLASE":
      case "OBJETO":
      case "CONTRATO": {
        const parts: Part[] = [word, this.word("name")];
        for (const next of ["HEREDA", "CUMPLE"]) if (this.is(next)) parts.push(this.take(next), this.word("name"));
        return { kind: { CLASE: "class", OBJETO: "object", CONTRATO: "contract" }[head], family: "funciones", parts };
      }
      case "CUANDO": {
        const last = this.tokens.length - 2;
        const [from, to] = [this.tokens[1]!.start, this.tokens[last]!.end];
        this.pos = last + 1;
        return { kind: "when", family: "eventos", parts: [word, this.written(from, to, "free"), this.take("HACER")] };
      }
      case "TABLA": {
        const name = this.word("name");
        this.take(":");
        return { kind: "table", family: "datos", parts: [word, name, "columnas", ...this.words()] };
      }
      case "MOSTRAR": {
        const parts: Part[] = [word, ...this.words(), this.take("DE"), this.word("name")];
        if (this.is("DONDE")) parts.push(this.take("DONDE"), this.slot(this.expression(), "condition"));
        return { kind: "query", family: "datos", parts };
      }
    }
    return this.plain();
  }

  /** `PARA CADA clave, valor EN dato HACER` */
  private each(word: string): Header {
    const each = `${word} ${this.take("CADA")}`;
    const names = this.list(() => this.word("name"));
    const [first, second] = names;
    // Without the second one, the first would mean another thing.
    delete names.at(-1)!.drop;
    if (second) [first!.label, second.label] = ["clave", "valor"];
    const parts: Part[] = [each, ...names, this.take("EN"), this.slot(this.expression(), "value"), this.take("HACER")];
    const name = first!.value.text === "clave" ? "posicion" : "clave";
    return { kind: "each", family: "repetir", parts, ...(!second && { grows: { line: this.line, at: first!.start, text: `${name}, ` } }) };
  }

  /** `x <- 1` or a call. */
  private plain(): Header {
    const target = this.postfix(true);
    if (!this.is("<-")) {
      return { kind: target.kind === "action" ? "act" : target.kind, family: target.family, parts: target.parts, grows: target.grows };
    }
    this.pos += 1;
    const value = this.expression();
    const isPiece = target.kind === "name" && value.kind === "piece";
    const place = this.slot(target, "place", isPiece ? { names: "piece" } : {});
    const isColour = target.kind === "field" && target.text.endsWith(".color") && target.family === "pantalla";
    const saved = this.slot(value, "value", isColour ? { options: COLOUR_TEXTS } : {});
    if (isPiece) return { kind: "make", family: "pantalla", parts: [saved, "llamado", place] };
    const isAttribute = target.kind === "field" && this.isAttribute(target);
    if (isAttribute) return { kind: "assign", family: target.family, parts: ["cambiar", place, "a", saved] };
    const more = target.kind === "name" ? this.added(target.text, value) : undefined;
    if (more) return { kind: "assign", family: "datos", parts: ["sumar", more.amount, "a", { ...place, also: more.also }] };
    return { kind: "assign", family: "datos", parts: ["guardar en", place, "←", saved] };
  }

  /** Whether it is the text, the colour... of a piece. */
  private isAttribute({ parts }: Read): boolean {
    return parts.some((part) => typeof part !== "string" && part.words === ATTRIBUTE_WORDS);
  }

  /** What `x <- x + 1` adds, and where it says `x` again. */
  private added(name: string, { kind, parts }: Read): { amount: Slot; also: [number, number] } | undefined {
    const [first, operator, amount, more] = parts;
    if (kind !== "operation" || more || typeof first !== "object" || typeof operator !== "object" || typeof amount !== "object") return undefined;
    const isIt = operator.value.text === "+" && first.value.kind === "name" && first.value.text === name && amount.value.kind === "number";
    return isIt ? { amount, also: [first.start, first.end] } : undefined;
  }

  private field(head: string | undefined): Header {
    const parts: Part[] = head ? [this.tokens[0]!.text] : [];
    if (head) this.pos = 1;
    parts.push(this.word("name"));
    if (this.is("<-")) {
      this.pos += 1;
      parts.push("←", this.slot(this.expression(), "value"));
    }
    return { kind: "data", family: "funciones", parts };
  }

  private function(head: string, word: string): Header {
    const kind = { FUNCION: "function", ACCION: "action-of", CONSTRUIR: "build" }[head]!;
    const parts: Part[] = [word];
    if (head !== "CONSTRUIR") parts.push(this.word("name", head === "FUNCION" ? { names: "function" } : {}));
    this.take("(");
    const params = this.is(")") ? [] : this.words({ names: "param" });
    const at = this.token?.start;
    this.take(")");
    parts.push("(", ...params, ")");
    if (this.is("USA")) {
      const from = this.tokens[this.pos - 1]!.end;
      parts.push(this.take("USA"));
      const { shared } = this.scope;
      const uses = this.words({ options: [...shared] });
      for (const slot of uses) if (!shared.has(slot.value.text)) slot.strange = true;
      // Without any of them, the word goes away too.
      if (uses.length === 1) uses[0]!.drop = [from, uses[0]!.end];
      parts.push(...uses);
    }
    const used = new Set(params.map(({ value }) => value.text));
    let name = "dato";
    for (let next = 2; used.has(name); next += 1) name = `dato${next}`;
    return { kind, family: "funciones", parts, grows: { line: this.line, at: at!, text: `${params.length > 0 ? ", " : ""}${name}` } };
  }

  private sequence(kind: string, family: Family, word: string, takes: Takes): Header {
    const slots = this.list(() => this.slot(this.expression(), takes));
    if (slots.length === 1) delete slots[0]!.drop;
    const grows = { line: this.line, at: slots.at(-1)!.end, text: ", 0" };
    return { kind, family, parts: [...(word ? [word] : []), ...slots], grows: kind === "print" ? grows : undefined };
  }

  /** Slots between commas, each one knowing what to take out to go away. */
  private list(read: () => Slot, from: () => number = () => this.token!.start): Slot[] {
    const starts: number[] = [];
    const slots: Slot[] = [];
    do {
      if (slots.length > 0) this.pos += 1;
      if (!this.token) throw new Unread();
      starts.push(from());
      slots.push(read());
    } while (this.is(","));
    slots.forEach((slot, at) => {
      const isFirst = at === 0;
      slot.drop = [isFirst ? starts[0]! : slots[at - 1]!.end, isFirst && slots.length > 1 ? starts[1]! : slot.end];
    });
    return slots;
  }

  private words(more: Partial<Slot> = {}): Slot[] {
    const slots = this.list(() => this.word("name", more));
    if (slots.length === 1 && more.names !== "param") delete slots[0]!.drop;
    return slots;
  }

  // -------------------------------------------------------------------------
  // Tokens
  // -------------------------------------------------------------------------

  private get token(): Token | undefined {
    return this.tokens[this.pos];
  }

  private is(text: string, token = this.token): boolean {
    if (!token || token.type === "text" || token.type === "number") return false;
    return (token.type === "word" ? fold(token.text) : token.text) === text;
  }

  private take(text: string): string {
    if (!this.is(text)) throw new Unread();
    this.pos += 1;
    return this.tokens[this.pos - 1]!.text;
  }

  /** A word or a sign that is written or chosen, not a value. */
  private word(takes: Takes, more: Partial<Slot> = {}): Slot {
    const { token } = this;
    if (!token) throw new Unread();
    this.pos += 1;
    const value: Value = { kind: "word", family: "datos", gives: "any", text: token.text, parts: [] };
    return { id: "", line: this.line, start: token.start, end: token.end, takes, value, ...more };
  }

  private written(start: number, end: number, takes: Takes): Slot {
    const value: Value = { kind: "word", family: "datos", gives: "any", text: this.source.slice(start, end), parts: [] };
    return { id: "", line: this.line, start, end, takes, value };
  }

  private slot({ start, end, ...value }: Read, takes: Takes, more: Partial<Slot> = {}): Slot {
    return { id: "", line: this.line, start, end, takes, value, ...more };
  }

  // -------------------------------------------------------------------------
  // Values
  // -------------------------------------------------------------------------

  private expression(): Read {
    return this.level(0);
  }

  private level(level: number): Read {
    const operators = LEVELS[level];
    if (!operators) return this.unary();
    if (operators.length === 0) return this.negation(level);
    const first = this.level(level + 1);
    const isCondition = level <= COMPARE;
    const takes = level < COMPARE ? "condition" : "value";
    const parts: Part[] = [this.slot(first, takes, { inner: true })];
    let { end } = first;
    while (this.isOperator(operators)) {
      parts.push(this.word("option", { options: level < COMPARE ? ["Y", "O"] : operators }));
      const right = this.level(level + 1);
      parts.push(this.slot(right, takes, { inner: true }));
      ({ end } = right);
      if (level === COMPARE) break;
    }
    if (parts.length === 1) return first;
    const [, operator] = parts;
    if (parts.length === 3 && typeof operator === "object" && fold(operator.value.text) === "MOD") parts.unshift("resto de");
    const { start } = first;
    const gives = isCondition ? "condition" : "value";
    return { kind: "operation", family: isCondition ? "decidir" : "cuentas", gives, text: this.source.slice(start, end), parts, start, end };
  }

  private isOperator(operators: readonly string[]): boolean {
    const { token } = this;
    // `x <-5` compares with a negative number.
    if (token && operators.includes("<") && this.is("<-") && this.tokens[this.pos + 1]?.start === token.end) {
      const middle = token.start + 1;
      this.tokens.splice(this.pos, 1, { ...token, text: "<", end: middle }, { ...token, text: "-", start: middle });
    }
    return operators.some((operator) => this.is(operator));
  }

  private negation(level: number): Read {
    const { token } = this;
    if (!token || !this.is("NO")) return this.level(level + 1);
    const next = this.tokens[this.pos + 1];
    const isName =
      token.text !== "NO" &&
      (!next ||
        (next.type === "word" && AFTER_NAME.has(fold(next.text))) ||
        (next.type === "sign" && (next.text !== "(" || this.scope.functions.has(token.text))));
    if (isName) return this.level(level + 1);
    this.pos += 1;
    const of = this.negation(level);
    return this.made("not", "decidir", "condition", token.start, of.end, [token.text, this.slot(of, "condition", { inner: true })]);
  }

  private unary(): Read {
    const { token } = this;
    if (!token || !this.is("-")) return this.postfix();
    this.pos += 1;
    const of = this.unary();
    if (of.kind === "number" && !of.text.startsWith("-") && this.source[of.start] !== "(") {
      return this.made("number", "cuentas", "value", token.start, of.end, []);
    }
    return this.made("minus", "cuentas", "value", token.start, of.end, ["-", this.slot(of, "value", { inner: true })]);
  }

  private made(kind: string, family: Family, gives: Gives, start: number, end: number, parts: Part[], grows?: Grow): Read {
    return { kind, family, gives, start, end, parts, text: this.source.slice(start, end), ...(grows && { grows }) };
  }

  /** `starts` when it is what the line starts with, where parentheses cannot go. */
  private postfix(starts = false): Read {
    let read = this.primary();
    const { start } = read;
    for (;;) {
      const base = (more: Partial<Slot> = {}) => this.slot(read, starts ? "base" : "value", { inner: true, ...more });
      if (this.is("[")) {
        this.pos += 1;
        const at = this.slot(this.expression(), "value");
        const parts = [base(), "[", at, "]"];
        this.take("]");
        read = this.made("item", "datos", "any", start, this.tokens[this.pos - 1]!.end, parts);
      } else if (this.is(".")) {
        this.pos += 1;
        const { token } = this;
        if (!token) throw new Unread();
        if (this.is("(", this.tokens[this.pos + 1])) {
          this.pos += 1;
          read = this.action(read, token.text, base);
        } else read = this.attribute(read, base);
      } else return read;
    }
  }

  /** `boton.color`, `evento.x`, `juego.vidas` */
  private attribute(of: Read, base: (more?: Partial<Slot>) => Slot): Read {
    const { pieces, event } = this.scope;
    const isName = of.kind === "name";
    const kind = isName ? pieces.get(of.text) : undefined;
    const field = this.word("name");
    const at = this.tokens[this.pos - 1]!.end;
    if (isName && event?.name === of.text) {
      field.options = event.data;
      field.strange = !event.data.includes(field.value.text);
      return this.made("event", "dispositivo", "any", of.start, at, [base(), ".", field]);
    }
    if (kind) {
      field.options = attributesOf(kind);
      field.words = ATTRIBUTE_WORDS;
    }
    const isSize = kind !== undefined && ["ancho", "alto", "x", "y"].includes(field.value.text);
    const family = isSize ? "dispositivo" : kind ? "pantalla" : "datos";
    if (!kind) return this.made("field", family, "any", of.start, at, [base(), ".", field]);
    const joins = ATTRIBUTES.get(field.value.text)?.joins ?? "de";
    return this.made("field", family, "any", of.start, at, [field, joins, base({ options: [...pieces.keys()] })]);
  }

  private action(of: Read, name: string, base: (more?: Partial<Slot>) => Slot): Read {
    const { pieces, classes, functions } = this.scope;
    const module = of.kind === "name" && this.isModule(of.text) ? MODULES.get(moduleNamed(of.text))?.get(name) : undefined;
    if (module) {
      const { slots, end } = this.args(module.slots.map(([label]) => label));
      return this.made("module", module.family ?? "dispositivo", module.gives ?? "value", of.start, end, [`${of.text} ${name}`, ...slots]);
    }
    const known = ACTIONS.get(name);
    const kind = of.kind === "name" ? pieces.get(of.text) : undefined;
    const isPiece = known !== undefined && (kind !== undefined || name === "cuando" || name === "olvidar");
    const mine = [...classes.values()].find(({ actions }) => actions.has(name))?.actions.get(name);
    const { slots, end } = this.args(isPiece ? known.slots : mine);
    if (!isPiece && name === "obtener_json" && !mine && slots.length === 0) return this.made("call", "datos", "value", of.start, end, ["el JSON de", base()]);
    if (!isPiece) return this.made("call", "funciones", "any", of.start, end, [base(), ".", name, ...slots]);
    for (const slot of slots) {
      if (slot.label === "color") slot.options = COLOUR_TEXTS;
      if (slot.label === "pieza") slot.options = [...pieces].filter(([, one]) => one !== "Ventana").map(([piece]) => piece);
      if (slot.label === "evento" && slot.value.kind === "text") {
        slot.takes = "event";
        slot.options = eventsOf(kind);
        slot.strange = !slot.options.includes(slot.value.text);
      }
      if (slot.label === "llamar a" || slot.label === "función") slot.options = [...functions.keys()];
    }
    const isListener = name === "cuando" || name === "olvidar";
    const own = isListener ? { cuando: "listen", olvidar: "forget" }[name as "cuando"] : "action";
    return this.made(own, isListener ? "eventos" : "pantalla", "any", of.start, end, [
      base({ options: [...pieces].filter(([, one]) => known.of.includes(one)).map(([piece]) => piece) }),
      name,
      ...slots
    ]);
  }

  /** A variable with the name of a module is a variable. */
  private isModule(name: string): boolean {
    return MODULES.has(moduleNamed(name)) && (this.scope.imports.has(moduleNamed(name)) || !this.scope.shared.has(name));
  }

  /** What goes between parentheses or brackets, from the sign that opens. */
  private args(labels: readonly string[] = [], close = ")"): { slots: Slot[]; end: number } {
    this.pos += 1;
    const slots = this.is(close) ? [] : this.list(() => this.slot(this.expression(), "value"));
    if (close === ")") {
      slots.forEach((slot, at) => {
        if (labels[at]) slot.label = labels[at];
        delete slot.drop;
      });
    }
    this.take(close);
    return { slots, end: this.tokens[this.pos - 1]!.end };
  }

  private primary(): Read {
    const { token } = this;
    if (!token) throw new Unread();
    const { start, end } = token;
    if (token.type === "number" || token.type === "text") {
      this.pos += 1;
      return { ...this.made(token.type, "cuentas", "value", start, end, []), text: token.text };
    }
    if (this.is("[")) {
      const { slots, end: close } = this.args([], "]");
      return this.made("list", "datos", "value", start, close, ["[", ...slots, "]"], {
        line: this.line,
        at: slots.at(-1)?.end ?? end,
        text: slots.length > 0 ? ", 0" : "0"
      });
    }
    if (this.is("{")) return this.json();
    if (this.is("(")) {
      const lambda = this.lambda();
      if (lambda) return lambda;
      this.pos += 1;
      const inner = this.expression();
      this.take(")");
      return { ...inner, start, end: this.tokens[this.pos - 1]!.end };
    }
    if (token.type === "sign") throw new Unread();
    return this.name(token);
  }

  private json(): Read {
    const { start, end } = this.token!;
    this.pos += 1;
    const keys: Slot[] = [];
    const slots = this.is("}")
      ? []
      : this.list(() => {
          const key = this.word("key");
          this.take(":");
          keys.push(key);
          return this.slot(this.expression(), "value");
        });
    this.take("}");
    const parts = slots.flatMap((slot, at) => {
      const key = keys[at]!;
      if (key.value.text === "color") slot.options = COLOUR_TEXTS;
      return [key, ":", slot];
    });
    const used = new Set(keys.map(({ value }) => value.text));
    let name = "dato";
    for (let next = 2; used.has(name); next += 1) name = `dato${next}`;
    return this.made("json", "datos", "value", start, this.tokens[this.pos - 1]!.end, ["{", ...parts, "}"], {
      line: this.line,
      at: slots.at(-1)?.end ?? end,
      text: `${slots.length > 0 ? ", " : ""}"${name}": 0`
    });
  }

  /** `(a, b) -> a + b` */
  private lambda(): Read | undefined {
    const { start } = this.token!;
    const close = this.tokens.findIndex((token, at) => at > this.pos && this.is(")", token));
    if (!this.is("->", this.tokens[close + 1])) return undefined;
    const between = this.tokens.slice(this.pos + 1, close);
    if (!between.every((token, at) => (at % 2 === 0 ? token.type === "word" : this.is(",", token)))) return undefined;
    const names = between.filter(({ type }) => type === "word").map(({ text }) => text);
    this.pos = close + 2;
    const body = this.expression();
    return this.made("lambda", "funciones", "value", start, body.end, ["(", names.join(", "), ")", "→", this.slot(body, "value")]);
  }

  private name({ text, start, end }: Token): Read {
    const folded = fold(text);
    const next = this.tokens[this.pos + 1];
    if (folded === "NUEVO" && (text === "NUEVO" || next?.type === "word")) return this.create(start);
    this.pos += 1;
    if (this.is("(")) {
      const own = this.scope.functions.get(text);
      const builtin = own ? undefined : BUILTIN_WORDS.get(folded);
      const { slots, end: close } = this.args(own?.params ?? builtin?.slots);
      if (own || !builtin) return this.made("call", "funciones", "any", start, close, [text, ...slots]);
      return this.made("builtin", builtin.family, builtin.gives ?? "any", start, close, [text, ...slots]);
    }
    const isConstant = ["VERDADERO", "FALSO", "NADA"].includes(folded) && !this.scope.shared.has(text);
    if (isConstant) return this.made("constant", "decidir", folded === "NADA" ? "value" : "condition", start, end, []);
    return this.made("name", "datos", "any", start, end, []);
  }

  private create(start: number): Read {
    const written = this.take("NUEVO");
    const module = this.is(".", this.tokens[this.pos + 1]);
    if (module) this.pos += 2;
    const kind = this.word("option", module ? { options: PIECES.slice(1) } : { options: [...this.scope.classes.keys()] });
    const name = kind.value.text;
    // A window is not changed for another piece: the rest of the program counts on it.
    if (name === "Ventana") kind.options = ["Ventana"];
    if (module) kind.words = KIND_WORDS;
    const { slots, end } = this.args(module ? [] : this.scope.classes.get(name)?.params);
    return this.made(module ? "piece" : "new", module ? "pantalla" : "funciones", "value", start, end, [module ? "crear" : written, kind, ...slots]);
  }
}

/** Gives each slot its position in the text, wherever it is seen. */
function number(parts: readonly Part[], prefix: string): void {
  const slots = parts.filter((part) => typeof part !== "string").sort((a, b) => a.start - b.start);
  slots.forEach((slot, at) => {
    slot.id = `${prefix}${at}`;
    number(slot.value.parts, `${slot.id}.`);
  });
}

/** What an event of these brings. */
export const dataOf = (events: readonly string[]) => [...new Set(events.flatMap((event) => EVENTS.get(event)?.data ?? []))];

const placeOf = ({ id }: Slot) => Number(id.slice(id.lastIndexOf(".") + 1));

/** In the order of the text. */
export const slotsOf = (parts: readonly Part[], deep = false): Slot[] =>
  parts
    .filter((part) => typeof part !== "string")
    .sort((a, b) => placeOf(a) - placeOf(b))
    .flatMap((slot) => [slot, ...(deep ? slotsOf(slot.value.parts, true) : [])]);
