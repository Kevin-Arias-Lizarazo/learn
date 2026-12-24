import { describe, expect, it } from "vitest";
import type {
  LessonProgress,
  PathResponse,
  StageProgress,
  TopicProgress
} from "@learn/shared";
import {
  buildRoadmap,
  buildSidebar,
  locateLesson,
  lockedPhaseReason,
  lockedTopicReason,
  nextPhaseLabel,
  phaseStateLabel,
  phaseStates,
  progressPercent,
  resolveStageSelection,
  sectionProgressLabel,
  scrollTargetTopicIndex,
  topicActionLabel,
  topicExamSkip,
  topicProgress,
  topicStates
} from "../src/logic/section";

function lesson(id: string, overrides: Partial<LessonProgress> = {}): LessonProgress {
  return {
    lessonId: id,
    title: `Título ${id}`,
    unlocked: true,
    completed: false,
    skipped: false,
    bestScore: 0,
    totalExercises: 4,
    ...overrides
  };
}

function topic(
  id: string,
  title: string,
  lessons: LessonProgress[],
  overrides: Partial<TopicProgress> = {}
): TopicProgress {
  const completedLessons = lessons.filter((item) => item.completed).length;
  return {
    topicId: id,
    title,
    description: `${title} descripción`,
    unlocked: true,
    completed: lessons.length > 0 && completedLessons === lessons.length,
    completedLessons,
    totalLessons: lessons.length,
    lessons,
    ...overrides
  };
}

function stage(
  id: string,
  title: string,
  topics: TopicProgress[],
  overrides: Partial<StageProgress> = {}
): StageProgress {
  const lessons = topics.flatMap((item) => item.lessons);
  const completedLessons = lessons.filter((item) => item.completed).length;
  const totalLessons = lessons.length;
  return {
    stageId: id,
    title,
    description: `${title} descripción`,
    dependsOn: [],
    unlocked: true,
    completedLessons,
    totalLessons,
    exam: {
      available: true,
      passed: false,
      questionCount: 40,
      maxMistakes: 8,
      bestPercent: 0,
      openAttempt: false
    },
    topics,
    lessons,
    ...overrides
  };
}

function path(stages: StageProgress[], planned: PathResponse["planned"] = []): PathResponse {
  return {
    contentVersion: "0.3.0",
    xp: 120,
    streakDays: 4,
    stages,
    planned
  };
}

describe("topic states along the section path", () => {
  it("marks the first unlocked incomplete topic current, previous complete and later locked", () => {
    const s = stage("s1", "Sistemas", [
      topic("t1", "Qué es", [lesson("l1", { completed: true })]),
      topic("t2", "Partes", [lesson("l2")]),
      topic("t3", "Límites", [lesson("l3", { unlocked: false })], { unlocked: false })
    ]);
    expect(topicStates(s)).toEqual(["complete", "current", "locked"]);
  });

  it("marks a topic with every phase complete as complete", () => {
    const s = stage("s1", "Sistemas", [
      topic("t1", "Qué es", [
        lesson("l1", { completed: true }),
        lesson("l2", { completed: true })
      ])
    ]);
    expect(topicStates(s)).toEqual(["complete"]);
  });

  it("marks unlocked non-current incomplete topics as available and a locked section as all locked", () => {
    const open = stage("s1", "Sistemas", [
      topic("t1", "Qué es", [lesson("l1")]),
      topic("t2", "Partes", [lesson("l2")])
    ]);
    expect(topicStates(open)).toEqual(["current", "available"]);

    const locked = stage(
      "s1",
      "Sistemas",
      [topic("t1", "Qué es", [lesson("l1", { unlocked: false })], { unlocked: false })],
      { unlocked: false }
    );
    expect(topicStates(locked)).toEqual(["locked"]);
  });
});

