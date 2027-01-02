import { describe, expect, it } from "vitest";
import {
  Answer,
  checkScenes,
  ClientExercise,
  Exercise,
  gotSentence,
  LessonCard,
  openScene,
  ProgramFailure,
  stepSentence,
  type Scene,
  type SceneStep
} from "../src/index.js";
import { ALFAJORES, change, FLORERO, TIMIDO } from "./windowExercises.js";

const touch = (piece: string): SceneStep => ({ send: { type: "touch", piece, x: 5, y: 5 } });
const second: SceneStep = { send: { type: "second" } };
/** A window with one piece of each kind and something after it. */
const WINDOW = `IMPORTAR pantalla
IMPORTAR reloj
IMPORTAR azar
ventana <- NUEVO pantalla.Ventana("Mía")
aviso <- NUEVO pantalla.Texto("Hola")
boton <- NUEVO pantalla.Boton("Dale")
campo <- NUEVO pantalla.Campo("Tu nombre")
hoja <- NUEVO pantalla.Lienzo("Hoja")
ventana.agregar(aviso)
ventana.agregar(boton)
ventana.agregar(campo)
ventana.agregar(hoja)
ventana.abrir()`;
const check = (text: string, steps: SceneStep[], other: Partial<Scene> = {}) =>
  checkScenes(`${WINDOW}\n${text}`.split("\n"), { scenes: [{ steps, ...other }] });
/** Shows something each time that the event happens. */
const on = (who: string, event: string, what: string, uses = "aviso") =>
  `FUNCION f(evento) USA ${uses}\naviso.texto <- ${what}\nFIN FUNCION\n${who}.cuando("${event}", f)`;

describe("the three examples", () => {
  it.each([ALFAJORES, FLORERO, TIMIDO])("$id: the solution is right", (exercise) => {
    expect(checkScenes(exercise.solution, exercise)).toBeUndefined();
    expect(Exercise.parse(exercise)).toEqual(exercise);
  });

  const steps = ALFAJORES.scenes[0]!.steps;
  it("tells the error of a function without USA and the event it happened with", () => {
    expect(checkScenes(change(ALFAJORES.solution, " USA quedan, aviso", ""), ALFAJORES)).toEqual({
      line: 9,
      message: expect.stringMatching(/quedan está afuera de esta función/),
      event: { type: "touch", piece: "comer", x: 5, y: 5 }
    });
  });

  it("tells what was seen when nothing is registered", () => {
    expect(checkScenes(change(ALFAJORES.solution, 'comer.cuando("tocar", morder)', ""), ALFAJORES)).toEqual({
      scene: 1,
      step: 3,
      steps: steps.slice(0, 3),
      expected: { aviso: { text: "Quedan 1. Te vi." } },
      got: { aviso: { text: "Quedan 2" } }
    });
  });

  it("tells a number that is out by one", () => {
    expect(checkScenes(change(ALFAJORES.solution, "quedan - 1", "quedan - 2"), ALFAJORES)).toMatchObject({
      step: 3,
      got: { aviso: { text: "Quedan 0. Te vi." } }
    });
  });

  it("tells an error of the event with the event", () => {
    expect(checkScenes(change(FLORERO.solution, "evento.pieza", "evento.texto"), FLORERO)).toEqual({
      line: 10,
      message: expect.stringMatching(/no trae texto/),
      event: { type: "touch", piece: "perro", x: 5, y: 5 }
    });
  });

  it("tells that nothing was opened, without an event", () => {
    for (const { solution, scenes } of [ALFAJORES, FLORERO, TIMIDO]) {
      const failure = checkScenes(change(solution, "ventana.abrir()", ""), { scenes });
      expect(failure).toEqual({ line: expect.any(Number), message: expect.stringMatching(/nunca se abrió/) });
    }
    expect(checkScenes(["INICIO", "FIN"], TIMIDO)).toMatchObject({ message: expect.stringMatching(/no abre una ventana/) });
  });

  it("tells where the button that does not run away is", () => {
    const still = checkScenes(change(TIMIDO.solution, 'timido.cuando("acercar", escapar)', ""), TIMIDO);
    expect(still).toMatchObject({ step: 2, expected: { timido: { x: 115, y: 310 } }, got: { timido: { x: 16, y: 16 } } });
    const other = checkScenes(change(TIMIDO.solution, "- 60", "- 62"), TIMIDO);
    expect(other).toMatchObject({ expected: { timido: { y: 310 } }, got: { timido: { y: 309 } } });
  });
});

