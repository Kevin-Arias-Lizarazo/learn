import type {
  LessonProgress,
  PathResponse,
  StageProgress,
  TopicProgress
} from "@learn/shared";

/** Persisted last section selection key. */
export const LAST_STAGE_KEY = "learn.section.last";

export type TopicState = "locked" | "available" | "current" | "complete";
export type PhaseState = "locked" | "available" | "current" | "complete";

export function progressPercent(completed: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((Math.max(0, completed) / total) * 100);
}

export function topicProgress(topic: TopicProgress): {
  completed: number;
  total: number;
  percent: number;
} {
  return {
    completed: topic.completedLessons,
    total: topic.totalLessons,
    percent: progressPercent(topic.completedLessons, topic.totalLessons)
  };
}

/** Topic states along the section path, in order. */
export function topicStates(stage: StageProgress): TopicState[] {
  let currentTaken = false;
  return stage.topics.map((topic) => {
    if (!stage.unlocked || !topic.unlocked) return "locked";
    if (topic.completed) return "complete";
    if (!currentTaken) {
      currentTaken = true;
      return "current";
    }
    return "available";
  });
}

export function nextPhaseLabel(topic: TopicProgress): string {
  const total = topic.lessons.length;
  if (total === 0) return "Sin fases";
  if (topic.completed) return "Tema completo";
  const target =
    topic.lessons.find((lesson) => lesson.unlocked && !lesson.completed) ??
    topic.lessons.find((lesson) => !lesson.completed);
  if (!target) return "Tema completo";
  const index = topic.lessons.indexOf(target);
  return `Fase ${index + 1} de ${total}: ${target.title}`;
}

export function sectionProgressLabel(stage: StageProgress): string {
  return `${stage.completedLessons} de ${stage.totalLessons} fases · ${progressPercent(
    stage.completedLessons,
    stage.totalLessons
  )}%`;
}

export function scrollTargetTopicIndex(stage: StageProgress): number {
  if (stage.topics.length === 0) return 0;
  const current = stage.topics.findIndex((topic) => topic.unlocked && !topic.completed);
  if (current >= 0) return current;
  for (let i = stage.topics.length - 1; i >= 0; i -= 1) {
    if (stage.topics[i]!.unlocked) return i;
  }
  return 0;
}

export function lockedTopicReason(stage: StageProgress, topicIndex: number): string {
  if (topicIndex <= 0) {
    return "Completá la sección anterior para desbloquear este tema.";
  }
  const previous = stage.topics[topicIndex - 1];
  if (!previous) {
    return "Completá la sección anterior para desbloquear este tema.";
  }
  return `Completá el tema «${previous.title}» para desbloquear este tema.`;
}

export function lockedPhaseReason(topic: TopicProgress, phaseIndex: number): string {
  if (phaseIndex <= 0) {
    return "Completá el tema anterior para desbloquear esta fase.";
  }
  const previous = topic.lessons[phaseIndex - 1];
  if (!previous) {
    return "Completá el tema anterior para desbloquear esta fase.";
  }
  return `Completá la fase «${previous.title}» para desbloquear esta fase.`;
}

export function phaseStates(topic: TopicProgress, topicState: TopicState): PhaseState[] {
  const firstIncomplete = topic.lessons.findIndex(
    (lesson) => lesson.unlocked && !lesson.completed
  );
  return topic.lessons.map((lesson, index) => {
    if (lesson.completed) return "complete";
    if (!lesson.unlocked || topicState === "locked") return "locked";
    if (topicState === "current" && index === firstIncomplete) return "current";
    return "available";
  });
}

export function phaseStateLabel(state: PhaseState): string {
  switch (state) {
    case "complete":
      return "Completada";
    case "current":
      return "Actual";
    case "available":
      return "Disponible";
    case "locked":
      return "Bloqueada";
  }
}

export function topicActionLabel(topic: TopicProgress): string {
  if (topic.completed) return "Repasar";
  const target =
    topic.lessons.find((lesson) => lesson.unlocked && !lesson.completed) ??
    topic.lessons.find((lesson) => !lesson.completed);
  if (!target) return "Repasar";
  if (topic.completedLessons > 0 || target.bestScore > 0) return "Continuar";
  return "Empezar";
}

/** Target phase for the topic main action: first unlocked incomplete, else first incomplete, else first. */
export function topicActionTarget(topic: TopicProgress): LessonProgress | null {
  return (
    topic.lessons.find((lesson) => lesson.unlocked && !lesson.completed) ??
    topic.lessons.find((lesson) => !lesson.completed) ??
    topic.lessons[0] ??
    null
  );
}

/** Pick the remembered section when valid and unlocked, else the first unlocked one. */
export function resolveStageSelection(
  stages: readonly StageProgress[],
  rememberedId: string | null
): string | null {
  if (stages.length === 0) return null;
  if (rememberedId) {
    const remembered = stages.find((stage) => stage.stageId === rememberedId);
    if (remembered && remembered.unlocked) return remembered.stageId;
  }
  const unlocked = stages.find((stage) => stage.unlocked);
  return (unlocked ?? stages[0]!).stageId;
}

