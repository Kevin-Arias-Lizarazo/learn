/**
 * The editor of programs and its engine alone, to try them without the app, the
 * API or any stored progress: `pnpm playground` (PORT changes the address).
 */
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { join } from "node:path";
import { build } from "esbuild";

const here = import.meta.dirname;
const port = Number(process.env.PORT ?? 4500);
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

async function exercises() {
  const code = await bundle("node", "../packages/content/src/index.ts");
  const { LEARN_PATH } = await import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
  const pick = ({ id, prompt, statement, starter, mustUse, avoid, tests, solution }) => ({
    id,
    prompt: prompt ?? statement.join("\n\n"),
    starter,
    mustUse,
    avoid,
    tests,
    solution
  });
  return LEARN_PATH.stages.flatMap((stage) => [
    ...stage.topics.flatMap((topic) =>
      topic.lessons
        .flatMap((lesson) => lesson.exercises)
        .filter((exercise) => exercise.kind === "write_code")
        .map((exercise) => ({ ...pick(exercise), group: stage.title, title: topic.title }))
    ),
    ...(LEARN_PATH.projects ?? [])
      .filter((project) => project.stageId === stage.id)
      .map((project) => ({ ...pick(project), group: stage.title, title: `Proyecto: ${project.title}` }))
  ]);
}

const [list, client] = await Promise.all([exercises(), bundle("browser", "playground/client.ts")]);
const answers = {
  "/": ["text/html; charset=utf-8", readFileSync(join(here, "playground/index.html"), "utf8")],
  "/client.js": ["text/javascript; charset=utf-8", client],
  "/exercises.json": ["application/json; charset=utf-8", JSON.stringify(list)]
};

const url = `http://localhost:${port}`;
createServer((request, response) => {
  const answer = answers[new URL(request.url, url).pathname];
  response.writeHead(answer ? 200 : 404, { "Content-Type": answer?.[0] ?? "text/plain", "Cache-Control": "no-store" });
  response.end(answer?.[1] ?? "");
}).listen(port, "localhost", () => {
  console.log(`Editor de programas en ${url} (${list.length} ejercicios). Ctrl+C para cerrar.`);
  if (process.platform === "win32" && !process.env.NO_BROWSER) {
    spawn("explorer.exe", [url], { detached: true, stdio: "ignore" }).unref();
  }
});
