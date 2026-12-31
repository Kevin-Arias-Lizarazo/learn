import { clip, fold, Problem, type Row, type Token } from "./lexer.js";
import { FOREIGN_STARTS } from "./foreign.js";
import type { Machine } from "./machine.js";
import { INSTRUCTIONS } from "./parser.js";

/** Facts, rules and questions: `madre(Ana, Luz)`, `abuela(X, Z) SI ... Y ...`, `¿madre(X, Luz)?`. */

interface Atom {
  name: string;
  args: string[];
}

type Clause = { line: number } & (
  | { kind: "fact" | "question"; atom: Atom }
  | { kind: "rule"; atom: Atom; body: Atom[] }
);

type Names = ReadonlyMap<string, string>;

const isVariable = (text: string) => /^[A-Z]$/.test(text);
const isSign = (token: Token | undefined, sign: string) => token?.type === "sign" && token.text === sign;
const isWord = (token: Token | undefined, word: string) => token?.type === "word" && fold(token.text) === word;

/** Position after `name(...)`, or -1 when there is not one. */
function afterAtom(tokens: readonly Token[], at: number): number {
  if (tokens[at]?.type !== "word" || !isSign(tokens[at + 1], "(")) return -1;
  for (let end = at + 2; end < tokens.length; end += 1) {
    if (isSign(tokens[end], ")")) return end + 1;
    if (isSign(tokens[end], "(")) return -1;
  }
  return -1;
}

/** Whether the lines say what is true instead of what to do. */
export function isLogic(rows: readonly Row[]): boolean {
  const asks = ({ tokens }: Row) => isSign(tokens[0], "¿") || isSign(tokens.at(-1), "?");
  const isRule = ({ tokens }: Row) => isWord(tokens[afterAtom(tokens, 0)], "SI");
  const isFact = ({ tokens }: Row) => afterAtom(tokens, 0) === tokens.length;
  const speaksOfSomeone = ({ tokens }: Row) =>
    tokens.slice(2).some(({ type, text }) => type === "word" && /^[A-Z\u00c0-\u00d6\u00d8-\u00de]/.test(text));
  if (rows.some(({ tokens }) => tokens.length === 1 && isWord(tokens[0], "INICIO"))) return false;
  if (rows.some(({ tokens }) => INSTRUCTIONS.includes(tokens[0]!.text))) return false;
  // `escribir(Hola)` or `print(Hola)` say what to do.
  const isOrder = ({ tokens }: Row) => [...INSTRUCTIONS, ...FOREIGN_STARTS.keys()].includes(fold(tokens[0]!.text));
  return rows.some(asks) || rows.some(isRule) || (rows.every(isFact) && rows.some(speaksOfSomeone) && !rows.some(isOrder));
}

export function parseLogic(rows: readonly Row[]): { clauses: Clause[]; used: Set<string> } {
  const used = new Set<string>();
  const clauses = rows.map((row): Clause => {
    const { line, tokens, source } = row;
    let at = 0;
    const atom = (): Atom => {
      const end = afterAtom(tokens, at);
      if (end < 0) throw new Problem(line, "logic-line", "Esta línea no es un hecho, una regla ni una pregunta.");
      const inside = tokens.slice(at + 2, end - 1);
      const args: string[] = [];
      let start = 0;
      for (let i = 0; i <= inside.length; i += 1) {
        if (i < inside.length && !isSign(inside[i], ",")) continue;
        if (i === start) {
          if (inside.length === 0) break;
          throw new Problem(line, "logic-value-missing", "Falta un dato entre los paréntesis.");
        }
        args.push(source.slice(inside[start]!.start, inside[i - 1]!.end));
        start = i + 1;
      }
      const { text } = tokens[at]!;
      at = end;
      return { name: text, args };
    };
    const finish = () => {
      if (tokens[at]) throw new Problem(line, "surplus", `Sobra "${clip(tokens[at]!.text)}" en esta línea.`);
    };
    if (isSign(tokens[0], "¿") || isSign(tokens.at(-1), "?")) {
      if (!isSign(tokens[0], "¿") || !isSign(tokens.at(-1), "?")) {
        throw new Problem(line, "question-marks", "Una pregunta empieza con ¿ y termina con ?.");
      }
      at = 1;
      const asked = atom();
      at += 1;
      finish();
      return { kind: "question", line, atom: asked };
    }
    const head = atom();
    if (!isWord(tokens[at], "SI")) {
      finish();
      return { kind: "fact", line, atom: head };
    }
    used.add("SI");
    const body: Atom[] = [];
    do {
      at += 1;
      body.push(atom());
      if (isWord(tokens[at], "Y")) used.add("Y");
    } while (isWord(tokens[at], "Y"));
    finish();
    return { kind: "rule", line, atom: head, body };
  });
  return { clauses, used };
}

/** Each question is answered with what was said before it. */
export function runLogic(clauses: readonly Clause[], machine: Machine): void {
  const facts: Atom[] = [];
  const rules: Extract<Clause, { kind: "rule" }>[] = [];
  for (const clause of clauses) {
    machine.line = clause.line;
    if (clause.kind === "fact") facts.push(clause.atom);
    else if (clause.kind === "rule") rules.push(clause);
    else {
      const known = everything(facts, rules, machine);
      machine.line = clause.line;
      for (const text of answers(clause.atom, known, machine)) machine.print(text);
    }
  }
}

/** The names that make a pattern the same as a fact, added to the ones already known. */
function fit(pattern: Atom, fact: Atom, names: Names, machine: Machine): Names | undefined {
  machine.spend(2);
  if (pattern.name !== fact.name || pattern.args.length !== fact.args.length) return undefined;
  machine.spend(4 + names.size + pattern.args.length);
  const all = new Map(names);
  for (const [index, arg] of pattern.args.entries()) {
    const value = fact.args[index]!;
    if (!isVariable(arg)) {
      if (arg !== value) return undefined;
    } else if (!all.has(arg)) all.set(arg, value);
    else if (all.get(arg) !== value) return undefined;
  }
  return all;
}

/** The facts and all that the rules get from them. */
function everything(facts: readonly Atom[], rules: readonly Extract<Clause, { kind: "rule" }>[], machine: Machine): Atom[] {
  const known: Atom[] = [];
  const seen = new Set<string>();
  const add = (atom: Atom) => {
    const key = JSON.stringify([atom.name, ...atom.args]);
    machine.spend(key.length >> 2);
    if (atom.args.some(isVariable) || seen.has(key)) return;
    seen.add(key);
    known.push(atom);
  };
  facts.forEach(add);
  for (let before = -1; before !== known.length; ) {
    before = known.length;
    const snapshot = [...known];
    machine.spend(known.length);
    for (const { line, atom, body } of rules) {
      machine.line = line;
      const solve = (index: number, names: Names) => {
        if (index === body.length) {
          add({ name: atom.name, args: atom.args.map((arg) => names.get(arg) ?? arg) });
          return;
        }
        for (const fact of snapshot) {
          const next = fit(body[index]!, fact, names, machine);
          if (next) solve(index + 1, next);
        }
      };
      solve(0, new Map());
    }
  }
  return known;
}

function answers(question: Atom, known: readonly Atom[], machine: Machine): string[] {
  const found = known.flatMap((fact) => fit(question, fact, new Map(), machine) ?? []);
  if (found.length === 0) return ["falso"];
  if (!question.args.some(isVariable)) return ["verdadero"];
  return [...new Set(found.map((names) => [...names].map(([name, value]) => `${name} = ${value}`).join(", ")))];
}
