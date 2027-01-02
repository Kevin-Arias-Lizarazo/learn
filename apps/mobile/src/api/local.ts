import {
  EXAM_PASS_XP,
  EXAM_QUESTION_COUNT,
  ExamAnswerResponse,
  ExamCreateResponse,
  ExamStateResponse,
  LESSON_PASSING_THRESHOLD,
  PROJECT_XP,
  PROGRAM_MAX_CHARS,
  PROGRAM_MAX_LINES,
  advanceExamTally,
  answerable,
  answersEqual,
  applyReview,
  buildExamResult,
  checkAnswer,
  checkProject,
  computeLessonUnlock,
  computeStageUnlock,
  computeStreak,
  computeTopicUnlock,
  examMaxMistakes,
  examQuestionCount,
  examRangeMeta,
  findExercise,
  isAnswerCorrect,
  isDue,
  lessonCompleted,
  partialExamCoveredTopics,
  partialExamQuestionCount,
  partialExamXp,
  parseAnswer,
  pathLessons,
  programLines,
  runPseudocode,
  sampleExamQuestions,
  sameExamRange,
  sortDue,
  stageAnswerable,
  stageLessons,
  stripExercise,
  toExamQuestion,
  xpForExercise,
  type Answer,
  type ExamQuestion,
  type ExamResult,
  type ExamScope,
  type ExamStatus,
  type Exercise,
  type LessonProgress,
  type MaterialLesson,
  type MaterialPath,
  type MaterialStage,
  type PathResponse,
  type Project,
  type ProjectResponse,
  type ProjectSummary,
  type ReviewItem,
  type SrsState,
  type StageProgress,
  type TopicProgress
} from "@learn/shared";
import { LEARN_PATH, PLANNED_STAGES } from "../../../../packages/content/src/index";
import { ApiError } from "./errors";
import {
  PROGRESS_KEY,
  emptyProgress,
  parseProgress,
  type ExamRecord,
  type LessonRecord,
  type ProgressDoc
} from "./progress";
import type { LearnApi, NativeWindowStatus, ProgressStorage } from "./types";

const PATH = LEARN_PATH as unknown as MaterialPath;
const PLANNED = PLANNED_STAGES;
const QUOTA_MESSAGE = "No hay lugar para guardar tu progreso. Liberá espacio y probá de nuevo.";
const STORAGE_MESSAGE = "No se pudo guardar tu progreso. Probá de nuevo.";
const WINDOW_UNAVAILABLE: NativeWindowStatus = { available: false, open: false, output: [] };

function isQuotaError(error: unknown): boolean {
  const name = error && typeof error === "object" ? (error as { name?: unknown }).name : undefined;
  const message = error instanceof Error ? error.message : String(error);
  return (
    name === "QuotaExceededError" ||
    name === "NS_ERROR_DOM_QUOTA_REACHED" ||
    /quota/i.test(message)
  );
}

function emptyLessonRecord(): LessonRecord {
  return { attempts: {}, runXp: 0, bestScore: 0, completed: false, skipped: false };
}

function isCode(code: unknown, maxLines: boolean): code is string {
  if (typeof code !== "string" || code.length > PROGRAM_MAX_CHARS) return false;
  return !maxLines || programLines(code).length <= PROGRAM_MAX_LINES;
}

/**
 * The backend that lives in the browser: same calls and responses as the
 * remote API, progress in one localStorage document.
 */
