import { describe, expect, it } from "vitest";
import {
  checkWritten,
  hasWindow,
  openScene,
  Topic,
  tracePseudocode,
  validateLearningOrder,
  type Exercise,
  type ProgramSession,
  type SceneEvent
} from "@learn/shared";
import { LEARN_PATH } from "../src/index.js";
import { cambiarLoQueSeVe } from "../src/interfaces/cambiar.js";
import { cuandoTocan } from "../src/interfaces/cuando-tocan.js";
import { queTraeElEvento } from "../src/interfaces/evento.js";
import { ventanaPrimera } from "../src/interfaces/primera-ventana.js";
import { completeTemplate, completeTemplateWithChoices, runProgram } from "./helpers/interpreter.js";

const topics = [ventanaPrimera, cuandoTocan, cambiarLoQueSeVe, queTraeElEvento];
const lessons = topics.flatMap((topic) => topic.lessons);
const exercises: Exercise[] = lessons.flatMap((lesson) => lesson.exercises);
const tries = lessons.flatMap((lesson) =>
  lesson.cards!.flatMap(({ title, tryIt }, at) => (tryIt ? [{ id: `${lesson.id}: ${title}`, lesson, at, ...tryIt }] : []))
);
const of = <K extends Exercise["kind"]>(kind: K) =>
  exercises.filter((item): item is Extract<Exercise, { kind: K }> => item.kind === kind);

/** A piece that is touched, at x 5 and y 5 when nothing else is said. */
type Touch = string | [piece: string, x: number, y: number];
const eventOf = (touch: Touch): SceneEvent => {
  const [piece, x, y] = typeof touch === "string" ? [touch, 5, 5] : touch;
  return { type: "touch", piece, x, y };
};

function open(code: readonly string[], touches: readonly Touch[] = []): ProgramSession {
  const { session, play } = openScene(code, {});
  for (const touch of touches) {
    const failure = play({ send: eventOf(touch) });
    // An error of the program is told by the session; a piece that is not there is a mistake of this test.
    if (failure && !("line" in failure)) throw new Error(`Nobody can touch ${JSON.stringify(touch)}`);
  }
  return session;
}

const say = (session: ProgramSession, id: string) => session.view.pieces.find((piece) => piece.id === id)?.text;

describe("interfaces, topics 1 to 4", () => {
  it("fits the schema, with steady ids and difficulty", () => {
    for (const topic of topics) {
      expect(() => Topic.parse(topic), topic.id).not.toThrow();
      expect(topic.lessons.map(({ id }) => id)).toEqual([1, 2, 3, 4, 5].map((n) => `${topic.id}-${n}`));
      for (const lesson of topic.lessons) {
        expect(lesson.exercises.map(({ id }) => id)).toEqual(lesson.exercises.map((_, at) => `${lesson.id}-e${at + 1}`));
      }
    }
    expect(lessons.map(({ difficulty }) => difficulty)).toEqual(lessons.map((_, at) => 401 + at));
  });

  it("gives every phase 3 or 4 cards and 3 or 4 exercises of two kinds, with something to try in each", () => {
    for (const { id, cards, exercises: asked, soundscape } of lessons) {
      expect([3, 4], id).toContain(cards!.length);
      expect([3, 4], id).toContain(asked.length);
      expect(new Set(asked.map(({ kind }) => kind)).size, id).toBeGreaterThanOrEqual(2);
      expect(cards!.some(({ tryIt }) => tryIt), id).toBe(true);
      expect(soundscape, id).toBeDefined();
    }
    for (const topic of topics) expect(topic.lessons[4]!.exercises.at(-1)!.kind, topic.id).toBe("write_code");
  });

  it("teaches everything before it is asked for", () => {
    // Passing a function by its name is of Programación funcional, which Patrones does not ask for.
    const stage = { id: "interfaces-a", dependsOn: ["stage-patterns", "stage-functional"], topics };
    expect(() => validateLearningOrder([...LEARN_PATH.stages, stage])).not.toThrow();
  });

  it("offers four choices of similar length and spreads the right one", () => {
    const places = [0, 0, 0, 0];
    for (const { id, options, correctIndex } of of("mc")) {
      expect(new Set(options).size, id).toBe(4);
      const lengths = options.map(({ length }) => length);
      expect(Math.max(...lengths) - Math.min(...lengths), id).toBeLessThanOrEqual(20);
      places[correctIndex]! += 1;
    }
    expect(Math.max(...places) - Math.min(...places), places.join("/")).toBeLessThanOrEqual(3);
  });

  it("explains each answer in two sentences at most and names the usual mistake", () => {
    for (const { id, explanation } of exercises) {
      expect(explanation, id).toMatch(/El error típico es/);
      expect(explanation.split(/[.!?]+(?=\s|$)/).filter((part) => part.trim()).length, id).toBeLessThanOrEqual(2);
    }
  });

  it("never repeats a prompt nor asks about a program of a card", () => {
    const prompts = exercises.map(({ prompt }) => prompt);
    expect(new Set(prompts).size).toBe(prompts.length);
    const tried = new Set(tries.map(({ code }) => code.join("\n")));
    for (const { id, code } of of("predict_output")) expect(tried.has(code.join("\n")), id).toBe(false);
  });
});

