/**
 * Small evaluator for the class notation of the objects section. It covers the
 * whole teaching pseudocode used there and fails on anything a learner should
 * not write: undefined names, private data from outside, broken contracts.
 */
type Value = number | string | boolean | Instance | Value[] | undefined;

interface Action {
  params: string[];
  body: Node[] | null;
}

interface ClassDef {
  name: string;
  parent?: string;
  contract?: string;
  fields: { name: string; secret: boolean; init?: string }[];
  build?: Action;
  actions: Map<string, Action>;
}

class Instance {
  readonly data = new Map<string, Value>();
  constructor(readonly def: ClassDef) {}
}

type Node =
  | { kind: "line"; text: string }
  | { kind: "if"; test: string; yes: Node[]; no: Node[] }
  | { kind: "while"; test: string; body: Node[] }
  | { kind: "for"; name: string; from: string; to: string; body: Node[] };

class Return {
  constructor(readonly value: Value) {}
}

const NAME = "[\\p{L}_][\\p{L}\\p{N}_]*";
const MAX_STEPS = 20000;

interface Scope {
  locals: Map<string, Value>;
  self?: Instance;
}

export function runObjectProgram(source: readonly string[], inputs: readonly string[] = []): string[] {
  const lines = source.map((line) => line.trim()).filter(Boolean);
  const classes = new Map<string, ClassDef>();
  const contracts = new Map<string, string[]>();
  const functions = new Map<string, Action>();
  const output: string[] = [];
  const queue = [...inputs];
  let main: Node[] | null = null;
  let steps = 0;
  let at = 0;

  const fail = (message: string): never => {
    throw new Error(message);
  };
  const params = (text: string) => text.split(",").map((item) => item.trim()).filter(Boolean);
  const until = (...ends: string[]): Node[] => {
    const nodes: Node[] = [];
    while (at < lines.length && !ends.includes(lines[at]!)) nodes.push(statement());
    if (at >= lines.length) fail(`Falta ${ends.join(" o ")}`);
    return nodes;
  };

  function statement(): Node {
    const line = lines[at++]!;
    let match = /^SI (.+) ENTONCES$/.exec(line);
    if (match) {
      const yes = until("SI NO", "FIN SI");
      let no: Node[] = [];
      if (lines[at] === "SI NO") {
        at++;
        no = until("FIN SI");
      }
      at++;
      return { kind: "if", test: match[1]!, yes, no };
    }
    match = /^MIENTRAS (.+) HACER$/.exec(line);
    if (match) {
      const body = until("FIN MIENTRAS");
      at++;
      return { kind: "while", test: match[1]!, body };
    }
    match = new RegExp(`^PARA (${NAME}) <- (.+) HASTA (.+) HACER$`, "u").exec(line);
    if (match) {
      const body = until("FIN PARA");
      at++;
      return { kind: "for", name: match[1]!, from: match[2]!, to: match[3]!, body };
    }
    if (/^(FIN|CLASE|INICIO|FUNCION|CONTRATO|ACCION|CONSTRUIR|SI NO)\b/.test(line)) fail(`Fuera de lugar: ${line}`);
    return { kind: "line", text: line };
  }

  function readClass(header: RegExpExecArray) {
    const def: ClassDef = {
      name: header[1]!,
      parent: header[2],
      contract: header[3],
      fields: [],
      actions: new Map()
    };
    if (def.parent && !classes.has(def.parent)) fail(`No existe la clase ${def.parent}`);
    if (def.contract && !contracts.has(def.contract)) fail(`No existe el contrato ${def.contract}`);
    while (at < lines.length && lines[at] !== "FIN CLASE") {
      const line = lines[at++]!;
      let match = new RegExp(`^ACCION (${NAME})\\((.*)\\)$`, "u").exec(line);
      if (match) {
        const body = until("FIN ACCION");
        at++;
        def.actions.set(match[1]!, { params: params(match[2]!), body });
        continue;
      }
      match = /^CONSTRUIR\((.*)\)$/.exec(line);
      if (match) {
        const body = until("FIN CONSTRUIR");
        at++;
        def.build = { params: params(match[1]!), body };
        continue;
      }
      match = new RegExp(`^(PRIVADO )?(${NAME})(?: <- (.+))?$`, "u").exec(line);
      if (!match) return fail(`No se entiende en la clase: ${line}`);
      def.fields.push({ name: match[2]!, secret: Boolean(match[1]), init: match[3] });
    }
    if (at >= lines.length) fail("Falta FIN CLASE");
    at++;
    classes.set(def.name, def);
  }

  const chain = (def: ClassDef): ClassDef[] =>
    def.parent ? [def, ...chain(classes.get(def.parent)!)] : [def];
  const findAction = (def: ClassDef, name: string) =>
    chain(def).map((item) => item.actions.get(name)).find(Boolean);
  const isSecret = (def: ClassDef, name: string) =>
    chain(def).some((item) => item.fields.some((field) => field.name === name && field.secret));

  function create(name: string, args: Value[]): Instance {
    const def = classes.get(name) ?? fail(`No existe la clase ${name}`);
    for (const item of chain(def)) {
      for (const needed of item.contract ? contracts.get(item.contract)! : []) {
        if (!findAction(def, needed)) fail(`${name} no cumple: falta ${needed}`);
      }
    }
    const made = new Instance(def);
    for (const item of [...chain(def)].reverse()) {
      for (const field of item.fields) {
        made.data.set(field.name, field.init === undefined ? undefined : evaluate(field.init, { locals: new Map() }));
      }
    }
    const build = chain(def).map((item) => item.build).find(Boolean);
    if (build) call(build, args, made);
    else if (args.length > 0) fail(`${name} no recibe datos al crearse`);
    return made;
  }

  function call(action: Action, args: Value[], self?: Instance): Value {
    if (args.length !== action.params.length) fail("La cantidad de datos no coincide");
    const locals = new Map<string, Value>();
    action.params.forEach((name, index) => locals.set(name, args[index]));
    try {
      execute(action.body ?? [], { locals, self });
    } catch (thrown) {
      if (thrown instanceof Return) return thrown.value;
      throw thrown;
    }
    return undefined;
  }

  function execute(nodes: readonly Node[], scope: Scope) {
    for (const node of nodes) {
      if (++steps > MAX_STEPS) fail("El programa no termina");
      if (node.kind === "if") execute(truth(node.test, scope) ? node.yes : node.no, scope);
      else if (node.kind === "while") {
        while (truth(node.test, scope)) {
          if (++steps > MAX_STEPS) fail("El programa no termina");
          execute(node.body, scope);
        }
      } else if (node.kind === "for") {
        const last = Number(evaluate(node.to, scope));
        for (let value = Number(evaluate(node.from, scope)); value <= last; value += 1) {
          scope.locals.set(node.name, value);
          execute(node.body, scope);
        }
      } else line(node.text, scope);
    }
  }

  function truth(test: string, scope: Scope): boolean {
    const value = evaluate(test, scope);
    return typeof value === "boolean" ? value : fail(`No es una condición: ${test}`);
  }

  function line(text: string, scope: Scope) {
    let match = /^ESCRIBIR (.+)$/.exec(text);
    if (match) {
      output.push(splitTop(match[1]!).map((part) => show(evaluate(part, scope))).join(""));
      return;
    }
    match = /^RETORNAR (.+)$/.exec(text);
    if (match) throw new Return(evaluate(match[1]!, scope));
    match = new RegExp(`^LEER (${NAME})$`, "u").exec(text);
    if (match) {
      const read = queue.shift() ?? fail("Falta una entrada");
      scope.locals.set(match[1]!, /^-?\d+(\.\d+)?$/.test(read) ? Number(read) : read);
      return;
    }
    match = new RegExp(`^(${NAME}(?:\\.${NAME})*?)(?:\\.(${NAME}))?(?:\\[(.+)\\])? <- (.+)$`, "u").exec(text);
    if (match) {
      const [, name, field, index, expression] = match;
      const value = evaluate(expression!, scope);
      if (index) {
        const list = evaluate(field ? `${name}.${field}` : name!, scope);
        if (!Array.isArray(list)) return fail(`${name} no es una lista`);
        const position = Number(evaluate(index, scope));
        if (position < 1 || position > list.length) fail("Posición fuera de rango");
        list[position - 1] = value;
      } else if (field) {
        const owner = evaluate(name!, scope);
        if (!(owner instanceof Instance)) return fail(`${name} no es un objeto`);
        guard(owner, field, scope);
        owner.data.set(field, value);
      } else if (scope.self?.data.has(name!) && !scope.locals.has(name!)) scope.self.data.set(name!, value);
      else scope.locals.set(name!, value);
      return;
    }
    if (/\)$/.test(text)) {
      evaluate(text, scope);
      return;
    }
    fail(`No se entiende: ${text}`);
  }

  function guard(owner: Instance, field: string, scope: Scope) {
    if (!owner.data.has(field)) fail(`${owner.def.name} no tiene ${field}`);
    if (isSecret(owner.def, field) && scope.self !== owner) fail(`${field} es privado`);
  }

  function lookup(name: string, scope: Scope): Value {
    if (scope.locals.has(name)) return scope.locals.get(name);
    if (scope.self?.data.has(name)) {
      const value = scope.self.data.get(name);
      return value === undefined ? fail(`${name} todavía no tiene valor`) : value;
    }
    return fail(`${name} no está definido`);
  }

  function evaluate(expression: string, scope: Scope): Value {
    const tokens =
      expression.match(/"[^"]*"|\d+(?:\.\d+)?|[\p{L}_][\p{L}\p{N}_]*|<=|>=|==|!=|[-+*/()<>[\],.]/gu) ?? [];
    if (tokens.join("").length !== expression.replace(/\s+(?=(?:[^"]*"[^"]*")*[^"]*$)/g, "").length) {
      fail(`No se entiende la expresión: ${expression}`);
    }
    let pos = 0;
    const next = () => tokens[pos];
    const take = (token?: string) => {
      const found = tokens[pos++];
      if (found === undefined || (token && found !== token)) return fail(`Se esperaba ${token ?? "algo"} en ${expression}`);
      return found;
    };
    const args = (): Value[] => {
      take("(");
      const values: Value[] = [];
      while (next() !== ")") {
        values.push(or());
        if (next() === ",") take(",");
      }
      take(")");
      return values;
    };
    const num = (value: Value) => (typeof value === "number" ? value : fail(`No es un número en ${expression}`));
    const bool = (value: Value) => (typeof value === "boolean" ? value : fail(`No es verdadero o falso en ${expression}`));

    function or(): Value {
      let left = and();
      while (next() === "O") {
        take();
        const right = and();
        left = bool(left) || bool(right);
      }
      return left;
    }
    function and(): Value {
      let left = not();
      while (next() === "Y") {
        take();
        const right = not();
        left = bool(left) && bool(right);
      }
      return left;
    }
    function not(): Value {
      if (next() !== "NO") return compare();
      take();
      return !bool(not());
    }
    function compare(): Value {
      const left = sum();
      const operator = next();
      if (!operator || !["==", "!=", "<", ">", "<=", ">="].includes(operator)) return left;
      take();
      const right = sum();
      if (operator === "==") return left === right;
      if (operator === "!=") return left !== right;
      const [a, b] = [num(left), num(right)];
      return operator === "<" ? a < b : operator === ">" ? a > b : operator === "<=" ? a <= b : a >= b;
    }
    function sum(): Value {
      let left = product();
      while (next() === "+" || next() === "-") {
        const operator = take();
        const right = product();
        if (operator === "+" && (typeof left === "string" || typeof right === "string")) left = show(left) + show(right);
        else left = operator === "+" ? num(left) + num(right) : num(left) - num(right);
      }
      return left;
    }
    function product(): Value {
      let left = unary();
      while (["*", "/", "MOD", "DIV"].includes(next() ?? "")) {
        const operator = take();
        const [a, b] = [num(left), num(unary())];
        left = operator === "*" ? a * b : operator === "/" ? a / b : operator === "MOD" ? a % b : Math.trunc(a / b);
      }
      return left;
    }
    function unary(): Value {
      if (next() === "-") {
        take();
        return -num(unary());
      }
      return postfix();
    }
    function postfix(): Value {
      let value = primary();
      while (next() === "." || next() === "[") {
        if (take() === "[") {
          const position = num(or());
          take("]");
          if (!Array.isArray(value)) return fail(`No es una lista en ${expression}`);
          if (position < 1 || position > value.length) fail("Posición fuera de rango");
          value = value[position - 1];
          continue;
        }
        const member = take();
        if (!(value instanceof Instance)) return fail(`No es un objeto en ${expression}`);
        if (next() === "(") {
          const action = findAction(value.def, member) ?? fail(`${value.def.name} no sabe ${member}`);
          value = call(action, args(), value);
        } else {
          guard(value, member, scope);
          const found = value.data.get(member);
          value = found === undefined ? fail(`${member} todavía no tiene valor`) : found;
        }
      }
      return value;
    }
    function primary(): Value {
      const token = take();
      if (token === "(") {
        const value = or();
        take(")");
        return value;
      }
      if (token === "[") {
        const values: Value[] = [];
        while (next() !== "]") {
          values.push(or());
          if (next() === ",") take(",");
        }
        take("]");
        return values;
      }
      if (token.startsWith('"')) return token.slice(1, -1);
      if (/^\d/.test(token)) return Number(token);
      if (token === "verdadero" || token === "falso") return token === "verdadero";
      if (token === "ESTE") return scope.self ?? fail("ESTE solo vale dentro de una clase");
      if (token === "NUEVO") return create(take(), args());
      if (next() === "(") {
        const values = args();
        if (token === "LONGITUD") return Array.isArray(values[0]) ? values[0].length : fail("LONGITUD pide una lista");
        if (token === "SUMAR") return (values[0] as number[]).reduce((total, item) => total + item, 0);
        return call(functions.get(token) ?? fail(`No existe ${token}()`), values);
      }
      return lookup(token, scope);
    }

    const value = or();
    if (pos < tokens.length) fail(`Sobra algo en: ${expression}`);
    return value;
  }

  while (at < lines.length) {
    const line = lines[at++]!;
    const classHeader = new RegExp(`^CLASE (${NAME})(?: HEREDA (${NAME}))?(?: CUMPLE (${NAME}))?$`, "u").exec(line);
    const contract = new RegExp(`^CONTRATO (${NAME})$`, "u").exec(line);
    const fn = new RegExp(`^FUNCION (${NAME})\\((.*)\\)$`, "u").exec(line);
    if (classHeader) readClass(classHeader);
    else if (contract) {
      const needed: string[] = [];
      while (lines[at] !== "FIN CONTRATO") {
        const action = new RegExp(`^ACCION (${NAME})\\(.*\\)$`, "u").exec(lines[at] ?? "") ?? fail("Un contrato solo nombra acciones");
        needed.push(action[1]!);
        at++;
      }
      at++;
      contracts.set(contract[1]!, needed);
    } else if (fn) {
      const body = until("FIN FUNCION");
      at++;
      functions.set(fn[1]!, { params: params(fn[2]!), body });
    } else if (line === "INICIO" && !main) {
      main = until("FIN");
      at++;
    } else fail(`Fuera de lugar: ${line}`);
  }
  if (main) execute(main, { locals: new Map() });
  return output;
}

function show(value: Value): string {
  if (typeof value === "boolean") return value ? "verdadero" : "falso";
  if (Array.isArray(value)) return `[${value.map(show).join(", ")}]`;
  if (value instanceof Instance) return `un objeto ${value.def.name}`;
  if (value === undefined) throw new Error("Esa acción no devuelve ningún valor");
  return String(value);
}

/** Splits by the commas that are not inside a text, a call or a list. */
function splitTop(text: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let quoted = false;
  let current = "";
  for (const char of text) {
    if (char === '"') quoted = !quoted;
    if (!quoted && "([".includes(char)) depth += 1;
    if (!quoted && ")]".includes(char)) depth -= 1;
    if (char === "," && !quoted && depth === 0) {
      parts.push(current);
      current = "";
    } else current += char;
  }
  return [...parts, current];
}
