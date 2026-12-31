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
  { concept: "operadores-logicos", pattern: /\bY\b|\bO\b(?!\s*\()|(?<!SI )\bNO\b/ },
  { concept: "funcion", pattern: /\bFUNCION\b/ },
  { concept: "fin-funcion", pattern: /\bFIN\s+FUNCION\b/ },
  { concept: "retornar", pattern: /\bRETORNAR\b/ },
  {
    concept: "parentesis-precedencia",
    pattern: /\([^()]*[+\-*/<>=!][^()]*\)/
  },
  { concept: "arreglos", pattern: /\bARREGLO\b|\bARRAY\b/ },
  { concept: "listas", pattern: /(?<![\p{L}\p{N}_\]])\[[^\]\n]*\]/u },
  {
    concept: "posicion-lista",
    pattern: /\b[\p{L}_][\p{L}\p{N}_]*\[[^\]\n]+\]/u
  },
  { concept: "longitud-lista", pattern: /\bLONGITUD\b/ },
  { concept: "division-entera", pattern: /\bDIV\b/ },
  { concept: "notacion-o", pattern: /\bO\s*\(\s*[^()\n]+\s*\)/ }, 
  { concept: "recursion", pattern: /\brecursi[oó]n\b|\brecursiv[oa]s?\b/i },
  { concept: "comparaciones", pattern: /==|!=|>=|<=|(?<![-])<(?!-)|(?<![-])>(?!-)/ },
  {
    concept: "expresiones-aritmeticas",
    pattern:
      /\b[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*\s*[+*]\s*[A-Za-z0-9_(]|\b[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*\s+-\s+[A-Za-z0-9_(]|[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w+-\d|\d-\w|\b[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*\s+\/\s+[A-Za-z0-9_(]|\b[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*\/\d|\d\/[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*|\d+\s*[+*/]\s*[A-Za-z0-9_(]|[A-Za-z0-9_)]\s*[+*/]\s*\d+|\d+\s+-\s+[A-Za-z0-9_(]/
  }
];

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function detectRecursiveFunction(text: string): boolean {
  const header = /\bFUNCION\s+([\p{L}_][\p{L}\p{N}_]*)\s*\(/gu;
  let match: RegExpExecArray | null;
  while ((match = header.exec(text)) !== null) {
    const name = match[1]!;
    const bodyStart = header.lastIndex;
    const endIndex = text.indexOf("FIN FUNCION", bodyStart);
    const body = endIndex === -1 ? text.slice(bodyStart) : text.slice(bodyStart, endIndex);
    const call = new RegExp(`\\b${escapeRegExp(name)}\\s*\\(`, "u");
    if (call.test(body)) return true;
  }
  return false;
}

export function detectPseudocodeConcepts(text: string): Set<string> {
  const found = new Set<string>();
  for (const rule of SYNTAX_RULES) {
    if (rule.pattern.test(text)) found.add(rule.concept);
  }
  if (detectRecursiveFunction(text)) found.add("recursion");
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
          const cardText = [card.title, card.text, ...(card.code ?? []), ...(card.tryIt?.code ?? []), card.tryIt?.hint ?? ""].join("\n");
          for (const concept of detectPseudocodeConcepts(cardText)) {
            if (!taught.has(concept)) {
              violations.push(
                `Card "${card.title}" in lesson "${lesson.id}" uses pseudocode concept "${concept}" before declaring and teaching it`
              );
            }
          }
        }
        for (const exercise of lesson.exercises) {
          const declared = new Set([exercise.concept, ...exercise.requires]);
          const detected = detectPseudocodeConcepts(exerciseTexts(exercise).join("\n"));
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

  it("reads card code and rejects syntax used before a card teaches it", () => {
    const fixtureStage: GuardStage = {
      id: "stage-code",
      dependsOn: [],
      topics: [
        {
          id: "code-t1",
          lessons: [
            {
              id: "code-l1",
              cards: [
                {
                  title: "Ejemplo",
                  text: "Un algoritmo con salida.",
                  code: ["INICIO", "  ESCRIBIR 1", "FIN"],
                  teaches: ["definicion-algoritmo"]
                }
              ],
              exercises: [
                {
                  id: "code-l1-e1",
                  kind: "mc",
                  prompt: "¿Qué es un algoritmo?",
                  options: ["Pasos ordenados", "Una foto"],
                  concept: "definicion-algoritmo",
                  requires: []
                }
              ]
            }
          ]
        }
      ]
    };
    const violations = pseudocodeGuardViolations([fixtureStage]).join("\n");
    expect(violations).toContain("code-l1");
    expect(violations).toContain('"estructura-algoritmo"');
    expect(violations).toContain('"escribir-salida"');
  });

  it("reads the program and the hint of a card to try", () => {
    const stage = (tryIt: GuardCard["tryIt"]): GuardStage => ({
      id: "s",
      dependsOn: [],
      topics: [{ id: "t", lessons: [{ id: "try-l1", cards: [{ title: "Probalo", text: "Corré esto.", tryIt, teaches: ["algo"] }], exercises: [] }] }]
    });
    expect(pseudocodeGuardViolations([stage({ code: ["ESCRIBIR 1"] })]).join()).toContain('"escribir-salida"');
    expect(pseudocodeGuardViolations([stage({ code: ["x"], hint: "Cambiá ESCRIBIR 1." })]).join()).toContain('"escribir-salida"');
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

describe("pseudocode syntax guard: listas, división entera, recursión y notación O", () => {
  it("detects lists, positions, LONGITUD, DIV, recursion and O(...)", () => {
    expect([...detectPseudocodeConcepts("numeros <- [4, 8, 15]")]).toEqual(
      expect.arrayContaining(["listas", "asignacion"])
    );
    expect([...detectPseudocodeConcepts("ESCRIBIR numeros[1]")]).toEqual(
      expect.arrayContaining(["posicion-lista", "escribir-salida"])
    );
    expect([...detectPseudocodeConcepts("ESCRIBIR LONGITUD(numeros)")]).toEqual(
      expect.arrayContaining(["longitud-lista", "escribir-salida"])
    );
    expect([...detectPseudocodeConcepts("ESCRIBIR 7 DIV 2")]).toEqual(
      expect.arrayContaining(["division-entera", "escribir-salida"])
    );
    const notation = detectPseudocodeConcepts("crece como O(n) y a veces como O(1)");
    expect(notation).toContain("notacion-o");
    expect(notation).not.toContain("operadores-logicos");
    const recursive = [
      "FUNCION factorial(n)",
      "  SI n == 0 ENTONCES",
      "    RETORNAR 1",
      "  FIN SI",
      "  RETORNAR n * factorial(n - 1)",
      "FIN FUNCION"
    ].join("\n");
    expect([...detectPseudocodeConcepts(recursive)]).toEqual(
      expect.arrayContaining(["recursion", "funcion", "fin-funcion", "retornar"])
    );
    expect([...detectPseudocodeConcepts("Una función recursiva se llama a sí misma")]).toContain(
      "recursion"
    );
  });

  it("rejects new syntax used before a card teaches it", () => {
    const fixtureStage: GuardStage = {
      id: "stage-new-syntax",
      dependsOn: [],
      topics: [
        {
          id: "new-t1",
          lessons: [
            {
              id: "new-l1",
              cards: [
                {
                  title: "Sin enseñar",
                  text: "numeros <- [4, 8]; ESCRIBIR numeros[1]; ESCRIBIR LONGITUD(numeros); ESCRIBIR 7 DIV 2; ESCRIBIR O(n).",
                  teaches: ["definicion-sistema"]
                }
              ],
              exercises: [
                {
                  id: "new-l1-e1",
                  kind: "predict_output",
                  prompt: "¿Qué muestra?",
                  code: [
                    "FUNCION f(n)",
                    "  SI n == 0 ENTONCES",
                    "    RETORNAR 1",
                    "  FIN SI",
                    "  RETORNAR n * f(n - 1)",
                    "FIN FUNCION",
                    "INICIO",
                    "  ESCRIBIR f(3)",
                    "FIN"
                  ],
                  concept: "definicion-sistema",
                  requires: []
                }
              ]
            }
          ]
        }
      ]
    };
    const message = pseudocodeGuardViolations([fixtureStage]).join("\n");
    for (const concept of [
      "listas",
      "posicion-lista",
      "longitud-lista",
      "division-entera",
      "notacion-o"
    ]) {
      expect(message, concept).toContain(`"${concept}"`);
    }
    expect(message).toContain("new-l1-e1");
    expect(message).toContain('"recursion"');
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