describe("interfaces, topics 1 to 4: programs of the cards", () => {
  /** What is touched and what has to be seen or written after it. */
  const SHOWN: Record<string, { touch?: Touch[]; says?: Record<string, string>; colour?: Record<string, string>; writes?: string[] }> = {
    "int-primera-ventana-1: El diploma": { says: { medalla: "🏅", premio: "Al que llegó tarde", excusa: "Dice que había tráfico" } },
    "int-primera-ventana-2: El programa termina, la ventana no": { writes: ["Yo ya terminé. La torta queda."] },
    "int-primera-ventana-3: Falta alguien": { says: { abuela: "👵", perro: "🐶" } },
    "int-primera-ventana-3: La prueba": { says: {}, writes: ["Acá estoy"] },
    "int-primera-ventana-4: Cambiar una pieza": { says: { cartel: "Genio durmiendo" }, colour: { cartel: "violeta" } },
    "int-primera-ventana-4: Todo junto, entre llaves": { says: { cartel: "Genio durmiendo" }, colour: { cartel: "violeta" } },
    "int-primera-ventana-5: Cuatro pasos": { says: { milanesa: "Esta milanesa tiene dueño", amenaza: "Las conté" }, colour: { amenaza: "naranja" } },
    "int-cuando-tocan-1: El botón sensible": { touch: ["boton", "boton"], writes: ["Ay. Con más cuidado.", "Ay. Con más cuidado."] },
    "int-cuando-tocan-2: El nombre lo elegís vos": { touch: ["boton"], writes: ["Me tocaron. Otra vez."] },
    "int-cuando-tocan-3: Primero se anota, después corre": {
      touch: ["gallo"],
      writes: ["El gallo ya está anotado", "La ventana ya está abierta", "Quiquiriquí"]
    },
    "int-cuando-tocan-5: Un velador con opiniones": {
      touch: ["prender", "prender", "apagar"],
      writes: ["Ay, mis ojos", "Ay, mis ojos", "Por fin"]
    },
    "int-cambiar-1: ¿Cuántos van?": { touch: Array<Touch>(10).fill("cebar"), says: { aviso: "Van 10. Hoy no dormís.", cebar: "Tomé otro" } },
    "int-cambiar-3: Un contador con mala memoria": { touch: Array<Touch>(5).fill("cebar"), says: { aviso: "Van 1", cebar: "Tomé otro" } },
    "int-cambiar-3: Dos variables, un solo nombre": { touch: ["mas", "ver"], writes: ["0"] },
    "int-cambiar-4: Dos botones, una cuenta": {
      touch: ["cebar", "cebar", "cebar", "cero"],
      says: { aviso: "Van 3", cebar: "Tomé otro", cero: "Acá no pasó nada" }
    },
    "int-cambiar-5: La fama": { touch: ["publicar", "publicar", "publicar"], says: { numero: "Ya son 24", publicar: "Subir foto del gato" } },
    "int-evento-1: ¿Quién rompió el florero?": { touch: ["gato", "perro"], says: { aviso: "Fue el perro", gato: "Gato", perro: "Perro" } },
    "int-evento-2: Pedírselo a quien lo tiene": { touch: ["gato"], says: { aviso: "Fue Don Gato", gato: "Don Gato" } },
    "int-evento-2: Miralo entero": { touch: [["boton", 40, 30]], writes: ['{ "pieza": "boton", "x": 40, "y": 30 }'] },
    "int-evento-3: Un botón cosquilloso": {
      touch: [["panza", 20, 30], ["panza", 90, 50]],
      writes: ['{ "pieza": "panza", "x": 20, "y": 30 }', '{ "pieza": "panza", "x": 90, "y": 50 }']
    },
    "int-evento-4: Una acusación con pruebas": {
      touch: [["sofa", 60, 100]],
      says: { aviso: "Huella en sofa, a 60 de la pared", sofa: "Sofá mordido" }
    },
    "int-evento-4: Decidir con un dato": {
      touch: [["pared", 120, 100], ["pared", 30, 100]],
      says: { aviso: "Es mía", pared: "Ladrillos y más ladrillos" }
    },
    "int-evento-5: Un nombre que trabaja": {
      touch: ["verde", "marrón"],
      says: { bicho: "Soy un camaleón", verde: "Hoja", marrón: "Rama" },
      colour: { bicho: "marrón" }
    }
  };

  it("does what the card says", () => {
    const working = tries.filter(({ fails }) => !fails);
    expect(Object.keys(SHOWN)).toEqual(working.map(({ id }) => id));
    for (const { id, code } of working) {
      const { touch, says, colour, writes } = SHOWN[id]!;
      const session = open(code, touch);
      const { error, view, output } = session;
      expect(error, id).toBeUndefined();
      expect(view.open, id).toBe(true);
      // Also the order in which they are seen.
      if (says) expect(view.pieces.map((piece) => [piece.id, piece.text]), id).toEqual(Object.entries(says));
      for (const [piece, name] of Object.entries(colour ?? {})) expect(view.pieces.find((one) => one.id === piece)!.colour, id).toBe(name);
      expect(output, id).toEqual(writes ?? []);
    }
  });

  /** The crash of each phase: when it happens and what it says. */
  const CRASHES: Record<string, { touch?: Touch[]; says: string }> = {
    "int-primera-ventana-2: El diploma, sin una línea": { says: "El programa terminó y esta ventana nunca se abrió: eso lo hace abrir()." },
    "int-cuando-tocan-2: Un paréntesis vacío": {
      says: "quejarse no recibe datos, y cuando algo pasa le llega el evento: se escribe FUNCION quejarse(evento)."
    },
    "int-cuando-tocan-3: Dos paréntesis de más": {
      says: "quejarse() llama a la función en este momento: en cuando va su nombre solo, quejarse."
    },
    "int-cuando-tocan-4: Probemos con click": {
      says: 'Un Boton no tiene el evento "click": los suyos son tocar, acercar y arrastrar.'
    },
    "int-cambiar-2: Se abre bien, y después...": {
      touch: ["cebar"],
      says: "mates está afuera de esta función, y la función no dice que lo usa."
    },
    "int-evento-2: Quiero lo que dice el botón": { touch: ["gato"], says: "evento no trae texto: trae pieza, x, y." }
  };

  it("crashes when and as each card says, before the card that names it", () => {
    const failing = tries.filter(({ fails }) => fails);
    expect(Object.keys(CRASHES)).toEqual(failing.map(({ id }) => id));
    for (const { id, code, fails, at } of failing) {
      const { touch, says } = CRASHES[id]!;
      expect(at, id).toBe(0);
      if (touch) expect(open(code).error, id).toBeUndefined();
      const { error } = open(code, touch);
      expect(error, id).toMatchObject({ code: fails, message: says });
    }
  });

  it("shows what the programs without a window print", () => {
    for (const { cards } of lessons) {
      for (const { code, output } of cards!) if (output) expect(runProgram(code!)).toEqual(output);
    }
  });
});

