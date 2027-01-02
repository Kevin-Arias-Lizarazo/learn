import { BUILTINS } from "./builtins.js";
import { FOREIGN_VALUES, writtenHere } from "./foreign.js";
import type { ErrorCode } from "./codes.js";
import { clip, fold, Problem } from "./lexer.js";
import { isModule, Module, moduleNamed, notImported } from "./modules.js";
import { CONSTANTS, mayGiveFunction, type ClassDef, type Expr, type Func, type Link, type Program, type Stmt } from "./parser.js";
import { Callable, describe, fromText, Instance, Json, Native, Store, storeNames, written, type Value } from "./values.js";
import { colourNamed, isEvent, Piece, PIECES, Screen, type ProgramDevice } from "./window.js";

const MAX_STEPS = 100_000;
/** Parts of the lines done, elements copied and letters joined: keeps each step short. */
const MAX_WORK = 2_000_000;
const MAX_CALLS = 200;
/** Blocks and parts of a line open at once, in all the calls together. */
const MAX_DEPTH = 1_500;
const MAX_PRINTED = 500;
const MAX_TEXT = 10_000;
const MAX_LIST = 10_000;
const MAX_LISTS_INSIDE = 50;
/** Elements, and letters by eight, that a program that goes on can keep between events. */
const MAX_KEPT = 2_000_000;
/** Of the names that functions keep only for themselves. */
const MAX_NOTES = 100;

export const DEEP = "Demasiadas llamadas una adentro de otra: a la recursión le falta el caso que la corta.";

/** The names that a line can see. */
interface Scope {
  vars: Map<string, Value>;
  /** Names of SIEMPRE, worked out each time they are read. */
  formulas?: Map<string, Expr>;
  self?: Instance;
  /** Names of its USA, that are the ones of the program. */
  uses?: ReadonlySet<string>;
  /** The FUNCION that is running, which only sees the variables of the program that it says. */
  func?: Func;
  /** Where a function without a name was written. */
  outer?: Scope;
}

/** Longest time of a run, whatever the computer: the counts of steps and work end before it. */
export const MAX_MS = 1_000;

/** When a run has to be over, by which clock. */
export interface Limit {
  deadline: number;
  now: () => number;
}

/** What stopped a program, with its line counted from 1. */
export interface Failure {
  line: number;
  code: ErrorCode;
  message: string;
}

/** What to tell about anything that stopped a program. */
export function failureOf(cause: unknown, line = 1): Failure {
  if (cause instanceof Problem) return { line: cause.line, code: cause.code, message: cause.message };
  // A RangeError is the stack of this computer, smaller than usual. Anything else would be
  // a mistake of the engine or of its host; the learner still gets an answer.
  if (cause instanceof RangeError) return { line, code: "too-deep", message: DEEP };
  return { line, code: "line-failed", message: "No se pudo seguir con esta línea." };
}

/** A name that is only different in capitals or accents. */
const twin = (name: string, names: Iterable<string>) => [...names].find((other) => fold(other) === fold(name));
const NUMBER = "un número";
const MIND = "las mayúsculas y los acentos cuentan.";

const count = (amount: number, one: string) => `${amount} ${one}${amount === 1 ? "" : "s"}`;

/** The device of a program that nobody sees. */
export const HERE: ProgramDevice = {
  now: () => new Date(),
  random: Math.random,
  size: () => undefined,
  position: () => undefined
};

/** Runs a program step by step; anything that goes wrong is a Problem. */
export class Machine {
  readonly output: string[] = [];
  comparisons = 0;
  /** Line being run. */
  line = 1;
  private steps = 0;
  private work = 0;
  private calls = 0;
  private depth = 0;
  private read = 0;
  private ticks = 0;
  /** Line of the ESCRIBIR being worked out. */
  private printing = 0;
  /** The MIENTRAS that are open, with how many times each one went around. */
  private readonly loops: { line: number; turns: number }[] = [];
  private readonly objects = new Map<string, Instance>();
  private readonly tables = new Map<string, { columns: string[]; rows: Value[][] }>();
  /** The names that the lines out of any function share. */
  private readonly main: Scope = { vars: new Map() };
  private readonly modules: ReadonlyMap<string, Module>;
  readonly screen: Screen;
  /** The functions that were registered for some event. */
  readonly registered = new Set<Func>();
  /** Where a registered function kept its own value under a name that exists outside, by both names. */
  readonly ownNames = new Map<string, { name: string; line: number }>();
  /** The Campo that a variable took its text from, to name it when the text is not what was expected. */
  private readonly origins = new Map<string, { field: string; value: string }>();
  /** Lists that are inside a JSON, where only data can enter. */
  private readonly inJson = new WeakSet<Value[]>();
  /** Work done since what is kept was measured. */
  private grown = 0;

  constructor(
    private readonly program: Program,
    private readonly inputs: readonly string[],
    private limit: Limit,
    device: ProgramDevice = HERE
  ) {
    this.modules = new Map([...program.imports.keys()].map((name) => [name, new Module(name)]));
    this.screen = new Screen(device);
  }

  run(events: readonly string[]): void {
    for (const def of this.program.objects) {
      const made = new Instance(def);
      this.objects.set(def.name, made);
      this.fill(made, def, { vars: new Map(), self: made });
    }
    this.block(this.program.main, this.main);
    for (const event of events) {
      const handlers = this.program.handlers.filter((handler) => handler.event === event);
      if (handlers.length === 0) this.fail("event-without-reaction", `No hay un CUANDO para "${clip(event)}".`);
      for (const { body } of handlers) this.block(body, this.main);
    }
    this.settle();
  }

  /**
   * Something that happened to a piece of a program that goes on listening, with all the limits
   * from the beginning. `onCall` knows each function just before it is called.
   */
  answer(
    piece: Piece,
    event: string,
    data: readonly (readonly [string, Value])[],
    limit: Limit,
    onCall: (name: string | null) => void
  ): void {
    this.limit = limit;
    this.steps = this.work = 0;
    for (const listener of piece.heard(this, event)) {
      // One of the functions before may have taken it out.
      if (!piece.heard(this, event).includes(listener)) continue;
      this.line = listener.line;
      onCall(listener.call.func?.name ?? null);
      listener.call.run([new Json(data)], true);
    }
    this.settle();
  }

