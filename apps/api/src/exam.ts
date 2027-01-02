import { randomUUID } from "node:crypto";
import { Db } from "./db.js";
import {
  Answer,
  ExamAnswerResponse,
  ExamCoveredTopic,
  ExamCreateResponse,
  ExamQuestion,
  ExamResult,
  ExamScope,
  ExamStateResponse,
  ExamStatus,
  ExamTopicResult,
  Exercise,
  MaterialPath,
  MaterialStage,
  EXAM_PASS_XP,
  EXAM_QUESTION_COUNT,
  advanceExamTally,
  examMaxMistakes,
  partialExamXp,
  stageLessons
} from "@learn/shared";
import {
  USER,
  addXp,
  isAnswerCorrect,
  parseAnswer,
  rememberOpened,
  stripExercise
} from "./learning.js";

/** Client exam question: answer fields and every teaching hint stripped. */
export function toExamQuestion(exercise: Exercise): ExamQuestion {
  // The schema of each kind leaves out what a question does not have.
  return ExamQuestion.parse(stripExercise(exercise));
}

/** Programs with a window take long to write: an exam asks for few, and short. */
export const EXAM_MAX_WINDOWS = 4;
export const EXAM_WINDOW_LINES = 16;

const isWindow = (exercise: Exercise) => exercise.kind === "write_code" && exercise.scenes !== undefined;
/** Whether an exam can ask for it. */
const fitsExam = (exercise: Exercise) =>
  exercise.kind !== "write_code" || !isWindow(exercise) || exercise.solution.length <= EXAM_WINDOW_LINES;

/**
 * Pure sampler: picks up to `target` questions distributed round-robin over
 * the topics (as evenly as the pools allow), preferring questions not seen in
 * previous attempts. Windows that are long, or more than EXAM_MAX_WINDOWS, are
 * only asked when nothing else is left. When the whole pool is smaller than
 * `target`, the whole pool is returned.
 */
export function sampleExamQuestions(
  topicPools: ReadonlyArray<{ topicId: string; exercises: readonly Exercise[] }>,
  target: number = EXAM_QUESTION_COUNT,
  seenIds: ReadonlySet<string> = new Set(),
  rng: () => number = Math.random
): Exercise[] {
  const queues = topicPools.map((pool) => {
    const fitting = pool.exercises.filter(fitsExam);
    const unseen = fitting.filter((exercise) => !seenIds.has(exercise.id));
    const seen = fitting.filter((exercise) => seenIds.has(exercise.id));
    return [...shuffle(unseen, rng), ...shuffle(seen, rng)];
  });
  const cursors = queues.map(() => 0);
  const picked: Exercise[] = [];
  let windows = 0;

  while (picked.length < target) {
    let progressed = false;
    for (let i = 0; i < queues.length && picked.length < target; i++) {
      const queue = queues[i]!;
      while (windows >= EXAM_MAX_WINDOWS && cursors[i]! < queue.length && isWindow(queue[cursors[i]!]!)) cursors[i]! += 1;
      const next = queue[cursors[i]!];
      if (!next) continue;
      picked.push(next);
      cursors[i]! += 1;
      if (isWindow(next)) windows += 1;
      progressed = true;
    }
    if (!progressed) break;
  }
  if (picked.length < target) {
    const taken = new Set(picked);
    const left = topicPools.flatMap((pool) => pool.exercises).filter((exercise) => !taken.has(exercise));
    picked.push(...shuffle(left, rng).slice(0, target - picked.length));
  }
  return picked;
}

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

function parseQuestions(json: string): ExamQuestion[] {
  return ExamQuestion.array().parse(JSON.parse(json));
}

function parseAnswers(json: string): Record<string, Answer> {
  try {
    return JSON.parse(json) as Record<string, Answer>;
  } catch {
    return {};
  }
}

function parseOutcomes(json: string): boolean[] {
  try {
    const parsed = JSON.parse(json) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.map((value) => value === true);
  } catch {
    return [];
  }
}

