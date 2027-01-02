import { describe, expect, it } from "vitest";
import { helpFor, openProgram, tracePseudocode, type WindowEvent } from "../src/index.js";
import { effort } from "./effort.js";

const START = `IMPORTAR pantalla
v <- NUEVO pantalla.Ventana("V")
b <- NUEVO pantalla.Boton("B")
c <- NUEVO pantalla.Campo("C")
v.agregar(b)
v.agregar(c)
v.abrir()`;
/** The first line after the window. */
const NEXT = 8;
const device = { now: () => new Date(0), random: () => 0, size: () => undefined, position: () => undefined };
const raw = (text: string) => openProgram(text.split("\n"), device);
const open = (lines: string) => raw(`${START}\n${lines}`);
const touch: WindowEvent = { type: "touch", piece: "b", x: 1, y: 2 };
const main = (lines: string) => {
  const { output, error, code } = tracePseudocode(["INICIO", ...lines.split("\n"), "FIN"]);
  return error ? { code, ...error } : output;
};

describe("a JSON has only data, also through its lists", () => {
  const wrong = (what: string) => `Esta lista está adentro de un JSON, donde van datos, y acá llegó ${what}.`;

  it.each([
    ["AGREGAR(l, b)", "un Boton"],
    ["l[1] <- b", "un Boton"],
    ["j.a[1] <- b", "un Boton"],
    ["INSERTAR(l, 1, b)", "un Boton"],
    ["AGREGAR(l[2], b)", "un Boton"],
    ["AGREGAR(l, [3, b])", "un Boton"],
    ["AGREGAR(l, (x) -> x)", "una función"]
  ])("%s", (line, what) => {
    expect(open(`l <- [1, [2]]\nj <- { "a": l }\n${line}`).error).toEqual({ line: NEXT + 2, code: "json-not-data", message: wrong(what) });
  });

  it("follows the lists that are added later, and leaves the other ones alone", () => {
    expect(open("l <- []\nj <- { \"a\": l }\nm <- []\nAGREGAR(l, m)\nAGREGAR(m, b)").error).toMatchObject({ line: NEXT + 4, message: wrong("un Boton") });
    expect(open("l <- []\nAGREGAR(l, b)\nj <- {}\nj.a <- [1]\nAGREGAR(j.a, 2)\nl[1] <- b\nESCRIBIR j").output).toEqual(['{ "a": [1, 2] }']);
  });
});

describe("only the axis that was given leaves the order", () => {
  it.each([
    ["p <- NUEVO pantalla.Boton(\"S\")\np.x <- 100", { x: 100 }],
    ['p <- NUEVO pantalla.Boton({ "texto": "S", "y": 30 })', { y: 30 }],
    ['p <- NUEVO pantalla.Boton({ "x": 100, "y": 30 })', { x: 100, y: 30 }]
  ])("%s", (lines, place) => {
    const session = raw(`IMPORTAR pantalla\nv <- NUEVO pantalla.Ventana("V")\n${lines}\nv.agregar(p)\nv.abrir()`);
    const { x, y } = session.view.pieces[0]!;
    expect(JSON.parse(JSON.stringify({ x, y }))).toEqual(place);
  });

  it("reads the other one from the device", () => {
    const session = openProgram(`${START}\nb.x <- 5\nESCRIBIR b.x, ",", b.y`.split("\n"), { ...device, position: () => ({ x: 20, y: 80 }) });
    expect(session.output).toEqual(["5,80"]);
  });
});

describe("registering what a function gives", () => {
  const called = { line: NEXT + 3, code: "listener-called", message: "g() llama a la función en este momento: en cuando va su nombre solo, g." };

  it.each(['FUNCION g(e)\nESCRIBIR 1\nFIN FUNCION\nb.cuando("tocar", g(evento))', 'FUNCION g()\nESCRIBIR 1\nFIN FUNCION\nb.cuando("tocar", g())', 'FUNCION g(a, b)\nRETORNAR a + 1\nFIN FUNCION\nb.cuando("tocar", g(1, 2))'])(
    "is not registering it: %s",
    (lines) => {
      const session = open(lines);
      expect(session.error).toEqual(called);
      expect(session.output).toEqual([]);
    }
  );

  it("takes a function that makes functions", () => {
    const session = open('FUNCION g(n)\nRETORNAR (e) -> n\nFIN FUNCION\nb.cuando("tocar", g(1))');
    expect(session.send(touch).error).toBeUndefined();
  });
});

