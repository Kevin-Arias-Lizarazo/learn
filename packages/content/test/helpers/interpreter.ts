import type { Exercise } from "@learn/shared";

// ---------------------------------------------------------------------------
// A small interpreter for the pseudocode taught in the content sections.
//
// Supported syntax:
//   INICIO / FIN
//   x <- expr
//   lista[1] <- expr
//   ESCRIBIR expr, expr, ...
//   LEER x
//   SI cond ENTONCES ... [SI NO ...] FIN SI
//   MIENTRAS cond HACER ... FIN MIENTRAS
//   PARA i <- inicio HASTA fin [PASO paso] HACER ... FIN PARA
//   FUNCION nombre(a, b) ... [RETORNAR expr] FIN FUNCION
//   nombre(args) as a statement
// Expressions: + - * / MOD DIV, parentheses, == != >= <= > <, Y, O, NO,
// lists [a, b, c], positions list[i] (positions start at 1) and LONGITUD(list).
// ESCRIBIR joins its arguments with no added separator (strings carry spaces).
// Multiple ESCRIBIR statements print one line each, in order. If a program
// printed several lines, the expected answer would join them in order with
// "\n" (one output per line), and the prompt would have to say how to write
// them; all predict_output programs in these sections are kept to one line.
// The interpreter also counts executed statements and comparisons so tests can
// verify every step count stated in cards and exercises.
// ---------------------------------------------------------------------------

export interface FunctionRefValue {
  kind: "function-ref";
  name: string;
}

export type Value = number | string | boolean | undefined | Value[] | FunctionRefValue;

type Stmt =
  | { kind: "assign"; name: string; expr: string }
  | { kind: "assignIndex"; name: string; indexExpr: string; expr: string }
  | { kind: "print"; args: string[] }
  | { kind: "read"; name: string }
  | { kind: "if"; cond: string; then: Stmt[]; otherwise?: Stmt[] }
  | { kind: "while"; cond: string; body: Stmt[] }
  | { kind: "for"; varName: string; start: string; end: string; step?: string; body: Stmt[] }
  | { kind: "return"; expr: string }
  | { kind: "call"; expr: string };

interface FuncDef {
  name: string;
  params: string[];
  body: Stmt[];
}

interface Program {
  functions: Map<string, FuncDef>;
  main: Stmt[];
}

const ID_START = /[\p{L}_]/u;
const ID_PART = /[\p{L}\p{N}_]/u;
const VAR_NAME = "[\\p{L}_][\\p{L}\\p{N}_]*";

function splitTopLevel(text: string, separator: string): string[] {
  const parts: string[] = [];
  let current = "";
  let depth = 0;
  let inString = false;
  for (const ch of text) {
    if (ch === "\"") inString = !inString;
    if (!inString) {
      if (ch === "(" || ch === "[") depth++;
      if (ch === ")" || ch === "]") depth--;
      if (ch === separator && depth === 0) {
        parts.push(current.trim());
        current = "";
        continue;
      }
    }
    current += ch;
  }
  parts.push(current.trim());
  return parts;
}

