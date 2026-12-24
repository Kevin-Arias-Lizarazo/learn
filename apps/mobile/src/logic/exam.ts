import type {
  ExamResult,
  ExamStatus,
  ExamTopicResult,
  StageProgress
} from "@learn/shared";

/** Storage key for the attempt the learner is currently inside. */
export const ACTIVE_EXAM_KEY = "learn.exam.active";

export function openExamKey(stageId: string): string {
  return `learn.exam.open.${stageId}`;
}

export interface ActiveExam {
  examId: string;
  stageId: string;
}

export function serializeActiveExam(value: ActiveExam): string {
  return JSON.stringify({ examId: value.examId, stageId: value.stageId });
}

export function parseActiveExam(raw: string | null | undefined): ActiveExam | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return null;
    const record = parsed as Record<string, unknown>;
    if (typeof record.examId !== "string" || typeof record.stageId !== "string") {
      return null;
    }
    return { examId: record.examId, stageId: record.stageId };
  } catch {
    return null;
  }
}

/** Plain-language rules for the exam intro with real numbers from the API. */
export function examRulesText(input: {
  questionCount: number;
  maxMistakes: number;
}): string[] {
  const nextMistake = input.maxMistakes + 1;
  return [
    `${input.questionCount} preguntas, una por vez.`,
    `Se permiten ${input.maxMistakes} faltas: la falta ${nextMistake} termina el examen al instante.`,
    "Sin ayudas: no hay teoría, pistas ni explicaciones.",
    "No se puede volver atrás ni cambiar una respuesta.",
    "Si salís, el intento queda abierto y lo continuás después."
  ];
}

export function examActionLabel(openAttempt: boolean): string {
  return openAttempt ? "Continuar examen" : "Empezar examen";
}

export function examQuestionLabel(input: {
  answered: number;
  total: number;
  showingReaction: boolean;
}): string {
  const raw = input.showingReaction ? input.answered : input.answered + 1;
  const safeTotal = Math.max(input.total, 1);
  const number = Math.min(Math.max(raw, 1), safeTotal);
  return `Pregunta ${number} de ${input.total}`;
}

export function mistakeCounterText(input: {
  mistakes: number;
  maxMistakes: number;
}): string {
  return `Faltas ${input.mistakes} de ${input.maxMistakes}`;
}

export type MistakeTone = "calm" | "near" | "critical";

export function mistakeTone(input: {
  mistakes: number;
  maxMistakes: number;
}): MistakeTone {
  if (input.maxMistakes <= 0) return "calm";
  const remaining = input.maxMistakes - input.mistakes;
  if (remaining <= 0) return "critical";
  if (remaining <= 2) return "near";
  return "calm";
}

export function mistakeWarning(input: {
  mistakes: number;
  maxMistakes: number;
}): string | null {
  if (input.maxMistakes <= 0) return null;
  const remaining = input.maxMistakes - input.mistakes;
  if (remaining <= 0) {
    return "Llegaste al límite: la próxima falla termina el examen.";
  }
  if (remaining === 1) {
    return "Te queda 1 falta: la próxima falla termina el examen.";
  }
  if (remaining <= 2) {
    return `Te quedan ${remaining} faltas: respondé con calma.`;
  }
  return null;
}

export function answerReactionTitle(correct: boolean): string {
  return correct ? "¡Correcto!" : "Casi";
}

export function afterAnswerPhase(status: ExamStatus): "reaction" | "result" {
  return status === "open" ? "reaction" : "result";
}

/** Weakest topic with at least one answer; ties favor fewer correct then order. */
export function weakestTopic(
  topics: readonly ExamTopicResult[]
): ExamTopicResult | null {
  if (topics.length === 0) return null;
  const answered = topics.filter((topic) => topic.answered > 0);
  const pool = answered.length > 0 ? answered : topics;
  let best = pool[0]!;
  for (const topic of pool) {
    const ratio = topic.answered > 0 ? topic.correct / topic.answered : 0;
    const bestRatio = best.answered > 0 ? best.correct / best.answered : 0;
    if (ratio < bestRatio - 1e-9) {
      best = topic;
    } else if (Math.abs(ratio - bestRatio) <= 1e-9 && topic.correct < best.correct) {
      best = topic;
    }
  }
  return best;
}

export function practiceTopicLabel(topic: ExamTopicResult): string {
  return `Practicar ${topic.title}`;
}

/**
 * Sections that become unlocked when `passedStageId` is complete.
 * Only direct dependents whose every dependency is complete count.
 */
export function sectionsUnlockedByPassing(
  stages: readonly StageProgress[],
  passedStageId: string
): string[] {
  const isComplete = (stage: StageProgress): boolean => {
    if (stage.stageId === passedStageId) return true;
    return stage.totalLessons > 0 && stage.completedLessons >= stage.totalLessons;
  };
  const byId = new Map(stages.map((stage) => [stage.stageId, stage]));
  const unlocked: string[] = [];
  for (const stage of stages) {
    if (stage.stageId === passedStageId) continue;
    if (!stage.dependsOn.includes(passedStageId)) continue;
    const ready = stage.dependsOn.every((dependencyId) => {
      const dependency = byId.get(dependencyId);
      if (!dependency) return false;
      return isComplete(dependency);
    });
    if (ready) unlocked.push(stage.title);
  }
  return unlocked;
}

export function resultPercent(result: ExamResult): number {
  return Math.max(0, Math.min(100, result.percent));
}