  /** Looks at how much the program keeps, which cannot grow faster than the work. */
  private settle(): void {
    this.grown += this.work;
    if (this.grown < MAX_KEPT) return;
    this.grown = 0;
    this.measure();
  }

  /** Goes over everything that the program can still reach. */
  private measure(): void {
    const seen = new Set<unknown>();
    const pending: Exclude<Value, string | number | boolean | null>[] = [];
    let kept = 0;
    const count = (amount: number) => {
      kept += amount;
      if (kept > MAX_KEPT) this.fail("keeps-too-much", "El programa guarda demasiadas cosas: vaciá alguna lista.");
    };
    const look = (values: Iterable<Value | undefined>) => {
      // A list is counted at once: it can be long, and its numbers are not looked at.
      const isList = Array.isArray(values);
      if (isList) count(values.length);
      for (const value of values) {
        if (!isList) count(1);
        if (typeof value === "number") continue;
        const isLongText = typeof value === "string" && value.length > 100;
        if ((typeof value !== "object" && !isLongText) || value === null || seen.has(value)) continue;
        seen.add(value);
        if (typeof value === "string") count(value.length >> 3);
        else pending.push(value);
      }
    };
    look(this.main.vars.values());
    look(this.objects.values());
    look(this.screen.windows());
    for (let value = pending.pop(); value; value = pending.pop()) {
      // An empty one takes room too.
      count(Array.isArray(value) ? 5 : 20);
      if (Array.isArray(value)) look(value);
      else if (value instanceof Native) {
        const { values, size } = value.keeps();
        count(size);
        look(values);
      } else if (value instanceof Instance || value instanceof Json) look(value.data.values());
      else if (value instanceof Store) {
        look(value.items);
        look(value.entries.keys());
        look(value.entries.values());
      } else if (value.remembers) look(value.remembers());
    }
  }

  // -------------------------------------------------------------------------
  // What goes wrong
  // -------------------------------------------------------------------------

  fail(code: ErrorCode, message: string, line = this.line): never {
    throw new Problem(line, code, message);
  }

  expected(wanted: string, value: Value, field = this.fieldWith(value)): never {
    if (wanted === NUMBER && typeof value === "string" && field) {
      const had = value === "" ? "no había nada escrito" : `estaba escrito "${clip(value)}"`;
      this.fail("written-not-number", `Acá hace falta un número, y en ${clip(field)} ${had}.`);
    }
    this.fail("wrong-type", `Acá hace falta ${wanted} y llegó ${describe(value)}.`);
  }

  private step(): void {
    this.steps += 1;
    if (this.steps > MAX_STEPS) this.endless();
    this.look();
  }

  spend(amount: number): void {
    this.work += amount;
    if (this.work > MAX_WORK) this.endless();
    this.look();
  }

  /** Looks at the clock every now and then: the last barrier, for work that was not counted. */
  private look(): void {
    this.ticks += 1;
    if ((this.ticks & 255) === 0 && this.limit.now() > this.limit.deadline) this.endless();
  }

  /** The open MIENTRAS that went around the most. */
  private worstLoop(): { line: number; turns: number } | undefined {
    let worst: { line: number; turns: number } | undefined;
    for (const loop of this.loops) if (loop.turns > (worst?.turns ?? 0)) worst = loop;
    return worst;
  }

  private endless(): never {
    const worst = this.worstLoop();
    if (worst) this.fail("endless-loop", "El programa no termina: revisá la condición del MIENTRAS.", worst.line);
    this.fail("too-many-steps", "El programa no termina a tiempo: da demasiados pasos.");
  }

  private deeper(): void {
    this.depth += 1;
    if (this.depth > MAX_DEPTH) this.fail("too-deep", DEEP);
  }

  /** `expr` is where it comes from, to say it when it is not a number. */
  number(value: Value, expr?: Expr, scope?: Scope): number {
    if (typeof value === "number") return value;
    return this.expected(NUMBER, value, (expr && scope && this.fieldOf(expr, value, scope)) ?? undefined);
  }

  /** The only Campo of the window that has this text now. */
  private fieldWith(value: Value): string | undefined {
    const same = (this.screen.seen?.pieces ?? []).filter(({ kind, written: { value: own } }) => kind === "Campo" && own === value);
    return same.length === 1 ? (same[0]!.name ?? undefined) : undefined;
  }

  /** The Campo that a text was written in, when an expression says it. */
  private fieldOf(expr: Expr, value: Value, scope: Scope): string | undefined {
    if (typeof value !== "string" || !this.hasScreen) return undefined;
    if (expr.kind === "name") {
      const origin = this.origins.get(expr.name);
      return origin?.value === value ? origin.field : undefined;
    }
    const isValue = expr.kind === "path" && expr.base.kind === "name" && expr.links.length === 1 && expr.links[0]!.kind === "field" && expr.links[0]!.name === "valor";
    if (!isValue) return undefined;
    const owner = this.peek((expr.base as { name: string }).name, scope);
    // An event also says the piece that it happened to.
    const name = owner instanceof Json ? owner.data.get("pieza") : owner instanceof Piece ? owner.name : undefined;
    return typeof name === "string" ? name : undefined;
  }

  private get hasScreen(): boolean {
    return this.modules.has("pantalla");
  }

  truth(value: Value): boolean {
    return typeof value === "boolean" ? value : this.expected("algo verdadero o falso", value);
  }

  finite(value: number): number {
    return Number.isFinite(value) ? value : this.fail("number-too-big", "El número es demasiado grande.");
  }

  /** Turns a position, counted from 1, into an index. */
  place(position: Value, last: number, name: string, size = last): number {
    const value = this.number(position);
    if (Number.isInteger(value) && value >= 1 && value <= last) return value - 1;
    this.fail("position-out", `La posición ${written(value)} está fuera de rango: ${clip(name)} tiene ${count(size, "elemento")}.`);
  }

