import { describe, expect, it } from "vitest";
import { checkProgram, runPseudocode, tracePseudocode } from "../src/index.js";
import { effort } from "./effort.js";

const run = (text: string, inputs: string[] = []) => runPseudocode(text.split("\n"), inputs);
/** The lines between INICIO and FIN; the first one is line 2. */
const main = (text: string, inputs: string[] = []) => run(`INICIO\n${text}\nFIN`, inputs);
const many = (count: number, line: (i: number) => string) => Array.from({ length: count }, (_, i) => line(i)).join("\n");
const row = (count: number, item: string) => Array(count).fill(item).join(", ");

const ENDLESS = "El programa no termina: revisá la condición del MIENTRAS.";
const NO_START = "Falta INICIO: el programa empieza con esa palabra.";
const ELSE_ALONE = "SI NO va solo en su línea: la otra condición va en un SI adentro, en la línea de abajo.";
const keep = (name: string) => `Para guardar un valor en ${name} se escribe ${name} <- valor.`;
const oneName = (name: string) => `Un nombre no lleva espacios ni guiones: podés escribir ${name}.`;
const said = (written: string, here: string) => `En este lenguaje, ${written} se escribe ${here}.`;
const BOOK = (body: string) => `CLASE Libro\ntitulo <- ""\nCONSTRUIR(titulo)\n${body}\nFIN CONSTRUIR\nFIN CLASE\nINICIO\nl <- NUEVO Libro("Rayuela")\nESCRIBIR l.titulo\nFIN`;

