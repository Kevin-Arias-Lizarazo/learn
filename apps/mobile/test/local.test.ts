import { describe, expect, it } from "vitest";
import {
  EXAM_PASS_XP,
  PROJECT_XP,
  examMaxMistakes,
  pathLessons,
  stageLessons,
  type Exercise,
  type MaterialLesson
} from "@learn/shared";
import { LEARN_PATH } from "../../../packages/content/src/index";
import { ApiError } from "../src/api";
import { createLocalApi } from "../src/api/local";
import { PROGRESS_KEY, emptyProgress, type ProgressDoc } from "../src/api/progress";

function memoryStorage(initial?: string) {
  const data = new Map<string, string>();
  if (initial !== undefined) data.set(PROGRESS_KEY, initial);
  return {
    data,
    full: false,
    getItem(key: string) {
      return data.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      if (this.full) {
        const error = new Error("QuotaExceededError");
        error.name = "QuotaExceededError";
        throw error;
      }
      data.set(key, value);
    }
  };
}

function findLesson(lessonId: string): MaterialLesson {
  const lesson = pathLessons(LEARN_PATH).find((item) => item.id === lessonId);
  if (!lesson) throw new Error(`lesson not found: ${lessonId}`);
  return lesson;
}

function findExercise(exerciseId: string): Exercise {
  const exercise = pathLessons(LEARN_PATH)
    .flatMap((lesson) => lesson.exercises)
    .find((item) => item.id === exerciseId);
  if (!exercise) throw new Error(`exercise not found: ${exerciseId}`);
  return exercise;
}

function correctAnswerFor(exercise: Exercise): Record<string, unknown> {
  if (exercise.kind === "mc") return { selectedIndex: exercise.correctIndex };
  if (exercise.kind === "fill_blank") {
    return { selectedIndices: exercise.blanks.map((blank) => blank.correctIndex) };
  }
  if (exercise.kind === "order_steps") return { steps: exercise.steps };
  if (exercise.kind === "write_code") return { code: exercise.solution.join("\n") };
  return { output: exercise.acceptedOutputs[0] };
}

function wrongAnswerFor(exercise: Exercise): Record<string, unknown> {
  if (exercise.kind === "mc") {
    return { selectedIndex: (exercise.correctIndex + 1) % exercise.options.length };
  }
  if (exercise.kind === "fill_blank") {
    return {
      selectedIndices: exercise.blanks.map(
        (blank) => (blank.correctIndex + 1) % blank.options.length
      )
    };
  }
  if (exercise.kind === "order_steps") return { steps: [...exercise.steps].reverse() };
  if (exercise.kind === "write_code") return { code: "INICIO\nFIN" };
  return { output: "__wrong_output__" };
}

async function passLesson(api: ReturnType<typeof createLocalApi>, lessonId: string) {
  const lesson = findLesson(lessonId);
  for (const exercise of lesson.exercises) {
    await api.submitAttempt(lessonId, exercise.id, correctAnswerFor(exercise));
  }
  return api.completeLesson(lessonId, {
    correctCount: lesson.exercises.length,
    totalExercises: lesson.exercises.length
  });
}

async function passExam(api: ReturnType<typeof createLocalApi>, stageId: string) {
  const created = await api.startExam(stageId);
  let current = created.question;
  let last = await api.submitExamAnswer(created.examId, current!.id, correctAnswerFor(findExercise(current!.id)));
  current = last.question;
  while (current) {
    const content = findExercise(current.id);
    last = await api.submitExamAnswer(created.examId, current.id, correctAnswerFor(content));
    current = last.question;
  }
  return { created, last };
}

