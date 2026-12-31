import { describe, it, expect } from "vitest";
import { stagePseudocode } from "../src/pseudocode/index.js";
import {
  LESSON_CARD_VISUALS,
  type Exercise,
  type Lesson,
  type Topic
} from "@learn/shared";
import {
  runProgram,
  inputsFromPrompt,
  normalizeOutput,
  outputKey,
  normalizeText,
  normalizeProgram,
  completeTemplate,
  completeTemplateWithChoices,
  probeInputSets
} from "./helpers/interpreter.js";

const PSEUDOCODE_VISUALS = [
  "algorithm-steps",
  "screen-output",
  "variable-box",
  "keyboard-input",
  "assignment-update",
  "swap-values",
  "true-false",
  "condition-branch",
  "remainder",
  "loop-while",
  "loop-count",
  "accumulator",
  "arithmetic-operators",
  "operator-precedence",
  "logic-gates",
  "nested-condition",
  "nested-loops",
  "function-machine",
  "function-parameters",
  "function-return",
  "counter",
  "trace-table",
  "problem-breakdown"
] as const;

const expectedTopicTitles = [
  "Algoritmos",
  "Mostrar en pantalla",
  "Variables",
  "Leer datos",
  "Operadores",
  "Condicionales",
  "Bucles",
  "Contadores y acumuladores",
  "Funciones",
  "Resolver problemas"
];

function getPseudoStage() {
  return stagePseudocode;
}

function getPseudoLessons(): Lesson[] {
  return getPseudoStage().topics.flatMap((topic: Topic) => topic.lessons);
}

function getPseudoExercises(): Array<{ lesson: Lesson; exercise: Exercise }> {
  return getPseudoLessons().flatMap((lesson) =>
    lesson.exercises.map((exercise) => ({ lesson, exercise }))
  );
}

function cardInputs(card: { text: string; code?: readonly string[] }): string[] {
  if (!card.code?.some((line) => /\bLEER\b/.test(line))) return [];
  const inputs = inputsFromPrompt(card.text);
  if (inputs.length === 0) {
    throw new Error(`Card with LEER lacks quoted input in text: ${card.text}`);
  }
  return inputs;
}