describe("time", () => {
  /** Times the work of the reference program. */
  const MOST = 40;
  const loop = (setup: string, item: string, before = "") =>
    `${before}INICIO\n${setup}MIENTRAS verdadero HACER\nz <- [${row(Math.floor(6000 / (item.length + 2)), item)}]\nFIN MIENTRAS\nFIN`;
  const decimals = (count: number) => `l <- []\nPARA i <- 1 HASTA ${count} HACER\nAGREGAR(l, 0.5)\nFIN PARA\n`;
  const lambdas = (use: string) =>
    `INICIO\nabc <- 1\nabf <- (x) -> 1\nf <- ${many(45, (i) => `(a${i}) -> `).replaceAll("\n", "")}[${row(560, use)}]\nr <- 0\nMIENTRAS verdadero HACER\nr <- f\n${many(45, () => "r <- r(1)")}\nFIN MIENTRAS\nFIN`;

  const programs: [name: string, program: string][] = [
    ["a list of decimals joined to a text", `INICIO\n${decimals(1990)}MIENTRAS verdadero HACER\nx <- "" + l\nFIN MIENTRAS\nFIN`],
    ["a list of long decimals joined to a text", `INICIO\n${decimals(400).replace("0.5", "i / 7")}MIENTRAS verdadero HACER\nx <- "" + l\nFIN MIENTRAS\nFIN`],
    ["an outer name read under 45 functions", lambdas("abc")],
    ["an outer function called under 45 functions", lambdas("abf(1)")],
    ["numbers almost as big as they can be, shown", loop(`n <- 1${"0".repeat(300)}\nn <- n / 7\n`, 'n + ""')],
    ["MOD between very big numbers", loop(`n <- 1${"0".repeat(300)}\n`, "n MOD 7")],
    ["DIV and MOD", loop("n <- 12345.678\n", "n DIV 7 MOD 5")],
    ["long lists compared", loop("l <- VECTOR(10000)\nm <- VECTOR(10000)\n", "l == m")],
    ["lists of lists compared", loop(`l <- [1]\nm <- [1]\n${many(40, () => "l <- [l, l]\nm <- [m, m]")}\n`, "l == m")],
    ["lists of long texts compared", loop(`t <- "${"a".repeat(900)}"\nt <- t + t + t + t + t + t + t + t + t\nl <- [t + "b", t]\nm <- [t + "b", t]\n`, "l == m")],
    ["maps with long keys", loop(`t <- "${"a".repeat(900)}"\nm <- MAPA()\n`, "TIENE(m, t + 1)")],
    ["the keys of a big map", loop("m <- MAPA()\nPARA i <- 1 HASTA 10000 HACER\nPONER(m, i, i)\nFIN PARA\n", "CLAVES(m)")],
    ["sets joined", loop("c <- CONJUNTO()\nPARA i <- 1 HASTA 10000 HACER\nAGREGAR(c, i)\nFIN PARA\n", "UNION(c, c)")],
    ["objects made", loop("", "NUEVO A()", "CLASE A\na <- 1\nb <- 2\nc <- 3\nFIN CLASE\n")],
    ["functions called", loop("", "f(1)", "FUNCION f(n)\nRETORNAR n\nFIN FUNCION\n")],
    ["constants in another case", loop("", "Verdadero")],
    ["texts and numbers joined", loop("n <- 0.1\n", 'n + "a"')],
    ["a list copied", loop("l <- VECTOR(10000)\n", "RESTO(l)")],
    ["a list changed at the start", "INICIO\nl <- VECTOR(9999)\nMIENTRAS verdadero HACER\nINSERTAR(l, 1, 5)\nx <- QUITAR(l, 1)\nFIN MIENTRAS\nFIN"],
    ["a table shown to nobody", `TABLA t: ${many(400, (i) => `c${i}`).replaceAll("\n", ", ")}\n${row(400, "1")}\nFIN TABLA\nINICIO\nMIENTRAS verdadero HACER\nMOSTRAR c0 DE t DONDE c1 > 1\nFIN MIENTRAS\nFIN`],
    ["facts that multiply", `${many(100, (i) => `p(A${i}, B${i})`)}\nq(A, E) SI p(A, B) Y p(C, D) Y p(E, F) Y p(G, H)\n¿q(X, Y)?`],
    ["rules that go around", `${many(90, (i) => `p(N${i}, N${i + 1})`)}\nq(X, Y) SI p(X, Y)\nq(X, Z) SI q(X, Y) Y q(Y, Z)\n${many(40, () => "¿q(N0, X)?")}`]
  ];
  it.each(programs)("ends by its counts, with little work: %s", (name, program) => {
    // With a clock that is stopped, only the counts can end it.
    expect(tracePseudocode(program.split("\n"), [], { now: () => 0 }).error?.message).toMatch(/no termina/);
    const times = effort(() => run(program), MOST);
    if (process.env.TIMES) console.log(`${times.toFixed(1)} times ${name}`);
    expect(times).toBeLessThan(MOST);
  });

  it("stops by the clock when the count of steps is not enough", () => {
    let now = 0;
    const program = ["INICIO", "i <- 0", "MIENTRAS verdadero HACER", "i <- i + 1", "FIN MIENTRAS", "FIN"];
    const { error } = tracePseudocode(program, [], { deadline: 50, now: () => now++ });
    expect(error).toEqual({ line: 3, message: ENDLESS });
    expect(now).toBeGreaterThan(50);
    expect(now).toBeLessThan(60);
  });

  it("shares one second between all the tests of an exercise", () => {
    let now = 0;
    const lines = ["INICIO", "LEER n", "PARA i <- 1 HASTA 2000 HACER", "x <- i", "FIN PARA", "ESCRIBIR n", "FIN"];
    const tests = Array.from({ length: 5 }, (_, i) => ({ inputs: [String(i)], output: [String(i)] }));
    expect(checkProgram(lines, { tests }, () => 0)).toBeUndefined();
    // With this clock one test takes a third of the budget.
    let asked = 0;
    checkProgram(lines, { tests: tests.slice(0, 1) }, () => asked++);
    const each = 1000 / (asked * 3);
    expect(checkProgram(lines, { tests }, () => now++ * each)).toMatchObject({ message: expect.stringMatching(/no termina/) });
    expect(now * each).toBeLessThan(1100);
  });
});

