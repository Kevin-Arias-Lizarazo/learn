import { LEARN_PATH } from "@learn/content";
import { stageLessons } from "@learn/shared";
import { escape } from "../support/answers.js";
import { expect, test } from "../support/learn.js";
import { button, enter, openMenu } from "../support/screens.js";

const project = LEARN_PATH.projects![0]!;
const needed = (id: string): string[] => {
  const stage = LEARN_PATH.stages.find((each) => each.id === id)!;
  return [...stage.dependsOn.flatMap(needed), ...stageLessons(stage).map((lesson) => lesson.id)];
};

test("a project is saved, says what failed, and gives its medal once", async ({ page, learn }) => {
  await learn.finish([...new Set(needed(project.stageId))]);
  await enter(page, learn);
  await openMenu(page);
  await button(page, /^Proyectos/).click();
  await button(page, new RegExp(`^${escape(project.title)}\\. `)).click();

  const program = page.getByLabel("Tu programa");
  const saved = page.waitForResponse((response) => response.url().endsWith("/code") && response.ok());
  await program.fill('INICIO\n  ESCRIBIR "nada que ver"\nFIN');
  await saved;
  await page.reload();
  await expect(program).toHaveValue(/nada que ver/);

  const before = (await learn.path()).xp;
  await button(page, "Entregar").click();
  await expect(page.getByText("Tenía que mostrar", { exact: true })).toBeVisible();
  await expect(page.getByText("Mostró", { exact: true })).toBeVisible();
  expect((await learn.path()).xp).toBe(before);

  await program.fill(project.solution.join("\n"));
  await button(page, "Entregar").click();
  await expect(button(page, "Volver a los proyectos")).toBeVisible();
  const after = (await learn.path()).xp;
  expect(after).toBe(before + 100);

  await button(page, "Seguir con este programa").click();
  await button(page, "Entregar").click();
  await expect(button(page, "Entregar")).toBeEnabled();
  expect((await learn.path()).xp).toBe(after);
});
