import { spawn } from "node:child_process";
import { join } from "node:path";
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { openProgram, programLines, RunRequest, type ProgramSession, type WindowEvent, type WindowView } from "@learn/shared";
import { codeRoute } from "./projects.js";

/**
 * The window of a program in Windows. A fixed program (`native/window.ps1`)
 * draws the view and says what happens; the session of the engine runs here.
 * Both talk in lines of JSON, and that is the only way what the learner wrote
 * reaches the other side: never as code, argument, path or format.
 *
 * To the window: `{ seen, view?, error? }`, one line at a time; `seen` is the
 * number of the last event that the view already knows.
 * From the window: `ready`, `drawn` (it asks for the next line), `closed` (`silent` when nothing answered) and
 * the events, numbered with `n`. Those that change a size bring the `area` of
 * the window and the `places` of its pieces.
 */

/** The other side of a window: a process or, in a test, whatever acts like it. */
export interface Host {
  /** `line` for each line that it writes and `end` when it is gone; called once. */
  listen(line: (text: string) => void, end: () => void): void;
  write(text: string): void;
  kill(): void;
}

export interface WindowStatus {
  available: boolean;
  open: boolean;
  /** What stopped the program, with its line, or the window. */
  error?: { message: string; line?: number; code?: string };
  /** The last lines that ESCRIBIR showed. */
  output: string[];
}

export interface NativeWindow {
  /** Opens the window of a program, closing the one before; it answers when it is seen. */
  open(code: string): Promise<WindowStatus>;
  status(): WindowStatus;
  close(): Promise<void>;
}

interface Options {
  /** Where `window.ps1` is. */
  script: string;
  /** For the script, only to test it. */
  args?: string[];
  platform?: string;
  start?: () => Host;
}

/** Same as the ones that wait in a session. */
const MAX_WAITING = 50;
/** Seconds without a word from the window; it says something each second. */
const MAX_SILENCE = 15;
const MAX_LINE = 1_000_000;
/** A NUL cuts a text in Windows, and half a character is not one. */
const UNSEEN = /[\0\p{Surrogate}]/gu;
const EVENTS = new Set(["touch", "near", "drag", "write", "key", "second", "resize"]);

export function createNativeWindow({ script, args = [], platform = process.platform, start }: Options): NativeWindow {
  const available = platform === "win32";
  let current: OpenWindow | undefined;
  let last = 0;

  const status = (): WindowStatus => ({ available, open: false, output: [], ...current?.status() });
  const close = async () => {
    last += 1;
    current?.close();
    await current?.gone;
  };
  return {
    status,
    close,
    async open(code) {
      if (!available) return status();
      const closing = close();
      const turn = last;
      await closing;
      // Of those asked for while the one before was closing, only the last one opens.
      if (turn !== last) return status();
      current = new OpenWindow(programLines(code), (start ?? (() => startHost(script, args)))());
      await current.opened;
      return status();
    }
  };
}

/** One window, from its start to its end. */
class OpenWindow {
  readonly opened: Promise<void>;
  readonly gone: Promise<void>;
  private settle!: () => void;
  private leave!: () => void;
  private session?: ProgramSession;
  private failure?: WindowStatus["error"];
  private isOver = false;
  private isSeen = false;

  private area = { width: 0, height: 0 };
  private places = new Map<string, { x: number; y: number; width: number; height: number }>();

  private waiting: { event: WindowEvent; n: number }[] = [];
  private isWorking = false;
  /** Number of the last event that arrived and of the last one the program knows. */
  private arrived = 0;
  private seen = 0;
  /** The line that the window is drawing holds the next one. */
  private isDrawing = false;
  private isLate = false;
  private sent = "";

  private silence = 0;
  private readonly clock = setInterval(() => {
    this.silence += 1;
    if (this.silence >= MAX_SILENCE) this.fail("La ventana dejó de responder y se cerró.");
  }, 1_000);