  private text(value: string): string {
    if (value.length > MAX_TEXT) this.fail("text-too-long", "El texto pasa los 10.000 caracteres.");
    this.spend(value.length >> 3);
    return value;
  }

  // -------------------------------------------------------------------------
  // What is shown
  // -------------------------------------------------------------------------

  print(text: string): void {
    if (this.output.length === MAX_PRINTED) {
      const worst = this.worstLoop();
      if (worst) this.fail("prints-too-much", "El programa muestra más de 500 líneas: revisá la condición del MIENTRAS.", worst.line);
      this.fail("prints-too-much", "El programa muestra más de 500 líneas: puede que no termine.");
    }
    this.output.push(text);
  }

  /** A value that becomes part of a text: in a program with a window, a piece or an object is not one. */
  asText(value: Value, expr?: Expr): string {
    if (!this.hasScreen) return this.show(value);
    if (value instanceof Piece || value instanceof Instance) this.notText(expr && ownName(expr), value);
    return this.show(value, true);
  }

  private notText(name: string | undefined, value: Piece | Instance, wanted = "un texto"): never {
    const what = value instanceof Piece ? (value.kind === "Texto" ? "una pieza Texto" : value.called) : `un objeto ${clip(value.def.name)}`;
    this.fail("object-as-text", `${name ? `${clip(name)} es` : "Eso es"} ${what}, no ${wanted}.`);
  }

  /** A value as ESCRIBIR shows it. */
  show(value: Value, isPart = false): string {
    if (!Array.isArray(value) && !(value instanceof Json)) return this.showOne(value);
    let text = "";
    const add = (piece: string) => {
      text += piece;
      if (text.length > MAX_TEXT) this.text(text);
    };
    /** Inside a JSON everything is written as JSON. */
    const walk = (item: Value, inside: number, inJson: boolean) => {
      const isJson = item instanceof Json;
      if (isPart && (item instanceof Piece || item instanceof Instance)) {
        const what = item instanceof Piece ? item.called : `un objeto ${clip(item.def.name)}`;
        this.fail("object-as-text", `Adentro de la lista hay ${what}, no un texto.`);
      }
      if (!isJson && !Array.isArray(item)) return add(inJson ? this.jsonOne(item) : this.showOne(item));
      if (inside > MAX_LISTS_INSIDE) {
        this.fail(
          "too-nested-to-show",
          isJson || inJson
            ? "Hay demasiadas listas o JSON uno adentro de otro para mostrarlos."
            : "La lista tiene demasiadas listas adentro para mostrarla."
        );
      }
      if (isJson && item.data.size === 0) return add("{}");
      add(isJson ? "{ " : "[");
      let index = 0;
      for (const [name, one] of item instanceof Json ? item.data : item.entries()) {
        this.spend(1);
        if (index > 0) add(", ");
        index += 1;
        if (isJson) add(`${JSON.stringify(name)}: `);
        walk(one, inside + 1, isJson || inJson);
      }
      add(isJson ? " }" : "]");
    };
    walk(value, 0, false);
    return this.text(text);
  }

  private jsonOne(value: Value): string {
    if (typeof value === "string") {
      this.spend(value.length >> 3);
      return JSON.stringify(value);
    }
    if (typeof value === "boolean" || value === null) return String(value);
    if (typeof value === "number") return this.showOne(value);
    this.fail("json-not-data", `En un JSON van datos, y ahí adentro hay ${describe(value)}.`);
  }

  private showOne(value: Exclude<Value, Value[] | Json>): string {
    if (value instanceof Native) return value.show(this);
    if (value instanceof Callable) this.fail("value-not-shown", "Una función no se puede mostrar: hay que llamarla.");
    if (value instanceof Store) this.fail("value-not-shown", `No se puede mostrar ${storeNames([value.kind])} de una vez.`);
    if (value instanceof Instance) return `un objeto ${value.def.name}`;
    if (typeof value === "number") this.spend(isLong(value) ? 12 : 2);
    return written(value);
  }

  // -------------------------------------------------------------------------
  // Instructions
  // -------------------------------------------------------------------------

  /** Runs some lines; the value of RETORNAR, if one was reached. */
  private block(lines: readonly Stmt[], scope: Scope): Value | undefined {
    this.deeper();
    for (const statement of lines) {
      const returned = this.statement(statement, scope);
      if (returned !== undefined) return this.leave(returned);
    }
    return this.leave(undefined);
  }

  private leave<T>(value: T): T {
    this.depth -= 1;
    return value;
  }

