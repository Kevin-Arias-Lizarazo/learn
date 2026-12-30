import { describe, expect, it } from "vitest";
import { generateKeyPairSync, sign } from "node:crypto";
import { developerMessage, isDeveloperCode } from "../src/developer-code.js";

const { publicKey, privateKey } = generateKeyPairSync("ed25519");
const challenge = "ABCDEFGH234567AB";
const now = new Date("2026-03-04T05:59:59.999Z");
const right = sign(null, Buffer.from(`learn-developer|${challenge}|1.2.3|2026-03-04T05`), privateKey).toString("base64url");
const check = (code: unknown, changes = {}) =>
  isDeveloperCode({ code, challenge, build: "1.2.3", publicKey: publicKey.export({ format: "jwk" }).x!, now, ...changes });

describe("developer codes", () => {
  it("signs the string, the build and the hour in UTC", () => {
    expect(developerMessage(challenge, "1.2.3", now).toString("utf8")).toBe(`learn-developer|${challenge}|1.2.3|2026-03-04T05`);
  });

  it("accepts the signature, also with spaces and line breaks", () => {
    expect(right).toHaveLength(86);
    expect(check(right)).toBe(true);
    expect(check(` ${right.slice(0, 30)}\r\n\t${right.slice(30)}\n`)).toBe(true);
  });

  it("refuses any other character in any position, even when it decodes to the same bytes", () => {
    for (let i = 0; i < right.length; i++) {
      expect(check(right.slice(0, i) + (right[i] === "A" ? "B" : "A") + right.slice(i + 1)), `${i}`).toBe(false);
    }
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    for (const char of letters.replace(right.at(-1)!, "")) expect(check(right.slice(0, -1) + char), char).toBe(false);
  });

  it("refuses other strings, builds, hours, lengths and types", () => {
    expect(check(right, { challenge: "ABCDEFGH234567AC" })).toBe(false);
    expect(check(right, { build: "1.2.4" })).toBe(false);
    expect(check(right, { now: new Date("2026-03-04T06:00:00.000Z") })).toBe(false);
    expect(check(right, { now: new Date("2026-03-04T04:59:59.999Z") })).toBe(false);
    for (const code of ["", " ", `${right}A`, `${right}==`, right.slice(1), "A".repeat(1_000_000), null, undefined, 7, [right]]) {
      expect(check(code)).toBe(false);
    }
  });
});