describe("topic labels and progress", () => {
  it("shows the topic title and its next phase with a one-based counter", () => {
    const t = topic("t1", "Variables", [
      lesson("l1", { title: "Qué es una variable", completed: true }),
      lesson("l2", { title: "Guardar un valor" }),
      lesson("l3", { title: "Cambiar un valor", unlocked: false })
    ]);
    expect(nextPhaseLabel(t)).toBe("Fase 2 de 3: Guardar un valor");
  });

  it("shows the first phase for a locked topic and a complete label when done", () => {
    const locked = topic("t1", "Bucles", [lesson("l1", { title: "Mientras", unlocked: false })], {
      unlocked: false
    });
    expect(nextPhaseLabel(locked)).toBe("Fase 1 de 1: Mientras");

    const done = topic("t1", "Bucles", [
      lesson("l1", { title: "Mientras", completed: true })
    ]);
    expect(nextPhaseLabel(done)).toBe("Tema completo");
  });

  it("computes rounded progress and section progress text", () => {
    const t = topic("t1", "Variables", [
      lesson("l1", { completed: true }),
      lesson("l2", { completed: true }),
      lesson("l3")
    ]);
    expect(topicProgress(t)).toEqual({ completed: 2, total: 3, percent: 67 });
    expect(progressPercent(0, 0)).toBe(0);
    expect(progressPercent(5, 50)).toBe(10);
    expect(progressPercent(1, 3)).toBe(33);

    const s = stage("s1", "Sistemas", [t], {
      completedLessons: 5,
      totalLessons: 50
    });
    expect(sectionProgressLabel(s)).toBe("5 de 50 fases · 10%");
  });

  it("scrolls to the current topic, or the last one when the section is complete", () => {
    const s = stage("s1", "Sistemas", [
      topic("t1", "Qué es", [lesson("l1", { completed: true })]),
      topic("t2", "Partes", [lesson("l2")]),
      topic("t3", "Límites", [lesson("l3", { unlocked: false })], { unlocked: false })
    ]);
    expect(scrollTargetTopicIndex(s)).toBe(1);

    const complete = stage("s1", "Sistemas", [
      topic("t1", "Qué es", [lesson("l1", { completed: true })]),
      topic("t2", "Partes", [lesson("l2", { completed: true })])
    ]);
    expect(scrollTargetTopicIndex(complete)).toBe(1);
    expect(scrollTargetTopicIndex(stage("s1", "Sistemas", []))).toBe(0);
  });
});

describe("locked reasons", () => {
  it("says which previous topic to finish for a locked topic", () => {
    const s = stage("s1", "Sistemas", [
      topic("t1", "Partes", [lesson("l1")]),
      topic("t2", "Límites", [lesson("l2", { unlocked: false })], { unlocked: false })
    ]);
    expect(lockedTopicReason(s, 1)).toBe("Completá el tema «Partes» para desbloquear este tema.");
    expect(lockedTopicReason(s, 0)).toBe(
      "Completá la sección anterior para desbloquear este tema."
    );
  });

  it("says which previous phase to finish for a locked phase", () => {
    const t = topic("t1", "Variables", [
      lesson("l1", { title: "Qué es una variable" }),
      lesson("l2", { title: "Guardar un valor", unlocked: false })
    ]);
    expect(lockedPhaseReason(t, 1)).toBe(
      "Completá la fase «Qué es una variable» para desbloquear esta fase."
    );
    expect(lockedPhaseReason(t, 0)).toBe(
      "Completá el tema anterior para desbloquear esta fase."
    );
  });
});

describe("phase states and primary action", () => {
  it("labels phases complete, current, available and locked in order", () => {
    const t = topic("t1", "Variables", [
      lesson("l1", { completed: true }),
      lesson("l2"),
      lesson("l3", { unlocked: false })
    ]);
    expect(phaseStates(t, "current")).toEqual(["complete", "current", "locked"]);
    expect(phaseStates(t, "complete")).toEqual(["complete", "available", "locked"]);
    expect(phaseStates(t, "locked")).toEqual(["complete", "locked", "locked"]);
    expect(phaseStateLabel("complete")).toBe("Completada");
    expect(phaseStateLabel("current")).toBe("Actual");
    expect(phaseStateLabel("available")).toBe("Disponible");
    expect(phaseStateLabel("locked")).toBe("Bloqueada");
  });

  it("chooses Empezar, Continuar or Repasar for the main topic action", () => {
    const fresh = topic("t1", "Variables", [lesson("l1")]);
    expect(topicActionLabel(fresh)).toBe("Empezar");

    const started = topic("t1", "Variables", [
      lesson("l1", { completed: true }),
      lesson("l2")
    ]);
    expect(topicActionLabel(started)).toBe("Continuar");

    const retry = topic("t1", "Variables", [lesson("l1", { bestScore: 2 })]);
    expect(topicActionLabel(retry)).toBe("Continuar");

    const done = topic("t1", "Variables", [lesson("l1", { completed: true })]);
    expect(topicActionLabel(done)).toBe("Repasar");
  });
});

describe("topic exam skip actions", () => {
  const t1 = topic("t1", "Qué es", [lesson("l1", { completed: true })]);
  const t2 = topic("t2", "Partes", [lesson("l2")]);
  const t3 = topic("t3", "Límites", [lesson("l3", { unlocked: false })], { unlocked: false });
  const s = stage("s1", "Sistemas", [t1, t2, t3]);

  it("offers to skip only the current topic", () => {
    expect(topicExamSkip(s, t2, "current")).toEqual({
      kind: "this",
      label: "Saltar este tema con un examen",
      throughTopicId: "t2"
    });
  });

  it("offers to skip up to the previous topic from a locked topic", () => {
    expect(topicExamSkip(s, t3, "locked")).toEqual({
      kind: "through",
      label: "Saltar hasta acá con un examen",
      throughTopicId: "t2"
    });
  });

  it("offers neither action on complete topics or locked sections", () => {
    expect(topicExamSkip(s, t1, "complete")).toBeNull();
    const locked = stage("s1", "Sistemas", [t1, t2], { unlocked: false });
    expect(topicExamSkip(locked, t2, "locked")).toBeNull();
  });
});

