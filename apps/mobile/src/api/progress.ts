import type {
  Answer,
  ExamQuestion,
  ExamResult,
  ExamScope,
  ExamStatus
} from "@learn/shared";

/**
 * The whole progress of the learner in one versioned document. It lives in
 * localStorage under `learn.progress.v1`; a damaged document starts empty.
 */
export const PROGRESS_KEY = "learn.progress.v1";
export const PROGRESS_VERSION = 1;

export interface ExerciseAttempts {
  /** How many times the exercise was answered. */
  attempts: number;
  /** How many of those answers were right. */
  correct: number;
}

export interface LessonRecord {
  /** Attempt counters per exercise, keyed by exercise id. */
  attempts: Record<string, ExerciseAttempts>;
  /** XP earned since the run began; reported once when it completes. */
  runXp: number;
  bestScore: number;
  completed: boolean;
  completedAt?: string;
  skipped: boolean;
}

export interface ConceptRecord {
  level: number;
  dueAt: string;
}

export interface ExamRecord {
  examId: string;
  stageId: string;
  questions: ExamQuestion[];
  answers: Record<string, Answer>;
  outcomes: boolean[];
  status: ExamStatus;
  result: ExamResult | null;
  scope: ExamScope;
  topicIds: string[];
  createdAt: string;
  finishedAt?: string;
}

export interface ProjectRecord {
  code: string;
  completed: boolean;
  medalAt?: string;
}

export interface ProgressDoc {
  version: number;
  xp: number;
  streak: { lastDay: string | null; days: number };
  lessons: Record<string, LessonRecord>;
  concepts: Record<string, ConceptRecord>;
  exams: { active: ExamRecord[]; past: ExamRecord[] };
  projects: Record<string, ProjectRecord>;
  material: "bundled";
  /** Stages, topics, phases and projects already opened; new material never closes them. */
  opened: string[];
}

export function emptyProgress(): ProgressDoc {
  return {
    version: PROGRESS_VERSION,
    xp: 0,
    streak: { lastDay: null, days: 0 },
    lessons: {},
    concepts: {},
    exams: { active: [], past: [] },
    projects: {},
    material: "bundled",
    opened: []
  };
}

type Json = Record<string, unknown>;

const isRecord = (value: unknown): value is Json =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const int = (value: unknown, fallback = 0): number =>
  typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.floor(value) : fallback;

const text = (value: unknown, fallback = ""): string =>
  typeof value === "string" ? value : fallback;

const optionalText = (value: unknown): string | undefined =>
  typeof value === "string" ? value : undefined;

function boolean(value: unknown): boolean {
  return value === true;
}

function parseLesson(raw: unknown): LessonRecord | null {
  if (!isRecord(raw)) return null;
  const attempts: Record<string, ExerciseAttempts> = {};
  if (isRecord(raw.attempts)) {
    for (const [exerciseId, value] of Object.entries(raw.attempts)) {
      if (!isRecord(value)) continue;
      attempts[exerciseId] = { attempts: int(value.attempts), correct: int(value.correct) };
    }
  }
  const completedAt = optionalText(raw.completedAt);
  return {
    attempts,
    runXp: int(raw.runXp),
    bestScore: int(raw.bestScore),
    completed: boolean(raw.completed),
    ...(completedAt !== undefined && { completedAt }),
    skipped: boolean(raw.skipped)
  };
}

function parseConcept(raw: unknown): ConceptRecord | null {
  if (!isRecord(raw)) return null;
  if (typeof raw.dueAt !== "string") return null;
  return { level: int(raw.level), dueAt: raw.dueAt };
}

function parseQuestion(raw: unknown): ExamQuestion | null {
  if (!isRecord(raw)) return null;
  if (typeof raw.id !== "string" || typeof raw.kind !== "string") return null;
  return raw as unknown as ExamQuestion;
}

function parseAnswerRecord(raw: unknown): Record<string, Answer> {
  const answers: Record<string, Answer> = {};
  if (!isRecord(raw)) return answers;
  for (const [id, value] of Object.entries(raw)) {
    if (isRecord(value) && typeof value.kind === "string") answers[id] = value as unknown as Answer;
  }
  return answers;
}

