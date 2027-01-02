import { LEARN_PATH } from "@learn/content";
import { expect, test } from "../support/learn.js";
import { button, enter, openPhase, practice, readCards } from "../support/screens.js";

const topic = LEARN_PATH.stages[0]!.topics[0]!;
const [first, second] = topic.lessons as [(typeof topic.lessons)[number], (typeof topic.lessons)[number]];

test("a new person finishes the first phase and the second one opens", async ({ page, learn }) => {
  await enter(page, learn);
  await openPhase(page, topic.title, first.title);
  await readCards(page, first.cards!.length);
  for (const [index, exercise] of first.exercises.entries()) {
    await practice(page, exercise.id, true, index === first.exercises.length - 1);
  }
  await expect(page.getByText("¡Fase completada!")).toBeVisible();
  await expect(page.getByText(`${first.exercises.length} de ${first.exercises.length} correctas`)).toBeVisible();

  const path = await learn.path();
  const [done, open, closed] = path.stages[0]!.topics[0]!.lessons;
  expect(done).toMatchObject({ completed: true, bestScore: first.exercises.length });
  expect(open).toMatchObject({ completed: false, unlocked: true });
  expect(closed).toMatchObject({ unlocked: false });
  expect(path.xp).toBeGreaterThan(0);

  await button(page, "Siguiente fase").click();
  await expect(page.getByText(`TEORÍA · TARJETA 1 DE ${second.cards!.length}`)).toBeVisible();
});

test("a phase with too many mistakes stays open and closes nothing else", async ({ page, learn }) => {
  await enter(page, learn);
  await openPhase(page, topic.title, first.title);
  await readCards(page, first.cards!.length);
  for (const [index, exercise] of first.exercises.entries()) {
    await practice(page, exercise.id, false, index === first.exercises.length - 1);
  }
  await expect(page.getByText("Casi: todavía no alcanza")).toBeVisible();
  const lessons = (await learn.path()).stages[0]!.topics[0]!.lessons;
  expect(lessons[0]).toMatchObject({ completed: false, unlocked: true });
  expect(lessons[1]).toMatchObject({ unlocked: false });

  await button(page, "Volver al camino").click();
  await openPhase(page, topic.title, first.title);
  await expect(page.getByText(`TEORÍA · TARJETA 1 DE ${first.cards!.length}`)).toBeVisible();
});
