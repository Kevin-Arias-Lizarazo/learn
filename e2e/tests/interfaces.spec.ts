import { LEARN_PATH } from "@learn/content";
import { pathLessons } from "@learn/shared";
import { expect, test } from "../support/learn.js";
import { button, practice, readCards } from "../support/screens.js";

test.use({ serverOptions: { developerUnlocked: true } });

const isWindow = (each: { kind: string }) => each.kind === "write_code" && "scenes" in each && each.scenes !== undefined;
const lesson = pathLessons(LEARN_PATH).find((each) => each.exercises.some(isWindow))!;

test("a phase with a window to make is finished", async ({ page, learn }) => {
  await page.request.post(`${learn.url}/developer/go`, { data: { stageId: "stage-interfaces", lessonId: lesson.id } });
  await page.goto(`${learn.url}/leccion/${lesson.id}`);
  await readCards(page, lesson.cards!.length);
  for (const [index, exercise] of lesson.exercises.entries()) {
    const last = index === lesson.exercises.length - 1;
    if (isWindow(exercise)) await expect(page.getByText("Qué tiene que pasar")).toBeVisible();
    await practice(page, exercise.id, true, last);
  }
  await expect(page.getByText("¡Fase completada!")).toBeVisible();
});
