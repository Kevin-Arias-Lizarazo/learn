import type { DeveloperResponse, LessonProgress, PathResponse, StageProgress, TopicProgress } from "@learn/shared";
import { ApiError } from "../api";

export interface Place {
  stageId?: string;
  topicId?: string;
  /** A level, or `SECTION_END`. */
  lessonId?: string;
}

/** After every level of the section. */
export const SECTION_END = "#section-end";

/** The levels of a topic and, after them, the end of its section. */
export const levelOptions = (topic: TopicProgress): { id: string; title: string }[] => [
  ...topic.lessons.map((lesson, i) => ({ id: lesson.lessonId, title: `${i + 1}. ${lesson.title}` })),
  { id: SECTION_END, title: "Sección terminada" }
];

/** What is chosen in the three lists: the first of a list when its choice is not in it. */
export function choosePlace(
  path: PathResponse,
  chosen: Place
): { stage: StageProgress; topic: TopicProgress; lesson: LessonProgress; level: string } | null {
  const stage = path.stages.find((item) => item.stageId === chosen.stageId) ?? path.stages[0];
  const topic = stage?.topics.find((item) => item.topicId === chosen.topicId) ?? stage?.topics[0];
  const lesson = topic?.lessons.find((item) => item.lessonId === chosen.lessonId) ?? topic?.lessons[0];
  if (!stage || !topic || !lesson) return null;
  return { stage, topic, lesson, level: chosen.lessonId === SECTION_END ? SECTION_END : lesson.lessonId };
}

export function showsDeveloper(developer: DeveloperResponse | null): boolean {
  return developer !== null && (developer.available || developer.unlocked);
}

export function developerError(error: unknown): string {
  if (!(error instanceof ApiError)) return "No se pudo conectar con la API.";
  return error.status === 403 ? "Código incorrecto." : `Error de API (${error.status})`;
}
