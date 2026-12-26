import { runProgram, type Value } from "./interpreter.js";

export interface ParadigmRunOptions {
  inputs?: string[];
  events?: string[];
}

/**
 * Small evaluator for the six teaching notations of the paradigms section.
 * Plain pseudocode, lists, functions and FILTRAR/TRANSFORMAR/SUMAR run on the
 * existing interpreter; tables, objects, facts and events are rewritten or
 * solved here without changing the interpreter used by earlier sections.
 */
export function runParadigmProgram(
  lines: readonly string[],
  options: ParadigmRunOptions = {}
): string[] {
  const source = lines.map((line) => line);
  if (looksLikeLogic(source)) {
    return evaluateLogic(source);
  }
  if (looksLikeTables(source)) {
    return evaluateTables(source);
  }
  let transformed = expandEvents(source, options.events ?? []);
  transformed = expandObjects(transformed);
  transformed = expandReactive(transformed);
  return runProgram(transformed, options.inputs ?? []);
}

function mapOutsideStrings(text: string, transform: (part: string) => string): string {
  return text
    .split(/("[^"]*")/g)
    .map((part, index) => (index % 2 === 1 ? part : transform(part)))
    .join("");
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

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

function isVariable(token: string): boolean {
  return /^[A-Z]$/.test(token);
}

// ---------------------------------------------------------------------------
// TABLA / MOSTRAR
// ---------------------------------------------------------------------------

function looksLikeTables(lines: readonly string[]): boolean {
  return lines.some((line) => /^(?:TABLA\s|MOSTRAR\s)/.test(line.trim()));
}

interface TableRow {
  columns: Record<string, Value>;
  order: string[];
}

function parseTableLiteral(raw: string): Value {
  const text = raw.trim();
  if (text.startsWith('"') && text.endsWith('"') && text.length >= 2) {
    return text.slice(1, -1);
  }
  if (/^-?\d+(?:\.\d+)?$/.test(text)) return Number(text);
  if (text === "verdadero") return true;
  if (text === "falso") return false;
  if (text.startsWith("[") && text.endsWith("]")) {
    const inner = text.slice(1, -1).trim();
    if (inner === "") return [];
    return splitTopLevel(inner, ",").map(parseTableLiteral);
  }
  throw new Error(`No se pudo leer el valor de tabla: "${raw}"`);
}

function formatTableValue(value: Value): string {
  if (value === true) return "verdadero";
  if (value === false) return "falso";
  if (value === undefined) return "";
  if (Array.isArray(value)) return `[${value.map(formatTableValue).join(", ")}]`;
  return String(value);
}

function literalToProgram(value: Value): string {
  if (value === true) return "verdadero";
  if (value === false) return "falso";
  if (typeof value === "number") return String(value);
  if (typeof value === "string") return `"${value}"`;
  if (Array.isArray(value)) return `[${value.map(literalToProgram).join(", ")}]`;
  return "undefined";
}

function evaluateTables(lines: readonly string[]): string[] {
  const tables = new Map<string, { columns: string[]; rows: TableRow[] }>();
  const output: string[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index]!.trim();
    index++;
    if (line === "") continue;
    if (line === "INICIO" || line === "FIN") continue;
    if (/^TABLA\s/.test(line)) {
      const header = line.match(
        /^TABLA\s+([\p{L}_][\p{L}\p{N}_]*)\s*:\s*(.+)$/u
      );
      if (!header) throw new Error(`Cabecera de tabla mal escrita: "${line}"`);
      const name = header[1]!;
      const columns = splitTopLevel(header[2]!, ",").map((part) => part.trim());
      if (columns.length === 0 || columns.some((column) => !column)) {
        throw new Error(`Tabla ${name} sin columnas`);
      }
      const rows: TableRow[] = [];
      let closed = false;
      while (index < lines.length) {
        const rowLine = lines[index]!.trim();
        index++;
        if (rowLine === "") continue;
        if (rowLine === "FIN TABLA") {
          closed = true;
          break;
        }
        const values = splitTopLevel(rowLine, ",").map(parseTableLiteral);
        if (values.length !== columns.length) {
          throw new Error(`Fila de ${name} con ${values.length} valores y ${columns.length} columnas`);
        }
        const record: Record<string, Value> = {};
        columns.forEach((column, position) => {
          record[column] = values[position];
        });
        rows.push({ columns: record, order: columns });
      }
      if (!closed) throw new Error(`Falta FIN TABLA en ${name}`);
      tables.set(name, { columns, rows });
      continue;
    }
    if (/^MOSTRAR\s/.test(line)) {
      const query = line.match(
        /^MOSTRAR\s+(.+?)\s+DE\s+([\p{L}_][\p{L}\p{N}_]*)(?:\s+DONDE\s+(.+))?$/u
      );
      if (!query) throw new Error(`Consulta mal escrita: "${line}"`);
      const selected = splitTopLevel(query[1]!, ",").map((part) => part.trim());
      const tableName = query[2]!;
      const condition = query[3]?.trim();
      const table = tables.get(tableName);
      if (!table) throw new Error(`Tabla no definida: ${tableName}`);
      for (const column of selected) {
        if (!table.columns.includes(column)) {
          throw new Error(`Columna no definida en ${tableName}: ${column}`);
        }
      }
      for (const row of table.rows) {
        if (condition) {
          const program = [
            "INICIO",
            ...table.columns.map(
              (column) => `  ${column} <- ${literalToProgram(row.columns[column])}`
            ),
            `  ESCRIBIR ${condition}`,
            "FIN"
          ];
          const result = runProgram(program).join("").trim().toLowerCase();
          if (result !== "verdadero") continue;
        }
        output.push(
          selected.map((column) => formatTableValue(row.columns[column])).join(" ")
        );
      }
      continue;
    }
    throw new Error(`Línea no soportada en un programa de tabla: "${line}"`);
  }
  return output;
}

// ---------------------------------------------------------------------------
// OBJETO / ACCION
// ---------------------------------------------------------------------------

interface ParadigmObject {
  name: string;
  fields: Map<string, string>;
  fieldOrder: string[];
  actions: Map<string, { params: string[]; body: string[] }>;
}

function expandObjects(lines: readonly string[]): string[] {
  const objects = new Map<string, ParadigmObject>();
  const mainLines: string[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index]!;
    const trimmed = line.trim();
    if (/^OBJETO\s+/.test(trimmed)) {
      const header = trimmed.match(/^OBJETO\s+([\p{L}_][\p{L}\p{N}_]*)$/u);
      if (!header) throw new Error(`Objeto mal escrito: "${trimmed}"`);
      const name = header[1]!;
      if (objects.has(name)) throw new Error(`Objeto repetido: ${name}`);
      const object: ParadigmObject = {
        name,
        fields: new Map(),
        fieldOrder: [],
        actions: new Map()
      };
      index++;
      let closed = false;
      while (index < lines.length) {
        const inner = lines[index]!.trim();
        index++;
        if (inner === "") continue;
        if (inner === "FIN OBJETO") {
          closed = true;
          break;
        }
        if (/^ACCION\s+/.test(inner)) {
          const actionHeader = inner.match(
            /^ACCION\s+([\p{L}_][\p{L}\p{N}_]*)\s*\(([^)]*)\)$/u
          );
          if (!actionHeader) throw new Error(`Acción mal escrita: "${inner}"`);
          const actionName = actionHeader[1]!;
          const paramsRaw = actionHeader[2]!.trim();
          const params = paramsRaw === "" ? [] : splitTopLevel(paramsRaw, ",");
          const body: string[] = [];
          let actionClosed = false;
          while (index < lines.length) {
            const bodyLine = lines[index]!;
            index++;
            if (bodyLine.trim() === "FIN ACCION") {
              actionClosed = true;
              break;
            }
            body.push(bodyLine);
          }
          if (!actionClosed) throw new Error(`Falta FIN ACCION en ${name}.${actionName}`);
          object.actions.set(actionName, { params, body });
          continue;
        }
        const assign = inner.match(
          /^([\p{L}_][\p{L}\p{N}_]*)\s*<-\s*(.+)$/u
        );
        if (!assign) throw new Error(`No se pudo leer dentro de OBJETO ${name}: "${inner}"`);
        if (!object.fields.has(assign[1]!)) object.fieldOrder.push(assign[1]!);
        object.fields.set(assign[1]!, assign[2]!.trim());
      }
      if (!closed) throw new Error(`Falta FIN OBJETO en ${name}`);
      objects.set(name, object);
      continue;
    }
    mainLines.push(line);
    index++;
  }
  if (objects.size === 0) return [...lines];

  const objectNames = [...objects.keys()];
  const memberFieldPattern = new RegExp(
    `\\b(${objectNames.map(escapeRegExp).join("|")})\\.([\\p{L}_][\\p{L}\\p{N}_]*)(?!\\s*\\()`,
    "gu"
  );

  const rewriteMemberFields = (text: string): string =>
    mapOutsideStrings(text, (part) =>
      part.replace(memberFieldPattern, (match, objectName: string, field: string) => {
        const object = objects.get(objectName);
        if (object?.fields.has(field)) return `${objectName}_${field}`;
        return match;
      })
    );

  const substituteScope = (
    text: string,
    object: ParadigmObject,
    params: Map<string, string>
  ): string => {
    const mapping = new Map<string, string>();
    for (const field of object.fieldOrder) {
      mapping.set(field, `${object.name}_${field}`);
    }
    for (const [param, value] of params) {
      mapping.set(param, /^[\p{L}\p{N}_]+$/u.test(value) ? value : `(${value})`);
    }
    const replaced = mapOutsideStrings(text, (part) =>
      part.replace(/(?<![\p{L}\p{N}_])[\p{L}_][\p{L}\p{N}_]*/gu, (token) =>
        mapping.has(token) ? mapping.get(token)! : token
      )
    );
    return rewriteMemberFields(replaced);
  };

  const processLines = (
    input: readonly string[],
    scope?: { object: ParadigmObject; params: Map<string, string> }
  ): string[] => {
    const out: string[] = [];
    for (const raw of input) {
      const trimmed = raw.trim();
      if (trimmed === "") continue;
      const indent = raw.match(/^ */)![0];
      let prepared = rewriteMemberFields(trimmed);
      if (scope) prepared = substituteScope(prepared, scope.object, scope.params);
      const call = prepared.match(
        /^([\p{L}_][\p{L}\p{N}_]*)\.([\p{L}_][\p{L}\p{N}_]*)\((.*)\)$/u
      );
      if (call && objects.has(call[1]!)) {
        const targetName = call[1]!;
        const actionName = call[2]!;
        const target = objects.get(targetName)!;
        const action = target.actions.get(actionName);
        if (!action) {
          throw new Error(`Acción no definida: ${targetName}.${actionName}`);
        }
        const argsRaw = call[3]!.trim();
        const args = argsRaw === "" ? [] : splitTopLevel(argsRaw, ",");
        if (args.length !== action.params.length) {
          throw new Error(
            `La acción ${targetName}.${actionName} espera ${action.params.length} argumentos y recibió ${args.length}`
          );
        }
        const params = new Map<string, string>();
        action.params.forEach((param, position) => params.set(param, args[position]!));
        const expanded = processLines(action.body, { object: target, params });
        for (const line of expanded) {
          out.push(`${indent}  ${line.trim()}`);
        }
        continue;
      }
      out.push(prepared);
    }
    return out;
  };

  const body = processLines(mainLines);
  const initLines: string[] = [];
  for (const object of objects.values()) {
    for (const field of object.fieldOrder) {
      const initial = object.fields.get(field)!;
      initLines.push(`  ${object.name}_${field} <- ${initial}`);
    }
  }

  const firstInicio = body.findIndex((line) => line.trim() === "INICIO");
  const lastFin = body.map((line) => line.trim()).lastIndexOf("FIN");
  if (firstInicio !== -1 && lastFin > firstInicio) {
    return [
      ...body.slice(0, firstInicio + 1),
      ...initLines,
      ...body.slice(firstInicio + 1)
    ];
  }
  return ["INICIO", ...initLines, ...body, "FIN"];
}

