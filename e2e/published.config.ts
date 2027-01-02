import { defineConfig } from "@playwright/test";
import base from "./playwright.config.js";

/** The web version as GitHub Pages serves it: run `pnpm web:pack` first. */
export default defineConfig({ ...base, testIgnore: [], testMatch: "published.spec.ts", projects: [base.projects![0]!] });
