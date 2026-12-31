import { describe, it, expect } from "vitest";
import { stageParadigms } from "../src/paradigms/index.js";
import { LEARN_PATH } from "../src/index.js";
import {
  LESSON_CARD_VISUALS,
  type Exercise,
  type Lesson,
  type Topic
} from "@learn/shared";
import {
  inputsFromPrompt,
  normalizeOutput,
  outputKey,
  normalizeText,
  normalizeProgram,
  completeTemplate,
  completeTemplateWithChoices,
  probeInputSets
} from "./helpers/interpreter.js";
import { runParadigmProgram } from "./helpers/paradigms.js";

const PARADIGM_VISUALS = [
  "paradigm-lenses",
  "state-changes",
  "structured-blocks",
  "procedure-reuse",
  "how-vs-what",
  "query-filter",
  "object-message",
  "objects-collaborate",
  "pure-function",
  "function-pipeline",
  "facts-rules",
  "event-flow",
  "reactive-cells",
  "paradigm-mix"
] as const;

const TOPIC_TITLES = [
  "Qué es un paradigma",
  "Imperativo: órdenes y estado",
  "Estructurado y por funciones",
  "Declarativo: decir qué",
  "Objetos",
  "Funcional",
  "Lógico",
  "Eventos y reactivo",
  "Comparar soluciones",
  "Elegir y combinar"
];

const TOPIC_IDS = [
  "para-que-es",
  "para-imperativo",
  "para-estructurado",
  "para-declarativo",
  "para-objetos",
  "para-funcional",
  "para-logico",
  "para-eventos",
  "para-comparar",
  "para-elegir"
];

const LESSON_TITLES = TOPIC_TITLES.length * 5;

const VISUAL_CONCEPTS: Record<string, readonly string[]> = {
  "paradigm-lenses": ["paradigma"],
  "state-changes": ["estado-programa", "paradigma-imperativo"],
  "structured-blocks": ["programacion-estructurada"],
  "procedure-reuse": ["programa-por-funciones"],
  "how-vs-what": ["como-y-que"],
  "query-filter": ["consulta-declarativa"],
  "object-message": ["objeto", "mensaje"],
  "objects-collaborate": ["objetos-colaboran"],
  "pure-function": ["funcion-pura"],
  "function-pipeline": ["funciones-encadenadas"],
  "facts-rules": ["hecho-logico", "regla-logica"],
  "event-flow": ["evento"],
  "reactive-cells": ["valor-reactivo"],
  "paradigm-mix": ["multiparadigma"]
};

function getLessons(): Lesson[] {
  return stageParadigms.topics.flatMap((topic: Topic) => topic.lessons);
}

