import { describe, expect, it } from "vitest";
import {
  Exercise,
  LessonCard,
  Topic,
  checkWritten,
  hasWindow,
  openScene,
  runPseudocode,
  type Scene,
  type SceneEvent,
  type SceneStep
} from "@learn/shared";
import { queElijaLaSuerte } from "../src/interfaces/azar.js";
import { dibujarConElDedo } from "../src/interfaces/dibujar.js";
import { loQueAlguienEscribe } from "../src/interfaces/escribir.js";
import { moverseYEsconderse } from "../src/interfaces/moverse.js";
import { dejarDeResponder } from "../src/interfaces/olvidar.js";
import { elTiempoPasa } from "../src/interfaces/tiempo.js";

const topics = [loQueAlguienEscribe, queElijaLaSuerte, elTiempoPasa, moverseYEsconderse, dejarDeResponder, dibujarConElDedo];
const lessons = topics.flatMap((topic) => topic.lessons);
const exercises = lessons.flatMap((lesson) => lesson.exercises);
type Device = Omit<Scene, "steps">;

const second: SceneEvent = { type: "second" };
const seconds = (count: number): SceneEvent[] => Array.from({ length: count }, () => second);
const touch = (piece: string, x = 5, y = 5): SceneEvent => ({ type: "touch", piece, x, y });
/** Letter by letter, as it is written. */
const write = (piece: string, text: string): SceneEvent[] =>
  [...text].map((_, at) => ({ type: "write", piece, value: text.slice(0, at + 1) }));
const near = (piece: string): SceneEvent => ({ type: "near", piece, x: 5, y: 5 });
const drag = (piece: string, x: number, y = 20): SceneEvent => ({ type: "drag", piece, x, y });
const send = (...events: SceneEvent[]): SceneStep[] => events.map((event) => ({ send: event }));
const see = (things: Extract<SceneStep, { see: unknown }>["see"]): SceneStep => ({ see: things });
const says = (piece: string, text: string) => see({ [piece]: { text } });

/** Everything that is seen at the start and after each event, or the error. */
function story(code: readonly string[], events: readonly SceneEvent[] = [], device: Device = {}): string {
  if (!hasWindow(code)) return JSON.stringify(runPseudocode(code));
  const { session, play } = openScene(code, device);
  const seen = [session.view];
  for (const event of events) {
    const failure = play({ send: event });
    if (failure && !session.error) return `ERROR ${JSON.stringify(failure)}`;
    seen.push(session.view);
  }
  return session.error ? `ERROR ${session.error.code}` : JSON.stringify([seen, session.output]);
}

// ---------------------------------------------------------------------------
// What each program is told and what its card or its exercise says about it
// ---------------------------------------------------------------------------

