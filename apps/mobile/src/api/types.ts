import type {
  AttemptResponse,
  CompleteLessonRequest,
  CompleteLessonResponse,
  DeveloperResponse,
  ExamAnswerResponse,
  ExamCreateResponse,
  ExamStateResponse,
  LessonResponse,
  MaterialResponse,
  PathResponse,
  ProjectCheckResponse,
  ProjectResponse,
  ProjectsResponse,
  ReviewAttemptRequest,
  ReviewAttemptResponse,
  ReviewResponse,
  RunResponse
} from "@learn/shared";

/** The window of Windows that the API of this computer can open. */
export interface NativeWindowStatus {
  available: boolean;
  open: boolean;
  /** What stopped the program, with its line, or the window. */
  error?: { message: string; line?: number };
  output: string[];
}

/** Where the local backend keeps the progress document (localStorage on web). */
export interface ProgressStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** Everything the screens call; the remote API and the local backend both offer it. */
export interface LearnApi {
  getPath(): Promise<PathResponse>;
  getMaterial(): Promise<MaterialResponse>;
  applyMaterial(): Promise<MaterialResponse>;
  getDeveloper(): Promise<DeveloperResponse>;
  unlockDeveloper(code: string): Promise<DeveloperResponse>;
  goToLevel(lessonId: string): Promise<DeveloperResponse>;
  goToSectionEnd(stageId: string): Promise<DeveloperResponse>;
  setTestProgress(testing: boolean): Promise<DeveloperResponse>;
  getLesson(lessonId: string): Promise<LessonResponse>;
  submitAttempt(lessonId: string, exerciseId: string, answer: unknown): Promise<AttemptResponse>;
  runProgram(exerciseId: string, code: string): Promise<RunResponse>;
  getProjects(): Promise<ProjectsResponse>;
  getProject(id: string): Promise<ProjectResponse>;
  saveProject(id: string, code: string): Promise<{ ok: boolean }>;
  runProject(id: string, code: string): Promise<RunResponse>;
  checkProject(id: string, code: string): Promise<ProjectCheckResponse>;
  getNativeWindow(): Promise<NativeWindowStatus>;
  openNativeWindow(code: string): Promise<NativeWindowStatus>;
  closeNativeWindow(): Promise<NativeWindowStatus>;
  completeLesson(lessonId: string, payload: CompleteLessonRequest): Promise<CompleteLessonResponse>;
  getReview(): Promise<ReviewResponse>;
  submitReviewAttempt(payload: ReviewAttemptRequest): Promise<ReviewAttemptResponse>;
  startExam(stageId: string, throughTopicId?: string): Promise<ExamCreateResponse>;
  getExam(examId: string): Promise<ExamStateResponse>;
  submitExamAnswer(examId: string, exerciseId: string, answer: unknown): Promise<ExamAnswerResponse>;
}