function getExercises(): Array<{ lesson: Lesson; exercise: Exercise }> {
  return getLessons().flatMap((lesson) =>
    lesson.exercises.map((exercise) => ({ lesson, exercise }))
  );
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

function handlerEvents(code: readonly string[]): string[] {
  return code
    .map((line) => line.trim())
    .filter((line) => /^CUANDO\s+.+?\s+HACER$/.test(line))
    .map((line) => line.replace(/^CUANDO\s+/, "").replace(/\s+HACER$/, "").trim());
}

function eventsFromText(code: readonly string[], text: string): string[] {
  const names = handlerEvents(code);
  if (names.length === 0) return [];
  const quoted = [...text.matchAll(/"([^"]*)"/g)].map((match) => match[1]!);
  return quoted.filter((value) => names.includes(value));
}

function runOptions(code: readonly string[], text: string): { inputs: string[]; events: string[] } {
  const inputs = code.some((line) => /\bLEER\b/.test(line)) ? inputsFromPrompt(text) : [];
  const events = eventsFromText(code, text);
  return { inputs, events };
}

function runCode(code: readonly string[], text: string): string[] {
  return runParadigmProgram(code, runOptions(code, text));
}

function cardCode(card: { code?: readonly string[] }): string {
  return (card.code ?? []).join("\n");
}

const PARADIGM_SYNTAX_RULES: ReadonlyArray<{ concept: string; pattern: RegExp }> = [
  { concept: "tabla-datos", pattern: /\bTABLA\b/ },
  { concept: "consulta-declarativa", pattern: /\bMOSTRAR\b/ },
  { concept: "objeto", pattern: /\bOBJETO\b|\bACCION\b/ },
  { concept: "mensaje", pattern: /\b[\p{L}_][\p{L}\p{N}_]*\.[\p{L}_]/u },
  { concept: "filtrar-lista", pattern: /\bFILTRAR\b/ },
  { concept: "transformar-lista", pattern: /\bTRANSFORMAR\b/ },
  { concept: "sumar-lista", pattern: /\bSUMAR\b/ },
  {
    concept: "hecho-logico",
    pattern:
      /(?:^|\n)\s*[a-záéíóúñ][a-záéíóúñ\w]*\((?:[A-Z][\w]*|[A-Z])(?:\s*,\s*(?:[A-Z][\w]*|[A-Z]))*\)\s*(?=\n|$)/u
  },
  {
    concept: "regla-logica",
    pattern: /(?:^|\n)\s*[a-záéíóúñ][a-záéíóúñ\w]*\([^)\n]*\)\s+SI\s+/u
  },
  {
    concept: "pregunta-logica",
    pattern: /¿\s*[a-záéíóúñ][a-záéíóúñ\w]*\([^?\n]*\)\s*\?/u
  },
  { concept: "evento", pattern: /\bCUANDO\b/ },
  { concept: "valor-reactivo", pattern: /\bSIEMPRE\b/ }
];

function detectParadigmConcepts(text: string): Set<string> {
  const found = new Set<string>();
  for (const rule of PARADIGM_SYNTAX_RULES) {
    if (rule.pattern.test(text)) found.add(rule.concept);
  }
  return found;
}

interface GuardCard {
  title: string;
  text: string;
  code?: readonly string[];
  tryIt?: { code: readonly string[]; hint?: string };
  teaches: readonly string[];
}
interface GuardExercise {
  id: string;
  kind: string;
  prompt: string;
  options?: readonly string[];
  code?: readonly string[];
  codeTemplate?: readonly string[];
  steps?: readonly string[];
  starter?: readonly string[];
  solution?: readonly string[];
  blanks?: ReadonlyArray<{ options: readonly string[] }>;
  concept: string;
  requires: readonly string[];
}
interface GuardLesson {
  id: string;
  cards?: readonly GuardCard[];
  exercises: readonly GuardExercise[];
}
interface GuardTopic {
  id: string;
  lessons: readonly GuardLesson[];
}
interface GuardStage {
  id: string;
  dependsOn: readonly string[];
  topics: readonly GuardTopic[];
}

function exerciseTexts(exercise: GuardExercise): string[] {
  const texts: string[] = [exercise.prompt];
  if (exercise.options) texts.push(...exercise.options);
  if (exercise.code) texts.push(...exercise.code);
  if (exercise.codeTemplate) texts.push(...exercise.codeTemplate);
  if (exercise.steps) texts.push(...exercise.steps);
  if (exercise.starter) texts.push(...exercise.starter);
  if (exercise.solution) texts.push(...exercise.solution);
  if (exercise.blanks) {
    for (const blank of exercise.blanks) texts.push(...blank.options);
  }
  return texts;
}