describe("lists compared by what they have", () => {
  const cases: [expression: string, result: string][] = [
    ["[] == []", "verdadero"],
    ["[] != []", "falso"],
    ["[1, 2] == [1, 2]", "verdadero"],
    ["[1, 2] == [2, 1]", "falso"],
    ["[1, 2] != [1, 2, 3]", "verdadero"],
    ['[1, [2, "a"], NADA] == [1, [2, "a"], NADA]', "verdadero"],
    ["[1, [2]] == [1, [3]]", "falso"],
    ["[1] == 1", "falso"],
    ['[1] == ["1"]', "falso"],
    ["RESTO([5]) == []", "verdadero"],
    ["NODO(1) == NODO(1)", "falso"],
    ["[NODO(1)] == [NODO(1)]", "falso"],
    ["PILA() == PILA()", "falso"]
  ];
  it.each(cases)("%s is %s", (expression, result) => expect(main(`ESCRIBIR ${expression}`)).toEqual({ output: [result] }));

  it("keeps comparing objects by which one they are, also inside a list", () => {
    const program = "CLASE A\nn <- 1\nFIN CLASE\nINICIO\na <- NUEVO A()\nb <- NUEVO A()\nc <- a\nESCRIBIR a == b, a == c, [a] == [b], [a] == [c]\nFIN";
    expect(run(program)).toEqual({ output: ["falsoverdaderofalsoverdadero"] });
  });

  it("ends when a list contains itself", () => {
    expect(main("l <- []\nAGREGAR(l, l)\nm <- []\nAGREGAR(m, m)\nESCRIBIR l == m, l == l, l == [1]")).toEqual({ output: ["verdaderoverdaderofalso"] });
    expect(main("l <- []\nm <- []\nPARA i <- 1 HASTA 20000 HACER\nl <- [l]\nm <- [m]\nFIN PARA\nESCRIBIR l == m")).toEqual({ output: ["verdadero"] });
  });
});

describe("a program without INICIO is not a list of facts", () => {
  it.each(['ESCRIBIR("Hola")', "LEER(Nombre)\nESCRIBIR(Nombre)", 'escribir("Hola")', 'saludar("Hola")'])("%j", (program) => {
    expect(run(program).error).toEqual({ line: 1, message: NO_START });
  });
  it("still reads the facts", () => {
    expect(run("madre(Ana, Luz)\nmadre(Luz, Leo)")).toEqual({ output: [] });
  });
});