function parseProgram(source: string[]): Program {
  const lines = source.map((line) => line.trim()).filter((line) => line.length > 0);
  let i = 0;
  const functions = new Map<string, FuncDef>();
  const main: Stmt[] = [];
  let seenInicio = false;
  let seenFin = false;
  let mainStarted = false;

  const peek = (): string | undefined => lines[i];

  const parseBlock = (stops: string[]): Stmt[] => {
    const out: Stmt[] = [];
    while (i < lines.length) {
      const line = lines[i]!.trim();
      if (stops.includes(line)) break;
      out.push(parseStatement());
    }
    return out;
  };

  const expectLine = (expected: string): void => {
    const line = peek();
    if (line !== expected) {
      throw new Error(`Se esperaba "${expected}" y llegó "${line ?? "el final"}"`);
    }
    i++;
  };

  const parseStatement = (): Stmt => {
    const line = peek();
    if (line === undefined) throw new Error("Fin inesperado del programa");
    i++;

    if (line === "INICIO" || line === "FIN" || line.startsWith("FIN ")) {
      throw new Error(`Palabra reservada fuera de lugar: "${line}"`);
    }
    if (/^SI\s+.+\s+ENTONCES$/.test(line)) {
      const cond = line.replace(/^SI\s+/, "").replace(/\s+ENTONCES$/, "");
      const thenBlock = parseBlock(["SI NO", "FIN SI"]);
      let otherwise: Stmt[] | undefined;
      if (peek() === "SI NO") {
        i++;
        otherwise = parseBlock(["FIN SI"]);
      }
      expectLine("FIN SI");
      return { kind: "if", cond, then: thenBlock, otherwise };
    }
    if (/^MIENTRAS\s+.+\s+HACER$/.test(line)) {
      const cond = line.replace(/^MIENTRAS\s+/, "").replace(/\s+HACER$/, "");
      const body = parseBlock(["FIN MIENTRAS"]);
      expectLine("FIN MIENTRAS");
      return { kind: "while", cond, body };
    }
    const forMatch = line.match(
      new RegExp(`^PARA\\s+(${VAR_NAME})\\s*<-\\s*(.+?)\\s+HASTA\\s+(.+?)\\s+HACER$`, "u")
    );
    if (forMatch) {
      const [, varName, startRaw, endRaw] = forMatch as unknown as [
        string,
        string,
        string,
        string
      ];
      let endExpr = endRaw.trim();
      let step: string | undefined;
      const pasoMatch = endExpr.match(/^(.+?)\s+PASO\s+(.+)$/);
      if (pasoMatch) {
        endExpr = pasoMatch[1]!.trim();
        step = pasoMatch[2]!.trim();
      }
      const body = parseBlock(["FIN PARA"]);
      expectLine("FIN PARA");
      return { kind: "for", varName, start: startRaw.trim(), end: endExpr, step, body };
    }
    if (/^ESCRIBIR\s+/.test(line)) {
      const args = splitTopLevel(line.replace(/^ESCRIBIR\s+/, ""), ",");
      return { kind: "print", args };
    }
    const readMatch = line.match(new RegExp(`^LEER\\s+(${VAR_NAME})$`, "u"));
    if (readMatch) return { kind: "read", name: readMatch[1]! };
    if (/^RETORNAR\s+/.test(line)) {
      return { kind: "return", expr: line.replace(/^RETORNAR\s+/, "") };
    }
    const assignIndexMatch = line.match(
      new RegExp(`^(${VAR_NAME})\\s*\\[\\s*(.+?)\\s*\\]\\s*<-\\s*(.+)$`, "u")
    );
    if (assignIndexMatch) {
      const [, name, indexExpr, expr] = assignIndexMatch as unknown as [
        string,
        string,
        string,
        string
      ];
      return { kind: "assignIndex", name, indexExpr: indexExpr.trim(), expr: expr.trim() };
    }
    const assignMatch = line.match(new RegExp(`^(${VAR_NAME})\\s*<-\\s*(.+)$`, "u"));
    if (assignMatch) {
      return { kind: "assign", name: assignMatch[1]!, expr: assignMatch[2]!.trim() };
    }
    const callMatch = line.match(new RegExp(`^(${VAR_NAME})\\s*\\((.*)\\)$`, "u"));
    if (callMatch) {
      return { kind: "call", expr: line };
    }
    throw new Error(`No se pudo interpretar la línea: "${line}"`);
  };

  while (i < lines.length) {
    const line = lines[i]!;
    if (line === "INICIO") {
      if (seenInicio || mainStarted || seenFin) {
        throw new Error('"INICIO" fuera de lugar');
      }
      seenInicio = true;
      i++;
      continue;
    }
    if (line === "FIN") {
      if (!seenInicio || seenFin) throw new Error('"FIN" fuera de lugar');
      seenFin = true;
      i++;
      continue;
    }
    if (seenFin) throw new Error("Hay líneas después de FIN");
    const funcMatch = line.match(
      new RegExp(`^FUNCION\\s+(${VAR_NAME})\\s*\\(([^)]*)\\)$`, "u")
    );
    if (funcMatch) {
      if (seenInicio || mainStarted) {
        throw new Error("Las funciones se definen antes de INICIO");
      }
      const name = funcMatch[1]!;
      const paramsRaw = funcMatch[2]!.trim();
      const params = paramsRaw.length === 0 ? [] : splitTopLevel(paramsRaw, ",");
      i++;
      const body = parseBlock(["FIN FUNCION"]);
      expectLine("FIN FUNCION");
      functions.set(name, { name, params, body });
      continue;
    }
    if (seenInicio && !mainStarted) mainStarted = true;
    if (!seenInicio && !mainStarted && line.startsWith("FUNCION")) {
      throw new Error("Función mal escrita");
    }
    if (!seenInicio) mainStarted = true;
    main.push(parseStatement());
  }
  if (seenInicio && !seenFin) throw new Error("Falta FIN");
  if (seenFin && !seenInicio) throw new Error("FIN sin INICIO");
  return { functions, main };
}

