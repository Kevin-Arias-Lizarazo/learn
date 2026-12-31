/**
 * Opens the window of a program written in a file, without the app nor the API:
 * `node scripts/native-window.mjs program.txt`. It ends when the window is closed.
 * What follows the file goes to the script of the window: `-Scale 1.5`, `-Quiet`.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { build } from "esbuild";

const [file, ...args] = process.argv.slice(2);
if (!file) throw new Error("Falta el archivo: node scripts/native-window.mjs programa.txt");
const root = join(import.meta.dirname, "..");

// From the source, so what is being changed can be tried without building.
const { outputFiles } = await build({
  entryPoints: [join(root, "apps/api/src/native-window.ts")],
  bundle: true,
  write: false,
  platform: "node",
  format: "esm",
  target: "node22",
  logLevel: "error",
  nodePaths: [join(root, "packages/shared/node_modules")],
  alias: { "@learn/shared": join(root, "packages/shared/src/index.ts") }
});
const { createNativeWindow } = await import(
  `data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString("base64")}`
);

const native = createNativeWindow({ script: join(root, "apps/api/native/window.ps1"), args });
const started = performance.now();
let status = await native.open(readFileSync(file, "utf8"));
if (!status.available) throw new Error("La ventana solo se puede abrir en Windows");
if (status.open) console.log(`Ventana abierta en ${Math.round(performance.now() - started)} ms. Cerrala para terminar.`);

let shown = 0;
let told;
for (;;) {
  // Only the last lines are kept, so a very long output is not repeated here.
  for (const line of status.output.slice(shown)) console.log(line);
  shown = status.output.length;
  if (status.error && status.error.message !== told) {
    told = status.error.message;
    console.error(`${status.error.line ? `Línea ${status.error.line}: ` : ""}${told}`);
    process.exitCode = 1;
  }
  if (!status.open) break;
  await new Promise((done) => setTimeout(done, 200));
  status = native.status();
}
