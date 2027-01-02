import { existsSync, mkdtempSync, rmSync } from "node:fs";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test as base } from "@playwright/test";
import { LEARN_PATH } from "@learn/content";
import { pathLessons, type PathResponse } from "@learn/shared";
import { buildApp, type BuildOptions } from "../../apps/api/dist/server.js";
import { rightAnswer } from "./answers.js";

const WEB = join(import.meta.dirname, "../web");

export interface Learn {
  url: string;
  path(): Promise<PathResponse>;
  /** Finishes lessons without the screen, to start a journey further on. */
  finish(lessonIds: string[]): Promise<void>;
  /** Makes every concept of the review queue due now. */
  reviewNow(): void;
}

/** Every journey has its own server with an empty progress; the one of the person is never used. */
export const test = base.extend<{ serverOptions: Partial<BuildOptions>; learn: Learn }>({
  serverOptions: [{}, { option: true }],
  learn: async ({ serverOptions, page }, use) => {
    if (!existsSync(join(WEB, "index.html"))) throw new Error("The web app is missing: run `pnpm e2e:build` first.");
    const dir = mkdtempSync(join(tmpdir(), "learn-e2e-"));
    const { app, db } = await buildApp({ dbPath: join(dir, "progress.db"), webDir: WEB, ...serverOptions });
    await app.listen({ port: 0, host: "127.0.0.1" });
    const url = `http://127.0.0.1:${(app.server.address() as AddressInfo).port}`;

    const post = async (address: string, payload: object) => {
      const response = await app.inject({ method: "POST", url: address, payload });
      if (response.statusCode !== 200) throw new Error(`${address}: ${response.statusCode} ${response.body}`);
    };

    // A journey also fails when the page breaks without showing it.
    const broken: string[] = [];
    page.on("pageerror", (error) => broken.push(error.message));

    await use({
      url,
      path: async () => (await app.inject("/path")).json(),
      reviewNow: () => void db.prepare("UPDATE review_queue SET due_at = '2000-01-01T00:00:00.000Z'").run(),
      finish: async (lessonIds) => {
        for (const id of lessonIds) {
          const lesson = pathLessons(LEARN_PATH).find((each) => each.id === id)!;
          for (const exercise of lesson.exercises) {
            await post(`/lessons/${id}/attempts`, { exerciseId: exercise.id, answer: rightAnswer(exercise) });
          }
          await post(`/lessons/${id}/complete`, { correctCount: lesson.exercises.length, totalExercises: lesson.exercises.length });
        }
      }
    });

    await page.close();
    // A connection that the browser keeps open would hold the closing.
    app.server.closeAllConnections();
    await app.close();
    db.close();
    rmSync(dir, { recursive: true, force: true });
    if (broken.length > 0) throw new Error(`The page broke: ${broken.join(" | ")}`);
  }
});

export { expect } from "@playwright/test";
