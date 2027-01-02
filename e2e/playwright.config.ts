import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  testIgnore: "published.spec.ts",
  fullyParallel: true,
  workers: process.env.CI ? 2 : 3,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  timeout: 90_000,
  expect: { timeout: 10_000 },
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  outputDir: "results",
  use: {
    browserName: "chromium",
    // The app skips its animations, so nothing waits for them.
    contextOptions: { reducedMotion: "reduce" },
    actionTimeout: 10_000,
    trace: "retain-on-failure",
    screenshot: "only-on-failure"
  },
  projects: [
    { name: "phone", use: { viewport: { width: 390, height: 844 } } },
    // Only what is drawn in another way on a wide screen.
    { name: "computer", use: { viewport: { width: 1280, height: 800 } }, testMatch: /(lesson|project|studio|blocks)\.spec\.ts/ }
  ]
});
