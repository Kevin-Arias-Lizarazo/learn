/**
 * API client: typed fetch wrapper over the mobile-API protocol, or the local
 * backend when no API answers. Base URL comes from the environment so the same
 * app talks to a local dev server (device uses the LAN IP, web uses localhost).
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
import { ApiError } from "./api/errors";
import { createLocalApi } from "./api/local";
import type { LearnApi, NativeWindowStatus, ProgressStorage } from "./api/types";

export { ApiError } from "./api/errors";
export type { NativeWindowStatus, ProgressStorage } from "./api/types";

export const API_BASE_URL: string =
  process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";

/** The page published for everybody has no API, so it never looks for one in the computer of who visits it. */
const HAS_NO_API = process.env.EXPO_PUBLIC_API_URL === "none";

/** How long the boot waits for the remote API before going local. */
export const HEALTH_TIMEOUT_MS = 1500;

async function request<T>(
  baseUrl: string,
  path: string,
  fetchImpl: typeof fetch | undefined,
  init?: RequestInit
): Promise<T> {
  const url = `${baseUrl}${path}`;
  const options = {
    headers: { "content-type": "application/json" },
    ...init
  };
  const res = fetchImpl ? await fetchImpl(url, options) : await fetch(url, options);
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

/** The same calls over HTTP, with response shapes from @learn/shared. */
export function createRemoteApi(baseUrl: string = API_BASE_URL, fetchImpl?: typeof fetch): LearnApi {
  const call = <T>(path: string, init?: RequestInit) => request<T>(baseUrl, path, fetchImpl, init);
  return {
    getPath: () => call<PathResponse>("/path"),
    getMaterial: () => call<MaterialResponse>("/material"),
    applyMaterial: () => call<MaterialResponse>("/material/apply", { method: "POST", body: "{}" }),
    /** While it is locked, every call makes a new text to sign and spends the previous one. */
    getDeveloper: () => call<DeveloperResponse>("/developer"),
    unlockDeveloper: (code: string) =>
      call<DeveloperResponse>("/developer/unlock", { method: "POST", body: JSON.stringify({ code }) }),
    goToLevel: (lessonId: string) =>
      call<DeveloperResponse>("/developer/go", { method: "POST", body: JSON.stringify({ lessonId }) }),
    goToSectionEnd: (stageId: string) =>
      call<DeveloperResponse>("/developer/go", { method: "POST", body: JSON.stringify({ stageId }) }),
    setTestProgress: (testing: boolean) =>
      call<DeveloperResponse>("/developer/progress", { method: "POST", body: JSON.stringify({ testing }) }),
    getLesson: (lessonId: string) => call<LessonResponse>(`/lessons/${encodeURIComponent(lessonId)}`),
    submitAttempt: (lessonId: string, exerciseId: string, answer: unknown) =>
      call<AttemptResponse>(`/lessons/${lessonId}/attempts`, {
        method: "POST",
        body: JSON.stringify({ exerciseId, answer })
      }),
    /** Tries a program with the data of its example; it is not graded. */
    runProgram: (exerciseId: string, code: string) =>
      call<RunResponse>(`/exercises/${exerciseId}/run`, { method: "POST", body: JSON.stringify({ code }) }),
    getProjects: () => call<ProjectsResponse>("/projects"),
    getProject: (id: string) => call<ProjectResponse>(`/projects/${encodeURIComponent(id)}`),
    /** It arrives even if the page is being closed. */
    saveProject: (id: string, code: string) =>
      call<{ ok: boolean }>(`/projects/${id}/code`, {
        method: "PUT",
        body: JSON.stringify({ code }),
        keepalive: true
      }),
    runProject: (id: string, code: string) =>
      call<RunResponse>(`/projects/${id}/run`, { method: "POST", body: JSON.stringify({ code }) }),
    checkProject: (id: string, code: string) =>
      call<ProjectCheckResponse>(`/projects/${id}/check`, { method: "POST", body: JSON.stringify({ code }) }),
    getNativeWindow: () => call<NativeWindowStatus>("/studio/window"),
    openNativeWindow: (code: string) =>
      call<NativeWindowStatus>("/studio/window", { method: "POST", body: JSON.stringify({ code }) }),
    /** Without a body, a type for it would be refused. */
    closeNativeWindow: () => call<NativeWindowStatus>("/studio/window", { method: "DELETE", headers: {} }),
    completeLesson: (lessonId: string, payload: CompleteLessonRequest) =>
      call<CompleteLessonResponse>(`/lessons/${lessonId}/complete`, {
        method: "POST",
        body: JSON.stringify(payload)
      }),
    getReview: () => call<ReviewResponse>("/review"),
    submitReviewAttempt: (payload: ReviewAttemptRequest) =>
      call<ReviewAttemptResponse>("/review/attempts", {
        method: "POST",
        body: JSON.stringify(payload)
      }),
    startExam: (stageId: string, throughTopicId?: string) =>
      call<ExamCreateResponse>(`/stages/${stageId}/exam`, {
        method: "POST",
        body: JSON.stringify(throughTopicId ? { throughTopicId } : {})
      }),
    getExam: (examId: string) => call<ExamStateResponse>(`/exams/${examId}`),
    submitExamAnswer: (examId: string, exerciseId: string, answer: unknown) =>
      call<ExamAnswerResponse>(`/exams/${examId}/answers`, {
        method: "POST",
        body: JSON.stringify({ exerciseId, answer })
      })
  };
}

function memoryStorage(): ProgressStorage {
  const kept = new Map<string, string>();
  return {
    getItem: (key) => kept.get(key) ?? null,
    setItem: (key, value) => {
      kept.set(key, value);
    }
  };
}

function browserStorage(): ProgressStorage {
  try {
    if (typeof window !== "undefined" && window.localStorage) return window.localStorage;
  } catch {
    // Storage blocked: progress lives in memory for this session.
  }
  return memoryStorage();
}

async function probeHealth(
  baseUrl: string,
  fetchImpl: typeof fetch | undefined,
  timeoutMs: number
): Promise<boolean> {
  const controller = typeof AbortController !== "undefined" ? new AbortController() : undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const requestOptions: RequestInit = controller ? { method: "GET", signal: controller.signal } : { method: "GET" };
    const asked = Promise.resolve()
      .then(() => (fetchImpl ? fetchImpl(`${baseUrl}/health`, requestOptions) : fetch(`${baseUrl}/health`, requestOptions)))
      .then((res) => res.ok === true, () => false);
    const expired = new Promise<boolean>((resolve) => {
      timer = setTimeout(() => {
        controller?.abort();
        resolve(false);
      }, timeoutMs);
    });
    return await Promise.race([asked, expired]);
  } catch {
    return false;
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

export interface SelectApiOptions {
  baseUrl?: string;
  storage?: ProgressStorage;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}

/** Reachable API -> remote as today; unreachable or too slow -> the local backend. */
export async function selectApi(options: SelectApiOptions = {}): Promise<LearnApi> {
  const baseUrl = options.baseUrl ?? API_BASE_URL;
  const reachable = await probeHealth(baseUrl, options.fetchImpl, options.timeoutMs ?? HEALTH_TIMEOUT_MS);
  if (reachable) return createRemoteApi(baseUrl, options.fetchImpl);
  return createLocalApi(options.storage ?? browserStorage());
}

function delegate<K extends keyof LearnApi>(name: K, chosen: Promise<LearnApi>): LearnApi[K] {
  return ((...args: never[]) =>
    chosen.then((backend) =>
      (backend[name] as unknown as (...inner: never[]) => unknown)(...args)
    )) as LearnApi[K];
}

const browser =
  typeof window !== "undefined" &&
  typeof window.localStorage !== "undefined" &&
  typeof document !== "undefined";

const chosen: Promise<LearnApi> = browser
  ? HAS_NO_API
    ? Promise.resolve(createLocalApi(browserStorage()))
    : selectApi({ baseUrl: API_BASE_URL, storage: browserStorage() })
  : Promise.resolve(createRemoteApi(API_BASE_URL));

/** One surface for the screens; the transport was chosen once at boot. */
export const api: LearnApi = {
  getPath: delegate("getPath", chosen),
  getMaterial: delegate("getMaterial", chosen),
  applyMaterial: delegate("applyMaterial", chosen),
  getDeveloper: delegate("getDeveloper", chosen),
  unlockDeveloper: delegate("unlockDeveloper", chosen),
  goToLevel: delegate("goToLevel", chosen),
  goToSectionEnd: delegate("goToSectionEnd", chosen),
  setTestProgress: delegate("setTestProgress", chosen),
  getLesson: delegate("getLesson", chosen),
  submitAttempt: delegate("submitAttempt", chosen),
  runProgram: delegate("runProgram", chosen),
  getProjects: delegate("getProjects", chosen),
  getProject: delegate("getProject", chosen),
  saveProject: delegate("saveProject", chosen),
  runProject: delegate("runProject", chosen),
  checkProject: delegate("checkProject", chosen),
  getNativeWindow: delegate("getNativeWindow", chosen),
  openNativeWindow: delegate("openNativeWindow", chosen),
  closeNativeWindow: delegate("closeNativeWindow", chosen),
  completeLesson: delegate("completeLesson", chosen),
  getReview: delegate("getReview", chosen),
  submitReviewAttempt: delegate("submitReviewAttempt", chosen),
  startExam: delegate("startExam", chosen),
  getExam: delegate("getExam", chosen),
  submitExamAnswer: delegate("submitExamAnswer", chosen)
};
