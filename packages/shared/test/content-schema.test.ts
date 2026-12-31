import { describe, it, expect } from "vitest";
import {
  Path,
  Lesson,
  Stage,
  Topic,
  Exercise,
  EXERCISE_KINDS,
  Answer,
  PathResponse,
  LessonResponse,
  CompleteLessonResponse,
  ReviewItem,
  LessonCard,
  LESSON_CARD_VISUALS,
  SCENE_VISUALS,
  LESSON_SOUNDSCAPES,
  validateStageGraph,
  validateLearningOrder,
  validateContentIds,
  validateDifficultyOrder,
  stageLessons,
  pathLessons,
  ExamCreateResponse,
  ExamAnswerResponse,
  ExamStateResponse
} from "../src/index.js";

const mc = {
  kind: "mc" as const,
  id: "e1",
  prompt: "¿Qué imprime?2+2",
  options: ["3", "4"],
  correctIndex: 1,
  explanation: "2+2 = 4",
  concept: "aritmetica",
  requires: []
};

const writeCode = {
  kind: "write_code" as const,
  id: "w1",
  prompt: "Mostrá los números del 1 al que se lee.",
  starter: ["INICIO", "  LEER n", "FIN"],
  mustUse: ["PARA"],
  tests: [
    { inputs: ["2"], output: ["1", "2"] },
    { inputs: ["0"], output: [] }
  ],
  solution: ["INICIO", "  LEER n", "  PARA i <- 1 HASTA n HACER", "    ESCRIBIR i", "  FIN PARA", "FIN"],
  explanation: "PARA repite una vez por número.",
  concept: "para-bucle",
  requires: []
};

describe("write_code", () => {
  it("accepts an exercise with and without what is optional", () => {
    expect(Exercise.parse(writeCode)).toEqual(writeCode);
    const { starter: _starter, mustUse: _mustUse, ...bare } = writeCode;
    expect(Exercise.parse(bare)).toEqual(bare);
    expect(Exercise.parse({ ...writeCode, avoid: ["MIENTRAS"] })).toEqual({ ...writeCode, avoid: ["MIENTRAS"] });
    const longest = { ...bare, solution: [...bare.solution, ...Array(24).fill("")] };
    expect(Exercise.parse(longest)).toEqual(longest);
  });

  const wrong: [name: string, change: object, message: RegExp][] = [
    ["a solution that fails", { solution: ["INICIO", "  LEER n", "  ESCRIBIR", "FIN"] }, /w1.*"line":3.*ESCRIBIR necesita/],
    ["a solution that shows something else", { solution: [...writeCode.solution.slice(0, 3), "    ESCRIBIR i + 1", ...writeCode.solution.slice(4)] }, /w1.*expected/],
    ["a solution right only for the first data", { solution: ["INICIO", "  LEER n", "  PARA i <- 1 HASTA 2 HACER", "    ESCRIBIR i", "  FIN PARA", "FIN"] }, /w1.*"inputs":\["0"\]/],
    ["a solution without a word it asks for", { mustUse: ["PARA", "MIENTRAS"] }, /w1.*MIENTRAS/],
    ["a solution with a word it forbids", { avoid: ["SI", "PARA"] }, /w1.*forbidden.*PARA/],
    ["a starter that is already right", { starter: writeCode.solution }, /w1.*starter/],
    ["a solution of 31 lines", { solution: [...writeCode.solution, ...Array(25).fill("")] }, /30/],
    ["no tests", { tests: [] }, /1/],
    ["six tests", { tests: Array(6).fill(writeCode.tests[0]) }, /5/]
  ];
  it.each(wrong)("refuses %s", (_name, change, message) => {
    const result = Exercise.safeParse({ ...writeCode, ...change });
    expect(result.error?.issues.map((issue) => issue.message).join()).toMatch(message);
  });

  it("checks it inside a whole path too", () => {
    const path = (exercise: object) => ({
      id: "p", title: "p", version: "1.0.0",
      stages: [{ id: "s", title: "s", description: "s", topics: [{ id: "t", title: "t", description: "t", lessons: [
        { id: "l", title: "l", summary: "l", difficulty: 1, cards: [{ title: "c", text: "c", teaches: ["para-bucle"] }], exercises: [exercise] }
      ] }] }]
    });
    expect(Path.safeParse(path(writeCode)).success).toBe(true);
    expect(Path.safeParse(path({ ...writeCode, starter: writeCode.solution })).success).toBe(false);
  });

  it("limits the code of an answer", () => {
    const parse = (code: unknown) => Answer.safeParse({ kind: "write_code", exerciseId: "w1", code }).success;
    expect(parse("INICIO\nFIN")).toBe(true);
    expect(parse("a".repeat(8000))).toBe(true);
    expect(parse("a".repeat(8001))).toBe(false);
    expect(parse("\n".repeat(199))).toBe(true);
    expect(parse("\n".repeat(200))).toBe(false);
    expect(parse(["INICIO"])).toBe(false);
  });
});