function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>).sort(([a], [b]) =>
      a.localeCompare(b)
    );
    return `{${entries.map(([key, nested]) => `${JSON.stringify(key)}:${canonical(nested)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

function answersEqual(stored: unknown, incoming: unknown): boolean {
  return stored !== undefined && canonical(stored) === canonical(incoming);
}

function parseTopicIds(json: string | null | undefined): string[] {
  if (!json) return [];
  try {
    const parsed = JSON.parse(json) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((value): value is string => typeof value === "string");
  } catch {
    return [];
  }
}

function rangeMeta(
  stage: MaterialStage,
  scope: ExamScope,
  topicIds: readonly string[]
): { scope?: ExamScope; coveredTopics?: ExamCoveredTopic[] } {
  if (scope !== "topics") return {};
  const wanted = new Set(topicIds);
  return {
    scope: "topics",
    coveredTopics: stage.topics
      .filter((topic) => wanted.has(topic.id))
      .map((topic) => ({ topicId: topic.id, title: topic.title }))
  };
}

function buildResult(
  stage: MaterialStage,
  questions: ExamQuestion[],
  outcomes: boolean[],
  passed: boolean,
  scope: ExamScope,
  topicIds: readonly string[]
): ExamResult {
  const topicStats = new Map<string, ExamTopicResult>();
  const topicByExercise = new Map<string, string>();
  const included = scope === "topics" ? new Set(topicIds) : null;
  for (const topic of stage.topics) {
    if (included && !included.has(topic.id)) continue;
    topicStats.set(topic.id, {
      topicId: topic.id,
      title: topic.title,
      correct: 0,
      answered: 0
    });
    for (const lesson of topic.lessons) {
      for (const exercise of lesson.exercises) {
        topicByExercise.set(exercise.id, topic.id);
      }
    }
  }

  let correctCount = 0;
  for (let i = 0; i < outcomes.length; i++) {
    const question = questions[i];
    if (!question) continue;
    const topicId = topicByExercise.get(question.id);
    const stat = topicId ? topicStats.get(topicId) : undefined;
    if (stat) stat.answered += 1;
    if (outcomes[i]) {
      correctCount += 1;
      if (stat) stat.correct += 1;
    }
  }

  const total = questions.length;
  const answered = outcomes.length;
  const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  return {
    passed,
    percent,
    correctCount,
    answered,
    total,
    topics: [...topicStats.values()],
    ...rangeMeta(stage, scope, topicIds)
  };
}

function alreadyRewardedSameRange(
  db: Db,
  stageId: string,
  examId: string,
  scope: ExamScope,
  topicIds: readonly string[]
): boolean {
  const otherRows = db
    .prepare(
      `SELECT scope, topic_ids, result FROM exam_attempts
       WHERE user_id = ? AND stage_id = ? AND status <> 'open'
         AND result IS NOT NULL AND exam_id <> ?`
    )
    .all(USER, stageId, examId) as {
      scope: string | null;
      topic_ids: string | null;
      result: string;
    }[];
  return otherRows.some((other) => {
    const otherScope = other.scope === "topics" ? "topics" : "section";
    if (otherScope !== scope) return false;
    if (scope === "topics") {
      const otherIds = parseTopicIds(other.topic_ids);
      if (
        otherIds.length !== topicIds.length ||
        otherIds.some((id, index) => id !== topicIds[index])
      ) {
        return false;
      }
    }
    try {
      return (JSON.parse(other.result) as { passed?: unknown }).passed === true;
    } catch {
      return false;
    }
  });
}

/**
 * Complete the phases covered by a passed exam in the caller's transaction,
 * also when it was passed before and new material added phases to the range.
 * Phases already completed by playing keep their skipped flag and best score;
 * only incomplete phases are marked skipped by exam. XP is awarded once per
 * range: fixed 200 for the full section exam, 20 per skipped topic otherwise.
 */
function completeStageOnPass(
  db: Db,
  stage: MaterialStage,
  examId: string,
  scope: ExamScope,
  topicIds: readonly string[]
): void {
  const included =
    scope === "topics"
      ? new Set(topicIds)
      : new Set(stage.topics.map((topic) => topic.id));
  const existingStmt = db.prepare(
    "SELECT completed FROM lesson_progress WHERE user_id = ? AND lesson_id = ?"
  );
  const insertStmt = db.prepare(
    `INSERT INTO lesson_progress (user_id, lesson_id, completed, skipped, best_score)
     VALUES (?, ?, 1, 1, 0)`
  );
  const updateStmt = db.prepare(
    `UPDATE lesson_progress SET completed = 1, skipped = 1
     WHERE user_id = ? AND lesson_id = ?`
  );

  let skippedTopics = 0;
  for (const topic of stage.topics) {
    if (!included.has(topic.id)) continue;
    let topicSkipped = false;
    for (const lesson of topic.lessons) {
      const existing = existingStmt.get(USER, lesson.id) as
        | { completed: number }
        | undefined;
      if (existing?.completed === 1) continue;
      if (existing) updateStmt.run(USER, lesson.id);
      else insertStmt.run(USER, lesson.id);
      topicSkipped = true;
    }
    if (topicSkipped) skippedTopics += 1;
  }

  if (alreadyRewardedSameRange(db, stage.id, examId, scope, topicIds)) return;
  if (scope === "section") addXp(db, EXAM_PASS_XP);
  else addXp(db, partialExamXp(skippedTopics));
}

export type SaveExamAnswerOutcome =
  | { status: "ok"; response: ExamAnswerResponse }
  | { status: "not_found" }
  | { status: "exercise_not_found" }
  | { status: "not_current" }
  | { status: "finished" }
  | { status: "invalid_answer" };

export type GetExamOutcome =
  | { status: "ok"; state: ExamStateResponse }
  | { status: "not_found" };

export interface ExamRange {
  scope: ExamScope;
  topicIds: string[];
  targetQuestionCount: number;
  throughTopicId?: string | null;
}

export type CreateExamOutcome =
  | { status: "ok"; response: ExamCreateResponse }
  | { status: "conflict"; open: ExamStateResponse };

interface ExamAttemptRow {
  exam_id: string;
  stage_id: string;
  questions: string;
  outcomes: string;
  status: string;
  result: string | null;
  scope: string | null;
  topic_ids: string | null;
}

function stateFromRow(
  stage: MaterialStage,
  row: ExamAttemptRow
): ExamStateResponse {
  const questions = parseQuestions(row.questions);
  const outcomes = parseOutcomes(row.outcomes);
  const answered = outcomes.length;
  const total = questions.length;
  const status = row.status as ExamStatus;
  const scope: ExamScope = row.scope === "topics" ? "topics" : "section";
  const topicIds = parseTopicIds(row.topic_ids);
  const result = row.result ? ExamResult.parse(JSON.parse(row.result)) : null;
  return ExamStateResponse.parse({
    examId: row.exam_id,
    stageId: row.stage_id,
    status,
    answered,
    total,
    mistakes: outcomes.filter((value) => !value).length,
    maxMistakes: examMaxMistakes(total),
    question: status === "open" ? (questions[answered] ?? null) : null,
    result,
    ...rangeMeta(stage, scope, topicIds)
  });
}

function sameRange(
  openScope: ExamScope,
  openTopicIds: readonly string[],
  range: ExamRange
): boolean {
  if (openScope !== range.scope) return false;
  if (range.scope === "section") return true;
  if (
    openTopicIds.length === range.topicIds.length &&
    openTopicIds.every((id, index) => id === range.topicIds[index])
  ) {
    return true;
  }
  // Same requested through-topic keeps its attempt even if progress inside
  // the covered range changed while the attempt stayed open.
  const storedThrough = openTopicIds[openTopicIds.length - 1] ?? null;
  return range.throughTopicId != null && storedThrough === range.throughTopicId;
}

/**
 * Create an exam attempt for a section or partial range, or resume the
 * unfinished attempt when it has the same range. A different open range is
 * never discarded: it is returned as a conflict so the app offers to resume it.
 * Previous attempts feed the sampler so retries get different questions as
 * far as the pool allows.
 */
export function createOrResumeExam(
  db: Db,
  path: MaterialPath,
  stageId: string,
  now: Date,
  range: ExamRange
): CreateExamOutcome {
  const stage = path.stages.find((s) => s.id === stageId);
  if (!stage) throw new Error(`Unknown stage: ${stageId}`);

  const open = db
    .prepare(
      `SELECT exam_id, stage_id, questions, outcomes, status, result, scope, topic_ids
       FROM exam_attempts
       WHERE user_id = ? AND stage_id = ? AND status = 'open'
       ORDER BY created_at DESC, rowid DESC LIMIT 1`
    )
    .get(USER, stageId) as ExamAttemptRow | undefined;
  if (open) {
    const openScope: ExamScope = open.scope === "topics" ? "topics" : "section";
    const openTopicIds = parseTopicIds(open.topic_ids);
    const state = stateFromRow(stage, open);
    if (!sameRange(openScope, openTopicIds, range)) {
      return { status: "conflict", open: state };
    }
    const { result: _result, ...response } = state;
    return { status: "ok", response: ExamCreateResponse.parse(response) };
  }

  const seenIds = new Set<string>();
  const previous = db
    .prepare("SELECT questions FROM exam_attempts WHERE user_id = ? AND stage_id = ?")
    .all(USER, stageId) as { questions: string }[];
  for (const row of previous) {
    try {
      for (const question of parseQuestions(row.questions)) seenIds.add(question.id);
    } catch {
      // Unreadable legacy attempt: ignore for sampling.
    }
  }

  const coveredSet = new Set(range.topicIds);
  const topicsForExam =
    range.scope === "topics"
      ? stage.topics.filter((topic) => coveredSet.has(topic.id))
      : stage.topics;
  const pools = topicsForExam.map((topic) => ({
    topicId: topic.id,
    exercises: topic.lessons.flatMap((lesson) => lesson.exercises)
  }));
  const selected = sampleExamQuestions(pools, range.targetQuestionCount, seenIds);
  const questions = selected.map(toExamQuestion);
  const examId = randomUUID();
  const storedTopicIds =
    range.scope === "topics" ? range.topicIds : stage.topics.map((topic) => topic.id);
  db.prepare(
    `INSERT INTO exam_attempts
       (user_id, exam_id, stage_id, questions, answers, outcomes, status, created_at, scope, topic_ids)
     VALUES (?, ?, ?, ?, '{}', '[]', 'open', ?, ?, ?)`
  ).run(
    USER,
    examId,
    stageId,
    JSON.stringify(questions),
    now.toISOString(),
    range.scope,
    JSON.stringify(storedTopicIds)
  );

  const total = questions.length;
  return {
    status: "ok",
    response: ExamCreateResponse.parse({
      examId,
      stageId,
      status: "open",
      answered: 0,
      total,
      mistakes: 0,
      maxMistakes: examMaxMistakes(total),
      question: questions[0] ?? null,
      ...rangeMeta(stage, range.scope, storedTopicIds)
    })
  };
}

/** What an answer depends on: everything except the wording and the shuffle. */
function answerable(question: ExamQuestion): string {
  const { prompt: _prompt, ...rest } = question;
  return canonical("steps" in rest ? { ...rest, steps: [...rest.steps].sort() } : rest);
}

/**
 * Discard the open attempts that ask something the material no longer has, so
 * a new one can start. Called when the material in use changes.
 */
export function discardStaleExams(db: Db, path: MaterialPath): void {
  const rows = db
    .prepare("SELECT exam_id, stage_id, questions FROM exam_attempts WHERE user_id = ? AND status = 'open'")
    .all(USER) as { exam_id: string; stage_id: string; questions: string }[];
  for (const row of rows) {
    const stage = path.stages.find((s) => s.id === row.stage_id);
    const existing = new Set(
      (stage ? stageLessons(stage) : []).flatMap((lesson) =>
        lesson.exercises.map((exercise) => answerable(toExamQuestion(exercise)))
      )
    );
    if (parseQuestions(row.questions).every((question) => existing.has(answerable(question)))) continue;
    db.prepare("DELETE FROM exam_attempts WHERE user_id = ? AND exam_id = ?").run(USER, row.exam_id);
  }
}

/** Current exam state for resuming after the app was closed. */
export function getExamState(db: Db, path: MaterialPath, examId: string): GetExamOutcome {
  const row = db
    .prepare(
      `SELECT exam_id, stage_id, questions, outcomes, status, result, scope, topic_ids
       FROM exam_attempts WHERE user_id = ? AND exam_id = ?`
    )
    .get(USER, examId) as ExamAttemptRow | undefined;
  if (!row) return { status: "not_found" };
  const stage = path.stages.find((s) => s.id === row.stage_id);
  if (!stage) return { status: "not_found" };
  return { status: "ok", state: stateFromRow(stage, row) };
}

/**
 * Answer the current exam question. Answers are final and accepted once;
 * resubmitting the exact same answer for the just-answered question is
 * idempotent (double tap or network retry) and changes nothing. The mistake
 * past maxMistakes ends the attempt immediately as failed; answering the
 * last question without exceeding it passes, completing the covered topics
 * and awarding XP in the same transaction.
 */
export function answerExamQuestion(
  db: Db,
  path: MaterialPath,
  examId: string,
  exerciseId: string,
  rawAnswer: unknown,
  now: Date
): SaveExamAnswerOutcome {
  const run = db.transaction((): SaveExamAnswerOutcome => {
    const row = db
      .prepare(
        `SELECT stage_id, questions, answers, outcomes, status, result, scope, topic_ids
         FROM exam_attempts WHERE user_id = ? AND exam_id = ?`
      )
      .get(USER, examId) as
      | {
          stage_id: string;
          questions: string;
          answers: string;
          outcomes: string;
          status: string;
          result: string | null;
          scope: string | null;
          topic_ids: string | null;
        }
      | undefined;
    if (!row) return { status: "not_found" };

    const questions = parseQuestions(row.questions);
    const questionIndex = questions.findIndex((question) => question.id === exerciseId);
    if (questionIndex < 0) return { status: "exercise_not_found" };

    const stage = path.stages.find((s) => s.id === row.stage_id);
    if (!stage) return { status: "not_found" };
    const exercise = stageLessons(stage)
      .flatMap((lesson) => lesson.exercises)
      .find((e) => e.id === exerciseId);
    if (!exercise) return { status: "exercise_not_found" };

    const answer = parseAnswer(exercise, rawAnswer);
    if (!answer) return { status: "invalid_answer" };

    const scope: ExamScope = row.scope === "topics" ? "topics" : "section";
    const topicIds = parseTopicIds(row.topic_ids);
    const meta = rangeMeta(stage, scope, topicIds);
    const outcomes = parseOutcomes(row.outcomes);
    const answers = parseAnswers(row.answers);
    const status = row.status as ExamStatus;
    const answered = outcomes.length;
    const total = questions.length;
    const maxMistakes = examMaxMistakes(total);

    // Idempotent retry of the answer just submitted.
    const lastIndex = answered - 1;
    if (lastIndex >= 0 && questions[lastIndex]!.id === exerciseId) {
      if (answersEqual(answers[exerciseId], answer)) {
        const result = row.result ? ExamResult.parse(JSON.parse(row.result)) : null;
        return {
          status: "ok",
          response: ExamAnswerResponse.parse({
            correct: outcomes[lastIndex] === true,
            status,
            answered,
            total,
            mistakes: outcomes.filter((value) => !value).length,
            maxMistakes,
            question: status === "open" ? (questions[answered] ?? null) : null,
            result,
            ...meta
          })
        };
      }
      return status === "open" ? { status: "not_current" } : { status: "finished" };
    }

    if (status !== "open") return { status: "finished" };
    if (questionIndex !== answered) return { status: "not_current" };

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

    let result: ExamResult | null = null;
    if (tally.status !== "open") {
      result = buildResult(
        stage,
        questions,
        newOutcomes,
        tally.status === "passed",
        scope,
        topicIds
      );
    }

    if (tally.status === "open") {
      db.prepare(
        `UPDATE exam_attempts SET answers = ?, outcomes = ?
         WHERE user_id = ? AND exam_id = ?`
      ).run(JSON.stringify(answers), JSON.stringify(newOutcomes), USER, examId);
    } else {
      db.prepare(
        `UPDATE exam_attempts
         SET answers = ?, outcomes = ?, status = ?, result = ?, finished_at = ?
         WHERE user_id = ? AND exam_id = ?`
      ).run(
        JSON.stringify(answers),
        JSON.stringify(newOutcomes),
        tally.status,
        JSON.stringify(result),
        now.toISOString(),
        USER,
        examId
      );
      if (tally.status === "passed") {
        completeStageOnPass(db, stage, examId, scope, topicIds);
        rememberOpened(db, path);
      }
    }

    return {
      status: "ok",
      response: ExamAnswerResponse.parse({
        correct,
        status: tally.status,
        answered: tally.answered,
        total,
        mistakes: tally.mistakes,
        maxMistakes,
        question: tally.status === "open" ? (questions[tally.answered] ?? null) : null,
        result,
        ...meta
      })
    };
  });
  return run();
}
