import { describe, expect, it } from "vitest";
import { runPseudocode, tracePseudocode } from "../src/index.js";
import { effort } from "./effort.js";

const run = (text: string, inputs: string[] = []) => runPseudocode(text.split("\n"), inputs);
/** The lines between INICIO and FIN; the first one is line 2. */
const main = (text: string, inputs: string[] = []) => run(`INICIO\n${text}\nFIN`, inputs);

const CLASS = `CLASE Perro
  PRIVADO edad <- 0
  nombre
  CONSTRUIR(unNombre)
    nombre <- unNombre
  FIN CONSTRUIR
  ACCION cumplir()
    edad <- edad + 1
    RETORNAR edad
  FIN ACCION
FIN CLASE`;

describe("messages", () => {
  const cases: [name: string, program: string, line: number, message: string, inputs?: string[]][] = [
    ["an unknown instruction with one close", 'INICIO\nESCRIBI "a"\nFIN', 2, 'No conozco la instrucción "ESCRIBI". ¿Quisiste escribir ESCRIBIR?'],
    ["an end written together", "INICIO\nSI 1 > 0 ENTONCES\nESCRIBIR 1\nFINSI\nFIN", 4, 'No conozco la instrucción "FINSI". ¿Quisiste escribir FIN SI?'],
    ["an unknown instruction with none close", "INICIO\ncocinar pan\nFIN", 2, 'No conozco la instrucción "cocinar".'],
    ["a SI without its end", "INICIO\nSI 1 > 0 ENTONCES\nESCRIBIR 1\nFIN", 2, "Falta FIN SI para cerrar este SI."],
    ["an inner block without its end", "INICIO\nMIENTRAS 1 > 0 HACER\nPARA i <- 1 HASTA 2 HACER\nFIN MIENTRAS\nFIN", 3, "Falta FIN PARA para cerrar este PARA."],
    ["a function without its end", "FUNCION f()\nRETORNAR 1\nINICIO\nFIN", 1, "Falta FIN FUNCION para cerrar esta FUNCION."],
    ["an end without a block", "INICIO\nESCRIBIR 1\nFIN PARA\nFIN", 3, "FIN PARA no cierra nada: falta su PARA antes."],
    ["a SI NO without a SI", "INICIO\nSI NO\nFIN", 2, "Este SI NO sobra: no hay un SI que lo espere."],
    ["a missing ENTONCES", "INICIO\nSI 1 > 0\nESCRIBIR 1\nFIN SI\nFIN", 2, "Falta ENTONCES al final de este SI."],
    ["a missing HACER in MIENTRAS", "INICIO\nMIENTRAS 1 > 0\nFIN MIENTRAS\nFIN", 2, "Falta HACER al final de este MIENTRAS."],
    ["a missing HACER in PARA", "INICIO\nPARA i <- 1 HASTA 3\nFIN PARA\nFIN", 2, "Falta HACER al final de este PARA."],
    ["a missing HASTA", "INICIO\nPARA i <- 1 HACER\nFIN PARA\nFIN", 2, "Falta HASTA en este PARA."],
    ["a text without its closing quote", 'INICIO\nESCRIBIR "hola\nFIN', 2, "Falta la comilla que cierra el texto."],
    ["a variable that does not exist", "INICIO\nESCRIBIR total\nFIN", 2, "El nombre total no está definido: guardá antes un valor o, si es un texto, escribilo entre comillas."],
    ["a function that does not exist", "INICIO\nESCRIBIR doble(2)\nFIN", 2, "La función doble no existe."],
    ["too many parameters", "FUNCION f(a)\nRETORNAR a\nFIN FUNCION\nINICIO\nESCRIBIR f(1, 2)\nFIN", 5, "La cantidad de datos no coincide: f recibe 1 y le pasaste 2."],
    ["too few parameters of a function of the language", "INICIO\nESCRIBIR LONGITUD()\nFIN", 2, "La cantidad de datos no coincide: LONGITUD recibe 1 y le pasaste 0."],
    ["a position after the end", "INICIO\nl <- [4, 8]\nESCRIBIR l[3]\nFIN", 3, "La posición 3 está fuera de rango: l tiene 2 elementos."],
    ["the position zero, when changing it", "INICIO\nl <- [4]\nl[0] <- 1\nFIN", 3, "La posición 0 está fuera de rango: l tiene 1 elemento."],
    ["a division by zero", "INICIO\nx <- 0\nESCRIBIR 4 / x\nFIN", 3, "No se puede dividir por cero."],
    ["DIV by zero", "INICIO\nESCRIBIR 4 DIV 0\nFIN", 2, "No se puede dividir por cero."],
    ["MOD by zero", "INICIO\nESCRIBIR 4 MOD 0\nFIN", 2, "No se puede dividir por cero."],
    ["LEER without data left", "INICIO\nLEER a\nLEER b\nFIN", 3, "LEER no tiene más datos: el programa ya los leyó todos.", ["1"]],
    ["a missing INICIO", "\nESCRIBIR 1\nFIN", 2, "Falta INICIO: el programa empieza con esa palabra."],
    ["nothing written", "", 1, "Falta INICIO: el programa empieza con esa palabra."],
    ["a missing FIN", "INICIO\nESCRIBIR 1", 1, "Falta FIN para cerrar este INICIO."],
    ["something after FIN", "INICIO\nFIN\nESCRIBIR 1", 3, "Después de FIN no va nada más."],
    ["a function inside the program", "INICIO\nFUNCION f()\nFIN FUNCION\nFIN", 2, "FUNCION va antes de INICIO."],
    ["= to keep a value", "INICIO\nx = 3\nFIN", 2, "Para guardar un valor en x se escribe x <- valor."],
    ["= to compare", "INICIO\nx <- 3\nSI x = 3 ENTONCES\nFIN SI\nFIN", 3, "Para comparar se usa == en lugar de =."],
    ["an open parenthesis", "INICIO\nESCRIBIR (1 + 2\nFIN", 2, "Falta cerrar un paréntesis."],
    ["an open list", "INICIO\nl <- [1, 2\nFIN", 2, "Falta cerrar un corchete."],
    ["an unknown symbol", "INICIO\nESCRIBIR 1 # 2\nFIN", 2, 'No entiendo el símbolo "#": si es parte de un texto, va entre comillas.'],
    ["an unknown symbol outside ESCRIBIR", "INICIO\nx <- 1 # 2\nFIN", 2, 'No entiendo el símbolo "#".'],
    ["a sign without its value", "INICIO\nESCRIBIR 1 +\nFIN", 2, "Falta un valor al final de la línea."],
    ["a word of the language as a name", "INICIO\nPARA <- 3\nFIN", 2, "PARA es una palabra del lenguaje: elegí otro nombre."],
    ["a condition that is not one", "INICIO\nSI 3 ENTONCES\nFIN SI\nFIN", 2, "Acá hace falta algo verdadero o falso y llegó un número."],
    ["a text in a subtraction", 'INICIO\nESCRIBIR "a" - 1\nFIN', 2, "Acá hace falta un número y llegó un texto."],
    ["a function that returns nothing", "FUNCION f()\nx <- 1\nFIN FUNCION\nINICIO\nESCRIBIR f()\nFIN", 5, "f no devuelve ningún valor."],
    ["an error after coming back from a function", "FUNCION f()\nRETORNAR 1\nFIN FUNCION\nINICIO\nESCRIBIR f() / 0\nFIN", 5, "No se puede dividir por cero."],
    ["RETORNAR outside a function", "INICIO\nRETORNAR 1\nFIN", 2, "RETORNAR solo va adentro de una función."],
    ["private data from outside", `${CLASS}\nINICIO\np <- NUEVO Perro("R")\nESCRIBIR p.edad\nFIN`, 14, "El dato edad es privado: solo se usa adentro de su clase."],
    ["an action that does not exist", `${CLASS}\nINICIO\np <- NUEVO Perro("R")\np.volar()\nFIN`, 14, "Perro no sabe volar."],
    ["an empty stack", "INICIO\np <- PILA()\nx <- DESAPILAR(p)\nFIN", 3, "La pila está vacía."],
    ["a key that is not there", 'INICIO\nm <- MAPA()\nx <- OBTENER(m, "b")\nFIN', 3, "La clave b no está en el mapa."]
  ];
  it.each(cases)("%s", (_name, program, line, message, inputs) => {
    expect(run(program, inputs).error).toEqual({ line, message });
  });

  it("keeps what was printed before the error", () => {
    expect(main("ESCRIBIR 1\nESCRIBIR 1 / 0\nESCRIBIR 2")).toEqual({
      output: ["1"],
      error: { line: 3, message: "No se puede dividir por cero." }
    });
  });

  it("does not run anything of a program that is badly written", () => {
    expect(main('ESCRIBIR 1\nESCRIBIR "a').output).toEqual([]);
  });
});