describe("a name of outside in a function that does not say USA", () => {
  const outside = (name: string) => `${name} está afuera de esta función, y la función no dice que lo usa.`;

  it("says so even when it has no value yet", () => {
    expect(tracePseudocode("FUNCION f()\nRETORNAR n\nFIN FUNCION\nINICIO\nx <- f()\nn <- 1\nFIN".split("\n"))).toMatchObject({
      code: "name-outside",
      error: { line: 2, message: outside("n") }
    });
    expect(tracePseudocode("FUNCION f()\nPARA CADA x EN l HACER\nFIN PARA\nFIN FUNCION\nINICIO\nf()\nl <- []\nFIN".split("\n")).error?.message).toBe(outside("l"));
  });

  it("keeps the other messages", () => {
    const run = (lines: string) => tracePseudocode(lines.split("\n")).error?.message;
    expect(run("FUNCION f()\nRETORNAR n\nFIN FUNCION\nINICIO\nx <- f()\nFIN")).toBe("El nombre n no está definido: guardá un valor antes de usarlo.");
    expect(run("FUNCION f() USA n\nRETORNAR n\nFIN FUNCION\nINICIO\nx <- f()\nn <- 1\nFIN")).toBe("El nombre n no está definido: guardá un valor antes de usarlo.");
  });
});

describe("work that is done once", () => {
  it("looks at a name without running its SIEMPRE", () => {
    for (const use of ["reloj.hora", "json.hora"]) {
      const name = use.split(".")[0];
      const program = `FUNCION f()\nESCRIBIR "f"\nRETORNAR { "hora": 9 }\nFIN FUNCION\nINICIO\nSIEMPRE ${name} = f()\nESCRIBIR ${use}\nFIN`;
      expect(tracePseudocode(program.split("\n")).output).toEqual(["f", "f", "9"]);
    }
  });

  it("does not fold a key that is too long to be one", () => {
    const session = open('v.cuando("tecla", (e) -> 1)');
    const key = "é".repeat(1_000);
    let folded = false;
    const normalize = String.prototype.normalize;
    String.prototype.normalize = function (...args) {
      folded ||= this.length === 1_000;
      return normalize.apply(this, args as [string]);
    };
    try {
      session.send({ type: "key", key });
    } finally {
      String.prototype.normalize = normalize;
    }
    expect([folded, session.happened]).toEqual([false, []]);
  });

  it("reads each line of brackets that nothing closes a few times, however many there are", () => {
    // What is read is counted, and not its time: a busy computer takes longer.
    const reads = (amount: number) => {
      let count = 0;
      const lines = new Proxy(Array<string>(amount).fill("saludar([1, 2"), {
        get(all, name, receiver) {
          if (typeof name === "string" && /^\d+$/.test(name)) count += 1;
          return Reflect.get(all, name, receiver) as unknown;
        }
      });
      expect(tracePseudocode(lines, [], { fragment: true }).code).toBe("bracket-unclosed");
      return count;
    };
    expect(reads(200)).toBeLessThan(200 * 6);
  });

  it("keeps what each line says when a list before them is not closed", () => {
    expect(main("l <- [1,\n[2,\n3],\nESCRIBIR 1")).toMatchObject({ line: 2, code: "bracket-unclosed" });
    expect(main("[1,\n2\n]\nESCRIBIR 1")).toMatchObject({ line: 2, code: "line-start-sign" });
  });
});

describe("an event that asks for a lot", () => {
  const loop = (line: string, before = "") => `h <- NUEVO pantalla.Lienzo("H")\nl <- []\n${before}FUNCION f(e) USA h, l\nMIENTRAS verdadero HACER\n${line}\nFIN MIENTRAS\nFIN FUNCION\nb.cuando("tocar", f)`;
  const MOST = 30;

  it.each([
    ["lines in the last colour", loop('h.linea(1, 2, 3, 4, "blanco")')],
    ["pieces", loop('p <- NUEVO pantalla.Boton({ "texto": "a", "color": "blanco", "x": 1, "y": 2 })')],
    ["a JSON with a list of 9,999 lists", loop('j <- { "a": l }', "PARA i <- 1 HASTA 9999 HACER\nAGREGAR(l, [])\nFIN PARA\n")],
    ["a list that is kept more and more", loop("AGREGAR(l, VECTOR(10000))")]
  ])("ends with little work: %s", (name, lines) => {
    const sessions = Array.from({ length: 5 }, () => open(lines));
    const times = effort(() => expect(sessions.pop()!.send(touch).error).toBeDefined(), MOST);
    if (process.env.TIMES) console.log(`${times.toFixed(1)} times ${name}`);
    expect(times).toBeLessThan(MOST);
  });
});

