import { expect, type Page, type Response } from "@playwright/test";
import type { Learn } from "./learn.js";
import { escape, fillAnswer } from "./answers.js";

export const button = (page: Page, name: string | RegExp) =>
  page.getByRole("button", { name, exact: typeof name === "string" });

/** Opens the app for the first time and gets to the path. */
export async function enter(page: Page, learn: Learn) {
  await page.goto(learn.url);
  await button(page, "Saltar").click();
  await expect(button(page, "Abrir secciones")).toBeVisible();
}

/** Opens a phase from the path, through its topic. */
export async function openPhase(page: Page, topic: string, phase: string) {
  await button(page, new RegExp(`: ${escape(topic)}\\. `)).click();
  await button(page, new RegExp(`^Fase \\d+: ${escape(phase)}\\. `)).click();
}

/** Its name grows when there are new projects. */
export const openMenu = (page: Page) => button(page, /^Abrir menú rápido/).click();

/** Reads every card until the practice. */
export async function readCards(page: Page, count: number) {
  for (let card = 1; card < count; card++) {
    await expect(page.getByText(`TEORÍA · TARJETA ${card} DE ${count}`)).toBeVisible();
    await button(page, "Siguiente →").click();
  }
  await button(page, "A practicar").click();
}

/** Answers one exercise of a phase and goes on. */
export async function practice(page: Page, exerciseId: string, right: boolean, last: boolean) {
  await fillAnswer(page, exerciseId, right);
  await button(page, "Corregir").click();
  await expect(page.getByText(right ? "¡Correcto!" : "Casi: mirá por qué", { exact: true })).toBeVisible();
  await button(page, last ? "Terminar" : "Siguiente").click();
}

/** Follows the questions that the server sends, the only way to know which one is on the screen. */
export function followExam(page: Page) {
  let current: string | undefined;
  let answered = "";
  page.on("response", async (response: Response) => {
    if (!/\/exams?(\/|$)/.test(new URL(response.url()).pathname) || !response.ok()) return;
    const body = await response.json().catch(() => null);
    const question = body?.question ?? body?.nextQuestion;
    if (question) current = question.id;
  });
  return {
    question: () => current,
    answered: () => answered,
    /** The answer that ends the exam shows the result instead of how it went. */
    async answer(number: number, total: number, right: boolean, ends = false) {
      await expect(page.getByText(`Pregunta ${number} de ${total}`, { exact: true })).toBeVisible();
      answered = current!;
      await fillAnswer(page, answered, right);
      await button(page, "Responder").click();
      if (ends) return;
      await expect(page.getByText(right ? "¡Correcto!" : "Casi", { exact: true })).toBeVisible();
    }
  };
}
