export type LessonPhase = "theory" | "exercise" | "done";

export interface LessonProgressInput {
  /** Number of theory cards; 0 means the single fallback summary step. */
  cardCount: number;
  exerciseCount: number;
  phase: LessonPhase;
  cardIndex?: number;
  exerciseIndex?: number;
}

export interface LessonProgress {
  totalSteps: number;
  /** 1-based current step, clamped to [1, totalSteps]. */
  currentStep: number;
  /** 0..1 fill fraction. */
  fraction: number;
  /** 0..100 rounded percentage for accessibility values. */
  percent: number;
  label: string;
}

export function theoryStepCount(cards: readonly unknown[] | undefined): number {
  return cards && cards.length > 0 ? cards.length : 1;
}

export function lessonProgress(input: LessonProgressInput): LessonProgress {
  const theorySteps = input.cardCount > 0 ? input.cardCount : 1;
  const exerciseSteps = Math.max(0, input.exerciseCount);
  const totalSteps = Math.max(1, theorySteps + exerciseSteps);

  let step = 1;
  if (input.phase === "done") {
    step = totalSteps;
  } else if (input.phase === "theory") {
    step = clamp((input.cardIndex ?? 0) + 1, 1, theorySteps);
  } else {
    const exerciseIndex = clamp(input.exerciseIndex ?? 0, 0, Math.max(0, exerciseSteps - 1));
    step = clamp(theorySteps + exerciseIndex + 1, 1, totalSteps);
  }

  const fraction = step / totalSteps;
  return {
    totalSteps,
    currentStep: step,
    fraction,
    percent: Math.round(fraction * 100),
    label: `Paso ${step} de ${totalSteps}`
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
