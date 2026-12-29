import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LEARN_PATH } from "@learn/content";
import {
  compareVersions,
  ImageName,
  LatestMaterial,
  MATERIAL_MAX_BYTES,
  MaterialPack,
  type MaterialPath,
  type MaterialResponse
} from "@learn/shared";

/**
 * The learning material in use: the newest of the one inside the build and the
 * one downloaded before. A newer published pack is downloaded in the background
 * and waits until the learner applies it or the program starts again.
 */
export interface MaterialOptions {
  /** Folder of the downloaded material; without it only the bundled one is used. */
  dir?: string;
  /** Published folder; without it nothing is downloaded. */
  url?: string;
  appVersion: string;
}

export interface Material {
  readonly path: MaterialPath;
  readonly scenes: MaterialPack["scenes"];
  state(): MaterialResponse;
  /** Downloads a newer pack if there is one. Never fails: the result is in the state. */
  check(): Promise<void>;
  /** Uses the downloaded pack, if any, from now on. */
  apply(): void;
  /** A published image of the material in use, or null. */
  image(name: string): Promise<Buffer | null>;
  close(): void;
}

const INDEX_TIMEOUT_MS = 10_000;
const DOWNLOAD_TIMEOUT_MS = 5 * 60_000;

/** The server could not be reached or the connection was cut. */
class OfflineError extends Error {}

/** Only encrypted addresses, except on this computer. */
function publishedAddress(text: string): URL {
  const url = new URL(text.endsWith("/") ? text : `${text}/`);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) {
    throw new Error(`Address not allowed: ${text}`);
  }
  return url;
}

export function openMaterial({ dir, url, appVersion }: MaterialOptions): Material {
  type Pack = Pick<MaterialPack, "version" | "path" | "scenes">;
  // The drawings of the bundled path are inside the app.
  let current: Pack = { version: LEARN_PATH.version, path: LEARN_PATH, scenes: {} };
  const stored = dir ? readStored(dir) : null;
  if (stored && compareVersions(stored.version, current.version) >= 0) current = stored;
  if (dir) removeOldImages(dir, current.version);

  let next: { pack: Pack; notes: string } | undefined;
  let status: MaterialResponse["status"] = "current";
  const closing = new AbortController();

  /** Reads an answer without ever holding more than `limit` bytes. */
  async function download(address: URL, limit: number, timeout: number): Promise<Buffer> {
    const chunks: Uint8Array[] = [];
    let size = 0;
    try {
      const answer = await fetch(address, {
        // A redirect could lead to an address that is not allowed.
        redirect: "manual",
        signal: AbortSignal.any([closing.signal, AbortSignal.timeout(timeout)])
      });
      if (answer.status === 200 && answer.body) {
        for await (const chunk of answer.body) {
          size += chunk.length;
          if (size > limit) break;
          chunks.push(chunk);
        }
      } else {
        await answer.body?.cancel();
        size = -1;
      }
    } catch (cause) {
      throw new OfflineError(`No answer from ${address}`, { cause });
    }
    if (size < 0 || size > limit) throw new Error(`Unusable answer from ${address}`);
    return Buffer.concat(chunks);
  }

  async function downloadChecked(address: URL, expected: { size: number; sha256: string }): Promise<Buffer> {
    const data = await download(address, expected.size, DOWNLOAD_TIMEOUT_MS);
    if (data.length !== expected.size || createHash("sha256").update(data).digest("hex") !== expected.sha256) {
      throw new Error(`${address} is not the published file`);
    }
    return data;
  }

  async function update(folder: string, base: URL): Promise<MaterialResponse["status"]> {
    const index = await download(new URL("latest.json", base), 1024 * 1024, INDEX_TIMEOUT_MS);
    const latest = LatestMaterial.parse(JSON.parse(index.toString("utf8")));
    if (compareVersions(latest.version, current.version) <= 0) return "current";
    if (compareVersions(latest.minApp, appVersion) > 0) return "app-too-old";
    if (latest.images.reduce((sum, image) => sum + image.size, latest.size) > MATERIAL_MAX_BYTES) {
      throw new Error("Material too big");
    }

    const body = await downloadChecked(new URL(latest.file, base), latest);
    const pack = MaterialPack.parse(JSON.parse(body.toString("utf8")));
    if (pack.version !== latest.version) throw new Error("Pack of another version");
    const images: [string, Buffer][] = [];
    for (const image of latest.images) {
      images.push([image.name, await downloadChecked(new URL(`images/${image.name}`, base), image)]);
    }

    // Nothing points to the new images until the pack takes its place.
    mkdirSync(imagesDir(folder, pack.version), { recursive: true });
    for (const [name, data] of images) writeFileSync(join(imagesDir(folder, pack.version), name), data);
    const temporary = join(folder, "current.json.tmp");
    writeFileSync(temporary, body);
    renameSync(temporary, join(folder, "current.json"));
    next = { pack, notes: latest.notes };
    return "ready";
  }

  return {
    get path() {
      return current.path;
    },
    get scenes() {
      return current.scenes;
    },
    state: () => ({
      version: current.version,
      status,
      ...(next ? { next: { version: next.pack.version, notes: next.notes } } : {})
    }),
    async check() {
      if (!dir || !url) return;
      status = "checking";
      try {
        status = await update(dir, publishedAddress(url));
      } catch (error) {
        status = error instanceof OfflineError ? "offline" : "failed";
      }
    },
    apply() {
      if (!next) return;
      current = next.pack;
      next = undefined;
      status = "current";
    },
    async image(name) {
      if (!dir || !ImageName.safeParse(name).success) return null;
      return readFile(join(imagesDir(dir, current.version), name)).catch(() => null);
    },
    close: () => closing.abort()
  };
}

const imagesDir = (dir: string, version: string) => join(dir, `images-${version}`);

function readStored(dir: string): MaterialPack | null {
  try {
    return MaterialPack.parse(JSON.parse(readFileSync(join(dir, "current.json"), "utf8")));
  } catch {
    return null;
  }
}

/** Images of versions replaced in an earlier run. */
function removeOldImages(dir: string, version: string): void {
  try {
    for (const name of readdirSync(dir)) {
      if (name.startsWith("images-") && name !== `images-${version}`) {
        rmSync(join(dir, name), { recursive: true, force: true });
      }
    }
  } catch {
    // Only disk space is lost; it is tried again on the next start.
  }
}