describe("unlocks", () => {
  it("opens the first phase, keeps the next closed and opens it on completion; an exam unlocks dependents", async () => {
    const storage = memoryStorage();
    const api = createLocalApi(storage);
    const first = findLesson("tgs-l1");
    const secondTopicLesson = findLesson("tgs-que-es-un-sistema-2");
    const before = await api.getPath();
    const tgs = before.stages.find((stage) => stage.stageId === "stage-tgs")!;
    expect(tgs.lessons[0]!.lessonId).toBe(first.id);
    expect(tgs.lessons[0]!.unlocked).toBe(true);
    expect(tgs.lessons[1]!.lessonId).toBe(secondTopicLesson.id);
    expect(tgs.lessons[1]!.unlocked).toBe(false);

    const completion = await passLesson(api, first.id);
    expect(completion.lessonCompleted).toBe(true);
    expect(completion.unlockedLessonId).toBe(secondTopicLesson.id);

    const after = await api.getPath();
    const tgsAfter = after.stages.find((stage) => stage.stageId === "stage-tgs")!;
    expect(tgsAfter.lessons.find((lesson) => lesson.lessonId === secondTopicLesson.id)!.unlocked).toBe(true);

    const examStorage = memoryStorage();
    const examApi = createLocalApi(examStorage);
    const { last } = await passExam(examApi, "stage-tgs");
    expect((last as { status: string }).status).toBe("passed");
    const passedPath = await examApi.getPath();
    const passedTgs = passedPath.stages.find((stage) => stage.stageId === "stage-tgs")!;
    expect(passedTgs.exam.passed).toBe(true);
    expect(passedTgs.completedLessons).toBe(passedTgs.totalLessons);
    expect(passedPath.stages.find((stage) => stage.stageId === "stage-pseudocode")!.unlocked).toBe(true);
  });
});

describe("attempts and SRS", () => {
  it("grants XP on a right answer, updates SRS and feeds the review queue on a wrong one", async () => {
    const storage = memoryStorage();
    const api = createLocalApi(storage);
    const lesson = findLesson("tgs-l1");
    const rightExercise = lesson.exercises[0]!;
    const wrongExercise = lesson.exercises[1]!;

    const right = await api.submitAttempt(lesson.id, rightExercise.id, correctAnswerFor(rightExercise));
    expect(right.correct).toBe(true);
    expect(right.xpEarned).toBe(10);
    expect((await api.getPath()).xp).toBe(10);

    const wrong = await api.submitAttempt(lesson.id, wrongExercise.id, wrongAnswerFor(wrongExercise));
    expect(wrong.correct).toBe(false);
    expect(wrong.xpEarned).toBe(0);
    const review = await api.getReview();
    expect(review.items.map((item) => item.concept)).toContain(wrongExercise.concept);
    expect(review.items[0]!.exercise).not.toHaveProperty("correctIndex");

    const retried = await api.submitAttempt(lesson.id, wrongExercise.id, correctAnswerFor(wrongExercise));
    expect(retried.correct).toBe(true);
    expect(retried.xpEarned).toBe(3);
    const after = await api.getReview();
    expect(after.items.map((item) => item.concept)).not.toContain(wrongExercise.concept);
  });
});

describe("completing a lesson", () => {
  it("keeps its counters and never marks what was not graded", async () => {
    const storage = memoryStorage();
    const api = createLocalApi(storage);
    const lesson = findLesson("tgs-l1");
    const second = findLesson("tgs-que-es-un-sistema-2");

    for (const exercise of lesson.exercises.slice(0, 2)) {
      await api.submitAttempt(lesson.id, exercise.id, correctAnswerFor(exercise));
    }
    // The payload lies: only what was graded counts.
    const half = await api.completeLesson(lesson.id, { correctCount: 4, totalExercises: 4 });
    expect(half.lessonCompleted).toBe(false);
    expect(half.xpEarned).toBe(20);
    expect(half.xp).toBe(20);
    expect(half.unlockedLessonId).toBeNull();
    const pathHalf = await api.getPath();
    const recordHalf = pathHalf.stages[0]!.lessons.find((item) => item.lessonId === lesson.id)!;
    expect(recordHalf.completed).toBe(false);
    expect(recordHalf.bestScore).toBe(0);

    const replay = await api.completeLesson(lesson.id, { correctCount: 4, totalExercises: 4 });
    expect(replay.lessonCompleted).toBe(false);
    expect(replay.xpEarned).toBe(0);
    expect(replay.xp).toBe(20);

    const third = lesson.exercises[2]!;
    await api.submitAttempt(lesson.id, third.id, correctAnswerFor(third));
    const passed = await api.completeLesson(lesson.id, { correctCount: 0, totalExercises: 0 });
    expect(passed.lessonCompleted).toBe(true);
    expect(passed.xpEarned).toBe(10);
    expect(passed.xp).toBe(30);
    expect(passed.unlockedLessonId).toBe(second.id);

    const pathPassed = await api.getPath();
    const recordPassed = pathPassed.stages[0]!.lessons.find((item) => item.lessonId === lesson.id)!;
    expect(recordPassed.completed).toBe(true);
    expect(recordPassed.bestScore).toBe(3);

    const again = await api.completeLesson(lesson.id, { correctCount: 3, totalExercises: 4 });
    expect(again.lessonCompleted).toBe(true);
    expect(again.xpEarned).toBe(0);
    expect(again.xp).toBe(30);
  });
});

