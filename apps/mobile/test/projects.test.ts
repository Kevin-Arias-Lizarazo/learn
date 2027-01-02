import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ProjectSummary } from "@learn/shared";
import { LEARN_PATH } from "../../../packages/content/src/index";
import { api, ApiError } from "../src/api";
import { createAutosave, saveLabel, savesDone, unsentText, type SaveState } from "../src/logic/autosave";
import { failureBlocks } from "../src/logic/codeEditor";
import { createPlay } from "../src/studio/play";
import { isProgramReady } from "../src/logic/completeness";
import {
  deliveryHint,
  hasNewProjects,
  openedProjects,
  projectError,
  projectSections,
  projectState,
  resultTitle,
  solvedCount
} from "../src/logic/projects";

const project = (id: string, state: Partial<ProjectSummary> = {}): ProjectSummary => ({
  id,
  title: `Proyecto ${id}`,
  stageId: "a",
  stageTitle: "Algoritmos",
  unlocked: true,
  started: false,
  completed: false,
  ...state
});
const solved = { started: true, completed: true };

describe("the list of projects", () => {
  it("tells how many are solved, and nothing without projects", () => {
    expect(solvedCount([])).toBeUndefined();
    expect(solvedCount([project("1", solved), project("2"), project("3", { unlocked: false })])).toBe("1 de 3 resueltos");
    expect(solvedCount([project("1")])).toBe("0 de 1 resuelto");
  });

  it("names the state of each one", () => {
    expect(projectState(project("1"))).toEqual({ kind: "new", label: "Por empezar" });
    expect(projectState(project("1", { started: true }))).toEqual({ kind: "started", label: "Empezado" });
    expect(projectState(project("1", solved))).toEqual({ kind: "solved", label: "Resuelto" });
    expect(projectState(project("1", { unlocked: false }))).toEqual({ kind: "locked", label: "Se abre al terminar Algoritmos" });
  });

  it("groups them by section without changing the order", () => {
    const [one, two, three] = [project("1"), project("2", { stageId: "b", stageTitle: "Objetos" }), project("3")];
    expect(projectSections([one, three, two])).toEqual([
      { id: "a", title: "Algoritmos", projects: [one, three] },
      { id: "b", title: "Objetos", projects: [two] }
    ]);
    expect(projectSections([])).toEqual([]);
  });
});

describe("the dot of the menu", () => {
  it("shows with an open project until the list is opened", () => {
    const before = [project("1", { unlocked: false }), project("2", { unlocked: false })];
    expect(hasNewProjects(before, null)).toBe(false);
    const seen = openedProjects(before);
    const after = [project("1"), project("2", { unlocked: false })];
    expect(hasNewProjects(after, seen)).toBe(true);
    expect(hasNewProjects(after, openedProjects(after))).toBe(false);
    expect(hasNewProjects([project("1"), project("2")], openedProjects(after))).toBe(true);
  });

  it("does not show for one that was already started", () => {
    expect(hasNewProjects([project("1", { started: true }), project("2", solved)], null)).toBe(false);
  });

  it("does not trust what was stored", () => {
    for (const raw of ["", "{", "7", "null", '{"a":1}']) expect(hasNewProjects([project("1")], raw), raw).toBe(true);
  });
});

