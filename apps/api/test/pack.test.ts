import { afterEach, describe, expect, it, vi } from "vitest";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LEARN_PATH } from "@learn/content";
import { LatestMaterial, MaterialPack, MaterialVersions, pathLessons } from "@learn/shared";
// @ts-expect-error plain script without types
import { packMaterial } from "../../../scripts/pack-material.mjs";
import { buildApp } from "../src/server.js";

const cleanups: (() => Promise<void> | void)[] = [];
afterEach(async () => {
  for (const clean of cleanups.splice(0).reverse()) await clean();
});

function newFolder() {
  const dir = mkdtempSync(join(tmpdir(), "learn-pack-"));
  cleanups.push(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

/** Serves a folder as the published page. */
async function serve(dir: string, failWith?: number) {
  const server = createServer((req, reply) => {
    const file = join(dir, req.url!.slice(1));
    if (failWith) reply.writeHead(failWith).end();
    else if (existsSync(file)) reply.end(readFileSync(file));
    else reply.writeHead(404).end();
  });
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  cleanups.push(() => new Promise((done) => (server.close(() => done()), server.closeAllConnections())));
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}/`;
}

const pathOf = (version: string) => ({ ...structuredClone(LEARN_PATH), version });
const scenes = {
  nuevo: { label: "Diagrama", draws: [], boxes: { a: [1, 1, 50, 20, "A"] }, beats: [{ caption: "c", ops: [] }] }
};

function pack(options: Record<string, unknown>) {
  return packMaterial({
    scenes,
    minApp: "0.2.0",
    notes: "Primera <b>",
    date: "2026-01-02",
    imagesDir: "missing",
    ...options
  });
}

const json = (dir: string, file: string) => JSON.parse(readFileSync(join(dir, file), "utf8"));

describe("material pack script", () => {
  it("writes a first version that the app can download and use", async () => {
    const [out, images, empty] = [join(newFolder(), "material"), newFolder(), newFolder()];
    writeFileSync(join(images, "foto.png"), "picture");
    writeFileSync(join(images, "sin-usar.png"), "unused");
    const path = pathOf("98.0.0");
    path.stages[0]!.topics[0]!.lessons[0]!.cards![0]!.image = { name: "foto.png", alt: "Una foto" };
    await pack({ path, url: await serve(empty), out, imagesDir: images });

    const latest = LatestMaterial.parse(json(out, "latest.json"));
    const body = readFileSync(join(out, latest.file));
    expect(latest).toMatchObject({ version: "98.0.0", minApp: "0.2.0", notes: "Primera <b>", size: body.length });
    expect(latest.sha256).toBe(createHash("sha256").update(body).digest("hex"));
    expect(latest.images.map((image) => image.name)).toEqual(["foto.png"]);
    expect(MaterialPack.parse(JSON.parse(body.toString())).scenes).toEqual(scenes);
    expect(MaterialVersions.parse(json(out, "versions.json"))).toEqual([
      { version: "98.0.0", date: "2026-01-02", notes: "Primera <b>", phases: pathLessons(LEARN_PATH).length }
    ]);
    const page = readFileSync(join(out, "index.html"), "utf8");
    for (const text of ["98.0.0", "2026-01-02", "Primera &lt;b&gt;", "github.com/Kevin-Arias-Lizarazo/learn/releases/latest"]) {
      expect(page).toContain(text);
    }
    expect(readdirSync(out).sort()).toEqual(["images", "index.html", "latest.json", "material-98.0.0.json", "versions.json"]);

    const dir = newFolder();
    const { app, db } = await buildApp({ dbPath: join(dir, "test.db"), materialDir: join(dir, "material"), materialUrl: await serve(out), appVersion: "0.2.0" });
    cleanups.push(async () => {
      await app.close();
      db.close();
    });
    await vi.waitFor(async () => expect((await app.inject({ url: "/material" })).json().status).toBe("ready"), { timeout: 8000 });
    await app.inject({ method: "POST", url: "/material/apply" });
    expect((await app.inject({ url: "/material/images/foto.png" })).body).toBe("picture");
  });

  it("adds a newer version on top of the published ones", async () => {
    const [published, out] = [join(newFolder(), "a"), join(newFolder(), "b")];
    await pack({ path: pathOf("98.0.0"), url: await serve(newFolder()), out: published });
    await pack({ path: pathOf("98.1.0"), url: await serve(published), out, notes: "Segunda", date: "2026-02-03" });
    expect(json(out, "versions.json").map((item: { version: string }) => item.version)).toEqual(["98.1.0", "98.0.0"]);
    expect(json(out, "latest.json").version).toBe("98.1.0");
  });

  it("refuses the same or an older version, lost ids and an unreadable published page, and writes nothing", async () => {
    const published = join(newFolder(), "a");
    await pack({ path: pathOf("98.0.0"), url: await serve(newFolder()), out: published });
    const url = await serve(published);
    const out = join(newFolder(), "b");
    mkdirSync(out);
    writeFileSync(join(out, "before.txt"), "kept");

    await expect(pack({ path: pathOf("98.0.0"), url, out })).rejects.toThrow("98.0.0");
    await expect(pack({ path: pathOf("97.0.0"), url, out })).rejects.toThrow("98.0.0");

    const lostExercise = pathOf("98.1.0");
    const lesson = lostExercise.stages[0]!.topics[0]!.lessons[0]!;
    const { id } = lesson.exercises[0]!;
    lesson.exercises[0]!.id = "otro";
    await expect(pack({ path: lostExercise, url, out })).rejects.toThrow(id);
    const lostLesson = pathOf("98.1.0");
    lostLesson.stages[0]!.topics[0]!.lessons[0]!.id = "otra";
    await expect(pack({ path: lostLesson, url, out })).rejects.toThrow(lesson.id);

    await expect(pack({ path: pathOf("98.1.0"), url: await serve(published, 500), out })).rejects.toThrow("500");
    expect(readdirSync(out)).toEqual(["before.txt"]);
  });

  it("refuses to lose a published project and accepts a publication from before them", async () => {
    const withProjects = (version: string, ...ids: string[]) => ({
      ...pathOf(version),
      projects: ids.map((id) => ({
        id,
        stageId: LEARN_PATH.stages[0]!.id,
        title: "Eco",
        statement: ["Mostrá lo que leas."],
        tests: ["1", "2"].map((n) => ({ inputs: [n], output: [n] })),
        solution: ["INICIO", "LEER n", "ESCRIBIR n", "FIN"],
        requires: []
      }))
    });
    const [first, second, out] = [newFolder(), newFolder(), newFolder()].map((dir) => join(dir, "a")) as [string, string, string];
    await pack({ path: pathOf("98.0.0"), url: await serve(newFolder()), out: first });
    const file = join(first, "material-98.0.0.json");
    const old = json(first, "material-98.0.0.json");
    delete old.path.projects;
    writeFileSync(file, JSON.stringify(old));
    await pack({ path: withProjects("98.1.0", "eco-1", "eco-2"), url: await serve(first), out: second });
    expect(json(second, "material-98.1.0.json").path.projects).toHaveLength(2);

    const url = await serve(second);
    await expect(pack({ path: withProjects("98.2.0", "eco-1"), url, out })).rejects.toThrow("eco-2");
    expect(existsSync(out)).toBe(false);
    await pack({ path: withProjects("98.2.0", "eco-3", "eco-2", "eco-1"), url, out });
    expect(json(out, "latest.json").version).toBe("98.2.0");
  });

  it("asks for the notes and the app version on the command line", async () => {
    const script = join(import.meta.dirname, "../../../scripts/pack-material.mjs");
    const { code, stderr } = await new Promise<{ code: unknown; stderr: string }>((done) =>
      execFile(process.execPath, [script, "--notes", "x"], (error, _stdout, text) => done({ code: error?.code, stderr: text }))
    );
    expect(code).toBe(1);
    expect(stderr).toContain('pnpm material:pack --min-app 0.2.0 --notes "Qué trae"');
  });
});
