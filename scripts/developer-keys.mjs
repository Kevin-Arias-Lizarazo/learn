/**
 * Keys of the developer mode. Each app version has a random seed that stays on
 * this computer; the build only gets the public key, which checks codes but
 * cannot make them. The seed is never printed.
 */
import { createPrivateKey, createPublicKey, randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** What goes before the 32 bytes of an Ed25519 private key in PKCS #8. */
const PKCS8_PREFIX = Buffer.from("302e020100300506032b657004220420", "hex");

/** The seed of a version, or null when it was never created. */
export function readSeed(version, dir) {
  const file = join(dir, `${version}.seed`);
  if (!existsSync(file)) return null;
  const text = readFileSync(file, "utf8").trim();
  if (!/^[0-9a-f]{64}$/.test(text)) throw new Error(`La semilla ${file} está dañada`);
  return Buffer.from(text, "hex");
}

/** The seed of a version, created the first time. */
export function ensureSeed(version, dir) {
  const existing = readSeed(version, dir);
  if (existing) return existing;
  const seed = randomBytes(32);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, `${version}.seed`), seed.toString("hex"), { flag: "wx", mode: 0o600 });
  return seed;
}

export const privateKeyOf = (seed) =>
  createPrivateKey({ key: Buffer.concat([PKCS8_PREFIX, seed]), format: "der", type: "pkcs8" });

/** Raw public key in base64url, as the app expects it. */
export const publicKeyOf = (seed) => createPublicKey(privateKeyOf(seed)).export({ format: "jwk" }).x;

/** Files inside a folder that have the seed or the private key, in any usual writing. */
export function filesWithSecret(dir, seed) {
  const secrets = [seed, seed.toString("hex"), seed.toString("hex").toUpperCase()];
  for (const bytes of [seed, Buffer.concat([PKCS8_PREFIX, seed])]) {
    // Only whole groups: the last characters depend on what comes after.
    const whole = Math.floor(bytes.length / 3) * 4;
    secrets.push(bytes.toString("base64").slice(0, whole), bytes.toString("base64url").slice(0, whole));
  }
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))
    .filter((file) => {
      const data = readFileSync(file);
      return secrets.some((secret) => data.includes(secret));
    });
}
