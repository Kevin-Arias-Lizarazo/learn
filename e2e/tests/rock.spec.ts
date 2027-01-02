import { LEARN_PATH } from "@learn/content";
import { escape } from "../support/answers.js";
import { expect, test } from "../support/learn.js";
import { button } from "../support/screens.js";

test.use({ serverOptions: { developerUnlocked: true } });

const rock = LEARN_PATH.projects.find((each) => each.id === "proy-piedra")!;

test("the pet rock is delivered with its window and says goodbye with its words", async ({ page, learn }) => {
  await page.request.post(`${learn.url}/developer/go`, { data: { stageId: rock.stageId } });
  await page.goto(`${learn.url}/proyectos`);
  await button(page, new RegExp(`^${escape(rock.title)}\\. `)).click();
  await page.getByLabel("Tu programa").fill(rock.solution.join("\n"));
  await button(page, "Entregar").click();
  for (const paragraph of rock.ending!) await expect(page.getByText(paragraph)).toBeVisible();
  await expect(button(page, "Volver a los proyectos")).toBeVisible();
});
