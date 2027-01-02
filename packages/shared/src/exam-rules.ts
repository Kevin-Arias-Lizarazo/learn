import { stageLessons, type Answer, type Exercise } from "./content-schema.js";
import type { MaterialStage } from "./material.js";
import { EXAM_QUESTION_COUNT } from "./progression.js";
import { ExamQuestion } from "./protocol.js";
import type {
  ExamCoveredTopic,
  ExamResult,
  ExamScope,
  ExamTopicResult
} from "./protocol.js";
import { stripExercise } from "./grading.js";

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

/** Stable serialization used to compare stored and incoming values. */
export function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>).sort(([a], [b]) =>
      a.localeCompare(b)
    );
    return `{${entries.map(([key, nested]) => `${JSON.stringify(key)}:${canonical(nested)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

export function answersEqual(stored: unknown, incoming: unknown): boolean {
  return stored !== undefined && canonical(stored) === canonical(incoming);
}

/** Partial exam metadata; absent for full section exams. */
export function examRangeMeta(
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

export function buildExamResult(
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
    ...examRangeMeta(stage, scope, topicIds)
  };
}

export interface ExamRange {
  scope: ExamScope;
  topicIds: string[];
  targetQuestionCount: number;
  throughTopicId?: string | null;
}

export function sameExamRange(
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

/** What an answer depends on: everything except the wording and the shuffle. */
export function answerable(question: ExamQuestion): string {
  const { prompt: _prompt, ...rest } = question;
  return canonical("steps" in rest ? { ...rest, steps: [...rest.steps].sort() } : rest);
}

/** Answers stored by question id. */
export type ExamAnswers = Record<string, Answer>;

/** Exam questions the stage still has, by answerable form. */
export function stageAnswerable(stage: MaterialStage | undefined): Set<string> {
  return new Set(
    (stage ? stageLessons(stage) : []).flatMap((lesson) =>
      lesson.exercises.map((exercise) => answerable(toExamQuestion(exercise)))
    )
  );
}
