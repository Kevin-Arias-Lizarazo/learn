import { z } from "zod";
import {
  Exercise,
  MultipleChoiceExercise,
  FillBlankExercise,
  OrderStepsExercise,
  PredictOutputExercise,
  WriteCodeExercise,
  ProgramGrade,
  PlannedStage,
  LESSON_SOUNDSCAPES,
  LessonCard,
} from "./content-schema.js";
import { SceneSource } from "./material.js";
import { PROGRAM_MAX_CHARS, ProgramCode, ProgramFailure, ProgramRun, ProgramTest } from "./pseudocode/index.js";
import { Scene } from "./pseudocode/scenes.js";

/**
 * Mobile <-> API protocol. Shapes the app sends and receives.
 * The API never sends `correctIndex`, `correctOrder`, accepted outputs or
 * the solution and the other tests or scenes of a program:
 * grading happens server-side in `POST /lessons/:id/attempts` and
 * `POST /review/attempts`.
 */

/** Exercise as the client sees it: answer fields and internal metadata stripped. */
const ClientMcExercise = MultipleChoiceExercise.omit({ correctIndex: true, requires: true });
const ClientFillBlankExercise = FillBlankExercise.omit({ blanks: true, requires: true }).extend({
  blanks: z.array(FillBlankExercise.shape.blanks.element.omit({ correctIndex: true }))
});
const ClientPredictOutputExercise = PredictOutputExercise.omit({
  acceptedOutputs: true,
  requires: true
});
const ClientOrderStepsExercise = OrderStepsExercise.omit({ requires: true }); // steps arrive shuffled
/** Only what is needed to write it; the same in an exam. */
const ClientWriteCodeExercise = WriteCodeExercise.pick({
  kind: true,
  id: true,
  prompt: true,
  starter: true,
  mustUse: true,
  avoid: true
}).extend({ example: z.union([ProgramTest, Scene]) });

/** Card as the client sees it: no `teaches`, and maybe a drawing newer than the build. */
export const ClientLessonCard = LessonCard.omit({ teaches: true }).extend({
  visual: z.string().optional()
});
export type ClientLessonCard = z.infer<typeof ClientLessonCard>;

export const ClientExercise = z.discriminatedUnion("kind", [
  ClientMcExercise,
  ClientFillBlankExercise,
  ClientOrderStepsExercise,
  ClientPredictOutputExercise,
  ClientWriteCodeExercise
]);
export type ClientExercise = z.infer<typeof ClientExercise>;

/**
 * Exam question: a client exercise with every hint stripped. No explanation,
 * concept or other teaching metadata ever leaves the server during an exam.
 */
const ExamMcExercise = ClientMcExercise.omit({ explanation: true, concept: true });
const ExamFillBlankExercise = ClientFillBlankExercise.omit({ explanation: true, concept: true });
const ExamPredictOutputExercise = ClientPredictOutputExercise.omit({ explanation: true, concept: true });
const ExamOrderStepsExercise = ClientOrderStepsExercise.omit({ explanation: true, concept: true });

export const ExamQuestion = z.discriminatedUnion("kind", [
  ExamMcExercise,
  ExamFillBlankExercise,
  ExamOrderStepsExercise,
  ExamPredictOutputExercise,
  ClientWriteCodeExercise
]);
export type ExamQuestion = z.infer<typeof ExamQuestion>;

// ---------------------------------------------------------------------------
// GET /path -> the whole path with progress state
// ---------------------------------------------------------------------------

export const LessonProgress = z.object({
  lessonId: z.string(),
  title: z.string(),
  /** Lesson is open: previous lesson completed (first lesson of first stage always open). */
  unlocked: z.boolean(),
  completed: z.boolean(),
  /** Completed by passing the section exam instead of playing the phase. */
  skipped: z.boolean().default(false),
  /** Best score achieved: exercises answered correctly on one full run. */
  bestScore: z.number().int().nonnegative(),
  totalExercises: z.number().int().nonnegative()
});
export type LessonProgress = z.infer<typeof LessonProgress>;