export function createLocalApi(storage: ProgressStorage): LearnApi {
  let doc: ProgressDoc;
  try {
    doc = parseProgress(storage.getItem(PROGRESS_KEY));
  } catch {
    doc = emptyProgress();
  }

  let examCounter = 0;
  const newExamId = () => {
    examCounter += 1;
    return `exam-${Date.now().toString(36)}-${examCounter}-${Math.random().toString(36).slice(2, 10)}`;
  };

  function save(): void {
    try {
      storage.setItem(PROGRESS_KEY, JSON.stringify(doc));
    } catch (error) {
      if (isQuotaError(error)) throw new ApiError(507, QUOTA_MESSAGE, { storage: "quota" });
      throw new ApiError(507, STORAGE_MESSAGE, { storage: "failed" });
    }
  }

  function addXp(amount: number): void {
    if (amount > 0) doc.xp += amount;
  }

  function touchStreak(now: Date): void {
    const today = now.toISOString().slice(0, 10);
    doc.streak = {
      lastDay: today,
      days: computeStreak(doc.streak.days, doc.streak.lastDay, today)
    };
  }

  function lessonRecord(lessonId: string): LessonRecord {
    let record = doc.lessons[lessonId];
    if (!record) {
      record = emptyLessonRecord();
      doc.lessons[lessonId] = record;
    }
    return record;
  }

  function lessonProgress(lesson: MaterialLesson, unlocked: boolean): LessonProgress {
    const row = doc.lessons[lesson.id];
    return {
      lessonId: lesson.id,
      title: lesson.title,
      unlocked,
      completed: row?.completed === true,
      skipped: row?.skipped === true,
      bestScore: row?.bestScore ?? 0,
      totalExercises: lesson.exercises.length
    };
  }

  function allExams(): ExamRecord[] {
    return [...doc.exams.active, ...doc.exams.past];
  }

  function stageExamResults(stageId: string): { passed: boolean; percent: number }[] {
    return allExams()
      .filter((record) => record.stageId === stageId && record.status !== "open" && record.result)
      .map((record) => ({
        passed: record.result!.passed === true && record.scope !== "topics",
        percent: typeof record.result!.percent === "number" ? record.result!.percent : 0
      }));
  }

  function hasOpenExamAttempt(stageId: string): boolean {
    return doc.exams.active.some((record) => record.stageId === stageId && record.status === "open");
  }

  function getPathResponse(): PathResponse {
    const opened = new Set(doc.opened);
    const anyCompleted = (lessons: LessonProgress[]) => lessons.some((lesson) => lesson.completed);
    const stageRows = PATH.stages.map((stage) => {
      const topics = stage.topics.map((topic) => ({
        topic,
        lessons: topic.lessons.map((lesson) => lessonProgress(lesson, false))
      }));
      const flatLessons = topics.flatMap((topic) => topic.lessons);
      return { stage, topics, flatLessons };
    });

    const stageProgresses: StageProgress[] = stageRows.map(({ stage, flatLessons }) => {
      const completedLessons = flatLessons.filter((lesson) => lesson.completed).length;
      const questionCount = examQuestionCount(PATH, stage.id);
      return {
        stageId: stage.id,
        title: stage.title,
        description: stage.description,
        dependsOn: stage.dependsOn,
        unlocked: false,
        completedLessons,
        totalLessons: flatLessons.length,
        exam: {
          available: false,
          passed: false,
          questionCount,
          maxMistakes: examMaxMistakes(questionCount),
          bestPercent: 0,
          openAttempt: false
        },
        topics: [],
        lessons: flatLessons
      };
    });
    const stageUnlocks = computeStageUnlock(stageProgresses);

    const stages: StageProgress[] = stageRows.map(({ stage, topics, flatLessons }, i) => {
      const unlocked =
        (stageUnlocks[i] ?? false) || opened.has(`stage:${stage.id}`) || anyCompleted(flatLessons);
      const topicUnlocks = computeTopicUnlock(
        unlocked,
        topics.map((topicData) => ({ lessons: topicData.lessons }))
      );
      const topicProgresses: TopicProgress[] = topics.map((topicData, ti) => {
        const topicUnlocked =
          (topicUnlocks[ti] ?? false) ||
          opened.has(`topic:${topicData.topic.id}`) ||
          anyCompleted(topicData.lessons);
        const lessonUnlocks = computeLessonUnlock(topicUnlocked, topicData.lessons);
        const lessons = topicData.lessons.map((progress, li) => ({
          ...progress,
          unlocked:
            (lessonUnlocks[li] ?? false) ||
            opened.has(`lesson:${progress.lessonId}`) ||
            progress.completed
        }));
        const completedLessons = lessons.filter((lesson) => lesson.completed).length;
        return {
          topicId: topicData.topic.id,
          title: topicData.topic.title,
          description: topicData.topic.description,
          unlocked: topicUnlocked,
          completed: lessons.length > 0 && completedLessons === lessons.length,
          completedLessons,
          totalLessons: lessons.length,
          lessons
        };
      });
      const lessons = topicProgresses.flatMap((topic) => topic.lessons);
      const completedLessons = lessons.filter((lesson) => lesson.completed).length;
      const totalLessons = lessons.length;
      const questionCount = examQuestionCount(PATH, stage.id);
      const examResults = stageExamResults(stage.id);
      const passed = examResults.some((result) => result.passed);
      const bestPercent = examResults.reduce((best, result) => Math.max(best, result.percent), 0);
      return {
        ...stageProgresses[i]!,
        unlocked,
        completedLessons,
        totalLessons,
        exam: {
          available: unlocked && completedLessons < totalLessons,
          passed,
          questionCount,
          maxMistakes: examMaxMistakes(questionCount),
          bestPercent,
          openAttempt: hasOpenExamAttempt(stage.id)
        },
        topics: topicProgresses,
        lessons
      };
    });

    return {
      contentVersion: PATH.version,
      xp: doc.xp,
      streakDays: doc.streak.days,
      stages,
      planned: PLANNED
    };
  }

  function rememberOpened(): void {
    const opened = new Set(doc.opened);
    for (const stage of getPathResponse().stages) {
      if (stage.unlocked) opened.add(`stage:${stage.stageId}`);
      for (const topic of stage.topics) {
        if (topic.unlocked) opened.add(`topic:${topic.topicId}`);
        for (const lesson of topic.lessons) {
          if (lesson.unlocked) opened.add(`lesson:${lesson.lessonId}`);
        }
      }
      if (stage.completedLessons < stage.totalLessons) continue;
      for (const project of PATH.projects) {
        if (project.stageId === stage.stageId) opened.add(`project:${project.id}`);
      }
    }
    doc.opened = [...opened];
  }

  function discardStaleExams(): void {
    doc.exams.active = doc.exams.active.filter((record) => {
      const stage = PATH.stages.find((item) => item.id === record.stageId);
      const existing = stageAnswerable(stage);
      return record.questions.every((question) => existing.has(answerable(question)));
    });
  }

  function lessonUnlocked(lessonId: string): boolean | null {
    for (const stage of getPathResponse().stages) {
      for (const lesson of stage.lessons) {
        if (lesson.lessonId === lessonId) return lesson.unlocked;
      }
    }
    return null;
  }

  function getStageProgress(stageId: string): StageProgress | null {
    return getPathResponse().stages.find((stage) => stage.stageId === stageId) ?? null;
  }

  function gradeAttempt(
    lessonId: string,
    exercise: Exercise,
    rawAnswer: unknown,
    now: Date
  ) {
    const answer = parseAnswer(exercise, rawAnswer);
    if (!answer) return null;
    const { correct, ...grade } = checkAnswer(exercise, answer);
    const record = lessonRecord(lessonId);
    const row = record.attempts[exercise.id] ?? { attempts: 0, correct: 0 };
    const attemptCount = row.attempts + 1;
    const correctCount = row.correct + (correct ? 1 : 0);
    record.attempts[exercise.id] = { attempts: attemptCount, correct: correctCount };

    const xp = xpForExercise(correct, attemptCount === 1);
    const queued = doc.concepts[exercise.concept];
    if (!correct) {
      const next = applyReview({ concept: exercise.concept, level: queued?.level ?? 0 }, false, now)!;
      doc.concepts[exercise.concept] = { level: next.level, dueAt: now.toISOString() };
    } else if (queued) {
      const next = applyReview({ concept: exercise.concept, level: queued.level }, true, now);
      if (next === null) delete doc.concepts[exercise.concept];
      else doc.concepts[exercise.concept] = { level: next.level, dueAt: next.dueAt };
    }

    if (xp > 0) {
      addXp(xp);
      record.runXp += xp;
    }
    return {
      exerciseId: exercise.id,
      correct,
      explanation: exercise.explanation,
      concept: exercise.concept,
      xpEarned: xp,
      ...grade
    };
  }

  function getReviewItems(now: Date): ReviewItem[] {
    const states: SrsState[] = Object.entries(doc.concepts).map(([concept, row]) => ({
      concept,
      level: row.level,
      dueAt: row.dueAt
    }));
    const due = sortDue(states.filter((state) => isDue(state, now)));
    const items: ReviewItem[] = [];
    for (const state of due) {
      if (items.length === 10) break;
      const exercise = pathLessons(PATH)
        .flatMap((lesson) => lesson.exercises)
        .find((item) => item.concept === state.concept);
      if (exercise) {
        items.push({ concept: state.concept, dueAt: state.dueAt, exercise: stripExercise(exercise) });
      }
    }
    return items;
  }

  function stateFromExam(stage: MaterialStage, record: ExamRecord): ExamStateResponse {
    const outcomes = record.outcomes;
    const answered = outcomes.length;
    const total = record.questions.length;
    const status = record.status as ExamStatus;
    const scope: ExamScope = record.scope === "topics" ? "topics" : "section";
    return ExamStateResponse.parse({
      examId: record.examId,
      stageId: record.stageId,
      status,
      answered,
      total,
      mistakes: outcomes.filter((value) => !value).length,
      maxMistakes: examMaxMistakes(total),
      question: status === "open" ? (record.questions[answered] ?? null) : null,
      result: record.result,
      ...examRangeMeta(stage, scope, record.topicIds)
    });
  }

  function alreadyRewardedSameRange(
    stageId: string,
    examId: string,
    scope: ExamScope,
    topicIds: readonly string[]
  ): boolean {
    return allExams().some((other) => {
      if (other.examId === examId || other.stageId !== stageId) return false;
      if (other.status === "open" || !other.result || other.result.passed !== true) return false;
      const otherScope: ExamScope = other.scope === "topics" ? "topics" : "section";
      if (otherScope !== scope) return false;
      if (scope === "section") return true;
      return (
        other.topicIds.length === topicIds.length &&
        other.topicIds.every((id, index) => id === topicIds[index])
      );
    });
  }

  function completeStageOnPass(
    record: ExamRecord,
    stage: MaterialStage,
    scope: ExamScope,
    topicIds: readonly string[],
    now: Date
  ): void {
    const included =
      scope === "topics" ? new Set(topicIds) : new Set(stage.topics.map((topic) => topic.id));
    let skippedTopics = 0;
    for (const topic of stage.topics) {
      if (!included.has(topic.id)) continue;
      let topicSkipped = false;
      for (const lesson of topic.lessons) {
        const existing = doc.lessons[lesson.id];
        if (existing?.completed === true) continue;
        const row = existing ?? emptyLessonRecord();
        row.completed = true;
        row.skipped = true;
        if (!row.completedAt) row.completedAt = now.toISOString();
        doc.lessons[lesson.id] = row;
        topicSkipped = true;
      }
      if (topicSkipped) skippedTopics += 1;
    }
    if (alreadyRewardedSameRange(stage.id, record.examId, scope, topicIds)) return;
    addXp(scope === "section" ? EXAM_PASS_XP : partialExamXp(skippedTopics));
  }

  function projectFor(id: string): Project {
    const project = PATH.projects.find((item) => item.id === id);
    if (!project) throw new ApiError(404, "project not found");
    if (!doc.opened.includes(`project:${id}`)) throw new ApiError(403, "project locked");
    return project;
  }

  function listProjects(): ProjectSummary[] {
    return PATH.stages.flatMap((stage) =>
      PATH.projects
        .filter((project) => project.stageId === stage.id)
        .map(({ id, title }) => {
          const saved = doc.projects[id];
          const code = saved?.code ?? "";
          const completed = saved?.completed === true;
          return {
            id,
            title,
            stageId: stage.id,
            stageTitle: stage.title,
            unlocked: doc.opened.includes(`project:${id}`),
            started: completed || code.trim() !== "",
            completed
          };
        })
    );
  }

  function showProject(project: Project): ProjectResponse {
    const { id, title, stageId, statement, mustUse, avoid, tests, scenes, solution, ending } = project;
    const saved = doc.projects[id];
    const code = saved?.code ?? "";
    const completed = saved?.completed === true;
    return {
      id,
      title,
      stageTitle: PATH.stages.find((stage) => stage.id === stageId)!.title,
      statement,
      ...(mustUse && { mustUse }),
      ...(avoid && { avoid }),
      example: (scenes ?? tests)![0]!,
      code,
      completed,
      ...(completed && { solution, ...(ending && { ending }) })
    };
  }

  function checkCode(code: unknown, maxLines: boolean): asserts code is string {
    if (!isCode(code, maxLines)) throw new ApiError(400, "invalid code");
  }

  // Same adaptation the remote API does when the material or the program starts.
  discardStaleExams();
  rememberOpened();

  return {
    async getPath() {
      return getPathResponse();
    },
    async getMaterial() {
      return { version: PATH.version, status: "current" };
    },
    async applyMaterial() {
      discardStaleExams();
      rememberOpened();
      save();
      return { version: PATH.version, status: "current" };
    },
    async getDeveloper() {
      return { available: false, unlocked: false, testing: false };
    },
    async unlockDeveloper() {
      throw new ApiError(403, "invalid code");
    },
    async goToLevel() {
      throw new ApiError(403, "locked");
    },
    async goToSectionEnd() {
      throw new ApiError(403, "locked");
    },
    async setTestProgress() {
      throw new ApiError(403, "locked");
    },
    async getLesson(lessonId: string) {
      const lesson = pathLessons(PATH).find((item) => item.id === lessonId);
      if (!lesson) throw new ApiError(404, "lesson not found");
      const exercises = lesson.exercises.map(stripExercise);
      const cards = lesson.cards?.map(({ teaches: _teaches, ...card }) => card);
      return {
        lessonId: lesson.id,
        title: lesson.title,
        summary: lesson.summary,
        ...(cards ? { cards } : {}),
        ...(lesson.soundscape ? { soundscape: lesson.soundscape } : {}),
        scenes: {},
        exercises
      };
    },
    async submitAttempt(lessonId: string, exerciseId: string, answer: unknown) {
      const lesson = pathLessons(PATH).find((item) => item.id === lessonId);
      if (!lesson) throw new ApiError(404, "lesson not found");
      if (lessonUnlocked(lessonId) !== true) throw new ApiError(403, "lesson locked");
      if (typeof exerciseId !== "string") throw new ApiError(400, "invalid attempt");
      const exercise = lesson.exercises.find((item) => item.id === exerciseId);
      if (!exercise) throw new ApiError(404, "exercise not in lesson");
      const now = new Date();
      touchStreak(now);
      const result = gradeAttempt(lesson.id, exercise, answer, now);
      if (!result) throw new ApiError(400, "invalid answer");
      save();
      return { ...result, xp: doc.xp };
    },
    async runProgram(exerciseId: string, code: string) {
      const found = findExercise(PATH, exerciseId);
      if (found?.exercise.kind !== "write_code") throw new ApiError(404, "exercise not found");
      if (lessonUnlocked(found.lesson.id) !== true) throw new ApiError(403, "lesson locked");
      const { tests } = found.exercise;
      if (!tests) throw new ApiError(400, "runs in the device");
      checkCode(code, true);
      return runPseudocode(programLines(code), tests[0]!.inputs);
    },
    async getProjects() {
      return { projects: listProjects() };
    },
    async getProject(id: string) {
      return showProject(projectFor(id));
    },
    async saveProject(id: string, code: string) {
      const project = projectFor(id);
      checkCode(code, false);
      doc.projects[project.id] = { ...(doc.projects[project.id] ?? { completed: false }), code };
      save();
      return { ok: true };
    },
    async runProject(id: string, code: string) {
      const project = projectFor(id);
      if (!project.tests) throw new ApiError(400, "runs in the device");
      checkCode(code, true);
      return runPseudocode(programLines(code), project.tests[0]!.inputs);
    },
    async checkProject(id: string, code: string) {
      const project = projectFor(id);
      checkCode(code, false);
      const now = new Date();
      const result = checkProject(programLines(code), project);
      const existing = doc.projects[project.id] ?? { code: "", completed: false };
      const saved = { ...existing, code };
      doc.projects[project.id] = saved;
      let first = false;
      if (result.correct && !existing.completed) {
        saved.completed = true;
        saved.medalAt = now.toISOString();
        addXp(PROJECT_XP);
        touchStreak(now);
        first = true;
      }
      save();
      return {
        ...result,
        xpEarned: first ? PROJECT_XP : 0,
        xp: doc.xp,
        ...(saved.completed && {
          solution: project.solution,
          ...(project.ending && { ending: project.ending })
        })
      };
    },
    async getNativeWindow() {
      return WINDOW_UNAVAILABLE;
    },
    async openNativeWindow() {
      return WINDOW_UNAVAILABLE;
    },
    async closeNativeWindow() {
      return WINDOW_UNAVAILABLE;
    },
    async completeLesson(lessonId: string, payload: { correctCount: number; totalExercises: number }) {
      const lesson = pathLessons(PATH).find((item) => item.id === lessonId);
      if (!lesson) throw new ApiError(404, "lesson not found");
      if (lessonUnlocked(lessonId) !== true) throw new ApiError(403, "lesson locked");
      const body = payload as unknown as { correctCount?: unknown; totalExercises?: unknown };
      const validBody =
        body &&
        typeof body.correctCount === "number" &&
        Number.isInteger(body.correctCount) &&
        body.correctCount >= 0 &&
        typeof body.totalExercises === "number" &&
        Number.isInteger(body.totalExercises) &&
        body.totalExercises >= 0;
      if (!validBody) throw new ApiError(400, "invalid body");

      const record = lessonRecord(lesson.id);
      const solvedIds = new Set(
        Object.entries(record.attempts)
          .filter(([, row]) => row.correct > 0)
          .map(([id]) => id)
      );
      const correctCount = lesson.exercises.filter((exercise) => solvedIds.has(exercise.id)).length;
      const total = lesson.exercises.length;
      const done = lessonCompleted(correctCount, total);
      const now = new Date();
      const xp = doc.xp;
      const xpEarned = record.runXp;
      record.runXp = 0;
      if (done) {
        record.completed = true;
        record.bestScore = Math.max(record.bestScore, correctCount);
        if (!record.completedAt) record.completedAt = now.toISOString();
        rememberOpened();
      }

      let unlockedLessonId: string | null = null;
      if (done) {
        outer: for (const stage of PATH.stages) {
          const lessons = stageLessons(stage);
          for (let i = 0; i < lessons.length; i += 1) {
            if (lessons[i]!.id === lessonId) {
              const next = lessons[i + 1];
              if (next) unlockedLessonId = next.id;
              break outer;
            }
          }
        }
      }
      save();
      return {
        completed: true,
        lessonCompleted: done,
        passingThreshold: LESSON_PASSING_THRESHOLD,
        xpEarned,
        xp,
        unlockedLessonId
      };
    },
    async getReview() {
      return { items: getReviewItems(new Date()) };
    },
    async submitReviewAttempt(payload: { concept: string; exerciseId: string; answer: unknown }) {
      const body = payload as unknown as { concept?: unknown; exerciseId?: unknown; answer?: unknown };
      if (!body || typeof body.concept !== "string" || typeof body.exerciseId !== "string") {
        throw new ApiError(400, "invalid body");
      }
      const queued = doc.concepts[body.concept];
      if (!queued) throw new ApiError(404, "concept not in review queue");
      const exercise = pathLessons(PATH)
        .flatMap((lesson) => lesson.exercises)
        .find((item) => item.id === body.exerciseId && item.concept === body.concept);
      if (!exercise) throw new ApiError(404, "concept not in review queue");
      const answer = parseAnswer(exercise, body.answer);
      if (!answer) throw new ApiError(404, "concept not in review queue");
      const graded = checkAnswer(exercise, answer);
      const now = new Date();
      const next = applyReview({ concept: body.concept, level: queued.level }, graded.correct, now);
      if (next === null) delete doc.concepts[body.concept];
      else doc.concepts[body.concept] = { level: next.level, dueAt: next.dueAt };
      save();
      return { ok: true, ...graded };
    },
    async startExam(stageId: string, throughTopicId?: string) {
      const stageProgress = getStageProgress(stageId);
      if (!stageProgress) throw new ApiError(404, "stage not found");
      if (!stageProgress.unlocked) throw new ApiError(403, "section locked");
      if (throughTopicId !== undefined && (typeof throughTopicId !== "string" || throughTopicId.length < 1)) {
        throw new ApiError(400, "invalid body");
      }
      const stage = PATH.stages.find((item) => item.id === stageId);
      if (!stage) throw new ApiError(404, "stage not found");

      let scope: ExamScope = "section";
      let coveredTopicIds = stage.topics.map((topic) => topic.id);
      let targetQuestionCount = EXAM_QUESTION_COUNT;

      if (throughTopicId !== undefined) {
        const inStage = stage.topics.some((topic) => topic.id === throughTopicId);
        if (!inStage) {
          const inOtherStage = PATH.stages.some(
            (other) => other.id !== stageId && other.topics.some((topic) => topic.id === throughTopicId)
          );
          if (inOtherStage) throw new ApiError(400, "topic not in section");
          throw new ApiError(404, "topic not found");
        }
        const range = partialExamCoveredTopics(
          stageProgress.topics.map((topic) => ({ id: topic.topicId, completed: topic.completed })),
          throughTopicId
        );
        if (range.status === "empty") throw new ApiError(409, "topics already complete");
        if (range.status === "not_found") throw new ApiError(404, "topic not found");
        scope = "topics";
        coveredTopicIds = range.covered.map((topic) => topic.id);
        targetQuestionCount = partialExamQuestionCount(coveredTopicIds.length);
      } else if (stageProgress.completedLessons >= stageProgress.totalLessons) {
        throw new ApiError(409, "section complete");
      }

      const open = [...doc.exams.active]
        .reverse()
        .find((record) => record.stageId === stageId && record.status === "open");
      if (open) {
        const openScope: ExamScope = open.scope === "topics" ? "topics" : "section";
        const state = stateFromExam(stage, open);
        const range = {
          scope,
          topicIds: coveredTopicIds,
          targetQuestionCount,
          throughTopicId: throughTopicId ?? null
        };
        if (!sameExamRange(openScope, open.topicIds, range)) {
          throw new ApiError(409, "open exam", state);
        }
        const { result: _result, ...response } = state;
        return ExamCreateResponse.parse(response);
      }

      const seenIds = new Set<string>();
      for (const record of allExams()) {
        if (record.stageId !== stageId) continue;
        for (const question of record.questions) seenIds.add(question.id);
      }
      const coveredSet = new Set(coveredTopicIds);
      const topicsForExam =
        scope === "topics"
          ? stage.topics.filter((topic) => coveredSet.has(topic.id))
          : stage.topics;
      const pools = topicsForExam.map((topic) => ({
        topicId: topic.id,
        exercises: topic.lessons.flatMap((lesson) => lesson.exercises)
      }));
      const selected = sampleExamQuestions(pools, targetQuestionCount, seenIds);
      const questions: ExamQuestion[] = selected.map(toExamQuestion);
      const storedTopicIds = scope === "topics" ? coveredTopicIds : stage.topics.map((topic) => topic.id);
      const now = new Date();
      const record: ExamRecord = {
        examId: newExamId(),
        stageId,
        questions,
        answers: {},
        outcomes: [],
        status: "open",
        result: null,
        scope,
        topicIds: storedTopicIds,
        createdAt: now.toISOString()
      };
      doc.exams.active.push(record);
      save();
      const total = questions.length;
      return ExamCreateResponse.parse({
        examId: record.examId,
        stageId,
        status: "open",
        answered: 0,
        total,
        mistakes: 0,
        maxMistakes: examMaxMistakes(total),
        question: questions[0] ?? null,
        ...examRangeMeta(stage, scope, storedTopicIds)
      });
    },
    async getExam(examId: string) {
      const record = allExams().find((item) => item.examId === examId);
      if (!record) throw new ApiError(404, "exam not found");
      const stage = PATH.stages.find((item) => item.id === record.stageId);
      if (!stage) throw new ApiError(404, "exam not found");
      return stateFromExam(stage, record);
    },
    async submitExamAnswer(examId: string, exerciseId: string, rawAnswer: unknown) {
      if (typeof exerciseId !== "string") throw new ApiError(400, "invalid answer");
      const record = allExams().find((item) => item.examId === examId);
      if (!record) throw new ApiError(404, "exam not found");
      const questions = record.questions;
      const questionIndex = questions.findIndex((question) => question.id === exerciseId);
      if (questionIndex < 0) throw new ApiError(404, "exercise not in exam");
      const stage = PATH.stages.find((item) => item.id === record.stageId);
      if (!stage) throw new ApiError(404, "exam not found");
      const exercise = stageLessons(stage)
        .flatMap((lesson) => lesson.exercises)
        .find((item) => item.id === exerciseId);
      if (!exercise) throw new ApiError(404, "exercise not in exam");
      const answer: Answer | null = parseAnswer(exercise, rawAnswer);
      if (!answer) throw new ApiError(400, "invalid answer");

      const scope: ExamScope = record.scope === "topics" ? "topics" : "section";
      const topicIds = record.topicIds;
      const meta = examRangeMeta(stage, scope, topicIds);
      const outcomes = record.outcomes;
      const answers = record.answers;
      const status = record.status;
      const answered = outcomes.length;
      const total = questions.length;
      const maxMistakes = examMaxMistakes(total);

      const lastIndex = answered - 1;
      if (lastIndex >= 0 && questions[lastIndex]!.id === exerciseId) {
        if (answersEqual(answers[exerciseId], answer)) {
          return ExamAnswerResponse.parse({
            correct: outcomes[lastIndex] === true,
            status,
            answered,
            total,
            mistakes: outcomes.filter((value) => !value).length,
            maxMistakes,
            question: status === "open" ? (questions[answered] ?? null) : null,
            result: record.result,
            ...meta
          });
        }
        throw new ApiError(409, status === "open" ? "not the current question" : "exam finished");
      }
      if (status !== "open") throw new ApiError(409, "exam finished");
      if (questionIndex !== answered) throw new ApiError(409, "not the current question");

      const correct = isAnswerCorrect(exercise, answer);
      const tally = advanceExamTally(
        {
          total,
          answered,
          correctCount: outcomes.filter((value) => value).length,
          mistakes: outcomes.filter((value) => !value).length
        },
        correct
      );
      const newOutcomes = [...outcomes, correct];
      answers[exerciseId] = answer;
      const now = new Date();
      let result: ExamResult | null = null;
      if (tally.status !== "open") {
        result = buildExamResult(stage, questions, newOutcomes, tally.status === "passed", scope, topicIds);
      }

      record.outcomes = newOutcomes;
      record.answers = answers;
      if (tally.status === "open") {
        record.status = "open";
        record.result = null;
      } else {
        record.status = tally.status;
        record.result = result;
        record.finishedAt = now.toISOString();
        if (tally.status === "passed") {
          completeStageOnPass(record, stage, scope, topicIds, now);
          rememberOpened();
        }
        doc.exams.active = doc.exams.active.filter((item) => item.examId !== record.examId);
        if (!doc.exams.past.some((item) => item.examId === record.examId)) {
          doc.exams.past.push(record);
        }
      }
      save();
      return ExamAnswerResponse.parse({
        correct,
        status: tally.status,
        answered: tally.answered,
        total,
        mistakes: tally.mistakes,
        maxMistakes,
        question: tally.status === "open" ? (questions[tally.answered] ?? null) : null,
        result,
        ...meta
      });
    }
  };
}