describe("messages for who starts", () => {
  const cases: [name: string, program: string, line: number, message: string][] = [
    ["=>", "INICIO\nn <- 1\nSI n => 3 ENTONCES\nFIN SI\nFIN", 3, said("=>", ">=")],
    ["=> after a name in parentheses", "INICIO\nn <- 1\nSI (n) => 3 ENTONCES\nFIN SI\nFIN", 3, said("=>", ">=")],
    ["=> in a function without a name", "INICIO\nf <- (x) => x\nFIN", 2, said("=>", "->")],
    ["=<", "INICIO\nn <- 1\nMIENTRAS n =< 3 HACER\nFIN MIENTRAS\nFIN", 3, said("=<", "<=")],
    ["SI NO with a condition, when its SI is not closed", "INICIO\nn <- 1\nSI n > 5 ENTONCES\nx <- 1\nSI NO n > 0 ENTONCES\nx <- 2\nFIN SI\nFIN", 5, "Si este SI NO es del SI de la línea 3, va solo en su línea: la otra condición va en un SI adentro."],
    ["SI NO with a condition and no ENTONCES", "INICIO\nn <- 1\nSI n > 5 ENTONCES\nSI NO n > 0\nFIN SI\nFIN", 4, ELSE_ALONE],
    ["SI NO SI", "INICIO\nn <- 1\nSI n > 5 ENTONCES\nSI NO SI n > 0 ENTONCES\nFIN SI\nFIN", 4, ELSE_ALONE],
    ["si no si in lower case", "inicio\nn <- 1\nsi n > 5 entonces\nsi no si n > 0 entonces\nfin si\nfin", 4, ELSE_ALONE],
    ["SI NO ENTONCES", "INICIO\nSI 1 > 5 ENTONCES\nSI NO ENTONCES\nFIN SI\nFIN", 3, ELSE_ALONE],
    ["an instruction after SI NO", "INICIO\nSI 1 > 5 ENTONCES\nSI NO ESCRIBIR 1\nFIN SI\nFIN", 3, ELSE_ALONE],
    ["FUNCION inside CLASE", "CLASE A\nFUNCION f()\nFIN FUNCION\nFIN CLASE\nINICIO\nFIN", 2, "Adentro de una CLASE se escribe ACCION en lugar de FUNCION; si la clase ya terminó, falta FIN CLASE."],
    ["a dot after FIN", "INICIO\nFIN.", 2, "El punto del final no hace falta: borralo."],
    ["a dot at the end of a line", "INICIO\nx <- 3.\nFIN", 2, "El punto del final no hace falta: borralo."],
    ["a semicolon at the end of a line", "INICIO\nx <- 3;\nFIN", 2, "El punto y coma del final no hace falta: borralo."],
    ["two dots at the end of a line", "INICIO\nSI 1 > 3:\nFIN SI\nFIN", 2, "Los dos puntos del final no hacen falta: borralos."],
    ["a semicolon between instructions", "INICIO\nx <- 3; y <- 4\nFIN", 2, "El punto y coma no se usa: cada instrucción va en su línea."],
    ["a name with a space", "INICIO\nmi edad <- 3\nFIN", 2, oneName("mi_edad")],
    ["a name with a hyphen", "INICIO\nmi-edad <- 3\nFIN", 2, oneName("mi_edad")],
    ["a name with a space and =", "INICIO\nmi edad = 3\nFIN", 2, oneName("mi_edad")],
    ["a name with a space in LEER", "INICIO\nLEER mi edad\nFIN", 2, oneName("mi_edad")],
    ["a name with a hyphen in LEER", "INICIO\nLEER mi-edad\nFIN", 2, oneName("mi_edad")],
    ["a function with a space", "FUNCION mi suma(a)\nFIN FUNCION\nINICIO\nFIN", 1, oneName("mi_suma")],
    ["a parameter with a space", "FUNCION f(mi dato, b)\nFIN FUNCION\nINICIO\nFIN", 1, oneName("mi_dato")],
    ["an instruction with an arrow that is close to PARA", "INICIO\nPRA i <- 1 HASTA 3 HACER\nFIN PARA\nFIN", 2, 'No conozco la instrucción "PRA". ¿Quisiste escribir PARA?'],
    ["x + 1", "INICIO\nx <- 1\nx + 1\nFIN", 3, keep("x")],
    ["x++", "INICIO\nx <- 1\nx++\nFIN", 3, "En este lenguaje no existe ++: sumar es una cuenta y guardar es otro paso."],
    ["x--", "INICIO\nx <- 1\nx--\nFIN", 3, "En este lenguaje no existe --: restar es una cuenta y guardar es otro paso."],
    ["x += 1", "INICIO\nx <- 1\nx += 1\nFIN", 3, keep("x")],
    ["x < - 3", "INICIO\nx < - 3\nFIN", 2, keep("x")],
    ["x = 3", "INICIO\nx = 3\nFIN", 2, keep("x")],
    ["x := 3", "INICIO\nx := 3\nFIN", 2, keep("x")],
    ["x == 3", "INICIO\nx == 3\nFIN", 2, keep("x")],
    ["let x = 3", "INICIO\nlet x = 3\nFIN", 2, keep("x")],
    ["l[1] = 3", "INICIO\nl <- [1]\nl[1] = 3\nFIN", 3, keep("l[1]")],
    ["a word without quotes", "INICIO\nESCRIBIR Hola\nFIN", 2, "El nombre Hola no está definido: guardá antes un valor o, si es un texto, escribilo entre comillas."],
    ["a word without quotes to keep", "INICIO\nx <- Ana\nFIN", 2, "El nombre Ana no está definido: guardá antes un valor o, si es un texto, escribilo entre comillas."],
    ["a name without value elsewhere", "INICIO\ns <- s + 1\nFIN", 2, "El nombre s no está definido: guardá un valor antes de usarlo."],
    ["words without quotes", "INICIO\nESCRIBIR Hola mundo\nFIN", 2, "Un texto va entre comillas, y las cosas que se muestran se separan con comas."],
    ["a name with other capitals", "INICIO\nEdad <- 3\nESCRIBIR edad\nFIN", 3, "El nombre edad no está definido, pero existe Edad: las mayúsculas y los acentos cuentan."],
    ["a name with an accent", "INICIO\nnúmero <- 3\nESCRIBIR numero\nFIN", 3, "El nombre numero no está definido, pero existe número: las mayúsculas y los acentos cuentan."],
    ["a function with other capitals", "FUNCION doble(n)\nRETORNAR n\nFIN FUNCION\nINICIO\nESCRIBIR Doble(3)\nFIN", 5, "La función Doble no existe, pero existe doble: las mayúsculas y los acentos cuentan."],
    ["a class with other capitals", "CLASE Perro\nFIN CLASE\nINICIO\np <- NUEVO perro()\nFIN", 4, "La clase perro no existe, pero existe Perro: las mayúsculas y los acentos cuentan."],
    ["a field with other capitals", "CLASE P\nEdad <- 1\nFIN CLASE\nINICIO\np <- NUEVO P()\nESCRIBIR p.edad\nFIN", 6, "P no tiene edad, pero sí Edad: las mayúsculas y los acentos cuentan."],
    ["an action with other capitals", "CLASE P\nACCION Ir()\nFIN ACCION\nFIN CLASE\nINICIO\np <- NUEVO P()\np.ir()\nFIN", 7, "P no sabe ir, pero sí Ir: las mayúsculas y los acentos cuentan."],
    ["a function after FIN", "INICIO\nFIN\nFUNCION f()\nFIN FUNCION", 3, "FUNCION va antes de INICIO, no después de FIN."],
    ["a class after FIN", "INICIO\nFIN\nCLASE A\nFIN CLASE", 3, "CLASE va antes de INICIO, no después de FIN."],
    ["a parameter named as the field it fills", BOOK("titulo <- titulo"), 4, "titulo es a la vez el dato que llega y el del objeto: ponele otro nombre al que llega."],
    ["IF", "INICIO\nIF 1 > 0 THEN\nFIN SI\nFIN", 2, said("IF", "SI")],
    ["else", "INICIO\nSI 1 > 0 ENTONCES\nelse\nFIN SI\nFIN", 3, said("else", "SI NO")],
    ["SINO", "INICIO\nSI 1 > 0 ENTONCES\nSINO\nFIN SI\nFIN", 3, said("SINO", "SI NO")],
    ["for", "INICIO\nfor i in lista\nFIN", 2, said("for", "PARA")],
    ["while", "INICIO\nwhile (1 > 0)\nFIN", 2, said("while", "MIENTRAS")],
    ["return", "FUNCION f()\nreturn 1\nFIN FUNCION\nINICIO\nFIN", 2, said("return", "RETORNAR")],
    ["DEVOLVER", "FUNCION f()\nDEVOLVER 1\nFIN FUNCION\nINICIO\nFIN", 2, said("DEVOLVER", "RETORNAR")],
    ["IMPRIMIR", 'INICIO\nIMPRIMIR "a"\nFIN', 2, said("IMPRIMIR", "ESCRIBIR")],
    ["print as a function", 'INICIO\nprint("a")\nFIN', 2, said("print", "ESCRIBIR")],
    ["print without INICIO", 'print("Hola")', 1, said("print", "ESCRIBIR")],
    ["MOSTRAR for a text", 'INICIO\nMOSTRAR "a"\nFIN', 2, "Para mostrar algo se usa ESCRIBIR: MOSTRAR es para las columnas de una TABLA."],
    ["MOSTRAR for a name", "INICIO\nx <- 1\nMOSTRAR x\nFIN", 3, "Para mostrar algo se usa ESCRIBIR: MOSTRAR es para las columnas de una TABLA."],
    ["INPUT", "INICIO\nINPUT x\nFIN", 2, said("INPUT", "LEER")],
    ["input as a value", "INICIO\nx <- input()\nFIN", 2, "Para pedir un dato se usa LEER en su propia línea."],
    ["%", "INICIO\nESCRIBIR 5 % 2\nFIN", 2, said("%", "MOD")],
    ["&&", "INICIO\nESCRIBIR 1 > 0 && 2 > 1\nFIN", 2, said("&&", "Y")],
    ["||", "INICIO\nESCRIBIR 1 > 0 || 2 > 1\nFIN", 2, said("||", "O")],
    ["and", "INICIO\nSI 1 > 0 and 2 > 1 ENTONCES\nFIN SI\nFIN", 2, said("and", "Y")],
    ["!x", "INICIO\nx <- verdadero\nSI !x ENTONCES\nFIN SI\nFIN", 3, said("!", "NO")],
    ["true", "INICIO\nx <- true\nFIN", 2, said("true", "verdadero")],
    ["single quotes", "INICIO\nESCRIBIR 'hola'\nFIN", 2, 'Los textos van entre comillas dobles: "así".'],
    ["1 < n < 5", "INICIO\nn <- 2\nSI 1 < n < 5 ENTONCES\nFIN SI\nFIN", 3, "Cada comparación tiene dos partes: para juntar dos comparaciones se usa Y."],
    ["an endless loop that prints", "INICIO\nMIENTRAS verdadero HACER\nESCRIBIR 1\nFIN MIENTRAS\nFIN", 2, "El programa muestra más de 500 líneas: revisá la condición del MIENTRAS."],
    ["too many lines without a MIENTRAS", "INICIO\nPARA i <- 1 HASTA 501 HACER\nESCRIBIR 1\nFIN PARA\nFIN", 3, "El programa muestra más de 500 líneas: puede que no termine."]
  ];
  it.each(cases)("%s", (_name, program, line, message) => expect(run(program).error).toEqual({ line, message }));

  it("says nothing about programs that are right", () => {
    expect(main("n <- 3\nSI NO n > 5 ENTONCES\nESCRIBIR 1\nFIN SI\nSI NO (n > 5) ENTONCES\nESCRIBIR 2\nFIN SI")).toEqual({ output: ["1", "2"] });
    expect(run(BOOK("ESTE.titulo <- titulo"))).toEqual({ output: ["Rayuela"] });
    expect(main("x <- 1\nx <- x\nESCRIBIR x")).toEqual({ output: ["1"] });
    expect(main("print <- 1\nIF <- 2\ntrue <- 3\nESCRIBIR print, IF, true")).toEqual({ output: ["123"] });
    expect(run("FUNCION imprimir(x)\nESCRIBIR x\nFIN FUNCION\nINICIO\nimprimir(4)\nFIN")).toEqual({ output: ["4"] });
    expect(main("ESCRIBIR 5--3, 2 - -1\nESCRIBIR \"a;b's 50% && = ||.\" // 'x' && y;")).toEqual({ output: ["83", "a;b's 50% && = ||."] });
  });
});

describe("words to avoid", () => {
  const exercise = { tests: [{ inputs: [], output: ["1"] }], mustUse: ["ESCRIBIR"], avoid: ["PARA", "LONGITUD"] };
  const check = (...lines: string[]) => checkProgram(["INICIO", ...lines, "FIN"], exercise);
  it("tells the first one that the program uses", () => {
    expect(check("PARA i <- 1 HASTA 1 HACER", "ESCRIBIR i", "FIN PARA")).toEqual({ forbidden: "PARA" });
    expect(check("ESCRIBIR longitud([2])")).toEqual({ forbidden: "LONGITUD" });
  });
  it("does not look at texts, comments nor names", () => {
    expect(check('x <- "PARA" // PARA', "para <- 1", "ESCRIBIR para")).toBeUndefined();
  });
  it("tells first what the program does wrong", () => {
    expect(check("ESCRIBIR LONGITUD([])")).toEqual({ inputs: [], expected: ["1"], got: ["0"] });
    expect(checkProgram(["INICIO", "ESCRIBIR LONGITUD([2])", "FIN"], { ...exercise, mustUse: ["SI"] })).toEqual({ missing: "SI" });
  });
});