describe("what is not syntax is forgiven", () => {
  const cases: [name: string, program: string, output: string[], inputs?: string[]][] = [
    ["lower case", "funcion doble(n)\nretornar n * 2\nfin funcion\ninicio\nleer x\npara i <- 1 hasta 3 paso 2 hacer\nsi no (i > 1) y x mod 2 == 1 entonces\nescribir doble(i)\nsi no\nescribir longitud([1, 2])\nfin si\nfin para\nfin", ["2", "2"], ["5"]],
    ["accents", "FUNCIÓN f()\nRETORNAR 1\nFIN FUNCIÓN\nINICIO\nESCRIBIR f()\nFIN", ["1"]],
    ["the drawn arrow", "INICIO\nx ← 3\nESCRIBIR x\nFIN", ["3"]],
    ["curly quotes", "INICIO\nESCRIBIR “hola”, \"!”\nFIN", ["hola!"]],
    ["tabs and trailing spaces", "INICIO  \n\tx <- 1\t\n\tESCRIBIR x   \nFIN\t", ["1"]],
    ["blank lines", "\n\nINICIO\n\nESCRIBIR 1\n\nFIN\n\n", ["1"]],
    ["comments", 'INICIO // empieza\n// nada\nESCRIBIR "a//b" // fin\nFIN', ["a//b"]],
    ["<> for different", "INICIO\nESCRIBIR 1 <> 2\nFIN", ["verdadero"]],
    ["< next to a negative number", "INICIO\nx <- 3\nESCRIBIR x <-5\nFIN", ["falso"]]
  ];
  it.each(cases)("%s", (_name, program, output, inputs) => {
    expect(run(program, inputs)).toEqual({ output });
  });

  it("keeps the case of names", () => {
    expect(main("Total <- 1\ntotal <- 2\nESCRIBIR Total, total")).toEqual({ output: ["12"] });
  });

  it("lets names look like words of the language in lower case", () => {
    expect(main("inicio <- 1\nfin <- 3\npara <- [7]\nvalor <- 2\nSI inicio < fin ENTONCES\nESCRIBIR para[1], valor\nFIN SI")).toEqual({
      output: ["72"]
    });
    expect(run("FUNCION mostrar(x)\nESCRIBIR x\nFIN FUNCION\nINICIO\nmostrar(4)\nFIN")).toEqual({ output: ["4"] });
  });

  it("treats the names of JavaScript as any other", () => {
    for (const name of ["__proto__", "constructor", "toString", "hasOwnProperty", "prototype"]) {
      const missing = `El nombre ${name} no está definido: guardá antes un valor o, si es un texto, escribilo entre comillas.`;
      expect(main(`ESCRIBIR ${name}`).error?.message).toBe(missing);
      expect(main(`ESCRIBIR ${name}()`).error?.message).toBe(`La función ${name} no existe.`);
      expect(main(`x <- [1]\nESCRIBIR x.${name}`).error?.message).toBe("Acá hace falta un objeto y llegó una lista.");
      expect(main(`${name} <- 1\nESCRIBIR ${name}`)).toEqual({ output: ["1"] });
      expect(main(`m <- MAPA()\nESCRIBIR TIENE(m, "${name}")\nPONER(m, "${name}", 2)\nESCRIBIR OBTENER(m, "${name}")`)).toEqual({
        output: ["falso", "2"]
      });
      expect(run(`${CLASS}\nINICIO\np <- NUEVO Perro("R")\nESCRIBIR p.${name}\nFIN`).error?.message).toBe(`Perro no tiene ${name}.`);
      expect(run(`${CLASS}\nINICIO\np <- NUEVO ${name}()\nFIN`).error?.message).toBe(`La clase ${name} no existe.`);
      expect(run(`TABLA t: ${name}\n1\nFIN TABLA\nMOSTRAR ${name} DE t`)).toEqual({ output: ["1"] });
    }
  });
});