function paradigmGuardViolations(stages: readonly GuardStage[]): string[] {
  const byId = new Map(stages.map((stage) => [stage.id, stage]));
  const ownTaught = new Map<string, Set<string>>();
  for (const stage of stages) {
    const taught = new Set<string>();
    for (const topic of stage.topics) {
      for (const lesson of topic.lessons) {
        for (const card of lesson.cards ?? []) {
          for (const concept of card.teaches) taught.add(concept);
        }
      }
    }
    ownTaught.set(stage.id, taught);
  }
  const cache = new Map<string, Set<string>>();
  const taughtWithDeps = (stageId: string): Set<string> => {
    const cached = cache.get(stageId);
    if (cached) return cached;
    const taught = new Set<string>(ownTaught.get(stageId) ?? []);
    for (const dep of byId.get(stageId)?.dependsOn ?? []) {
      for (const concept of taughtWithDeps(dep)) taught.add(concept);
    }
    cache.set(stageId, taught);
    return taught;
  };
  const order: string[] = [];
  const visited = new Set<string>();
  const visit = (id: string): void => {
    if (visited.has(id)) return;
    visited.add(id);
    for (const dep of byId.get(id)?.dependsOn ?? []) visit(dep);
    order.push(id);
  };
  for (const stage of stages) visit(stage.id);

  const violations: string[] = [];
  for (const stageId of order) {
    const stage = byId.get(stageId)!;
    const taught = new Set<string>();
    for (const dep of stage.dependsOn) {
      for (const concept of taughtWithDeps(dep)) taught.add(concept);
    }
    for (const topic of stage.topics) {
      for (const lesson of topic.lessons) {
        for (const card of lesson.cards ?? []) {
          for (const concept of card.teaches) taught.add(concept);
          const cardText = [card.title, card.text, ...(card.code ?? []), ...(card.tryIt?.code ?? []), card.tryIt?.hint ?? ""].join("\n");
          for (const concept of detectParadigmConcepts(cardText)) {
            if (!taught.has(concept)) {
              violations.push(
                `Card "${card.title}" in lesson "${lesson.id}" uses "${concept}" before declaring and teaching it`
              );
            }
          }
        }
        for (const exercise of lesson.exercises) {
          const declared = new Set([exercise.concept, ...exercise.requires]);
          const detected = detectParadigmConcepts(exerciseTexts(exercise).join("\n"));
          for (const concept of detected) {
            if (!declared.has(concept)) {
              violations.push(
                `Exercise "${exercise.id}" in lesson "${lesson.id}" uses "${concept}" without declaring it in concept/requires`
              );
            } else if (!taught.has(concept)) {
              violations.push(
                `Exercise "${exercise.id}" in lesson "${lesson.id}" uses "${concept}" before it is taught`
              );
            }
          }
        }
      }
    }
  }
  return violations;
}

describe("notación de paradigmas: ejemplos del spec", () => {
  it("TABLA y MOSTRAR filtran filas y muestran una salida por fila que coincide", () => {
    const code = [
      "TABLA alumnos: nombre, nota",
      '  "Ana", 8',
      '  "Luz", 4',
      '  "Leo", 6',
      "FIN TABLA",
      "",
      "MOSTRAR nombre DE alumnos DONDE nota >= 6"
    ];
    expect(runParadigmProgram(code)).toEqual(["Ana", "Leo"]);
  });

  it("OBJETO y ACCION guardan saldo y responden al mensaje", () => {
    const code = [
      "OBJETO cuenta",
      "  saldo <- 100",
      "  ACCION depositar(monto)",
      "    saldo <- saldo + monto",
      "  FIN ACCION",
      "FIN OBJETO",
      "",
      "INICIO",
      "  cuenta.depositar(50)",
      "  ESCRIBIR cuenta.saldo",
      "FIN"
    ];
    expect(runParadigmProgram(code)).toEqual(["150"]);
  });

  it("FILTRAR deja los pares de [1, 2, 3, 4] y no cambia la lista original", () => {
    const code = [
      "FUNCION esPar(n)",
      "  RETORNAR n MOD 2 == 0",
      "FIN FUNCION",
      "INICIO",
      "  pares <- FILTRAR([1, 2, 3, 4], esPar)",
      "  ESCRIBIR pares",
      "  ESCRIBIR LONGITUD(pares)",
      "FIN"
    ];
    expect(runParadigmProgram(code)).toEqual(["[2, 4]", "2"]);
  });

  it("TRANSFORMAR y SUMAR producen listas nuevas y el total", () => {
    const code = [
      "FUNCION doble(n)",
      "  RETORNAR n * 2",
      "FIN FUNCION",
      "INICIO",
      "  numeros <- [1, 2, 3, 4]",
      "  dobles <- TRANSFORMAR(numeros, doble)",
      "  ESCRIBIR dobles",
      "  ESCRIBIR SUMAR(dobles)",
      "  ESCRIBIR SUMAR(numeros)",
      "FIN"
    ];
    expect(runParadigmProgram(code)).toEqual(["[2, 4, 6, 8]", "20", "10"]);
  });

  it("hechos, reglas y preguntas deducen abuela(Ana, X) y niegan lo que no se deduce", () => {
    const code = [
      "madre(Ana, Luz)",
      "madre(Luz, Leo)",
      "abuela(X, Z) SI madre(X, Y) Y madre(Y, Z)",
      "¿abuela(Ana, X)?",
      "¿madre(Leo, Ana)?"
    ];
    expect(runParadigmProgram(code)).toEqual(["X = Leo", "falso"]);
  });

  it("CUANDO ejecuta la reacción por cada evento de la lista dada", () => {
    const code = [
      "carrito <- 0",
      "CUANDO tocan comprar HACER",
      "  carrito <- carrito + 1",
      "  ESCRIBIR carrito",
      "FIN CUANDO"
    ];
    expect(
      runParadigmProgram(code, { events: ["tocan comprar", "tocan comprar"] })
    ).toEqual(["1", "2"]);
  });

  it("SIEMPRE recalcula total cuando cambia un valor del que depende", () => {
    const code = [
      "INICIO",
      "  precio <- 10",
      "  cantidad <- 2",
      "  SIEMPRE total = precio * cantidad",
      "  cantidad <- 3",
      "  ESCRIBIR total",
      "FIN"
    ];
    expect(runParadigmProgram(code)).toEqual(["30"]);
  });

  it("<- conserva el valor viejo mientras SIEMPRE lo actualiza", () => {
    const oldValue = [
      "INICIO",
      "  precio <- 10",
      "  cantidad <- 2",
      "  total <- precio * cantidad",
      "  cantidad <- 3",
      "  ESCRIBIR total",
      "FIN"
    ];
    expect(runParadigmProgram(oldValue)).toEqual(["20"]);
  });
});

