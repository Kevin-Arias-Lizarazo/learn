/**
 * Builds the downloadable version for Windows: `node scripts/package-desktop.mjs`.
 * The folder has the web app, the API in one file, its SQLite module and the
 * Node program that runs them, so nothing has to be installed.
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { build } from "esbuild";
import { ensureSeed, filesWithSecret, publicKeyOf } from "./developer-keys.mjs";

if (process.platform !== "win32") throw new Error("Este paquete se arma en Windows");

const root = join(import.meta.dirname, "..");
const { version } = JSON.parse(readFileSync(join(root, "apps/mobile/app.json"), "utf8")).expo;
const name = `learn-${version}-windows-x64`;
const out = join(root, "release", name);
const run = (command, cwd = root, env = {}) =>
  execFileSync(command, { cwd, shell: true, stdio: "inherit", env: { ...process.env, ...env } });

/** Signs the codes of the developer mode; only its public key goes into the build. */
const seed = ensureSeed(version, join(root, ".developer-keys"));

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "node_modules"), { recursive: true });

run("pnpm build");
// An empty address makes the web app call the same place it was opened from.
run(`npx expo export --platform web --clear --output-dir "${join(out, "web")}"`, join(root, "apps/mobile"), {
  EXPO_PUBLIC_API_URL: ""
});

await build({
  entryPoints: [join(root, "apps/api/src/desktop.ts")],
  outfile: join(out, "learn.mjs"),
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node22",
  external: ["better-sqlite3"],
  define: {
    // New material says which app it needs.
    "process.env.LEARN_APP_VERSION": JSON.stringify(version),
    "process.env.LEARN_DEVELOPER_KEY": JSON.stringify(publicKeyOf(seed)),
    // Only for running from source: the build has no way in without a code.
    "process.env.LEARN_DEVELOPER": '""'
  },
  banner: { js: 'import { createRequire } from "node:module"; const require = createRequire(import.meta.url);' }
});

// The SQLite module has a compiled part, so it travels as a folder.
const fromApi = createRequire(join(root, "apps/api/package.json"));
const sqlite = realpathSync(dirname(fromApi.resolve("better-sqlite3/package.json")));
const fromSqlite = createRequire(join(sqlite, "package.json"));
const bindings = realpathSync(dirname(fromSqlite.resolve("bindings/package.json")));
const uri = realpathSync(dirname(createRequire(join(bindings, "package.json")).resolve("file-uri-to-path/package.json")));
for (const [id, from, parts] of [
  ["better-sqlite3", sqlite, ["package.json", "LICENSE", "lib", "build/Release/better_sqlite3.node"]],
  ["bindings", bindings, ["package.json", "LICENSE.md", "bindings.js"]],
  ["file-uri-to-path", uri, ["package.json", "LICENSE", "index.js"]]
]) {
  for (const part of parts) {
    const target = join(out, "node_modules", id, part);
    mkdirSync(dirname(target), { recursive: true });
    cpSync(join(from, part), target, { recursive: true });
  }
}

// Opens the windows that a learner makes; learn.mjs looks for it beside itself.
copyFileSync(join(root, "apps/api/native/window.ps1"), join(out, "window.ps1"));
copyFileSync(process.execPath, join(out, "node.exe"));
const nodeLicense = join(dirname(process.execPath), "LICENSE");
if (!existsSync(nodeLicense)) throw new Error("Falta la licencia de Node junto a node.exe");
copyFileSync(nodeLicense, join(out, "LICENSE-node.txt"));
copyFileSync(join(root, "apps/mobile/assets/sounds/relax/CREDITS.md"), join(out, "CREDITS-music.md"));
copyFileSync(join(root, "apps/mobile/assets/sounds/CREDITS.md"), join(out, "CREDITS-sounds.md"));

const windowsText = (text) => text.replace(/\n/g, "\r\n");
writeFileSync(join(out, "learn.cmd"), windowsText('@echo off\ntitle learn\nchcp 65001 >nul\n"%~dp0node.exe" "%~dp0learn.mjs"\nif errorlevel 1 pause\n'));
writeFileSync(
  join(out, "LEEME.txt"),
  windowsText(`learn ${version}

1. Descomprimí toda la carpeta.
2. Doble clic en learn.cmd. Se abre el navegador en http://localhost:4321
3. Dejá abierta la ventana negra mientras jugás. Para salir, cerrala.

No hace falta instalar nada ni tener internet.
Con internet, la app busca sola secciones y fases nuevas, y te avisa cuando están listas.
Tu progreso queda en %LOCALAPPDATA%\\learn\\progress.db y no se borra al cambiar de versión.

Si Windows muestra un aviso, es porque el programa no está firmado:
"Más información" y después "Ejecutar de todas formas".
`)
);

const zip = `${out}.zip`;
rmSync(zip, { force: true });
const leaks = filesWithSecret(out, seed);
if (leaks.length > 0) throw new Error(`La clave del modo desarrollador quedó en el paquete: ${leaks.join(", ")}`);
run(`tar -a -c -f "${name}.zip" "${name}"`, join(root, "release"));
console.log(zip);
