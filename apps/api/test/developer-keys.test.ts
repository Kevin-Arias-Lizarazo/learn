import { afterEach, describe, expect, it } from "vitest";
import { execFile } from "node:child_process";
import { createPrivateKey, randomBytes } from "node:crypto";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build } from "esbuild";
// @ts-expect-error plain script without types
import { ensureSeed, filesWithSecret, privateKeyOf, publicKeyOf } from "../../../scripts/developer-keys.mjs";
import { isDeveloperCode } from "../src/developer-code.js";

const root = join(import.meta.dirname, "../../..");
const CHALLENGE = "ABCDEFGH234567AB";
const folders: string[] = [];
afterEach(() => {
  for (const dir of folders.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function newFolder() {
  const dir = mkdtempSync(join(tmpdir(), "learn-keys-"));
  folders.push(dir);
  return dir;
}

/** Runs the command as `pnpm developer:code` does, from another folder. */
function run(cwd: string, ...args: string[]) {
  return new Promise<{ code: unknown; stdout: string; stderr: string }>((done) =>
    execFile(process.execPath, [join(root, "scripts/developer-code.mjs"), ...args], { cwd }, (error, stdout, stderr) =>
      done({ code: error?.code ?? 0, stdout, stderr })
    )
  );
}

describe("developer keys", () => {
  it("creates one seed per version and uses the same one the next time", () => {
    const dir = join(newFolder(), "keys");
    const seed: Buffer = ensureSeed("1.2.3", dir);
    expect(seed.length).toBe(32);
    expect(readdirSync(dir)).toEqual(["1.2.3.seed"]);
    expect(ensureSeed("1.2.3", dir).equals(seed)).toBe(true);
    expect(ensureSeed("1.2.4", dir).equals(seed)).toBe(false);
    expect(ensureSeed("1.2.3", dir).equals(seed)).toBe(true);
  });

  it("refuses a damaged seed without showing it", () => {
    const dir = newFolder();
    writeFileSync(join(dir, "1.2.3.seed"), "abc123");
    expect(() => ensureSeed("1.2.3", dir)).toThrow("1.2.3.seed");
    expect(() => ensureSeed("1.2.3", dir)).not.toThrow("abc123");
    expect(readFileSync(join(dir, "1.2.3.seed"), "utf8")).toBe("abc123");
  });

  it("finds the seed or the private key in any file, however it is written", () => {
    const seed = randomBytes(32);
    const der = privateKeyOf(seed).export({ format: "der", type: "pkcs8" }) as Buffer;
    const forms: Record<string, string | Buffer> = {
      raw: Buffer.concat([Buffer.from("x"), seed, Buffer.from("y")]),
      hex: `key="${seed.toString("hex")}"`,
      upper: seed.toString("hex").toUpperCase(),
      base64: seed.toString("base64"),
      base64url: seed.toString("base64url"),
      pem: privateKeyOf(seed).export({ format: "pem", type: "pkcs8" }) as string,
      der: der.toString("base64url")
    };
    const dir = newFolder();
    mkdirSync(join(dir, "web", "deep"), { recursive: true });
    writeFileSync(join(dir, "learn.mjs"), `const key = "${publicKeyOf(seed)}";`);
    expect(filesWithSecret(dir, seed)).toEqual([]);
    for (const [name, data] of Object.entries(forms)) writeFileSync(join(dir, "web", "deep", name), data);
    const found = Object.keys(forms).map((name) => join(dir, "web", "deep", name));
    expect(filesWithSecret(dir, seed).sort()).toEqual(found.sort());
  });

  it("gives the build a public key that only checks", async () => {
    const seed = randomBytes(32);
    const { outputFiles } = await build({
      entryPoints: [join(root, "apps/api/src/desktop.ts")],
      bundle: true,
      write: false,
      platform: "node",
      format: "esm",
      external: ["better-sqlite3"],
      define: { "process.env.LEARN_DEVELOPER_KEY": JSON.stringify(publicKeyOf(seed)), "process.env.LEARN_DEVELOPER": '""' }
    });
    const bundle = outputFiles[0]!.text;
    expect(bundle).toContain(publicKeyOf(seed));
    expect(bundle).not.toContain("LEARN_DEVELOPER");
    const dir = newFolder();
    writeFileSync(join(dir, "learn.mjs"), bundle);
    expect(filesWithSecret(dir, seed)).toEqual([]);
  });
});

describe("developer:code", () => {
  const { version } = JSON.parse(readFileSync(join(root, "apps/mobile/app.json"), "utf8")).expo;

  it("prints only a code that the app accepts, for its version or for another one", async () => {
    const dir = newFolder();
    for (const [build, args] of [[version, []], ["1.2.3", ["--build", "1.2.3"]]] as const) {
      const seed = ensureSeed(build, join(dir, ".developer-keys"));
      const before = new Date();
      const { code, stdout, stderr } = await run(dir, CHALLENGE, ...args);
      expect({ code, stderr }).toEqual({ code: 0, stderr: "" });
      expect(stdout).toMatch(/^[A-Za-z0-9_-]{86}\n$/);
      const accepted = [before, new Date()].some((now) =>
        isDeveloperCode({ code: stdout, challenge: CHALLENGE, build, publicKey: publicKeyOf(seed), now })
      );
      expect(accepted, build).toBe(true);
    }
  });

  it("fails clearly without a seed for the version, and creates none", async () => {
    const dir = newFolder();
    const { code, stdout, stderr } = await run(dir, CHALLENGE, "--build", "1.2.3");
    expect({ code, stdout }).toEqual({ code: 1, stdout: "" });
    expect(stderr.trim()).toBe("No hay semilla para la versión 1.2.3: se crea al empaquetar (pnpm package:desktop)");
    expect(readdirSync(dir)).toEqual([]);
  });

  it("asks for the text when it is missing", async () => {
    const { code, stderr } = await run(newFolder());
    expect(code).toBe(1);
    expect(stderr).toContain("Uso: pnpm developer:code <string> [--build <version>]");
  });
});

it("derives a real Ed25519 pair from the seed", () => {
  const seed = randomBytes(32);
  expect(createPrivateKey(privateKeyOf(seed).export({ format: "pem", type: "pkcs8" }) as string).asymmetricKeyType).toBe("ed25519");
  expect(Buffer.from(publicKeyOf(seed), "base64url")).toHaveLength(32);
});