export const TopicProgress = z.object({
  topicId: z.string(),
  title: z.string(),
  description: z.string(),
  unlocked: z.boolean(),
  completed: z.boolean(),
  completedLessons: z.number().int().nonnegative(),
  totalLessons: z.number().int().nonnegative(),
  lessons: z.array(LessonProgress)
});
export type TopicProgress = z.infer<typeof TopicProgress>;

export const ExamProgress = z.object({
  /** Exam can be started: section is unlocked and not complete. */
  available: z.boolean(),
  /** Section exam has been passed. */
  passed: z.boolean(),
  /** Questions sampled in one exam attempt for this section. */
  questionCount: z.number().int().nonnegative(),
  /** Mistakes allowed: floor(questionCount * 0.2). The next one fails. */
  maxMistakes: z.number().int().nonnegative(),
  /** Best percentage achieved in a finished attempt (0 if none). */
  bestPercent: z.number().int().nonnegative(),
  /** There is an unfinished attempt to resume. */
  openAttempt: z.boolean()
});
export type ExamProgress = z.infer<typeof ExamProgress>;

export const StageProgress = z.object({
  stageId: z.string(),
  title: z.string(),
  description: z.string(),
  /** Stage ids that must be complete before this stage opens. */
  dependsOn: z.array(z.string()),
  /** Stage opens when every stage it depends on is complete. */
  unlocked: z.boolean(),
  completedLessons: z.number().int().nonnegative(),
  totalLessons: z.number().int().nonnegative(),
  exam: ExamProgress,
  topics: z.array(TopicProgress),
  /** Flat phase list in path order, kept until the mobile app stops using it. */
  lessons: z.array(LessonProgress)
});
export type StageProgress = z.infer<typeof StageProgress>;

export const PathResponse = z.object({
  contentVersion: z.string(),
  xp: z.number().int().nonnegative(),
  streakDays: z.number().int().nonnegative(),
  stages: z.array(StageProgress),
  /** Future roadmap sections that are not playable yet. */
  planned: z.array(PlannedStage)
});
export type PathResponse = z.infer<typeof PathResponse>;

// ---------------------------------------------------------------------------
// GET /lessons/:id -> exercises without answers
// ---------------------------------------------------------------------------

export const LessonResponse = z.object({
  lessonId: z.string(),
  title: z.string(),
  summary: z.string(),
  /** Guided theory cards; absent on lessons that fall back to `summary`. */
  cards: z.array(ClientLessonCard).optional(),
  /** Ambient sound theme of the lesson; absent means silent. */
  soundscape: z.enum(LESSON_SOUNDSCAPES).optional(),
  /** Drawings of these cards that came with the material, by name. */
  scenes: z.record(SceneSource).default({}),
  exercises: z.array(ClientExercise)
});
export type LessonResponse = z.infer<typeof LessonResponse>;

// ---------------------------------------------------------------------------
// POST /lessons/:id/attempts -> grade one answer
// ---------------------------------------------------------------------------

export const AttemptRequest = z.object({
  exerciseId: z.string(),
  answer: z.unknown() // validated server-side against the exercise kind
});
export type AttemptRequest = z.infer<typeof AttemptRequest>;

export const AttemptResponse = ProgramGrade.extend({
  exerciseId: z.string(),
  correct: z.boolean(),
  explanation: z.string(),
  xpEarned: z.number().int().nonnegative()
});
export type AttemptResponse = z.infer<typeof AttemptResponse>;

// ---------------------------------------------------------------------------
// POST /exercises/:id/run -> try a program with the data of its example;
// 400 when the exercise has scenes, which are played in the device
// ---------------------------------------------------------------------------

export const RunRequest = z.object({ code: ProgramCode });
export type RunRequest = z.infer<typeof RunRequest>;

export const RunResponse = ProgramRun;
export type RunResponse = z.infer<typeof RunResponse>;

// ---------------------------------------------------------------------------
// Projects: GET /projects, GET /projects/:id, PUT /projects/:id/code,
// POST /projects/:id/{run,check}; trying one is as trying an exercise, so one
// with scenes runs in the device
// ---------------------------------------------------------------------------