// ---------------------------------------------------------------------------
// CUANDO (eventos) y SIEMPRE (valores que se actualizan solos)
// ---------------------------------------------------------------------------

function expandEvents(lines: readonly string[], events: readonly string[]): string[] {
  const handlers = new Map<string, string[][]>();
  const remaining: string[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index]!;
    const trimmed = line.trim();
    if (/^CUANDO\s+/.test(trimmed)) {
      const header = trimmed.match(/^CUANDO\s+(.+?)\s+HACER$/);
      if (!header) throw new Error(`Reacción CUANDO mal escrita: "${trimmed}"`);
      const eventName = header[1]!.trim();
      const body: string[] = [];
      let closed = false;
      index++;
      while (index < lines.length) {
        const bodyLine = lines[index]!.trim();
        index++;
        if (bodyLine === "FIN CUANDO") {
          closed = true;
          break;
        }
        if (bodyLine !== "") body.push(bodyLine);
      }
      if (!closed) throw new Error(`Falta FIN CUANDO para "${eventName}"`);
      const bodies = handlers.get(eventName) ?? [];
      bodies.push(body);
      handlers.set(eventName, bodies);
      continue;
    }
    remaining.push(line);
    index++;
  }
  if (handlers.size === 0) return [...lines];

  const declarations: string[] = [];
  const executable: string[] = [];
  let restIndex = 0;
  while (restIndex < remaining.length) {
    const trimmed = remaining[restIndex]!.trim();
    if (/^FUNCION\s/.test(trimmed)) {
      let closed = false;
      while (restIndex < remaining.length) {
        const line = remaining[restIndex]!;
        declarations.push(line);
        restIndex++;
        if (line.trim() === "FIN FUNCION") {
          closed = true;
          break;
        }
      }
      if (!closed) throw new Error("Falta FIN FUNCION en el programa con eventos");
      continue;
    }
    if (/^OBJETO\s/.test(trimmed)) {
      let closed = false;
      while (restIndex < remaining.length) {
        const line = remaining[restIndex]!;
        declarations.push(line);
        restIndex++;
        if (line.trim() === "FIN OBJETO") {
          closed = true;
          break;
        }
      }
      if (!closed) throw new Error("Falta FIN OBJETO en el programa con eventos");
      continue;
    }
    executable.push(remaining[restIndex]!);
    restIndex++;
  }

  const firstInicio = executable.findIndex((line) => line.trim() === "INICIO");
  const lastFin = executable.map((line) => line.trim()).lastIndexOf("FIN");
  let inner: string[];
  if (firstInicio !== -1 && lastFin > firstInicio) {
    inner = [
      ...executable.slice(0, firstInicio),
      ...executable.slice(firstInicio + 1, lastFin)
    ];
  } else {
    inner = [...executable];
  }

  const eventLines: string[] = [];
  for (const event of events) {
    const bodies = handlers.get(event);
    if (!bodies) throw new Error(`No hay reacción CUANDO para el evento "${event}"`);
    for (const body of bodies) {
      for (const line of body) eventLines.push(`  ${line.trim()}`);
    }
  }
  return [...declarations, "INICIO", ...inner, ...eventLines, "FIN"];
}