describe("exams", () => {
  it("passes with exactly the last allowed mistake", async () => {
    const api = createLocalApi(memoryStorage());
    const created = await api.startExam("stage-tgs");
    expect(created.total).toBeGreaterThan(0);
    const maxMistakes = examMaxMistakes(created.total);
    expect(created.maxMistakes).toBe(maxMistakes);

    let current = created.question;
    let mistakes = 0;
    let final: { status: string; mistakes: number; answered: number; result: { passed: boolean; percent: number } | null } | null = null;
    while (current) {
      const content = findExercise(current.id);
      const makeWrong = mistakes < maxMistakes;
      const response = await api.submitExamAnswer(
        created.examId,
        current.id,
        makeWrong ? wrongAnswerFor(content) : correctAnswerFor(content)
      );
      if (makeWrong) mistakes += 1;
      final = response;
      current = response.question;
    }
    expect(final!.status).toBe("passed");
    expect(final!.mistakes).toBe(maxMistakes);
    expect(final!.answered).toBe(created.total);
    expect(final!.result!.passed).toBe(true);
    expect((await api.getPath()).xp).toBe(EXAM_PASS_XP);
  });

  it("ends at once on the mistake past the limit and changes nothing else", async () => {
    const storage = memoryStorage();
    const api = createLocalApi(storage);
    const beforePath = await api.getPath();
    const beforeReview = await api.getReview();
    const created = await api.startExam("stage-tgs");
    const maxMistakes = created.maxMistakes;
    let current = created.question;
    let response: { status: string; mistakes: number; question: unknown } | null = null;
    for (let i = 0; i <= maxMistakes && current; i += 1) {
      const content = findExercise(current.id);
      response = await api.submitExamAnswer(created.examId, current.id, wrongAnswerFor(content));
      current = (response as { question: { id: string; kind: string } | null }).question as never;
    }
    expect(response!.status).toBe("failed");
    expect(response!.mistakes).toBe(maxMistakes + 1);
    expect(response!.question).toBeNull();
    const afterPath = await api.getPath();
    expect(afterPath.xp).toBe(beforePath.xp);
    expect(afterPath.streakDays).toBe(beforePath.streakDays);
    expect(afterPath.stages[0]!.completedLessons).toBe(0);
    expect(afterPath.stages[0]!.exam.passed).toBe(false);
    expect(afterPath.stages[0]!.exam.openAttempt).toBe(false);
    expect((await api.getReview()).items).toEqual(beforeReview.items);
  });

  it("resumes the same question after a storage round-trip", async () => {
    const storage = memoryStorage();
    const api = createLocalApi(storage);
    const created = await api.startExam("stage-tgs");
    const first = created.question!;
    const content = findExercise(first.id);
    const answered = await api.submitExamAnswer(created.examId, first.id, wrongAnswerFor(content));
    expect(answered.status).toBe("open");

    const reloaded = createLocalApi(storage);
    const state = await reloaded.getExam(created.examId);
    expect(state.answered).toBe(1);
    expect(state.mistakes).toBe(1);
    expect(state.question).toEqual(answered.question);

    const resumed = await reloaded.startExam("stage-tgs");
    expect(resumed.examId).toBe(created.examId);
    expect(resumed.question).toEqual(answered.question);
  });
});

describe("review", () => {
  it("shows an old due concept and clears it from the queue after passing", async () => {
    const storage = memoryStorage();
    const api = createLocalApi(storage);
    const lesson = findLesson("tgs-l1");
    const exercise = lesson.exercises[0]!;
    await api.submitAttempt(lesson.id, exercise.id, wrongAnswerFor(exercise));

    const stored = JSON.parse(storage.getItem(PROGRESS_KEY)!) as ProgressDoc;
    stored.concepts[exercise.concept]!.dueAt = "2020-01-01T00:00:00.000Z";
    storage.setItem(PROGRESS_KEY, JSON.stringify(stored));

    const reloaded = createLocalApi(storage);
    const before = await reloaded.getReview();
    const item = before.items.find((one) => one.concept === exercise.concept)!;
    expect(item).toBeTruthy();
    expect(item.dueAt).toBe("2020-01-01T00:00:00.000Z");

    const content = findExercise(item.exercise.id);
    const passed = await reloaded.submitReviewAttempt({
      concept: item.concept,
      exerciseId: item.exercise.id,
      answer: correctAnswerFor(content)
    });
    expect(passed.ok).toBe(true);
    expect(passed.correct).toBe(true);
    const after = await reloaded.getReview();
    expect(after.items.map((one) => one.concept)).not.toContain(exercise.concept);
  });
});