export const ProjectSummary = z.object({
  id: z.string(),
  title: z.string(),
  stageId: z.string(),
  stageTitle: z.string(),
  unlocked: z.boolean(),
  /** There is something written. */
  started: z.boolean(),
  completed: z.boolean()
});
export type ProjectSummary = z.infer<typeof ProjectSummary>;

export const ProjectsResponse = z.object({ projects: z.array(ProjectSummary) });
export type ProjectsResponse = z.infer<typeof ProjectsResponse>;

export const ProjectResponse = z.object({
  id: z.string(),
  title: z.string(),
  stageTitle: z.string(),
  statement: z.array(z.string()),
  mustUse: z.array(z.string()).optional(),
  avoid: z.array(z.string()).optional(),
  example: z.union([ProgramTest, Scene]),
  /** What was saved. */
  code: z.string(),
  completed: z.boolean(),
  /** Only when it is completed, and what it says then. */
  solution: z.array(z.string()).optional(),
  ending: z.array(z.string()).optional()
});
export type ProjectResponse = z.infer<typeof ProjectResponse>;

/** Any text is kept, also one that cannot run. */
export const ProjectCodeRequest = z.object({ code: z.string().max(PROGRAM_MAX_CHARS) });
export type ProjectCodeRequest = z.infer<typeof ProjectCodeRequest>;

export const ProjectCheckResponse = z.object({
  correct: z.boolean(),
  passed: z.number().int().nonnegative(),
  total: z.number().int().positive(),
  /** Of the first test that fails. */
  failure: ProgramFailure.optional(),
  /** Only the first time that it is right. */
  xpEarned: z.number().int().nonnegative(),
  xp: z.number().int().nonnegative(),
  /** Only when the project is completed, and what it says then. */
  solution: z.array(z.string()).optional(),
  ending: z.array(z.string()).optional()
});
export type ProjectCheckResponse = z.infer<typeof ProjectCheckResponse>;

// ---------------------------------------------------------------------------
// POST /lessons/:id/complete -> close a full lesson run
// ---------------------------------------------------------------------------

export const CompleteLessonRequest = z.object({
  /** Correct count reported by the server itself over the graded attempts. */
  correctCount: z.number().int().nonnegative(),
  totalExercises: z.number().int().nonnegative()
});
export type CompleteLessonRequest = z.infer<typeof CompleteLessonRequest>;

export const CompleteLessonResponse = z.object({
  completed: z.boolean(),
  lessonCompleted: z.boolean(),
  /** Lesson score gates: e.g. >= 70% of exercises marks the lesson done. */
  passingThreshold: z.number().int(),
  xpEarned: z.number().int().nonnegative(),
  xp: z.number().int().nonnegative(),
  /** Next unlocked lesson, if this completion opened one. */
  unlockedLessonId: z.string().nullable()
});
export type CompleteLessonResponse = z.infer<typeof CompleteLessonResponse>;

// ---------------------------------------------------------------------------
// Review (SRS): GET /review, POST /review/attempts
// ---------------------------------------------------------------------------

/** One concept due for review, served as a fresh stripped exercise. */
export const ReviewItem = z.object({
  concept: z.string(),
  dueAt: z.string(),
  exercise: ClientExercise
});
export type ReviewItem = z.infer<typeof ReviewItem>;

export const ReviewResponse = z.object({
  items: z.array(ReviewItem)
});
export type ReviewResponse = z.infer<typeof ReviewResponse>;

export const ReviewAttemptRequest = z.object({
  concept: z.string(),
  exerciseId: z.string(),
  answer: z.unknown()
});
export type ReviewAttemptRequest = z.infer<typeof ReviewAttemptRequest>;

export const ReviewAttemptResponse = ProgramGrade.extend({ ok: z.boolean(), correct: z.boolean() });
export type ReviewAttemptResponse = z.infer<typeof ReviewAttemptResponse>;

// ---------------------------------------------------------------------------
// Section exam: POST /stages/:id/exam, GET /exams/:examId,
// POST /exams/:examId/answers (one question at a time, final)
// ---------------------------------------------------------------------------

