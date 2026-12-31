import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { createNativeWindow } from "./native-window.js";
import { buildApp } from "./server.js";

/**
 * Entry of the downloadable build: serves the web app and the API together,
 * only to this computer, and opens the browser. Progress lives in the user's
 * folder, so replacing the program with a newer one keeps it.
 */
const port = Number(process.env.PORT ?? 4321);
const url = `http://localhost:${port}`;
const dataDir = join(process.env.LOCALAPPDATA ?? join(homedir(), ".local", "share"), "learn");
const dbPath = process.env.DB_PATH ?? join(dataDir, "progress.db");
/** Where new material is published; MATERIAL_URL replaces it and "off" disables it. */
const materialUrl = process.env.MATERIAL_URL || "https://kevin-arias-lizarazo.github.io/learn/";

function openBrowser() {
  if (process.env.NO_BROWSER) return;
  spawn("explorer.exe", [url], { detached: true, stdio: "ignore" }).unref();
}

async function alreadyRunning(): Promise<boolean> {
  try {
    const answer = await fetch(`${url}/health`, { signal: AbortSignal.timeout(2000) });
    return ((await answer.json()) as { ok?: boolean }).ok === true;
  } catch {
    return false;
  }
}

if (await alreadyRunning()) {
  console.log(`learn ya está abierto en ${url}`);
  openBrowser();
} else {
  if (!process.env.DB_PATH) mkdirSync(dataDir, { recursive: true });
  const { app } = await buildApp({
    dbPath,
    webDir: join(import.meta.dirname, "web"),
    materialDir: join(dirname(dbPath), "material"),
    nativeWindow: createNativeWindow({ script: join(import.meta.dirname, "window.ps1") }),
    // Written into the build by the packaging script.
    developerKey: process.env.LEARN_DEVELOPER_KEY,
    ...(materialUrl === "off" ? {} : { materialUrl })
  });
  await app.listen({ port, host: "localhost" });
  console.log(`learn está abierto en ${url}`);
  console.log("Dejá esta ventana abierta mientras jugás. Para salir, cerrala.");
  openBrowser();
}
