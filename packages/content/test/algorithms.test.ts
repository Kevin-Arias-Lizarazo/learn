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
  return JSON.stringify(lesson);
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

function cardExampleLines(text: string): string[] | null {
  const marker = "Ejemplo completo:";
  const start = text.indexOf(marker);
  if (start < 0) return null;
  const rest = text.slice(start + marker.length).trim();
  const end = rest.indexOf(".");
  if (end < 0) throw new Error(`Ejemplo sin punto final: ${text}`);
  return rest
    .slice(0, end)
    .split(";")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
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
      expect(lesson.exercises.length, lesson.id).toBeLessThanOrEqual(4);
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

  it("runs every complete card example (between 'Ejemplo completo:' and the period)", () => {
    let examples = 0;
    for (const lesson of getLessons()) {
      const cardsWithExample = (lesson.cards ?? []).filter((card) =>
        card.text.includes("Ejemplo completo:")
      );
      expect(cardsWithExample.length, `${lesson.id}: falta un ejemplo completo en una tarjeta`).toBeGreaterThan(0);
      for (const card of cardsWithExample) {
        const lines = cardExampleLines(card.text);
        expect(lines, `${lesson.id}: ${card.title}`).not.toBeNull();
        expect(lines!.includes("INICIO"), `${lesson.id}: ${card.title}`).toBe(true);
        expect(lines![lines!.length - 1], `${lesson.id}: ${card.title}`).toBe("FIN");
        try {
          const output = runProgram(lines!);
          expect(output.length, `${lesson.id}: ${card.title} no muestra nada`).toBeGreaterThan(0);
          const tail = card.text.slice(card.text.indexOf("Ejemplo completo:") + "Ejemplo completo:".length).trim();
          const afterCode = tail.slice(tail.indexOf(".") + 1).trim();
          const shown = afterCode.match(/^Muestra ([^.;:]+)[.;]/);
          if (shown && !/[,]| y después /.test(shown[1]!)) {
            expect(
              normalizeOutput(output.join(" ")),
              `${lesson.id}: ${card.title} dice "Muestra ${shown[1]}" pero imprime "${output.join(" ")}"`
            ).toBe(normalizeOutput(shown[1]!));
          }
        } catch (error) {
          throw new Error(
            `No se pudo ejecutar el ejemplo de ${lesson.id} / ${card.title}: ${
              error instanceof Error ? error.message : String(error)
            }\n${lines!.join("\n")}`
          );
        }
        examples++;
      }
    }
    expect(examples).toBeGreaterThanOrEqual(50);
    console.log(`intérprete: ejemplos completos de tarjetas ejecutados = ${examples}`);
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
        const cardLines = cardExampleLines(card.text);
        if (cardLines) registerProgram(cardLines, `${lesson.id}/${card.title}`);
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
      "predict_output"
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
    const claimed = new Map<string, Claim>();
    const cardClaim = (lessonId: string, title: string, expectedComparisons: number) => {
      const card = findCard(lessonId, title);
      const lines = cardExampleLines(card.text)!;
      claimed.set(`${lessonId}/${title}`, {
        owner: `${lessonId}/${title}`,
        expectedComparisons,
        program: lines
      });
    };
    cardClaim("algo-pasos-2", "Ejemplo completo", 1);
    cardClaim("algo-pasos-5", "Ejemplo completo", 2);

    const exerciseClaim = (
      id: string,
      expectedComparisons: number,
      expectedOutput?: string
    ) => {
      const exercise = findExercise(id);
      if (exercise.kind !== "predict_output") throw new Error(`not predict ${id}`);
      claimed.set(id, {
        owner: id,
        expectedComparisons,
        program: exercise.code,
        expectedOutput
      });
    };
    exerciseClaim("algo-pasos-2-e3", 2, "2");
    exerciseClaim("algo-pasos-4-e3", 4, "1");
    exerciseClaim("algo-pasos-5-e3", 3, "3");

    for (const claim of claimed.values()) {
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
        if (!claimed.has(owner)) {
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
