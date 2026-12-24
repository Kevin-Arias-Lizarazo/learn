import { describe, expect, it } from "vitest";
import type {
  ExamResult,
  ExamTopicResult,
  LessonProgress,
  StageProgress,
  TopicProgress
} from "@learn/shared";
import {
  ACTIVE_EXAM_KEY,
  afterAnswerPhase,
  answerReactionTitle,
  examActionLabel,
  examQuestionLabel,
  examRulesText,
  mistakeCounterText,
  mistakeTone,
  mistakeWarning,
  openExamKey,
  parseActiveExam,
  practiceTopicLabel,
  sectionsUnlockedByPassing,
  serializeActiveExam,
  weakestTopic
} from "../src/logic/exam";

function topicResult(
  topicId: string,
  title: string,
  correct: number,
  answered: number
): ExamTopicResult {
  return { topicId, title, correct, answered };
}

function resultOf(
  passed: boolean,
  topics: ExamTopicResult[],
  overrides: Partial<ExamResult> = {}
): ExamResult {
  const correctCount = topics.reduce((sum, item) => sum + item.correct, 0);
  const answered = topics.reduce((sum, item) => sum + item.answered, 0);
  const total = overrides.total ?? 40;
  return {
    passed,
    percent: Math.round((correctCount / total) * 100),
    correctCount,
    answered,
    total,
    topics,
    ...overrides
  };
}

function lesson(id: string, completed = false): LessonProgress {
  return {
    lessonId: id,
    title: id,
    unlocked: true,
    completed,
    skipped: false,
    bestScore: 0,
    totalExercises: 4
  };
}

function stage(
  id: string,
  title: string,
  lessons: LessonProgress[],
  overrides: Partial<StageProgress> = {}
): StageProgress {
  const topic: TopicProgress = {
    topicId: `${id}-t`,
    title: `${title} tema`,
    description: "",
    unlocked: true,
    completed: lessons.every((item) => item.completed),
    completedLessons: lessons.filter((item) => item.completed).length,
    totalLessons: lessons.length,
    lessons
  };
  return {
    stageId: id,
    title,
    description: "",
    dependsOn: [],
    unlocked: true,
    completedLessons: topic.completedLessons,
    totalLessons: topic.totalLessons,
    exam: {
      available: true,
      passed: false,
      questionCount: 40,
      maxMistakes: 8,
      bestPercent: 0,
      openAttempt: false
    },
    topics: [topic],
    lessons,
    ...overrides
  };
}

describe("exam rules intro", () => {
  it("writes plain rules with the real numbers from the API", () => {
    const rules = examRulesText({ questionCount: 40, maxMistakes: 8 });
    expect(rules).toEqual([
      "40 preguntas, una por vez.",
      "Se permiten 8 faltas: la falta 9 termina el examen al instante.",
      "Sin ayudas: no hay teoría, pistas ni explicaciones.",
      "No se puede volver atrás ni cambiar una respuesta.",
      "Si salís, el intento queda abierto y lo continuás después."
    ]);
  });

  it("adapts the numbers to the stage exam progress", () => {
    const rules = examRulesText({ questionCount: 10, maxMistakes: 2 });
    expect(rules[0]).toBe("10 preguntas, una por vez.");
    expect(rules[1]).toBe(
      "Se permiten 2 faltas: la falta 3 termina el examen al instante."
    );
  });

  it("uses Empezar or Continuar depending on an open attempt", () => {
    expect(examActionLabel(false)).toBe("Empezar examen");
    expect(examActionLabel(true)).toBe("Continuar examen");
  });
});

