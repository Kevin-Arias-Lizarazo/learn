import { openScene, programLines, stepSentence, type ProgramFailure, type Scene, type SceneStep, type WindowView } from "@learn/shared";

/** The steps of a scene done in a program one by one, to be watched. */

export type Mark = "now" | "right" | "wrong";

export interface Play {
  view: WindowView;
  /** Of the window, in this moment of the scene. */
  width: number;
  /** Of each step, up to the one that is being done. */
  marks: Mark[];
  /** The last one that was told, counted from 1. */
  step?: number;
  sentence?: string;
  /** The piece that the step is about. */
  piece?: string;
  /** Something is being done to it. */
  isPressed: boolean;
  /** Why it stopped before the end. */
  failure?: ProgramFailure;
  isOver: boolean;
}

/** What a step asks for, as one of a list. */
export const sayStep = (step: SceneStep, view?: WindowView) => stepSentence(step, view).replace(/\.$/, "");

/** A piece can be called by its name or by its type and text. */
function pieceOf(step: SceneStep, view: WindowView): string | undefined {
  const ref = "see" in step ? Object.keys(step.see)[0] : "piece" in step.send ? step.send.piece : undefined;
  return view.pieces.find(({ id, type, text }) => id === ref || `${type}:${text}` === ref)?.id;
}

export function createPlay(code: string, scene: Scene) {
  const { steps } = scene;
  const { session, play } = openScene(programLines(code), scene);
  const { error } = session;
  let now: Play = {
    view: session.view,
    width: scene.size?.width ?? 360,
    marks: [],
    isPressed: false,
    ...(error && { failure: { line: error.line, message: error.message } }),
    isOver: error !== undefined
  };

  /** Says what comes next. */
  const tell = (step: SceneStep): Play => {
    const { view } = session;
    const piece = pieceOf(step, view);
    return {
      view,
      width: now.width,
      marks: [...now.marks, "now"],
      step: now.marks.length + 1,
      sentence: sayStep(step, view),
      ...(piece !== undefined && { piece }),
      isPressed: piece !== undefined && "send" in step,
      isOver: false
    };
  };
  const act = (step: SceneStep): Play => {
    const failure = play(step);
    const at = now.marks.length;
    return {
      ...now,
      view: session.view,
      ...("send" in step && step.send.type === "resize" && { width: step.send.width }),
      marks: [...now.marks.slice(0, -1), failure ? "wrong" : "right"],
      isPressed: false,
      ...(failure && { failure: "line" in failure ? failure : { scene: 1, step: at, steps: [], ...failure } }),
      isOver: failure !== undefined || at === steps.length
    };
  };

  return {
    state: () => now,
    /** Tells the next step or, when it was told, does it. */
    advance(): Play {
      if (!now.isOver) now = now.marks.at(-1) === "now" ? act(steps[now.marks.length - 1]!) : tell(steps[now.marks.length]!);
      return now;
    }
  };
}

/** The steps of the example that a wrong answer did, when it failed there. */
export const failedMarks = (failure: ProgramFailure | undefined): Mark[] =>
  failure && "step" in failure && failure.scene === 1
    ? Array.from({ length: failure.step }, (_, at) => (at === failure.step - 1 ? "wrong" : "right"))
    : [];
