/**
 * Programs as blocks, to try them without the app: `node scripts/blocks.mjs`
 * (PORT changes the address).
 */
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { join } from "node:path";
import { build } from "esbuild";

const here = import.meta.dirname;
const port = Number(process.env.PORT ?? 4600);
// From the source, so what is being changed can be tried without building.
const alias = { "@learn/shared": join(here, "../packages/shared/src/index.ts") };

async function bundle(platform, entry) {
  const { outputFiles } = await build({
    entryPoints: [join(here, entry)],
    bundle: true,
    write: false,
    format: "esm",
    target: "es2022",
    logLevel: "error",
    // The engine takes its schemas from the package that depends on them.
    nodePaths: [join(here, "../packages/shared/node_modules")],
    platform,
    alias
  });
  return outputFiles[0].text;
}

/** One way of doing each exercise, to see the programs of the course as blocks. */
async function programs() {
  const code = await bundle("node", "../packages/content/src/index.ts");
  const { LEARN_PATH } = await import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
  return LEARN_PATH.stages.flatMap(({ title: group, topics }) =>
    topics.flatMap(({ title, lessons }) =>
      lessons
        .flatMap(({ exercises }) => exercises)
        .filter(({ kind }) => kind === "write_code")
        .map(({ id, solution }) => ({ id, group, title, code: solution.join("\n") }))
    )
  );
}

/** The styles of the pieces of a window live with the page of the playground. */
const windowStyles = readFileSync(join(here, "playground/index.html"), "utf8")
  .split(/\r?\n/)
  .filter((line) => /^\s*\.(window|piece|moved|texto|dibujo|boton|campo|lienzo)\b/.test(line))
  .join("\n");

const [list, client] = await Promise.all([programs(), bundle("browser", "blocks/client.ts")]);
const answers = {
  "/": ["text/html; charset=utf-8", readFileSync(join(here, "blocks/index.html"), "utf8")],
  "/client.js": ["text/javascript; charset=utf-8", client],
  "/style.css": ["text/css; charset=utf-8", readFileSync(join(here, "blocks/style.css"), "utf8")],
  "/window.css": ["text/css; charset=utf-8", windowStyles],
  "/programs.json": ["application/json; charset=utf-8", JSON.stringify(list)]
};

const url = `http://localhost:${port}`;
createServer((request, response) => {
  const answer = answers[new URL(request.url, url).pathname];
  response.writeHead(answer ? 200 : 404, { "Content-Type": answer?.[0] ?? "text/plain", "Cache-Control": "no-store" });
  response.end(answer?.[1] ?? "");
}).listen(port, "localhost", () => {
  console.log(`Bloques en ${url} (${list.length} programas del curso). Ctrl+C para cerrar.`);
  if (process.platform === "win32" && !process.env.NO_BROWSER) {
    spawn("explorer.exe", [url], { detached: true, stdio: "ignore" }).unref();
  }
});
