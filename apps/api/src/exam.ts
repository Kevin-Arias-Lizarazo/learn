import { randomUUID } from "node:crypto";
import { Db } from "./db.js";
import {
  Answer,
  ExamAnswerResponse,
  ExamCreateResponse,
  ExamQuestion,
  ExamResult,
  ExamStateResponse,
  ExamStatus,
  ExamTopicResult,
  Exercise,
  EXAM_PASS_XP,
  EXAM_QUESTION_COUNT,
  advanceExamTally,
  examMaxMistakes,
  stageLessons
} from "@learn/shared";
import { LEARN_PATH } from "@learn/content";
import {
  USER,
  addXp,
  isAnswerCorrect,
  parseAnswer,
  stripExercise
} from "./learning.js";

/** Client exam question: answer fields and every teaching hint stripped. */
export function toExamQuestion(exercise: Exercise): ExamQuestion {
  const { explanation: _explanation, concept: _concept, ...rest } = stripExercise(exercise);
  return ExamQuestion.parse(rest);
}

/**
 * Pure sampler: picks up to `target` questions distributed round-robin over
 * the topics (as evenly as the pools allow), preferring questions not seen in
 * previous attempts. When the whole pool is smaller than `target`, the whole
 * pool is returned.
 */
export function sampleExamQuestions(
  topicPools: ReadonlyArray<{ topicId: string; exercises: readonly Exercise[] }>,
  target: number = EXAM_QUESTION_COUNT,
  seenIds: ReadonlySet<string> = new Set(),
  rng: () => number = Math.random
): Exercise[] {
  const queues = topicPools.map((pool) => {
    const unseen = pool.exercises.filter((exercise) => !seenIds.has(exercise.id));
    const seen = pool.exercises.filter((exercise) => seenIds.has(exercise.id));
    return [...shuffle(unseen, rng), ...shuffle(seen, rng)];
  });
  const totalAvailable = queues.reduce((sum, queue) => sum + queue.length, 0);
  const goal = Math.min(target, totalAvailable);
  const cursors = queues.map(() => 0);
  const picked: Exercise[] = [];

  while (picked.length < goal) {
    let progressed = false;
    for (let i = 0; i < queues.length && picked.length < goal; i++) {
      const queue = queues[i]!;
      const cursor = cursors[i]!;
      if (cursor < queue.length) {
        picked.push(queue[cursor]!);
        cursors[i] = cursor + 1;
        progressed = true;
      }
    }
    if (!progressed) break;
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

function buildResult(
  stage: (typeof LEARN_PATH.stages)[number],
  questions: ExamQuestion[],
  outcomes: boolean[],
  passed: boolean
): ExamResult {
  const topicStats = new Map<string, ExamTopicResult>();
  const topicByExercise = new Map<string, string>();
  for (const topic of stage.topics) {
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
    topics: [...topicStats.values()]
  };
}

function completeStageOnPass(
  db: Db,
  stage: (typeof LEARN_PATH.stages)[number],
  examId: string
): void {
  const otherRows = db
    .prepare(
      `SELECT result FROM exam_attempts
       WHERE user_id = ? AND stage_id = ? AND status <> 'open'
         AND result IS NOT NULL AND exam_id <> ?`
    )
    .all(USER, stage.id, examId) as { result: string }[];
  const alreadyPassed = otherRows.some((other) => {
    try {
      return (JSON.parse(other.result) as { passed?: unknown }).passed === true;
    } catch {
      return false;
    }
  });
  if (alreadyPassed) return;

  const upsert = db.prepare(
    `INSERT INTO lesson_progress (user_id, lesson_id, completed, skipped, best_score)
     VALUES (?, ?, 1, 1, 0)
     ON CONFLICT(user_id, lesson_id) DO UPDATE SET
       completed = 1,
       skipped = 1,
       best_score = MAX(best_score, excluded.best_score)`
  );
  for (const lesson of stageLessons(stage)) upsert.run(USER, lesson.id);
  addXp(db, EXAM_PASS_XP);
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

/**
 * Create an exam attempt for a section, or resume the unfinished one.
 * Previous attempts feed the sampler so retries get different questions as
 * far as the pool allows.
 */
export function createOrResumeExam(
  db: Db,
  stageId: string,
  now: Date
): ExamCreateResponse {
  const stage = LEARN_PATH.stages.find((s) => s.id === stageId);
  if (!stage) throw new Error(`Unknown stage: ${stageId}`);

  const open = db
    .prepare(
      `SELECT exam_id, questions, outcomes FROM exam_attempts
       WHERE user_id = ? AND stage_id = ? AND status = 'open'
       ORDER BY created_at DESC, rowid DESC LIMIT 1`
    )
    .get(USER, stageId) as
    | { exam_id: string; questions: string; outcomes: string }
    | undefined;
  if (open) {
    const questions = parseQuestions(open.questions);
    const outcomes = parseOutcomes(open.outcomes);
    const answered = outcomes.length;
    const total = questions.length;
    return ExamCreateResponse.parse({
      examId: open.exam_id,
      stageId,
      status: "open",
      answered,
      total,
      mistakes: outcomes.filter((value) => !value).length,
      maxMistakes: examMaxMistakes(total),
      question: questions[answered] ?? null
    });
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

  const pools = stage.topics.map((topic) => ({
    topicId: topic.id,
    exercises: topic.lessons.flatMap((lesson) => lesson.exercises)
  }));
  const selected = sampleExamQuestions(pools, EXAM_QUESTION_COUNT, seenIds);
  const questions = selected.map(toExamQuestion);
  const examId = randomUUID();
  db.prepare(
    `INSERT INTO exam_attempts
       (user_id, exam_id, stage_id, questions, answers, outcomes, status, created_at)
     VALUES (?, ?, ?, ?, '{}', '[]', 'open', ?)`
  ).run(USER, examId, stageId, JSON.stringify(questions), now.toISOString());

  const total = questions.length;
  return ExamCreateResponse.parse({
    examId,
    stageId,
    status: "open",
    answered: 0,
    total,
    mistakes: 0,
    maxMistakes: examMaxMistakes(total),
    question: questions[0] ?? null
  });
}

/** Current exam state for resuming after the app was closed. */
export function getExamState(db: Db, examId: string): GetExamOutcome {
  const row = db
    .prepare(
      `SELECT exam_id, stage_id, questions, outcomes, status, result
       FROM exam_attempts WHERE user_id = ? AND exam_id = ?`
    )
    .get(USER, examId) as
    | {
        exam_id: string;
        stage_id: string;
        questions: string;
        outcomes: string;
        status: string;
        result: string | null;
      }
    | undefined;
  if (!row) return { status: "not_found" };

  const questions = parseQuestions(row.questions);
  const outcomes = parseOutcomes(row.outcomes);
  const answered = outcomes.length;
  const total = questions.length;
  const status = row.status as ExamStatus;
  const result = row.result ? ExamResult.parse(JSON.parse(row.result)) : null;
  return {
    status: "ok",
    state: ExamStateResponse.parse({
      examId: row.exam_id,
      stageId: row.stage_id,
      status,
      answered,
      total,
      mistakes: outcomes.filter((value) => !value).length,
      maxMistakes: examMaxMistakes(total),
      question: status === "open" ? (questions[answered] ?? null) : null,
      result
    })
  };
}

/**
 * Answer the current exam question. Answers are final and accepted once;
 * resubmitting the exact same answer for the just-answered question is
 * idempotent (double tap or network retry) and changes nothing. The mistake
 * past maxMistakes ends the attempt immediately as failed; answering the
 * last question without exceeding it passes, completing the section and
 * awarding XP in the same transaction.
 */
export function answerExamQuestion(
  db: Db,
  examId: string,
  exerciseId: string,
  rawAnswer: unknown,
  now: Date
): SaveExamAnswerOutcome {
  const run = db.transaction((): SaveExamAnswerOutcome => {
    const row = db
      .prepare(
        `SELECT stage_id, questions, answers, outcomes, status, result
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
        }
      | undefined;
    if (!row) return { status: "not_found" };

    const questions = parseQuestions(row.questions);
    const questionIndex = questions.findIndex((question) => question.id === exerciseId);
    if (questionIndex < 0) return { status: "exercise_not_found" };

    const stage = LEARN_PATH.stages.find((s) => s.id === row.stage_id);
    if (!stage) return { status: "not_found" };
    const exercise = stageLessons(stage)
      .flatMap((lesson) => lesson.exercises)
      .find((e) => e.id === exerciseId);
    if (!exercise) return { status: "exercise_not_found" };

    const answer = parseAnswer(exercise, rawAnswer);
    if (!answer) return { status: "invalid_answer" };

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
            result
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
      result = buildResult(stage, questions, newOutcomes, tally.status === "passed");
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
      if (tally.status === "passed") completeStageOnPass(db, stage, examId);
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
        result
      })
    };
  });
  return run();
}
