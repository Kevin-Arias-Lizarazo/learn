/**
 * Writes the learning material to release/material/, ready to be published:
 * `pnpm material:pack --min-app 0.2.0 --notes "Qué trae"`.
 * It is compared with what is published now (MATERIAL_URL replaces the address).
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import {
  compareVersions,
  LatestMaterial,
  MATERIAL_FORMAT,
  MATERIAL_MAX_BYTES,
  MaterialPack,
  MaterialVersions,
  pathLessons
} from "../packages/shared/dist/index.js";

const root = join(import.meta.dirname, "..");
const RELEASES = "https://github.com/Kevin-Arias-Lizarazo/learn/releases/latest";

const sha256 = (data) => createHash("sha256").update(data).digest("hex");
const escapeHtml = (text) =>
  text.replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);

/** A published file, or null when it does not exist. */
async function published(url, file) {
  const answer = await fetch(new URL(file, url.endsWith("/") ? url : `${url}/`));
  if (answer.status === 404) return null;
  if (!answer.ok) throw new Error(`${answer.url} respondió ${answer.status}`);
  return answer.json();
}

/** What a new version cannot lose; material from before the projects has no list of them. */
const idsOf = (path) => [
  ...pathLessons(path).flatMap((lesson) => [lesson.id, ...lesson.exercises.map((exercise) => exercise.id)]),
  ...(path.projects ?? []).map((project) => project.id)
];

export async function packMaterial({ path, scenes, minApp, notes, date, url, imagesDir, out }) {
  const { version } = path;
  const pack = MaterialPack.parse({ format: MATERIAL_FORMAT, version, path, scenes });

  const previous = await published(url, "latest.json");
  let versions = [];
  if (previous) {
    if (compareVersions(version, previous.version) <= 0) {
      throw new Error(`La versión ${version} no es más nueva que la publicada (${previous.version}): subí CONTENT_VERSION`);
    }
    const [old, list] = [await published(url, previous.file), await published(url, "versions.json")];
    if (!old || !list) throw new Error("La publicación actual está incompleta");
    const ids = new Set(idsOf(path));
    const lost = idsOf(old.path).filter((id) => !ids.has(id));
    if (lost.length > 0) throw new Error(`Faltan fases, ejercicios o proyectos ya publicados: ${lost.join(", ")}`);
    versions = list;
  }

  const file = `material-${version}.json`;
  const body = JSON.stringify(pack);
  const names = new Set(pathLessons(path).flatMap((lesson) => (lesson.cards ?? []).flatMap((card) => card.image?.name ?? [])));
  const images = [...names].map((name) => ({ name, data: readFileSync(join(imagesDir, name)) }));
  const latest = LatestMaterial.parse({
    format: MATERIAL_FORMAT,
    version,
    minApp,
    file,
    sha256: sha256(body),
    size: Buffer.byteLength(body),
    images: images.map(({ name, data }) => ({ name, sha256: sha256(data), size: data.length })),
    notes
  });
  const total = latest.images.reduce((sum, image) => sum + image.size, latest.size);
  if (total > MATERIAL_MAX_BYTES) throw new Error(`El material pesa ${total} bytes y el máximo es ${MATERIAL_MAX_BYTES}`);
  versions = MaterialVersions.parse([{ version, date, notes, phases: pathLessons(path).length }, ...versions]);

  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, "images"), { recursive: true });
  for (const { name, data } of images) writeFileSync(join(out, "images", name), data);
  writeFileSync(join(out, file), body);
  writeFileSync(join(out, "latest.json"), JSON.stringify(latest, null, 2));
  writeFileSync(join(out, "versions.json"), JSON.stringify(versions, null, 2));
  writeFileSync(join(out, "index.html"), page(versions));
  return { first: !previous, latest, total };
}

function page(versions) {
  const items = versions.map(
    ({ version, date, notes, phases }) => `
    <li>
      <h2>${version}</h2>
      <p><time datetime="${date}">${date}</time> · ${phases} fases</p>
      <p>${escapeHtml(notes)}</p>
    </li>`
  );
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>learn · versiones</title>
  <style>
    body { font: 16px/1.5 system-ui, sans-serif; max-width: 40rem; margin: 0 auto; padding: 2rem 1rem; color: #e8ebff; background: #070b1a; }
    a { color: #4ce0ff; }
    ul { list-style: none; padding: 0; }
    li { border-top: 1px solid #2e3a74; padding: 1rem 0; }
    h2, p { margin: 0 0 .25rem; }
  </style>
</head>
<body>
  <h1>learn</h1>
  <p><a href="${RELEASES}">Descargá la app para Windows</a></p>
  <p>La app busca sola el material nuevo cuando la abrís: no hace falta descargarla de nuevo.</p>
  <h1>Versiones del material</h1>
  <ul>${items.join("")}
  </ul>
</body>
</html>
`;
}

/** The drawings of the app: TypeScript without screens, so it runs here once bundled. */
async function appScenes() {
  const { build } = await import("esbuild");
  const { outputFiles } = await build({
    entryPoints: [join(root, "apps/mobile/src/visuals/scenes/index.ts")],
    bundle: true,
    write: false,
    platform: "node",
    format: "esm"
  });
  const { SCENE_SOURCES } = await import(
    `data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString("base64")}`
  );
  return SCENE_SOURCES;
}

async function main() {
  const { values } = parseArgs({ options: { "min-app": { type: "string" }, notes: { type: "string" } } });
  if (!values["min-app"] || !values.notes) {
    throw new Error('Uso: pnpm material:pack --min-app 0.2.0 --notes "Qué trae"');
  }
  const { LEARN_PATH } = await import("../packages/content/dist/index.js");
  const out = join(root, "release/material");
  const { first, latest, total } = await packMaterial({
    path: LEARN_PATH,
    scenes: await appScenes(),
    minApp: values["min-app"],
    notes: values.notes,
    date: new Date().toISOString().slice(0, 10),
    url: process.env.MATERIAL_URL || "https://kevin-arias-lizarazo.github.io/learn/",
    imagesDir: join(root, "packages/content/images"),
    out
  });
  if (first) console.log("No hay nada publicado todavía: es la primera versión.");
  console.log(`${latest.file}: ${latest.size} bytes, ${latest.images.length} imágenes, ${total} bytes en total`);
  console.log(out);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