/** Programs to try that do not fail, by lesson and title of the card. */
const TRIED: Record<string, (Device & { steps: SceneStep[] }) | { output: string[] }> = {
  "int-escribir-1/Un loro con eco": {
    steps: [...send(...write("frase", "hola")), says("loro", "🦜 hola hola"), see({ "@window": { output: ["h", "ho", "hol", "hola"] } })]
  },
  "int-escribir-3/Ahora el botón anda": {
    steps: [...send(...write("frase", "che"), touch("otra")), says("loro", "🦜 che che")]
  },
  "int-escribir-3/Vaciar un campo": {
    steps: [...send(...write("mensaje", "hola"), touch("mandar")), see({ ultimo: { text: "Visto: hola" }, mensaje: { value: "" } })]
  },
  "int-escribir-4/Preguntar antes": {
    steps: [
      ...send(touch("pasar")),
      says("aviso", "Con números, humano. Como 9."),
      ...send(...write("edad", "9"), touch("pasar")),
      says("aviso", "Tenés 63 años de perro"),
      ...send(...write("edad", "nueve"), touch("pasar")),
      says("aviso", "Con números, humano. Como 9.")
    ]
  },
  "int-escribir-5/Una fábrica de apodos": {
    steps: [...send(...write("nombre", "Ana"), touch("bautizar")), says("aviso", "Le dicen Ana el Ventarrón")]
  },
  "int-azar-1/Por qué llegaste tarde": {
    chance: [0, 0.99],
    steps: [...send(touch("inventar")), says("aviso", "Me dormí"), ...send(touch("inventar")), says("aviso", "El ascensor opinaba")]
  },
  "int-azar-2/Un número entre dos": {
    chance: [0, 0.99],
    steps: [...send(touch("dado")), says("dado", "1"), ...send(touch("dado")), says("dado", "6")]
  },
  // Chance changes each time and the number does not.
  "int-azar-3/Un dado aburrido": {
    chance: [0.5, 0, 0.99],
    steps: [...send(touch("dado")), says("aviso", "Salió 4"), ...send(touch("dado"), touch("dado")), says("aviso", "Salió 4")]
  },
  "int-azar-4/Un dado con opiniones": {
    chance: [0.5, 0.99],
    steps: [...send(touch("dado")), says("aviso", "Salió 4"), ...send(touch("dado")), says("aviso", "¡6! Sos una leyenda")]
  },
  "int-azar-4/Un dado mentiroso": {
    chance: [0, 0.99, 0.99, 0],
    steps: [
      ...send(touch("dado")),
      see({ aviso: { text: "Salió 1" }, dado: { text: "😁" } }),
      ...send(touch("dado")),
      see({ aviso: { text: "Salió 2" }, dado: { text: "😭" } })
    ]
  },
  "int-azar-5/Cara o cruz": {
    chance: [0],
    steps: [
      ...send(touch("cara")),
      says("aviso", "Salió cara. Zafaste."),
      ...send(touch("cruz")),
      says("aviso", "Salió cara. Lavás los platos.")
    ]
  },
  "int-tiempo-1/Un reloj con una sola idea": { steps: [...send(...seconds(3)), says("aviso", "Mate número 3")] },
  "int-tiempo-2/La espera es de la ventana": {
    steps: [...send(second), says("luz", "🟢"), ...send(second), says("luz", "🔴"), ...send(second), says("luz", "🟢")]
  },
  "int-tiempo-2/Se ve al terminar": { steps: [...send(touch("contar")), says("aviso", "1")] },
  "int-tiempo-3/Dos relojes distintos": {
    clock: "2026-01-05 10:30:58",
    steps: [...send(second), says("aviso", "Ventana: 1. Reloj: 59"), ...send(second), says("aviso", "Ventana: 2. Reloj: 0")]
  },
  "int-tiempo-4/Un semáforo de seis segundos": {
    steps: [
      says("luz", "🟢"),
      ...["🟢", "🟢", "🟡", "🔴", "🔴", "🟢", "🟢", "🟢", "🟡"].flatMap((text) => [...send(second), says("luz", text)])
    ]
  },
  "int-tiempo-5/Un dato, dos piezas": {
    steps: [
      ...send(...seconds(3)),
      see({ planta: { text: "🌵" }, aviso: { text: "Estoy bien" } }),
      ...send(second),
      see({ planta: { text: "🥀" }, aviso: { text: "¿Y el agua?" } }),
      ...send(second),
      see({ planta: { text: "🌵" }, aviso: { text: "Estoy bien" } })
    ]
  },
  "int-moverse-1/El botón que no quiere": {
    steps: [...send(near("timido")), says("aviso", "¡Ay! Viene alguien"), ...send(touch("timido")), says("aviso", "Me agarraste")]
  },
  "int-moverse-1/Salir de la fila": {
    steps: [
      see({ caja: { y: 16 }, gato: { y: 80 } }),
      ...send(touch("caja")),
      see({ caja: { x: 40, y: 200 }, gato: { y: 16 } })
    ]
  },
  // Nobody can touch it any more: it is further than the 360 of the window.
  "int-moverse-2/Siempre para el mismo lado": { steps: [...send(near("timido"), near("timido")), see({ timido: { x: 416 } })] },
  "int-moverse-2/Preguntar antes de saltar": {
    steps: [...send(near("timido")), see({ timido: { x: 216 } }), ...send(near("timido")), see({ timido: { x: 0 } })]
  },
  "int-moverse-3/Una paloma con GPS": {
    steps: [...send(touch("paloma")), says("aviso", "De 16, 80 a 66, 110"), see({ paloma: { x: 66, y: 110 } })]
  },
  "int-moverse-4/Otra forma de ser tímido": { steps: [...send(near("timido")), see({ timido: { color: "rosa" } })] },
  "int-moverse-4/Se rinde": {
    steps: [
      ...send(near("timido"), near("timido")),
      see({ aviso: { text: "Van 2" }, timido: { visible: true } }),
      ...send(near("timido")),
      see({ aviso: { text: "Me rindo. Chau." }, timido: { visible: false } })
    ]
  },
  "int-moverse-5/Una mosca con márgenes": { steps: [...send(second), see({ mosca: { x: 150, y: 120 } })] },
  "int-olvidar-1/Dos quejas por un toque": {
    steps: [...send(touch("boton")), see({ "@window": { output: ["Otra vez yo.", "Uf."] } })]
  },
  "int-olvidar-1/Dos veces la misma": { steps: [...send(touch("boton")), see({ "@window": { output: ["Otra vez yo."] } })] },
  "int-olvidar-3/Un avisador hecho a mano": { output: ["Guau, hay alguien", "Miau, hay alguien"] },
  "int-olvidar-4/El vecino del ascensor": {
    steps: [
      ...send(touch("vecino")),
      says("aviso", "Hola, soy del cuarto B"),
      ...send(touch("vecino")),
      says("aviso", "Sí, ya me dijiste")
    ]
  },
  "int-olvidar-5/La ventana también olvida": {
    steps: [...send(...seconds(4)), says("aviso", "Faltan 1"), ...send(second), says("aviso", "¡A comer!"), ...send(second), says("aviso", "¡A comer!")]
  },
  "int-dibujar-1/Una hoja para el dedo": {
    steps: [...send(drag("hoja", 10), drag("hoja", 30), drag("hoja", 50)), see({ hoja: { marks: 3 } })]
  },
  "int-dibujar-2/Dos rayas que se pegan": {
    steps: [...send(touch("hoja", 100), drag("hoja", 120), touch("hoja", 200), drag("hoja", 220)), see({ hoja: { marks: 2 } })]
  },
  "int-dibujar-2/Guardar dónde apoyaste": {
    steps: [...send(touch("hoja", 100), drag("hoja", 120), touch("hoja", 200), drag("hoja", 220)), see({ hoja: { marks: 2 } })]
  },
  "int-dibujar-3/Un dibujo que se repite": {
    steps: [...send(drag("hoja", 10), drag("hoja", 30)), see({ hoja: { marks: 2 } }), ...send(touch("repetir")), see({ hoja: { marks: 4 } })]
  },
  "int-dibujar-4/Media cara alcanza": {
    steps: [...send(drag("hoja", 10)), see({ hoja: { marks: 2 } }), ...send(touch("borrar")), see({ hoja: { marks: 0 } })]
  },
  "int-dibujar-5/Un truco posible": { steps: [...send(drag("hoja", 10), drag("hoja", 30)), see({ hoja: { marks: 2 } })] }
};