function parseExam(raw: unknown): ExamRecord | null {
  if (!isRecord(raw)) return null;
  if (typeof raw.examId !== "string" || typeof raw.stageId !== "string") return null;
  if (!Array.isArray(raw.questions)) return null;
  const questions = raw.questions.flatMap((question) => parseQuestion(question) ?? []);
  if (questions.length !== raw.questions.length) return null;
  const status = raw.status === "passed" || raw.status === "failed" ? raw.status : "open";
  const scope: ExamScope = raw.scope === "topics" ? "topics" : "section";
  const outcomes = Array.isArray(raw.outcomes)
    ? raw.outcomes.map((value) => value === true)
    : [];
  const topicIds = Array.isArray(raw.topicIds)
    ? raw.topicIds.filter((value): value is string => typeof value === "string")
    : [];
  const result = isRecord(raw.result) ? (raw.result as unknown as ExamResult | null) : null;
  const finishedAt = optionalText(raw.finishedAt);
  return {
    examId: raw.examId,
    stageId: raw.stageId,
    questions,
    answers: parseAnswerRecord(raw.answers),
    outcomes,
    status,
    result: status === "open" ? null : result,
    scope,
    topicIds,
    createdAt: text(raw.createdAt, new Date(0).toISOString()),
    ...(finishedAt !== undefined && { finishedAt })
  };
}

function parseProject(raw: unknown): ProjectRecord | null {
  if (!isRecord(raw)) return null;
  const medalAt = optionalText(raw.medalAt);
  return {
    code: text(raw.code),
    completed: boolean(raw.completed),
    ...(medalAt !== undefined && { medalAt })
  };
}

function sanitize(raw: Json): ProgressDoc {
  const doc = emptyProgress();
  doc.xp = int(raw.xp);
  if (isRecord(raw.streak)) {
    doc.streak = {
      lastDay: typeof raw.streak.lastDay === "string" ? raw.streak.lastDay : null,
      days: int(raw.streak.days)
    };
  }
  if (isRecord(raw.lessons)) {
    for (const [lessonId, value] of Object.entries(raw.lessons)) {
      const lesson = parseLesson(value);
      if (lesson) doc.lessons[lessonId] = lesson;
    }
  }
  if (isRecord(raw.concepts)) {
    for (const [concept, value] of Object.entries(raw.concepts)) {
      const record = parseConcept(value);
      if (record) doc.concepts[concept] = record;
    }
  }
  if (isRecord(raw.exams)) {
    if (Array.isArray(raw.exams.active)) {
      doc.exams.active = raw.exams.active.flatMap((value) => parseExam(value) ?? []);
    }
    if (Array.isArray(raw.exams.past)) {
      doc.exams.past = raw.exams.past.flatMap((value) => parseExam(value) ?? []);
    }
  }
  if (isRecord(raw.projects)) {
    for (const [projectId, value] of Object.entries(raw.projects)) {
      const project = parseProject(value);
      if (project) doc.projects[projectId] = project;
    }
  }
  if (Array.isArray(raw.opened)) {
    doc.opened = raw.opened.filter((value): value is string => typeof value === "string");
  }
  return doc;
}

/**
 * Migration hook: each future version adds a step that turns a document of the
 * previous version into the next one. An unknown version starts empty.
 */
const MIGRATIONS: Record<number, (doc: Json) => Json> = {};

export function migrateProgress(value: unknown): ProgressDoc {
  if (!isRecord(value)) return emptyProgress();
  if (typeof value.version !== "number" || !Number.isInteger(value.version)) {
    return emptyProgress();
  }
  if (value.version < 0 || value.version > PROGRESS_VERSION) return emptyProgress();
  let doc = value;
  let version = value.version;
  while (version < PROGRESS_VERSION) {
    const migrate = MIGRATIONS[version];
    if (!migrate) return emptyProgress();
    doc = migrate(doc);
    version += 1;
  }
  return sanitize(doc);
}

/** Reads a stored document; a parse or migrate failure starts empty. */
export function parseProgress(raw: string | null): ProgressDoc {
  if (raw === null) return emptyProgress();
  try {
    return migrateProgress(JSON.parse(raw) as unknown);
  } catch {
    return emptyProgress();
  }
}