function cardTextHasProgram(text: string): boolean {
  if (/\bINICIO\s*,/.test(text)) return true;
  if (/\bFUNCION\s+[\p{L}_][\p{L}\p{N}_]*\s*\(/u.test(text)) return true;
  if ((text.match(/<-/g) ?? []).length >= 2) return true;
  if (
    /\b(?:ESCRIBIR|LEER|RETORNAR)\b[^.]*?(?:,\s*|\s+y\s+)\s*(?:ESCRIBIR|LEER|RETORNAR|SI|MIENTRAS|PARA|FIN)\b/.test(
      text
    )
  ) {
    return true;
  }
  if (/\bSI\b[^.]*?\bENTONCES\b[^.]*?\b(?:ESCRIBIR|LEER|RETORNAR)\b/.test(text)) {
    return true;
  }
  if (/\bMIENTRAS\b[^.]*?\bHACER\b[^.]*?\bFIN MIENTRAS\b/.test(text)) return true;
  if (/\bPARA\b[^.]*?\bHACER\b[^.]*?\bFIN PARA\b/.test(text)) return true;
  return false;
}

describe("pseudocódigo: estructura de la sección", () => {
  it("tiene los 10 temas del spec en orden, con 5 fases cada uno (50 fases)", () => {
    const stage = getPseudoStage();
    expect(stage.topics.map((topic) => topic.title)).toEqual(expectedTopicTitles);
    expect(stage.topics).toHaveLength(10);
    for (const topic of stage.topics) {
      expect(topic.lessons, topic.title).toHaveLength(5);
    }
    expect(getPseudoLessons()).toHaveLength(50);
  });

  it("mantiene dificultad creciente de 51 a 100 y soundscape en cada fase", () => {
    const lessons = getPseudoLessons();
    lessons.forEach((lesson, index) => {
      expect(lesson.difficulty, lesson.id).toBeGreaterThanOrEqual(51);
      expect(lesson.difficulty, lesson.id).toBeLessThanOrEqual(100);
      expect(lesson.difficulty, lesson.id).toBe(51 + index);
      expect(lesson.soundscape, lesson.id).toBeDefined();
    });
  });

  it("usa títulos de fase cortos y distintos entre sí", () => {
    const titles = getPseudoLessons().map((lesson) => lesson.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const title of titles) {
      expect(title.length, title).toBeLessThanOrEqual(45);
      expect(title.trim().split(/\s+/).length, title).toBeLessThanOrEqual(6);
    }
  });

  it("cada fase tiene 3-4 tarjetas con visual y 3-4 ejercicios, y un ejemplo completo", () => {
    for (const lesson of getPseudoLessons()) {
      expect(lesson.cards, lesson.id).toBeDefined();
      expect(lesson.cards!.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.cards!.length, lesson.id).toBeLessThanOrEqual(4);
      for (const card of lesson.cards!) {
        expect(card.teaches.length, `${lesson.id}: ${card.title}`).toBeGreaterThan(0);
        expect(card.visual, `${lesson.id}: ${card.title}`).toBeDefined();
        expect(LESSON_CARD_VISUALS, `${lesson.id}: ${card.title}`).toContain(card.visual);
        expect(
          (PSEUDOCODE_VISUALS as readonly string[]).includes(card.visual!),
          `${lesson.id}: ${card.title} usa un visual que no es de pseudocódigo`
        ).toBe(true);
        expect(card.text.trim().split(/\s+/).length, `${lesson.id}: ${card.title}`).toBeLessThanOrEqual(40);
      }
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.exercises.filter((e) => e.kind !== "write_code").length, lesson.id).toBeLessThanOrEqual(4);
      const wholeLesson = JSON.stringify(lesson);
      expect(wholeLesson, `${lesson.id} no muestra un ejemplo completo`).toMatch(/\bINICIO\b/);
      expect(wholeLesson, `${lesson.id} no muestra un ejemplo completo`).toMatch(/\bFIN\b/);
    }
  });

  it("cada diagrama exige conceptos que se enseñaron antes o en la misma tarjeta", () => {
    const visualConcepts: Record<string, readonly string[]> = {
      "algorithm-steps": ["definicion-algoritmo"],
      "screen-output": ["estructura-algoritmo", "escribir-salida"],
      "variable-box": ["variables"],
      "keyboard-input": ["leer-entrada", "variables"],
      "assignment-update": [
        "variables",
        "asignacion",
        "asignacion-sobrescribe",
        "expresiones-aritmeticas"
      ],
      "swap-values": [
        "variables-auxiliares",
        "variables",
        "asignacion",
        "asignacion-sobrescribe"
      ],
      "true-false": ["comparaciones"],
      "condition-branch": ["condicion-si", "comparaciones"],
      "remainder": ["operador-mod", "expresiones-aritmeticas"],
      "loop-while": [
        "mientras-bucle",
        "comparaciones",
        "expresiones-aritmeticas",
        "asignacion",
        "asignacion-sobrescribe"
      ],
      "loop-count": ["para-bucle", "variables", "asignacion"],
      "arithmetic-operators": ["expresiones-aritmeticas"],
      "operator-precedence": ["expresiones-aritmeticas", "precedencia-operatoria"],
      "logic-gates": ["operadores-logicos"],
      "nested-condition": ["condicional-anidada", "condicion-si", "comparaciones"],
      "nested-loops": ["bucle-anidado", "para-bucle", "variables", "asignacion"],
      "function-machine": [
        "estructura-algoritmo",
        "funcion",
        "fin-funcion",
        "llamada-funcion",
        "escribir-salida"
      ],
      "function-parameters": ["funcion", "parametros", "llamada-funcion"],
      "function-return": [
        "funcion",
        "fin-funcion",
        "parametros",
        "retornar",
        "llamada-funcion",
        "asignacion",
        "expresiones-aritmeticas"
      ],
      counter: ["contador-bucle", "variables"],
      accumulator: ["acumulador-bucle", "variables", "expresiones-aritmeticas"],
      "trace-table": ["rastreo-tabla", "variables"],
      "problem-breakdown": ["dividir-problema"]
    };
    const taught = new Set<string>();
    const lessons = getPseudoLessons();
    const operatorsLessonIndex = lessons.findIndex((lesson) => lesson.id === "s1-aritmetica");
    expect(operatorsLessonIndex).toBeGreaterThanOrEqual(0);
    lessons.forEach((lesson, lessonIndex) => {
      for (const card of lesson.cards ?? []) {
        const visual = card.visual!;
        expect(visualConcepts[visual], `${lesson.id} / ${card.title}: visual sin tabla de conceptos`).toBeDefined();
        if (lessonIndex < operatorsLessonIndex) {
          expect(visual, `${lesson.id} / ${card.title}: assignment-update solo desde operadores`).not.toBe(
            "assignment-update"
          );
        }
        const available = new Set([...taught, ...card.teaches]);
        for (const concept of visualConcepts[visual]!) {
          expect(
            available.has(concept),
            `${lesson.id} / ${card.title} (${visual}) muestra "${concept}" antes de que una tarjeta lo enseñe`
          ).toBe(true);
        }
        for (const concept of card.teaches) taught.add(concept);
      }
    });
  });

  it("usa todos los visuales de pseudocódigo", () => {
    const used = new Set<string>();
    for (const lesson of getPseudoLessons()) {
      for (const card of lesson.cards ?? []) used.add(card.visual!);
    }
    expect([...used].sort()).toEqual([...PSEUDOCODE_VISUALS].sort());
  });

  it("las explicaciones tienen a lo sumo dos oraciones y nombran el error típico", () => {
    for (const lesson of getPseudoLessons()) {
      for (const exercise of lesson.exercises) {
        const sentences = exercise.explanation
          .split(/[.!?]+(?=\s|$)/)
          .map((part) => part.trim())
          .filter(Boolean);
        expect(sentences.length, exercise.id).toBeLessThanOrEqual(2);
        expect(exercise.explanation.toLowerCase(), exercise.id).toMatch(
          /típico|tipico|confund|error|equivoc|olvid|descuid|creer|pensar|suele/
        );
      }
    }
  });

  it("no repite preguntas ni programas entre fases", () => {
    const prompts = new Map<string, string>();
    const programs = new Map<string, string>();
    for (const { lesson, exercise } of getPseudoExercises()) {
      const promptKey = normalizeText(exercise.prompt);
      expect(prompts.get(promptKey), `Pregunta repetida en ${exercise.id} y ${prompts.get(promptKey)}`).toBeUndefined();
      prompts.set(promptKey, exercise.id);

      let programLines: readonly string[] | undefined;
      if (exercise.kind === "predict_output") programLines = exercise.code;
      if (exercise.kind === "fill_blank") programLines = exercise.codeTemplate;
      if (exercise.kind === "order_steps") programLines = exercise.steps;
      if (programLines) {
        const key = normalizeProgram(programLines);
        expect(programs.get(key), `Programa repetido en ${exercise.id} (${lesson.id}) y ${programs.get(key)}`).toBeUndefined();
        programs.set(key, exercise.id);
      }
    }
  });

  it("las opciones de multiple choice son únicas y de largo parecido", () => {
    for (const { exercise } of getPseudoExercises()) {
      if (exercise.kind !== "mc") continue;
      expect(new Set(exercise.options).size, exercise.id).toBe(exercise.options.length);
      const lengths = exercise.options.map((option) => option.length);
      const shortest = Math.max(1, Math.min(...lengths));
      const longest = Math.max(...lengths);
      expect(longest / shortest, `${exercise.id}: ${JSON.stringify(exercise.options)}`).toBeLessThanOrEqual(2.5);
    }
  });

  it("no usa jerga ni términos en inglés sin enseñar", () => {
    const text = JSON.stringify(getPseudoStage()).toLowerCase();
    for (const term of [
      "índice",
      "cociente",
      "incremento",
      "compila",
      "hardware",
      "slots",
      "slot ",
      "no juntes",
      "confirma el valor",
      "pierde el bucle y no termina"
    ]) {
      expect(text, `término sin enseñar o retirado: ${term}`).not.toContain(term);
    }
  });

  it("enseña / en una tarjeta antes de pedirlo en ejercicios", () => {
    let divisionTaught = false;
    let foundCard = false;
    for (const lesson of getPseudoLessons()) {
      for (const card of lesson.cards ?? []) {
        if (card.text.includes("/")) divisionTaught = true;
        if (card.title === "Operaciones básicas" && lesson.id === "s1-aritmetica") {
          foundCard = true;
          for (const symbol of ["+", "-", "*", "/"]) {
            expect(card.text, `s1-aritmetica debe enseñar ${symbol}`).toContain(symbol);
          }
          expect(card.text).toContain("8 / 2 da 4");
        }
      }
      for (const exercise of lesson.exercises) {
        if (JSON.stringify(exercise).includes("/")) {
          expect(divisionTaught, `${exercise.id} usa / antes de que una tarjeta lo enseñe`).toBe(true);
        }
      }
    }
    expect(foundCard).toBe(true);
  });

  it("enseña que las funciones se definen antes de INICIO", () => {
    const lesson = getPseudoLessons().find((item) => item.id === "pseudo-funciones-1");
    expect(lesson).toBeDefined();
    expect(
      lesson!.cards!.some((card) => /antes de INICIO|fuera del programa principal/i.test(card.text))
    ).toBe(true);
  });

  it("escribe los programas en code con sangría de dos espacios y sin programas en text", () => {
    for (const lesson of getPseudoLessons()) {
      expect(
        (lesson.cards ?? []).some((card) => card.code),
        `${lesson.id}: debería tener al menos una tarjeta con código`
      ).toBe(true);
      for (const card of lesson.cards ?? []) {
        expect(card.text, `${lesson.id}/${card.title}: ejemplo completo en texto`).not.toMatch(
          /Ejemplo completo:/i
        );
        expect(card.text, `${lesson.id}/${card.title}: ejemplo en texto`).not.toMatch(
          /^\s*Ejemplo\s*:/i
        );
        expect(
          cardTextHasProgram(card.text),
          `${lesson.id}/${card.title}: programa en texto: ${card.text}`
        ).toBe(false);
        if (!card.code) continue;
        const sentences = card.text
          .split(/[.!?]+(?=\s|$)/)
          .map((part) => part.trim())
          .filter(Boolean);
        expect(
          sentences.length,
          `${lesson.id}/${card.title}: más de dos oraciones en text`
        ).toBeLessThanOrEqual(2);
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

  it("reparte las respuestas correctas entre las posiciones", () => {
    const positions = [0, 0, 0, 0];
    let total = 0;
    for (const { exercise } of getPseudoExercises()) {
      if (exercise.kind !== "mc") continue;
      expect(exercise.correctIndex, exercise.id).toBeGreaterThanOrEqual(0);
      expect(exercise.correctIndex, exercise.id).toBeLessThan(exercise.options.length);
      positions[exercise.correctIndex] = (positions[exercise.correctIndex] ?? 0) + 1;
      total++;
    }
    expect(total).toBeGreaterThan(30);
    for (const count of positions) {
      expect(count / total).toBeGreaterThanOrEqual(0.1);
      expect(count / total).toBeLessThanOrEqual(0.4);
    }
  });
});

describe("pseudocódigo: programas ejecutados por el intérprete", () => {
  it("every predict_output accepted answer is what the program really prints", () => {
    let executed = 0;
    for (const { lesson, exercise } of getPseudoExercises()) {
      if (exercise.kind !== "predict_output") continue;
      const code = exercise.code;
      const inputs = inputsFromPrompt(exercise.prompt);
      let lines: string[];
      try {
        lines = runProgram(code, inputs);
      } catch (error) {
        throw new Error(
          `No se pudo ejecutar ${exercise.id} (${lesson.id}): ${error instanceof Error ? error.message : String(error)}\n${code.join("\n")}`
        );
      }
      expect(lines.length, `${exercise.id} debería imprimir una sola línea`).toBe(1);
      const actual = normalizeOutput(lines.join("\n"));
      for (const accepted of exercise.acceptedOutputs) {
        expect(actual, `${exercise.id} imprime "${lines.join("\n")}"`).toBe(normalizeOutput(accepted));
      }
      executed++;
    }
    expect(executed).toBeGreaterThan(20);
    console.log(`intérprete: predict_output ejecutados = ${executed}`);
  });

  it("every completed fill_blank program parses and finishes", () => {
    let executed = 0;
    for (const { lesson, exercise } of getPseudoExercises()) {
      if (exercise.kind !== "fill_blank") continue;
      const completed = completeTemplate(exercise);
      const inputs = inputsFromPrompt(exercise.prompt);
      try {
        runProgram(completed, inputs);
      } catch (error) {
        throw new Error(
          `No se pudo ejecutar ${exercise.id} (${lesson.id}): ${error instanceof Error ? error.message : String(error)}\n${completed.join("\n")}`
        );
      }
      executed++;
    }
    expect(executed).toBeGreaterThan(10);
    console.log(`intérprete: fill_blank ejecutados = ${executed}`);
  });

  it("rechaza una función definida después de INICIO", () => {
    expect(() =>
      runProgram([
        "INICIO",
        "FUNCION tarde()",
        "  ESCRIBIR 1",
        "FIN FUNCION",
        "tarde()",
        "FIN"
      ])
    ).toThrow(/antes de INICIO/);
  });

  it("la indentación es cosmética: los bloques los marcan las palabras clave", () => {
    const normal = ["INICIO", "SI 2 > 1 ENTONCES", "ESCRIBIR \"Sí\"", "FIN SI", "FIN"];
    const weird = ["INICIO", "      SI 2 > 1 ENTONCES", "  ESCRIBIR \"Sí\"", "        FIN SI", " FIN"];
    expect(runProgram(weird)).toEqual(runProgram(normal));
    expect(runProgram(normal)).toEqual(["Sí"]);
  });

  it("every wrong fill_blank option changes the result or breaks the program", () => {
    let checked = 0;
    for (const { lesson, exercise } of getPseudoExercises()) {
      if (exercise.kind !== "fill_blank") continue;
      const inputs = inputsFromPrompt(exercise.prompt);
      const correctLines = completeTemplate(exercise);
      let correctOutput: string;
      try {
        correctOutput = outputKey(runProgram(correctLines, inputs));
      } catch (error) {
        throw new Error(
          `No se pudo ejecutar ${exercise.id} (${lesson.id}): ${error instanceof Error ? error.message : String(error)}`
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
            `${exercise.id}: la opción "${blank.options[optionIndex]}" del blanco ${blankIndex + 1} da el mismo resultado que la correcta`
          ).not.toBe(correctOutput);
          checked++;
        }
      }
    }
    expect(checked).toBeGreaterThan(30);
    console.log(`intérprete: opciones incorrectas de fill_blank ejecutadas = ${checked}`);
  });

  it("every complete order_steps program runs and has one defensible order", () => {
    let executed = 0;
    let adjacentChecks = 0;
    for (const { lesson, exercise } of getPseudoExercises()) {
      if (exercise.kind !== "order_steps") continue;
      const steps = exercise.steps;
      const last = steps[steps.length - 1]?.trim();
      const complete =
        last === "FIN" && steps.some((step) => step.trim() === "INICIO");
      if (!complete) continue;
      const inputs = inputsFromPrompt(exercise.prompt);
      const uniqueProbes = probeInputSets(steps, inputs);
      const originalOutputs: Array<string | null> = [];
      let originalLines: string[];
      try {
        originalLines = runProgram(steps, inputs);
      } catch (error) {
        throw new Error(
          `No se pudo ejecutar ${exercise.id} (${lesson.id}) ya ordenado: ${error instanceof Error ? error.message : String(error)}\n${steps.join("\n")}`
        );
      }
      expect(originalLines.join("\n").trim().length, `${exercise.id} debería imprimir algo`).toBeGreaterThan(0);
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
            const swappedOutput = normalizeOutput(runProgram(swapped, uniqueProbes[probeIndex]!).join("\n"));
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
    expect(executed).toBeGreaterThan(5);
    console.log(
      `intérprete: order_steps completos ejecutados = ${executed}, intercambios adyacentes verificados = ${adjacentChecks}`
    );
  });
});


describe("pseudocódigo: programas de tarjetas ejecutados por el intérprete", () => {
  it("executes every card program and compares its output exactly", () => {
    let executed = 0;
    for (const lesson of getPseudoLessons()) {
      for (const card of lesson.cards ?? []) {
        if (!card.code) continue;
        const hasPrint = card.code.some((line) => /\bESCRIBIR\b/.test(line));
        if (hasPrint) {
          expect(
            card.output,
            `${lesson.id}/${card.title}: falta output para un programa con ESCRIBIR`
          ).toBeDefined();
        }
        let output: string[];
        try {
          output = runProgram([...card.code], cardInputs(card));
        } catch (error) {
          throw new Error(
            `No se pudo ejecutar el código de ${lesson.id} / ${card.title}: ${
              error instanceof Error ? error.message : String(error)
            }\n${card.code.join("\n")}`
          );
        }
        expect(output, `${lesson.id}/${card.title}: salida del programa`).toEqual(
          card.output ?? []
        );
        executed++;
      }
    }
    expect(executed).toBeGreaterThanOrEqual(50);
    console.log(`intérprete: programas de tarjetas de pseudocódigo ejecutados = ${executed}`);
  });

  it("no repite un programa de tarjeta con el mismo dato en un ejercicio", () => {
    const cardPrograms = new Map<string, string>();
    for (const lesson of getPseudoLessons()) {
      for (const card of lesson.cards ?? []) {
        if (!card.code) continue;
        const key = normalizeProgram(card.code);
        expect(
          cardPrograms.get(key),
          `Programa de tarjeta repetido en ${lesson.id}/${card.title} y ${cardPrograms.get(key)}`
        ).toBeUndefined();
        cardPrograms.set(key, `${lesson.id}/${card.title}`);
      }
    }
    const violations: string[] = [];
    for (const { exercise } of getPseudoExercises()) {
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
});