describe("paradigmas: estructura de la sección", () => {
  it("has exactly the 10 spec topics in order, with 5 phases each (50 phases)", () => {
    expect(stageParadigms.id).toBe("stage-paradigms");
    expect(stageParadigms.title).toBe("Paradigmas de programación");
    expect(stageParadigms.dependsOn).toEqual(["stage-algorithms"]);
    expect(stageParadigms.topics.map((topic) => topic.title)).toEqual(TOPIC_TITLES);
    expect(stageParadigms.topics.map((topic) => topic.id)).toEqual(TOPIC_IDS);
    for (const topic of stageParadigms.topics) {
      expect(topic.description.length, topic.id).toBeGreaterThan(0);
      expect(topic.lessons, topic.title).toHaveLength(5);
    }
    expect(getLessons()).toHaveLength(LESSON_TITLES);
  });

  it("uses para-<topic>-<n> lesson ids and <lesson>-e<n> exercise ids", () => {
    for (const topic of stageParadigms.topics) {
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

  it("keeps difficulty rising from 201 to 250 and has a soundscape on every phase", () => {
    getLessons().forEach((lesson, index) => {
      expect(lesson.difficulty, lesson.id).toBe(201 + index);
      expect(lesson.difficulty, lesson.id).toBeGreaterThanOrEqual(201);
      expect(lesson.difficulty, lesson.id).toBeLessThanOrEqual(250);
      expect(lesson.soundscape, lesson.id).toBeDefined();
    });
  });

  it("uses distinct short phase titles", () => {
    const titles = getLessons().map((lesson) => lesson.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const title of titles) {
      expect(title.length, title).toBeLessThanOrEqual(45);
      expect(title.trim().split(/\s+/).length, title).toBeLessThanOrEqual(7);
    }
  });

  it("gives each phase 3-4 cards and 3-4 exercises, with fitting paradigm visuals", () => {
    for (const lesson of getLessons()) {
      expect(lesson.cards, lesson.id).toBeDefined();
      expect(lesson.cards!.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.cards!.length, lesson.id).toBeLessThanOrEqual(4);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.exercises.filter((e) => e.kind !== "write_code").length, lesson.id).toBeLessThanOrEqual(4);
      const kinds = new Set(lesson.exercises.map((exercise) => exercise.kind));
      expect(kinds.size, `${lesson.id} mezcla pocos tipos de ejercicio`).toBeGreaterThanOrEqual(2);
      for (const card of lesson.cards!) {
        expect(card.teaches.length, `${lesson.id}: ${card.title}`).toBeGreaterThan(0);
        // A card may show only its program: a diagram with other data confuses.
        if (card.visual) {
          expect(LESSON_CARD_VISUALS, `${lesson.id}: ${card.title}`).toContain(card.visual);
        }
        expect(
          card.text.trim().split(/\s+/).length,
          `${lesson.id}: ${card.title}: ${card.text}`
        ).toBeLessThanOrEqual(40);
      }
    }
  });

  it("writes card code with two-space indentation and no program lines in text", () => {
    const programLine = /(?:\bINICIO\b(?! y\b|, asig)|\n|<-.*<-|\bFIN (?:SI|PARA|MIENTRAS|FUNCION|OBJETO|TABLA)\b)/u;
    for (const lesson of getLessons()) {
      for (const card of lesson.cards ?? []) {
        expect(card.text, `${lesson.id}/${card.title}: ejemplo completo en texto`).not.toMatch(/Ejemplo completo:/i);
        expect(card.text, `${lesson.id}/${card.title}: Muestra en texto`).not.toMatch(/\bMuestra\b/);
        expect(card.text, `${lesson.id}/${card.title}: línea de programa en texto: ${card.text}`).not.toMatch(programLine);
        const sentences = card.text
          .split(/[.!?]+(?=\s|$)/)
          .map((part) => part.trim())
          .filter(Boolean);
        expect(sentences.length, `${lesson.id}/${card.title}: demasiadas oraciones`).toBeLessThanOrEqual(5);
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

  it("keeps at least one diagram in every phase", () => {
    for (const lesson of getLessons()) {
      expect(lesson.cards!.some((card) => card.visual), lesson.id).toBe(true);
    }
  });

  it("uses every paradigm visual", () => {
    const used = new Set<string>();
    for (const lesson of getLessons()) {
      for (const card of lesson.cards ?? []) if (card.visual) used.add(card.visual);
    }
    expect([...used]).toEqual(expect.arrayContaining([...PARADIGM_VISUALS]));
  });

  it("checks the scenario of every visual is taught by its first lesson", () => {
    const previousStageIndex = LEARN_PATH.stages.findIndex(
      (stage) => stage.id === stageParadigms.id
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
        const visual = card.visual;
        if (!visual) continue;
        // Diagrams of earlier sections were already introduced there.
        if (!VISUAL_CONCEPTS[visual]) continue;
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
    for (const lesson of getLessons()) {
      for (const card of lesson.cards ?? []) {
        if (!card.code) continue;
        const hasPrint = card.code.some((line) => /\bESCRIBIR\b|\bMOSTRAR\b|\?/.test(line));
        if (hasPrint) {
          expect(card.output, `${lesson.id}/${card.title}: falta output para un programa con salida`).toBeDefined();
        }
        let output: string[];
        try {
          output = runCode(card.code, card.text);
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
    console.log(`paradigmas: programas de tarjetas ejecutados = ${executed}`);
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
    for (const { exercise } of getExercises()) {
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

  it("does not repeat identical programs with other data across phases", () => {
    const seen = new Map<string, string>();
    const violations: string[] = [];
    const normalizeLiterals = (lines: readonly string[]): string =>
      lines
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
    for (const lesson of getLessons()) {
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

  it("las opciones de multiple choice son únicas, cuatro y de largo parecido", () => {
    for (const { exercise } of getExercises()) {
      if (exercise.kind !== "mc") continue;
      expect(exercise.options, exercise.id).toHaveLength(4);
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

  it("las opciones de completar son tres, únicas y de largo parecido", () => {
    for (const { exercise } of getExercises()) {
      if (exercise.kind !== "fill_blank") continue;
      for (const [index, blank] of exercise.blanks.entries()) {
        expect(blank.options, `${exercise.id} blanco ${index + 1}`).toHaveLength(3);
        expect(new Set(blank.options).size, `${exercise.id} blanco ${index + 1}`).toBe(
          blank.options.length
        );
        const lengths = blank.options.map((option) => option.length);
        const shortest = Math.max(1, Math.min(...lengths));
        const longest = Math.max(...lengths);
        // Short code pieces differ in length by nature; long ones must not.
        if (longest - shortest <= 14) continue;
        expect(
          longest / shortest,
          `${exercise.id} blanco ${index + 1}: ${JSON.stringify(blank.options)}`
        ).toBeLessThanOrEqual(2.5);
      }
    }
  });

  it("no usa jerga ni términos en inglés sin enseñar", () => {
    const text = learnerTexts({
      topics: stageParadigms.topics,
      cards: getLessons().flatMap((lesson) => lesson.cards ?? []),
      exercises: getExercises().map(({ exercise }) => exercise)
    })
      .join(" ")
      .toLowerCase();
    for (const term of [
      "input",
      "output",
      "test",
      "bug",
      "loop",
      "array",
      "slot",
      "hardware",
      "compila",
      "handler",
      "pipeline",
      "interface",
      "string"
    ]) {
      expect(text, `término sin enseñar o en inglés: ${term}`).not.toContain(term);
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
    console.log(`paradigmas: ejercicios por tipo = ${JSON.stringify(counts)}`);
  });
});

describe("paradigmas: programas ejecutados por el evaluador", () => {
  it("every predict_output accepted answer is what the program really prints", () => {
    let executed = 0;
    for (const { lesson, exercise } of getExercises()) {
      if (exercise.kind !== "predict_output") continue;
      const code = exercise.code;
      let lines: string[];
      try {
        lines = runCode(code, exercise.prompt);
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
    console.log(`paradigmas: predict_output ejecutados = ${executed}`);
  });

  it("every completed fill_blank program parses and finishes", () => {
    let executed = 0;
    for (const { lesson, exercise } of getExercises()) {
      if (exercise.kind !== "fill_blank") continue;
      const completed = completeTemplate(exercise);
      try {
        runCode(completed, exercise.prompt);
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
    console.log(`paradigmas: fill_blank ejecutados = ${executed}`);
  });

  it("every wrong fill_blank option changes the result or breaks the program", () => {
    let checked = 0;
    for (const { lesson, exercise } of getExercises()) {
      if (exercise.kind !== "fill_blank") continue;
      const correctLines = completeTemplate(exercise);
      let correctOutput: string;
      try {
        correctOutput = outputKey(runCode(correctLines, exercise.prompt));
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
            wrongOutput = outputKey(runCode(wrongLines, exercise.prompt));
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
    console.log(`paradigmas: opciones incorrectas de fill_blank ejecutadas = ${checked}`);
  });

  it("every order_steps program runs and has a single defensible order", () => {
    let executed = 0;
    let adjacentChecks = 0;
    for (const { lesson, exercise } of getExercises()) {
      if (exercise.kind !== "order_steps") continue;
      const steps = exercise.steps;
      const inputs = inputsFromPrompt(exercise.prompt);
      const options = runOptions(steps, exercise.prompt);
      const uniqueProbes = probeInputSets(steps, inputs);
      const originalOutputs: Array<string | null> = [];
      let originalLines: string[];
      try {
        originalLines = runParadigmProgram(steps, {
          inputs: options.inputs,
          events: options.events
        });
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
          originalOutputs.push(
            normalizeOutput(
              runParadigmProgram(steps, {
                inputs: probe,
                events: options.events
              }).join("\n")
            )
          );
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
              runParadigmProgram(swapped, {
                inputs: uniqueProbes[probeIndex]!,
                events: options.events
              }).join("\n")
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
      `paradigmas: order_steps ejecutados = ${executed}, intercambios adyacentes verificados = ${adjacentChecks}`
    );
  });
});

describe("paradigmas: guarda de sintaxis y referencias", () => {
  it("accepts the authored content under the new notation guard", () => {
    expect(paradigmGuardViolations(LEARN_PATH.stages)).toEqual([]);
  });

  it("rejects every new notation piece used before a card teaches it", () => {
    const fixture: GuardStage = {
      id: "stage-bad-paradigms",
      dependsOn: [],
      topics: [
        {
          id: "bad-t1",
          lessons: [
            {
              id: "bad-l1",
              cards: [
                {
                  title: "Sin enseñar",
                  text: "Todo junto y sin explicar nada.",
                  code: [
                    "TABLA alumnos: nombre, nota",
                    '  "Ana", 8',
                    "FIN TABLA",
                    "MOSTRAR nombre DE alumnos DONDE nota >= 6",
                    "OBJETO cuenta",
                    "  saldo <- 100",
                    "  ACCION depositar(monto)",
                    "    saldo <- saldo + monto",
                    "  FIN ACCION",
                    "FIN OBJETO",
                    "madre(Ana, Luz)",
                    "abuela(X, Z) SI madre(X, Y) Y madre(Y, Z)",
                    "¿abuela(Ana, X)?",
                    "cuenta.depositar(50)",
                    "pares <- FILTRAR([1, 2], esPar)",
                    "doble <- TRANSFORMAR([1, 2], doble)",
                    "total <- SUMAR([1, 2])",
                    "CUANDO tocan HACER",
                    "SIEMPRE total = 1"
                  ],
                  teaches: ["definicion-sistema"]
                }
              ],
              exercises: [
                {
                  id: "bad-l1-e1",
                  kind: "predict_output",
                  prompt: "¿Qué muestra?",
                  code: ["MOSTRAR nombre DE alumnos DONDE nota >= 6"],
                  concept: "definicion-sistema",
                  requires: []
                }
              ]
            }
          ]
        }
      ]
    };
    const message = paradigmGuardViolations([fixture]).join("\n");
    for (const concept of [
      "tabla-datos",
      "consulta-declarativa",
      "objeto",
      "mensaje",
      "filtrar-lista",
      "transformar-lista",
      "sumar-lista",
      "hecho-logico",
      "regla-logica",
      "pregunta-logica",
      "evento",
      "valor-reactivo"
    ]) {
      expect(message, concept).toContain(`"${concept}"`);
    }
    expect(message).toContain("bad-l1-e1");
  });

  it("does not add OOP terms before the objects phase that defers them", () => {
    const lessons = getLessons();
    const allowedFrom = lessons.findIndex((lesson) => lesson.id === "para-objetos-5");
    expect(allowedFrom).toBeGreaterThan(0);
    for (const lesson of lessons.slice(0, allowedFrom)) {
      const text = learnerTexts(lesson).join("\n");
      expect(text, `${lesson.id} habla de clases antes de tiempo`).not.toMatch(
        /\bclases?\b|\bherencia\b|\bpolimorfismo\b/i
      );
    }
  });

  it("does not mention multiparadigma before its card teaches it", () => {
    const lessons = getLessons();
    const teachIndex = lessons.findIndex((lesson) =>
      lesson.cards?.some((card) => card.teaches.includes("multiparadigma"))
    );
    expect(teachIndex).toBeGreaterThanOrEqual(0);
    for (const lesson of lessons.slice(0, teachIndex)) {
      expect(
        learnerTexts(lesson).join("\n"),
        `${lesson.id} usa multiparadigma antes de enseñarlo`
      ).not.toMatch(/\bmultiparadigmat\w*\b/i);
    }
  });

  it("uses declarative, logical and event notation pieces at least once", () => {
    const all = getLessons()
      .flatMap((lesson) => learnerTexts(lesson))
      .join("\n");
    for (const piece of [
      "TABLA",
      "MOSTRAR",
      "OBJETO",
      "ACCION",
      "FILTRAR",
      "TRANSFORMAR",
      "SUMAR",
      "madre(Ana, Luz)",
      "¿abuela(Ana, X)?",
      "CUANDO",
      "SIEMPRE"
    ]) {
      expect(all, `falta la pieza de notación ${piece}`).toContain(piece);
    }
  });
});

describe("paradigmas: defect guard", () => {
  const lessons = getLessons();

  it("matches the diagram vocabulary and scenarios", () => {
    const lessonText = (id: string) =>
      learnerTexts(lessons.find((lesson) => lesson.id === id)!).join("\n");
    expect(lessonText("para-imperativo-2")).toContain("100");
    expect(lessonText("para-imperativo-2")).toContain("150");
    expect(lessonText("para-imperativo-2")).toContain("120");
    expect(lessonText("para-declarativo-2")).toContain("Ana");
    expect(lessonText("para-declarativo-2")).toContain("Leo");
    expect(lessonText("para-funcional-1")).toContain("4");
    expect(lessonText("para-funcional-1")).toContain("8");
    expect(lessonText("para-eventos-4")).toContain("20");
    expect(lessonText("para-eventos-4")).toContain("30");
  });

  it("never uses options that name undefined variables in complete programs", () => {
    const violations: string[] = [];
    for (const { exercise } of getExercises()) {
      if (exercise.kind !== "fill_blank") continue;
      const text = [
        exercise.prompt,
        ...exercise.codeTemplate,
        ...exercise.blanks.flatMap((blank) => blank.options)
      ].join("\n");
      const defined = new Set<string>([
        "Y",
        "O",
        "NO",
        "DIV",
        "MOD",
        "LONGITUD",
        "verdadero",
        "falso",
        "FILTRAR",
        "TRANSFORMAR",
        "SUMAR",
        "X",
        "Z",
        "INICIO",
        "FIN",
        "ESCRIBIR",
        "RETORNAR",
        "CUANDO",
        "HACER",
        "FIN CUANDO",
        "SIEMPRE",
        "MOSTRAR",
        "TABLA",
        "FIN TABLA"
      ]);
      for (const match of text.matchAll(/\b([\p{L}_][\p{L}\p{N}_]*)\s*(?:\[[^\]\n]*\])?\s*<-/gu)) {
        defined.add(match[1]!);
      }
      for (const match of text.matchAll(/\bFUNCION\s+([\p{L}_][\p{L}\p{N}_]*)\s*\(([^)]*)\)/gu)) {
        defined.add(match[1]!);
        for (const param of match[2]!.split(",")) {
          const name = param.trim();
          if (name) defined.add(name);
        }
      }
      for (const match of text.matchAll(/\bACCION\s+([\p{L}_][\p{L}\p{N}_]*)\s*\(([^)]*)\)/gu)) {
        defined.add(match[1]!);
        for (const param of match[2]!.split(",")) {
          const name = param.trim();
          if (name) defined.add(name);
        }
      }
      for (const match of text.matchAll(/\bOBJETO\s+([\p{L}_][\p{L}\p{N}_]*)/gu)) {
        defined.add(match[1]!);
      }
      for (const match of text.matchAll(/\bTABLA\s+([\p{L}_][\p{L}\p{N}_]*)\s*:\s*([^\n]+)/gu)) {
        defined.add(match[1]!);
        for (const column of match[2]!.split(",")) {
          const name = column.trim();
          if (name) defined.add(name);
        }
      }
      for (const [index, blank] of exercise.blanks.entries()) {
        for (const option of blank.options) {
          if (/^(?:[a-zA-ZáéíóúñÁÉÍÓÚÑ_]\w*)\s*<-/.test(option) || /^[A-Za-zÁÉÍÓÚáéíóúñ_]\w*\(/.test(option)) {
            continue;
          }
          const cleaned = option.replace(/"[^"]*"/g, " ");
          const names = [...cleaned.matchAll(/[\p{L}_][\p{L}\p{N}_]*/gu)].map((match) => match[0]);
          for (const name of [...new Set(names)]) {
            // Letters and proper names of facts, and fixed words of the notation.
            if (/^[A-Z](?:[a-záéíóúñ]+)?$/.test(name)) continue;
            if (["SI", "PARA", "LEER", "MIENTRAS"].includes(name)) continue;
            if (!defined.has(name)) {
              violations.push(`${exercise.id} blanco ${index + 1}: "${option}" usa ${name}`);
            }
          }
        }
      }
    }
    expect(violations).toEqual([]);
  });
});

// Keep the cardCode helper referenced for future debugging without changing runtime.
void cardCode;