describe("content schema", () => {
  it("accepts the five exercise kinds", () => {
    expect(EXERCISE_KINDS).toEqual(["mc", "fill_blank", "order_steps", "predict_output", "write_code"]);
  });

  it("validates a minimal lesson with all four exercise kinds", () => {
    const exercises: Exercise[] = [
      mc,
      {
        kind: "fill_blank",
        id: "e2",
        prompt: "Completa",
        codeTemplate: ["INICIO", "  ESCRIBIR ___", "FIN"],
        blanks: [{ options: ["\"hola\"", "hola"], correctIndex: 0 }],
        explanation: "ESCRIBIR muestra texto entre comillas",
        concept: "escribir",
        requires: []
      },
      {
        kind: "order_steps",
        id: "e3",
        prompt: "Ordena",
        steps: ["INICIO", "LEER n", "ESCRIBIR n", "FIN"],
        explanation: "Un algoritmo empieza con INICIO y termina con FIN",
        concept: "estructura-algoritmo",
        requires: []
      },
      {
        kind: "predict_output",
        id: "e4",
        prompt: "¿Qué imprime?",
        code: ["x <- 3", "x <- x + 1", "ESCRIBIR x"],
        acceptedOutputs: ["4"],
        explanation: "x pasa de 3 a 4",
        concept: "asignacion",
        requires: ["aritmetica"]
      }
    ];
    const lesson: Lesson = {
      id: "l1",
      title: "Primer algoritmo",
      summary: "INICIO/FIN, LEER, ESCRIBIR",
      difficulty: 1,
      exercises
    };
    expect(lesson.exercises).toHaveLength(4);
    expect(() => Lesson.parse(lesson)).not.toThrow();
  });

  it("rejects an exercise with an unknown kind", () => {
    expect(() => Exercise.parse({ ...mc, kind: "video" })).toThrow();
  });

  it("rejects a lesson with no exercises", () => {
    expect(() =>
      Lesson.parse({ id: "l1", title: "t", summary: "s", difficulty: 1, exercises: [] })
    ).toThrow();
  });

  it("validates a path with stages and topics", () => {
    const path = {
      id: "p1",
      title: "Camino",
      version: "0.1.0",
      stages: [
        {
          id: "s1",
          title: "Pseudocódigo",
          description: "Lógica básica",
          dependsOn: [],
          topics: [
            {
              id: "t1",
              title: "Algoritmos",
              description: "Qué es un algoritmo",
              lessons: [
                {
                  id: "l1",
                  title: "t",
                  summary: "s",
                  difficulty: 1,
                  cards: [{ title: "Mate", text: "Texto", teaches: ["aritmetica"] }],
                  exercises: [mc]
                }
              ]
            }
          ]
        }
      ]
    };
    expect(() => Path.parse(path)).not.toThrow();
  });

  it("rejects a stage without topics or with an empty topic", () => {
    expect(() =>
      Stage.parse({
        id: "s1",
        title: "S",
        description: "d",
        dependsOn: [],
        lessons: [{ id: "l1", title: "t", summary: "s", difficulty: 1, exercises: [mc] }]
      } as unknown)
    ).toThrow();
    expect(() =>
      Stage.parse({
        id: "s1",
        title: "S",
        description: "d",
        dependsOn: [],
        topics: [{ id: "t1", title: "T", description: "d", lessons: [] }]
      })
    ).toThrow();
  });

  it("validates a Topic with lessons", () => {
    const topic: Topic = Topic.parse({
      id: "t1",
      title: "Algoritmos",
      description: "Qué es un algoritmo",
      lessons: [{ id: "l1", title: "t", summary: "s", difficulty: 1, exercises: [mc] }]
    });
    expect(topic.lessons).toHaveLength(1);
  });

  it("flattens stage and path lessons in topic order", () => {
    const stage = Stage.parse({
      id: "s1",
      title: "S",
      description: "d",
      dependsOn: [],
      topics: [
        {
          id: "t1",
          title: "T1",
          description: "d",
          lessons: [
            { id: "l1", title: "a", summary: "s", difficulty: 1, exercises: [mc] },
            { id: "l2", title: "b", summary: "s", difficulty: 2, exercises: [mc] }
          ]
        },
        {
          id: "t2",
          title: "T2",
          description: "d",
          lessons: [{ id: "l3", title: "c", summary: "s", difficulty: 3, exercises: [mc] }]
        }
      ]
    });
    expect(stageLessons(stage).map((l) => l.id)).toEqual(["l1", "l2", "l3"]);
    expect(pathLessons({ stages: [stage] }).map((l) => l.id)).toEqual(["l1", "l2", "l3"]);
  });

  it("rejects duplicate topic, lesson and exercise ids through Path.parse", () => {
    const pathWith = (topics: unknown[]) => ({
      id: "p1",
      title: "Camino",
      version: "0.1.0",
      stages: [{ id: "s1", title: "S", description: "d", dependsOn: [], topics }]
    });
    const lesson = { id: "l1", title: "t", summary: "s", difficulty: 1, exercises: [mc] };
    expect(() =>
      Path.parse(
        pathWith([
          { id: "t1", title: "T", description: "d", lessons: [lesson] },
          { id: "t1", title: "T2", description: "d", lessons: [{ ...lesson, id: "l2", exercises: [{ ...mc, id: "e2" }] }] }
        ])
      )
    ).toThrow(/Duplicate topic id/i);
    expect(() =>
      Path.parse(
        pathWith([
          {
            id: "t1",
            title: "T",
            description: "d",
            lessons: [lesson, { ...lesson, exercises: [{ ...mc, id: "e2" }] }]
          }
        ])
      )
    ).toThrow(/Duplicate lesson id/i);
    expect(() =>
      Path.parse(
        pathWith([
          {
            id: "t1",
            title: "T",
            description: "d",
            lessons: [{ ...lesson, exercises: [mc, { ...mc }] }]
          }
        ])
      )
    ).toThrow(/Duplicate exercise id/i);
  });

  it("accepts non-decreasing difficulty and rejects a decrease along the path", () => {
    const makePath = (difficulties: number[]) => ({
      id: "p1",
      title: "Camino",
      version: "0.1.0",
      stages: [
        {
          id: "s1",
          title: "S",
          description: "d",
          dependsOn: [],
          topics: [
            {
              id: "t1",
              title: "T",
              description: "d",
              lessons: difficulties.slice(0, 2).map((difficulty, i) => ({
                id: `l${i}`,
                title: "t",
                summary: "s",
                difficulty,
                cards: [{ title: "c", text: "texto", teaches: ["aritmetica"] }],
                exercises: [{ ...mc, id: `e${i}` }]
              }))
            },
            {
              id: "t2",
              title: "T2",
              description: "d",
              lessons: difficulties.slice(2).map((difficulty, i) => ({
                id: `l${i + 2}`,
                title: "t",
                summary: "s",
                difficulty,
                cards: [{ title: "c", text: "texto", teaches: ["aritmetica"] }],
                exercises: [{ ...mc, id: `e${i + 2}` }]
              }))
            }
          ]
        }
      ]
    });
    expect(() => Path.parse(makePath([1, 2, 2, 5]))).not.toThrow();
    expect(() => Path.parse(makePath([1, 3, 2, 5]))).toThrow(/difficulty/i);
  });

  it("validates ids and difficulty order through the exported helpers", () => {
    const stages = [
      {
        id: "s1",
        dependsOn: [],
        topics: [
          {
            id: "t1",
            title: "T",
            description: "d",
            lessons: [{ id: "l1", title: "t", summary: "s", difficulty: 2, exercises: [{ id: "e1" }] }]
          }
        ]
      }
    ];
    expect(() => validateContentIds(stages)).not.toThrow();
    expect(() => validateDifficultyOrder(stages)).not.toThrow();
    const decreasing = [
      {
        id: "s1",
        dependsOn: [],
        topics: [
          {
            id: "t1",
            title: "T",
            description: "d",
            lessons: [
              { id: "l1", title: "t", summary: "s", difficulty: 2, exercises: [{ id: "e1" }] },
              { id: "l2", title: "t", summary: "s", difficulty: 1, exercises: [{ id: "e2" }] }
            ]
          }
        ]
      }
    ];
    expect(() => validateDifficultyOrder(decreasing)).toThrow(/l2.*l1/);
  });

  it("accepts optional cards on a lesson with a closed visual enum", () => {
    const lesson = {
      id: "l1",
      title: "t",
      summary: "s",
      difficulty: 1,
      cards: [
        { title: "Partes", text: "Un sistema son partes conectadas.", visual: "parts-to-system", teaches: ["definicion-sistema"] },
        { title: "Idea", text: "Sin visual también vale.", teaches: ["definicion-sistema"] }
      ],
      exercises: [mc]
    };
    const parsed = Lesson.parse(lesson);
    expect(parsed.cards).toHaveLength(2);
    expect(parsed.cards?.[0]?.visual).toBe("parts-to-system");
    expect(parsed.cards?.[1]).not.toHaveProperty("visual");
  });

  it("keeps cards optional for lessons that only have summary", () => {
    const lesson = { id: "l1", title: "t", summary: "s", difficulty: 1, exercises: [mc] };
    expect(Lesson.parse(lesson).cards).toBeUndefined();
  });

  it("rejects a card with an unknown visual", () => {
    expect(() =>
      LessonCard.parse({ title: "t", text: "texto", visual: "holograma", teaches: ["x"] })
    ).toThrow();
  });

  it("rejects a card over 40 words", () => {
    const words = Array.from({ length: 41 }, (_, i) => `palabra${i}`).join(" ");
    expect(() => LessonCard.parse({ title: "t", text: words, teaches: ["x"] })).toThrow();
  });

  it("keeps an example program apart from the 40 word text", () => {
    const code = Array.from({ length: 25 }, () => "  total <- total + numeros[i]");
    const card = LessonCard.parse({ title: "t", text: "Mirá", code, output: ["8", "2"], teaches: ["x"] });
    expect(card.code).toEqual(code);
    expect(card.output).toEqual(["8", "2"]);
    expect(() => LessonCard.parse({ title: "t", text: "a", code: [...code, "FIN"], teaches: ["x"] })).toThrow();
    expect(() => LessonCard.parse({ title: "t", text: "a", code: [], teaches: ["x"] })).toThrow();
  });

  it("rejects cards with empty title or text", () => {
    expect(() => LessonCard.parse({ title: "", text: "ok", teaches: ["x"] })).toThrow();
    expect(() => LessonCard.parse({ title: "ok", text: "", teaches: ["x"] })).toThrow();
  });

  it("requires cards to declare what they teach", () => {
    expect(() => LessonCard.parse({ title: "t", text: "texto" })).toThrow();
    const card = LessonCard.parse({ title: "t", text: "texto", teaches: ["concepto"] });
    expect(card.teaches).toEqual(["concepto"]);
  });

  it("exposes the closed list of card visuals and soundscapes", () => {
    expect(LESSON_CARD_VISUALS).toEqual([
      "parts-to-system",
      "input-process-output",
      "feedback-loop",
      "boundary-environment",
      "nested-subsystems",
      "software-system",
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
      "synergy",
      "emergence",
      "entropy-order",
      "homeostasis",
      "equifinality",
      "open-closed-system",
      "black-box",
      "process-map",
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
      "problem-breakdown",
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
      "algorithm-properties",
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
      "paradigm-mix",
      "class-mold",
      "own-state",
      "method-call",
      "constructor-build",
      "capsule-guard",
      "has-a",
      "inherit-tree",
      "override-action",
      "same-message",
      "contract-check",
      "responsibility-split",
      "composition-swap",
      ...SCENE_VISUALS
    ]);
    expect(LESSON_SOUNDSCAPES).toEqual([
      "orbit",
      "machine",
      "network",
      "terminal",
      "memory",
      "crossroads",
      "engine"
    ]);
  });

  it("validates Stage dependsOn", () => {
    const stage = {
      id: "s1",
      title: "Pseudocódigo",
      description: "d",
      dependsOn: ["stage-tgs"],
      topics: [
        {
          id: "t1",
          title: "T",
          description: "d",
          lessons: [{ id: "l1", title: "t", summary: "s", difficulty: 1, exercises: [mc] }]
        }
      ]
    };
    expect(Stage.parse(stage).dependsOn).toEqual(["stage-tgs"]);
  });

  it("rejects duplicate steps inside order_steps", () => {
    expect(() =>
      Exercise.parse({
        kind: "order_steps",
        id: "e3",
        prompt: "Ordena",
        steps: ["LEER n", "LEER n", "ESCRIBIR n"],
        explanation: "x",
        concept: "c",
        requires: []
      })
    ).toThrow(/repeat|duplic/i);
  });

  it("accepts distinct steps inside order_steps", () => {
    expect(() =>
      Exercise.parse({
        kind: "order_steps",
        id: "e3",
        prompt: "Ordena",
        steps: ["LEER n", "ESCRIBIR n"],
        explanation: "x",
        concept: "c",
        requires: []
      })
    ).not.toThrow();
  });
});

