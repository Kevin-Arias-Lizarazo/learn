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
  validateStageGraph
} from "../src/index.js";

const mc = {
  kind: "mc" as const,
  id: "e1",
  prompt: "¿Qué imprime?2+2",
  options: ["3", "4"],
  correctIndex: 1,
  explanation: "2+2 = 4",
  concept: "aritmetica"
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
        concept: "escribir"
      },
      {
        kind: "order_steps",
        id: "e3",
        prompt: "Ordena",
        steps: ["INICIO", "LEER n", "ESCRIBIR n", "FIN"],
        explanation: "Un algoritmo empieza con INICIO y termina con FIN",
        concept: "estructura-algoritmo"
      },
      {
        kind: "predict_output",
        id: "e4",
        prompt: "¿Qué imprime?",
        code: ["x <- 3", "x <- x + 1", "ESCRIBIR x"],
        acceptedOutputs: ["4"],
        explanation: "x pasa de 3 a 4",
        concept: "asignacion"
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
              exercises: [mc]
            }
          ]
        }
      ]
    };
    expect(() => Path.parse(path)).not.toThrow();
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
