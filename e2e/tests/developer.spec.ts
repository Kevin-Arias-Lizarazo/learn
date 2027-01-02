import { generateKeyPairSync, sign } from "node:crypto";
import { LEARN_PATH } from "@learn/content";
import { expect, test } from "../support/learn.js";
import { button, enter, openMenu } from "../support/screens.js";

const { publicKey, privateKey } = generateKeyPairSync("ed25519");
const now = new Date("2026-03-04T05:30:00Z");
const build = "9.8.7";

test.use({
  serverOptions: { developerKey: publicKey.export({ format: "jwk" }).x!, appVersion: build, now: () => now }
});

const codeFor = (challenge: string, hour: string) =>
  sign(null, Buffer.from(`learn-developer|${challenge}|${build}|${hour}`), privateKey).toString("base64url");

test("only the code of this hour opens it, and jumping ahead keeps the real progress", async ({ page, learn }) => {
  const real = await learn.path();
  await enter(page, learn);
  await openMenu(page);
  const loaded = page.waitForResponse((response) => response.url().endsWith("/developer"));
  await button(page, "Desarrollador").click();
  const { challenge } = await (await loaded).json();
  await expect(page.getByText(challenge)).toBeVisible();

  const code = page.getByLabel("Código de desbloqueo");
  await code.fill(codeFor(challenge, "2026-03-04T04"));
  await button(page, "Desbloquear").click();
  await expect(page.getByRole("radio", { name: "Progreso de prueba" })).toHaveCount(0);
  await expect(button(page, "Desbloquear")).toBeEnabled();

  await code.fill(codeFor(challenge, "2026-03-04T05"));
  await button(page, "Desbloquear").click();
  await expect(page.getByRole("radio", { name: "Mi progreso" })).toBeChecked();

  const last = LEARN_PATH.stages.at(-1)!;
  await button(page, /^Sección: /).click();
  await page.getByRole("radio", { name: last.title, exact: true }).click();
  await button(page, "Ir ahí").click();
  await expect(button(page, new RegExp(`: ${last.topics[0]!.title}\\. `))).toBeVisible();
  const there = (await learn.path()).stages.at(-1)!;
  expect(there.topics[0]!.lessons[0]!.unlocked).toBe(true);

  await page.getByRole("region", { name: "Progreso en uso" }).getByRole("button", { name: "Desarrollador" }).click();
  await page.getByRole("radio", { name: "Mi progreso" }).click();
  await expect(page.getByRole("radio", { name: "Mi progreso" })).toBeChecked();
  expect(await learn.path()).toEqual(real);
});