/** What happens in each program of a prediction and the piece that is asked about. */
const PREDICTED: Record<string, { piece: string; events: SceneEvent[]; device?: Device } | "output"> = {
  "int-escribir-1-e1": { piece: "aviso", events: write("palabra", "sol") },
  "int-escribir-2-e2": { piece: "aviso", events: [...write("carta", "a"), touch("listo")] },
  "int-escribir-3-e2": { piece: "aviso", events: [...write("plato", "asado"), touch("pedir")] },
  "int-escribir-4-e1": { piece: "aviso", events: [...write("cuantas", "doce"), touch("pedir")] },
  "int-escribir-5-e2": { piece: "aviso", events: [touch("enviar")] },
  "int-azar-1-e3": { piece: "aviso", events: [touch("pedir")] },
  "int-azar-2-e4": { piece: "aviso", events: [touch("tirar")] },
  "int-azar-3-e1": { piece: "aviso", events: [touch("bolsa"), touch("bolsa"), touch("bolsa")], device: { chance: [0.5, 0, 0.99] } },
  "int-azar-4-e1": { piece: "aviso", events: [touch("rifa")], device: { chance: [0.99, 0] } },
  "int-azar-5-e2": { piece: "aviso", events: [touch("medir")] },
  "int-tiempo-1-e1": { piece: "aviso", events: seconds(4) },
  "int-tiempo-2-e2": { piece: "luz", events: seconds(3) },
  "int-tiempo-3-e2": { piece: "aviso", events: seconds(5), device: { clock: "2026-01-05 10:30:58" } },
  "int-tiempo-4-e2": { piece: "barrera", events: seconds(11) },
  "int-tiempo-5-e2": { piece: "mozo", events: seconds(6) },
  "int-moverse-1-e1": { piece: "aviso", events: [near("puerta")] },
  "int-moverse-2-e1": { piece: "aviso", events: [near("pulga"), near("pulga")] },
  "int-moverse-3-e1": { piece: "aviso", events: [touch("globo"), touch("globo")] },
  "int-moverse-4-e1": { piece: "aviso", events: [near("gato"), near("gato"), near("gato")] },
  "int-olvidar-1-e1": { piece: "cartel", events: [touch("taxi")] },
  "int-olvidar-1-e3": { piece: "aviso", events: [touch("mate"), touch("mate"), touch("mate")] },
  "int-olvidar-2-e1": { piece: "aviso", events: [touch("perro"), touch("siesta"), touch("perro")] },
  "int-olvidar-3-e3": "output",
  "int-olvidar-4-e1": { piece: "aviso", events: [touch("gato"), touch("gato")] },
  "int-olvidar-5-e1": { piece: "horno", events: seconds(7) },
  "int-dibujar-1-e1": { piece: "aviso", events: [touch("hoja"), ...[10, 20, 30, 40].map((x) => drag("hoja", x))] },
  "int-dibujar-2-e2": { piece: "aviso", events: [touch("hoja", 10), drag("hoja", 40), drag("hoja", 70)] },
  "int-dibujar-3-e1": {
    piece: "aviso",
    events: [drag("hoja", 10), drag("hoja", 20), touch("repetir"), drag("hoja", 30), touch("repetir")]
  },
  "int-dibujar-4-e2": { piece: "aviso", events: [drag("hoja", 30)] },
  "int-dibujar-5-e2": { piece: "aviso", events: [10, 20, 30, 40, 50].map((x) => drag("hoja", x)) }
};

