/**
 * Pure reward rules: levels from total XP, stars by score, celebration plans
 * (phase, topic, section), bounded confetti and streak stages. No I/O so the
 * rules stay testable and the server needs no changes.
 */

export interface LevelDefinition {
  level: number;
  name: string;
  minXp: number;
}

/** Level table derived from total XP; thresholds grow roughly by orbit. */
export const LEVELS: readonly LevelDefinition[] = [
  { level: 1, name: "Aprendiz de órbita", minXp: 0 },
  { level: 2, name: "Explorador lunar", minXp: 100 },
  { level: 3, name: "Piloto de cometa", minXp: 250 },
  { level: 4, name: "Navegante estelar", minXp: 500 },
  { level: 5, name: "Cartógrafo galáctico", minXp: 900 },
  { level: 6, name: "Capitán de nebulosa", minXp: 1500 },
  { level: 7, name: "Maestro de constelaciones", minXp: 2400 },
  { level: 8, name: "Arquitecto cósmico", minXp: 3600 },
  { level: 9, name: "Guardián del universo", minXp: 5200 },
  { level: 10, name: "Leyenda del espacio", minXp: 7400 }
] as const;

export interface LevelInfo {
  level: number;
  name: string;
  minXp: number;
  /** Total XP needed for the next level, or null at the last level. */
  nextXp: number | null;
  nextName: string | null;
  /** XP accumulated inside the current level. */
  xpIntoLevel: number;
  /** XP still missing for the next level, or null at the last level. */
  xpToNext: number | null;
  /** 0..1 progress to the next level; 1 at the last level. */
  progress: number;
  totalXp: number;
  isMax: boolean;
}

export function levelForXp(totalXp: number): LevelInfo {
  const xp = Number.isFinite(totalXp) ? Math.max(0, Math.floor(totalXp)) : 0;
  let index = 0;
  for (let i = 0; i < LEVELS.length; i += 1) {
    if (xp >= LEVELS[i]!.minXp) index = i;
  }
  const current = LEVELS[index]!;
  const next = LEVELS[index + 1] ?? null;
  const isMax = next === null;
  const span = next ? next.minXp - current.minXp : 0;
  const progress = next ? clamp01((xp - current.minXp) / span) : 1;
  return {
    level: current.level,
    name: current.name,
    minXp: current.minXp,
    nextXp: next?.minXp ?? null,
    nextName: next?.name ?? null,
    xpIntoLevel: Math.max(0, xp - current.minXp),
    xpToNext: next ? Math.max(0, next.minXp - xp) : null,
    progress,
    totalXp: xp,
    isMax
  };
}

/** Destination level info when XP crosses one or more thresholds, else null. */
export function levelUp(previousXp: number, newXp: number): LevelInfo | null {
  const before = levelForXp(previousXp);
  const after = levelForXp(newXp);
  if (after.level <= before.level) return null;
  return after;
}

export type StarCount = 0 | 1 | 2 | 3;

/** 3 stars from 90%, 2 from 75%, 1 from the 70% pass line, otherwise none. */
export function starsForScore(correctCount: number, totalExercises: number): StarCount {
  if (totalExercises <= 0) return 0;
  const correct = Math.min(Math.max(correctCount, 0), totalExercises);
  const percent = (correct / totalExercises) * 100;
  if (percent >= 90) return 3;
  if (percent >= 75) return 2;
  if (percent >= 70) return 1;
  return 0;
}

export type CelebrationKind = "phase" | "topic" | "section";

export function celebrationKind(input: {
  topicCompleted?: boolean;
  sectionCompleted?: boolean;
}): CelebrationKind {
  if (input.sectionCompleted) return "section";
  if (input.topicCompleted) return "topic";
  return "phase";
}

export type CelebrationStepId =
  | "planet"
  | "stars"
  | "xp"
  | "streak"
  | "achievement"
  | "unlocked"
  | "actions";

export interface CelebrationStep {
  id: CelebrationStepId;
  start: number;
  end: number;
}

export interface CelebrationInput {
  kind?: CelebrationKind;
  passed: boolean;
  correctCount: number;
  totalExercises: number;
  xpEarned: number;
  streakDays?: number;
  unlocked?: string | null;
}

export interface CelebrationPlan {
  kind: CelebrationKind;
  passed: boolean;
  calm: boolean;
  stars: StarCount;
  xpEarned: number;
  streakDays: number;
  unlocked: string | null;
  steps: CelebrationStep[];
  total: number;
  confetti: number;
}

export const MAX_CONFETTI = 40;

export const CELEBRATION_KIND_MS = {
  phase: { min: 3000, max: 4000 },
  topic: { min: 3600, max: 4200 },
  section: { min: 3800, max: 4600 }
} as const;