  private statement(statement: Stmt, scope: Scope): Value | undefined {
    this.line = statement.line;
    this.step();
    switch (statement.kind) {
      case "assign":
        if (isOwnParam(statement, scope)) {
          this.fail("parameter-hides", `${clip(nameOf(statement.value))} es a la vez el dato que llega y el del objeto: ponele otro nombre al que llega.`);
        }
        this.assign(statement.target, this.value(statement.value, scope), scope, statement.value);
        return undefined;
      case "print": {
        let text = "";
        for (const arg of statement.args) {
          this.printing = statement.line;
          const value = this.value(arg, scope);
          text = this.text(text + (statement.args.length > 1 ? this.asText(value, arg) : this.show(value)));
        }
        this.print(text);
        return undefined;
      }
      case "read": {
        const written = this.inputs[this.read];
        if (written === undefined) this.fail("read-no-data", "LEER no tiene más datos: el programa ya los leyó todos.");
        this.read += 1;
        this.assign(statement.target, fromText(written), scope);
        return undefined;
      }
      case "if":
        return this.block(this.truth(this.value(statement.test, scope)) ? statement.yes : statement.no, scope);
      case "while": {
        const loop = { line: statement.line, turns: 0 };
        this.loops.push(loop);
        let returned: Value | undefined;
        while (returned === undefined && this.truth(this.value(statement.test, scope))) {
          loop.turns += 1;
          this.step();
          returned = this.block(statement.body, scope);
          this.line = statement.line;
        }
        this.loops.pop();
        return returned;
      }
      case "for": {
        const from = this.number(this.value(statement.from, scope));
        const to = this.number(this.value(statement.to, scope));
        const by = statement.by ? this.number(this.value(statement.by, scope)) : 1;
        if (by === 0) this.fail("step-zero", "El PASO de un PARA no puede ser 0.");
        for (let value = from; by > 0 ? value <= to : value >= to; value += by) {
          this.step();
          this.keep(statement.name, value, scope, 1);
          const returned = this.block(statement.body, scope);
          if (returned !== undefined) return returned;
          this.line = statement.line;
        }
        return undefined;
      }
      case "each": {
        const { names, of, body, line } = statement;
        const { keys, values } = this.parts(this.value(of, scope));
        for (let at = 0; at < values.length; at += 1) {
          this.step();
          const key = keys ? keys[at]! : at + 1;
          const turn = names.length > 1 ? [key, values[at]!] : [keys ? key : values[at]!];
          turn.forEach((value, i) => this.keep(names[i]!, value, scope, at + 1));
          const returned = this.block(body, scope);
          if (returned !== undefined) return returned;
          this.line = line;
        }
        return undefined;
      }
      case "return":
        return this.value(statement.value, scope);
      case "call":
        this.evaluate(statement.call, scope);
        return undefined;
      case "formula": {
        const home = this.home(statement.name, scope);
        (home.formulas ??= new Map()).set(statement.name, statement.value);
        this.replace(statement.name, home.vars.get(statement.name), this.name(statement.name, scope));
        return undefined;
      }
      case "table":
        this.tables.set(statement.name, {
          columns: statement.columns,
          rows: statement.rows.map(({ line, cells }) => {
            this.line = line;
            return cells.map((cell) => this.value(cell, scope));
          })
        });
        return undefined;
      case "query": {
        const table = this.tables.get(statement.table) ?? this.fail("table-unknown", `La tabla ${clip(statement.table)} no existe.`);
        this.spend(statement.columns.length * table.columns.length);
        const shown = statement.columns.map((column) => {
          const at = table.columns.indexOf(column);
          return at < 0 ? this.fail("column-unknown", `La tabla ${clip(statement.table)} no tiene la columna ${clip(column)}.`) : at;
        });
        for (const row of table.rows) {
          const vars = new Map(table.columns.map((column, index) => [column, row[index]!]));
          this.spend(row.length);
          if (statement.where && !this.truth(this.value(statement.where, { vars }))) continue;
          this.print(this.text(shown.map((at) => this.show(row[at]!)).join(" ")));
        }
        return undefined;
      }
    }
  }

  /** What PARA CADA goes over, as it is now: the program may change it meanwhile. */
  private parts(value: Value): { keys?: Value[]; values: Value[] } {
    const copy = (items: Iterable<Value>, size: number) => {
      this.spend(size);
      return [...items];
    };
    if (Array.isArray(value)) return { values: copy(value, value.length) };
    const isStore = value instanceof Store;
    if (isStore && value.kind === "conjunto") return { values: copy(value.entries.keys(), value.size) };
    const data = value instanceof Json ? value.data : isStore && value.kind === "mapa" ? value.entries : undefined;
    if (data) return { keys: copy(data.keys(), data.size), values: copy(data.values(), data.size) };
    return this.fail("each-value", `PARA CADA recorre una lista, un conjunto, un mapa o un JSON, y acá llegó ${describe(value)}.`);
  }

  /** `given` is where the value comes from. */
  private assign(target: Expr, value: Value, scope: Scope, given?: Expr): void {
    if (target.kind === "name") {
      const field = given && this.fieldOf(given, value, scope);
      this.keep(target.name, value, scope);
      if (field) this.origins.set(target.name, { field, value: value as string });
      else this.origins.delete(target.name);
      return;
    }
    if (target.kind !== "path") return;
    const last = target.links.at(-1)!;
    const holder: Expr = target.links.length > 1 ? { ...target, links: target.links.slice(0, -1) } : target.base;
    const owner = this.value(holder, scope);
    if (last.kind === "index") {
      if (!Array.isArray(owner)) this.expected("una lista", owner);
      const at = this.place(this.value(last.at, scope), owner.length, nameOf(holder));
      this.enters(owner, value);
      owner[at] = value;
    } else if (owner instanceof Json) owner.data.set(last.name, this.portable(last.name, value));
    else if (owner instanceof Native) {
      // What is shown is a text, and only here it is known where it comes from.
      const isObject = value instanceof Piece || value instanceof Instance;
      if (isObject && (last.name === "texto" || last.name === "valor")) this.asText(value, given);
      owner.set(this, last.name, value);
    } else {
      this.sameName(holder, owner);
      const { data } = this.field(owner, last.name, scope);
      this.replace(last.name, data.get(last.name), value);
      data.set(last.name, value);
      if (value instanceof Native) value.savedAs(last.name);
    }
  }

  /** A value that can be part of a JSON: data, and not what the program can do with it. */
  private portable(name: string, value: Value): Value {
    this.travel(value, (what) => `En un JSON van datos, y "${clip(name)}" tiene ${what}.`);
    return value;
  }

  /** What a map has now, as a JSON of its own: changing one later does not change the other. */
  private jsonOf({ entries }: Store): Json {
    this.spend(entries.size);
    const copies = new Map<Value, Value[]>();
    const copy = (value: Value): Value => {
      if (!Array.isArray(value)) return value;
      const before = copies.get(value);
      if (before) return before;
      this.spend(value.length);
      const list: Value[] = [];
      copies.set(value, list);
      for (const item of value) list.push(copy(item));
      return list;
    };
    const data: [string, Value][] = [];
    for (const [name, value] of entries) {
      if (typeof name !== "string") {
        this.fail("json-name", `En un JSON los nombres son textos, y este mapa tiene de nombre ${typeof name === "number" ? `el número ${this.show(name)}` : describe(name)}.`);
      }
      data.push([name, this.portable(name, copy(value))]);
    }
    return new Json(data);
  }