/** What happens in the programs with blanks, so that each wrong option is seen. */
const FILLED: Record<string, SceneEvent[]> = {
  "int-escribir-1-e3": write("frase", "hola"),
  "int-escribir-3-e1": [...write("nombre", "Ana"), touch("entrar")],
  "int-escribir-4-e2": [...write("apuesta", "nueve"), touch("jugar"), ...write("apuesta", "20"), touch("jugar")],
  "int-azar-1-e2": [touch("bautizar")],
  "int-azar-2-e3": [touch("dado")],
  "int-azar-3-e3": [touch("papel"), touch("papel")],
  "int-azar-4-e2": [touch("atacar"), touch("atacar")],
  "int-tiempo-1-e2": seconds(2),
  "int-tiempo-3-e1": seconds(2),
  "int-tiempo-4-e3": seconds(8),
  "int-moverse-1-e2": [near("pez")],
  "int-moverse-2-e3": [touch("gato")],
  "int-moverse-3-e3": [touch("ascensor"), touch("ascensor")],
  "int-moverse-4-e2": [touch("fantasma")],
  "int-olvidar-1-e4": [touch("timbre")],
  "int-olvidar-2-e2": [touch("calma"), touch("alarma")],
  "int-olvidar-3-e2": [],
  "int-dibujar-1-e2": [drag("hoja", 10), drag("hoja", 60, 40)],
  "int-dibujar-2-e4": [touch("hoja", 10), drag("hoja", 40), drag("hoja", 70, 50)],
  "int-dibujar-3-e2": [drag("hoja", 10), drag("hoja", 60, 40), touch("repetir")],
  "int-dibujar-4-e3": [drag("hoja", 10), drag("hoja", 60, 40)]
};

/** What chance gives in the ones where the middle every time would hide a mistake. */
const CHANCES: Record<string, number[]> = { "int-azar-3-e3": [0, 0.5, 0.9], "int-azar-4-e2": [0.99, 0] };