describe("delivering", () => {
  it("tells how many tests pass", () => {
    expect(resultTitle({ correct: false, passed: 2, total: 4 })).toBe("Pasaron 2 de 4 pruebas");
    expect(resultTitle({ correct: false, passed: 1, total: 4 })).toBe("Pasó 1 de 4 pruebas");
    expect(resultTitle({ correct: false, passed: 0, total: 4 })).toBe("Pasaron 0 de 4 pruebas");
    expect(resultTitle({ correct: true, passed: 4, total: 4 })).toBe("Pasaron las 4 pruebas");
  });

  it("speaks of the project when a word is wrong", () => {
    expect(failureBlocks({ missing: "PARA" }, "este proyecto")[0]!.text).toBe("El resultado está bien, pero este proyecto pide usar PARA.");
    expect(failureBlocks({ forbidden: "PARA" }, "este proyecto")[0]!.text).toBe("El resultado está bien, pero este proyecto pide hacerlo sin PARA.");
  });

  it("says what is missing to deliver", () => {
    expect(isProgramReady("INICIO")).toBe(true);
    expect(deliveryHint("INICIO")).toBeUndefined();
    expect(deliveryHint(" \n")).toBe("Escribí el programa para entregarlo.");
    expect(deliveryHint("a".repeat(8001))).toBe("El programa es demasiado largo: entran 200 líneas y 8.000 caracteres.");
  });

  it("tells a locked and an unknown project apart from no connection", () => {
    expect(projectError(new ApiError(403, "x"))).toBe("Este proyecto está bloqueado: se abre al terminar su sección.");
    expect(projectError(new ApiError(404, "x"))).toBe("Este proyecto no existe.");
    expect(projectError(new TypeError("Failed to fetch"))).toBe("No se pudo cargar. Revisá la conexión y probá de nuevo.");
  });
});

it("plays the example of a project with a window to its end", () => {
  const { scenes, solution } = LEARN_PATH.projects.find((one) => one.id === "proy-piedra")!;
  const play = createPlay(solution.join("\n"), scenes![0]!);
  let now = play.state();
  while (!now.isOver) now = play.advance();
  expect(now.failure).toBeUndefined();
  expect(now.marks).toEqual(scenes![0]!.steps.map(() => "right"));
});

