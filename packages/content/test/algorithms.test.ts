import { describe, it, expect } from "vitest";
import { stageAlgorithms } from "../src/algorithms/index.js";
import { LEARN_PATH } from "../src/index.js";
import {
  LESSON_CARD_VISUALS,
  type Exercise,
  type Lesson,
  type Topic
} from "@learn/shared";
import {
  runProgram,
  runProgramWithStats,
  inputsFromPrompt,
  normalizeOutput,
  outputKey,
  normalizeText,
  normalizeProgram,
  completeTemplate,
  completeTemplateWithChoices,
  probeInputSets
} from "./helpers/interpreter.js";

const ALGORITHM_VISUALS = [
  "list-boxes",
  "list-traverse",
  "list-maximum",
  "linear-search",
  "binary-search",
  "selection-sort",
  "bubble-sort",
  "insertion-sort",
  "growth-curves",
  "step-counter",
  "recursion-stack",
  "divide-conquer",
  "test-cases",
  "algorithm-properties"
] as const;

const TOPIC_TITLES = [
  "Qué hace bueno a un algoritmo",
  "Probar con casos",
  "Listas",
  "Recorrer una lista",
  "Buscar uno por uno",
  "Búsqueda binaria",
  "Ordenar",
  "Contar pasos y crecimiento",
  "Recursión",
  "Elegir y diseñar"
];

const LESSON_TITLES = TOPIC_TITLES.length * 5; // 50 phases expected

function getLessons(): Lesson[] {
  return stageAlgorithms.topics.flatMap((topic: Topic) => topic.lessons);
}

function getExercises(): Array<{ lesson: Lesson; exercise: Exercise }> {
  return getLessons().flatMap((lesson) =>
    lesson.exercises.map((exercise) => ({ lesson, exercise }))
  );
}

function fullLessonText(lesson: Lesson): string {
  return learnerTexts(lesson).join("\n");
}

function learnerTexts(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(learnerTexts);
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>)
      .filter(([key]) => !["id", "kind", "concept", "requires", "teaches", "visual"].includes(key))
      .flatMap(([, nested]) => learnerTexts(nested));
  }
  return [];
}

const NON_TERMINATING_CARDS = new Set<string>([
  "algo-recursion-4|Así no: no termina"
]);

function cardInputs(card: { text: string; code?: readonly string[] }): string[] {
  if (!card.code?.some((line) => /\bLEER\b/.test(line))) return [];
  const match = card.text.match(/Entrada:\s*(-?\d+)/);
  if (!match) throw new Error(`Card with LEER lacks Entrada in text: ${card.text}`);
  return [match[1]!];
}

const VISUAL_CONCEPTS: Record<string, readonly string[]> = {
  "algorithm-properties": ["algoritmo-preciso", "algoritmo-finito", "algoritmo-correcto"],
  "test-cases": [
    "casos-prueba",
    "caso-normal",
    "caso-borde",
    "caso-invalido",
    "resultado-esperado"
  ],
  "list-boxes": ["listas", "posicion-lista"],
  "list-traverse": [
    "recorrido-lista",
    "listas",
    "posicion-lista",
    "longitud-lista",
    "para-bucle",
    "comparaciones"
  ],
  "list-maximum": [
    "maximo-lista",
    "recorrido-lista",
    "listas",
    "posicion-lista",
    "comparaciones"
  ],
  "linear-search": [
    "busqueda-lineal",
    "recorrido-lista",
    "listas",
    "posicion-lista",
    "comparaciones"
  ],
  "binary-search": [
    "busqueda-binaria",
    "lista-ordenada",
    "division-entera",
    "listas",
    "posicion-lista",
    "comparaciones"
  ],
  "selection-sort": [
    "orden-seleccion",
    "ordenar-lista",
    "listas",
    "posicion-lista",
    "comparaciones",
    "variables-auxiliares"
  ],
  "bubble-sort": [
    "orden-burbuja",
    "ordenar-lista",
    "listas",
    "posicion-lista",
    "comparaciones",
    "variables-auxiliares"
  ],
  "insertion-sort": [
    "orden-insercion",
    "ordenar-lista",
    "listas",
    "posicion-lista",
    "comparaciones",
    "variables-auxiliares"
  ],
  "growth-curves": [
    "crecimiento-constante",
    "crecimiento-logaritmico",
    "crecimiento-lineal",
    "crecimiento-cuadratico"
  ],
  "step-counter": ["contar-pasos", "variables"],
  "recursion-stack": ["recursion", "caso-base", "caso-recursivo", "pila-llamadas"],
  "divide-conquer": ["dividir-conquistar", "unir-soluciones", "dividir-problema"]
};