/** Usual mistakes of each program to write: a line of the solution and what goes in its place. */
const MISTAKES: Record<string, Record<string, readonly [string, string][]>> = {
  "int-escribir-5-e3": {
    "el valor del evento": [["nombre.valor + ", "evento.valor + "]],
    "al escribir y no al tocar": [['pedir.cuando("tocar"', 'nombre.cuando("escribir"']],
    "sin pensar en el vacío": [['  SI nombre.valor == "" ENTONCES\n    aviso.texto <- "Decime tu nombre"\n  FIN SI\n', ""]],
    "comparar con la pista": [['== ""', '== "Tu nombre"']],
    "el nombre del ejemplo": [['nombre.valor + ", sos genial"', '"Ana, sos genial"']]
  },
  "int-azar-5-e3": {
    "sortear en cada intento": [
      ["secreto <- azar.entre(1, 10)\n", ""],
      ["USA secreto, intento, aviso", "USA intento, aviso\n  secreto <- azar.entre(1, 10)"]
    ],
    "pistas al revés": [["secreto > intento", "secreto < intento"], ["secreto < intento ENTONCES\n    aviso.texto <- \"Más bajo\"", "secreto > intento ENTONCES\n    aviso.texto <- \"Más bajo\""]],
    "contar el cero": [["azar.entre(1, 10)", "azar.entre(0, 10)"]],
    "sin la última pista": [['  aviso.texto <- "Era ese"\n', ""]],
    "sin USA": [[" USA secreto, intento, aviso", ""]]
  },
  "int-tiempo-5-e3": {
    "sin MOD": [["evento.segundos MOD 6", "evento.segundos"]],
    "verde un segundo de más": [["vuelta < 3", "vuelta <= 3"], ["vuelta == 3", "vuelta == 4"]],
    "registrado en la luz": [['ventana.cuando("segundo"', 'luz.cuando("segundo"']],
    "con el segundo del reloj": [
      ["IMPORTAR pantalla", "IMPORTAR pantalla\nIMPORTAR reloj"],
      ["evento.segundos MOD 6", "reloj.segundo() MOD 6"]
    ],
    "cambia la luz y no el aviso": [['    aviso.texto <- "Dudá"\n', ""]]
  },
  "int-moverse-5-e3": {
    "medidas escritas a mano": [["ventana.ancho - 130", "230"], ["ventana.alto - 60", "540"]],
    "sin margen": [["ventana.ancho - 130", "ventana.ancho"]],
    "al tocar en vez de al acercarse": [['"acercar"', '"tocar"']],
    "x e y cambiadas": [
      ["azar.entre(0, ventana.ancho - 130), azar.entre(80, ventana.alto - 60)", "azar.entre(80, ventana.alto - 60), azar.entre(0, ventana.ancho - 130)"]
    ],
    "la tirada afuera de la función": [
      ["FUNCION escapar(evento) USA timido, ventana", "x <- azar.entre(0, 230)\ny <- azar.entre(80, 540)\nFUNCION escapar(evento) USA timido, x, y"],
      ["azar.entre(0, ventana.ancho - 130), azar.entre(80, ventana.alto - 60)", "x, y"]
    ]
  },
  "int-olvidar-4-e3": {
    "prender no se olvida": [['  lampara.olvidar("tocar", prender)\n', ""]],
    "apagar no se olvida": [['  lampara.olvidar("tocar", apagar)\n', ""]],
    "apagar no deja a prender": [['  lampara.cuando("tocar", prender)\nFIN', "FIN"]],
    "las dos registradas de entrada": [['\nlampara.cuando("tocar", prender)\n', '\nlampara.cuando("tocar", prender)\nlampara.cuando("tocar", apagar)\n']]
  },
  "int-olvidar-5-e3": {
    "no olvida": [['    boton.olvidar("tocar", pedir)\n', ""]],
    "pregunta y sigue contestando": [["toques == 3", "toques >= 3"], ['    boton.olvidar("tocar", pedir)\n', ""]],
    "renuncia al segundo": [["toques == 3", "toques == 2"]],
    "la cuenta empieza en cada toque": [["  toques <- toques + 1", "  toques <- 0\n  toques <- toques + 1"]],
    "se olvida en el primer toque": [["  toques <- toques + 1", '  boton.olvidar("tocar", pedir)\n  toques <- toques + 1'], ['    boton.olvidar("tocar", pedir)\n', ""]]
  },
  "int-dibujar-4-e4": {
    "resta al revés": [["hoja.ancho - evento.x", "evento.x - hoja.ancho"]],
    "ancho escrito a mano": [["hoja.ancho - evento.x", "328 - evento.x"]],
    "ancho de la ventana": [["hoja.ancho - evento.x", "ventana.ancho - evento.x"], ["USA hoja, aviso", "USA hoja, aviso, ventana"]],
    "el espejo dibujado en el mismo lugar": [["hoja.punto(espejo, evento.y", "hoja.punto(evento.x, evento.y"]],
    "el espejo de arriba a abajo": [["hoja.punto(espejo, evento.y", "hoja.punto(evento.x, hoja.alto - evento.y"]],
    "el espejo a otra altura": [["hoja.punto(espejo, evento.y", "hoja.punto(espejo, 0"]],
    "sin el segundo punto": [['  hoja.punto(espejo, evento.y, "azul")\n', ""]],
    "borrar sin registrar": [['borrar.cuando("tocar", vaciar)\n', ""]]
  },
  "int-dibujar-5-e3": {
    "borra la hoja y no la lista": [["  guardados <- []\n  aviso", "  aviso"]],
    "borra la lista y no la hoja": [["  hoja.limpiar()\n", ""]],
    "el punto en otro lugar": [["hoja.punto(evento.x, evento.y", "hoja.punto(hoja.x, hoja.y"]],
    "no guarda el evento": [["  AGREGAR(guardados, evento)\n", ""]],
    "repite solo el último": [["PARA i <- 1 HASTA", "PARA i <- LONGITUD(guardados) HASTA"]]
  }
};