export type SidebarEntry =
  | {
      kind: "stage";
      id: string;
      title: string;
      description: string;
      unlocked: boolean;
      completed: boolean;
      progressLabel: string;
      percent: number;
      state: "active" | "locked" | "complete";
    }
  | {
      kind: "planned";
      id: string;
      title: string;
      description: string;
      label: "Próximamente";
      state: "planned";
    };

export function buildSidebar(path: PathResponse): SidebarEntry[] {
  const stages: SidebarEntry[] = path.stages.map((stage) => {
    const total = stage.totalLessons;
    const completed = stage.completedLessons;
    const done = total > 0 && completed >= total;
    return {
      kind: "stage",
      id: stage.stageId,
      title: stage.title,
      description: stage.description,
      unlocked: stage.unlocked,
      completed: done,
      progressLabel: `${completed}/${total} fases`,
      percent: progressPercent(completed, total),
      state: done ? "complete" : stage.unlocked ? "active" : "locked"
    };
  });
  const planned: SidebarEntry[] = path.planned.map((item) => ({
    kind: "planned",
    id: item.id,
    title: item.title,
    description: item.description,
    label: "Próximamente",
    state: "planned"
  }));
  return [...stages, ...planned];
}

export interface RoadmapEntry {
  id: string;
  title: string;
  description: string;
  status: "available" | "locked" | "complete" | "planned";
  unlockText: string;
}

export function buildRoadmap(path: PathResponse): RoadmapEntry[] {
  const titles = new Map<string, string>();
  for (const stage of path.stages) titles.set(stage.stageId, stage.title);
  for (const item of path.planned) titles.set(item.id, item.title);

  const unlockTextFor = (dependsOn: readonly string[]): string => {
    if (dependsOn.length === 0) return "Se abre desde el inicio";
    const names = dependsOn.map((id) => titles.get(id) ?? id);
    return `Se desbloquea al completar ${names.join(" y ")}`;
  };

  const stages: RoadmapEntry[] = path.stages.map((stage) => ({
    id: stage.stageId,
    title: stage.title,
    description: stage.description,
    status:
      stage.totalLessons > 0 && stage.completedLessons >= stage.totalLessons
        ? "complete"
        : stage.unlocked
          ? "available"
          : "locked",
    unlockText: unlockTextFor(stage.dependsOn)
  }));
  const planned: RoadmapEntry[] = path.planned.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    status: "planned",
    unlockText: unlockTextFor(item.dependsOn)
  }));
  return [...stages, ...planned];
}

export interface LessonLocation {
  stageId: string;
  stageTitle: string;
  topicId: string;
  topicTitle: string;
  topicIndex: number;
  phaseIndex: number;
  phaseCount: number;
  lessonTitle: string;
}

export function locateLesson(path: PathResponse, lessonId: string): LessonLocation | null {
  for (const stage of path.stages) {
    for (let topicIndex = 0; topicIndex < stage.topics.length; topicIndex += 1) {
      const topic = stage.topics[topicIndex]!;
      for (let phaseIndex = 0; phaseIndex < topic.lessons.length; phaseIndex += 1) {
        const lesson = topic.lessons[phaseIndex]!;
        if (lesson.lessonId === lessonId) {
          return {
            stageId: stage.stageId,
            stageTitle: stage.title,
            topicId: topic.topicId,
            topicTitle: topic.title,
            topicIndex,
            phaseIndex,
            phaseCount: topic.lessons.length,
            lessonTitle: lesson.title
          };
        }
      }
    }
  }
  return null;
}

export type TopicExamSkip =
  | {
      kind: "this";
      label: "Saltar este tema con un examen";
      throughTopicId: string;
    }
  | {
      kind: "through";
      label: "Saltar hasta acá con un examen";
      throughTopicId: string;
    };

/**
 * Exam skip offered from a topic sheet. The current topic can skip itself;
 * a locked topic can skip the topics before it (through the previous topic)
 * and stays open to play. Complete topics offer neither.
 */
export function topicExamSkip(
  stage: StageProgress,
  topic: TopicProgress,
  state: TopicState
): TopicExamSkip | null {
  if (!stage.unlocked) return null;
  if (state === "complete" || state === "available") return null;
  if (state === "current") {
    return {
      kind: "this",
      label: "Saltar este tema con un examen",
      throughTopicId: topic.topicId
    };
  }
  const index = stage.topics.findIndex((item) => item.topicId === topic.topicId);
  if (index <= 0) return null;
  const previous = stage.topics[index - 1]!;
  return {
    kind: "through",
    label: "Saltar hasta acá con un examen",
    throughTopicId: previous.topicId
  };
}