describe("remembered section selection", () => {
  it("keeps the remembered section when it exists and is unlocked", () => {
    const stages = [
      stage("s1", "Sistemas", [topic("t1", "Qué es", [lesson("l1")])]),
      stage("s2", "Pseudocódigo", [topic("t2", "Algoritmos", [lesson("l2")])], {
        dependsOn: ["s1"]
      })
    ];
    expect(resolveStageSelection(stages, "s2")).toBe("s2");
  });

  it("falls back to the first unlocked section when remembered is missing or locked", () => {
    const stages = [
      stage("s0", "Bloqueada", [topic("t0", "X", [lesson("l0")])], { unlocked: false }),
      stage("s1", "Sistemas", [topic("t1", "Qué es", [lesson("l1")])]),
      stage("s2", "Pseudocódigo", [topic("t2", "Algoritmos", [lesson("l2")])], {
        unlocked: false,
        dependsOn: ["s0"]
      })
    ];
    expect(resolveStageSelection(stages, "s2")).toBe("s1");
    expect(resolveStageSelection(stages, "missing")).toBe("s1");
    expect(resolveStageSelection(stages, null)).toBe("s1");
  });

  it("returns null when there are no sections", () => {
    expect(resolveStageSelection([], "s1")).toBeNull();
  });
});

describe("sidebar and roadmap models", () => {
  const stages = [
    stage("s1", "Sistemas y TGS", [
      topic("t1", "Qué es", [lesson("l1", { completed: true }), lesson("l2")])
    ]),
    stage(
      "s2",
      "Pseudocódigo",
      [topic("t2", "Algoritmos", [lesson("l3", { unlocked: false })], { unlocked: false })],
      { unlocked: false, dependsOn: ["s1"] }
    )
  ];
  const planned: PathResponse["planned"] = [
    {
      id: "planned-oop",
      title: "OOP",
      description: "Objetos",
      dependsOn: ["s2", "s1"]
    }
  ];
  const p = path(stages, planned);

  it("lists playable sections with progress and planned sections as Próximamente", () => {
    const model = buildSidebar(p);
    expect(model).toHaveLength(3);
    expect(model[0]).toMatchObject({
      kind: "stage",
      id: "s1",
      title: "Sistemas y TGS",
      progressLabel: "1/2 fases",
      percent: 50,
      state: "active"
    });
    expect(model[1]).toMatchObject({
      kind: "stage",
      id: "s2",
      unlocked: false,
      state: "locked"
    });
    expect(model[2]).toMatchObject({
      kind: "planned",
      id: "planned-oop",
      title: "OOP",
      label: "Próximamente"
    });
  });

  it("marks a completed section as complete and planned labels as Próximamente", () => {
    const done = stage("s1", "Sistemas y TGS", [
      topic("t1", "Qué es", [lesson("l1", { completed: true })])
    ]);
    const model = buildSidebar(path([done]));
    expect(model[0]).toMatchObject({ state: "complete", percent: 100 });
  });

  it("describes the roadmap with what unlocks each section", () => {
    const roadmap = buildRoadmap(p);
    expect(roadmap.map((entry) => entry.title)).toEqual([
      "Sistemas y TGS",
      "Pseudocódigo",
      "OOP"
    ]);
    expect(roadmap[0]).toMatchObject({
      status: "available",
      unlockText: "Se abre desde el inicio"
    });
    expect(roadmap[1]).toMatchObject({
      status: "locked",
      unlockText: "Se desbloquea al completar Sistemas y TGS"
    });
    expect(roadmap[2]).toMatchObject({
      status: "planned",
      unlockText: "Se desbloquea al completar Pseudocódigo y Sistemas y TGS"
    });
  });
});

describe("lesson location in the path", () => {
  it("finds the stage, topic and phase of a lesson", () => {
    const s = stage("s1", "Sistemas y TGS", [
      topic("t1", "Qué es", [lesson("l1")]),
      topic("t2", "Partes", [
        lesson("l2"),
        lesson("l3"),
        lesson("l4")
      ])
    ]);
    expect(locateLesson(path([s]), "l3")).toEqual({
      stageId: "s1",
      stageTitle: "Sistemas y TGS",
      topicId: "t2",
      topicTitle: "Partes",
      topicIndex: 1,
      phaseIndex: 1,
      phaseCount: 3,
      lessonTitle: "Título l3"
    });
    expect(locateLesson(path([s]), "missing")).toBeNull();
  });
});