  /** Stops before something that is not data enters a list that is inside a JSON. */
  enters(list: Value[], value: Value): void {
    if (!this.inJson.has(list)) return;
    this.travel(value, (what) => `Esta lista está adentro de un JSON, donde van datos, y acá llegó ${what}.`);
  }

  /** Looks once at each list, and remembers that it is inside a JSON. */
  private travel(value: Value, wrong: (what: string) => string): void {
    const pending = [value];
    for (let next = pending.pop(); next !== undefined; next = pending.pop()) {
      this.spend(1);
      if (typeof next !== "object" || next === null || next instanceof Json) continue;
      if (!Array.isArray(next)) this.fail("json-not-data", wrong(describe(next)));
      if (this.inJson.has(next)) continue;
      this.inJson.add(next);
      this.spend(next.length >> 3);
      for (const item of next) pending.push(item);
    }
  }

  /** Where a name lives: here or, when its function says USA, in the program. */
  private home(name: string, scope: Scope): Scope {
    return scope.uses?.has(name) ? this.main : scope;
  }

  /** Stops before a piece that is being seen loses the name that it is used with. */
  private replace(name: string, before: Value | undefined, value: Value): void {
    if (!(before instanceof Piece) || value instanceof Piece) return;
    this.spend(this.screen.opened);
    // It is in one that will be opened, or that is open.
    if (!this.screen.has(before) && (!before.window || before.window.id)) return;
    const [what, it] = before.kind === "Ventana" ? ["la Ventana que está abierta", "la"] : [`${before.called} de la ventana`, "lo"];
    this.fail("piece-replaced", `${clip(name)} es ${what}: esto ${it} reemplazaba por ${describe(value)}.`);
  }

  /** Remembers that a registered function keeps something for itself that looks like the one of outside. */
  private note(name: string, { func, uses }: Scope): void {
    if (!func || !this.registered.has(func) || uses?.has(name) || func.params.includes(name)) return;
    const key = `${func.name} ${name}`;
    if (!this.isOutside(name) || this.ownNames.has(key) || this.ownNames.size === MAX_NOTES) return;
    this.ownNames.set(key, { name, line: this.line });
  }

  /** Whether it is a variable of the program that has a value. */
  private isOutside(name: string): boolean {
    return this.main.vars.has(name) || Boolean(this.main.formulas?.has(name));
  }

  /**
   * Keeps a value under a name: a field of the object, if it has one like that, or a variable.
   * `turn` is the one of the loop that gives it, from 1.
   */
  private keep(name: string, value: Value, from: Scope, turn?: number): void {
    const scope = this.home(name, from);
    if (scope.formulas?.has(name)) {
      this.fail("value-from-always", `El valor de ${clip(name)} sale solo de su SIEMPRE: no se puede cambiar.`);
    }
    const { data } = scope.vars.has(name) || !scope.self?.data.has(name) ? { data: scope.vars } : scope.self;
    // After the first turn, what it had is what the loop itself left there.
    if (turn === undefined || turn === 1) this.replace(name, data.get(name), value);
    if (turn === undefined) this.note(name, scope);
    data.set(name, value);
    if (value instanceof Native) value.savedAs(name);
  }

  // -------------------------------------------------------------------------
  // Expressions
  // -------------------------------------------------------------------------

  private value(expr: Expr, scope: Scope): Value {
    const value = this.evaluate(expr, scope);
    return value === undefined ? this.fail("no-result", `${clip(nameOf(expr))} no devuelve ningún valor.`) : value;
  }

  private evaluate(expr: Expr, scope: Scope): Value | undefined {
    this.deeper();
    this.spend(1);
    return this.leave(this.open(expr, scope));
  }

  private open(expr: Expr, scope: Scope): Value | undefined {
    switch (expr.kind) {
      case "value":
        return expr.value;
      case "name":
        return this.name(expr.name, scope, expr.folded);
      case "self":
        return scope.self ?? this.fail("self-outside", "ESTE solo vale adentro de una clase.");
      case "list":
        this.spend(4);
        return this.each(expr.lines, expr.items, (item) => this.value(item, scope));
      case "not":
        return !this.truth(this.value(expr.of, scope));
      case "minus":
        return -this.number(this.value(expr.of, scope), expr.of, scope);
      case "chain":
        return this.chain(expr, scope);
      case "call":
        return this.call(expr, scope);
      case "json":
        this.spend(20);
        return new Json(this.each(expr.lines, expr.entries, ([name, item]) => [name, this.portable(name, this.value(item, scope))]));
      case "new": {
        const args = this.values(expr.args, scope);
        const [given] = expr.args;
        const lines = given?.kind === "json" ? given.lines : undefined;
        return expr.module ? this.modules.get(expr.module)!.make(this, expr.name, args, lines) : this.create(expr.name, args);
      }
      case "path":
        return this.path(expr, scope);
      case "lambda":
        this.spend(10);
        return new Callable((args, ignoresResult) => {
          this.match("esa función", expr.params, args);
          return this.inside(() => {
            const vars = new Map(expr.params.map((name, index) => [name, args[index]!]));
            const inner = { vars, outer: scope, self: scope.self };
            return ignoresResult ? this.evaluate(expr.body, inner) : this.value(expr.body, inner);
          });
        }, expr.params.length, undefined, () => reachable(scope));
    }
  }

  /** Does something with each part of a list or a JSON, each one in its own line. */
  each<T, R>(lines: readonly number[] | undefined, items: Iterable<T>, work: (item: T) => R): R[] {
    const { line } = this;
    const done = [...items].map((item, at) => {
      this.line = lines?.[at] ?? line;
      return work(item);
    });
    this.line = line;
    return done;
  }

  private values(exprs: readonly Expr[], scope: Scope): Value[] {
    return exprs.map((expr) => this.value(expr, scope));
  }

