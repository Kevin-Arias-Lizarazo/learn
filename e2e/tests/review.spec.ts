import { LEARN_PATH } from "@learn/content";
import { fillAnswer } from "../support/answers.js";
import { expect, test } from "../support/learn.js";
import { button, enter, openPhase, practice, readCards } from "../support/screens.js";

const topic = LEARN_PATH.stages[0]!.topics[0]!;
const lesson = topic.lessons[0]!;

test("what was missed comes back in the review and leaves it when it is right", async ({ page, learn }) => {
  await enter(page, learn);
  await openPhase(page, topic.title, lesson.title);
  await readCards(page, lesson.cards!.length);
  await practice(page, lesson.exercises[0]!.id, false, false);
  learn.reviewNow();

  const queue = page.waitForResponse((response) => new URL(response.url()).pathname === "/review");
  await page.goto(`${learn.url}/repaso`);
  const { items } = await (await queue).json();
  expect(items).toHaveLength(1);

  await expect(page.getByText("Repaso 1 de 1")).toBeVisible();
  await fillAnswer(page, items[0].exercise.id, true);
  await button(page, "Responder").click();
  await expect(page.getByText("¡Bien!", { exact: true })).toBeVisible();
  await button(page, "Terminar").click();
  await expect(page.getByText("Nada para repasar ahora")).toBeVisible();

  await page.reload();
  await expect(page.getByText("Nada para repasar ahora")).toBeVisible();
});
