import { afterEach, describe, expect, it, vi } from "vitest";
import { api, ApiError, type NativeWindowStatus } from "../src/api";
import { createWindowsWindow, type WindowsState } from "../src/studio/windowsWindow";

afterEach(() => vi.unstubAllGlobals());

const closed: NativeWindowStatus = { available: true, open: false, output: [] };
const open: NativeWindowStatus = { ...closed, open: true };

/** The answers of the API, in order; an error is thrown. */
function setUp(...answers: (NativeWindowStatus | Error | Promise<NativeWindowStatus>)[]) {
  const asked: string[] = [];
  const answer = (what: string) => async () => {
    asked.push(what);
    const next = answers.shift()!;
    if (next instanceof Error) throw next;
    return next;
  };
  const told: (WindowsState | null)[] = [];
  const native = createWindowsWindow(
    { getNativeWindow: answer("look"), openNativeWindow: (code) => answer(`open ${code}`)(), closeNativeWindow: answer("close") },
    (state) => told.push(state)
  );
  return { native, told, asked };
}
const still = { isOpen: false, isBusy: false };

describe("the window of Windows", () => {
  it("is offered only when the API says that there is one", async () => {
    for (const answer of [{ ...closed, available: false }, new ApiError(404, "not found"), new ApiError(403, "no"), new TypeError("no network")]) {
      const { native, told } = setUp(answer);
      await native.look();
      expect(told).toEqual([null]);
    }
    const { native, told } = setUp(closed);
    await native.look();
    expect(told).toEqual([still]);
  });

  it("opens a program, says so and closes it", async () => {
    const { native, told, asked } = setUp(closed, open, closed);
    await native.look();
    await native.open("x");
    await native.close();
    expect(asked).toEqual(["look", "open x", "close"]);
    expect(told.slice(1)).toEqual([
      { isOpen: false, isBusy: true },
      { isOpen: true, isBusy: false },
      { isOpen: true, isBusy: true },
      still
    ]);
  });

  it("tells the error of the program, with its line, or the one of the window", async () => {
    const { native, told } = setUp({ ...closed, error: { message: "Falta algo.", line: 3 } }, { ...closed, error: { message: "La ventana dejó de responder y se cerró." } });
    await native.look();
    await native.look();
    expect(told.map((state) => state?.problem)).toEqual(["Línea 3: Falta algo.", "La ventana dejó de responder y se cerró."]);
  });

  it("says that it could not be opened, and is gone with the API", async () => {
    const { native, told } = setUp(closed, new ApiError(400, "invalid code"), new TypeError("no network"));
    await native.look();
    await native.open("x");
    expect(told.at(-1)).toEqual({ ...still, problem: "No se pudo abrir la ventana. Probá de nuevo." });
    await native.open("x");
    expect(told.at(-1)).toBeNull();
  });

  it("does not listen to an old answer, nor asks while something is being done", async () => {
    let answer = (_: NativeWindowStatus) => {};
    const slow = new Promise<NativeWindowStatus>((done) => (answer = done));
    const { native, told, asked } = setUp(closed, slow, open);
    await native.look();
    const looking = native.look();
    const opening = native.open("x");
    await native.look();
    await opening;
    answer(closed);
    await looking;
    expect(told.at(-1)).toEqual({ isOpen: true, isBusy: false });
    expect(asked).toEqual(["look", "look", "open x"]);
  });

  it("tells nothing after the screen is left", async () => {
    const { native, told } = setUp(closed);
    const looking = native.look();
    native.leave();
    await looking;
    expect(told).toEqual([]);
  });
});

describe("closing it in the API", () => {
  it("sends no type for a body that it does not have", async () => {
    const calls: [string, RequestInit][] = [];
    vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
      calls.push([url, init]);
      return new Response(JSON.stringify(closed));
    });
    expect(await api.closeNativeWindow()).toEqual(closed);
    const [url, init] = calls[0]!;
    expect(url).toMatch(/\/studio\/window$/);
    expect(init.method).toBe("DELETE");
    expect(init.body).toBeUndefined();
    expect(new Headers(init.headers).has("content-type")).toBe(false);
  });
});
