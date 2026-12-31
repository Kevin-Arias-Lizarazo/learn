import { BUILTINS } from "./builtins.js";
import { FOREIGN_VALUES, writtenHere } from "./foreign.js";
import { clip, fold, Problem } from "./lexer.js";
import { closest, CONSTANTS, didYouMean, needsParentheses, type ClassDef, type Expr, type Func, type Program, type Stmt } from "./parser.js";
import { Callable, describe, fromText, Instance, Store, storeNames, type Value } from "./values.js";
import { COLOURS, DEVICE, type Screen } from "./window.js";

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

export const DEEP = "Demasiadas llamadas una adentro de otra: a la recursión le falta el caso que la corta.";

/** The names that a line can see. */
interface Scope {
  vars: Map<string, Value>;
  /** Names of SIEMPRE, worked out each time they are read. */
  formulas?: Map<string, Expr>;
  self?: Instance;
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

/** What to tell about anything that stopped a program. */
export function failureOf(cause: unknown, line = 1): { line: number; message: string } {
  if (cause instanceof Problem) return { line: cause.line, message: cause.message };
  // A RangeError is the stack of this computer, smaller than usual. Anything else would be
  // a mistake of the engine or of its host; the learner still gets an answer.
  return { line, message: cause instanceof RangeError ? DEEP : "No se pudo seguir con esta línea." };
}

/** A name that is only different in capitals or accents. */
const twin = (name: string, names: Iterable<string>) => [...names].find((other) => fold(other) === fold(name));
const MIND = "las mayúsculas y los acentos cuentan.";

const count = (amount: number, one: string) => `${amount} ${one}${amount === 1 ? "" : "s"}`;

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
  /** The pieces whose text comes from a SIEMPRE. */
  private readonly kept = new Map<string, { line: number; value: Expr }>();
  /** Work done since what is kept was measured. */
  private grown = 0;

  constructor(
    private readonly program: Program,
    private readonly inputs: readonly string[],
    private limit: Limit,
    private readonly screen?: Screen
  ) {}

  run(events: readonly string[]): void {
    for (const def of this.program.objects) {
      const made = new Instance(def);
      this.objects.set(def.name, made);
      this.fill(made, def, { vars: new Map(), self: made });
    }
    this.block(this.program.main, this.main);
    for (const event of events) {
      if (!this.react(event)) this.fail(`No hay un CUANDO para "${clip(event)}".`);
    }
    this.settle();
  }

  /** One event of a program that goes on listening, with all the limits from the beginning. */
  answer(event: string, limit: Limit): void {
    this.limit = limit;
    this.steps = this.work = 0;
    this.react(event);
    this.settle();
  }

  private react(event: string): boolean {
    const handlers = this.program.handlers.filter((handler) => handler.event === event);
    for (const { body } of handlers) this.block(body, this.main);
    return handlers.length > 0;
  }

  /** Leaves everything ready to be seen. */
  private settle(): void {
    if (!this.screen) return;
    for (const [name, { line, value }] of this.kept) {
      this.line = line;
      this.screen.write(this, name, this.value(value, this.main));
    }
    // What is kept cannot grow faster than the work.
    this.grown += this.work;
    if (this.grown < MAX_KEPT) return;
    this.grown = 0;
    this.measure();
  }

  /** Goes over everything that the program can still reach. */
  private measure(): void {
    const seen = new Set<unknown>();
    const pending: Iterator<Value | undefined>[] = [this.main.vars.values(), this.objects.values()];
    let kept = 0;
    for (let next = pending.at(-1); next; next = pending.at(-1)) {
      const { done, value } = next.next();
      if (done) {
        pending.pop();
        continue;
      }
      kept += 1;
      if (kept > MAX_KEPT) this.fail("El programa guarda demasiadas cosas: vaciá alguna lista.");
      const isLongText = typeof value === "string" && value.length > 100;
      if ((typeof value !== "object" && !isLongText) || value === null || seen.has(value)) continue;
      seen.add(value);
      // An empty one takes room too.
      if (typeof value === "object") kept += Array.isArray(value) ? 5 : 20;
      if (typeof value === "string") kept += value.length >> 3;
      else if (Array.isArray(value)) pending.push(value.values());
      else if (value instanceof Instance) pending.push(value.data.values());
      else if (value instanceof Store) pending.push(value.items.values(), value.entries.keys(), value.entries.values());
      else if (value.remembers) pending.push(value.remembers()[Symbol.iterator]());
    }
  }

  // -------------------------------------------------------------------------
  // What goes wrong
  // -------------------------------------------------------------------------