/** Step windows in ms; every section ends exactly at the plan total. */
const STEP_WINDOWS: Record<CelebrationKind, readonly [CelebrationStepId, number][]> = {
  phase: [
    ["planet", 700],
    ["stars", 500],
    ["xp", 600],
    ["streak", 500],
    ["unlocked", 500],
    ["actions", 600]
  ],
  topic: [
    ["planet", 800],
    ["stars", 600],
    ["xp", 600],
    ["streak", 500],
    ["achievement", 500],
    ["unlocked", 350],
    ["actions", 450]
  ],
  section: [
    ["planet", 800],
    ["stars", 600],
    ["xp", 600],
    ["streak", 500],
    ["achievement", 700],
    ["unlocked", 350],
    ["actions", 450]
  ]
};

const CONFETTI_BY_KIND: Record<CelebrationKind, number> = {
  phase: 24,
  topic: 32,
  section: 40
};

/** Confetti is bounded and never fires on a failing result. */
export function confettiCount(kind: CelebrationKind, passed: boolean): number {
  if (!passed) return 0;
  return Math.min(CONFETTI_BY_KIND[kind] ?? 0, MAX_CONFETTI);
}

export function buildCelebration(input: CelebrationInput): CelebrationPlan {
  const kind = input.kind ?? "phase";
  const passed = input.passed;
  const xpEarned = Math.max(0, Math.floor(input.xpEarned));
  const streakDays = Math.max(0, Math.floor(input.streakDays ?? 0));

  if (!passed) {
    return {
      kind,
      passed: false,
      calm: true,
      stars: 0,
      xpEarned,
      streakDays,
      unlocked: null,
      steps: [{ id: "actions", start: 0, end: 0 }],
      total: 0,
      confetti: 0
    };
  }

  let cursor = 0;
  const steps: CelebrationStep[] = STEP_WINDOWS[kind].map(([id, duration]) => {
    const step: CelebrationStep = { id, start: cursor, end: cursor + duration };
    cursor += duration;
    return step;
  });

  return {
    kind,
    passed: true,
    calm: false,
    stars: starsForScore(input.correctCount, input.totalExercises),
    xpEarned,
    streakDays,
    unlocked: input.unlocked ?? null,
    steps,
    total: cursor,
    confetti: confettiCount(kind, true)
  };
}

export interface CelebrationState {
  stepIndex: number;
  elapsed: number;
  done: boolean;
  visible: CelebrationStepId[];
}

/** Current step window for an elapsed time; skipping jumps to the final state. */
export function celebrationAt(
  plan: CelebrationPlan,
  elapsed: number,
  skipped = false
): CelebrationState {
  const ids = plan.steps.map((step) => step.id);
  if (plan.steps.length === 0) {
    return { stepIndex: 0, elapsed: plan.total, done: true, visible: [] };
  }
  if (skipped || elapsed >= plan.total) {
    return {
      stepIndex: plan.steps.length - 1,
      elapsed: plan.total,
      done: true,
      visible: ids
    };
  }
  const clamped = Math.max(0, Math.min(elapsed, plan.total));
  let index = plan.steps.length - 1;
  for (let i = 0; i < plan.steps.length; i += 1) {
    const step = plan.steps[i]!;
    if (clamped < step.end) {
      index = i;
      break;
    }
  }
  return {
    stepIndex: index,
    elapsed: clamped,
    done: false,
    visible: ids.slice(0, index + 1)
  };
}

/** Honest XP copy: no invented XP when a replay earned nothing. */
export function celebrationXpText(xpEarned: number): string {
  if (!Number.isFinite(xpEarned) || xpEarned <= 0) return "Sin XP nueva esta vez";
  return `+${Math.floor(xpEarned)} XP`;
}

export interface StreakStageInfo {
  /** 0 = no streak, 1..5 grow at 3, 7, 14 and 30 days. */
  stage: number;
  /** 0..1 flame growth factor. */
  growth: number;
  /** Next day count where the flame grows again, or null at the top. */
  nextAt: number | null;
  label: string;
}

const STREAK_THRESHOLDS = [3, 7, 14, 30] as const;
const STREAK_GROWTH = [0, 0.45, 0.6, 0.75, 0.9, 1] as const;

export function streakStage(days: number): StreakStageInfo {
  const safe = Number.isFinite(days) ? Math.max(0, Math.floor(days)) : 0;
  let stage = 0;
  if (safe >= 30) stage = 5;
  else if (safe >= 14) stage = 4;
  else if (safe >= 7) stage = 3;
  else if (safe >= 3) stage = 2;
  else if (safe >= 1) stage = 1;

  const nextAt = STREAK_THRESHOLDS.find((threshold) => threshold > safe) ?? null;
  return {
    stage,
    growth: STREAK_GROWTH[stage] ?? 0,
    nextAt,
    label:
      safe <= 0
        ? "Sin racha todavía"
        : `${safe} ${safe === 1 ? "día" : "días"} de racha`
  };
}

/** Neutral streak copy: losing the streak is never framed as failure. */
export function streakMessage(days: number): string {
  const safe = Number.isFinite(days) ? Math.max(0, Math.floor(days)) : 0;
  if (safe <= 0) return "Sin racha: cuando quieras, arrancamos.";
  return `${safe} ${safe === 1 ? "día" : "días"} de racha`;
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}