describe("words that only look like IMPORTAR", () => {
  it.each(["Importe", "importa", "exportar"])("%s alone is not that", (word) => {
    expect(tracePseudocode([word], [], { fragment: true }).error?.message).toBe(`No conozco la instrucción "${word}".`);
  });

  it("is still suggested before a module", () => {
    expect(tracePseudocode(["Importa azar"], [], { fragment: true }).error?.message).toBe('No conozco la instrucción "Importa". ¿Quisiste escribir IMPORTAR?');
  });

  it("does not take one sign for two", () => {
    expect(tracePseudocode(["-"], [], { fragment: true }).error?.message).toBe('Una línea no puede empezar con "-".');
  });
});

describe("a host that changes what it was given", () => {
  it("does not change the session", () => {
    const session = open('b.color <- "rojo"');
    session.view.title = "otro";
    session.view.pieces[0]!.text = "otro";
    session.view.pieces.pop();
    session.send(touch).view.pieces.length = 0;
    expect(session.view).toMatchObject({ title: "V", pieces: [{ text: "B" }, { text: "C" }] });
  });
});

describe("never in silence", () => {
  it.each([
    ['x <- c == "Ana"', "c es un Campo, no un texto."],
    ['x <- "Ana" != c', "c es un Campo, no un texto."],
    ["x <- c == 3", "c es un Campo, no un número."],
    ["x <- 3 == b", "b es un Boton, no un número."]
  ])("%s", (line, message) => expect(open(line).error).toEqual({ line: NEXT, code: "object-as-text", message }));

  it("compares a piece with another one and with NADA", () => {
    expect(open("ESCRIBIR b == b, b == c, b == NADA, NADA != c").output).toEqual(["verdaderofalsofalsoverdadero"]);
  });

  it("stops a text over a piece that is in a window that is not open yet", () => {
    const own = 'IMPORTAR pantalla\nv <- NUEVO pantalla.Ventana("V")\naviso <- NUEVO pantalla.Texto("a")\n';
    expect(raw(`${own}v.agregar(aviso)\naviso <- "Hola"\nv.abrir()`).error).toEqual({
      line: 5,
      code: "piece-replaced",
      message: "aviso es un Texto de la ventana: esto lo reemplazaba por un texto."
    });
    expect(raw(`${own}aviso <- "Hola"\nv.abrir()`).error).toBeUndefined();
  });

  it("says one thing of a piece that listens and is in no window", () => {
    const session = open('p <- NUEVO pantalla.Boton("p")\np.cuando("tocar", (e) -> 1)\np.cuando("acercar", (e) -> 1)');
    expect(session.warnings.map(({ line, code }) => [line, code])).toEqual([[NEXT + 1, "listener-outside"]]);
  });
});

describe("the helps of this round", () => {
  it.each([
    ["endless-loop", "También puede ser que termine, pero después de demasiadas vueltas."],
    ["class-line", "Una ACCION es de una clase: si no es de ninguna, se escribe FUNCION."],
    ["member-read-only", "Lo que trae un módulo tampoco se cambia: guardá el resultado en una variable tuya."],
    ["json-not-data", "textos, números, listas, verdadero, falso, NADA y otros JSON."],
    ["json-not-data", "los datos que te sirvan, como su texto o su color."],
    ["class-unknown", "Si el molde no está en el programa"],
    ["name-unknown", "Si es una función, tiene que estar escrita con FUNCION."],
    ["data-count", "Si vino con el lenguaje o con un módulo, el mensaje dice cuántos recibe."],
    ["uses-unknown", "pide permiso para leer y cambiar variables"],
    ["when-in-window", "registrarla, es decir, dejarla anotada"],
    ["listener-called", "registrarla, es decir, dejarla anotada"],
    ["until-missing", "en qué número termina"],
    ["module-not-imported", "INICIO"],
    ["wrong-type", "Con un texto, + no suma"],
    ["window-in-window", "Una ventana es el lugar donde van las piezas, no una pieza. Para mostrar otra, abrila con abrir()."]
  ] as const)("%s: %s", (code, text) => {
    const { why, how } = helpFor(code);
    expect(`${why} ${how}`).toContain(text);
  });
});