describe("interfaces, topics 1 to 4: exercises", () => {
  /** What is done in each program to predict and what is asked about it. */
  const PREDICTED: Record<string, { touch?: Touch[]; look: (session: ProgramSession) => string | undefined }> = {
    "int-primera-ventana-1-e1": { look: ({ view }) => view.pieces[0]!.text },
    "int-primera-ventana-3-e1": { look: ({ view }) => String(view.pieces.length) },
    "int-primera-ventana-4-e1": { look: (session) => say(session, "cartel") },
    "int-cuando-tocan-1-e1": { touch: ["pato", "pato"], look: ({ output }) => String(output.length) },
    "int-cuando-tocan-2-e3": { touch: ["despertador"], look: ({ output }) => output.join("\n") },
    "int-cuando-tocan-3-e3": { touch: ["alumno"], look: ({ output }) => output[0] },
    "int-cuando-tocan-5-e1": { touch: ["uno"], look: ({ output }) => output.join("\n") },
    "int-cambiar-1-e1": { touch: ["mimar", "mimar", "mimar"], look: (session) => say(session, "aviso") },
    "int-cambiar-3-e1": { touch: Array<Touch>(4).fill("moneda"), look: (session) => say(session, "aviso") },
    "int-cambiar-3-e3": { touch: ["perder", "contar"], look: ({ output }) => output.join("\n") },
    "int-cambiar-4-e1": { touch: ["comer", "comer", "dieta"], look: (session) => say(session, "aviso") },
    "int-cambiar-4-e3": { touch: ["subir", "subir", "bajar", "subir"], look: (session) => say(session, "aviso") },
    "int-evento-1-e1": { touch: ["abuelo"], look: (session) => say(session, "aviso") },
    "int-evento-2-e4": { look: ({ output }) => output.join("\n") },
    "int-evento-3-e1": { touch: [["bocina", 30, 210]], look: ({ output }) => output.join("\n") },
    "int-evento-4-e1": { touch: [["queso", 70, 40]], look: (session) => say(session, "aviso") },
    "int-evento-5-e1": { touch: ["hamster", "tortuga"], look: (session) => say(session, "aviso") }
  };

  it("accepts exactly what each program to predict shows", () => {
    expect(Object.keys(PREDICTED)).toEqual(of("predict_output").map(({ id }) => id));
    for (const { id, code, acceptedOutputs } of of("predict_output")) {
      const { touch, look } = PREDICTED[id]!;
      if (!hasWindow(code)) {
        expect(acceptedOutputs, id).toEqual([tracePseudocode(code).output.join("\n")]);
        continue;
      }
      const session = open(code, touch);
      expect(session.error, id).toBeUndefined();
      expect(acceptedOutputs, id).toEqual([look(session)]);
    }
  });

  /** What is touched in each program with blanks and what it has to show with the right ones. */
  const FILLED: Record<string, { touch?: Touch[]; look: (session: ProgramSession) => unknown; gives: unknown }> = {
    "int-primera-ventana-1-e3": { look: (session) => say(session, "aviso"), gives: "Cerrado por siesta" },
    "int-primera-ventana-2-e2": { look: ({ view }) => view.open, gives: true },
    "int-primera-ventana-3-e3": { look: (session) => say(session, "fantasma"), gives: "👻" },
    "int-primera-ventana-4-e3": { look: ({ view }) => [view.pieces[0]!.text, view.pieces[0]!.colour], gives: ["Croac", "verde"] },
    "int-primera-ventana-5-e2": { look: ({ view }) => view.pieces.map(({ text }) => text), gives: ["¿Quién es?", "El delivery, abrí"] },
    "int-cuando-tocan-1-e3": { touch: ["sapo", "sapo"], look: ({ output }) => output, gives: ["Croac", "Croac"] },
    "int-cuando-tocan-2-e2": { touch: ["portero"], look: ({ output }) => output, gives: ["Buenas"] },
    "int-cuando-tocan-3-e2": { touch: ["vaca"], look: ({ output }) => output, gives: ["Muuu"] },
    "int-cuando-tocan-4-e1": { touch: ["globo"], look: ({ output }) => output, gives: ["Pum. Era un globo."] },
    "int-cambiar-1-e3": { touch: ["llave"], look: (session) => say(session, "cartel"), gives: "Abierto" },
    "int-cambiar-2-e2": { touch: ["gol", "gol"], look: (session) => say(session, "tablero"), gives: "Van 2" },
    "int-cambiar-5-e2": { touch: ["pinchar", "pinchar"], look: (session) => say(session, "aviso"), gives: "Hay 3" },
    "int-evento-1-e3": { touch: ["gallina"], look: (session) => say(session, "aviso"), gives: "Primero vino: gallina" },
    "int-evento-2-e2": { touch: ["gata"], look: (session) => say(session, "aviso"), gives: "Pasá, Reina Isabel" },
    "int-evento-4-e2": { touch: [["crema", 50, 90]], look: (session) => say(session, "aviso"), gives: "Pisó en 50 y huyó" }
  };

  it("makes every wrong option of a blank fail or show something else", () => {
    expect(Object.keys(FILLED)).toEqual(of("fill_blank").map(({ id }) => id));
    for (const item of of("fill_blank")) {
      const { touch = [], look, gives } = FILLED[item.id]!;
      const result = (code: string[]) => {
        const { session, play } = openScene(code, {});
        for (const one of touch) if (!session.error) play({ send: eventOf(one) });
        return session.error ? "error" : look(session);
      };
      expect(result(completeTemplate(item)), item.id).toEqual(gives);
      const right = item.blanks.map(({ correctIndex }) => correctIndex);
      item.blanks.forEach(({ options, correctIndex }, at) =>
        options.forEach((option, pick) => {
          if (pick === correctIndex) return;
          const picks = right.map((one, index) => (index === at ? pick : one));
          expect(result(completeTemplateWithChoices(item, picks)), `${item.id}: ${option}`).not.toEqual(gives);
        })
      );
    }
  });

  it("has only one JSON that is well written", () => {
    const { options, correctIndex } = of("mc").find(({ id }) => id === "int-primera-ventana-4-e2")!;
    options.forEach((option, at) =>
      expect(tracePseudocode([`dato <- ${option}`], [], { fragment: true }).error === undefined, option).toBe(at === correctIndex)
    );
  });

  const swap = (from: string, to: string) => (code: string) => {
    expect(code).toContain(from);
    return code.replace(from, to);
  };
  const drop = (line: string) => swap(`${line}\n`, "");
  /** Mistakes that are made over and over, as a change of the solution. */
  const MISTAKES: Record<string, Record<string, (code: string) => string>> = {
    "int-primera-ventana-4-e4": {
      "only the text": swap(', "color": "violeta"', ""),
      "a colour without quotes": swap('"violeta"', "violeta"),
      "names without quotes": swap('{ "texto": "Genio durmiendo", "color"', '{ texto: "Genio durmiendo", color')
    },
    "int-primera-ventana-5-e3": {
      "never opened": swap("\nventana.abrir()", ""),
      "a piece that was not added": drop("ventana.agregar(regla)"),
      "without IMPORTAR": drop("IMPORTAR pantalla"),
      "pieces without their module": swap("NUEVO pantalla.Texto(", "NUEVO Texto(")
    },
    "int-cuando-tocan-5-e3": {
      "both in the same button": swap("vecina.cuando(", "casa.cuando("),
      "called instead of registered": swap("contestar)\n", "contestar())\n"),
      "without the event": swap("contestar(evento)", "contestar()"),
      "click": swap('casa.cuando("tocar"', 'casa.cuando("click"'),
      "the answers the other way round": (code) =>
        swap('casa.cuando("tocar", contestar)', 'casa.cuando("tocar", esconderse)')(
          swap('vecina.cuando("tocar", esconderse)', 'vecina.cuando("tocar", contestar)')(code)
        )
    },
    "int-cambiar-4-e4": {
      "only the count": swap('  mates <- 0\n  aviso.texto <- "Van " + mates\n', "  mates <- 0\n"),
      "only the text": swap('  mates <- 0\n  aviso.texto <- "Van " + mates\n', '  aviso.texto <- "Van 0"\n'),
      "the count is not in USA": swap("borrar(evento) USA mates, aviso", "borrar(evento) USA aviso"),
      "not added": drop("ventana.agregar(cero)"),
      "not registered": drop('cero.cuando("tocar", borrar)')
    },
    "int-cambiar-5-e3": {
      "without USA": swap(" USA quedan, aviso", ""),
      "the text before the count": swap(
        '  quedan <- quedan - 1\n  aviso.texto <- "Quedan " + quedan + ". Te vi."\n',
        '  aviso.texto <- "Quedan " + quedan + ". Te vi."\n  quedan <- quedan - 1\n'
      ),
      "the count starts again inside": swap("  quedan <- quedan - 1\n", "  quedan <- 2\n  quedan <- quedan - 1\n"),
      "always the text of the example": swap('"Quedan " + quedan + ". Te vi."', '"Quedan 1. Te vi."')
    },
    "int-evento-4-e4": {
      "the number of the example": swap('", en x " + evento.x', '", en x 40"'),
      "the other number": swap("evento.x", "evento.y"),
      "the data as a text": swap('", en x " + evento.x', '", en x evento.x"')
    },
    "int-evento-5-e3": {
      "only one is registered": drop('perro.cuando("tocar", acusar)'),
      "pieza alone": swap("evento.pieza", "pieza"),
      "the text of the event": swap("evento.pieza", "evento.texto"),
      "without USA": swap(" USA aviso", ""),
      "always the same one": swap('"Fue el " + evento.pieza', '"Fue el perro"')
    }
  };

  it("passes with the solution and fails with the usual mistakes", () => {
    expect(Object.keys(MISTAKES)).toEqual(of("write_code").map(({ id }) => id));
    for (const item of of("write_code")) {
      expect(item.scenes, item.id).toBeDefined();
      expect(checkWritten(item.solution, item), item.id).toBeUndefined();
      if (item.starter) expect(checkWritten(item.starter, item), item.id).toBeDefined();
      const mistakes = Object.entries(MISTAKES[item.id]!);
      expect(mistakes.length, item.id).toBeGreaterThanOrEqual(2);
      for (const [name, spoil] of mistakes) {
        const code = spoil(item.solution.join("\n")).split("\n");
        expect(checkWritten(code, item), `${item.id}: ${name}`).toBeDefined();
      }
    }
  });

  it("also accepts other ways of doing the same", () => {
    const { solution, scenes } = of("write_code").find(({ id }) => id === "int-primera-ventana-4-e4")!;
    const later = [
      ...solution.slice(0, 2),
      'cartel <- NUEVO pantalla.Texto("Genio trabajando")',
      "ventana.agregar(cartel)",
      "ventana.abrir()",
      'cartel.texto <- "Genio durmiendo"',
      'cartel.color <- "violeta"'
    ];
    expect(checkWritten(later, { scenes })).toBeUndefined();
  });
});