describe("what can be sent", () => {
  it.each<[string, SceneStep, string]>([
    [on("boton", "tocar", "evento"), touch("boton"), '{ "pieza": "boton", "x": 5, "y": 5 }'],
    [on("hoja", "arrastrar", "evento.x"), { send: { type: "drag", piece: "hoja", x: 7, y: 1 } }, "7"],
    [on("campo", "escribir", "evento.valor + 1"), { send: { type: "write", piece: "campo", value: "4" } }, "5"],
    [on("ventana", "tecla", "evento.tecla"), { send: { type: "key", key: "enter" } }, "enter"],
    [on("ventana", "segundo", "evento.segundos"), second, "1"],
    [on("ventana", "redimensionar", "evento.ancho + ventana.alto", "aviso, ventana"), { send: { type: "resize", width: 500, height: 70 } }, "570"],
    [on("ventana", "tocar", "evento.pieza"), touch("@window"), "ventana"],
    [on("boton", "tocar", '"sí"'), touch("boton:Dale"), "sí"]
  ])("%#", (program, step, text) => {
    expect(check(program, [step, { see: { aviso: { text } } }])).toBeUndefined();
  });

  it("does not send what nobody could do", () => {
    const [gone, hidden] = ["ventana.quitar(boton)", "boton.visible <- FALSO"];
    const expected = { boton: { visible: true } };
    expect(check(gone, [touch("boton")])).toMatchObject({ step: 1, expected, got: {} });
    expect(check(hidden, [touch("boton")])).toMatchObject({ step: 1, expected, got: { boton: { visible: false } } });
    const write: SceneStep = { send: { type: "write", piece: "boton", value: "a" } };
    expect(check("", [write])).toMatchObject({ expected: { boton: { type: "campo" } }, got: { boton: { type: "boton" } } });
    const closed = { expected: { "@window": { open: true } }, got: { "@window": { open: false } } };
    for (const step of [second, touch("boton")]) expect(check("ventana.cerrar()", [step])).toMatchObject(closed);
  });
});

describe("what can be seen", () => {
  const PAINT = `aviso.color <- "Rojo"
campo.valor <- "Ana  "
boton.visible <- FALSO
hoja.punto(1, 1, "rojo")
hoja.linea(1, 1, 2, 2, "azul")
hoja.mover(10, 20.5)
ESCRIBIR "uno "
ESCRIBIR 2`;

  it("compares only what is asked, and spaces at the ends do not count", () => {
    const see = {
      aviso: { text: "Hola ", color: "rojo" as const, visible: true, x: 16, y: 16 },
      campo: { value: "Ana", text: "Tu nombre" },
      boton: { visible: false },
      nadie: { visible: false },
      hoja: { marks: 2, x: 10, y: 20.5 },
      "texto:Hola": { color: "rojo" as const },
      "@window": { title: "Mía", open: true, output: ["uno", "2"] }
    };
    expect(check(PAINT, [{ see }])).toBeUndefined();
  });

  it.each<[Record<string, object>, Record<string, object>]>([
    [{ aviso: { text: "hola" } }, { aviso: { text: "Hola" } }],
    [{ aviso: { color: "azul" } }, { aviso: { color: "rojo" } }],
    [{ campo: { color: "azul" } }, { campo: {} }],
    [{ campo: { value: "Eva", text: "Tu nombre" } }, { campo: { value: "Ana  " } }],
    [{ aviso: { visible: false } }, { aviso: { visible: true } }],
    [{ hoja: { marks: 1 } }, { hoja: { marks: 2 } }],
    [{ otro: { text: "Hola" } }, {}],
    [{ "boton:Hola": { visible: true } }, {}],
    [{ "@window": { title: "Tuya" } }, { "@window": { title: "Mía" } }],
    [{ "@window": { open: false } }, { "@window": { open: true } }],
    [{ "@window": { output: ["uno"] } }, { "@window": { output: ["uno ", "2"] } }]
  ])("tells the first thing that is not so: %j", (asked, got) => {
    const [ref] = Object.keys(asked);
    const failure = check(PAINT, [{ see: { aviso: { text: "Hola" } } }, { see: asked }]);
    expect(failure).toMatchObject({ scene: 1, step: 2, got });
    expect(Object.keys((failure as { expected: object }).expected)).toEqual([ref]);
  });

  it("does not take as seen a piece that is hidden or a window that is closed", () => {
    expect(check(PAINT, [{ see: { boton: { text: "Dale" } } }])).toMatchObject({
      expected: { boton: { visible: true } },
      got: { boton: { visible: false } }
    });
    for (const see of [{ aviso: { text: "Hola" } }, { "@window": { title: "Mía" } }]) {
      expect(check("ventana.cerrar()", [{ see }])).toMatchObject({ expected: { "@window": { open: true } } });
    }
    expect(check("ventana.cerrar()", [{ see: { "@window": { open: false } } }])).toBeUndefined();
  });
});

