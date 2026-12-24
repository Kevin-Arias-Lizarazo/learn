import { describe, it, expect } from "vitest";
import { stagePseudocode } from "../src/pseudocode/index.js";
import {
  LESSON_CARD_VISUALS,
  type Exercise,
  type Lesson,
  type Topic
} from "@learn/shared";

// ---------------------------------------------------------------------------
// A small interpreter for the pseudocode taught in this section.
//
// Supported syntax:
//   INICIO / FIN
//   x <- expr
//   ESCRIBIR expr, expr, ...
//   LEER x
//   SI cond ENTONCES ... [SI NO ...] FIN SI
//   MIENTRAS cond HACER ... FIN MIENTRAS
//   PARA i <- inicio HASTA fin [PASO paso] HACER ... FIN PARA
//   FUNCION nombre(a, b) ... [RETORNAR expr] FIN FUNCION
//   nombre(args) as a statement
// Expressions: + - * / MOD, parentheses, == != >= <= > <, Y, O, NO.
// ESCRIBIR joins its arguments with no added separator (strings carry spaces).
// Multiple ESCRIBIR statements print one line each, in order. If a program
// printed several lines, the expected answer would join them in order with
// "\n" (one output per line), and the prompt would have to say how to write
// them; all predict_output programs in this section are kept to one line.
// ---------------------------------------------------------------------------

type Value = number | string | boolean | undefined;

type Stmt =
  | { kind: "assign"; name: string; expr: string }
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
      if (ch === "(") depth++;
      if (ch === ")") depth--;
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
    if ("+-*/(),><".includes(ch)) {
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
  private inputIndex = 0;
  private readonly maxSteps = 50000;

  constructor(
    private readonly program: Program,
    private readonly inputs: string[]
  ) {}

  run(): string[] {
    const globals = new Map<string, Value>();
    this.executeBlock(this.program.main, globals, true);
    return this.outputLines;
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

  callFunction(name: string, args: Value[]): Value {
    const definition = this.program.functions.get(name);
    if (!definition) throw new Error(`Función no definida: ${name}`);
    if (definition.params.length !== args.length) {
      throw new Error(
        `La función ${name} espera ${definition.params.length} argumentos y recibió ${args.length}`
      );
    }
    const local = new Map<string, Value>();
    definition.params.forEach((param, index) => local.set(param, args[index]));
    try {
      this.executeBlock(definition.body, local);
    } catch (signal) {
      if (signal instanceof ReturnSignal) return signal.value;
      throw signal;
    }
    return undefined;
  }

  private truthy(value: Value): boolean {
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return value !== 0;
    if (typeof value === "string") return value.length > 0;
    return false;
  }

  private formatValue(value: Value): string {
    if (value === true) return "verdadero";
    if (value === false) return "falso";
    if (value === undefined) return "";
    return String(value);
  }
}

class ExpressionParser {
  private pos = 0;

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
      const right = this.parseAnd();
      left = this.toBool(left) || this.toBool(right);
    }
    return left;
  }

  private parseAnd(): Value {
    let left = this.parseNot();
    while (this.matchWord("Y")) {
      const right = this.parseNot();
      left = this.toBool(left) && this.toBool(right);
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
      switch (token.value) {
        case ">":
          return Number(left) > Number(right);
        case "<":
          return Number(left) < Number(right);
        case ">=":
          return Number(left) >= Number(right);
        case "<=":
          return Number(left) <= Number(right);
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
        if (divisor === 0) throw new Error("División por cero");
        left = Number(left) / divisor;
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
        return this.runner.callFunction(token.value, args);
      }
      if (token.value === "verdadero") return true;
      if (token.value === "falso") return false;
      if (!this.env.has(token.value)) {
        throw new Error(`Variable no definida: ${token.value}`);
      }
      return this.env.get(token.value);
    }
    throw new Error(`Token inesperado: "${token.value}"`);
  }

  private toBool(value: Value): boolean {
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return value !== 0;
    if (typeof value === "string") return value.length > 0;
    return false;
  }
}

