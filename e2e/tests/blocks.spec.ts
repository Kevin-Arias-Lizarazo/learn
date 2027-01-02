import { expect, test } from "../support/learn.js";
import { button } from "../support/screens.js";

const PROGRAM = 'INICIO\n  mates <- 0\n  ESCRIBIR "Hola"\nFIN';

test("a program is the same as text and as blocks", async ({ page, learn }) => {
  await page.goto(`${learn.url}/estudio/nueva`);
  const program = page.getByLabel("Tu programa");
  await program.fill(PROGRAM);
  await page.getByRole("tab", { name: "Bloques" }).click();

  await button(page, /^Hola: .*línea 3$/).click();
  await page.getByLabel("Valor", { exact: true }).fill("Chau");
  await button(page, "Guardar").click();
  await button(page, /^guardar en mates el valor 0, línea 2$/).click({ position: { x: 6, y: 6 } });
  await button(page, "Borrar").click();

  const text = page.getByRole("tab", { name: "Texto" });
  await text.click();
  await expect(program).toHaveValue('INICIO\n  ESCRIBIR "Chau"\nFIN');

  await page.getByRole("tab", { name: "Bloques" }).click();
  await button(page, "Deshacer").click();
  await button(page, "Deshacer").click();
  await text.click();
  await expect(program).toHaveValue(PROGRAM);
});