describe("saving by itself", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  /** A server that answers when it is told to. */
  function start(saved = "") {
    const sent: string[] = [];
    const answers: { ok: () => void; fail: () => void }[] = [];
    const states: SaveState[] = [];
    const kept: (string | null)[] = [];
    const saver = createAutosave(
      (text) => {
        sent.push(text);
        return new Promise<void>((ok, fail) => answers.push({ ok, fail: () => fail(new Error("offline")) }));
      },
      saved,
      (state) => states.push(state),
      (unsent) => kept.push(unsent)
    );
    const answer = async (at: number, how: "ok" | "fail" = "ok") => {
      answers[at]![how]();
      await vi.advanceTimersByTimeAsync(0);
    };
    return { saver, sent, states, kept, answer };
  }

  it("waits 800 ms after the last key", async () => {
    const { saver, sent, states, answer } = start();
    saver.change("I");
    await vi.advanceTimersByTimeAsync(799);
    saver.change("IN");
    await vi.advanceTimersByTimeAsync(799);
    expect(sent).toEqual([]);
    await vi.advanceTimersByTimeAsync(1);
    expect(sent).toEqual(["IN"]);
    expect(states).toEqual([]);
    await answer(0);
    expect(states).toEqual(["saved"]);
    saver.change("INI");
    expect(states.at(-1)).toBe("pending");
    // Back to what is saved: nothing to send.
    saver.change("IN");
    await vi.advanceTimersByTimeAsync(800);
    expect(states.at(-1)).toBe("saved");
    expect(sent).toEqual(["IN"]);
  });

  it("sends at once what is left when leaving, and nothing when it is saved", async () => {
    const { saver, sent, answer } = start("antes");
    await saver.flush();
    expect(sent).toEqual([]);
    saver.change("después");
    void saver.flush();
    await vi.advanceTimersByTimeAsync(0);
    expect(sent).toEqual(["después"]);
    await answer(0);
    await vi.advanceTimersByTimeAsync(5000);
    expect(sent).toEqual(["después"]);
  });

  it("never lets an older text arrive last", async () => {
    const { saver, sent, states, answer } = start();
    saver.change("a");
    await vi.advanceTimersByTimeAsync(800);
    saver.change("ab");
    let done = false;
    void saver.flush();
    void savesDone().then(() => (done = true));
    await vi.advanceTimersByTimeAsync(0);
    expect(sent).toEqual(["a"]);
    await answer(0);
    expect(sent).toEqual(["a", "ab"]);
    expect(states).not.toContain("saved");
    expect(done).toBe(false);
    await answer(1);
    expect(states.at(-1)).toBe("saved");
    expect(done).toBe(true);
  });

  it("keeps on the device what the server does not have", async () => {
    const { saver, kept, answer } = start("antes");
    saver.change("antes y");
    expect(kept.at(-1)).toBe(JSON.stringify({ saved: "antes", text: "antes y" }));
    await vi.advanceTimersByTimeAsync(800);
    await answer(0, "fail");
    expect(kept.at(-1)).toBe(JSON.stringify({ saved: "antes", text: "antes y" }));
    await vi.advanceTimersByTimeAsync(5000);
    await answer(1);
    expect(kept.at(-1)).toBeNull();
  });

  it("brings back what was not sent, only over the text it was written on", () => {
    const kept = JSON.stringify({ saved: "antes", text: "después" });
    expect(unsentText(kept, "antes")).toBe("después");
    // It arrived, or it belongs to the other progress of the developer mode.
    expect(unsentText(kept, "después")).toBeNull();
    expect(unsentText(kept, "otro")).toBeNull();
    for (const broken of [null, "", "{", "null", '{"saved":"antes"}', '{"saved":"antes","text":3}']) {
      expect(unsentText(broken, "antes")).toBeNull();
    }
  });

  it("does not try again after leaving: the next time it opens it does", async () => {
    const { saver, sent, kept, answer } = start();
    saver.change("a");
    saver.close();
    await vi.advanceTimersByTimeAsync(0);
    await answer(0, "fail");
    await vi.advanceTimersByTimeAsync(60_000);
    expect(sent).toEqual(["a"]);
    expect(kept.at(-1)).toBe(JSON.stringify({ saved: "", text: "a" }));
  });

  it("says that it failed and tries again by itself and with the next key", async () => {
    const { saver, sent, states, answer } = start();
    saver.change("a");
    await vi.advanceTimersByTimeAsync(800);
    await answer(0, "fail");
    expect(states.at(-1)).toBe("failed");
    await vi.advanceTimersByTimeAsync(4999);
    expect(sent).toEqual(["a"]);
    await vi.advanceTimersByTimeAsync(1);
    expect(sent).toEqual(["a", "a"]);
    await answer(1, "fail");
    saver.change("ab");
    expect(states.at(-1)).toBe("failed");
    await vi.advanceTimersByTimeAsync(800);
    expect(sent).toEqual(["a", "a", "ab"]);
    await answer(2);
    expect(states.at(-1)).toBe("saved");
  });

  it("knows what a delivery already saved", async () => {
    const { saver, sent, states } = start();
    saver.change("a");
    saver.saved("a");
    expect(states.at(-1)).toBe("saved");
    await saver.flush();
    expect(sent).toEqual([]);
  });

  it("only shows how the last save went", () => {
    expect(saveLabel("pending")).toBe("");
    expect(saveLabel("saved")).toBe("Guardado");
    expect(saveLabel("failed")).toBe("No se pudo guardar");
  });
});

it("calls the routes of the projects and the end of a section", async () => {
  const calls: unknown[] = [];
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    calls.push([new URL(url).pathname, init.method ?? "GET", init.body ? JSON.parse(String(init.body)) : undefined, init.keepalive]);
    return new Response("{}");
  });
  try {
    await api.getProjects();
    await api.getProject("p");
    await api.saveProject("p", "x");
    await api.runProject("p", "x");
    await api.checkProject("p", "x");
    await api.goToSectionEnd("a");
  } finally {
    vi.unstubAllGlobals();
  }
  expect(calls).toEqual([
    ["/projects", "GET", undefined, undefined],
    ["/projects/p", "GET", undefined, undefined],
    // It has to arrive even if the page is being closed.
    ["/projects/p/code", "PUT", { code: "x" }, true],
    ["/projects/p/run", "POST", { code: "x" }, undefined],
    ["/projects/p/check", "POST", { code: "x" }, undefined],
    ["/developer/go", "POST", { stageId: "a" }, undefined]
  ]);
});