describe("bases de algoritmos: estructura de la sección", () => {
  it("has exactly the 10 spec topics in order, with 5 phases each (50 phases)", () => {
    expect(stageAlgorithms.id).toBe("stage-algorithms");
    expect(stageAlgorithms.title).toBe("Bases de algoritmos");
    expect(stageAlgorithms.dependsOn).toEqual(["stage-pseudocode"]);
    expect(stageAlgorithms.topics.map((topic) => topic.title)).toEqual(TOPIC_TITLES);
    for (const topic of stageAlgorithms.topics) {
      expect(topic.description.length, topic.id).toBeGreaterThan(0);
      expect(topic.lessons, topic.title).toHaveLength(5);
    }
    expect(getLessons()).toHaveLength(LESSON_TITLES);
  });

  it("uses algo-<topic>-<n> lesson ids and <lesson>-e<n> exercise ids", () => {
    for (const topic of stageAlgorithms.topics) {
      topic.lessons.forEach((lesson, index) => {
        expect(lesson.id).toBe(`${topic.id}-${index + 1}`);
        lesson.exercises.forEach((exercise) => {
          expect(exercise.id).toMatch(new RegExp(`^${lesson.id}-e\\d+$`));
        });
      });
    }
    const lessonIds = getLessons().map((lesson) => lesson.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    const exerciseIds = getExercises().map(({ exercise }) => exercise.id);
    expect(new Set(exerciseIds).size).toBe(exerciseIds.length);
  });

  it("keeps difficulty rising from 101 to 150 and has a soundscape on every phase", () => {
    getLessons().forEach((lesson, index) => {
      expect(lesson.difficulty, lesson.id).toBe(101 + index);
      expect(lesson.difficulty, lesson.id).toBeGreaterThanOrEqual(101);
      expect(lesson.difficulty, lesson.id).toBeLessThanOrEqual(150);
      expect(lesson.soundscape, lesson.id).toBeDefined();
    });
  });

  it("uses distinct short phase titles", () => {
    const titles = getLessons().map((lesson) => lesson.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const title of titles) {
      expect(title.length, title).toBeLessThanOrEqual(45);
      expect(title.trim().split(/\s+/).length, title).toBeLessThanOrEqual(6);
    }
  });

  it("gives each phase 3-4 cards and 3-4 exercises, with fitting algorithm visuals", () => {
    for (const lesson of getLessons()) {
      expect(lesson.cards, lesson.id).toBeDefined();
      expect(lesson.cards!.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.cards!.length, lesson.id).toBeLessThanOrEqual(4);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.exercises.filter((e) => e.kind !== "write_code").length, lesson.id).toBeLessThanOrEqual(4);
      for (const card of lesson.cards!) {
        expect(card.teaches.length, `${lesson.id}: ${card.title}`).toBeGreaterThan(0);
        expect(card.visual, `${lesson.id}: ${card.title}`).toBeDefined();
        expect(LESSON_CARD_VISUALS, `${lesson.id}: ${card.title}`).toContain(card.visual);
        expect(
          (ALGORITHM_VISUALS as readonly string[]).includes(card.visual!),
          `${lesson.id}: ${card.title} usa un visual que no es de algoritmos`
        ).toBe(true);
        expect(
          card.text.trim().split(/\s+/).length,
          `${lesson.id}: ${card.title}: ${card.text}`
        ).toBeLessThanOrEqual(40);
      }
      expect(fullLessonText(lesson), `${lesson.id} no muestra un ejemplo completo`).toMatch(
        /\bINICIO\b/
      );
      expect(fullLessonText(lesson), `${lesson.id} no muestra un ejemplo completo`).toMatch(
        /\bFIN\b/
      );
    }
  });

  it("gives a fourth card to the phases that need an extra definition or trace", () => {
    const fourCardLessons = [
      "algo-binaria-1",
      "algo-binaria-3",
      "algo-ordenar-1",
      "algo-ordenar-2",
      "algo-ordenar-3",
      "algo-recursion-1",
      "algo-recursion-2",
      "algo-recursion-3",
      "algo-recursion-4",
      "algo-pasos-2",
      "algo-pasos-4"
    ];
    for (const id of fourCardLessons) {
      const lesson = getLessons().find((item) => item.id === id);
      expect(lesson, id).toBeDefined();
      expect(lesson!.cards, `${id} debería tener 4 tarjetas`).toHaveLength(4);
    }
  });

  it("writes card code with two-space indentation and no program lines in text", () => {
    const programLine = /(?:<-|\bLONGITUD\s*\(|\b[\p{L}_][\p{L}\p{N}_]*\s*\[\s*\d+\s*\]|\[[^\]\n]*\d[^\]\n]*\]|\[[^\]\n]*"|(?:^|\n)\s*(?:INICIO|FIN|ESCRIBIR|LEER|MIENTRAS|PARA|FUNCION|RETORNAR|SI\b|SI NO|FIN SI|FIN MIENTRAS|FIN PARA|FIN FUNCION)\b)/u;
    for (const lesson of getLessons()) {
      expect(
        (lesson.cards ?? []).some((card) => card.code),
        `${lesson.id}: debería tener al menos una tarjeta con código`
      ).toBe(true);
      for (const card of lesson.cards ?? []) {
        expect(card.text, `${lesson.id}/${card.title}: ejemplo completo en texto`).not.toMatch(/Ejemplo completo:/i);
        expect(card.text, `${lesson.id}/${card.title}: Muestra en texto`).not.toMatch(/\bMuestra\b/);
        expect(card.text, `${lesson.id}/${card.title}: línea de programa en texto: ${card.text}`).not.toMatch(programLine);
        const sentences = card.text
          .split(/[.!?]+(?=\s|$)/)
          .map((part) => part.trim())
          .filter(Boolean);
        expect(sentences.length, `${lesson.id}/${card.title}: más de dos oraciones`).toBeLessThanOrEqual(2);
        if (!card.code) continue;
        expect(card.code.length, `${lesson.id}/${card.title}`).toBeGreaterThanOrEqual(1);
        expect(card.code.length, `${lesson.id}/${card.title}`).toBeLessThanOrEqual(20);
        for (const line of card.code) {
          expect(line, `${lesson.id}/${card.title}: tabulación`).not.toContain("\t");
          const indent = line.match(/^ */)![0].length;
          expect(indent % 2, `${lesson.id}/${card.title}: sangría impar en "${line}"`).toBe(0);
        }
      }
    }
  });

  it("uses every algorithm visual", () => {
    const used = new Set<string>();
    for (const lesson of getLessons()) {
      for (const card of lesson.cards ?? []) used.add(card.visual!);
    }
    expect([...used].sort()).toEqual([...ALGORITHM_VISUALS].sort());
  });

  it("checks the scenario of every visual is taught by its first lesson", () => {
    const previousStageIndex = LEARN_PATH.stages.findIndex(
      (stage) => stage.id === stageAlgorithms.id
    );
    expect(previousStageIndex).toBeGreaterThan(0);
    const taught = new Set<string>();
    for (const stage of LEARN_PATH.stages.slice(0, previousStageIndex)) {
      for (const topic of stage.topics) {
        for (const lesson of topic.lessons) {
          for (const card of lesson.cards ?? []) {
            for (const concept of card.teaches) taught.add(concept);
          }
        }
      }
    }
    for (const lesson of getLessons()) {
      for (const card of lesson.cards ?? []) {
        for (const concept of card.teaches) taught.add(concept);
        const visual = card.visual!;
        expect(
          VISUAL_CONCEPTS[visual],
          `${lesson.id} / ${card.title}: visual sin tabla de conceptos`
        ).toBeDefined();
        for (const concept of VISUAL_CONCEPTS[visual]!) {
          expect(
            taught.has(concept),
            `${lesson.id} / ${card.title} (${visual}) muestra "${concept}" antes de que una tarjeta lo enseñe`
          ).toBe(true);
        }
      }
    }
  });

  it("executes every card program and compares its output exactly", () => {
    let executed = 0;
    let nonTerminating = 0;
    for (const lesson of getLessons()) {
      for (const card of lesson.cards ?? []) {
        if (!card.code) continue;
        const key = `${lesson.id}|${card.title}`;
        if (NON_TERMINATING_CARDS.has(key)) {
          expect(card.title, key).toMatch(/así no|no termina/i);
          expect(card.text.toLowerCase(), key).toMatch(/mal|no termina/);
          expect(card.output, `${key}: ejemplo que no termina no debe declarar salida`).toBeUndefined();
          expect(
            () => runProgramWithStats(card.code!, []),
            `${key}: debe chocar con el límite de llamadas`
          ).toThrow(/Demasiadas llamadas|recursión/);
          nonTerminating++;
          continue;
        }
        const hasPrint = card.code.some((line) => /\bESCRIBIR\b/.test(line));
        if (hasPrint) {
          expect(card.output, `${lesson.id}/${card.title}: falta output para un programa con ESCRIBIR`).toBeDefined();
        }
        let output: string[];
        try {
          output = runProgram(card.code, cardInputs(card));
        } catch (error) {
          throw new Error(
            `No se pudo ejecutar el código de ${lesson.id} / ${card.title}: ${
              error instanceof Error ? error.message : String(error)
            }\n${card.code.join("\n")}`
          );
        }
        expect(output, `${lesson.id}/${card.title}: salida del programa`).toEqual(card.output ?? []);
        executed++;
      }
    }
    expect(executed).toBeGreaterThanOrEqual(50);
    expect(nonTerminating).toBeGreaterThanOrEqual(1);
    console.log(`intérprete: programas de tarjetas ejecutados = ${executed}, no terminantes = ${nonTerminating}`);
  });

  it("las explicaciones tienen a lo sumo dos oraciones y nombran el error típico", () => {
    for (const { exercise } of getExercises()) {
      const sentences = exercise.explanation
        .split(/[.!?]+(?=\s|$)/)
        .map((part) => part.trim())
        .filter(Boolean);
      expect(sentences.length, exercise.id).toBeLessThanOrEqual(2);
      expect(exercise.explanation.toLowerCase(), exercise.id).toMatch(
        /típico|tipico|confund|error|equivoc|olvid|descuid|creer|pensar|suele/
      );
    }
  });

  it("no repite preguntas ni programas entre fases", () => {
    const prompts = new Map<string, string>();
    const programs = new Map<string, string>();
    const registerProgram = (lines: readonly string[], owner: string) => {
      const key = normalizeProgram(lines);
      expect(
        programs.get(key),
        `Programa repetido en ${owner} y ${programs.get(key)}`
      ).toBeUndefined();
      programs.set(key, owner);
    };
    for (const lesson of getLessons()) {
      for (const card of lesson.cards ?? []) {
        if (card.code) registerProgram(card.code, `${lesson.id}/${card.title}`);
      }
    }
    for (const { lesson, exercise } of getExercises()) {
      const promptKey = normalizeText(exercise.prompt);
      expect(
        prompts.get(promptKey),
        `Pregunta repetida en ${exercise.id} y ${prompts.get(promptKey)}`
      ).toBeUndefined();
      prompts.set(promptKey, exercise.id);

      let programLines: readonly string[] | undefined;
      if (exercise.kind === "predict_output") programLines = exercise.code;
      if (exercise.kind === "fill_blank") programLines = exercise.codeTemplate;
      if (exercise.kind === "order_steps") programLines = exercise.steps;
      if (programLines) registerProgram(programLines, exercise.id);
    }
  });

  it("does not repeat a card program with the same data in an exercise", () => {
    const cardPrograms = new Map<string, string>();
    for (const lesson of getLessons()) {
      for (const card of lesson.cards ?? []) {
        if (!card.code) continue;
        cardPrograms.set(normalizeProgram(card.code), `${lesson.id}/${card.title}`);
      }
    }
    const violations: string[] = [];
    for (const { exercise } of getExercises()) {
      let lines: readonly string[] | null = null;
      if (exercise.kind === "predict_output") lines = exercise.code;
      if (exercise.kind === "fill_blank") lines = completeTemplate(exercise);
      if (exercise.kind === "order_steps") lines = exercise.steps;
      if (!lines) continue;
      const owner = cardPrograms.get(normalizeProgram(lines));
      if (owner) violations.push(`${exercise.id} repite ${owner}`);
    }
    expect(violations).toEqual([]);
  });

  it("las opciones de multiple choice son únicas y de largo parecido", () => {
    for (const { exercise } of getExercises()) {
      if (exercise.kind !== "mc") continue;
      expect(new Set(exercise.options).size, exercise.id).toBe(exercise.options.length);
      const lengths = exercise.options.map((option) => option.length);
      const shortest = Math.max(1, Math.min(...lengths));
      const longest = Math.max(...lengths);
      expect(
        longest / shortest,
        `${exercise.id}: ${JSON.stringify(exercise.options)}`
      ).toBeLessThanOrEqual(2.5);
    }
  });

  it("las opciones de completar son únicas y de largo parecido", () => {
    for (const { exercise } of getExercises()) {
      if (exercise.kind !== "fill_blank") continue;
      for (const [index, blank] of exercise.blanks.entries()) {
        expect(new Set(blank.options).size, `${exercise.id} blanco ${index + 1}`).toBe(
          blank.options.length
        );
        const lengths = blank.options.map((option) => option.length);
        const shortest = Math.max(1, Math.min(...lengths));
        const longest = Math.max(...lengths);
        expect(
          longest / shortest,
          `${exercise.id} blanco ${index + 1}: ${JSON.stringify(blank.options)}`
        ).toBeLessThanOrEqual(2.5);
      }
    }
  });

  it("no usa jerga ni términos en inglés sin enseñar", () => {
    const text = learnerTexts({
      topics: stageAlgorithms.topics,
      cards: getLessons().flatMap((lesson) => lesson.cards ?? []),
      exercises: getExercises().map(({ exercise }) => exercise)
    })
      .join(" ")
      .toLowerCase();
    for (const term of [
      "índice",
      "indice",
      "cociente",
      "incremento",
      "compila",
      "hardware",
      "slots",
      "slot ",
      "array",
      "arreglo",
      "input",
      "output",
      "test",
      "bug",
      "loop",
      "edge case"
    ]) {
      expect(text, `término sin enseñar o en inglés: ${term}`).not.toContain(term);
    }
  });

  it("introduces O(...) only after the growth idea is clear", () => {
    const lessons = getLessons();
    const firstNotationIndex = lessons.findIndex((lesson) =>
      /\bO\s*\(\s*[^()\n]+\s*\)/.test(learnerTexts(lesson).join("\n"))
    );
    expect(firstNotationIndex).toBeGreaterThanOrEqual(0);
    expect(lessons[firstNotationIndex]!.id).toBe("algo-pasos-4");
    const growthLesson = lessons.find((lesson) => lesson.id === "algo-pasos-3")!;
    const growthText = learnerTexts(growthLesson).join("\n");
    expect(growthText).not.toMatch(/\bO\s*\(/);
    for (const term of ["constante", "logarítmico", "lineal", "cuadrático"]) {
      expect(growthText.toLowerCase(), term).toContain(term);
    }
  });

  it("reparte las respuestas correctas entre las posiciones", () => {
    const positions = [0, 0, 0, 0];
    let total = 0;
    const blankPositions = [0, 0, 0, 0];
    let blankTotal = 0;
    for (const { exercise } of getExercises()) {
      if (exercise.kind === "mc") {
        expect(exercise.correctIndex, exercise.id).toBeGreaterThanOrEqual(0);
        expect(exercise.correctIndex, exercise.id).toBeLessThan(exercise.options.length);
        positions[exercise.correctIndex] = (positions[exercise.correctIndex] ?? 0) + 1;
        total++;
      }
      if (exercise.kind === "fill_blank") {
        for (const blank of exercise.blanks) {
          expect(blank.correctIndex, exercise.id).toBeGreaterThanOrEqual(0);
          expect(blank.correctIndex, exercise.id).toBeLessThan(blank.options.length);
          blankPositions[blank.correctIndex] = (blankPositions[blank.correctIndex] ?? 0) + 1;
          blankTotal++;
        }
      }
    }
    expect(total).toBeGreaterThan(30);
    for (const count of positions) {
      const share = count / total;
      expect(share, `mc positions: ${positions.join("/")}`).toBeGreaterThanOrEqual(0.15);
      expect(share, `mc positions: ${positions.join("/")}`).toBeLessThanOrEqual(0.35);
    }
    expect(blankTotal).toBeGreaterThan(20);
    for (let position = 0; position < 4; position++) {
      const share = (blankPositions[position] ?? 0) / blankTotal;
      expect(share, `blank positions: ${blankPositions.join("/")}`).toBeLessThanOrEqual(0.55);
      if (position < 3) {
        expect(share, `blank positions: ${blankPositions.join("/")}`).toBeGreaterThanOrEqual(0.12);
      }
    }
  });

  it("uses every exercise kind across the section", () => {
    const kinds = new Set(getExercises().map(({ exercise }) => exercise.kind));
    expect([...kinds].sort()).toEqual([
      "fill_blank",
      "mc",
      "order_steps",
      "predict_output",
      "write_code"
    ]);
    const counts = Object.fromEntries(
      ["mc", "fill_blank", "order_steps", "predict_output"].map((kind) => [
        kind,
        getExercises().filter(({ exercise }) => exercise.kind === kind).length
      ])
    );
    expect(counts.mc).toBeGreaterThanOrEqual(30);
    expect(counts.fill_blank).toBeGreaterThanOrEqual(20);
    expect(counts.order_steps).toBeGreaterThanOrEqual(5);
    expect(counts.predict_output).toBeGreaterThanOrEqual(20);
    console.log(`ejercicios por tipo: ${JSON.stringify(counts)}`);
  });
});

describe("bases de algoritmos: programas ejecutados por el intérprete", () => {
  it("every predict_output accepted answer is what the program really prints", () => {
    let executed = 0;
    for (const { lesson, exercise } of getExercises()) {
      if (exercise.kind !== "predict_output") continue;
      const code = exercise.code;
      const inputs = inputsFromPrompt(exercise.prompt);
      let lines: string[];
      try {
        lines = runProgram(code, inputs);
      } catch (error) {
        throw new Error(
          `No se pudo ejecutar ${exercise.id} (${lesson.id}): ${
            error instanceof Error ? error.message : String(error)
          }\n${code.join("\n")}`
        );
      }
      expect(lines.length, `${exercise.id} debería imprimir una sola línea`).toBe(1);
      const actual = normalizeOutput(lines.join("\n"));
      for (const accepted of exercise.acceptedOutputs) {
        expect(actual, `${exercise.id} imprime "${lines.join("\n")}"`).toBe(
          normalizeOutput(accepted)
        );
      }
      executed++;
    }
    expect(executed).toBeGreaterThanOrEqual(20);
    console.log(`intérprete: predict_output ejecutados = ${executed}`);
  });

  it("every completed fill_blank program parses and finishes", () => {
    let executed = 0;
    for (const { lesson, exercise } of getExercises()) {
      if (exercise.kind !== "fill_blank") continue;
      const completed = completeTemplate(exercise);
      const inputs = inputsFromPrompt(exercise.prompt);
      try {
        runProgram(completed, inputs);
      } catch (error) {
        throw new Error(
          `No se pudo ejecutar ${exercise.id} (${lesson.id}): ${
            error instanceof Error ? error.message : String(error)
          }\n${completed.join("\n")}`
        );
      }
      executed++;
    }
    expect(executed).toBeGreaterThanOrEqual(15);
    console.log(`intérprete: fill_blank ejecutados = ${executed}`);
  });

  it("every wrong fill_blank option changes the result or breaks the program", () => {
    let checked = 0;
    for (const { lesson, exercise } of getExercises()) {
      if (exercise.kind !== "fill_blank") continue;
      const inputs = inputsFromPrompt(exercise.prompt);
      const correctLines = completeTemplate(exercise);
      let correctOutput: string;
      try {
        correctOutput = outputKey(runProgram(correctLines, inputs));
      } catch (error) {
        throw new Error(
          `No se pudo ejecutar ${exercise.id} (${lesson.id}): ${
            error instanceof Error ? error.message : String(error)
          }`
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
            `${exercise.id}: la opción "${blank.options[optionIndex]}" del blanco ${
              blankIndex + 1
            } da el mismo resultado que la correcta`
          ).not.toBe(correctOutput);
          checked++;
        }
      }
    }
    expect(checked).toBeGreaterThanOrEqual(30);
    console.log(`intérprete: opciones incorrectas de fill_blank ejecutadas = ${checked}`);
  });

  it("every order_steps program runs and has a single defensible order", () => {
    let executed = 0;
    let adjacentChecks = 0;
    for (const { lesson, exercise } of getExercises()) {
      if (exercise.kind !== "order_steps") continue;
      const steps = exercise.steps;
      expect(steps[0]?.trim(), exercise.id).toBe("INICIO");
      expect(steps[steps.length - 1]?.trim(), exercise.id).toBe("FIN");
      const inputs = inputsFromPrompt(exercise.prompt);
      const uniqueProbes = probeInputSets(steps, inputs);
      const originalOutputs: Array<string | null> = [];
      let originalLines: string[];
      try {
        originalLines = runProgram(steps, inputs);
      } catch (error) {
        throw new Error(
          `No se pudo ejecutar ${exercise.id} (${lesson.id}) ya ordenado: ${
            error instanceof Error ? error.message : String(error)
          }\n${steps.join("\n")}`
        );
      }
      expect(
        originalLines.join("\n").trim().length,
        `${exercise.id} debería imprimir algo`
      ).toBeGreaterThan(0);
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
            const swappedOutput = normalizeOutput(
              runProgram(swapped, uniqueProbes[probeIndex]!).join("\n")
            );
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
    expect(executed).toBeGreaterThanOrEqual(5);
    console.log(
      `intérprete: order_steps ejecutados = ${executed}, intercambios adyacentes verificados = ${adjacentChecks}`
    );
  });

  it("checks every stated comparison count against the interpreter", () => {
    const lessons = getLessons();
    const findCard = (lessonId: string, title: string) => {
      const lesson = lessons.find((item) => item.id === lessonId);
      if (!lesson) throw new Error(`no lesson ${lessonId}`);
      const card = lesson.cards?.find((item) => item.title === title);
      if (!card) throw new Error(`no card ${lessonId}/${title}`);
      return card;
    };
    const findExercise = (id: string) => {
      const found = getExercises().find(({ exercise }) => exercise.id === id);
      if (!found) throw new Error(`no exercise ${id}`);
      return found.exercise;
    };
    interface Claim {
      owner: string;
      expectedComparisons: number;
      program: string[];
      expectedOutput?: string;
    }
    const claims: Claim[] = [];
    const claimedOwners = new Set<string>();
    const addClaim = (claim: Claim) => {
      claims.push(claim);
      claimedOwners.add(claim.owner);
    };
    const cardClaim = (lessonId: string, title: string, expectedComparisons: number) => {
      const card = findCard(lessonId, title);
      if (!card.code) throw new Error(`card ${lessonId}/${title} has no code`);
      addClaim({
        owner: `${lessonId}/${title}`,
        expectedComparisons,
        program: card.code
      });
    };
    cardClaim("algo-pasos-5", "Ejemplo", 2);
    const maxCounterProgram = (data: string[]) => [
      "INICIO",
      `  numeros <- [${data.join(", ")}]`,
      "  mayor <- numeros[1]",
      "  PARA i <- 2 HASTA LONGITUD(numeros) HACER",
      "    SI numeros[i] > mayor ENTONCES",
      "      mayor <- numeros[i]",
      "    FIN SI",
      "  FIN PARA",
      "  ESCRIBIR mayor",
      "FIN"
    ];
    addClaim({
      owner: "algo-pasos-2/Cuánto crece el peor caso",
      expectedComparisons: 1,
      program: maxCounterProgram(["4", "9"]),
      expectedOutput: "9"
    });
    addClaim({
      owner: "algo-pasos-2/Cuánto crece el peor caso",
      expectedComparisons: 4,
      program: maxCounterProgram(["4", "9", "3", "7", "2"]),
      expectedOutput: "9"
    });

    const exerciseClaim = (
      id: string,
      expectedComparisons: number,
      expectedOutput?: string
    ) => {
      const exercise = findExercise(id);
      if (exercise.kind !== "predict_output") throw new Error(`not predict ${id}`);
      addClaim({
        owner: id,
        expectedComparisons,
        program: exercise.code,
        expectedOutput
      });
    };
    exerciseClaim("algo-pasos-2-e3", 2, "2");
    exerciseClaim("algo-pasos-4-e3", 4, "1");
    exerciseClaim("algo-pasos-5-e3", 3, "3");

    for (const claim of claims) {
      const stats = runProgramWithStats(claim.program);
      expect(
        stats.comparisons,
        `${claim.owner}: comparaciones ejecutadas`
      ).toBe(claim.expectedComparisons);
      if (claim.expectedOutput !== undefined) {
        expect(
          normalizeOutput(stats.output.join("\n")),
          `${claim.owner}: salida`
        ).toBe(normalizeOutput(claim.expectedOutput));
      }
    }

    const foundClaims: string[] = [];
    const scan = (owner: string, text: string) => {
      for (const match of text.matchAll(/\b\d+\s+comparaci(?:ón|on|ones)\b/gi)) {
        foundClaims.push(`${owner}: ${match[0]}`);
        if (!claimedOwners.has(owner)) {
          throw new Error(
            `Número de comparaciones sin verificar en ${owner}: "${match[0]}"`
          );
        }
      }
    };
    for (const lesson of lessons) {
      for (const card of lesson.cards ?? []) {
        scan(`${lesson.id}/${card.title}`, `${card.title}\n${card.text}`);
      }
      for (const exercise of lesson.exercises) {
        scan(exercise.id, learnerTexts(exercise).join("\n"));
      }
    }
    expect(foundClaims.length).toBeGreaterThanOrEqual(4);
    console.log(
      `intérprete: afirmaciones de comparaciones verificadas = ${foundClaims.length}`
    );
  });

  it("rejects positions out of range and recursion without a base case", () => {
    expect(() =>
      runProgram(["INICIO", "  datos <- [4, 8]", "  ESCRIBIR datos[3]", "FIN"])
    ).toThrow(/fuera de rango/);
    expect(() =>
      runProgram([
        "FUNCION siempre(n)",
        "  RETORNAR 1 + siempre(n - 1)",
        "FIN FUNCION",
        "INICIO",
        "  ESCRIBIR siempre(2)",
        "FIN"
      ])
    ).toThrow(/llamadas|recursión/);
  });
});

function normalizeLiterals(lines: readonly string[]): string {
  return lines
    .map((line) =>
      line
        .replace(/"[^"]*"/g, '"T"')
        .replace(/\b\d+(?:\.\d+)?\b/g, "N")
        .replace(/\s+/g, " ")
        .trim()
    )
    .filter(Boolean)
    .join("\n")
    .toLowerCase();
}

function usesTextEquality(text: string): boolean {
  return /[=!]=\s*"/.test(text) || /"\s*[=!]=/.test(text);
}

function programUsesTextEquality(exercise: Exercise): boolean {
  let lines: readonly string[] = [];
  if (exercise.kind === "predict_output") lines = exercise.code;
  if (exercise.kind === "fill_blank") lines = exercise.codeTemplate;
  if (exercise.kind === "order_steps") lines = exercise.steps;
  if (lines.length === 0) return false;
  const joined = lines.join("\n");
  if (usesTextEquality(joined)) return true;
  return (
    /[=!]=/.test(joined) &&
    /(?:^|\n)\s*[\p{L}_][\p{L}\p{N}_]*\s*<-\s*"/u.test(joined)
  );
}

function definedIdentifiers(text: string): Set<string> {
  const defined = new Set<string>([
    "Y",
    "O",
    "NO",
    "DIV",
    "MOD",
    "LONGITUD",
    "verdadero",
    "falso"
  ]);
  for (const match of text.matchAll(
    /\b([\p{L}_][\p{L}\p{N}_]*)\s*(?:\[[^\]\n]*\])?\s*<-/gu
  )) {
    defined.add(match[1]!);
  }
  for (const match of text.matchAll(/\bLEER\s+([\p{L}_][\p{L}\p{N}_]*)/gu)) {
    defined.add(match[1]!);
  }
  for (const match of text.matchAll(/\bPARA\s+([\p{L}_][\p{L}\p{N}_]*)\s*<-/gu)) {
    defined.add(match[1]!);
  }
  for (const match of text.matchAll(
    /\bFUNCION\s+([\p{L}_][\p{L}\p{N}_]*)\s*\(([^)]*)\)/gu
  )) {
    defined.add(match[1]!);
    for (const param of match[2]!.split(",")) {
      const name = param.trim();
      if (name) defined.add(name);
    }
  }
  // Variables used as indexes are also defined when the loop declares them.
  for (const match of text.matchAll(/\b([\p{L}_][\p{L}\p{N}_]*)\s*\[/gu)) {
    defined.add(match[1]!);
  }
  return defined;
}