describe("the notation", () => {
  it("reads numbers and texts", () => {
    expect(main('LEER a\nLEER b\nLEER c\nESCRIBIR a + 1, " ", b + 1, " ", c + 1', ["4", "2.5", "Ana"])).toEqual({
      output: ["5 3.5 Ana1"]
    });
  });

  it("reads into a position of a list", () => {
    expect(main("l <- [0, 0]\nPARA i <- 1 HASTA 2 HACER\nLEER l[i]\nFIN PARA\nESCRIBIR l", ["7", "Ana"])).toEqual({ output: ["[7, Ana]"] });
    expect(main("l <- [0]\nLEER l[2]", ["7"]).error).toEqual({ line: 3, message: "La posición 2 está fuera de rango: l tiene 1 elemento." });
    expect(main("LEER a, b", ["1", "2"]).error).toEqual({ line: 2, message: "LEER guarda un solo dato por vez." });
    expect(main("LEER", ["1"]).error).toEqual({ line: 2, message: "Falta el nombre donde LEER guarda el dato." });
    expect(main("LEER f()", ["1"]).error).toEqual({ line: 2, message: "Después de LEER va el nombre donde se guarda el dato." });
  });

  it("does not evaluate the second part when the first one decides", () => {
    expect(main("l <- [1]\ni <- 2\nSI i <= LONGITUD(l) Y l[i] > 0 ENTONCES\nFIN SI\nESCRIBIR i > 1 O l[i] > 0")).toEqual({
      output: ["verdadero"]
    });
  });

  it("prints decimals without the noise of the machine", () => {
    expect(main("ESCRIBIR 0.1 + 0.2\nESCRIBIR 10 / 4\nESCRIBIR 7 DIV 2, 7 MOD 2")).toEqual({ output: ["0.3", "2.5", "31"] });
  });

  it("runs tables, facts, single objects and formulas without help", () => {
    expect(run('TABLA t: nombre, nota\n"Ana", 8\n"Luz", 4\nFIN TABLA\nMOSTRAR nombre, nota DE t DONDE nota > 5')).toEqual({ output: ["Ana 8"] });
    expect(run("madre(Ana, Luz)\nmadre(Luz, Leo)\nabuela(X, Z) SI madre(X, Y) Y madre(Y, Z)\n¿abuela(Ana, X)?\n¿madre(Leo, Ana)?")).toEqual({
      output: ["X = Leo", "falso"]
    });
    expect(run("OBJETO caja\nsaldo <- 10\nACCION sumar(n)\nsaldo <- saldo + n\nFIN ACCION\nFIN OBJETO\nINICIO\ncaja.sumar(5)\nESCRIBIR caja.saldo\nFIN")).toEqual({
      output: ["15"]
    });
    expect(main("a <- 1\nSIEMPRE doble = a * 2\na <- 5\nESCRIBIR doble")).toEqual({ output: ["10"] });
  });

  it("runs the reactions of the given events", () => {
    const program = ["n <- 0", "CUANDO tocan comprar HACER", "n <- n + 1", "ESCRIBIR n", "FIN CUANDO"];
    expect(tracePseudocode(program, [], { events: ["tocan comprar", "tocan comprar"] }).output).toEqual(["1", "2"]);
  });

  it("counts the comparisons that were made", () => {
    expect(tracePseudocode(["INICIO", "ESCRIBIR 1 > 2 Y 3 > 2", "FIN"]).comparisons).toBe(1);
  });
});