describe("learning order", () => {
  const stage = (
    id: string,
    dependsOn: string[],
    lessons: Array<{
      id: string;
      cards?: Array<{ teaches: string[] }>;
      exercises: Array<{ id: string; concept: string; requires: string[] }>;
    }>,
    topics?: Array<{
      id: string;
      lessons: Array<{
        id: string;
        cards?: Array<{ teaches: string[] }>;
        exercises: Array<{ id: string; concept: string; requires: string[] }>;
      }>;
    }>
  ) => ({
    id,
    dependsOn,
    topics: topics ?? [
      { id: `${id}-t1`, title: "T", description: "d", lessons },
    ],
  });

  it("accepts concepts taught in the same lesson or in a dependency stage", () => {
    expect(() =>
      validateLearningOrder([
        stage("a", [], [
          {
            id: "a-l1",
            cards: [{ teaches: ["base"] }],
            exercises: [{ id: "a-e1", concept: "base", requires: [] }]
          }
        ]),
        stage("b", ["a"], [
          {
            id: "b-l1",
            cards: [{ teaches: ["next"] }],
            exercises: [{ id: "b-e1", concept: "next", requires: ["base"] }]
          }
        ])
      ])
    ).not.toThrow();
  });

  it("rejects an exercise whose concept no card taught yet, naming lesson, exercise and concept", () => {
    expect(() =>
      validateLearningOrder([
        stage("a", [], [
          {
            id: "lesson-a",
            cards: [{ teaches: ["other"] }],
            exercises: [{ id: "exercise-a", concept: "missing-concept", requires: [] }]
          }
        ])
      ])
    ).toThrow(/lesson-a.*exercise-a.*missing-concept/);
  });

  it("rejects a required concept taught only in a later lesson", () => {
    expect(() =>
      validateLearningOrder([
        stage("a", [], [
          {
            id: "lesson-1",
            cards: [{ teaches: ["first"] }],
            exercises: [{ id: "ex-1", concept: "first", requires: ["later"] }]
          },
          {
            id: "lesson-2",
            cards: [{ teaches: ["later"] }],
            exercises: [{ id: "ex-2", concept: "later", requires: [] }]
          }
        ])
      ])
    ).toThrow(/lesson-1.*ex-1.*later/);
  });

  it("rejects a concept borrowed from a stage that is not a dependency", () => {
    expect(() =>
      validateLearningOrder([
        stage("a", [], [
          {
            id: "a-l1",
            cards: [{ teaches: ["only-in-a"] }],
            exercises: [{ id: "a-e1", concept: "only-in-a", requires: [] }]
          }
        ]),
        stage("b", [], [
          {
            id: "b-l1",
            cards: [{ teaches: ["own"] }],
            exercises: [{ id: "b-e1", concept: "only-in-a", requires: ["own"] }]
          }
        ])
      ])
    ).toThrow(/b-l1.*b-e1.*only-in-a/);
  });

  it("teaches across topics in order and rejects a concept from a later topic", () => {
    expect(() =>
      validateLearningOrder([
        stage("a", [], [], [
          {
            id: "t1",
            lessons: [
              {
                id: "a-l1",
                cards: [{ teaches: ["base"] }],
                exercises: [{ id: "a-e1", concept: "base", requires: [] }]
              }
            ]
          },
          {
            id: "t2",
            lessons: [
              {
                id: "a-l2",
                cards: [{ teaches: ["next"] }],
                exercises: [{ id: "a-e2", concept: "next", requires: ["base"] }]
              }
            ]
          }
        ])
      ])
    ).not.toThrow();
    expect(() =>
      validateLearningOrder([
        stage("a", [], [], [
          {
            id: "t1",
            lessons: [
              {
                id: "a-l1",
                cards: [{ teaches: ["first"] }],
                exercises: [{ id: "a-e1", concept: "first", requires: ["later"] }]
              }
            ]
          },
          {
            id: "t2",
            lessons: [
              {
                id: "a-l2",
                cards: [{ teaches: ["later"] }],
                exercises: [{ id: "a-e2", concept: "later", requires: [] }]
              }
            ]
          }
        ])
      ])
    ).toThrow(/a-l1.*a-e1.*later/);
  });

  it("makes Path.parse fail with lesson, exercise and concept in the message", () => {
    const badPath = {
      id: "p1",
      title: "Camino",
      version: "0.1.0",
      stages: [
        {
          id: "s1",
          title: "Stage",
          description: "d",
          dependsOn: [],
          topics: [
            {
              id: "t1",
              title: "T",
              description: "d",
              lessons: [
                {
                  id: "bad-lesson",
                  title: "t",
                  summary: "s",
                  difficulty: 1,
                  cards: [{ title: "c", text: "texto", teaches: ["known"] }],
                  exercises: [
                    {
                      kind: "mc",
                      id: "bad-exercise",
                      prompt: "p",
                      options: ["a", "b"],
                      correctIndex: 0,
                      explanation: "e",
                      concept: "unknown-concept",
                      requires: []
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    };
    expect(() => Path.parse(badPath)).toThrow(/bad-lesson.*bad-exercise.*unknown-concept/);
  });
});

describe("stage dependency graph", () => {
  it("accepts a valid branching graph", () => {
    expect(() =>
      validateStageGraph([
        { id: "a", dependsOn: [] },
        { id: "b", dependsOn: ["a"] },
        { id: "c", dependsOn: ["a"] },
        { id: "d", dependsOn: ["b", "c"] }
      ])
    ).not.toThrow();
  });

  it("rejects an unknown dependency id", () => {
    expect(() => validateStageGraph([{ id: "a", dependsOn: ["missing"] }])).toThrow();
  });

  it("rejects a cycle", () => {
    expect(() =>
      validateStageGraph([
        { id: "a", dependsOn: ["b"] },
        { id: "b", dependsOn: ["a"] }
      ])
    ).toThrow();
  });

  it("rejects duplicate stage ids", () => {
    expect(() =>
      validateStageGraph([
        { id: "a", dependsOn: [] },
        { id: "a", dependsOn: [] }
      ])
    ).toThrow();
  });
});

describe("answers and grading types", () => {
  it("validates each answer kind", () => {
    expect(() => Answer.parse({ kind: "mc", exerciseId: "e1", selectedIndex: 1 })).not.toThrow();
    expect(() =>
      Answer.parse({ kind: "fill_blank", exerciseId: "e2", selectedIndices: [0] })
    ).not.toThrow();
    expect(() =>
      Answer.parse({ kind: "order_steps", exerciseId: "e3", steps: ["b", "a"] })
    ).not.toThrow();
    expect(() =>
      Answer.parse({ kind: "predict_output", exerciseId: "e4", output: "4" })
    ).not.toThrow();
  });
});

describe("protocol types", () => {
  it("validates PathResponse with topics, totals, exam and the flat lessons array", () => {
    const lessonProgress = {
      lessonId: "l1",
      title: "Primer algoritmo",
      unlocked: true,
      completed: false,
      skipped: false,
      bestScore: 0,
      totalExercises: 4
    };
    const response = {
      contentVersion: "0.1.0",
      xp: 10,
      streakDays: 3,
      stages: [
        {
          stageId: "s1",
          title: "Pseudocódigo",
          description: "d",
          dependsOn: [],
          unlocked: true,
          completedLessons: 0,
          totalLessons: 1,
          exam: {
            available: true,
            passed: false,
            questionCount: 40,
            maxMistakes: 8,
            bestPercent: 0,
            openAttempt: false
          },
          topics: [
            {
              topicId: "t1",
              title: "Algoritmos",
              description: "Qué es un algoritmo",
              unlocked: true,
              completed: false,
              completedLessons: 0,
              totalLessons: 1,
              lessons: [lessonProgress]
            }
          ],
          lessons: [lessonProgress]
        }
      ],
      planned: [
        {
          id: "planned-algorithms",
          title: "Bases de algoritmos",
          description: "Qué es un algoritmo",
          dependsOn: ["stage-pseudocode"]
        }
      ]
    };
    const parsed = PathResponse.parse(response);
    expect(parsed.stages[0]!.topics).toHaveLength(1);
    expect(parsed.stages[0]!.exam.questionCount).toBe(40);
    expect(parsed.stages[0]!.lessons).toHaveLength(1);
  });

  it("validates exam create, state and answer responses and strips hints from exam questions", () => {
    const strippedMc = { kind: "mc", id: "e1", prompt: "p", options: ["a", "b"] };
    const create = ExamCreateResponse.parse({
      examId: "x1",
      stageId: "stage-tgs",
      status: "open",
      answered: 0,
      total: 17,
      mistakes: 0,
      maxMistakes: 3,
      question: {
        ...strippedMc,
        correctIndex: 1,
        explanation: "secret",
        concept: "secret-concept",
        requires: ["base"],
        teaches: ["x"]
      }
    });
    expect(create.question).not.toBeNull();
    for (const key of ["correctIndex", "explanation", "concept", "requires", "teaches"]) {
      expect(create.question).not.toHaveProperty(key);
    }
    expect(() =>
      ExamStateResponse.parse({
        examId: "x1",
        stageId: "stage-tgs",
        status: "passed",
        answered: 17,
        total: 17,
        mistakes: 1,
        maxMistakes: 3,
        question: null,
        result: {
          passed: true,
          percent: 94,
          correctCount: 16,
          answered: 17,
          total: 17,
          topics: [{ topicId: "t1", title: "T", correct: 16, answered: 17 }]
        }
      })
    ).not.toThrow();
    expect(() =>
      ExamAnswerResponse.parse({
        correct: true,
        status: "open",
        answered: 1,
        total: 17,
        mistakes: 0,
        maxMistakes: 3,
        question: strippedMc,
        result: null
      })
    ).not.toThrow();
    expect(() =>
      ExamAnswerResponse.parse({
        correct: true,
        status: "passed",
        answered: 17,
        total: 17,
        mistakes: 0,
        maxMistakes: 3,
        question: null,
        result: {
          passed: true,
          percent: 100,
          correctCount: 17,
          answered: 17,
          total: 17,
          topics: []
        }
      })
    ).not.toThrow();
  });

  it("validates LessonResponse without answer fields", () => {
    const strippedMc = {
      kind: "mc",
      id: "e1",
      prompt: "p",
      options: ["a", "b"],
      explanation: "e",
      concept: "c"
    };
    const response = {
      lessonId: "l1",
      title: "t",
      summary: "s",
      exercises: [strippedMc]
    };
    expect(() => LessonResponse.parse(response)).not.toThrow();
    // Extra answer fields are not part of the wire shape: Zod strips them.
    const parsed = LessonResponse.parse({
      ...response,
      exercises: [{ ...strippedMc, correctIndex: 1 }]
    });
    expect(parsed.exercises[0]).not.toHaveProperty("correctIndex");
  });

  it("validates LessonResponse cards and soundscape passthrough, stripping teaches", () => {
    const response = {
      lessonId: "l1",
      title: "t",
      summary: "s",
      soundscape: "orbit",
      cards: [
        { title: "Partes", text: "Texto corto", visual: "parts-to-system", teaches: ["definicion-sistema"] },
        { title: "Otra", text: "Otra idea", teaches: ["otra"] }
      ],
      exercises: []
    };
    const parsed = LessonResponse.parse(response);
    expect(parsed.soundscape).toBe("orbit");
    expect(parsed.cards).toHaveLength(2);
    expect(parsed.cards?.[0]).not.toHaveProperty("teaches");
  });

  it("strips requires from LessonResponse exercises", () => {
    const exercise = {
      kind: "mc",
      id: "e1",
      prompt: "p",
      options: ["a", "b"],
      explanation: "e",
      concept: "c",
      requires: ["base"]
    };
    const parsed = LessonResponse.parse({
      lessonId: "l1",
      title: "t",
      summary: "s",
      exercises: [exercise]
    });
    expect(parsed.exercises[0]).not.toHaveProperty("requires");
  });

  it("validates CompleteLessonResponse", () => {
    expect(() =>
      CompleteLessonResponse.parse({
        completed: true,
        lessonCompleted: true,
        passingThreshold: 70,
        xpEarned: 20,
        xp: 30,
        unlockedLessonId: "l2"
      })
    ).not.toThrow();
  });

  it("validates ReviewItem", () => {
    expect(() =>
      ReviewItem.parse({ concept: "aritmetica", dueAt: "2026-01-02T00:00:00.000Z", exercise: mc })
    ).not.toThrow();
  });
});