  fail(message: string, line = this.line): never {
    throw new Problem(line, message);
  }

  expected(wanted: string, value: Value): never {
    this.fail(`Acá hace falta ${wanted} y llegó ${describe(value)}.`);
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
    if (worst) this.fail("El programa no termina: revisá la condición del MIENTRAS.", worst.line);
    this.fail("El programa no termina a tiempo: da demasiados pasos.");
  }

  private deeper(): void {
    this.depth += 1;
    if (this.depth > MAX_DEPTH) this.fail(DEEP);
  }

  number(value: Value): number {
    return typeof value === "number" ? value : this.expected("un número", value);
  }

  truth(value: Value): boolean {
    return typeof value === "boolean" ? value : this.expected("algo verdadero o falso", value);
  }

  finite(value: number): number {
    return Number.isFinite(value) ? value : this.fail("El número es demasiado grande.");
  }

  /** Turns a position, counted from 1, into an index. */
  place(position: Value, last: number, name: string, size = last): number {
    const value = this.number(position);
    if (Number.isInteger(value) && value >= 1 && value <= last) return value - 1;
    this.fail(`La posición ${show(value)} está fuera de rango: ${clip(name)} tiene ${count(size, "elemento")}.`);
  }

  private text(value: string): string {
    if (value.length > MAX_TEXT) this.fail("El texto pasa los 10.000 caracteres.");
    this.spend(value.length >> 3);
    return value;
  }

  // -------------------------------------------------------------------------
  // What is shown
  // -------------------------------------------------------------------------

  print(text: string): void {
    if (this.output.length === MAX_PRINTED) {
      const worst = this.worstLoop();
      if (worst) this.fail("El programa muestra más de 500 líneas: revisá la condición del MIENTRAS.", worst.line);
      this.fail("El programa muestra más de 500 líneas: puede que no termine.");
    }
    this.output.push(text);
  }

  /** A value as ESCRIBIR shows it. */
  show(value: Value): string {
    if (!Array.isArray(value)) return this.showOne(value);
    let text = "";
    const add = (piece: string) => {
      text += piece;
      if (text.length > MAX_TEXT) this.text(text);
    };
    const walk = (list: Value[], inside: number) => {
      if (inside > MAX_LISTS_INSIDE) this.fail("La lista tiene demasiadas listas adentro para mostrarla.");
      add("[");
      list.forEach((item, index) => {
        this.spend(1);
        if (index > 0) add(", ");
        if (Array.isArray(item)) walk(item, inside + 1);
        else add(this.showOne(item));
      });
      add("]");
    };
    walk(value, 0);
    return this.text(text);
  }