// ---------------------------------------------------------------------------

describe("Interfaces, topics 5 to 10", () => {
  it("are valid topics of five phases with steady ids and difficulty", () => {
    for (const topic of topics) {
      expect(() => Topic.parse(topic), topic.id).not.toThrow();
      expect(topic.id).toMatch(/^int-/);
      expect(topic.lessons.map((lesson) => lesson.id)).toEqual([1, 2, 3, 4, 5].map((n) => `${topic.id}-${n}`));
    }
    expect(lessons.map((lesson) => lesson.difficulty)).toEqual(lessons.map((_, at) => 421 + at));
    for (const lesson of lessons) {
      expect(lesson.exercises.map((item) => item.id)).toEqual(lesson.exercises.map((_, at) => `${lesson.id}-e${at + 1}`));
      expect(lesson.cards!.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.cards!.length, lesson.id).toBeLessThanOrEqual(4);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.exercises.length, lesson.id).toBeLessThanOrEqual(4);
      expect(new Set(lesson.exercises.map((item) => item.kind)).size, lesson.id).toBeGreaterThanOrEqual(2);
      expect(lesson.soundscape, lesson.id).toBeDefined();
    }
  });

  it("ends every topic with a window to write", () => {
    for (const topic of topics) {
      const last = topic.lessons[4]!.exercises.at(-1)!;
      expect(last.kind === "write_code" && last.scenes!.length, topic.id).toBeGreaterThanOrEqual(2);
    }
  });

  it("runs every program of a card as the card says", () => {
    const tried = new Set<string>();
    for (const lesson of lessons) {
      for (const card of lesson.cards!) {
        // The schema runs the ones that fail and compares their code.
        expect(() => LessonCard.parse(card), `${lesson.id}: ${card.title}`).not.toThrow();
        // Every program of these topics is one to try.
        expect(card.code, `${lesson.id}: ${card.title}`).toBeUndefined();
        if (!card.tryIt || card.tryIt.fails) continue;
        const key = `${lesson.id}/${card.title}`;
        const expected = TRIED[key];
        expect(expected, key).toBeDefined();
        tried.add(key);
        if ("output" in expected!) {
          expect(runPseudocode(card.tryIt.code), key).toEqual({ output: expected.output });
          continue;
        }
        const { steps, ...device } = expected!;
        const { session, play } = openScene(card.tryIt.code, device);
        expect(session.error, key).toBeUndefined();
        for (const step of steps) expect(play(step), `${key}: ${JSON.stringify(step)}`).toBeUndefined();
      }
    }
    expect([...tried].sort()).toEqual(Object.keys(TRIED).sort());
  });

  it("crashes where the plan says, with the words that the next card explains", () => {
    const crashes = lessons.flatMap((lesson) =>
      lesson.cards!.flatMap((card, at) => (card.tryIt?.fails ? [[`${lesson.id}/${at + 1}`, card.tryIt.fails] as const] : []))
    );
    expect(crashes).toEqual([
      ["int-escribir-2/1", "json-lacks"],
      ["int-escribir-4/1", "written-not-number"],
      ["int-azar-2/1", "module-not-imported"],
      ["int-tiempo-2/1", "endless-loop"],
      ["int-tiempo-3/1", "event-unknown"],
      ["int-olvidar-2/1", "listener-missing"]
    ]);
    const program = (id: string) => lessons.find((lesson) => lesson.id === id)!.cards![0]!.tryIt!.code;
    expect(openScene(program("int-tiempo-2"), {}).session.error!.message).toContain("El programa no termina");
    expect(openScene(program("int-tiempo-3"), {}).session.error!.message).toContain("los suyos son tocar, acercar y arrastrar");
    const button = openScene(program("int-escribir-2"), {});
    for (const event of [...write("frase", "a"), touch("otra")]) button.play({ send: event });
    expect(button.session.error!.message).toBe("evento no trae valor: trae pieza, x, y.");
    const age = openScene(program("int-escribir-4"), {});
    for (const event of [...write("edad", "9"), touch("pasar")]) age.play({ send: event });
    expect(age.session.view.pieces[0]!.text).toBe("Tenés 63 años de perro");
    for (const event of [...write("edad", "nueve"), touch("pasar")]) age.play({ send: event });
    expect(age.session.error!.message).toContain("hace falta un número");
    const broken = openScene(program("int-azar-2"), {});
    expect(broken.session.error).toBeUndefined();
    broken.play({ send: touch("inventar") });
    expect(broken.session.error!.message).toContain("El nombre azar no está definido");
    const { session, play } = openScene(program("int-olvidar-2"), {});
    play({ send: touch("trabajar") });
    play({ send: touch("paz") });
    expect(session.error).toBeUndefined();
    play({ send: touch("trabajar") });
    expect(session.output).toEqual(["¡Basta!"]);
    play({ send: touch("paz") });
    expect(session.error!.message).toContain("no estaba registrada");
  });

  it("joins the second stroke to the first one until where the finger rested is saved", () => {
    const cards = lessons.find((lesson) => lesson.id === "int-dibujar-2")!.cards!;
    const strokes = cards.flatMap((card) => {
      if (!card.tryIt) return [];
      const { session, play } = openScene(card.tryIt.code, {});
      for (const event of [touch("hoja", 100), drag("hoja", 120), touch("hoja", 200), drag("hoja", 220)]) play({ send: event });
      return [session.view.pieces[0]!.marks!.map(({ x, x2 }) => [x, x2])];
    });
    expect(strokes).toEqual([
      [[0, 120], [120, 220]],
      [[100, 120], [200, 220]]
    ]);
  });

  it("puts the copy and the mirror where the cards say", () => {
    const marks = (id: string, title: string, events: SceneEvent[]) => {
      const { session, play } = openScene(lessons.find((lesson) => lesson.id === id)!.cards!.find((card) => card.title === title)!.tryIt!.code, {});
      for (const event of events) play({ send: event });
      return session.view.pieces[0]!.marks!.map(({ x, y }) => [x, y]);
    };
    expect(marks("int-dibujar-3", "Un dibujo que se repite", [drag("hoja", 10, 20), touch("repetir")])).toEqual([[10, 20], [40, 50]]);
    expect(marks("int-dibujar-4", "Media cara alcanza", [drag("hoja", 10, 20)])).toEqual([[10, 20], [318, 20]]);
  });

  it("predicts exactly what the program shows", () => {
    const asked = exercises.filter((item) => item.kind === "predict_output");
    expect(asked.map((item) => item.id).sort()).toEqual(Object.keys(PREDICTED).sort());
    for (const item of asked) {
      const told = PREDICTED[item.id]!;
      if (told === "output") {
        expect(runPseudocode(item.code), item.id).toEqual({ output: item.acceptedOutputs });
        continue;
      }
      const { session, play } = openScene(item.code, told.device ?? {});
      for (const event of told.events) expect(play({ send: event }), item.id).toBeUndefined();
      expect(session.error, item.id).toBeUndefined();
      expect([session.view.pieces.find(({ id }) => id === told.piece)?.text], item.id).toEqual(item.acceptedOutputs);
    }
  });

  it("makes every wrong option of a blank change what happens", () => {
    const blanks = exercises.filter((item) => item.kind === "fill_blank");
    expect(blanks.map((item) => item.id).sort()).toEqual(Object.keys(FILLED).sort());
    for (const item of blanks) {
      expect(item.blanks, item.id).toHaveLength(1);
      const [{ options, correctIndex }] = item.blanks as [(typeof item.blanks)[number]];
      const results = options.map((option) => story(item.codeTemplate.map((line) => line.replace("___", () => option)), FILLED[item.id], { chance: CHANCES[item.id] }));
      expect(results[correctIndex], item.id).not.toMatch(/^ERROR|"error"/);
      results.forEach((result, at) => {
        if (at !== correctIndex) expect(result, `${item.id}: ${options[at]}`).not.toBe(results[correctIndex]);
      });
    }
  });

  it("accepts every solution and refuses the usual mistakes", () => {
    const written = exercises.filter((item) => item.kind === "write_code");
    expect(written.map((item) => item.id).sort()).toEqual(Object.keys(MISTAKES).sort());
    for (const item of written) {
      expect(() => Exercise.parse(item), item.id).not.toThrow();
      expect(checkWritten(item.solution, item), item.id).toBeUndefined();
      expect(item.scenes!.length, item.id).toBeGreaterThanOrEqual(2);
      const mistakes = Object.entries(MISTAKES[item.id]!);
      expect(mistakes.length, item.id).toBeGreaterThanOrEqual(2);
      for (const [name, changes] of mistakes) {
        let program = item.solution.join("\n");
        for (const [from, to] of changes) {
          expect(program, `${item.id}, ${name}: ${from}`).toContain(from);
          program = program.replace(from, () => to);
        }
        expect(checkWritten(program.split("\n"), item), `${item.id}: ${name}`).toBeDefined();
      }
    }
  });

  it("offers four choices of similar length and spreads the right one", () => {
    const places = [0, 0, 0, 0];
    for (const item of exercises) {
      if (item.kind !== "mc") continue;
      expect(new Set(item.options).size, item.id).toBe(4);
      const lengths = item.options.map((option) => option.length);
      const [short, long] = [Math.min(...lengths), Math.max(...lengths)];
      if (long - short > 14) expect(long / short, item.id).toBeLessThanOrEqual(2.5);
      places[item.correctIndex]! += 1;
    }
    const total = places.reduce((sum, count) => sum + count, 0);
    for (const count of places) expect(count, places.join("/")).toBeGreaterThanOrEqual(Math.floor(total / 6));
  });

  it("explains each answer in two sentences at most and names the usual mistake", () => {
    for (const item of exercises) {
      expect(item.explanation, item.id).toMatch(/El error típico es/);
      expect(item.explanation.split(/[.!?]+(?=\s|$)/).filter((part) => part.trim()).length, item.id).toBeLessThanOrEqual(2);
    }
  });

  it("never repeats a prompt or a program", () => {
    const seen = new Set<string>();
    const add = (text: string, owner: string) => {
      const key = text.toLowerCase().replace(/\s+/g, " ").trim();
      expect(seen.has(key), owner).toBe(false);
      seen.add(key);
    };
    for (const lesson of lessons) {
      for (const card of lesson.cards!) if (card.tryIt) add(card.tryIt.code.join("\n"), `${lesson.id}: ${card.title}`);
      for (const item of lesson.exercises) {
        add(item.prompt, item.id);
        if (item.kind === "predict_output") add(item.code.join("\n"), item.id);
        if (item.kind === "fill_blank") add(item.codeTemplate.join("\n"), item.id);
      }
    }
  });

  it("says always registrar and función registrada", () => {
    expect(JSON.stringify(topics)).not.toMatch(/\blistener(?!-missing)|escuchador|manejador|handler|suscrib/i);
  });

  it("declares each piece of the notation that an exercise uses", () => {
    for (const item of exercises) {
      const { explanation: _, concept, requires, ...shown } = item;
      const declared = [concept, ...requires];
      const text = JSON.stringify(shown);
      for (const [pattern, name] of NOTATION) if (pattern.test(text)) expect(declared, `${item.id}: ${name}`).toContain(name);
    }
  });
});