describe("where the marks are", () => {
  const paint = (text: string, hoja: object) => check(text, [{ see: { hoja } }]);
  const DOT = 'hoja.punto(100, 50, "azul")';

  it("takes a mark that is near enough, also in the middle of a line", () => {
    expect(paint(DOT, { marksAt: [{ x: 100, y: 50 }] })).toBeUndefined();
    expect(paint(DOT, { marksAt: [{ x: 103, y: 54 }] })).toBeUndefined();
    expect(paint(DOT, { marksAt: [{ x: 100, y: 62, within: 12 }] })).toBeUndefined();
    expect(paint('hoja.linea(0, 0, 100, 100, "azul")', { marks: 1, marksAt: [{ x: 50, y: 50 }, { x: 101, y: 101 }] })).toBeUndefined();
  });

  it.each<[string, object[], object[]]>([
    ["a dot a little further", [{ x: 104, y: 54 }], [{ x: 100, y: 50 }]],
    ["a smaller tolerance", [{ x: 102, y: 50, within: 1 }], [{ x: 100, y: 50 }]],
    ["one of two places", [{ x: 100, y: 50 }, { x: 228, y: 50 }], [{ x: 100, y: 50 }, { x: 100, y: 50 }]]
  ])("refuses %s and tells the nearest one", (_name, asked, got) => {
    expect(paint(DOT, { marks: 1, marksAt: asked })).toMatchObject({ expected: { hoja: { marksAt: asked } }, got: { hoja: { marksAt: got } } });
  });

  it("refuses what is past the end of a line, an empty canvas and a piece that is not one", () => {
    expect(paint('hoja.linea(0, 0, 100, 0, "azul")', { marksAt: [{ x: 120, y: 0 }] })).toMatchObject({ got: { hoja: { marksAt: [{ x: 100, y: 0 }] } } });
    expect(paint("", { marksAt: [{ x: 1, y: 1 }] })).toMatchObject({ got: { hoja: { marksAt: [] } } });
    expect(check("", [{ see: { aviso: { marksAt: [{ x: 1, y: 1 }] } } }])).toMatchObject({ step: 1, got: { aviso: {} } });
  });
});

describe("the device", () => {
  const all = 'reloj.dia() + "/" + reloj.mes() + " " + reloj.hora() + ":" + reloj.minuto() + ":" + reloj.segundo()';

  it("is fixed, and its clock goes on with each second", () => {
    const program = on("ventana", "segundo", all);
    expect(check(`${program}\naviso.texto <- ${all}`, [{ see: { aviso: { text: "5/1 10:30:0" } } }, second, { see: { aviso: { text: "5/1 10:30:1" } } }])).toBeUndefined();
    const sizes = 'ventana.ancho + " " + ventana.alto + " " + boton.ancho + " " + boton.alto + " " + boton.x + " " + boton.y + " " + hoja.ancho';
    expect(
      check(on("boton", "tocar", sizes, "aviso, ventana, boton, hoja"), [touch("boton"), { see: { aviso: { text: "360 600 120 48 16 80 328" } } }])
    ).toBeUndefined();
  });

  it("can have another clock, chance and size in a scene", () => {
    const program = `${on("boton", "tocar", "azar.entre(1, 10)")}\naviso.texto <- reloj.hora() + " " + ventana.ancho`;
    const see = (text: string): SceneStep => ({ see: { aviso: { text } } });
    const steps = [see("23 200"), touch("boton"), see("1"), touch("boton"), see("10"), touch("boton"), see("1")];
    expect(check(program, steps, { clock: "2026-03-08 23:59:59", chance: [0, 0.99], size: { width: 200, height: 300 } })).toBeUndefined();
  });
});

