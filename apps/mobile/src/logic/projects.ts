import type { ProjectCheckResponse, ProjectSummary } from "@learn/shared";
import { ApiError } from "../api";
import { isProgramReady, PROGRAM_TOO_LONG } from "./completeness";

/** The open projects that were on the list the last time it was opened. */
export const PROJECTS_SEEN_KEY = "learn.projects.seen";

/** "2 de 7 resueltos"; nothing when the material has no projects. */
export function solvedCount(projects: readonly ProjectSummary[]): string | undefined {
  if (projects.length === 0) return undefined;
  const solved = projects.filter((project) => project.completed).length;
  return `${solved} de ${projects.length} ${projects.length === 1 ? "resuelto" : "resueltos"}`;
}

export interface ProjectState {
  kind: "locked" | "new" | "started" | "solved";
  label: string;
}

export function projectState({ unlocked, started, completed, stageTitle }: ProjectSummary): ProjectState {
  if (completed) return { kind: "solved", label: "Resuelto" };
  if (!unlocked) return { kind: "locked", label: `Se abre al terminar ${stageTitle}` };
  return started ? { kind: "started", label: "Empezado" } : { kind: "new", label: "Por empezar" };
}

/** Sections with their projects, in the order they arrive. */
export function projectSections(
  projects: readonly ProjectSummary[]
): { id: string; title: string; projects: ProjectSummary[] }[] {
  return [...new Set(projects.map((project) => project.stageId))].map((id) => {
    const own = projects.filter((project) => project.stageId === id);
    return { id, title: own[0]!.stageTitle, projects: own };
  });
}

/** What is stored when the list is opened. */
export const openedProjects = (projects: readonly ProjectSummary[]) =>
  JSON.stringify(projects.filter((project) => project.unlocked).map((project) => project.id));

/** Whether a project opened since the list was opened, and was not started. */
export function hasNewProjects(projects: readonly ProjectSummary[], stored: string | null): boolean {
  let seen: unknown;
  try {
    seen = JSON.parse(stored ?? "[]");
  } catch {
    // As if the list had never been opened.
  }
  const ids: unknown[] = Array.isArray(seen) ? seen : [];
  return projects.some((project) => project.unlocked && !project.started && !ids.includes(project.id));
}

export function resultTitle({ correct, passed, total }: Pick<ProjectCheckResponse, "correct" | "passed" | "total">): string {
  if (correct) return `Pasaron las ${total} pruebas`;
  return `${passed === 1 ? "Pasó" : "Pasaron"} ${passed} de ${total} pruebas`;
}

/** What is missing to deliver, if anything. */
export function deliveryHint(code: string): string | undefined {
  if (isProgramReady(code)) return undefined;
  return code.trim() === "" ? "Escribí el programa para entregarlo." : PROGRAM_TOO_LONG;
}

export function projectError(error: unknown): string {
  if (error instanceof ApiError && error.status === 403) return "Este proyecto está bloqueado: se abre al terminar su sección.";
  if (error instanceof ApiError && error.status === 404) return "Este proyecto no existe.";
  return "No se pudo cargar. Revisá la conexión y probá de nuevo.";
}
