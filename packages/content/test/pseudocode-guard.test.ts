import { describe, it, expect } from "vitest";
import { LEARN_PATH } from "../src/index.js";
import { pathLessons } from "@learn/shared";

/**
 * Independent guard: detects pseudocode syntax directly in the learner-facing
 * text (not trusting `teaches` / `requires` metadata alone) and requires the
 * matching concept to be declared and already taught.
 *
 * Keywords are matched case-sensitive, so ordinary Spanish prose words like
 * "si", "para", "y" or "leer" never trigger the guard.
 */
const SYNTAX_RULES: ReadonlyArray<{ concept: string; pattern: RegExp }> = [
  { concept: "estructura-algoritmo", pattern: /\bINICIO\b|\bFIN\b/ },
  { concept: "escribir-salida", pattern: /\bESCRIBIR\b/ },
  { concept: "leer-entrada", pattern: /\bLEER\b/ },
  { concept: "asignacion", pattern: /<-/ },
  { concept: "condicion-si", pattern: /\bSI\b|\bSI\s+NO\b/ },
  { concept: "mientras-bucle", pattern: /\bMIENTRAS\b/ },
  { concept: "para-bucle", pattern: /\bPARA\b/ },
  { concept: "para-paso", pattern: /\bPASO\b/ },
  { concept: "operador-mod", pattern: /\bMOD\b/ },
  { concept: "operadores-logicos", pattern: /\bY\b|\bO\b|(?<!SI )\bNO\b/ },
  { concept: "funcion", pattern: /\bFUNCION\b/ },
  { concept: "fin-funcion", pattern: /\bFIN\s+FUNCION\b/ },
  { concept: "retornar", pattern: /\bRETORNAR\b/ },
  {
    concept: "parentesis-precedencia",
    pattern: /\([^()]*[+\-*/<>=!][^()]*\)/
  },
  { concept: "arreglos", pattern: /\bARREGLO\b|\bARRAY\b|\[[^\]]+\]/ },
  { concept: "comparaciones", pattern: /==|!=|>=|<=|(?<![-])<(?!-)|(?<![-])>(?!-)/ },
  {
    concept: "expresiones-aritmeticas",
    pattern:
      /\b[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*\s*[+*]\s*[A-Za-z0-9_(]|\b[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*\s+-\s+[A-Za-z0-9_(]|[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w+-\d|\d-\w|\b[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*\s+\/\s+[A-Za-z0-9_(]|\b[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*\/\d|\d\/[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*|\d+\s*[+*/]\s*[A-Za-z0-9_(]|[A-Za-z0-9_)]\s*[+*/]\s*\d+|\d+\s+-\s+[A-Za-z0-9_(]/
  }
];

export function detectPseudocodeConcepts(text: string): Set<string> {
  const found = new Set<string>();
  for (const rule of SYNTAX_RULES) {
    if (rule.pattern.test(text)) found.add(rule.concept);
  }
  return found;
}

interface GuardCard {
  title: string;
  text: string;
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
  if (exercise.blanks) {
    for (const blank of exercise.blanks) texts.push(...blank.options);
  }
  return texts;
}

export function pseudocodeGuardViolations(stages: readonly GuardStage[]): string[] {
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
  const closureCache = new Map<string, Set<string>>();
  const taughtWithDeps = (stageId: string): Set<string> => {
    const cached = closureCache.get(stageId);
    if (cached) return cached;
    const taught = new Set(ownTaught.get(stageId) ?? []);
    for (const dep of byId.get(stageId)?.dependsOn ?? []) {
      for (const concept of taughtWithDeps(dep)) taught.add(concept);
    }
    closureCache.set(stageId, taught);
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
          for (const text of [card.title, card.text]) {
            for (const concept of detectPseudocodeConcepts(text)) {
              if (!taught.has(concept)) {
                violations.push(
                  `Card "${card.title}" in lesson "${lesson.id}" uses pseudocode concept "${concept}" before declaring and teaching it`
                );
              }
            }
          }
        }
        for (const exercise of lesson.exercises) {
          const declared = new Set([exercise.concept, ...exercise.requires]);
          const detected = new Set<string>();
          for (const text of exerciseTexts(exercise)) {
            for (const concept of detectPseudocodeConcepts(text)) detected.add(concept);
          }
          for (const concept of detected) {
            if (!declared.has(concept)) {
              violations.push(
                `Exercise "${exercise.id}" in lesson "${lesson.id}" uses pseudocode concept "${concept}" without declaring it in concept/requires`
              );
            } else if (!taught.has(concept)) {
              violations.push(
                `Exercise "${exercise.id}" in lesson "${lesson.id}" uses pseudocode concept "${concept}" before it is taught`
              );
            }
          }
        }
      }
    }
  }
  return violations;
}

export function assertPseudocodeGuard(stages: readonly GuardStage[]): void {
  const violations = pseudocodeGuardViolations(stages);
  if (violations.length > 0) {
    throw new Error(`Pseudocode guard violations:\n${violations.join("\n")}`);
  }
}

describe("pseudocode syntax guard", () => {
  it("accepts the authored content", () => {
    expect(() => assertPseudocodeGuard(LEARN_PATH.stages)).not.toThrow();
  });

  it("does not trigger on natural Spanish prose words like si, para, y, leer", () => {
    const proseStage: GuardStage = {
      id: "stage-prose",
      dependsOn: [],
      topics: [
        {
          id: "prose-t1",
          lessons: [
            {
              id: "prose-l1",
              cards: [
                {
                  title: "Leer con calma",
                  text: "Si querés aprender, para leer y anotar: leé con calma y probá otro camino.",
                  teaches: ["definicion-sistema"]
                }
              ],
              exercises: [
                {
                  id: "prose-e1",
                  kind: "mc",
                  prompt: "Si leés con calma, ¿para qué sirve anotar?",
                  options: ["Para recordar mejor las ideas", "Para no leer nunca"],
                  concept: "definicion-sistema",
                  requires: []
                }
              ]
            }
          ]
        }
      ]
    };
    expect(pseudocodeGuardViolations([proseStage])).toEqual([]);
    expect(() => assertPseudocodeGuard([proseStage])).not.toThrow();
  });

  it("rejects a fixture reproducing the old tgs-l2-e3 pseudocode exercise", () => {
    const fixtureStage: GuardStage = {
      id: "stage-tgs",
      dependsOn: [],
      topics: [
        {
          id: "tgs-t1",
          lessons: [
            {
              id: "tgs-l2",
              cards: [
                {
                  title: "Retroalimentación",
                  text: "La salida vuelve como entrada para corregir el rumbo.",
                  teaches: ["retroalimentacion"]
                }
              ],
              exercises: [
                {
                  id: "tgs-l2-e3",
                  kind: "predict_output",
                  prompt:
                    "Un sistema de recompensas: si el usuario practica, sube su racha; con más racha, practica más. ¿Qué pasa si el sistema solo castiga y nunca recompensa?",
                  code: [
                    "SI practica ENTONCES racha <- racha + 1",
                    "SI NO racha <- 0",
                    "ESCRIBIR motivacion"
                  ],
                  concept: "retroalimentacion",
                  requires: []
                }
              ]
            }
          ]
        }
      ]
    };
    expect(() => assertPseudocodeGuard([fixtureStage])).toThrow(/tgs-l2-e3/);
    expect(pseudocodeGuardViolations([fixtureStage])).toEqual(
      expect.arrayContaining([
        expect.stringContaining("condicion-si"),
        expect.stringContaining("asignacion"),
        expect.stringContaining("expresiones-aritmeticas"),
        expect.stringContaining("escribir-salida")
      ])
    );
    const message = pseudocodeGuardViolations([fixtureStage]).join("\n");
    expect(message).not.toMatch(/operadores-logicos/);
  });
});

describe("pseudocode syntax guard: funciones, lógica y precedencia", () => {
  it("detects FUNCION, FIN FUNCION, RETORNAR, Y, O, NO and grouping parentheses", () => {
    expect(detectPseudocodeConcepts("FUNCION sumar(a, b)")).toContain("funcion");
    expect([...detectPseudocodeConcepts("FIN FUNCION")]).toEqual(
      expect.arrayContaining(["funcion", "fin-funcion"])
    );
    expect([...detectPseudocodeConcepts("RETORNAR a + b")]).toEqual(
      expect.arrayContaining(["retornar", "expresiones-aritmeticas"])
    );
    expect([...detectPseudocodeConcepts("SI a > 1 Y NO b == 2 ENTONCES")]).toEqual(
      expect.arrayContaining(["condicion-si", "operadores-logicos", "comparaciones"])
    );
    expect(detectPseudocodeConcepts("x <- a O b")).toContain("operadores-logicos");
    expect([...detectPseudocodeConcepts("x <- (2 + 3) * 4")]).toEqual(
      expect.arrayContaining(["parentesis-precedencia", "expresiones-aritmeticas"])
    );
  });

  it("does not treat SI NO as the logical NO", () => {
    expect(detectPseudocodeConcepts("SI NO")).not.toContain("operadores-logicos");
  });

  it("rejects function syntax used before a card teaches it", () => {
    const fixtureStage: GuardStage = {
      id: "stage-func",
      dependsOn: [],
      topics: [
        {
          id: "func-t1",
          lessons: [
            {
              id: "func-l1",
              cards: [
                {
                  title: "Función",
                  text: "Una función es un bloque con nombre. Se escribe entre FUNCION y FIN FUNCION y devuelve un valor con RETORNAR.",
                  teaches: ["funcion", "fin-funcion", "retornar"]
                }
              ],
              exercises: [
                {
                  id: "func-l1-e1",
                  kind: "predict_output",
                  prompt: "¿Qué muestra?",
                  code: [
                    "FUNCION doble(n)",
                    "  RETORNAR n * 2",
                    "FIN FUNCION",
                    "INICIO",
                    "  ESCRIBIR doble(3)",
                    "FIN"
                  ],
                  explanation: "Primero se define la función y después se llama. El error típico es olvidar FIN FUNCION.",
                  concept: "funcion",
                  requires: []
                }
              ]
            }
          ]
        }
      ]
    };
    const violations = pseudocodeGuardViolations([fixtureStage]).join("\n");
    expect(violations).toContain("func-l1-e1");
    expect(violations).toMatch(/estructura-algoritmo/);
    expect(violations).toMatch(/escribir-salida/);
    expect(violations).toMatch(/expresiones-aritmeticas/);
  });
});

describe("systems vocabulary", () => {
  // "límite" is defined in tgs-l4; showing it earlier asks about untaught words.
  it("does not use 'límite' in exercises before the lesson that defines it", () => {
    const lessons = pathLessons(LEARN_PATH);
    const definedAt = lessons.findIndex((lesson) => lesson.id === "tgs-l4");
    expect(definedAt).toBeGreaterThan(0);
    for (const lesson of lessons.slice(0, definedAt)) {
      expect(JSON.stringify(lesson.exercises), lesson.id).not.toMatch(/l[ií]mite/i);
    }
  });
});
