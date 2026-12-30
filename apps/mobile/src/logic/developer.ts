import type { DeveloperResponse, LessonProgress, PathResponse, StageProgress, TopicProgress } from "@learn/shared";
import { ApiError } from "../api";

export interface Place {
  stageId?: string;
  topicId?: string;
  lessonId?: string;
}

/** What is chosen in the three lists: the first of a list when its choice is not in it. */
export function choosePlace(
  path: PathResponse,
  chosen: Place
): { stage: StageProgress; topic: TopicProgress; lesson: LessonProgress } | null {
  const stage = path.stages.find((item) => item.stageId === chosen.stageId) ?? path.stages[0];
  const topic = stage?.topics.find((item) => item.topicId === chosen.topicId) ?? stage?.topics[0];
  const lesson = topic?.lessons.find((item) => item.lessonId === chosen.lessonId) ?? topic?.lessons[0];
  return stage && topic && lesson ? { stage, topic, lesson } : null;
}

export function showsDeveloper(developer: DeveloperResponse | null): boolean {
  return developer !== null && (developer.available || developer.unlocked);
}

export function developerError(error: unknown): string {
  if (!(error instanceof ApiError)) return "No se pudo conectar con la API.";
  return error.status === 403 ? "Código incorrecto." : `Error de API (${error.status})`;
}
