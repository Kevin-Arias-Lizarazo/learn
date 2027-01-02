import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { extname, join } from "node:path";
import { LEARN_PATH } from "@learn/content";
import { expect, test } from "@playwright/test";
import { button, openPhase, practice, readCards } from "../support/screens.js";

const PACKED = join(import.meta.dirname, "../../release/web");
const TYPES: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".png": "image/png" };
let server: Server;
let site: string;

test.beforeAll(async () => {
  // As GitHub Pages does: files under /learn/, and 404.html for everything else.
  server = createServer((req, res) => {
    const address = new URL(req.url!, "http://site").pathname.replace(/^\/learn\//, "");
    let file = join(PACKED, decodeURIComponent(address));
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    const found = existsSync(file);
    res.writeHead(found ? 200 : 404, { "content-type": found ? (TYPES[extname(file)] ?? "application/octet-stream") : "text/html" });
    createReadStream(found ? file : join(PACKED, "404.html")).pipe(res);
  });
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  site = `http://127.0.0.1:${(server.address() as AddressInfo).port}/learn/app/`;
});
test.afterAll(() => {
  server.closeAllConnections();
  server.close();
});

test("the published page keeps its progress and its address, and asks nothing to anybody", async ({ page }) => {
  const outside: string[] = [];
  page.on("request", (request) => {
    if (/^https?:/.test(request.url()) && !request.url().startsWith(site)) outside.push(request.url());
  });
  const topic = LEARN_PATH.stages[0]!.topics[0]!;
  const lesson = topic.lessons[0]!;

  await page.goto(site);
  await button(page, "Saltar").click();
  await expect(page.getByText("0 de 50 fases", { exact: false })).toBeVisible();
  expect(page.url()).toBe(`${site}camino`);
  await openPhase(page, topic.title, lesson.title);
  await readCards(page, lesson.cards!.length);
  for (const [index, exercise] of lesson.exercises.entries()) {
    await practice(page, exercise.id, true, index === lesson.exercises.length - 1);
  }
  await button(page, "Volver al camino").click();
  await expect(page.getByText("1 de 50 fases", { exact: false })).toBeVisible();

  await page.reload();
  await expect(page.getByText("1 de 50 fases", { exact: false })).toBeVisible();
  expect(page.url().startsWith(`${site}camino`)).toBe(true);
  expect(outside).toEqual([]);
});