describe("exam progress, mistakes and reactions", () => {
  it("shows the current question number before and after answering", () => {
    expect(examQuestionLabel({ answered: 0, total: 40, showingReaction: false })).toBe(
      "Pregunta 1 de 40"
    );
    expect(examQuestionLabel({ answered: 11, total: 40, showingReaction: false })).toBe(
      "Pregunta 12 de 40"
    );
    expect(examQuestionLabel({ answered: 11, total: 40, showingReaction: true })).toBe(
      "Pregunta 11 de 40"
    );
    expect(examQuestionLabel({ answered: 40, total: 40, showingReaction: false })).toBe(
      "Pregunta 40 de 40"
    );
  });

  it("counts mistakes against the limit in plain text", () => {
    expect(mistakeCounterText({ mistakes: 3, maxMistakes: 8 })).toBe("Faltas 3 de 8");
    expect(mistakeCounterText({ mistakes: 0, maxMistakes: 0 })).toBe("Faltas 0 de 0");
  });

  it("warns calmly near the limit and marks the tone", () => {
    expect(mistakeWarning({ mistakes: 3, maxMistakes: 8 })).toBeNull();
    expect(mistakeTone({ mistakes: 3, maxMistakes: 8 })).toBe("calm");

    expect(mistakeWarning({ mistakes: 6, maxMistakes: 8 })).toBe(
      "Te quedan 2 faltas: respondé con calma."
    );
    expect(mistakeTone({ mistakes: 6, maxMistakes: 8 })).toBe("near");

    expect(mistakeWarning({ mistakes: 7, maxMistakes: 8 })).toBe(
      "Te queda 1 falta: la próxima falla termina el examen."
    );
    expect(mistakeTone({ mistakes: 7, maxMistakes: 8 })).toBe("near");

    expect(mistakeWarning({ mistakes: 8, maxMistakes: 8 })).toBe(
      "Llegaste al límite: la próxima falla termina el examen."
    );
    expect(mistakeTone({ mistakes: 8, maxMistakes: 8 })).toBe("critical");
  });

  it("labels a short right or wrong reaction and whether the result comes next", () => {
    expect(answerReactionTitle(true)).toBe("¡Correcto!");
    expect(answerReactionTitle(false)).toBe("Casi");
    expect(afterAnswerPhase("open")).toBe("reaction");
    expect(afterAnswerPhase("passed")).toBe("result");
    expect(afterAnswerPhase("failed")).toBe("result");
  });
});

describe("exam result", () => {
  it("picks the weakest answered topic and labels its practice action", () => {
    const topics = [
      topicResult("a", "Sistemas", 3, 4),
      topicResult("b", "Bucles", 1, 2),
      topicResult("c", "Variables", 0, 0)
    ];
    const weak = weakestTopic(topics);
    expect(weak?.topicId).toBe("b");
    expect(practiceTopicLabel(weak!)).toBe("Practicar Bucles");
  });

  it("breaks ties by fewer correct answers and then order", () => {
    expect(
      weakestTopic([
        topicResult("a", "A", 2, 4),
        topicResult("b", "B", 1, 2)
      ])?.topicId
    ).toBe("b");
    expect(
      weakestTopic([
        topicResult("a", "A", 1, 2),
        topicResult("b", "B", 1, 2)
      ])?.topicId
    ).toBe("a");
  });

  it("falls back to the first topic when nothing was answered", () => {
    const weak = weakestTopic([
      topicResult("a", "A", 0, 0),
      topicResult("b", "B", 0, 0)
    ]);
    expect(weak?.topicId).toBe("a");
  });

  it("lists the sections unlocked by passing, resolving dependencies", () => {
    const stages = [
      stage("s1", "Sistemas", [lesson("l1", true)], { unlocked: true }),
      stage("s2", "Pseudocódigo", [lesson("l2", false)], {
        unlocked: true,
        dependsOn: ["s1"]
      }),
      stage("s3", "Algoritmos", [lesson("l3", false)], {
        unlocked: false,
        dependsOn: ["s2"]
      })
    ];
    expect(sectionsUnlockedByPassing(stages, "s1")).toEqual(["Pseudocódigo"]);
    expect(sectionsUnlockedByPassing(stages, "s3")).toEqual([]);
  });

  it("does not announce a section still blocked by another dependency", () => {
    const stages = [
      stage("s1", "Sistemas", [lesson("l1", true)]),
      stage("s2", "Otra", [lesson("l2", false)], { unlocked: false, dependsOn: [] }),
      stage("s3", "Pseudocódigo", [lesson("l3", false)], {
        unlocked: false,
        dependsOn: ["s1", "s2"]
      })
    ];
    expect(sectionsUnlockedByPassing(stages, "s1")).toEqual([]);
  });

  it("round-trips the active exam scratch key", () => {
    expect(ACTIVE_EXAM_KEY).toBe("learn.exam.active");
    expect(openExamKey("stage-tgs")).toBe("learn.exam.open.stage-tgs");
    const raw = serializeActiveExam({ examId: "exam-1", stageId: "stage-tgs" });
    expect(parseActiveExam(raw)).toEqual({ examId: "exam-1", stageId: "stage-tgs" });
    expect(parseActiveExam("not json")).toBeNull();
    expect(parseActiveExam(JSON.stringify({ examId: 1 }))).toBeNull();
    expect(parseActiveExam(null)).toBeNull();
  });
});