export const ExamStatus = z.enum(["open", "passed", "failed"]);
export type ExamStatus = z.infer<typeof ExamStatus>;

/** Full section exam or a partial exam covering consecutive incomplete topics. */
export const ExamScope = z.enum(["section", "topics"]);
export type ExamScope = z.infer<typeof ExamScope>;

/** Topic covered by an exam attempt (id and display title). */
export const ExamCoveredTopic = z.object({
  topicId: z.string(),
  title: z.string()
});
export type ExamCoveredTopic = z.infer<typeof ExamCoveredTopic>;

export const ExamCreateRequest = z.object({
  /** Last topic covered by a partial exam; absent means the full section exam. */
  throughTopicId: z.string().min(1).optional()
});
export type ExamCreateRequest = z.infer<typeof ExamCreateRequest>;

export const ExamCreateResponse = z.object({
  examId: z.string(),
  stageId: z.string(),
  status: ExamStatus,
  answered: z.number().int().nonnegative(),
  total: z.number().int().nonnegative(),
  mistakes: z.number().int().nonnegative(),
  maxMistakes: z.number().int().nonnegative(),
  /** Only the current question; null once the attempt ended. */
  question: ExamQuestion.nullable(),
  /** Present on partial attempts; absent means the full section exam. */
  scope: ExamScope.optional(),
  /** Topics covered by a partial attempt, in path order. */
  coveredTopics: z.array(ExamCoveredTopic).optional()
});
export type ExamCreateResponse = z.infer<typeof ExamCreateResponse>;

export const ExamTopicResult = z.object({
  topicId: z.string(),
  title: z.string(),
  correct: z.number().int().nonnegative(),
  answered: z.number().int().nonnegative()
});
export type ExamTopicResult = z.infer<typeof ExamTopicResult>;

export const ExamResult = z.object({
  passed: z.boolean(),
  percent: z.number().int().nonnegative(),
  correctCount: z.number().int().nonnegative(),
  answered: z.number().int().nonnegative(),
  total: z.number().int().nonnegative(),
  topics: z.array(ExamTopicResult),
  /** Present on partial attempts; absent means the full section exam. */
  scope: ExamScope.optional(),
  /** Topics covered by a partial attempt, in path order. */
  coveredTopics: z.array(ExamCoveredTopic).optional()
});
export type ExamResult = z.infer<typeof ExamResult>;

export const ExamStateResponse = ExamCreateResponse.extend({
  result: ExamResult.nullable()
});
export type ExamStateResponse = z.infer<typeof ExamStateResponse>;

export const ExamAnswerRequest = z.object({
  exerciseId: z.string(),
  answer: z.unknown()
});
export type ExamAnswerRequest = z.infer<typeof ExamAnswerRequest>;

export const ExamAnswerResponse = ExamCreateResponse.omit({
  examId: true,
  stageId: true
}).extend({
  correct: z.boolean(),
  result: ExamResult.nullable()
});
export type ExamAnswerResponse = z.infer<typeof ExamAnswerResponse>;

// ---------------------------------------------------------------------------
// Developer mode: GET /developer, POST /developer/{unlock,go,progress}
// ---------------------------------------------------------------------------

export const DeveloperResponse = z.object({
  /** This build can be unlocked, or already is. */
  available: z.boolean(),
  unlocked: z.boolean(),
  /** The test progress is in use instead of the real one. */
  testing: z.boolean(),
  /** Text to sign, new on every GET; only while it can be unlocked. */
  challenge: z.string().optional()
});
export type DeveloperResponse = z.infer<typeof DeveloperResponse>;

/** Up to a phase, or to the end of a section. */
export const DeveloperGoRequest = z.union([z.object({ lessonId: z.string() }), z.object({ stageId: z.string() })]);
export type DeveloperGoRequest = z.infer<typeof DeveloperGoRequest>;

export const DeveloperProgressRequest = z.object({ testing: z.boolean() });
export type DeveloperProgressRequest = z.infer<typeof DeveloperProgressRequest>;