const NOTATION: readonly (readonly [RegExp, string])[] = [
  [/IMPORTAR/, "importar-modulo"],
  [/NUEVO pantalla\./, "pieza-ventana"],
  [/\.agregar\(/, "agregar-pieza"],
  [/\.abrir\(\)/, "abrir-ventana"],
  [/\.cuando\(/, "registrar-funcion"],
  [/ USA /, "usa"],
  [/evento\.\w/, "evento-datos"],
  [/evento\.[xy]\b/, "evento-posicion"],
  [/\.(texto|color) <-/, "cambiar-pieza"],
  [/pantalla\.Campo/, "campo"],
  [/numeros\./, "modulo-numeros"],
  [/azar\./, "modulo-azar"],
  [/azar\.entre/, "azar-entre"],
  [/\breloj\./, "modulo-reloj"],
  [/evento\.segundos/, "evento-segundo"],
  [/\.mover\(/, "mover-pieza"],
  [/\.visible/, "esconder-pieza"],
  [/ventana\.(ancho|alto)/, "bordes-ventana"],
  [/\.olvidar\(/, "olvidar-funcion"],
  [/pantalla\.Lienzo/, "lienzo"],
  [/\.linea\(/, "linea-lienzo"],
  [/\.limpiar\(\)/, "limpiar-lienzo"],
  [/AGREGAR\(/, "agregar-dato"],
  [/arrastrar/, "evento-arrastrar"],
  [/\\"acercar/, "evento-acercar"]
];