describe("the scenes of an exercise", () => {
  const later = { steps: [touch("comer"), { see: { aviso: { text: "Quedan 1. Te vi." } } }] };

  it("run each one from the beginning and tell which one fails", () => {
    const scenes = [...ALFAJORES.scenes, later];
    expect(checkScenes(ALFAJORES.solution, { scenes })).toBeUndefined();
    const fixed = change(ALFAJORES.solution, '"Quedan " + quedan + ". Te vi."', '"Quedan 1. Te vi."');
    expect(checkScenes(fixed, { scenes: [later, ...ALFAJORES.scenes] })).toMatchObject({ scene: 2, step: 5 });
  });

  it("look at the words after everything is right", () => {
    expect(checkScenes(ALFAJORES.solution, { ...ALFAJORES, mustUse: ["USA", "PARA"] })).toEqual({ missing: "PARA" });
    expect(checkScenes(ALFAJORES.solution, { ...ALFAJORES, mustUse: ["FUNCION"], avoid: ["funcion"] })).toEqual({ forbidden: "funcion" });
    expect(checkScenes(ALFAJORES.starter, { ...ALFAJORES, mustUse: ["PARA"] })).toMatchObject({ step: 3 });
  });

  it("share the time of one run", () => {
    const slow = change(ALFAJORES.solution, "  quedan <- quedan - 1", "  quedan <- quedan - 1\n  PARA i <- 1 HASTA 5000 HACER\n  FIN PARA");
    const scenes = Array(5).fill(ALFAJORES.scenes[0]);
    const clock = (each: number) => {
      let now = 0;
      return () => (now += each);
    };
    expect(checkScenes(slow, { scenes }, clock(0))).toBeUndefined();
    expect(checkScenes(slow, { scenes: scenes.slice(0, 1) }, clock(10))).toBeUndefined();
    expect(checkScenes(slow, { scenes }, clock(10))).toMatchObject({ message: expect.stringMatching(/no termina/) });
  });

  it("can be played step by step by a screen", () => {
    const played = openScene(ALFAJORES.solution, ALFAJORES.scenes[0]!);
    expect(ALFAJORES.scenes[0]!.steps.map((step) => played.play(step))).toEqual(Array(5).fill(undefined));
    expect(played.session.view.pieces[0]).toMatchObject({ text: "Quedan 0. Te vi." });
  });
});

