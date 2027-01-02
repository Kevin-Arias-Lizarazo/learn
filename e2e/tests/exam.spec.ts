import type { Page } from "@playwright/test";
import { LEARN_PATH } from "@learn/content";
import { exerciseOf } from "../support/answers.js";
import { expect, test, type Learn } from "../support/learn.js";
import { button, enter, followExam, openMenu } from "../support/screens.js";

const section = LEARN_PATH.stages[0]!;
const TOTAL = 40;
const ALLOWED = 8;

async function start(page: Page, learn: Learn) {
  const exam = followExam(page);
  await enter(page, learn);
  await openMenu(page);
  await button(page, /^Examen para saltar la sección/).click();
  await expect(page.getByText(`Se permiten ${ALLOWED} faltas: la falta ${ALLOWED + 1} termina el examen al instante.`)).toBeVisible();
  await button(page, "Empezar examen").click();
  return exam;
}

/** What was answered is never explained, and programs cannot be tried. */
async function expectNoHelp(page: Page, exerciseId: string) {
  await expect(page.getByText(exerciseOf(exerciseId).explanation)).toHaveCount(0);
  await expect(button(page, "Probar")).toHaveCount(0);
}

test("the exam is passed with the last mistake allowed, and opens what follows", async ({ page, learn }) => {
  const exam = await start(page, learn);
  for (let number = 1; number <= TOTAL; number++) {
    const right = number > ALLOWED;
    await exam.answer(number, TOTAL, right, number === TOTAL);
    if (number === TOTAL) break;
    await expectNoHelp(page, exam.answered());
    await expect(page.getByText(`Faltas ${Math.min(number, ALLOWED)} de ${ALLOWED}`).first()).toBeVisible();
    await button(page, "Siguiente").click();
  }
  await expect(page.getByText("¡Aprobaste el examen!")).toBeVisible();
  await expect(page.getByText(`80% · ${TOTAL - ALLOWED} de ${TOTAL} correctas`)).toBeVisible();

  const path = await learn.path();
  expect(path.stages[0]!.topics.every((topic) => topic.completed)).toBe(true);
  for (const stage of LEARN_PATH.stages.filter((each) => each.dependsOn.includes(section.id) && each.dependsOn.length === 1)) {
    expect(path.stages.find((each) => each.stageId === stage.id)!.topics[0]!.lessons[0]!.unlocked).toBe(true);
    await expect(page.getByText(`🔓 ${stage.title}`)).toBeVisible();
  }
});

test("one mistake too many ends the exam at once and changes no progress", async ({ page, learn }) => {
  const before = await learn.path();
  const exam = await start(page, learn);
  await exam.answer(1, TOTAL, true);
  await button(page, "Siguiente").click();
  for (let mistake = 1; mistake <= ALLOWED; mistake++) {
    await exam.answer(mistake + 1, TOTAL, false);
    await button(page, "Siguiente").click();
  }
  await exam.answer(ALLOWED + 2, TOTAL, false, true);
  await expect(page.getByText("El examen terminó acá")).toBeVisible();
  await expectNoHelp(page, exam.answered());

  const after = await learn.path();
  expect(after.xp).toBe(before.xp);
  expect(after.stages.map((stage) => stage.topics)).toEqual(before.stages.map((stage) => stage.topics));

  await button(page, "Intentar de nuevo").click();
  await expect(page.getByText(`Pregunta 1 de ${TOTAL}`, { exact: true })).toBeVisible();
});

test("an exam goes on at the same question after leaving and after reloading", async ({ page, learn }) => {
  const exam = await start(page, learn);
  await exam.answer(1, TOTAL, false);
  await button(page, "Siguiente").click();
  await expect(page.getByText(`Pregunta 2 de ${TOTAL}`, { exact: true })).toBeVisible();
  const question = exam.question();

  await page.reload();
  await expect(page.getByText(`Pregunta 2 de ${TOTAL}`, { exact: true })).toBeVisible();
  expect(exam.question()).toBe(question);

  await button(page, "Salir del examen").click();
  await button(page, "Salir").click();
  await openMenu(page);
  await button(page, /^Examen para saltar la sección/).click();
  await button(page, "Continuar examen").click();
  await expect(page.getByText(`Pregunta 2 de ${TOTAL}`, { exact: true })).toBeVisible();
  await expect(page.getByText(`Faltas 1 de ${ALLOWED}`)).toBeVisible();
  expect(exam.question()).toBe(question);
});
