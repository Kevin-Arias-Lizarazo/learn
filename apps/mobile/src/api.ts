/**
 * API client: typed fetch wrapper over the mobile-API protocol.
 * Base URL comes from the environment so the same app talks to a local
 * dev server (device uses the LAN IP, web uses localhost).
 */
import {
  PathResponse,
  LessonResponse,
  AttemptResponse,
  CompleteLessonResponse,
  CompleteLessonRequest,
  ReviewResponse,
  ReviewAttemptRequest,
  ReviewAttemptResponse,
  RunResponse,
  ProjectsResponse,
  ProjectResponse,
  ProjectCheckResponse,
  ExamCreateResponse,
  ExamStateResponse,
  ExamAnswerResponse,
  MaterialResponse,
  DeveloperResponse
} from "@learn/shared";

export const API_BASE_URL: string =
  process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly data?: unknown
  ) {
    super(message);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "content-type": "application/json" },
    ...init
  });
  if (!res.ok) {
    let data: unknown;
    try {
      data = await res.json();
    } catch {
      data = undefined;
    }
    const apiMessage =
      data && typeof data === "object" && typeof (data as { error?: unknown }).error === "string"
        ? (data as { error: string }).error
        : `API ${res.status} on ${path}`;
    throw new ApiError(res.status, apiMessage, data);
  }
  return (await res.json()) as T;
}

/** The window of Windows that the API of this computer can open. */
export interface NativeWindowStatus {
  available: boolean;
  open: boolean;
  /** What stopped the program, with its line, or the window. */
  error?: { message: string; line?: number };
  output: string[];
}

export const api = {
  getPath: () => request<PathResponse>("/path"),
  getMaterial: () => request<MaterialResponse>("/material"),
  applyMaterial: () => request<MaterialResponse>("/material/apply", { method: "POST", body: "{}" }),
  /** While it is locked, every call makes a new text to sign and spends the previous one. */
  getDeveloper: () => request<DeveloperResponse>("/developer"),
  unlockDeveloper: (code: string) =>
    request<DeveloperResponse>("/developer/unlock", { method: "POST", body: JSON.stringify({ code }) }),
  goToLevel: (lessonId: string) =>
    request<DeveloperResponse>("/developer/go", { method: "POST", body: JSON.stringify({ lessonId }) }),
  goToSectionEnd: (stageId: string) =>
    request<DeveloperResponse>("/developer/go", { method: "POST", body: JSON.stringify({ stageId }) }),
  setTestProgress: (testing: boolean) =>
    request<DeveloperResponse>("/developer/progress", { method: "POST", body: JSON.stringify({ testing }) }),
  getLesson: (lessonId: string) => request<LessonResponse>(`/lessons/${encodeURIComponent(lessonId)}`),
  submitAttempt: (lessonId: string, exerciseId: string, answer: unknown) =>
    request<AttemptResponse>(`/lessons/${lessonId}/attempts`, {
      method: "POST",
      body: JSON.stringify({ exerciseId, answer })
    }),
  /** Tries a program with the data of its example; it is not graded. */
  runProgram: (exerciseId: string, code: string) =>
    request<RunResponse>(`/exercises/${exerciseId}/run`, { method: "POST", body: JSON.stringify({ code }) }),
  getProjects: () => request<ProjectsResponse>("/projects"),
  getProject: (id: string) => request<ProjectResponse>(`/projects/${encodeURIComponent(id)}`),
  /** It arrives even if the page is being closed. */
  saveProject: (id: string, code: string) =>
    request<{ ok: boolean }>(`/projects/${id}/code`, { method: "PUT", body: JSON.stringify({ code }), keepalive: true }),
  runProject: (id: string, code: string) =>
    request<RunResponse>(`/projects/${id}/run`, { method: "POST", body: JSON.stringify({ code }) }),
  checkProject: (id: string, code: string) =>
    request<ProjectCheckResponse>(`/projects/${id}/check`, { method: "POST", body: JSON.stringify({ code }) }),
  getNativeWindow: () => request<NativeWindowStatus>("/studio/window"),
  openNativeWindow: (code: string) =>
    request<NativeWindowStatus>("/studio/window", { method: "POST", body: JSON.stringify({ code }) }),
  /** Without a body, a type for it would be refused. */
  closeNativeWindow: () => request<NativeWindowStatus>("/studio/window", { method: "DELETE", headers: {} }),
  completeLesson: (lessonId: string, payload: CompleteLessonRequest) =>
    request<CompleteLessonResponse>(`/lessons/${lessonId}/complete`, {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  getReview: () => request<ReviewResponse>("/review"),
  submitReviewAttempt: (payload: ReviewAttemptRequest) =>
    request<ReviewAttemptResponse>("/review/attempts", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  startExam: (stageId: string, throughTopicId?: string) =>
    request<ExamCreateResponse>(`/stages/${stageId}/exam`, {
      method: "POST",
      body: JSON.stringify(throughTopicId ? { throughTopicId } : {})
    }),
  getExam: (examId: string) => request<ExamStateResponse>(`/exams/${examId}`),
  submitExamAnswer: (examId: string, exerciseId: string, answer: unknown) =>
    request<ExamAnswerResponse>(`/exams/${examId}/answers`, {
      method: "POST",
      body: JSON.stringify({ exerciseId, answer })
    })
};
