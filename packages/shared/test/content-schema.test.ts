import { describe, it, expect } from "vitest";
import {
  Path,
  Lesson,
  Stage,
  Exercise,
  EXERCISE_KINDS,
  Answer,
  PathResponse,
  LessonResponse,
  CompleteLessonResponse,
  ReviewItem,
  LessonCard,
  LESSON_CARD_VISUALS,
  LESSON_SOUNDSCAPES,
  validateStageGraph,
  validateLearningOrder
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

describe("content schema", () => {
  it("accepts the four exercise kinds", () => {
    expect(EXERCISE_KINDS).toEqual(["mc", "fill_blank", "order_steps", "predict_output"]);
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

  it("validates a path with stages", () => {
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
    };
    expect(() => Path.parse(path)).not.toThrow();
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
      "accumulator"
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
      lessons: [
        { id: "l1", title: "t", summary: "s", difficulty: 1, exercises: [mc] }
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
    }>
  ) => ({ id, dependsOn, lessons });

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
  it("validates PathResponse", () => {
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
          lessons: [
            {
              lessonId: "l1",
              title: "Primer algoritmo",
              unlocked: true,
              completed: false,
              bestScore: 0,
              totalExercises: 4
            }
          ]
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
    expect(() => PathResponse.parse(response)).not.toThrow();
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