interface Token {
  type: "number" | "string" | "word" | "op";
  value: string;
}

function tokenize(expression: string): Token[] {
  const tokens: Token[] = [];
  let pos = 0;
  while (pos < expression.length) {
    const ch = expression[pos]!;
    if (/\s/.test(ch)) {
      pos++;
      continue;
    }
    if (ch === "\"") {
      let end = pos + 1;
      let value = "";
      while (end < expression.length && expression[end] !== "\"") {
        value += expression[end];
        end++;
      }
      if (end >= expression.length) throw new Error("Falta cerrar comillas");
      tokens.push({ type: "string", value });
      pos = end + 1;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      let end = pos;
      while (end < expression.length && /[0-9]/.test(expression[end]!)) end++;
      tokens.push({ type: "number", value: expression.slice(pos, end) });
      pos = end;
      continue;
    }
    if (ID_START.test(ch)) {
      let end = pos + 1;
      while (end < expression.length && ID_PART.test(expression[end]!)) end++;
      tokens.push({ type: "word", value: expression.slice(pos, end) });
      pos = end;
      continue;
    }
    const two = expression.slice(pos, pos + 2);
    if (["==", "!=", ">=", "<="].includes(two)) {
      tokens.push({ type: "op", value: two });
      pos += 2;
      continue;
    }
    if ("+-*/(),><[]".includes(ch)) {
      tokens.push({ type: "op", value: ch });
      pos++;
      continue;
    }
    throw new Error(`Carácter inesperado en expresión: "${ch}"`);
  }
  return tokens;
}

class ReturnSignal {
  constructor(readonly value: Value) {}
}

class Runner {
  private readonly outputLines: string[] = [];
  private steps = 0;
  private comparisons = 0;
  private callDepth = 0;
  private inputIndex = 0;
  private readonly maxSteps = 50000;
  private readonly maxCallDepth = 200;

  constructor(
    private readonly program: Program,
    private readonly inputs: string[]
  ) {}

  hasFunction(name: string): boolean {
    return this.program.functions.has(name);
  }

  run(): string[] {
    const globals = new Map<string, Value>();
    this.executeBlock(this.program.main, globals, true);
    return this.outputLines;
  }

  get stepCount(): number {
    return this.steps;
  }

  get comparisonCount(): number {
    return this.comparisons;
  }

  countComparison(): void {
    this.comparisons++;
  }

  private tick(): void {
    this.steps++;
    if (this.steps > this.maxSteps) {
      throw new Error("Demasiados pasos: posible bucle infinito");
    }
  }

