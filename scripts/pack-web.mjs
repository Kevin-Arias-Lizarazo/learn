/**
 * Packs the web version as GitHub Pages serves it, in release/web:
 * `app/` is the app under /learn/app/ and `404.html` opens it at any address of it.
 * Copy both to the branch gh-pages to publish them. Usage: pnpm web:pack
 */
import { execSync } from "node:child_process";
import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BASE = "learn/app";
const root = join(import.meta.dirname, "..");
const out = join(root, "release/web");
const app = join(out, "app");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
execSync("pnpm build", { cwd: root, stdio: "inherit" });
// Without --clear the bundle of another configuration is used again.
execSync(`npx expo export --platform web --clear --output-dir "${app}"`, {
  cwd: join(root, "apps/mobile"),
  env: { ...process.env, EXPO_PUBLIC_API_URL: "none", EXPO_PUBLIC_WEB_BASE: BASE, CI: "1" },
  stdio: "inherit"
});

const bundles = join(app, "_expo/static/js/web");
const files = [join(app, "index.html"), ...readdirSync(bundles).map((name) => join(bundles, name))];
for (const file of files) {
  const text = readFileSync(file, "utf8")
    .replaceAll('"/_expo', `"/${BASE}/_expo`)
    .replaceAll('"/assets/', `"/${BASE}/assets/`);
  writeFileSync(file, text);
}
copyFileSync(join(app, "index.html"), join(out, "404.html"));
console.log(out);