describe("limits", () => {
  const endless = "El programa no termina: revisá la condición del MIENTRAS.";
  const deep = "Demasiadas llamadas una adentro de otra: a la recursión le falta el caso que la corta.";
  const long = "El texto pasa los 10.000 caracteres.";
  const big = "La lista pasa los 10.000 elementos.";
  const nested = "Hay demasiadas partes una adentro de otra en esta línea.";
  const slow = "El programa no termina a tiempo: da demasiados pasos.";
  const f = (body: string, start: string) => `FUNCION f(n)\n${body}\nFIN FUNCION\nINICIO\n${start}\nFIN`;
  const many = (count: number, line: (i: number) => string) => Array.from({ length: count }, (_, i) => line(i)).join("\n");

  const cases: [name: string, program: string, line: number, message: string][] = [
    ["an endless loop", "INICIO\ni <- 1\nMIENTRAS i > 0 HACER\ni <- i + 1\nFIN MIENTRAS\nFIN", 3, endless],
    ["an empty endless loop", "INICIO\nMIENTRAS verdadero HACER\nFIN MIENTRAS\nFIN", 2, endless],
    ["an endless loop around one that ends", "INICIO\nMIENTRAS verdadero HACER\ni <- 0\nMIENTRAS i < 9 HACER\ni <- i + 1\nFIN MIENTRAS\nFIN MIENTRAS\nFIN", 2, endless],
    ["an endless loop that prints", "INICIO\nMIENTRAS verdadero HACER\nESCRIBIR 1\nFIN MIENTRAS\nFIN", 2, "El programa muestra más de 500 líneas: revisá la condición del MIENTRAS."],
    ["an endless recursion", f("RETORNAR f(n + 1)", "ESCRIBIR f(1)"), 2, deep],
    ["a recursion that opens in two", f("SI n > 0 ENTONCES\nf(n - 1)\nf(n - 1)\nFIN SI", "f(60)"), 3, slow],
    ["a formula of itself", "INICIO\na <- 1\nSIEMPRE a = a + 1\nFIN", 3, deep],
    ["a text that doubles", 'INICIO\nt <- "a"\nMIENTRAS verdadero HACER\nt <- t + t\nFIN MIENTRAS\nFIN', 4, long],
    ["a line that prints a text many times", `INICIO\nt <- "${"a".repeat(3000)}"\nESCRIBIR t, t, t, t\nFIN`, 3, long],
    ["a list that grows", "INICIO\nl <- []\nMIENTRAS verdadero HACER\nAGREGAR(l, 1)\nFIN MIENTRAS\nFIN", 4, big],
    ["a vector too big", "INICIO\nv <- VECTOR(1000000000)\nFIN", 2, big],
    ["many big vectors", "INICIO\nl <- []\nMIENTRAS verdadero HACER\nAGREGAR(l, VECTOR(10000))\nFIN MIENTRAS\nFIN", 3, endless],
    ["many long texts", `INICIO\nl <- []\nt <- "${"a".repeat(7000)}"\nMIENTRAS verdadero HACER\nSI t + LONGITUD(l) == t ENTONCES\nFIN SI\nAGREGAR(l, t + LONGITUD(l))\nFIN MIENTRAS\nFIN`, 4, endless],
    ["a list inside itself", "INICIO\nl <- []\nAGREGAR(l, l)\nESCRIBIR l\nFIN", 4, "La lista tiene demasiadas listas adentro para mostrarla."],
    ["a list that doubles inside", `INICIO\nl <- [1]\n${many(30, () => "l <- [l, l]")}\nESCRIBIR l\nFIN`, 33, long],
    ["nested loops", `INICIO\n${many(8, (i) => `PARA v${i} <- 1 HASTA 100000 HACER`)}\nx <- 1\n${many(8, () => "FIN PARA")}\nFIN`, 10, slow],
    ["a very long line in a loop", `INICIO\nMIENTRAS verdadero HACER\nx <- 1${" + 1".repeat(1900)}\nFIN MIENTRAS\nFIN`, 2, endless],
    ["parentheses very deep", `INICIO\nx <- ${"(".repeat(3000)}1${")".repeat(3000)}\nFIN`, 2, nested],
    ["NO very deep", `INICIO\nx <- ${"NO ".repeat(2000)}verdadero\nFIN`, 2, nested],
    ["a queue used as a wheel", "INICIO\nc <- COLA()\nPARA i <- 1 HASTA 10000 HACER\nENCOLAR(c, i)\nFIN PARA\nMIENTRAS verdadero HACER\nENCOLAR(c, DESENCOLAR(c))\nFIN MIENTRAS\nFIN", 6, endless],
    ["facts that multiply", `${many(100, (i) => `p(A${i}, B${i})`)}\nq(A, E) SI p(A, B) Y p(C, D) Y p(E, F) Y p(G, H)\n¿q(X, Y)?`, 101, slow],
    ["too many lines of program", `INICIO\n${many(200, () => "x <- 1")}\nFIN`, 201, "El programa pasa las 200 líneas."],
    ["too many characters of program", `INICIO\nESCRIBIR "${"a".repeat(8000)}"\nFIN`, 2, "El programa pasa los 8.000 caracteres."],
    ["a number too big", "INICIO\nn <- 10\nMIENTRAS verdadero HACER\nn <- n * n\nFIN MIENTRAS\nFIN", 4, "El número es demasiado grande."]
  ];
  it.each(cases)("%s", (_name, program, line, message) => {
    // With a clock that is stopped, a busy computer does not cut it before its counts.
    expect(tracePseudocode(program.split("\n"), [], { now: () => 0 }).error).toEqual({ line, message });
    const times = effort(() => run(program), 60);
    if (process.env.TIMES) console.log(`${times.toFixed(1)} times ${_name}`);
    expect(times).toBeLessThan(60);
  });

  it("stops an endless recursion that also opens many blocks and lists", () => {
    const { error } = run(f(`${many(90, () => "SI verdadero ENTONCES")}\nx <- ${"[".repeat(45)}f(n)${"]".repeat(45)}\n${many(90, () => "FIN SI")}`, "f(1)"));
    // The line is one of the function, the one where there was no room for more.
    expect(error).toEqual({ line: expect.any(Number), message: deep });
    expect(error!.line).toBeLessThanOrEqual(92);
  });

  it("reads lines made to choke regular expressions in no time", () => {
    const killers = ["a".repeat(7900), " ".repeat(7900), `x${" ".repeat(7900)}y`, "SI ".repeat(2600), '"'.repeat(7899), "(a,".repeat(2600), "a.".repeat(3900), "a[".repeat(3900), "1".repeat(7900), "¿".repeat(7900), "-".repeat(7900), "FIN ".repeat(1900), "x <- 1 -".repeat(980)];
    for (const killer of killers) {
      expect(main(killer).error?.line).toBe(killer.trim() ? 2 : undefined);
      expect(effort(() => run(killer), 15), killer.slice(0, 9)).toBeLessThan(15);
    }
  });

  it("allows what is just under the limits", () => {
    expect(run(f("SI n == 0 ENTONCES\nRETORNAR 0\nFIN SI\nRETORNAR 1 + f(n - 1)", "ESCRIBIR f(199)"))).toEqual({ output: ["199"] });
    const inBlocks = f("SI n > 0 ENTONCES\nSI n > 0 ENTONCES\nSI n > 0 ENTONCES\nRETORNAR 1 + f(n - 1)\nFIN SI\nFIN SI\nFIN SI\nRETORNAR 0", "ESCRIBIR f(199)");
    expect(run(inBlocks)).toEqual({ output: ["199"] });
    expect(main("PARA i <- 1 HASTA 500 HACER\nESCRIBIR i\nFIN PARA").output).toHaveLength(500);
    expect(main("l <- VECTOR(10000)\nESCRIBIR LONGITUD(l)")).toEqual({ output: ["10000"] });
    expect(main("s <- 0\nPARA i <- 1 HASTA 49000 HACER\ns <- s + i MOD 7\nFIN PARA\nESCRIBIR s")).toEqual({ output: ["147000"] });
  });
});