  private chain({ first, rest }: Extract<Expr, { kind: "chain" }>, scope: Scope): Value {
    let left = this.value(first, scope);
    /** Where what is on the left comes from, while it is only the first part. */
    let from: Expr | undefined = first;
    for (const { op, right } of rest) {
      this.spend(1);
      if (op === "O" || op === "Y") {
        // The second part is not looked at when the first one decides.
        if (this.truth(left) === (op === "Y")) left = this.truth(this.value(right, scope));
      } else left = this.operate(op, left, this.value(right, scope), scope, from, right);
      from = undefined;
    }
    return left;
  }

  private operate(op: string, left: Value, right: Value, scope: Scope, from: Expr | undefined, to: Expr): Value {
    const numbers = () => [this.number(left, from, scope), this.number(right, to, scope)] as const;
    switch (op) {
      case "==":
      case "!=":
        this.notPiece(left, right, from);
        this.notPiece(right, left, to);
        return this.compare(op, left, right, numbers);
      case "<":
      case ">":
      case "<=":
      case ">=":
        return this.compare(op, left, right, numbers);
      case "+": {
        if (typeof left === "string" || typeof right === "string") return this.text(this.asText(left, from) + this.asText(right, to));
        const [a, b] = numbers();
        return this.finite(a + b);
      }
    }
    const [a, b] = numbers();
    if (op === "-") return this.finite(a - b);
    if (op === "*") return this.finite(a * b);
    if (b === 0) this.fail("divide-by-zero", "No se puede dividir por cero.");
    // The rest of a very big number takes many turns.
    if (op === "MOD" && isLong(a)) this.spend(20);
    if (op === "MOD") return a % b;
    return this.finite(op === "DIV" ? Math.trunc(a / b) : a / b);
  }

  /** A piece is never the same as a text or a number: what was meant is one of its data. */
  private notPiece(value: Value, other: Value, expr: Expr | undefined): void {
    if (!(value instanceof Piece) || (typeof other !== "string" && typeof other !== "number")) return;
    this.notText(expr && ownName(expr), value, describe(other));
  }

  private compare(op: string, left: Value, right: Value, numbers: () => readonly [number, number]): boolean {
    this.comparisons += 1;
    if (op === "==") return this.same(left, right);
    if (op === "!=") return !this.same(left, right);
    if (typeof left === "string") this.spend(left.length >> 5);
    const texts = typeof left === "string" && typeof right === "string";
    const [a, b] = texts ? [left, right] : numbers();
    return op === "<" ? a < b : op === ">" ? a > b : op === "<=" ? a <= b : a >= b;
  }

  /** Lists and JSON are the same when they have the same; anything else, when it is that one. */
  private same(left: Value, right: Value): boolean {
    const pending: [Value, Value][] = [[left, right]];
    /** Pairs already being compared: a list may be inside itself. */
    const seen = new Map<Value, Set<Value>>();
    for (let pair = pending.pop(); pair; pair = pending.pop()) {
      const [a, b] = pair;
      this.spend(typeof a === "string" ? 1 + (a.length >> 5) : 1);
      if (a === b) continue;
      const areJson = a instanceof Json && b instanceof Json && a.data.size === b.data.size;
      if (!areJson && (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length)) return false;
      this.spend(10);
      const others = seen.get(a) ?? new Set();
      if (others.has(b)) continue;
      seen.set(a, others.add(b));
      if (areJson) {
        for (const [name, one] of a.data) {
          this.spend(1);
          const other = b.data.get(name);
          if (other === undefined) return false;
          pending.push([one, other]);
        }
        continue;
      }
      if (!Array.isArray(a) || !Array.isArray(b)) return false;
      // Last ones first, so that the first ones are looked at first.
      for (let at = a.length - 1; at >= 0; at -= 1) {
        this.spend(1);
        pending.push([a[at]!, b[at]!]);
      }
    }
    return true;
  }

  private path({ base, links }: Extract<Expr, { kind: "path" }>, scope: Scope): Value | undefined {
    const isMember = base.kind === "name" && links[0]!.kind !== "index" && isModule(base.name) && !this.modules.has(moduleNamed(base.name));
    if (isMember && !this.knows(base.name, scope)) {
      this.fail("module-not-imported", notImported(base.name));
    }
    let value: Value | undefined = this.value(base, scope);
    let name = nameOf(base);
    for (const link of links) {
      this.spend(1);
      if (value === undefined) this.fail("no-result", `${clip(name)} no devuelve ningún valor.`);
      if (link.kind === "index") {
        if (!Array.isArray(value)) this.expected("una lista", value);
        value = value[this.place(this.value(link.at, scope), value.length, name)];
        name = "la lista";
        continue;
      }
      const owner = name;
      name = link.name;
      if (value instanceof Native) {
        if (link.kind === "field") value = value.get(this, name);
        else {
          this.checkListener(link, scope);
          value = value.call(this, name, this.values(link.args, scope));
        }
        continue;
      }
      if (link.kind === "field" && value instanceof Json) {
        const json = value;
        value = json.data.get(name);
        if (value === undefined) this.lacks(json, owner, name);
        continue;
      }
      if (link.kind === "action" && value instanceof Store && value.kind === "mapa") {
        if (link.name !== "obtener_json") this.unknownMember("El mapa", "no sabe", link.name, ["obtener_json"]);
        if (link.args.length > 0) this.fail("data-count", `obtener_json no recibe datos, y llegaron ${link.args.length}.`);
        value = this.jsonOf(value);
        continue;
      }
      if (value instanceof Callable && link === links[0]) this.sameName(base, value);
      if (link.kind === "field") {
        value =
          this.field(value, link.name, scope).data.get(link.name) ??
          this.empty(this.field(value, link.name, scope), link.name);
        continue;
      }
      if (!(value instanceof Instance)) this.expected("un objeto", value);
      const action = value.def.actions.get(link.name) ?? this.unknownMember(value.def.name, "no sabe", link.name, value.def.actions.keys());
      value = this.invoke(action, this.values(link.args, scope), value);
    }
    return value;
  }

  lacks({ data }: Json, owner: string, name: string): never {
    const names = [...data.keys()].slice(0, 10).map(clip).join(", ");
    this.fail("json-lacks", `${clip(owner)} no trae ${clip(name)}: ${names ? `trae ${names}` : "está vacío"}.`);
  }