  constructor(private readonly lines: string[], private readonly host: Host) {
    this.clock.unref?.();
    this.opened = new Promise((done) => (this.settle = done));
    this.gone = new Promise((done) => (this.leave = done));
    host.listen(
      (text) => this.hear(text),
      () => {
        this.fail(this.isSeen ? "La ventana se cerró por un problema de Windows." : "Windows no pudo abrir la ventana.");
        this.leave();
      }
    );
  }

  status(): Omit<WindowStatus, "available"> {
    const error = this.failure ?? this.session?.error;
    return { open: this.isSeen && !this.isOver, output: this.session?.output ?? [], ...(error && { error }) };
  }

  close(): void {
    if (this.isOver) return;
    this.isOver = true;
    clearInterval(this.clock);
    this.session?.close();
    this.waiting = [];
    this.host.kill();
    this.settle();
  }

  private fail(message: string): void {
    if (this.isOver) return;
    this.failure = { message };
    this.close();
  }

  private hear(text: string): void {
    if (this.isOver) return;
    const said = readLine(text);
    if (!said) return;
    this.silence = 0;
    this.measure(said);
    if (said.type === "closed") {
      if (said.silent) this.fail("La ventana se cerró porque no tuvo respuesta.");
      else this.close();
    } else if (said.type === "ready" && !this.session) this.begin();
    else if (said.type === "drawn") {
      this.isDrawing = false;
      this.isSeen = true;
      this.settle();
      if (this.isLate) this.tell();
    } else if (this.session && EVENTS.has(said.type)) {
      if (typeof said.n === "number") this.arrived = said.n;
      this.wait(said as unknown as WindowEvent);
      if (!this.isWorking) this.work();
    }
  }

  private begin(): void {
    this.session = openProgram(this.lines, {
      now: () => new Date(),
      random: Math.random,
      size: (piece) => (piece === undefined ? this.area : this.places.get(piece)),
      position: (piece) => this.places.get(piece)
    });
    if (this.session.view.open) this.tell();
    else this.close();
  }

  /** What is written is never lost: when there are too many, the last one of a field takes the place of the one before. */
  private wait(event: WindowEvent): void {
    if (this.waiting.length >= MAX_WAITING) {
      if (event.type !== "write") return;
      this.waiting = this.waiting.filter(({ event: old }) => old.type !== "write" || old.piece !== event.piece);
    }
    this.waiting.push({ event, n: this.arrived });
  }

  /** One event each time, so the rest of the server is not left waiting for all of them. */
  private work(): void {
    const next = this.waiting.shift();
    this.isWorking = Boolean(next);
    if (!next || this.isOver) return;
    const { view } = this.session!.send(next.event);
    // Nothing can happen any more in a program without windows.
    if (!view.open) return this.close();
    // Those that did not fit are never answered: the window must not wait for them.
    this.seen = this.waiting.length > 0 ? next.n : this.arrived;
    this.tell();
    setImmediate(() => this.work());
  }

  private tell(): void {
    this.isLate = this.isDrawing;
    if (this.isDrawing) return;
    const { view, error } = this.session!;
    const shown = JSON.stringify(
      { view: compact(view), ...(error && { error: `Línea ${error.line}: ${error.message}` }) },
      (_key, value) => (typeof value === "string" ? value.replace(UNSEEN, "\ufffd") : value)
    );
    this.isDrawing = true;
    this.host.write(`${JSON.stringify({ seen: this.seen, ...(shown !== this.sent && JSON.parse(shown)) })}\n`);
    this.sent = shown;
  }

  private measure({ area, places }: Said): void {
    if (isNumbers(area, 2)) this.area = { width: area[0]!, height: area[1]! };
    if (!Array.isArray(places)) return;
    this.places = new Map(
      places.flatMap((place) => {
        const [id, ...numbers] = Array.isArray(place) ? place : [];
        if (typeof id !== "string" || !isNumbers(numbers, 4)) return [];
        const [x, y, width, height] = numbers as [number, number, number, number];
        return [[id, { x, y, width, height }] as const];
      })
    );
  }
}

