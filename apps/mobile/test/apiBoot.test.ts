import { describe, expect, it } from "vitest";
import { selectApi } from "../src/api";
import { PROGRESS_KEY } from "../src/api/progress";

function memoryStorage(initial?: string) {
  const kept = new Map<string, string>();
  if (initial !== undefined) kept.set(PROGRESS_KEY, initial);
  return {
    getItem: (key: string) => kept.get(key) ?? null,
    setItem: (key: string, value: string) => {
      kept.set(key, value);
    }
  };
}

describe("choosing the backend at boot", () => {
  it("uses the remote API when /health answers", async () => {
    const calls: string[] = [];
    const fetchImpl = (async (url: string) => {
      calls.push(url);
      if (url.endsWith("/health")) return new Response(JSON.stringify({ ok: true }));
      return new Response(JSON.stringify({ version: "0.16.0", status: "current" }));
    }) as unknown as typeof fetch;
    const api = await selectApi({
      baseUrl: "http://localhost:3000",
      storage: memoryStorage(),
      fetchImpl
    });
    expect(await api.getMaterial()).toEqual({ version: "0.16.0", status: "current" });
    expect(calls).toEqual(["http://localhost:3000/health", "http://localhost:3000/material"]);
  });

  it("uses the local backend with an empty URL and an unreachable API", async () => {
    const tried: string[] = [];
    const fetchImpl = (async (url: string) => {
      tried.push(url);
      throw new TypeError("Failed to fetch");
    }) as unknown as typeof fetch;
    const storage = memoryStorage();
    const api = await selectApi({ baseUrl: "", storage, fetchImpl });
    expect(tried).toEqual(["/health"]);
    const path = await api.getPath();
    expect(path.stages[0]!.lessons[0]!.unlocked).toBe(true);
    expect(await api.getMaterial()).toEqual({
      version: path.contentVersion,
      status: "current"
    });

    const unreachable = (async () => {
      throw new TypeError("connect ECONNREFUSED");
    }) as unknown as typeof fetch;
    const local = await selectApi({ baseUrl: "http://127.0.0.1:9", storage, fetchImpl: unreachable });
    expect((await local.getPath()).xp).toBe(0);
  });

  it("falls back to local when /health takes too long", async () => {
    const hanging = (() => new Promise<Response>(() => {})) as unknown as typeof fetch;
    const api = await selectApi({
      baseUrl: "http://localhost:3000",
      storage: memoryStorage(),
      fetchImpl: hanging,
      timeoutMs: 10
    });
    expect((await api.getPath()).xp).toBe(0);
  });
});
