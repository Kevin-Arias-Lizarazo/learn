import { createPublicKey, verify } from "node:crypto";

/**
 * Codes that unlock the developer mode. The signing script bundles this file,
 * so what is signed and what is checked are always the same.
 */
export function developerMessage(challenge: string, build: string, now: Date): Buffer {
  // The hour in UTC, without minutes: a code lasts until the hour changes.
  return Buffer.from(`learn-developer|${challenge}|${build}|${now.toISOString().slice(0, 13)}`, "utf8");
}

export interface DeveloperCheck {
  code: unknown;
  challenge: string;
  build: string;
  /** Raw Ed25519 public key in base64url. */
  publicKey: string;
  now: Date;
}

export function isDeveloperCode({ code, challenge, build, publicKey, now }: DeveloperCheck): boolean {
  if (typeof code !== "string") return false;
  const text = code.replace(/\s+/g, "");
  if (text.length !== 86) return false;
  const signature = Buffer.from(text, "base64url");
  // Several texts can decode to the same bytes; only the one that was given is right.
  if (signature.toString("base64url") !== text) return false;
  const key = createPublicKey({ key: { kty: "OKP", crv: "Ed25519", x: publicKey }, format: "jwk" });
  return verify(null, developerMessage(challenge, build, now), key, signature);
}
