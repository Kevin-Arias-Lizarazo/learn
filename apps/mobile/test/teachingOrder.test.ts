import { describe, expect, it } from "vitest";
import { LESSON_CARD_VISUALS, type LessonCardVisual } from "@learn/shared";
import { VISUAL_SPECS } from "../src/visuals/specs";
import { VISUAL_LAYOUTS } from "../src/visuals/layout";

/**
 * Small table mirrored from @learn/content (stage order and which concepts
 * each lesson's cards teach), because @learn/content is not resolvable from
 * the mobile package. It keeps the mobile visuals honest about teaching order.
 */
const LESSON_ORDER = [
  "tgs-l1",
  "tgs-l2",
  "tgs-l3",
  "tgs-l4",
  "tgs-l5",
  "tgs-propiedades",
  "tgs-tipos",
  "tgs-modelar",
  "s1-l1",
  "s1-l2",
  "s1-leer",
  "s1-aritmetica",
  "pseudo-operadores-2",
  "s1-intercambio",
  "s1-condiciones",
  "s1-l3",
  "s1-mod",
  "pseudo-condicionales-5",
  "s1-l4",
  "s1-para",
  "pseudo-bucles-5",
  "s1-contador",
  "s1-acumulador",
  "s1-trazas",
  "s1-funciones",
  "s1-problemas"
] as const;

const LESSON_TAUGHT: Record<string, readonly string[]> = {
  "tgs-l1": [],
  "tgs-l2": [],
  "tgs-l3": [],
  "tgs-l4": [],
  "tgs-l5": [],
  "tgs-propiedades": [],
  "tgs-tipos": [],
  "tgs-modelar": [],
  "s1-l1": ["estructura-algoritmo", "escribir-salida"],
  "s1-l2": ["variables", "asignacion", "asignacion-sobrescribe"],
  "s1-leer": ["leer-entrada"],
  "s1-aritmetica": ["expresiones-aritmeticas", "asignacion"],
  "pseudo-operadores-2": ["expresiones-aritmeticas", "precedencia-operatoria"],
  "s1-intercambio": ["variables-auxiliares", "asignacion"],
  "s1-condiciones": ["comparaciones", "operadores-logicos"],
  "s1-l3": ["condicion-si"],
  "s1-mod": ["operador-mod", "condicion-si"],
  "pseudo-condicionales-5": ["condicional-anidada", "condicion-si", "comparaciones"],
  "s1-l4": ["mientras-bucle"],
  "s1-para": ["para-bucle", "para-paso"],
  "pseudo-bucles-5": ["bucle-anidado", "para-bucle", "asignacion"],
  "s1-contador": ["variables", "asignacion", "expresiones-aritmeticas"],
  "s1-acumulador": ["acumulador-bucle"],
  "s1-trazas": ["variables", "asignacion", "acumulador-bucle"],
  "s1-funciones": ["funciones", "asignacion", "expresiones-aritmeticas"],
  "s1-problemas": [
    "funciones",
    "asignacion",
    "expresiones-aritmeticas",
    "variables"
  ]
};

const VISUAL_FIRST_LESSON: Record<LessonCardVisual, string> = {
  "parts-to-system": "tgs-l1",
  "input-process-output": "tgs-l1",
  "feedback-loop": "tgs-l1",
  "nested-subsystems": "tgs-l2",
  "software-system": "tgs-l3",
  "boundary-environment": "tgs-l4",
  "algorithm-steps": "s1-l1",
  "screen-output": "s1-l1",
  "variable-box": "s1-l2",
  "keyboard-input": "s1-leer",
  "assignment-update": "s1-aritmetica",
  "swap-values": "s1-intercambio",
  "true-false": "s1-condiciones",
  "condition-branch": "s1-l3",
  remainder: "s1-mod",
  "loop-while": "s1-l4",
  "loop-count": "s1-para",
  accumulator: "s1-acumulador",
  synergy: "tgs-propiedades",
  emergence: "tgs-propiedades",
  "entropy-order": "tgs-propiedades",
  homeostasis: "tgs-propiedades",
  equifinality: "tgs-propiedades",
  "open-closed-system": "tgs-tipos",
  "black-box": "tgs-tipos",
  "process-map": "tgs-modelar",
  "arithmetic-operators": "s1-aritmetica",
  "operator-precedence": "pseudo-operadores-2",
  "logic-gates": "s1-condiciones",
  "nested-condition": "pseudo-condicionales-5",
  "nested-loops": "pseudo-bucles-5",
  "function-machine": "s1-funciones",
  "function-parameters": "s1-funciones",
  "function-return": "s1-funciones",
  counter: "s1-contador",
  "trace-table": "s1-trazas",
  "problem-breakdown": "s1-problemas"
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
  { concept: "para-paso", pattern: /\bPASO\b/ },
  { concept: "operador-mod", pattern: /\bMOD\b/ },
  { concept: "operadores-logicos", pattern: /\bY\b|\bO\b/ },
  { concept: "funciones", pattern: /\bFUNCION\b|\bRETORNAR\b/ },
  { concept: "arreglos", pattern: /\bARREGLO\b|\bARRAY\b|\[[^\]]+\]/ },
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
  it("assigns every visual a first lesson in the content order", () => {
    expect(Object.keys(VISUAL_FIRST_LESSON).sort()).toEqual(
      [...LESSON_CARD_VISUALS].sort()
    );
    for (const lessonId of Object.values(VISUAL_FIRST_LESSON)) {
      expect(LESSON_ORDER).toContain(lessonId as (typeof LESSON_ORDER)[number]);
    }
  });

  it("shows no pseudocode syntax a visual was not taught by its first lesson", () => {
    const violations: string[] = [];
    for (const visual of Object.keys(VISUAL_FIRST_LESSON) as LessonCardVisual[]) {
      const lessonId = VISUAL_FIRST_LESSON[visual];
      const taught = taughtUpTo(lessonId);
      for (const text of visualTexts(visual)) {
        for (const concept of detectConcepts(text)) {
          if (!taught.has(concept)) {
            violations.push(
              `${visual} (${lessonId}) shows "${text}" requiring untaught concept "${concept}"`
            );
          }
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
      expect(texts, visual).toContain("FUNCION sumar(a, b)");
      expect(texts, visual).toMatch(/RETORNAR a \+ b|sumar\(2, 3\)/);
      expect(texts, visual).not.toMatch(/\bARREGLO\b|\bARRAY\b|\[[^\]]*\]/);
    }
    const machine = visualTexts("function-machine").join("\n");
    expect(machine).toContain("FUNCION sumar(a, b)");
    expect(machine).toContain("RETORNAR a + b");
    expect(machine).toContain("FIN FUNCION");
    expect(machine).toContain("total <- sumar(2, 3)");
  });

  it("condition-branch speaks of executions, not loop rounds", () => {
    const layout = VISUAL_LAYOUTS["condition-branch"];
    const text = layout.texts.map((item) => item.text).join("\n");
    expect(text).toContain("En cada ejecución se toma un solo camino");
    expect(text).not.toMatch(/vuelta/i);
  });
});