function runProgram(lines: string[], inputs: string[] = []): string[] {
  const program = parseProgram(lines);
  return new Runner(program, inputs).run();
}

function inputsFromPrompt(prompt: string): string[] {
  return [...prompt.matchAll(/"([^"]*)"/g)].map((match) => match[1]!);
}

function normalizeOutput(value: string): string {
  return value.trim().toLowerCase().replace(/[ \t]+/g, " ");
}

function outputKey(lines: readonly string[]): string {
  return lines.map((line) => line.trim().toLowerCase()).join("\n");
}

function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

function normalizeProgram(lines: readonly string[]): string {
  return lines
    .map((line) => line.trim().replace(/\s+/g, " "))
    .join("\n")
    .toLowerCase();
}

function completeTemplateWithChoices(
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

function completeTemplate(exercise: Extract<Exercise, { kind: "fill_blank" }>): string[] {
  return completeTemplateWithChoices(
    exercise,
    exercise.blanks.map((blank) => blank.correctIndex)
  );
}

function probeInputSets(code: readonly string[], promptInputs: string[]): string[][] {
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

const PSEUDOCODE_VISUALS = [
  "algorithm-steps",
  "screen-output",
  "variable-box",
  "keyboard-input",
  "assignment-update",
  "swap-values",
  "true-false",
  "condition-branch",
  "remainder",
  "loop-while",
  "loop-count",
  "accumulator",
  "arithmetic-operators",
  "operator-precedence",
  "logic-gates",
  "nested-condition",
  "nested-loops",
  "function-machine",
  "function-parameters",
  "function-return",
  "counter",
  "trace-table",
  "problem-breakdown"
] as const;

const expectedTopicTitles = [
  "Algoritmos",
  "Mostrar en pantalla",
  "Variables",
  "Leer datos",
  "Operadores",
  "Condicionales",
  "Bucles",
  "Contadores y acumuladores",
  "Funciones",
  "Resolver problemas"
];

function getPseudoStage() {
  return stagePseudocode;
}

function getPseudoLessons(): Lesson[] {
  return getPseudoStage().topics.flatMap((topic: Topic) => topic.lessons);
}

function getPseudoExercises(): Array<{ lesson: Lesson; exercise: Exercise }> {
  return getPseudoLessons().flatMap((lesson) =>
    lesson.exercises.map((exercise) => ({ lesson, exercise }))
  );
}

describe("pseudocódigo: estructura de la sección", () => {
  it("tiene los 10 temas del spec en orden, con 5 fases cada uno (50 fases)", () => {
    const stage = getPseudoStage();
    expect(stage.topics.map((topic) => topic.title)).toEqual(expectedTopicTitles);
    expect(stage.topics).toHaveLength(10);
    for (const topic of stage.topics) {
      expect(topic.lessons, topic.title).toHaveLength(5);
    }
    expect(getPseudoLessons()).toHaveLength(50);
  });

  it("mantiene dificultad creciente de 51 a 100 y soundscape en cada fase", () => {
    const lessons = getPseudoLessons();
    lessons.forEach((lesson, index) => {
      expect(lesson.difficulty, lesson.id).toBeGreaterThanOrEqual(51);
      expect(lesson.difficulty, lesson.id).toBeLessThanOrEqual(100);
      expect(lesson.difficulty, lesson.id).toBe(51 + index);
      expect(lesson.soundscape, lesson.id).toBeDefined();
    });
  });

  it("usa títulos de fase cortos y distintos entre sí", () => {
    const titles = getPseudoLessons().map((lesson) => lesson.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const title of titles) {
      expect(title.length, title).toBeLessThanOrEqual(45);
      expect(title.trim().split(/\s+/).length, title).toBeLessThanOrEqual(6);
    }
  });

  it("cada fase tiene 3-4 tarjetas con visual y 3-4 ejercicios, y un ejemplo completo", () => {
    for (const lesson of getPseudoLessons()) {
      expect(lesson.cards, lesson.id).toBeDefined();
      expect(lesson.cards!.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.cards!.length, lesson.id).toBeLessThanOrEqual(4);
      for (const card of lesson.cards!) {
        expect(card.teaches.length, `${lesson.id}: ${card.title}`).toBeGreaterThan(0);
        expect(card.visual, `${lesson.id}: ${card.title}`).toBeDefined();
        expect(LESSON_CARD_VISUALS, `${lesson.id}: ${card.title}`).toContain(card.visual);
        expect(
          (PSEUDOCODE_VISUALS as readonly string[]).includes(card.visual!),
          `${lesson.id}: ${card.title} usa un visual que no es de pseudocódigo`
        ).toBe(true);
        expect(card.text.trim().split(/\s+/).length, `${lesson.id}: ${card.title}`).toBeLessThanOrEqual(40);
      }
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.exercises.length, lesson.id).toBeLessThanOrEqual(4);
      const wholeLesson = JSON.stringify(lesson);
      expect(wholeLesson, `${lesson.id} no muestra un ejemplo completo`).toMatch(/\bINICIO\b/);
      expect(wholeLesson, `${lesson.id} no muestra un ejemplo completo`).toMatch(/\bFIN\b/);
    }
  });

  it("cada diagrama exige conceptos que se enseñaron antes o en la misma tarjeta", () => {
    const visualConcepts: Record<string, readonly string[]> = {
      "algorithm-steps": ["definicion-algoritmo"],
      "screen-output": ["estructura-algoritmo", "escribir-salida"],
      "variable-box": ["variables"],
      "keyboard-input": ["leer-entrada", "variables"],
      "assignment-update": [
        "variables",
        "asignacion",
        "asignacion-sobrescribe",
        "expresiones-aritmeticas"
      ],
      "swap-values": [
        "variables-auxiliares",
        "variables",
        "asignacion",
        "asignacion-sobrescribe"
      ],
      "true-false": ["comparaciones"],
      "condition-branch": ["condicion-si", "comparaciones"],
      "remainder": ["operador-mod", "expresiones-aritmeticas"],
      "loop-while": [
        "mientras-bucle",
        "comparaciones",
        "expresiones-aritmeticas",
        "asignacion",
        "asignacion-sobrescribe"
      ],
      "loop-count": ["para-bucle", "variables", "asignacion"],
      "arithmetic-operators": ["expresiones-aritmeticas"],
      "operator-precedence": ["expresiones-aritmeticas", "precedencia-operatoria"],
      "logic-gates": ["operadores-logicos"],
      "nested-condition": ["condicional-anidada", "condicion-si", "comparaciones"],
      "nested-loops": ["bucle-anidado", "para-bucle", "variables", "asignacion"],
      "function-machine": [
        "estructura-algoritmo",
        "funcion",
        "fin-funcion",
        "llamada-funcion",
        "escribir-salida"
      ],
      "function-parameters": ["funcion", "parametros", "llamada-funcion"],
      "function-return": [
        "funcion",
        "fin-funcion",
        "parametros",
        "retornar",
        "llamada-funcion",
        "asignacion",
        "expresiones-aritmeticas"
      ],
      counter: ["contador-bucle", "variables"],
      accumulator: ["acumulador-bucle", "variables", "expresiones-aritmeticas"],
      "trace-table": ["rastreo-tabla", "variables"],
      "problem-breakdown": ["dividir-problema"]
    };
    const taught = new Set<string>();
    const lessons = getPseudoLessons();
    const operatorsLessonIndex = lessons.findIndex((lesson) => lesson.id === "s1-aritmetica");
    expect(operatorsLessonIndex).toBeGreaterThanOrEqual(0);
    lessons.forEach((lesson, lessonIndex) => {
      for (const card of lesson.cards ?? []) {
        const visual = card.visual!;
        expect(visualConcepts[visual], `${lesson.id} / ${card.title}: visual sin tabla de conceptos`).toBeDefined();
        if (lessonIndex < operatorsLessonIndex) {
          expect(visual, `${lesson.id} / ${card.title}: assignment-update solo desde operadores`).not.toBe(
            "assignment-update"
          );
        }
        const available = new Set([...taught, ...card.teaches]);
        for (const concept of visualConcepts[visual]!) {
          expect(
            available.has(concept),
            `${lesson.id} / ${card.title} (${visual}) muestra "${concept}" antes de que una tarjeta lo enseñe`
          ).toBe(true);
        }
        for (const concept of card.teaches) taught.add(concept);
      }
    });
  });

  it("usa todos los visuales de pseudocódigo", () => {
    const used = new Set<string>();
    for (const lesson of getPseudoLessons()) {
      for (const card of lesson.cards ?? []) used.add(card.visual!);
    }
    expect([...used].sort()).toEqual([...PSEUDOCODE_VISUALS].sort());
  });

  it("las explicaciones tienen a lo sumo dos oraciones y nombran el error típico", () => {
    for (const lesson of getPseudoLessons()) {
      for (const exercise of lesson.exercises) {
        const sentences = exercise.explanation
          .split(/[.!?]+(?=\s|$)/)
          .map((part) => part.trim())
          .filter(Boolean);
        expect(sentences.length, exercise.id).toBeLessThanOrEqual(2);
        expect(exercise.explanation.toLowerCase(), exercise.id).toMatch(
          /típico|tipico|confund|error|equivoc|olvid|descuid|creer|pensar|suele/
        );
      }
    }
  });

  it("no repite preguntas ni programas entre fases", () => {
    const prompts = new Map<string, string>();
    const programs = new Map<string, string>();
    for (const { lesson, exercise } of getPseudoExercises()) {
      const promptKey = normalizeText(exercise.prompt);
      expect(prompts.get(promptKey), `Pregunta repetida en ${exercise.id} y ${prompts.get(promptKey)}`).toBeUndefined();
      prompts.set(promptKey, exercise.id);

      let programLines: readonly string[] | undefined;
      if (exercise.kind === "predict_output") programLines = exercise.code;
      if (exercise.kind === "fill_blank") programLines = exercise.codeTemplate;
      if (exercise.kind === "order_steps") programLines = exercise.steps;
      if (programLines) {
        const key = normalizeProgram(programLines);
        expect(programs.get(key), `Programa repetido en ${exercise.id} (${lesson.id}) y ${programs.get(key)}`).toBeUndefined();
        programs.set(key, exercise.id);
      }
    }
  });

  it("las opciones de multiple choice son únicas y de largo parecido", () => {
    for (const { exercise } of getPseudoExercises()) {
      if (exercise.kind !== "mc") continue;
      expect(new Set(exercise.options).size, exercise.id).toBe(exercise.options.length);
      const lengths = exercise.options.map((option) => option.length);
      const shortest = Math.max(1, Math.min(...lengths));
      const longest = Math.max(...lengths);
      expect(longest / shortest, `${exercise.id}: ${JSON.stringify(exercise.options)}`).toBeLessThanOrEqual(2.5);
    }
  });

  it("no usa jerga ni términos en inglés sin enseñar", () => {
    const text = JSON.stringify(getPseudoStage()).toLowerCase();
    for (const term of [
      "índice",
      "cociente",
      "incremento",
      "compila",
      "hardware",
      "slots",
      "slot ",
      "no juntes",
      "confirma el valor",
      "pierde el bucle y no termina"
    ]) {
      expect(text, `término sin enseñar o retirado: ${term}`).not.toContain(term);
    }
  });

  it("enseña / en una tarjeta antes de pedirlo en ejercicios", () => {
    let divisionTaught = false;
    let foundCard = false;
    for (const lesson of getPseudoLessons()) {
      for (const card of lesson.cards ?? []) {
        if (card.text.includes("/")) divisionTaught = true;
        if (card.title === "Operaciones básicas" && lesson.id === "s1-aritmetica") {
          foundCard = true;
          for (const symbol of ["+", "-", "*", "/"]) {
            expect(card.text, `s1-aritmetica debe enseñar ${symbol}`).toContain(symbol);
          }
          expect(card.text).toContain("8 / 2 da 4");
        }
      }
      for (const exercise of lesson.exercises) {
        if (JSON.stringify(exercise).includes("/")) {
          expect(divisionTaught, `${exercise.id} usa / antes de que una tarjeta lo enseñe`).toBe(true);
        }
      }
    }
    expect(foundCard).toBe(true);
  });

  it("enseña que las funciones se definen antes de INICIO", () => {
    const lesson = getPseudoLessons().find((item) => item.id === "pseudo-funciones-1");
    expect(lesson).toBeDefined();
    expect(
      lesson!.cards!.some((card) => /antes de INICIO|fuera del programa principal/i.test(card.text))
    ).toBe(true);
  });

  it("reparte las respuestas correctas entre las posiciones", () => {
    const positions = [0, 0, 0, 0];
    let total = 0;
    for (const { exercise } of getPseudoExercises()) {
      if (exercise.kind !== "mc") continue;
      expect(exercise.correctIndex, exercise.id).toBeGreaterThanOrEqual(0);
      expect(exercise.correctIndex, exercise.id).toBeLessThan(exercise.options.length);
      positions[exercise.correctIndex] = (positions[exercise.correctIndex] ?? 0) + 1;
      total++;
    }
    expect(total).toBeGreaterThan(30);
    for (const count of positions) {
      expect(count / total).toBeGreaterThanOrEqual(0.1);
      expect(count / total).toBeLessThanOrEqual(0.4);
    }
  });
});

describe("pseudocódigo: programas ejecutados por el intérprete", () => {
  it("every predict_output accepted answer is what the program really prints", () => {
    let executed = 0;
    for (const { lesson, exercise } of getPseudoExercises()) {
      if (exercise.kind !== "predict_output") continue;
      const code = exercise.code;
      const inputs = inputsFromPrompt(exercise.prompt);
      let lines: string[];
      try {
        lines = runProgram(code, inputs);
      } catch (error) {
        throw new Error(
          `No se pudo ejecutar ${exercise.id} (${lesson.id}): ${error instanceof Error ? error.message : String(error)}\n${code.join("\n")}`
        );
      }
      expect(lines.length, `${exercise.id} debería imprimir una sola línea`).toBe(1);
      const actual = normalizeOutput(lines.join("\n"));
      for (const accepted of exercise.acceptedOutputs) {
        expect(actual, `${exercise.id} imprime "${lines.join("\n")}"`).toBe(normalizeOutput(accepted));
      }
      executed++;
    }
    expect(executed).toBeGreaterThan(20);
    console.log(`intérprete: predict_output ejecutados = ${executed}`);
  });

  it("every completed fill_blank program parses and finishes", () => {
    let executed = 0;
    for (const { lesson, exercise } of getPseudoExercises()) {
      if (exercise.kind !== "fill_blank") continue;
      const completed = completeTemplate(exercise);
      const inputs = inputsFromPrompt(exercise.prompt);
      try {
        runProgram(completed, inputs);
      } catch (error) {
        throw new Error(
          `No se pudo ejecutar ${exercise.id} (${lesson.id}): ${error instanceof Error ? error.message : String(error)}\n${completed.join("\n")}`
        );
      }
      executed++;
    }
    expect(executed).toBeGreaterThan(10);
    console.log(`intérprete: fill_blank ejecutados = ${executed}`);
  });

  it("rechaza una función definida después de INICIO", () => {
    expect(() =>
      runProgram([
        "INICIO",
        "FUNCION tarde()",
        "  ESCRIBIR 1",
        "FIN FUNCION",
        "tarde()",
        "FIN"
      ])
    ).toThrow(/antes de INICIO/);
  });

  it("la indentación es cosmética: los bloques los marcan las palabras clave", () => {
    const normal = ["INICIO", "SI 2 > 1 ENTONCES", "ESCRIBIR \"Sí\"", "FIN SI", "FIN"];
    const weird = ["INICIO", "      SI 2 > 1 ENTONCES", "  ESCRIBIR \"Sí\"", "        FIN SI", " FIN"];
    expect(runProgram(weird)).toEqual(runProgram(normal));
    expect(runProgram(normal)).toEqual(["Sí"]);
  });

  it("every wrong fill_blank option changes the result or breaks the program", () => {
    let checked = 0;
    for (const { lesson, exercise } of getPseudoExercises()) {
      if (exercise.kind !== "fill_blank") continue;
      const inputs = inputsFromPrompt(exercise.prompt);
      const correctLines = completeTemplate(exercise);
      let correctOutput: string;
      try {
        correctOutput = outputKey(runProgram(correctLines, inputs));
      } catch (error) {
        throw new Error(
          `No se pudo ejecutar ${exercise.id} (${lesson.id}): ${error instanceof Error ? error.message : String(error)}`
        );
      }
      for (let blankIndex = 0; blankIndex < exercise.blanks.length; blankIndex++) {
        const blank = exercise.blanks[blankIndex]!;
        for (let optionIndex = 0; optionIndex < blank.options.length; optionIndex++) {
          if (optionIndex === blank.correctIndex) continue;
          const choices = exercise.blanks.map((item) => item.correctIndex);
          choices[blankIndex] = optionIndex;
          const wrongLines = completeTemplateWithChoices(exercise, choices);
          let wrongOutput: string | null = null;
          try {
            wrongOutput = outputKey(runProgram(wrongLines, inputs));
          } catch {
            wrongOutput = null;
          }
          expect(
            wrongOutput,
            `${exercise.id}: la opción "${blank.options[optionIndex]}" del blanco ${blankIndex + 1} da el mismo resultado que la correcta`
          ).not.toBe(correctOutput);
          checked++;
        }
      }
    }
    expect(checked).toBeGreaterThan(30);
    console.log(`intérprete: opciones incorrectas de fill_blank ejecutadas = ${checked}`);
  });

  it("every complete order_steps program runs and has one defensible order", () => {
    let executed = 0;
    let adjacentChecks = 0;
    for (const { lesson, exercise } of getPseudoExercises()) {
      if (exercise.kind !== "order_steps") continue;
      const steps = exercise.steps;
      const last = steps[steps.length - 1]?.trim();
      const complete =
        last === "FIN" && steps.some((step) => step.trim() === "INICIO");
      if (!complete) continue;
      const inputs = inputsFromPrompt(exercise.prompt);
      const uniqueProbes = probeInputSets(steps, inputs);
      const originalOutputs: Array<string | null> = [];
      let originalLines: string[];
      try {
        originalLines = runProgram(steps, inputs);
      } catch (error) {
        throw new Error(
          `No se pudo ejecutar ${exercise.id} (${lesson.id}) ya ordenado: ${error instanceof Error ? error.message : String(error)}\n${steps.join("\n")}`
        );
      }
      expect(originalLines.join("\n").trim().length, `${exercise.id} debería imprimir algo`).toBeGreaterThan(0);
      for (const probe of uniqueProbes) {
        try {
          originalOutputs.push(normalizeOutput(runProgram(steps, probe).join("\n")));
        } catch {
          originalOutputs.push(null);
        }
      }
      for (let index = 0; index + 1 < steps.length; index++) {
        const swapped = [...steps];
        const temp = swapped[index]!;
        swapped[index] = swapped[index + 1]!;
        swapped[index + 1] = temp;
        adjacentChecks++;
        let orderMatters = false;
        for (let probeIndex = 0; probeIndex < uniqueProbes.length; probeIndex++) {
          const originalOutput = originalOutputs[probeIndex];
          if (originalOutput === null) continue;
          try {
            const swappedOutput = normalizeOutput(runProgram(swapped, uniqueProbes[probeIndex]!).join("\n"));
            if (swappedOutput !== originalOutput) {
              orderMatters = true;
              break;
            }
          } catch {
            orderMatters = true;
            break;
          }
        }
        expect(
          orderMatters,
          `${exercise.id}: intercambiar los pasos ${index + 1} y ${index + 2} no cambia nada`
        ).toBe(true);
      }
      executed++;
    }
    expect(executed).toBeGreaterThan(5);
    console.log(
      `intérprete: order_steps completos ejecutados = ${executed}, intercambios adyacentes verificados = ${adjacentChecks}`
    );
  });
});
