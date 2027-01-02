import { afterEach, describe, expect, it } from "vitest";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LEARN_PATH } from "@learn/content";
import { buildApp } from "../src/server.js";

const cleanups: (() => Promise<void>)[] = [];

async function start(withWeb: boolean) {
  const dir = mkdtempSync(join(tmpdir(), "learn-web-"));
  const webDir = join(dir, "web");
  mkdirSync(join(webDir, "assets"), { recursive: true });
  writeFileSync(join(webDir, "index.html"), "<title>learn</title>");
  writeFileSync(join(webDir, "assets", "app.js"), "run()");
  writeFileSync(join(dir, "outside.txt"), "outside the web folder");
  const { app, db } = await buildApp({
    dbPath: join(dir, "test.db"),
    ...(withWeb ? { webDir } : {})
  });
  cleanups.push(async () => {
    await app.close();
    db.close();
    rmSync(dir, { recursive: true, force: true });
  });
  return app;
}

afterEach(async () => {
  for (const clean of cleanups.splice(0)) await clean();
});

const page = { accept: "text/html" };

describe("the web app served by the API", () => {
  it("serves the page, its files and every screen address", async () => {
    const app = await start(true);
    for (const url of ["/", "/camino/stage-tgs", "/leccion/estr-pilas-1", "/hoja-de-ruta"]) {
      const answer = await app.inject({ url, headers: page });
      expect(answer.statusCode, url).toBe(200);
      expect(answer.headers["content-type"], url).toContain("text/html");
      expect(answer.body, url).toBe("<title>learn</title>");
    }
    const script = await app.inject({ url: "/assets/app.js" });
    expect(script.statusCode).toBe(200);
    expect(script.headers["content-type"]).toContain("javascript");
    expect(script.body).toBe("run()");
  });

  it("keeps every API answer and error as it was", async () => {
    const app = await start(true);
    expect((await app.inject({ url: "/health" })).json()).toEqual({ ok: true });
    expect((await app.inject({ url: "/path" })).json().stages).toHaveLength(LEARN_PATH.stages.length);
    expect((await app.inject({ url: "/lessons/missing" })).statusCode).toBe(404);
    expect((await app.inject({ url: "/assets/missing.js" })).statusCode).toBe(404);
    expect((await app.inject({ method: "POST", url: "/camino/stage-tgs" })).statusCode).toBe(404);
  });

  it("never serves a file outside the web folder", async () => {
    const app = await start(true);
    for (const url of ["/../outside.txt", "/%2e%2e/outside.txt", "/assets/..%2f..%2foutside.txt"]) {
      expect((await app.inject({ url })).body, url).not.toContain("outside the web folder");
    }
  });

  it("serves no page without a web folder", async () => {
    const app = await start(false);
    expect((await app.inject({ url: "/", headers: page })).statusCode).toBe(404);
  });
});
