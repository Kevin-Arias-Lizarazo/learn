/**
 * Prints the code that unlocks the developer mode for the text its screen shows:
 * `pnpm developer:code <string> [--build <version>]`. It lasts until the hour ends.
 */
import { sign } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { build } from "esbuild";
import { privateKeyOf, readSeed } from "./developer-keys.mjs";

const root = join(import.meta.dirname, "..");

/** The same function that the app checks with. */
async function messageFunction() {
  const { outputFiles } = await build({
    entryPoints: [join(root, "apps/api/src/developer-code.ts")],
    bundle: true,
    write: false,
    platform: "node",
    format: "esm"
  });
  const { developerMessage } = await import(
    `data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString("base64")}`
  );
  return developerMessage;
}

async function main() {
  const { values, positionals } = parseArgs({ options: { build: { type: "string" } }, allowPositionals: true });
  if (positionals.length !== 1) throw new Error("Uso: pnpm developer:code <string> [--build <version>]");
  const version = values.build ?? JSON.parse(readFileSync(join(root, "apps/mobile/app.json"), "utf8")).expo.version;
  // pnpm always runs it from the root of the repository.
  const seed = readSeed(version, ".developer-keys");
  if (!seed) {
    throw new Error(`No hay semilla para la versión ${version}: se crea al empaquetar (pnpm package:desktop)`);
  }
  const developerMessage = await messageFunction();
  console.log(sign(null, developerMessage(positionals[0], version, new Date()), privateKeyOf(seed)).toString("base64url"));
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