describe("projects", () => {
  function unlockProjects(storage: ReturnType<typeof memoryStorage>, stageIds: string[]) {
    const doc = emptyProgress();
    for (const stageId of stageIds) {
      const stage = LEARN_PATH.stages.find((item) => item.id === stageId)!;
      for (const lesson of stageLessons(stage)) {
        doc.lessons[lesson.id] = {
          attempts: {},
          runXp: 0,
          bestScore: lesson.exercises.length,
          completed: true,
          completedAt: "2020-01-01T00:00:00.000Z",
          skipped: false
        };
      }
    }
    storage.setItem(PROGRESS_KEY, JSON.stringify(doc));
  }

  function project(id: string) {
    const found = LEARN_PATH.projects.find((item) => item.id === id);
    if (!found) throw new Error(`project not found: ${id}`);
    return found;
  }

  it("says what failed in tests and in scenes, gives 100 XP and the medal once, and reloads the autosave", async () => {
    const storage = memoryStorage();
    unlockProjects(storage, ["stage-pseudocode", "stage-interfaces"]);
    const api = createLocalApi(storage);

    const tested = project("proy-frenado");
    const wrongTests = await api.checkProject(tested.id, "INICIO\nFIN");
    expect(wrongTests.correct).toBe(false);
    expect(wrongTests.passed).toBeLessThan(wrongTests.total);
    expect(wrongTests.failure).toBeTruthy();

    const staged = project("proy-piedra");
    const wrongScene = staged.solution.map((line) =>
      line === "  hambre <- hambre + 1" ? "  hambre <- hambre" : line
    );
    const wrongScenes = await api.checkProject(staged.id, wrongScene.join("\n"));
    expect(wrongScenes.correct).toBe(false);
    expect(wrongScenes.passed).toBeLessThan(wrongScenes.total);
    expect(wrongScenes.failure).toHaveProperty("scene");

    const right = await api.checkProject(tested.id, tested.solution.join("\n"));
    expect(right.correct).toBe(true);
    expect(right.xpEarned).toBe(PROJECT_XP);
    expect(right.xp).toBe(PROJECT_XP);
    expect(right.solution).toEqual(tested.solution);
    const again = await api.checkProject(tested.id, tested.solution.join("\n"));
    expect(again.correct).toBe(true);
    expect(again.xpEarned).toBe(0);
    expect(again.xp).toBe(PROJECT_XP);
    expect((await api.getPath()).xp).toBe(PROJECT_XP);

    await api.saveProject(tested.id, "borrador");
    const reloaded = createLocalApi(storage);
    const reloadedProject = await reloaded.getProject(tested.id);
    expect(reloadedProject.code).toBe("borrador");
    expect(reloadedProject.completed).toBe(true);
    const list = await reloaded.getProjects();
    expect(list.projects.find((item) => item.id === tested.id)).toMatchObject({
      unlocked: true,
      completed: true,
      started: true
    });
  });
});

describe("storage", () => {
  it("starts empty on a broken document and never crashes", async () => {
    for (const raw of ["{", "null", "[]", '"x"', JSON.stringify({ version: 99 })]) {
      const api = createLocalApi(memoryStorage(raw));
      const path = await api.getPath();
      expect(path.xp).toBe(0);
      expect(path.stages[0]!.unlocked).toBe(true);
    }
  });

  it("surfaces a full store instead of losing a graded attempt silently", async () => {
    const storage = memoryStorage();
    const api = createLocalApi(storage);
    const lesson = findLesson("tgs-l1");
    const exercise = lesson.exercises[0]!;
    storage.full = true;
    await expect(
      api.submitAttempt(lesson.id, exercise.id, correctAnswerFor(exercise))
    ).rejects.toBeInstanceOf(ApiError);
    storage.full = false;
    expect((await api.getPath()).xp).toBe(10);
  });
});
