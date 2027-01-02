import { openProgram, programLines, type ProgramSession } from "@learn/shared";

/** What a program asks to the place where its window is drawn. */
export interface Stage {
  /** Of the window, or of a piece. */
  size: (id?: string) => { width: number; height: number } | undefined;
  position: (id: string) => { x: number; y: number } | undefined;
}

let last = 0;

/** A program with its window: it goes on as it was when it is drawn in another place. */
export class LiveProgram {
  readonly id = (last += 1);
  session?: ProgramSession;
  private stage?: Stage;

  constructor(readonly code: string) {}

  /** It starts here or, if it had started, it is told that its window changed its size. */
  enter(stage: Stage): void {
    this.stage = stage;
    if (this.session) {
      this.session.send({ type: "resize" });
      return;
    }
    this.session = openProgram(programLines(this.code), {
      now: () => new Date(),
      random: Math.random,
      size: (id) => this.stage?.size(id),
      position: (id) => this.stage?.position(id)
    });
  }

  /** Nothing happens to it until it is drawn again. */
  leave(stage: Stage): void {
    if (this.stage === stage) this.stage = undefined;
  }

  get isGoing(): boolean {
    return this.session !== undefined && !this.session.error && this.session.view.open;
  }
}

let shown: { creation: string; live: LiveProgram } | undefined;

/** Leaves the window of a creation for the screen that shows only it. */
export function lend(creation: string, live: LiveProgram | undefined): void {
  if (live) shown = { creation, live };
  else if (shown?.creation === creation) shown = undefined;
}

export const lent = (creation: string) => (shown?.creation === creation ? shown.live : undefined);