interface Said {
  type: string;
  n?: unknown;
  /** That the window closed because nothing answered. */
  silent?: unknown;
  area?: unknown;
  places?: unknown;
}

function readLine(text: string): Said | undefined {
  try {
    const said = JSON.parse(text);
    return typeof said?.type === "string" ? said : undefined;
  } catch {
    return undefined;
  }
}

const isNumbers = (value: unknown, length: number): value is number[] =>
  Array.isArray(value) && value.length === length && value.every((one) => Number.isFinite(one));

/** The marks travel as one text: the window finds what is new in it without reading thousands of objects. */
const compact = ({ pieces, ...window }: WindowView) => ({
  ...window,
  pieces: pieces.map(({ marks, ...piece }) => ({
    ...piece,
    ...(marks && { marks: marks.map(({ x, y, x2 = x, y2 = y, colour }) => `${x} ${y} ${x2} ${y2} ${colour};`).join("") })
  }))
});

/** The real window: Windows PowerShell, by its own path, without a console and with a fixed script. */
function startHost(script: string, args: string[]): Host {
  const powershell = join(process.env.SystemRoot ?? "C:\\Windows", "System32\\WindowsPowerShell\\v1.0\\powershell.exe");
  const child = spawn(
    powershell,
    ["-NoLogo", "-NoProfile", "-NonInteractive", "-Sta", "-ExecutionPolicy", "Bypass", "-File", script, ...args],
    { windowsHide: true, stdio: ["pipe", "pipe", "inherit"] }
  );
  return {
    listen(line, end) {
      let rest = "";
      child.stdout.setEncoding("utf8").on("data", (chunk: string) => {
        // Only \n ends a line: a text may have other separators inside.
        const lines = (rest + chunk).split("\n");
        rest = lines.pop()!;
        if (rest.length > MAX_LINE) child.kill();
        for (const text of lines) line(text);
      });
      // Writing to a window that has just gone is not a failure: its end is told apart.
      child.stdin.on("error", () => {});
      child.on("error", end);
      child.on("close", end);
    },
    write: (text) => void child.stdin.write(text),
    kill: () => void child.kill()
  };
}

const HERE = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;

/** Whether a request is of this computer and of the page that this server gives, or of one of `pages`. */
function isOwn({ headers, socket }: FastifyRequest, pages: readonly string[]): boolean {
  const { host = "", origin } = headers;
  const site = headers["sec-fetch-site"] ?? "same-origin";
  return (
    /^(127\.|::1$|::ffff:127\.)/.test(socket.remoteAddress ?? "") &&
    // Another name that points here would be another site.
    HERE.test(host) &&
    (pages.includes(origin ?? "") ||
      ((origin === undefined || origin === `http://${host}`) && (site === "same-origin" || site === "none")))
  );
}

/** `pages` are the origins of other pages that can also use it, only to develop. */
export function addNativeWindowRoutes(app: FastifyInstance, native: NativeWindow, pages: readonly string[] = []): void {
  const route = {
    ...codeRoute,
    onRequest: async (req: FastifyRequest, reply: FastifyReply) => {
      // What a program shows is for its page: nothing of it is kept where another one could read it.
      reply.removeHeader("Access-Control-Allow-Origin").headers({ "Cache-Control": "no-store", Vary: "Origin" });
      if (!isOwn(req, pages)) return reply.code(403).send({ error: "only from this computer" });
      if (req.headers.origin) reply.header("Access-Control-Allow-Origin", req.headers.origin);
    }
  };
  app.get("/studio/window", route, async () => native.status());
  app.post("/studio/window", route, async (req, reply) => {
    if (!native.status().available) return reply.code(501).send({ error: "no window in this system" });
    const body = RunRequest.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: "invalid code" });
    return native.open(body.data.code);
  });
  app.delete("/studio/window", route, async () => {
    await native.close();
    return native.status();
  });
  app.addHook("onClose", () => native.close());
}