  private executeBlock(statements: Stmt[], env: Map<string, Value>, isMain = false): void {
    for (const statement of statements) {
      this.executeStatement(statement, env, isMain);
    }
  }

  private executeStatement(statement: Stmt, env: Map<string, Value>, isMain: boolean): void {
    this.tick();
    switch (statement.kind) {
      case "assign": {
        const value = this.evaluate(statement.expr, env);
        env.set(statement.name, value);
        return;
      }
      case "assignIndex": {
        const indexValue = this.evaluate(statement.indexExpr, env);
        const value = this.evaluate(statement.expr, env);
        const list = env.get(statement.name);
        if (!Array.isArray(list)) {
          throw new Error(`La variable ${statement.name} no es una lista`);
        }
        const position = Number(indexValue);
        if (!Number.isInteger(position) || position < 1 || position > list.length) {
          throw new Error(
            `Posición fuera de rango: ${position} en ${statement.name} (largo ${list.length})`
          );
        }
        list[position - 1] = value;
        return;
      }
      case "print": {
        const rendered = statement.args
          .map((arg) => this.formatValue(this.evaluate(arg, env)))
          .join("");
        this.outputLines.push(rendered);
        return;
      }
      case "read": {
        if (this.inputIndex >= this.inputs.length) {
          throw new Error(`LEER ${statement.name}: no hay entrada disponible`);
        }
        const raw = this.inputs[this.inputIndex++]!;
        env.set(statement.name, /^-?\d+$/.test(raw.trim()) ? Number(raw.trim()) : raw);
        return;
      }
      case "if": {
        if (this.truthy(this.evaluate(statement.cond, env))) {
          this.executeBlock(statement.then, env);
        } else if (statement.otherwise) {
          this.executeBlock(statement.otherwise, env);
        }
        return;
      }
      case "while": {
        while (this.truthy(this.evaluate(statement.cond, env))) {
          this.tick();
          this.executeBlock(statement.body, env);
        }
        return;
      }
      case "for": {
        const start = Number(this.evaluate(statement.start, env));
        const end = Number(this.evaluate(statement.end, env));
        const step = statement.step ? Number(this.evaluate(statement.step, env)) : 1;
        if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(step) || step === 0) {
          throw new Error("PARA con límites inválidos");
        }
        for (let value = start; step > 0 ? value <= end : value >= end; value += step) {
          this.tick();
          env.set(statement.varName, value);
          this.executeBlock(statement.body, env);
        }
        return;
      }
      case "return": {
        if (isMain) throw new Error("RETORNAR fuera de una función");
        throw new ReturnSignal(this.evaluate(statement.expr, env));
      }
      case "call": {
        this.evaluate(statement.expr, env);
        return;
      }
    }
  }

  private evaluate(expression: string, env: Map<string, Value>): Value {
    const tokens = tokenize(expression);
    const parser = new ExpressionParser(tokens, env, this);
    const value = parser.parse();
    return value;
  }

  callBuiltin(name: string, args: Value[]): Value {
    const functionRef = (value: Value): FunctionRefValue => {
      if (
        value === null ||
        typeof value !== "object" ||
        Array.isArray(value) ||
        value.kind !== "function-ref"
      ) {
        throw new Error(`El argumento de ${name} debe ser una función`);
      }
      return value;
    };
    const requireList = (value: Value): Value[] => {
      if (!Array.isArray(value)) throw new Error(`${name} espera una lista`);
      return value;
    };
    if (name === "FILTRAR") {
      if (args.length !== 2) throw new Error("FILTRAR espera una lista y una función");
      const list = requireList(args[0]);
      const fn = functionRef(args[1]);
      const kept: Value[] = [];
      for (const item of list) {
        if (this.truthy(this.callFunction(fn.name, [item]))) kept.push(item);
      }
      return kept;
    }
    if (name === "TRANSFORMAR") {
      if (args.length !== 2) throw new Error("TRANSFORMAR espera una lista y una función");
      const list = requireList(args[0]);
      const fn = functionRef(args[1]);
      return list.map((item) => this.callFunction(fn.name, [item]));
    }
    if (name === "SUMAR") {
      if (args.length !== 1) throw new Error("SUMAR espera una sola lista");
      const list = requireList(args[0]);
      let total = 0;
      for (const item of list) {
        if (typeof item !== "number") throw new Error("SUMAR espera una lista de números");
        total += item;
      }
      return total;
    }
    throw new Error(`Función incorporada desconocida: ${name}`);
  }

  callFunction(name: string, args: Value[]): Value {
    const definition = this.program.functions.get(name);
    if (!definition) throw new Error(`Función no definida: ${name}`);
    if (definition.params.length !== args.length) {
      throw new Error(
        `La función ${name} espera ${definition.params.length} argumentos y recibió ${args.length}`
      );
    }
    this.callDepth++;
    if (this.callDepth > this.maxCallDepth) {
      this.callDepth--;
      throw new Error(`Demasiadas llamadas: posible recursión sin caso base en ${name}`);
    }
    try {
      const local = new Map<string, Value>();
      definition.params.forEach((param, index) => local.set(param, args[index]));
      try {
        this.executeBlock(definition.body, local);
      } catch (signal) {
        if (signal instanceof ReturnSignal) return signal.value;
        throw signal;
      }
      return undefined;
    } finally {
      this.callDepth--;
    }
  }

  private truthy(value: Value): boolean {
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return value !== 0;
    if (typeof value === "string") return value.length > 0;
    if (Array.isArray(value)) return value.length > 0;
    return false;
  }

  private formatValue(value: Value): string {
    if (value === true) return "verdadero";
    if (value === false) return "falso";
    if (value === undefined) return "";
    if (Array.isArray(value)) return `[${value.map((item) => this.formatValue(item)).join(", ")}]`;
    return String(value);
  }
}

