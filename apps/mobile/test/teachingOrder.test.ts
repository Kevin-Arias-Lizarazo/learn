import { describe, expect, it } from "vitest";
import { LESSON_CARD_VISUALS, type LessonCardVisual } from "@learn/shared";
import { LEARN_PATH } from "../../../packages/content/src/index";
import { VISUAL_SPECS } from "../src/visuals/specs";
import { VISUAL_LAYOUTS } from "../src/visuals/layout";
import { SCENE_CONCEPTS } from "../src/visuals/scenes";

/** The real lessons, so this test can never drift from the content. */
const LESSONS = LEARN_PATH.stages.flatMap((stage) =>
  stage.topics.flatMap((topic) => topic.lessons)
);
const LESSON_ORDER: readonly string[] = LESSONS.map((lesson) => lesson.id);
const LESSON_TAUGHT: Record<string, readonly string[]> = Object.fromEntries(
  LESSONS.map((lesson) => [
    lesson.id,
    (lesson.cards ?? []).flatMap((card) => card.teaches ?? [])
  ])
);
const VISUAL_FIRST_LESSON = Object.fromEntries(
  LESSON_CARD_VISUALS.map((visual) => [
    visual,
    LESSONS.find((lesson) => lesson.cards?.some((card) => card.visual === visual))?.id
  ])
) as Record<LessonCardVisual, string | undefined>;

/** Concepts each visual really draws, read from its texts and captions. */
const VISUAL_CONCEPTS: Record<LessonCardVisual, readonly string[]> = {
  ...SCENE_CONCEPTS,
  "parts-to-system": ["definicion-sistema"],
  "input-process-output": ["entrada-proceso-salida", "flujo-sistema"],
  "feedback-loop": ["retroalimentacion"],
  "boundary-environment": ["limites-sistema"],
  "nested-subsystems": ["subsistemas", "niveles", "componentes"],
  "software-system": ["entrada-proceso-salida", "software-como-sistema", "funcion-programa"],
  "algorithm-steps": ["definicion-algoritmo", "estructura-algoritmo"],
  "screen-output": ["estructura-algoritmo", "escribir-salida"],
  "variable-box": ["variables", "asignacion", "asignacion-sobrescribe"],
  "keyboard-input": ["leer-entrada", "variables"],
  "assignment-update": ["asignacion", "expresiones-aritmeticas"],
  "swap-values": ["variables-auxiliares", "asignacion"],
  "true-false": ["comparaciones"],
  "condition-branch": ["condicion-si", "comparaciones"],
  remainder: ["operador-mod"],
  "loop-while": ["mientras-bucle", "comparaciones", "asignacion", "expresiones-aritmeticas"],
  "loop-count": ["para-bucle", "variables"],
  accumulator: ["acumulador-bucle", "asignacion", "expresiones-aritmeticas"],
  synergy: ["sinergia"],
  emergence: ["emergencia"],
  "entropy-order": ["entropia"],
  homeostasis: ["homeostasis", "retroalimentacion-negativa"],
  equifinality: ["equifinalidad"],
  "open-closed-system": ["sistema-abierto", "sistema-cerrado", "limites-sistema"],
  "black-box": ["caja-negra"],
  "process-map": ["mapa-proceso", "decision-mapa"],
  "arithmetic-operators": ["variables", "expresiones-aritmeticas"],
  "operator-precedence": ["expresiones-aritmeticas", "precedencia-operatoria"],
  "logic-gates": ["operadores-logicos"],
  "nested-condition": ["condicional-anidada", "condicion-si", "comparaciones"],
  "nested-loops": ["bucle-anidado", "para-bucle"],
  "function-machine": ["funcion", "fin-funcion", "llamada-funcion", "estructura-algoritmo", "escribir-salida"],
  "function-parameters": ["funcion", "parametros", "llamada-funcion"],
  "function-return": ["funcion", "fin-funcion", "parametros", "retornar", "llamada-funcion", "asignacion", "expresiones-aritmeticas"],
  counter: ["contador-bucle", "variables"],
  "trace-table": ["rastreo-tabla", "variables"],
  "problem-breakdown": ["dividir-problema"],
  "list-boxes": ["listas", "posicion-lista"],
  "list-traverse": ["recorrido-lista", "posicion-lista", "longitud-lista"],
  "list-maximum": ["maximo-lista", "recorrido-lista", "comparaciones"],
  "linear-search": ["busqueda-lineal", "recorrido-lista", "posicion-lista"],
  "binary-search": [
    "busqueda-binaria",
    "lista-ordenada",
    "division-entera",
    "comparaciones"
  ],
  "selection-sort": ["ordenar-lista", "orden-seleccion", "comparaciones"],
  "bubble-sort": ["ordenar-lista", "orden-burbuja", "comparaciones"],
  "insertion-sort": ["ordenar-lista", "orden-insercion", "comparaciones"],
  "growth-curves": [
    "crecimiento-constante",
    "crecimiento-logaritmico",
    "crecimiento-lineal",
    "crecimiento-cuadratico",
    "contar-pasos"
  ],
  "step-counter": ["contar-pasos", "variables", "asignacion", "expresiones-aritmeticas", "escribir-salida"],
  "recursion-stack": [
    "recursion",
    "caso-base",
    "funcion",
    "parametros",
    "llamada-funcion",
    "retornar",
    "expresiones-aritmeticas"
  ],
  "divide-conquer": ["dividir-conquistar", "dividir-problema"],
  "test-cases": [
    "casos-prueba",
    "caso-normal",
    "caso-borde",
    "caso-invalido",
    "resultado-esperado",
    "llamada-funcion",
    "expresiones-aritmeticas"
  ],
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
  "paradigm-mix": ["multiparadigma"],
  "class-mold": ["clase-molde", "instancia"],
  "own-state": ["estado-propio"],
  "method-call": ["accion-devuelve"],
  "constructor-build": ["constructor"],
  "capsule-guard": ["dato-privado"],
  "has-a": ["composicion"],
  "inherit-tree": ["herencia"],
  "override-action": ["redefinir-accion"],
  "same-message": ["polimorfismo"],
  "contract-check": ["contrato"],
  "responsibility-split": ["una-responsabilidad"],
  "composition-swap": ["composicion-flexible"],
  "algorithm-properties": [
    "algoritmo-preciso",
    "algoritmo-finito",
    "algoritmo-correcto",
    "buen-algoritmo"
  ]
};