  /** A name that is both a piece and a function is the wrong one of them here. */
  private sameName(expr: Expr, value: Value): void {
    if (expr.kind !== "name" || !this.program.functions.has(expr.name)) return;
    const piece = this.main.vars.get(expr.name);
    if (!(piece instanceof Piece) || (value !== piece && !(value instanceof Callable && value.func))) return;
    const came = value === piece ? (piece.kind === "Ventana" ? "la Ventana" : `el ${piece.kind}`) : "la función";
    this.fail("name-repeated", `${clip(expr.name)} es a la vez ${piece.called} y una función: con un solo nombre, acá llegó ${came}.`);
  }

  /** Looks at how a function is registered before its data is worked out. */
  private checkListener({ name, args }: Extract<Link, { kind: "action" }>, scope: Scope): void {
    if (name !== "cuando" && name !== "olvidar") return;
    const [event, given] = args;
    if (event?.kind === "name" && isEvent(event.name) && !this.knows(event.name, scope)) {
      this.fail("name-is-text", `${event.name} es el nombre de un evento, y acá está escrito como una variable: los eventos son textos.`);
    }
    if (given?.kind === "name") {
      const value = this.peek(given.name, scope);
      if (value instanceof Piece) this.sameName(given, value);
    }
    // `boton.cuando("tocar", saludar())` calls the function instead of registering it.
    const func = given?.kind === "call" ? this.program.functions.get(given.name) : undefined;
    if (given?.kind !== "call" || !func || this.peek(given.name, scope) instanceof Callable) return;
    if (mayGiveFunction(func) && (given.args.length > 0 || func.params.length !== 1)) return;
    const called = clip(given.name);
    this.fail("listener-called", `${called}() llama a la función en este momento: en ${name} va su nombre solo, ${called}.`);
  }

  /** The value of a field that has NADA, or the failure when it has nothing yet. */
  private empty(owner: Instance, name: string): null {
    return owner.data.get(name) === null ? null : this.fail("field-empty", `El dato ${clip(name)} todavía no tiene valor.`);
  }

  /** The object of a field that can be used from here. */
  private field(owner: Value, name: string, scope: Scope): Instance {
    if (!(owner instanceof Instance)) this.expected("un objeto", owner);
    if (!owner.data.has(name)) this.unknownMember(owner.def.name, "no tiene", name, owner.data.keys());
    if (owner.def.secrets.has(name) && scope.self !== owner) this.fail("private", `El dato ${clip(name)} es privado: solo se usa adentro de su clase.`);
    return owner;
  }

  private unknownMember(owner: string, lacks: string, name: string, names: Iterable<string>): never {
    const other = twin(name, names);
    this.fail("member-unknown", `${clip(owner)} ${lacks} ${clip(name)}${other ? `, pero sí ${clip(other)}: ${MIND}` : "."}`);
  }

  /** Stops at a name that is there, but that this function did not say it uses. */
  private undeclared(name: string, scope: Scope): void {
    let last = scope;
    while (last.outer) last = last.outer;
    if (!last.func || last.uses?.has(name) || !(this.isOutside(name) || this.program.shared?.has(name))) return;
    this.fail("name-outside", `${clip(name)} está afuera de esta función, y la función no dice que lo usa.`);
  }

  /** Why a name means nothing here. */
  private unknownName(name: string, scope: Scope): never {
    this.undeclared(name, scope);
    if (this.hasScreen && colourNamed(name)) {
      this.fail("name-is-text", `${name} es el nombre de un color, y acá está escrito como una variable: los colores son textos.`);
    }
    const names = [...(scope.self?.data.keys() ?? []), ...this.objects.keys(), ...this.program.functions.keys()];
    for (let at: Scope | undefined = scope; at; at = at.outer) names.push(...at.vars.keys(), ...(at.formulas?.keys() ?? []));
    const other = twin(name, names);
    if (other) this.fail("name-unknown", `El nombre ${clip(name)} no está definido, pero existe ${clip(other)}: ${MIND}`);
    const here = FOREIGN_VALUES.get(fold(name));
    if (here) this.fail("foreign-word", writtenHere(name, here));
    // Shown at once or with a capital letter, it is likely a text.
    const isText = this.printing === this.line || name[0] !== name[0]!.toLowerCase();
    this.fail(
      "name-unknown",
      isText
        ? `El nombre ${clip(name)} no está definido: guardá antes un valor o, si es un texto, escribilo entre comillas.`
        : `El nombre ${clip(name)} no está definido: guardá un valor antes de usarlo.`
    );
  }

  private name(name: string, scope: Scope, folded = ""): Value {
    const value = this.find(name, scope, folded);
    return value === undefined ? this.unknownName(name, scope) : value;
  }

  /** What a variable or a field keeps, without running anything: the one of a SIEMPRE is not known. */
  private peek(name: string, scope: Scope): Value | undefined {
    for (let at: Scope | undefined = scope; at; at = at.outer) {
      const home = this.home(name, at);
      if (home.formulas?.has(name)) return undefined;
      const value = home.vars.get(name);
      if (value !== undefined) return value;
    }
    return scope.self?.data.get(name);
  }

  /** Whether a name means something here, without running anything. */
  private knows(name: string, scope: Scope): boolean {
    for (let at: Scope | undefined = scope; at; at = at.outer) if (this.home(name, at).formulas?.has(name)) return true;
    if (this.main.vars.has(name) || this.peek(name, scope) !== undefined || scope.self?.data.has(name)) return true;
    return this.objects.has(name) || this.program.functions.has(name);
  }

  /** What a name is worth, or undefined when it means nothing here. */
  private find(name: string, scope: Scope, folded = ""): Value | undefined {
    for (let at: Scope | undefined = scope; at; at = at.outer) {
      this.spend(1);
      const home = this.home(name, at);
      const formula = home.formulas?.get(name);
      if (formula) return this.inside(() => this.value(formula, home === at ? scope : home));
      const value = home.vars.get(name);
      if (value !== undefined) return value;
    }
    if (scope.self?.data.has(name)) return scope.self.data.get(name) ?? this.empty(scope.self, name);
    const object = this.objects.get(name) ?? this.modules.get(moduleNamed(name));
    if (object) return object;
    const func = this.program.functions.get(name);
    if (func) return new Callable((args) => this.invoke(func, args), func.params.length, func);
    const constant = CONSTANTS.get(folded);
    if (constant !== undefined) return constant;
    return folded === "ESTE" ? scope.self : undefined;
  }