class ExpressionParser {
  private pos = 0;
  private suppress = 0;

  constructor(
    private readonly tokens: Token[],
    private readonly env: Map<string, Value>,
    private readonly runner: Runner
  ) {}

  parse(): Value {
    const value = this.parseOr();
    if (this.pos < this.tokens.length) {
      throw new Error(`Sobra texto en la expresión: "${this.tokens[this.pos]!.value}"`);
    }
    return value;
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private matchWord(word: string): boolean {
    const token = this.peek();
    if (token && token.type === "word" && token.value === word) {
      this.pos++;
      return true;
    }
    return false;
  }

  private matchOp(op: string): boolean {
    const token = this.peek();
    if (token && token.type === "op" && token.value === op) {
      this.pos++;
      return true;
    }
    return false;
  }

  private parseOr(): Value {
    let left = this.parseAnd();
    while (this.matchWord("O")) {
      if (this.suppress === 0 && this.toBool(left)) {
        this.suppress++;
        try {
          this.parseAnd();
        } finally {
          this.suppress--;
        }
        left = true;
      } else {
        const right = this.parseAnd();
        left = this.toBool(left) || this.toBool(right);
      }
    }
    return left;
  }

  private parseAnd(): Value {
    let left = this.parseNot();
    while (this.matchWord("Y")) {
      if (this.suppress === 0 && !this.toBool(left)) {
        this.suppress++;
        try {
          this.parseNot();
        } finally {
          this.suppress--;
        }
        left = false;
      } else {
        const right = this.parseNot();
        left = this.toBool(left) && this.toBool(right);
      }
    }
    return left;
  }

  private parseNot(): Value {
    if (this.matchWord("NO")) {
      return !this.toBool(this.parseNot());
    }
    return this.parseComparison();
  }

  private parseComparison(): Value {
    const left = this.parseAdditive();
    const token = this.peek();
    if (token && token.type === "op" && [">", "<", ">=", "<=", "==", "!="].includes(token.value)) {
      this.pos++;
      const right = this.parseAdditive();
      if (this.suppress === 0) this.runner.countComparison();
      const bothText = typeof left === "string" && typeof right === "string";
      switch (token.value) {
        case ">":
          return bothText ? left > right : Number(left) > Number(right);
        case "<":
          return bothText ? left < right : Number(left) < Number(right);
        case ">=":
          return bothText ? left >= right : Number(left) >= Number(right);
        case "<=":
          return bothText ? left <= right : Number(left) <= Number(right);
        case "==":
          return left === right;
        case "!=":
          return left !== right;
      }
    }
    return left;
  }

  private parseAdditive(): Value {
    let left = this.parseMultiplicative();
    for (;;) {
      if (this.matchOp("+")) {
        const right = this.parseMultiplicative();
        if (typeof left === "string" || typeof right === "string") {
          left = `${left}${right}`;
        } else {
          left = Number(left) + Number(right);
        }
      } else if (this.matchOp("-")) {
        const right = this.parseMultiplicative();
        left = Number(left) - Number(right);
      } else {
        return left;
      }
    }
  }

  private parseMultiplicative(): Value {
    let left = this.parseUnary();
    for (;;) {
      if (this.matchOp("*")) {
        const right = this.parseUnary();
        left = Number(left) * Number(right);
      } else if (this.matchOp("/")) {
        const right = this.parseUnary();
        const divisor = Number(right);
        if (this.suppress === 0 && divisor === 0) throw new Error("División por cero");
        left = Number(left) / divisor;
      } else if (this.matchWord("DIV")) {
        const right = this.parseUnary();
        const divisor = Number(right);
        if (this.suppress === 0 && divisor === 0) throw new Error("División por cero");
        left = Math.trunc(Number(left) / divisor);
      } else if (this.matchWord("MOD")) {
        const right = this.parseUnary();
        left = Number(left) % Number(right);
      } else {
        return left;
      }
    }
  }

  private parseUnary(): Value {
    if (this.matchOp("-")) {
      return -Number(this.parseUnary());
    }
    return this.parsePrimary();
  }

  private parsePrimary(): Value {
    const token = this.peek();
    if (!token) throw new Error("Expresión incompleta");
    if (token.type === "number") {
      this.pos++;
      return Number(token.value);
    }
    if (token.type === "string") {
      this.pos++;
      return token.value;
    }
    if (token.type === "op" && token.value === "(") {
      this.pos++;
      const value = this.parseOr();
      if (!this.matchOp(")")) throw new Error("Falta cerrar paréntesis");
      return value;
    }
    if (token.type === "op" && token.value === "[") {
      this.pos++;
      const items: Value[] = [];
      if (!this.matchOp("]")) {
        do {
          items.push(this.parseOr());
        } while (this.matchOp(","));
        if (!this.matchOp("]")) throw new Error("Falta cerrar corchetes de la lista");
      }
      return items;
    }
    if (token.type === "word") {
      this.pos++;
      if (this.matchOp("(")) {
        const args: Value[] = [];
        if (!this.matchOp(")")) {
          do {
            args.push(this.parseOr());
          } while (this.matchOp(","));
          if (!this.matchOp(")")) throw new Error("Falta cerrar paréntesis de llamada");
        }
        if (this.suppress > 0) return undefined;
        if (token.value === "LONGITUD") {
          if (args.length !== 1) throw new Error("LONGITUD espera un solo argumento");
          const list = args[0];
          if (!Array.isArray(list)) throw new Error("LONGITUD espera una lista");
          return list.length;
        }
        if (token.value === "FILTRAR" || token.value === "TRANSFORMAR" || token.value === "SUMAR") {
          return this.runner.callBuiltin(token.value, args);
        }
        return this.runner.callFunction(token.value, args);
      }
      if (this.matchOp("[")) {
        const index = this.parseOr();
        if (!this.matchOp("]")) throw new Error("Falta cerrar corchetes de la posición");
        if (this.suppress > 0) return undefined;
        const list = this.env.get(token.value);
        if (!Array.isArray(list)) throw new Error(`La variable ${token.value} no es una lista`);
        const position = Number(index);
        if (!Number.isInteger(position) || position < 1 || position > list.length) {
          throw new Error(
            `Posición fuera de rango: ${position} en ${token.value} (largo ${list.length})`
          );
        }
        return list[position - 1];
      }
      if (this.suppress > 0) return undefined;
      if (token.value === "verdadero") return true;
      if (token.value === "falso") return false;
      if (this.env.has(token.value)) return this.env.get(token.value);
      if (this.runner.hasFunction(token.value)) {
        return { kind: "function-ref", name: token.value };
      }
      throw new Error(`Variable no definida: ${token.value}`);
    }
    throw new Error(`Token inesperado: "${token.value}"`);
  }

  private toBool(value: Value): boolean {
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return value !== 0;
    if (typeof value === "string") return value.length > 0;
    if (Array.isArray(value)) return value.length > 0;
    return false;
  }
}

export interface RunStats {
  output: string[];
  steps: number;
  comparisons: number;
}

export function runProgramWithStats(lines: string[], inputs: string[] = []): RunStats {
  const program = parseProgram(lines);
  const runner = new Runner(program, inputs);
  const output = runner.run();
  return { output, steps: runner.stepCount, comparisons: runner.comparisonCount };
}

export function runProgram(lines: string[], inputs: string[] = []): string[] {
  return runProgramWithStats(lines, inputs).output;
}

export function inputsFromPrompt(prompt: string): string[] {
  return [...prompt.matchAll(/"([^"]*)"/g)].map((match) => match[1]!);
}

export function normalizeOutput(value: string): string {
  return value.trim().toLowerCase().replace(/[ \t]+/g, " ");
}

export function outputKey(lines: readonly string[]): string {
  return lines.map((line) => line.trim().toLowerCase()).join("\n");
}

export function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

export function normalizeProgram(lines: readonly string[]): string {
  return lines
    .map((line) => line.trim().replace(/\s+/g, " "))
    .join("\n")
    .toLowerCase();
}

export function completeTemplateWithChoices(
  exercise: Extract<Exercise, { kind: "fill_blank" }>,
  choices: readonly number[]
): string[] {
  let blankIndex = 0;
  return exercise.codeTemplate.map((line) =>
    line.replace(/___/g, () => {
      const index = blankIndex++;
      const blank = exercise.blanks[index];
      if (!blank) throw new Error(`Faltan opciones para los blancos en ${exercise.id}`);
      return blank.options[choices[index] ?? blank.correctIndex]!;
    })
  );
}

export function completeTemplate(exercise: Extract<Exercise, { kind: "fill_blank" }>): string[] {
  return completeTemplateWithChoices(
    exercise,
    exercise.blanks.map((blank) => blank.correctIndex)
  );
}

export function probeInputSets(code: readonly string[], promptInputs: string[]): string[][] {
  const probes: string[][] = [promptInputs];
  if (!code.some((line) => /\bLEER\b/.test(line)) || promptInputs.length === 0) return probes;
  if (promptInputs.every((value) => /^-?\d+$/.test(value))) {
    for (const value of ["0", "1", "5", "-3"]) {
      if (promptInputs.length === 1) probes.push([value]);
      else {
        for (let pos = 0; pos < promptInputs.length; pos++) {
          const copy = [...promptInputs];
          copy[pos] = value;
          probes.push(copy);
        }
      }
    }
  } else {
    for (const value of ["Ana", "Zoe", "Sol"]) {
      if (promptInputs.length === 1) probes.push([value]);
      else {
        const copy = [...promptInputs];
        copy[0] = value;
        probes.push(copy);
      }
    }
  }
  return [...new Map(probes.map((set) => [set.join("\u0000"), set])).values()];
}