describe("the sentences", () => {
  const { view } = openScene(ALFAJORES.solution, ALFAJORES.scenes[0]!).session;

  it.each<[SceneStep, string]>([
    [touch("comer"), "Tocá comer."],
    [touch("boton:Gato"), "Tocá el botón «Gato»."],
    [touch("@window"), "Tocá la ventana."],
    [{ send: { type: "near", piece: "timido", x: 1, y: 1 } }, "Acercate a timido."],
    [{ send: { type: "near", piece: "boton:Acá", x: 1, y: 1 } }, "Acercate al botón «Acá»."],
    [{ send: { type: "drag", piece: "hoja", x: 7, y: 9 } }, "Arrastrá en hoja, en x 7, y 9."],
    [{ send: { type: "write", piece: "nombre", value: "Ana" } }, "Escribí «Ana» en nombre."],
    [{ send: { type: "write", piece: "campo:Edad", value: "" } }, "Borrá lo escrito en el campo «Edad»."],
    [{ send: { type: "key", key: "flecha_arriba" } }, "Apretá la tecla flecha arriba."],
    [second, "Pasa un segundo."],
    [{ send: { type: "resize", width: 300, height: 500 } }, "La ventana pasa a medir 300 por 500."],
    [{ see: { aviso: { text: "Quedan 1. Te vi." } } }, "aviso tiene que decir «Quedan 1. Te vi.»"],
    [{ see: { aviso: { text: "", color: "rojo", visible: true } } }, "aviso tiene que quedar sin texto, ser de color rojo y verse"],
    [{ see: { a: { visible: false }, b: { value: "7" } } }, "a no tiene que verse; b tiene que tener escrito «7»"],
    [{ see: { a: { x: 1, y: 2 }, b: { y: 3, marks: 1 } } }, "a tiene que estar en x 1, y 2; b tiene que estar en y 3 y tener 1 trazo"],
    [{ see: { a: { marks: 2, marksAt: [{ x: 1, y: 2 }, { x: 8, y: 2, within: 9 }] } } }, "a tiene que tener 2 trazos y tener un trazo cerca, en x 1, y 2 y en x 8, y 2"],
    [{ see: { "texto:Hola": { type: "texto", marks: 2 } } }, "El texto «Hola» tiene que ser un texto y tener 2 trazos"],
    [{ see: { "@window": { title: "Mía", open: true } } }, "La ventana tiene que llamarse «Mía» y estar abierta"],
    [{ see: { "@window": { open: false, output: ["a", "b"] } } }, "La ventana tiene que estar cerrada; ESCRIBIR tiene que mostrar «a», «b»"],
    [{ see: { "@window": { output: [] } } }, "ESCRIBIR no tiene que mostrar nada"]
  ])("of a step: %j", (step, sentence) => {
    expect(stepSentence(step)).toBe(sentence);
  });

  it("say what the piece says when its name is not enough", () => {
    expect(stepSentence(touch("comer"), view)).toBe("Tocá comer, el botón «Comer uno».");
    expect(stepSentence(touch("aviso"), view)).toBe("Tocá aviso, el texto «Quedan 2».");
    const cat = openScene(FLORERO.solution, FLORERO.scenes[0]!).session.view;
    expect(stepSentence(touch("gato"), cat)).toBe("Tocá gato.");
  });

  it.each<[SceneStep, object, string]>([
    [{ see: { a: { text: "x" } } }, { a: { text: "y" } }, "a dice «y»"],
    [{ see: { a: { text: "x" } } }, { a: { text: "" } }, "a no dice nada"],
    [{ see: { a: { text: "x" } } }, {}, "a no está en la ventana"],
    [{ see: { a: { color: "rojo", x: 1 } } }, { a: { x: 2 } }, "a no tiene color y está en x 2"],
    [{ see: { a: { color: "rojo", value: "1" } } }, { a: { color: "azul" } }, "a no tiene nada escrito y es de color azul"],
    [{ see: { a: { visible: true } } }, { a: { visible: false } }, "a no se ve"],
    [{ see: { a: { visible: false } } }, { a: { visible: true } }, "a se ve"],
    [{ see: { a: { type: "campo", marks: 2 } } }, { a: { type: "boton", marks: 0 } }, "a es un botón y no tiene trazos"],
    [{ see: { a: { marksAt: [{ x: 9, y: 9 }] } } }, { a: { marksAt: [{ x: 1, y: 2 }] } }, "a tiene el trazo más cercano en x 1, y 2"],
    [{ see: { a: { marksAt: [{ x: 9, y: 9 }] } } }, { a: { marksAt: [] } }, "a no tiene trazos"],
    [{ see: { "@window": { title: "x", open: true } } }, { "@window": { title: "y", open: false } }, "La ventana se llama «y» y está cerrada"],
    [{ see: { "@window": { output: ["x"] } } }, { "@window": { output: [] } }, "ESCRIBIR no mostró nada"],
    [{ see: { "@window": { output: [] } } }, { "@window": { output: ["y"] } }, "ESCRIBIR mostró «y»"]
  ])("of what was seen: %j %j", (step, got, sentence) => {
    expect(gotSentence({ expected: (step as { see: object }).see as never, got: got as never })).toBe(sentence);
  });
});