/** Same case-sensitive pseudocode syntax rules used by the content guard. */
const SYNTAX_RULES: ReadonlyArray<{ concept: string; pattern: RegExp }> = [
  { concept: "estructura-algoritmo", pattern: /\bINICIO\b|\bFIN\b/ },
  { concept: "escribir-salida", pattern: /\bESCRIBIR\b/ },
  { concept: "leer-entrada", pattern: /\bLEER\b/ },
  { concept: "asignacion", pattern: /<-/ },
  { concept: "condicion-si", pattern: /\bSI\b|\bSI\s+NO\b/ },
  { concept: "mientras-bucle", pattern: /\bMIENTRAS\b/ },
  { concept: "para-bucle", pattern: /\bPARA\b/ },
  { concept: "operador-mod", pattern: /\bMOD\b/ },
  { concept: "operadores-logicos", pattern: /\bY\b|\bO\b/ },
  { concept: "funcion", pattern: /\bFUNCION\b/ },
  { concept: "fin-funcion", pattern: /\bFIN FUNCION\b/ },
  { concept: "llamada-funcion", pattern: /\b[a-záéíóúñ]\w*\([^)]*\)/ },
  { concept: "parametros", pattern: /\bFUNCION\s+\w+\([^)]+\)/ },
  { concept: "retornar", pattern: /\bRETORNAR\b/ },
  { concept: "arreglos", pattern: /\bARREGLO\b|\bARRAY\b/ },
  { concept: "listas", pattern: /\[[^\]]+\]/ },
  { concept: "longitud-lista", pattern: /\bLONGITUD\b/ },
  { concept: "division-entera", pattern: /\bDIV\b/ },
  { concept: "comparaciones", pattern: /==|!=|>=|<=|(?<![-])<(?!-)|(?<![-])>(?!-)/ },
  {
    concept: "expresiones-aritmeticas",
    pattern:
      /\b[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*\s*[+*]\s*[A-Za-z0-9_(]|\b[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*\s+-\s+[A-Za-z0-9_(]|[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w+-\d|\d-\w|\b[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*\s+\/\s+[A-Za-z0-9_(]|\b[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*\/\d|\d\/[A-Za-zÁÉÍÓÚáéíóúñÑ_]\w*/
  }
];

function detectConcepts(text: string): Set<string> {
  const found = new Set<string>();
  for (const rule of SYNTAX_RULES) {
    if (rule.pattern.test(text)) found.add(rule.concept);
  }
  return found;
}

function taughtUpTo(lessonId: string): Set<string> {
  const taught = new Set<string>();
  for (const id of LESSON_ORDER) {
    for (const concept of LESSON_TAUGHT[id] ?? []) taught.add(concept);
    if (id === lessonId) break;
  }
  return taught;
}

function visualTexts(visual: LessonCardVisual): string[] {
  const spec = VISUAL_SPECS[visual];
  const layout = VISUAL_LAYOUTS[visual];
  return [
    spec.label,
    ...spec.beats.map((beat) => beat.caption),
    ...layout.texts.map((text) => text.text),
    ...(layout.extraTexts ?? [])
  ];
}

describe("visuals respect the teaching order", () => {
  it("assigns every visual a first lesson in the content order when content uses it", () => {
    expect(Object.keys(VISUAL_FIRST_LESSON).sort()).toEqual(
      [...LESSON_CARD_VISUALS].sort()
    );
    for (const lessonId of Object.values(VISUAL_FIRST_LESSON)) {
      if (lessonId === undefined) continue;
      expect(LESSON_ORDER).toContain(lessonId);
    }
  });

  it("declares concepts for every visual, used or waiting for content", () => {
    expect(Object.keys(VISUAL_CONCEPTS).sort()).toEqual(
      [...LESSON_CARD_VISUALS].sort()
    );
    for (const visual of LESSON_CARD_VISUALS) {
      expect(VISUAL_CONCEPTS[visual].length, `${visual}: declared concepts`).toBeGreaterThan(0);
    }
  });

  it("teaches every concept a used visual draws by its first lesson", () => {
    const violations: string[] = [];
    for (const visual of Object.keys(VISUAL_FIRST_LESSON) as LessonCardVisual[]) {
      const lessonId = VISUAL_FIRST_LESSON[visual];
      if (!lessonId) continue;
      const taught = taughtUpTo(lessonId);
      const declared = VISUAL_CONCEPTS[visual];
      const concepts = new Set<string>(declared);
      for (const text of visualTexts(visual)) {
        for (const concept of detectConcepts(text)) concepts.add(concept);
      }
      for (const concept of concepts) {
        if (!taught.has(concept)) {
          violations.push(
            `${visual} (${lessonId}) draws concept "${concept}" not taught by that lesson`
          );
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it("screen-output only uses INICIO, ESCRIBIR and FIN and shows Hola", () => {
    const texts = visualTexts("screen-output").join("\n");
    expect(texts).toContain("INICIO");
    expect(texts).toContain('ESCRIBIR "Hola"');
    expect(texts).toContain("FIN");
    expect(texts).toContain("Hola");
    expect(texts).not.toMatch(/←|<-|[+*/]/);
  });

  it("algorithm-steps uses everyday mate steps instead of code-like verbs", () => {
    const texts = visualTexts("algorithm-steps").join("\n");
    expect(texts).toContain("Calentar el agua");
    expect(texts).toContain("Poner la yerba");
    expect(texts).toContain("Cebar el mate");
    expect(texts).not.toMatch(/Leer datos|Calcular|Mostrar/);
  });

  it("variable-box shows values only, with no operation in its diagram", () => {
    const layout = VISUAL_LAYOUTS["variable-box"];
    const texts = [...layout.texts.map((t) => t.text), ...(layout.extraTexts ?? [])];
    for (const text of texts) {
      expect(detectConcepts(text).has("expresiones-aritmeticas"), text).toBe(false);
    }
  });

  it("swap-values uses a, b and temp and leaves temp with the old value of a", () => {
    const layout = VISUAL_LAYOUTS["swap-values"];
    const text = layout.texts.map((item) => item.text).join("\n");
    expect(text).toContain("a = 7");
    expect(text).toContain("b = 3");
    expect(text).toContain("temp = 3");
    const captions = VISUAL_SPECS["swap-values"].beats.map((beat) => beat.caption).join("\n");
    expect(captions).toContain("temp <- a");
    expect(captions).toContain("a <- b");
    expect(captions).toContain("b <- temp");
    expect(captions).not.toContain("auxiliar");
  });

  it("keeps every systems visual free of any pseudocode", () => {
    const systemVisuals: readonly LessonCardVisual[] = [
      "synergy",
      "emergence",
      "entropy-order",
      "homeostasis",
      "equifinality",
      "open-closed-system",
      "black-box",
      "process-map"
    ];
    const codePattern =
      /\b(INICIO|FIN|ESCRIBIR|LEER|SI|SI NO|MIENTRAS|PARA|FUNCION|RETORNAR)\b|<-|←|\[.*\]/;
    for (const visual of systemVisuals) {
      for (const text of visualTexts(visual)) {
        expect(detectConcepts(text).size, `${visual}: "${text}"`).toBe(0);
        expect(text, `${visual}: "${text}"`).not.toMatch(codePattern);
      }
    }
  });

  it("keeps arithmetic-operators and counter to variables and numbers", () => {
    for (const visual of ["arithmetic-operators", "counter"] as const) {
      const layout = VISUAL_LAYOUTS[visual];
      for (const text of [...layout.texts.map((t) => t.text), ...(layout.extraTexts ?? [])]) {
        expect(detectConcepts(text).size, `${visual}: "${text}"`).toBe(0);
        expect(text, `${visual}: "${text}"`).not.toMatch(
          /\b(INICIO|FIN|ESCRIBIR|LEER|SI|MIENTRAS|PARA|FUNCION|RETORNAR)\b/
        );
      }
    }
    const arithmetic = visualTexts("arithmetic-operators").join("\n");
    for (const op of ["+", "-", "*", "/"]) {
      expect(arithmetic).toContain(op);
    }
    expect(arithmetic).toMatch(/\d/);
    expect(visualTexts("counter").join("\n")).toContain("contador");
  });

  it("uses the spec function syntax and no arrays in function visuals", () => {
    const functionVisuals = [
      "function-machine",
      "function-parameters",
      "function-return"
    ] as const;
    for (const visual of functionVisuals) {
      const texts = visualTexts(visual).join("\n");
      expect(texts, visual).not.toMatch(/\bARREGLO\b|\bARRAY\b|\[[^\]]*\]/);
    }
    const machine = visualTexts("function-machine").join("\n");
    expect(machine).toContain("INICIO");
    expect(machine).toContain("saludar()");
    expect(machine).toContain("FIN");
    expect(machine).toContain("FUNCION saludar()");
    expect(machine).toContain('ESCRIBIR "Hola"');
    expect(machine).toContain("FIN FUNCION");
    expect(machine).toContain("Hola");
    expect(machine).not.toContain("RETORNAR");
    expect(machine).not.toMatch(/\d/);
    expect(machine).not.toMatch(/FUNCION\s+\w+\([^)]+\)/);
    for (const visual of ["function-parameters", "function-return"] as const) {
      const texts = visualTexts(visual).join("\n");
      expect(texts, visual).toContain("FUNCION sumar(a, b)");
    }
    const returnText = visualTexts("function-return").join("\n");
    expect(returnText).toContain("RETORNAR a + b");
    expect(returnText).toContain("total <- sumar(2, 3)");
  });

  it("condition-branch speaks of executions, not loop rounds", () => {
    const layout = VISUAL_LAYOUTS["condition-branch"];
    const text = layout.texts.map((item) => item.text).join("\n");
    expect(text).toContain("En cada ejecución se toma un solo camino");
    expect(text).not.toMatch(/vuelta/i);
  });
});
