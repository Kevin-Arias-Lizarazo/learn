import { expect, test } from "../support/learn.js";
import { button, enter, openMenu } from "../support/screens.js";

test("a person makes a window, uses it, and finds it again later", async ({ page, learn }) => {
  await enter(page, learn);
  await openMenu(page);
  await button(page, /^Estudio/).click();
  await button(page, "Empezar desde Contador de mates").click();

  await button(page, "Probar").click();
  const window = page.getByLabel("Ventana: Contador de mates");
  await expect(window.getByText("Todavía ninguno.")).toBeVisible();
  await window.getByRole("button", { name: "Tomé uno" }).click();
  await window.getByRole("button", { name: "Tomé uno" }).click();
  await expect(window.getByText("Mates de hoy: 2")).toBeVisible();

  const program = page.getByLabel("Tu programa");
  await program.fill((await program.inputValue()).replace("Todavía ninguno.", "Ni uno, qué raro."));
  await button(page, "Probar").click();
  await expect(window.getByText("Ni uno, qué raro.")).toBeVisible();
  await expect(page.getByText("Guardado", { exact: true })).toBeVisible();

  await page.reload();
  await expect(program).toHaveValue(/Ni uno, qué raro\./);
  await page.goto(`${learn.url}/estudio`);
  await expect(button(page, /^Abrir Contador de mates\./)).toBeVisible();
});

test("a program that breaks when touched says it, and keeps its last window", async ({ page, learn }) => {
  await enter(page, learn);
  await openMenu(page);
  await button(page, /^Estudio/).click();
  await button(page, "Empezar desde Contador de mates").click();
  const program = page.getByLabel("Tu programa");
  await program.fill((await program.inputValue()).replace(" USA mates, cuenta", ""));
  await button(page, "Probar").click();
  const window = page.getByLabel("Ventana: Contador de mates");
  await window.getByRole("button", { name: "Tomé uno" }).click();
  await expect(page.getByText(/mates está afuera de esta función/).first()).toBeVisible();
  await expect(window.getByText("Todavía ninguno.")).toBeVisible();
});