describe("the exercise with scenes", () => {
  const messages = (exercise: object) => {
    const { error } = Exercise.safeParse(exercise);
    return JSON.stringify(error?.issues ?? "");
  };

  it.each<[string, object, RegExp]>([
    ["tests too", { tests: [{ inputs: [], output: [] }] }, /tests or scenes/],
    ["neither tests nor scenes", { scenes: undefined }, /tests or scenes/],
    ["no scenes", { scenes: [] }, /at least 1/],
    ["six scenes", { scenes: Array(6).fill(ALFAJORES.scenes[0]) }, /at most 5/],
    ["a scene that looks at nothing", { scenes: [{ steps: [touch("comer")] }] }, /nothing to see/],
    ["a solution that fails", { solution: ALFAJORES.starter }, /solution is not right.*Quedan 1/],
    ["a starter that is already right", { starter: ALFAJORES.solution }, /starter is already right/],
    ["a solution without a word it asks for", { mustUse: ["PARA"] }, /PARA/],
    ["a step that does both", { scenes: [{ steps: [{ ...touch("comer"), see: { aviso: { text: "a" } } }] }] }, /unrecognized/],
    ["an attribute that does not exist", { scenes: [{ steps: [{ see: { aviso: { texto: "a" } } }] }] }, /texto/],
    ["an attribute of the window in a piece", { scenes: [{ steps: [{ see: { aviso: { title: "a" } } }] }] }, /title/],
    ["an attribute of a piece in the window", { scenes: [{ steps: [{ see: { "@window": { text: "a" } } }] }] }, /text/],
    ["a piece with nothing asked", { scenes: [{ steps: [{ see: { aviso: {} } }] }] }, /aviso/],
    ["no place for the marks", { scenes: [{ steps: [{ see: { hoja: { marksAt: [] } } }] }] }, /no place/],
    ["places in the window", { scenes: [{ steps: [{ see: { "@window": { marksAt: [{ x: 1, y: 1 }] } } }] }] }, /marksAt/],
    ["a key that does not exist", { scenes: [{ steps: [{ send: { type: "key", key: "F1" } }] }] }, /key/],
    ["a clock that does not exist", { scenes: [{ ...ALFAJORES.scenes[0], clock: "2026-13-01 10:00:00" }] }, /clock/]
  ])("refuses %s", (_name, other, message) => {
    expect(messages({ ...ALFAJORES, ...other })).toMatch(message);
  });

  it("arrives with one scene as its example, and an answer is a program", () => {
    const { id, kind, prompt } = ALFAJORES;
    const seen = { id, kind, prompt, example: { ...ALFAJORES.scenes[0]!, clock: "2026-01-01 08:00:00" } };
    expect(ClientExercise.parse(seen)).toEqual(seen);
    expect(Answer.safeParse({ kind, exerciseId: id, code: ALFAJORES.solution.join("\n") }).success).toBe(true);
  });

  it("keeps all of a failure", () => {
    const wrong = [change(ALFAJORES.solution, " USA quedan, aviso", ""), ALFAJORES.starter];
    for (const lines of wrong) {
      const failure = checkScenes(lines, ALFAJORES);
      expect(failure).toBeDefined();
      expect(ProgramFailure.parse(failure)).toEqual(failure);
    }
  });
});

describe("a card to try", () => {
  const card = (tryIt: object) => LessonCard.safeParse({ title: "Probalo", text: "Corré esto.", teaches: ["eventos"], tryIt });

  it.each<[string, object]>([
    ["a program that ends", { code: ["INICIO", "ESCRIBIR 1", "FIN"], hint: "Cambiá el número." }],
    ["a program that asks for data", { code: ["INICIO", "LEER n", "FIN"] }],
    ["a window", { code: ALFAJORES.solution }],
    ["a text that cannot be read", { code: ["INICIO", 'ESCRIBIR "a', "FIN"], fails: "quotes-unclosed" }],
    ["a program that fails when it runs", { code: ["INICIO", "ESCRIBIR 1 / 0", "FIN"], fails: "divide-by-zero" }],
    ["a window that is never opened", { code: change(ALFAJORES.solution, "ventana.abrir()", ""), fails: "window-not-opened" }],
    ["a function that fails when something happens", { code: change(ALFAJORES.solution, " USA quedan, aviso", ""), fails: "name-outside" }],
    [
      "a function that fails the second time",
      { code: `${WINDOW}\nFUNCION f(evento) USA campo\ncampo.olvidar("tocar", g)\nFIN FUNCION\nFUNCION g(evento)\nFIN FUNCION\ncampo.cuando("tocar", g)\ncampo.cuando("escribir", f)`.split("\n"), fails: "listener-missing" }
    ]
  ])("can be %s", (_name, tryIt) => {
    const parsed = card(tryIt);
    expect(parsed.error?.issues).toBeUndefined();
    expect(parsed.data?.tryIt).toEqual(tryIt);
  });

  it.each<[string, object, RegExp]>([
    ["a program that cannot be read", { code: ["INICIO", 'ESCRIBIR "a', "FIN"] }, /quotes-unclosed/],
    ["a program that does not fail", { code: ALFAJORES.solution, fails: "name-unknown" }, /name-unknown/],
    ["a program that fails in another way", { code: ["INICIO", "ESCRIBIR x", "FIN"], fails: "divide-by-zero" }, /divide-by-zero.*name-unknown/],
    ["an error that does not exist", { code: ["INICIO", "FIN"], fails: "nope" }, /nope/],
    ["no program", { code: [] }, /at least 1/]
  ])("cannot be %s", (_name, tryIt, message) => {
    expect(JSON.stringify(card(tryIt).error?.issues ?? "")).toMatch(message);
  });
});