  private call({ name, folded, args }: Extract<Expr, { kind: "call" }>, scope: Scope): Value | undefined {
    const values = this.values(args, scope);
    for (let at: Scope | undefined = scope; at; at = at.outer) {
      this.spend(1);
      const local = this.home(name, at).vars.get(name);
      if (local instanceof Callable) return local.run(values);
    }
    const field = scope.self?.data.get(name);
    if (field instanceof Callable) return field.run(values);
    const func = this.program.functions.get(name);
    if (func) return this.invoke(func, values);
    const builtin = BUILTINS.get(folded);
    if (!builtin) this.undeclared(name, scope);
    if (!builtin) this.unknownCall("función", name, this.program.functions.keys());
    const { min, max = min, run } = builtin;
    if (values.length < min || values.length > max) this.mismatch(folded, min, values.length);
    return run(this, values);
  }

  private unknownCall(what: "función" | "clase", name: string, names: Iterable<string>): never {
    const other = twin(name, names);
    const code = what === "clase" ? "class-unknown" : "function-unknown";
    if (other) this.fail(code, `La ${what} ${clip(name)} no existe, pero existe ${clip(other)}: ${MIND}`);
    const here = FOREIGN_VALUES.get(fold(name));
    if (here) this.fail("foreign-word", writtenHere(name, here));
    if (what === "clase" && this.modules.has("pantalla") && PIECES.some((kind) => kind === name)) {
      this.fail(code, `La clase ${name} no existe; la del módulo es pantalla.${name}.`);
    }
    this.fail(code, `La ${what} ${clip(name)} no existe.`);
  }

  /** Runs the lines of a function or an action with its own names. */
  private invoke(func: Func, args: Value[], self?: Instance): Value | undefined {
    this.match(func.name, func.params, args);
    return this.inside(() => {
      const vars = new Map(func.params.map((name, index) => [name, args[index]!]));
      return this.block(func.body, { vars, self, uses: func.uses, func: self ? undefined : func });
    });
  }

  /** One call more, which comes back to this line. */
  private inside<T>(run: () => T): T {
    this.calls += 1;
    if (this.calls > MAX_CALLS) this.fail("too-deep", DEEP);
    this.step();
    const { line } = this;
    const value = run();
    this.line = line;
    this.calls -= 1;
    return value;
  }

  private match(name: string, params: readonly string[], args: readonly Value[]): void {
    if (params.length !== args.length) this.mismatch(name, params.length, args.length);
  }

  /** `what` says which ones it takes. */
  mismatch(name: string, takes: number, given: number, what = ""): never {
    this.fail("data-count", `La cantidad de datos no coincide: ${clip(name)} recibe ${takes}${what && ` (${what})`} y le pasaste ${given}.`);
  }

  // -------------------------------------------------------------------------
  // Objects
  // -------------------------------------------------------------------------

  private create(name: string, args: Value[]): Instance {
    const def = this.program.classes.get(name) ?? this.unknownCall("clase", name, this.program.classes.keys());
    const family = lineage(def);
    for (const { fields, contract } of family) this.spend(20 + fields.length + (contract?.actions.length ?? 0));
    for (const { contract } of family) {
      const missing = contract?.actions.find((action) => !def.actions.has(action));
      if (missing) this.fail("contract-unfulfilled", `${clip(name)} no cumple ${clip(contract!.name)}: falta ${clip(missing)}.`);
    }
    const made = new Instance(def);
    for (const item of [...family].reverse()) this.fill(made, item, { vars: new Map() });
    if (def.build) this.invoke({ ...def.build, name }, args, made);
    else this.match(name, [], args);
    return made;
  }

  /** Gives their first value to the fields. */
  private fill(made: Instance, def: ClassDef, scope: Scope): void {
    const { line } = this;
    for (const field of def.fields) {
      this.line = field.line;
      const value = field.value && this.value(field.value, scope);
      made.data.set(field.name, value);
      if (value instanceof Native) value.savedAs(field.name);
    }
    this.line = line;
  }
}

/** A class and those it inherits from, the closest one first. */
function lineage(def: ClassDef): ClassDef[] {
  const all: ClassDef[] = [];
  for (let at: ClassDef | undefined = def; at; at = at.parent) all.push(at);
  return all;
}

/** What the lines written in a place can still use. */
function reachable(scope: Scope): Value[] {
  const all: Value[] = scope.self ? [scope.self] : [];
  for (let at: Scope | undefined = scope; at; at = at.outer) for (const value of at.vars.values()) all.push(value);
  return all;
}

/** `titulo <- titulo` where a parameter hides the field of the object: it would change nothing. */
function isOwnParam(
  { target, value }: Extract<Stmt, { kind: "assign" }>,
  { vars, self }: Scope
): boolean {
  if (target.kind !== "name" || value.kind !== "name" || target.name !== value.name) return false;
  return vars.has(target.name) && Boolean(self?.data.has(target.name));
}

/** Numbers that take longer to write or to divide. */
const isLong = (value: number) => !Number.isInteger(value) || Math.abs(value) > 1e15;

/** How a message calls what a part of a line stands for. */
function nameOf(expr: Expr): string {
  if (expr.kind === "name" || expr.kind === "call") return expr.name;
  if (expr.kind !== "path") return "la lista";
  const last = expr.links.at(-1)!;
  return last.kind === "index" ? "la lista" : last.name;
}

/** The name of what an expression is, when it has one. */
function ownName(expr: Expr): string | undefined {
  const last = expr.kind === "path" ? expr.links.at(-1)! : expr;
  return last.kind === "name" || last.kind === "field" ? last.name : undefined;
}