function undefinedNames(option: string, defined: Set<string>): string[] {
  const cleaned = option.replace(/"[^"]*"/g, " ");
  const names = [...cleaned.matchAll(/[\p{L}_][\p{L}\p{N}_]*/gu)].map(
    (match) => match[0]
  );
  return [...new Set(names)].filter((name) => !defined.has(name));
}

describe("bases de algoritmos: defect guards", () => {
  const lessons = getLessons();

  it("matches the diagram vocabulary and scenarios", () => {
    const lessonText = (id: string) =>
      learnerTexts(lessons.find((lesson) => lesson.id === id)!).join("\n");
    expect(lessonText("algo-lineal-1")).toContain("[15, 4, 23, 16, 8]");
    expect(lessonText("algo-lineal-1")).toContain("16");
    expect(lessonText("algo-elegir-2")).toContain("[4, 9, 2, 7]");
    expect(lessonText("algo-pasos-3")).toMatch(/mismos ejes/i);
    const all = lessons.flatMap((lesson) => learnerTexts(lesson)).join("\n");
    expect(all).toMatch(/burbujeo/i);
    expect(all).toMatch(/factorial/i);
    expect(all).toMatch(/finito/i);
    expect(all).toMatch(/inicio supera a fin/i);
    expect(all).not.toMatch(/inicio pasa a fin/i);
  });

  it("does not forward-reference algorithms by name before they are taught", () => {
    const terms = [
      { concept: "busqueda-binaria", pattern: /\bbinaria\b/i, label: "búsqueda binaria" },
      { concept: "orden-burbuja", pattern: /\bburbujeo\b|\bburbuja\b/i, label: "burbujeo" },
      {
        concept: "orden-insercion",
        pattern: /\binserci[oó]n\b|\binserta(?:r|do|da)?\b/i,
        label: "inserción"
      },
      {
        concept: "dividir-conquistar",
        pattern: /\bdividir y conquistar\b/i,
        label: "dividir y conquistar"
      }
    ];
    const violations: string[] = [];
    for (const term of terms) {
      const teachIndex = lessons.findIndex((lesson) =>
        lesson.cards?.some((card) => card.teaches.includes(term.concept))
      );
      expect(teachIndex, `ninguna tarjeta enseña ${term.concept}`).toBeGreaterThanOrEqual(0);
      for (const lesson of lessons.slice(0, teachIndex)) {
        for (const text of learnerTexts(lesson)) {
          if (term.pattern.test(text)) {
            violations.push(
              `${lesson.id}: "${text}" uses ${term.label} before ${lessons[teachIndex]!.id}`
            );
          }
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it("defines DIV and ordered lists before their first use", () => {
    const violations: string[] = [];
    let divDefined = false;
    let orderedDefined = false;
    for (const lesson of lessons) {
      for (const card of lesson.cards ?? []) {
        const text = `${card.title}\n${card.text}`;
        if (!divDefined && /\bDIV\b/.test(text)) {
          if (/divisi[oó]n entera|parte entera/i.test(text)) divDefined = true;
          else violations.push(`${lesson.id}/${card.title} uses DIV before defining integer division`);
        }
        if (!orderedDefined && /\bordenad[ao]s?\b|\bdesordenad[ao]s?\b/i.test(text)) {
          if (/de menor a mayor/i.test(text)) orderedDefined = true;
          else violations.push(`${lesson.id}/${card.title} uses "ordenada" before defining "de menor a mayor"`);
        }
      }
      for (const exercise of lesson.exercises) {
        const text = learnerTexts(exercise).join("\n");
        if (!divDefined && /\bDIV\b/.test(text)) {
          violations.push(`${exercise.id} uses DIV before defining integer division`);
        }
        if (
          !orderedDefined &&
          /\bordenad[ao]s?\b|\bdesordenad[ao]s?\b/i.test(text)
        ) {
          violations.push(`${exercise.id} uses "ordenada" before defining "de menor a mayor"`);
        }
      }
    }
    expect(divDefined).toBe(true);
    expect(orderedDefined).toBe(true);
    expect(violations).toEqual([]);
  });

  it("teaches == on text before its first use", () => {
    const violations: string[] = [];
    let taught = false;
    for (const lesson of lessons) {
      for (const card of lesson.cards ?? []) {
        if (card.teaches.includes("comparacion-textos")) taught = true;
        if (!taught && usesTextEquality(`${card.title}\n${card.text}`)) {
          violations.push(`${lesson.id}/${card.title}`);
        }
      }
      for (const exercise of lesson.exercises) {
        if (!taught && programUsesTextEquality(exercise)) {
          violations.push(exercise.id);
        }
      }
    }
    expect(taught, "ninguna tarjeta enseña la comparación de textos").toBe(true);
    expect(violations).toEqual([]);
  });

  it("does not repeat identical programs with other data across phases", () => {
    const seen = new Map<string, string>();
    const violations: string[] = [];
    const check = (owner: string, lines: readonly string[] | null) => {
      if (!lines || lines.length === 0) return;
      const key = normalizeLiterals(lines);
      const previous = seen.get(key);
      if (previous) {
        violations.push(`${owner} repite el programa de ${previous}`);
      } else {
        seen.set(key, owner);
      }
    };
    for (const lesson of lessons) {
      for (const card of lesson.cards ?? []) {
        check(`${lesson.id}/${card.title}`, card.code ?? null);
      }
      for (const exercise of lesson.exercises) {
        if (exercise.kind === "predict_output") check(exercise.id, exercise.code);
        if (exercise.kind === "fill_blank") check(exercise.id, exercise.codeTemplate);
        if (exercise.kind === "order_steps") check(exercise.id, exercise.steps);
      }
    }
    expect(violations).toEqual([]);
  });

  it("never uses options that name undefined variables", () => {
    const violations: string[] = [];
    for (const { exercise } of getExercises()) {
      if (exercise.kind === "fill_blank") {
        const text = [
          exercise.prompt,
          ...exercise.codeTemplate,
          ...exercise.blanks.flatMap((blank) => blank.options)
        ].join("\n");
        const defined = definedIdentifiers(text);
        for (const [index, blank] of exercise.blanks.entries()) {
          for (const option of blank.options) {
            for (const name of undefinedNames(option, defined)) {
              violations.push(`${exercise.id} blanco ${index + 1}: "${option}" usa ${name}`);
            }
          }
        }
      }
      if (exercise.kind === "mc") {
        const codeLines = [exercise.prompt];
        const defined = definedIdentifiers(codeLines.join("\n"));
        for (const option of exercise.options) {
          const looksLikeCode =
            /^[\p{L}_][\p{L}\p{N}_]*(?:\[[^\]]+\])?\s*(?:<-|[=!<>]=|[+\-*/])/u.test(option) &&
            !/^O\(/.test(option);
          if (!looksLikeCode) continue;
          for (const name of undefinedNames(option, defined)) {
            violations.push(`${exercise.id}: "${option}" usa ${name}`);
          }
        }
      }
    }
    expect(violations).toEqual([]);
  });
});