  private showOne(value: Exclude<Value, Value[]>): string {
    if (value instanceof Callable) this.fail("Una función no se puede mostrar: hay que llamarla.");
    if (value instanceof Store) this.fail(`No se puede mostrar ${storeNames([value.kind])} de una vez.`);
    if (value instanceof Instance) return `un objeto ${value.def.name}`;
    if (typeof value === "number") this.spend(isLong(value) ? 12 : 2);
    return show(value);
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
          this.fail(`${clip(nameOf(statement.value))} es a la vez el dato que llega y el del objeto: ponele otro nombre al que llega.`);
        }
        this.assign(statement.target, this.value(statement.value, scope), scope);
        return undefined;
      case "print": {
        let text = "";
        for (const arg of statement.args) {
          this.printing = statement.line;
          text = this.text(text + this.show(this.value(arg, scope)));
        }
        this.print(text);
        return undefined;
      }
      case "read": {
        const written = this.inputs[this.read];
        if (written === undefined) this.fail("LEER no tiene más datos: el programa ya los leyó todos.");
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
        if (by === 0) this.fail("El PASO de un PARA no puede ser 0.");
        for (let value = from; by > 0 ? value <= to : value >= to; value += by) {
          this.step();
          this.keep(statement.name, value, scope);
          const returned = this.block(statement.body, scope);
          if (returned !== undefined) return returned;
          this.line = statement.line;
        }
        return undefined;
      }
      case "return":
        return this.value(statement.value, scope);
      case "call":
        this.evaluate(statement.call, scope);
        return undefined;
      case "formula":
        if (this.screen?.has(statement.name)) {
          if (scope !== this.main) this.fail("El SIEMPRE de una pieza va afuera de las funciones.");
          this.kept.set(statement.name, statement);
        }
        (scope.formulas ??= new Map()).set(statement.name, statement.value);
        this.name(statement.name, scope);
        return undefined;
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
        const table = this.tables.get(statement.table) ?? this.fail(`La tabla ${clip(statement.table)} no existe.`);
        this.spend(statement.columns.length * table.columns.length);
        const shown = statement.columns.map((column) => {
          const at = table.columns.indexOf(column);
          return at < 0 ? this.fail(`La tabla ${clip(statement.table)} no tiene la columna ${clip(column)}.`) : at;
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

  private assign(target: Expr, value: Value, scope: Scope): void {
    if (target.kind === "name") return this.keep(target.name, value, scope);
    if (target.kind !== "path") return;
    const last = target.links.at(-1)!;
    const holder: Expr = target.links.length > 1 ? { ...target, links: target.links.slice(0, -1) } : target.base;
    const owner = this.value(holder, scope);
    if (last.kind === "index") {
      if (!Array.isArray(owner)) this.expected("una lista", owner);
      owner[this.place(this.value(last.at, scope), owner.length, nameOf(holder))] = value;
    } else this.field(owner, last.name, scope).data.set(last.name, value);
  }

  /** Keeps a value under a name: a field of the object, if it has one like that, or a variable. */
  private keep(name: string, value: Value, scope: Scope): void {
    const isOwn = scope.vars.has(name);
    const isField = !isOwn && scope.self?.data.has(name);
    const isPiece = !isOwn && !isField && this.screen?.has(name);
    if (scope.formulas?.has(name) || (isPiece && this.kept.has(name))) {
      this.fail(`El valor de ${clip(name)} sale solo de su SIEMPRE: no se puede cambiar.`);
    }
    if (isField) scope.self!.data.set(name, value);
    else if (isPiece) this.screen!.write(this, name, value);
    else scope.vars.set(name, value);
  }

  // -------------------------------------------------------------------------
  // Expressions
  // -------------------------------------------------------------------------

  private value(expr: Expr, scope: Scope): Value {
    const value = this.evaluate(expr, scope);
    return value === undefined ? this.fail(`${clip(nameOf(expr))} no devuelve ningún valor.`) : value;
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
        return scope.self ?? this.fail("ESTE solo vale adentro de una clase.");
      case "list":
        this.spend(4);
        return expr.items.map((item) => this.value(item, scope));
      case "not":
        return !this.truth(this.value(expr.of, scope));
      case "minus":
        return -this.number(this.value(expr.of, scope));
      case "chain":
        return this.chain(expr, scope);
      case "call":
        return this.call(expr, scope);
      case "device":
        return this.device(expr, scope);
      case "new":
        return this.create(expr.name, this.values(expr.args, scope));
      case "path":
        return this.path(expr, scope);
      case "lambda":
        this.spend(10);
        return new Callable((args) => {
          this.match("esa función", expr.params, args);
          return this.inside(() => {
            const vars = new Map(expr.params.map((name, index) => [name, args[index]!]));
            return this.value(expr.body, { vars, outer: scope, self: scope.self });
          });
        }, () => reachable(scope));
    }
  }

  private values(exprs: readonly Expr[], scope: Scope): Value[] {
    return exprs.map((expr) => this.value(expr, scope));
  }

  private chain({ first, rest }: Extract<Expr, { kind: "chain" }>, scope: Scope): Value {
    let left = this.value(first, scope);
    for (const { op, right } of rest) {
      this.spend(1);
      if (op === "O" || op === "Y") {
        // The second part is not looked at when the first one decides.
        if (this.truth(left) === (op === "Y")) left = this.truth(this.value(right, scope));
      } else left = this.operate(op, left, this.value(right, scope));
    }
    return left;
  }

  private operate(op: string, left: Value, right: Value): Value {
    switch (op) {
      case "==":
      case "!=":
      case "<":
      case ">":
      case "<=":
      case ">=":
        return this.compare(op, left, right);
      case "+":
        if (typeof left === "string" || typeof right === "string") return this.text(this.show(left) + this.show(right));
        return this.finite(this.number(left) + this.number(right));
    }
    const [a, b] = [this.number(left), this.number(right)];
    if (op === "-") return this.finite(a - b);
    if (op === "*") return this.finite(a * b);
    if (b === 0) this.fail("No se puede dividir por cero.");
    // The rest of a very big number takes many turns.
    if (op === "MOD" && isLong(a)) this.spend(20);
    if (op === "MOD") return a % b;
    return this.finite(op === "DIV" ? Math.trunc(a / b) : a / b);
  }

  private compare(op: string, left: Value, right: Value): boolean {
    this.comparisons += 1;
    if (op === "==") return this.same(left, right);
    if (op === "!=") return !this.same(left, right);
    if (typeof left === "string") this.spend(left.length >> 5);
    const texts = typeof left === "string" && typeof right === "string";
    const [a, b] = texts ? [left, right] : [this.number(left), this.number(right)];
    return op === "<" ? a < b : op === ">" ? a > b : op === "<=" ? a <= b : a >= b;
  }

  /** Lists are the same when they have the same; anything else, when it is that one. */
  private same(left: Value, right: Value): boolean {
    const pending: [Value, Value][] = [[left, right]];
    /** Pairs already being compared: a list may be inside itself. */
    const seen = new Map<Value, Set<Value>>();
    for (let pair = pending.pop(); pair; pair = pending.pop()) {
      const [a, b] = pair;
      this.spend(typeof a === "string" ? 1 + (a.length >> 5) : 1);
      if (a === b) continue;
      if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
      this.spend(10);
      const others = seen.get(a) ?? new Set();
      if (others.has(b)) continue;
      seen.set(a, others.add(b));
      // Last ones first, so that the first ones are looked at first.
      for (let at = a.length - 1; at >= 0; at -= 1) {
        this.spend(1);
        pending.push([a[at]!, b[at]!]);
      }
    }
    return true;
  }

  private path({ base, links }: Extract<Expr, { kind: "path" }>, scope: Scope): Value | undefined {
    let value: Value | undefined = this.value(base, scope);
    let name = nameOf(base);
    for (const link of links) {
      this.spend(1);
      if (value === undefined) this.fail(`${clip(name)} no devuelve ningún valor.`);
      if (link.kind === "index") {
        if (!Array.isArray(value)) this.expected("una lista", value);
        value = value[this.place(this.value(link.at, scope), value.length, name)];
        name = "la lista";
        continue;
      }
      name = link.name;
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

  /** The value of a field that has NADA, or the failure when it has nothing yet. */
  private empty(owner: Instance, name: string): null {
    return owner.data.get(name) === null ? null : this.fail(`El dato ${clip(name)} todavía no tiene valor.`);
  }

  /** The object of a field that can be used from here. */
  private field(owner: Value, name: string, scope: Scope): Instance {
    if (!(owner instanceof Instance)) this.expected("un objeto", owner);
    if (!owner.data.has(name)) this.unknownMember(owner.def.name, "no tiene", name, owner.data.keys());
    if (owner.def.secrets.has(name) && scope.self !== owner) this.fail(`El dato ${clip(name)} es privado: solo se usa adentro de su clase.`);
    return owner;
  }

  private unknownMember(owner: string, lacks: string, name: string, names: Iterable<string>): never {
    const other = twin(name, names);
    this.fail(`${clip(owner)} ${lacks} ${clip(name)}${other ? `, pero sí ${clip(other)}: ${MIND}` : "."}`);
  }

  /** Why a name means nothing here. */
  private unknownName(name: string, scope: Scope): never {
    const names = [
      ...(scope.self?.data.keys() ?? []),
      ...this.objects.keys(),
      ...this.program.functions.keys(),
      ...(this.screen?.names() ?? [])
    ];
    for (let at: Scope | undefined = scope; at; at = at.outer) names.push(...at.vars.keys(), ...(at.formulas?.keys() ?? []));
    const other = twin(name, names);
    if (other) this.fail(`El nombre ${clip(name)} no está definido, pero existe ${clip(other)}: ${MIND}`);
    const here = FOREIGN_VALUES.get(fold(name));
    if (here) this.fail(writtenHere(name, here));
    if (this.screen) {
      const ofDevice = DEVICE.get(fold(name));
      if (ofDevice) this.fail(needsParentheses(name, ofDevice.usage));
      const colour = COLOURS.find((one) => fold(one) === fold(name));
      if (colour) this.fail(`El color va entre comillas: "${colour}".`);
    }
    // Shown at once or with a capital letter, it is likely a text.
    const isText = this.printing === this.line || name[0] !== name[0]!.toLowerCase();
    this.fail(
      isText
        ? `El nombre ${clip(name)} no está definido: guardá antes un valor o, si es un texto, escribilo entre comillas.`
        : `El nombre ${clip(name)} no está definido: guardá un valor antes de usarlo.`
    );
  }

  private name(name: string, scope: Scope, folded = ""): Value {
    for (let at: Scope | undefined = scope; at; at = at.outer) {
      this.spend(1);
      const formula = at.formulas?.get(name);
      if (formula) return this.inside(() => this.value(formula, scope));
      const value = at.vars.get(name);
      if (value !== undefined) return value;
    }
    if (scope.self?.data.has(name)) return scope.self.data.get(name) ?? this.empty(scope.self, name);
    const object = this.objects.get(name);
    if (object) return object;
    if (this.screen?.has(name)) {
      const kept = this.kept.get(name);
      return kept ? this.inside(() => this.value(kept.value, this.main)) : this.screen.read(this, name);
    }
    const func = this.program.functions.get(name);
    if (func) return new Callable((args) => this.invoke(func, args));
    const constant = CONSTANTS.get(folded);
    if (constant !== undefined) return constant;
    if (scope.self && folded === "ESTE") return scope.self;
    this.unknownName(name, scope);
  }

  private call({ name, folded, args }: Extract<Expr, { kind: "call" }>, scope: Scope): Value | undefined {
    // `PINTA(hoja, ...)`: the name is what is wrong, not that a LIENZO has no text.
    if (this.screen && !this.isCallable(name, folded, scope)) this.unknownCall("función", name, this.program.functions.keys());
    const values = this.values(args, scope);
    for (let at: Scope | undefined = scope; at; at = at.outer) {
      this.spend(1);
      const local = at.vars.get(name);
      if (local instanceof Callable) return local.run(values);
    }
    const field = scope.self?.data.get(name);
    if (field instanceof Callable) return field.run(values);
    const func = this.program.functions.get(name);
    if (func) return this.invoke(func, values);
    const builtin = BUILTINS.get(folded);
    if (!builtin) this.unknownCall("función", name, this.program.functions.keys());
    const { min, max = min, run } = builtin;
    if (values.length < min || values.length > max) this.mismatch(folded, min, values.length);
    return run(this, values);
  }

  private isCallable(name: string, folded: string, scope: Scope): boolean {
    if (this.program.functions.has(name) || BUILTINS.has(folded)) return true;
    for (let at: Scope | undefined = scope; at; at = at.outer) if (at.vars.get(name) instanceof Callable) return true;
    return scope.self?.data.get(name) instanceof Callable;
  }

  private device({ name, piece, args }: Extract<Expr, { kind: "device" }>, scope: Scope): Value | undefined {
    const { takes, run } = DEVICE.get(name)!;
    const own = piece === undefined ? 0 : 1;
    if (args.length !== takes) this.mismatch(name, takes + own, args.length + own);
    return run(this, this.screen!, this.values(args, scope), this.screen!.piece(piece ?? ""));
  }

  private unknownCall(what: "función" | "clase", name: string, names: Iterable<string>): never {
    const other = twin(name, names);
    if (other) this.fail(`La ${what} ${clip(name)} no existe, pero existe ${clip(other)}: ${MIND}`);
    const here = FOREIGN_VALUES.get(fold(name));
    if (here) this.fail(writtenHere(name, here));
    const close = this.screen && what === "función" ? closest(name, [...this.program.functions.keys(), ...DEVICE.keys()]) : "";
    this.fail(`La ${what} ${clip(name)} no existe.${didYouMean(close)}`);
  }

  /** Runs the lines of a function or an action with its own names. */
  private invoke(func: Func, args: Value[], self?: Instance): Value | undefined {
    this.match(func.name, func.params, args);
    return this.inside(() => {
      const vars = new Map(func.params.map((name, index) => [name, args[index]!]));
      return this.block(func.body, { vars, self });
    });
  }

  /** One call more, which comes back to this line. */
  private inside<T>(run: () => T): T {
    this.calls += 1;
    if (this.calls > MAX_CALLS) this.fail(DEEP);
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

  private mismatch(name: string, takes: number, given: number): never {
    this.fail(`La cantidad de datos no coincide: ${clip(name)} recibe ${takes} y le pasaste ${given}.`);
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
      if (missing) this.fail(`${clip(name)} no cumple ${clip(contract!.name)}: falta ${clip(missing)}.`);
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
      made.data.set(field.name, field.value && this.value(field.value, scope));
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
  if (expr.kind === "name" || expr.kind === "call" || expr.kind === "device") return expr.name;
  if (expr.kind !== "path") return "la lista";
  const last = expr.links.at(-1)!;
  return last.kind === "index" ? "la lista" : last.name;
}

/** Decimals without the noise of the binary ones: 0.1 + 0.2 is 0.3. */
function show(value: number | string | boolean | null): string {
  if (typeof value === "number") return String(Number.isInteger(value) ? value : Number(value.toPrecision(15)));
  if (typeof value === "boolean") return value ? "verdadero" : "falso";
  return value ?? "NADA";
}