function expandReactive(lines: readonly string[]): string[] {
  const formulas: Array<{ name: string; expr: string }> = [];
  const out: string[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === "") {
      out.push(line);
      continue;
    }
    const indent = line.match(/^ */)![0];
    if (/^SIEMPRE\s+/.test(trimmed)) {
      const formula = trimmed.match(
        /^SIEMPRE\s+([\p{L}_][\p{L}\p{N}_]*)\s*=\s*(.+)$/u
      );
      if (!formula) throw new Error(`Línea SIEMPRE mal escrita: "${trimmed}"`);
      const name = formula[1]!;
      const expr = formula[2]!.trim();
      formulas.push({ name, expr });
      out.push(`${indent}${name} <- ${expr}`);
      continue;
    }
    out.push(line);
    const isAssignment = /^[\p{L}_][\p{L}\p{N}_]*(?:\[[^\]]*\])?\s*<-\s*.+$/u.test(trimmed);
    const isRead = /^LEER\s+[\p{L}_][\p{L}\p{N}_]*$/u.test(trimmed);
    const isLoopHeader = /^PARA\s+/.test(trimmed);
    if ((isAssignment && !isLoopHeader) || isRead) {
      for (const formula of formulas) {
        out.push(`${indent}${formula.name} <- ${formula.expr}`);
      }
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Hechos, reglas y preguntas
// ---------------------------------------------------------------------------

interface LogicAtom {
  pred: string;
  args: string[];
}

interface LogicRule {
  head: LogicAtom;
  body: LogicAtom[];
}

function looksLikeLogic(lines: readonly string[]): boolean {
  const standard =
    /\b(?:INICIO|FIN|ESCRIBIR|LEER|SI|MIENTRAS|PARA|FUNCION|RETORNAR|OBJETO|TABLA|MOSTRAR|CUANDO|SIEMPRE|FILTRAR|TRANSFORMAR|SUMAR)\b|<-|\?/;
  const nonEmpty = lines.map((line) => line.trim()).filter(Boolean);
  if (nonEmpty.some((line) => /^¿.*\?$/.test(line))) return true;
  if (nonEmpty.some((line) => /\s+SI\s+/.test(line))) return true;
  return (
    nonEmpty.some((line) =>
      /(?:^|\n)\s*[a-záéíóúñ][a-záéíóúñ\w]*\((?:[A-Z][\w]*|[A-Z])(?:\s*,\s*(?:[A-Z][\w]*|[A-Z]))*\)\s*$/u.test(
        line
      )
    ) && !nonEmpty.some((line) => standard.test(line))
  );
}

function parseLogicAtom(text: string): LogicAtom {
  const match = text.trim().match(/^([\p{L}_][\p{L}\p{N}_]*)\(([^()]*)\)$/u);
  if (!match) throw new Error(`Átomo lógico mal escrito: "${text}"`);
  const argsRaw = match[2]!.trim();
  const args = argsRaw === "" ? [] : splitTopLevel(argsRaw, ",");
  if (args.some((arg) => arg === "")) throw new Error(`Átomo lógico con argumento vacío: "${text}"`);
  return { pred: match[1]!, args };
}

function parseLogicLine(line: string):
  | { kind: "fact"; atom: LogicAtom }
  | { kind: "rule"; rule: LogicRule }
  | { kind: "query"; atom: LogicAtom } {
  if (line.startsWith("¿")) {
    if (!line.endsWith("?")) throw new Error(`Pregunta mal cerrada: "${line}"`);
    return { kind: "query", atom: parseLogicAtom(line.slice(1, -1)) };
  }
  const ruleMatch = line.match(/^(.+?)\s+SI\s+(.+)$/);
  if (ruleMatch) {
    const head = parseLogicAtom(ruleMatch[1]!);
    const body = ruleMatch[2]!.split(/\s+Y\s+/).map(parseLogicAtom);
    return { kind: "rule", rule: { head, body } };
  }
  return { kind: "fact", atom: parseLogicAtom(line) };
}

function atomKey(atom: LogicAtom): string {
  return `${atom.pred}(${atom.args.join(",")})`;
}

function factsClosure(facts: LogicAtom[], rules: LogicRule[]): LogicAtom[] {
  const list: LogicAtom[] = [];
  const seen = new Set<string>();
  const add = (atom: LogicAtom): boolean => {
    if (atom.args.some(isVariable)) return false;
    const key = atomKey(atom);
    if (seen.has(key)) return false;
    seen.add(key);
    list.push({ pred: atom.pred, args: [...atom.args] });
    return true;
  };
  for (const fact of facts) add(fact);

  const unify = (
    pattern: LogicAtom,
    fact: LogicAtom,
    env: Map<string, string>
  ): Map<string, string> | null => {
    if (pattern.pred !== fact.pred || pattern.args.length !== fact.args.length) return null;
    const next = new Map(env);
    for (let position = 0; position < pattern.args.length; position++) {
      const patternArg = pattern.args[position]!;
      const factArg = fact.args[position]!;
      if (isVariable(patternArg)) {
        if (next.has(patternArg)) {
          if (next.get(patternArg) !== factArg) return null;
        } else {
          next.set(patternArg, factArg);
        }
      } else if (patternArg !== factArg) {
        return null;
      }
    }
    return next;
  };

  const solveBody = (
    body: readonly LogicAtom[],
    snapshot: readonly LogicAtom[]
  ): Array<Map<string, string>> => {
    const results: Array<Map<string, string>> = [];
    const walk = (position: number, env: Map<string, string>): void => {
      if (position === body.length) {
        results.push(new Map(env));
        return;
      }
      const atom = body[position]!;
      for (const fact of snapshot) {
        const next = unify(atom, fact, env);
        if (next) walk(position + 1, next);
      }
    };
    walk(0, new Map());
    return results;
  };

  let changed = true;
  let rounds = 0;
  while (changed && rounds < 500) {
    changed = false;
    rounds++;
    const snapshot = [...list];
    for (const rule of rules) {
      for (const env of solveBody(rule.body, snapshot)) {
        const args = rule.head.args.map((arg) =>
          isVariable(arg) ? env.get(arg) : arg
        );
        if (args.some((arg) => arg === undefined)) continue;
        const head: LogicAtom = { pred: rule.head.pred, args: args as string[] };
        if (add(head)) changed = true;
      }
    }
  }
  return list;
}

function answerLogicQuery(query: LogicAtom, derived: readonly LogicAtom[]): string[] {
  const unifyQuery = (
    pattern: LogicAtom,
    fact: LogicAtom
  ): Map<string, string> | null => {
    if (pattern.pred !== fact.pred || pattern.args.length !== fact.args.length) return null;
    const env = new Map<string, string>();
    for (let position = 0; position < pattern.args.length; position++) {
      const patternArg = pattern.args[position]!;
      const factArg = fact.args[position]!;
      if (isVariable(patternArg)) {
        if (env.has(patternArg)) {
          if (env.get(patternArg) !== factArg) return null;
        } else {
          env.set(patternArg, factArg);
        }
      } else if (patternArg !== factArg) {
        return null;
      }
    }
    return env;
  };
  const variables: string[] = [];
  for (const arg of query.args) {
    if (isVariable(arg) && !variables.includes(arg)) variables.push(arg);
  }
  const matches: Array<Map<string, string>> = [];
  for (const fact of derived) {
    const env = unifyQuery(query, fact);
    if (env) matches.push(env);
  }
  if (variables.length === 0) {
    return [matches.length > 0 ? "verdadero" : "falso"];
  }
  if (matches.length === 0) return ["falso"];
  const lines: string[] = [];
  const seen = new Set<string>();
  for (const env of matches) {
    if (variables.some((variable) => !env.has(variable))) continue;
    const line = variables.map((variable) => `${variable} = ${env.get(variable)!}`).join(", ");
    if (!seen.has(line)) {
      seen.add(line);
      lines.push(line);
    }
  }
  return lines.length > 0 ? lines : ["falso"];
}

function evaluateLogic(lines: readonly string[]): string[] {
  const facts: LogicAtom[] = [];
  const rules: LogicRule[] = [];
  const output: string[] = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (line === "") continue;
    const parsed = parseLogicLine(line);
    if (parsed.kind === "fact") {
      facts.push(parsed.atom);
    } else if (parsed.kind === "rule") {
      rules.push(parsed.rule);
    } else {
      output.push(...answerLogicQuery(parsed.atom, factsClosure(facts, rules)));
    }
  }
  return output;
}
