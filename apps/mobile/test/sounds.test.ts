import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { TRACKS } from "../src/audio/catalog";
import {
  FEEDBACK_FILES,
  FEEDBACK_KINDS,
  FEEDBACK_VOLUMES,
  SFX_FILES,
  SFX_KINDS,
  SFX_VOLUME
} from "../src/audio/manifest";

const SOUNDS_DIR = join(__dirname, "..", "assets", "sounds");

interface Wav {
  sampleRate: number;
  channels: number;
  bits: number;
  samples: Float32Array;
  duration: number;
}

function readWav(file: string): Wav {
  const buffer = readFileSync(join(SOUNDS_DIR, file));
  expect(buffer.toString("ascii", 0, 4)).toBe("RIFF");
  expect(buffer.toString("ascii", 8, 12)).toBe("WAVE");
  expect(buffer.toString("ascii", 12, 16)).toBe("fmt ");
  const channels = buffer.readUInt16LE(22);
  const sampleRate = buffer.readUInt32LE(24);
  const bits = buffer.readUInt16LE(34);
  const dataMarker = buffer.indexOf("data", 36, "ascii");
  const dataSize = buffer.readUInt32LE(dataMarker + 4);
  expect(bits).toBe(16);
  expect(dataSize % 2).toBe(0);
  const count = dataSize / 2;
  const samples = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    samples[i] = buffer.readInt16LE(dataMarker + 8 + i * 2) / 32768;
  }
  return {
    sampleRate,
    channels,
    bits,
    samples,
    duration: count / sampleRate
  };
}

function peak(samples: Float32Array): number {
  let max = 0;
  for (const value of samples) max = Math.max(max, Math.abs(value));
  return max;
}

function rms(samples: Float32Array): number {
  let sum = 0;
  for (const value of samples) sum += value * value;
  return Math.sqrt(sum / Math.max(1, samples.length));
}

/** Rough dominant frequency from zero crossings (harmonics below 0.5 keep it exact). */
function crossingFrequency(samples: Float32Array, sampleRate: number): number {
  let crossings = 0;
  let previousSign = Math.sign(samples[0] ?? 0);
  for (let i = 1; i < samples.length; i += 1) {
    const value = samples[i] ?? 0;
    const sign = Math.sign(value);
    if (sign !== 0 && sign !== previousSign) {
      crossings += 1;
      previousSign = sign;
    }
  }
  const duration = samples.length / sampleRate;
  return crossings / 2 / duration;
}

function totalSize(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) total += totalSize(path);
    else total += statSync(path).size;
  }
  return total;
}

describe("soundscape manifest", () => {
  it("maps every sfx and feedback kind to an existing file", () => {
    expect(Object.keys(SFX_FILES).sort()).toEqual([...SFX_KINDS].sort());
    expect(Object.keys(FEEDBACK_FILES).sort()).toEqual([...FEEDBACK_KINDS].sort());
    for (const file of [...Object.values(SFX_FILES), ...Object.values(FEEDBACK_FILES)]) {
      expect(existsSync(join(SOUNDS_DIR, file)), file).toBe(true);
    }
  });

  it("references every generated effect from the runtime source map", () => {
    const sources = readFileSync(
      join(__dirname, "..", "src", "audio", "sources.ts"),
      "utf8"
    );
    for (const file of [...Object.values(SFX_FILES), ...Object.values(FEEDBACK_FILES)]) {
      expect(sources, file).toContain(file);
    }
  });

  it("lowers the default effects volumes", () => {
    expect(SFX_VOLUME).toBeGreaterThan(0);
    expect(SFX_VOLUME).toBeLessThanOrEqual(0.4);
    for (const kind of FEEDBACK_KINDS) {
      expect(FEEDBACK_VOLUMES[kind], kind).toBeGreaterThan(0);
      expect(FEEDBACK_VOLUMES[kind], kind).toBeLessThanOrEqual(0.45);
    }
  });
});

describe("generated ambient removal", () => {
  it("ships no generated ambient loops and no generator for them", () => {
    expect(readdirSync(SOUNDS_DIR).filter((file) => file.startsWith("ambient-"))).toEqual([]);
    const script = readFileSync(
      join(__dirname, "..", "scripts", "generate-sounds.mjs"),
      "utf8"
    );
    expect(script).not.toMatch(/ambient-/i);
    expect(script).not.toMatch(/AMBIENT_SECONDS/);
  });
});

describe("kalimba effects", () => {
  for (const kind of SFX_KINDS) {
    it(`sfx ${kind}: quiet, clean and short`, () => {
      assertGentle(readWav(SFX_FILES[kind]), kind);
    });
  }

  for (const kind of FEEDBACK_KINDS) {
    it(`feedback ${kind}: quiet, clean and short`, () => {
      assertGentle(readWav(FEEDBACK_FILES[kind]), kind);
    });
  }

  it("keeps diagram beats quieter than the answers", () => {
    const answer = peak(readWav(FEEDBACK_FILES.correct).samples);
    for (const kind of SFX_KINDS.filter((item) => item !== "unlock")) {
      expect(peak(readWav(SFX_FILES[kind]).samples), kind).toBeLessThan(answer);
    }
  });

  it("keeps the wrong sound neutral: one lower note, not a buzzer", () => {
    const wrong = readWav(FEEDBACK_FILES.wrong);
    const tap = readWav(FEEDBACK_FILES.tap);
    const body = (wav: Wav) =>
      wav.samples.slice(Math.floor(wav.sampleRate * 0.05), Math.floor(wav.sampleRate * 0.25));
    const wrongPitch = crossingFrequency(body(wrong), wrong.sampleRate);
    expect(wrongPitch).toBeGreaterThan(120);
    expect(wrongPitch).toBeLessThan(crossingFrequency(body(tap), tap.sampleRate));
  });

  it("credits the recording the effects come from", () => {
    const credits = readFileSync(join(SOUNDS_DIR, "CREDITS.md"), "utf8");
    expect(credits).toContain("https://freesound.org/s/691805/");
    expect(credits).toContain("CC0");
  });
});

/** A plucked note starts fast by nature; it must still be quiet and click free. */
function assertGentle(wav: Wav, name: string): void {
  expect(wav.channels, name).toBe(1);
  expect(wav.sampleRate, name).toBe(22050);
  expect(wav.duration, name).toBeGreaterThan(0.1);
  expect(wav.duration, name).toBeLessThan(2);
  expect(peak(wav.samples), `${name} low level`).toBeLessThanOrEqual(0.27);
  expect(peak(wav.samples), `${name} audible`).toBeGreaterThan(0.1);
  expect(rms(wav.samples), `${name} rms`).toBeGreaterThan(0.005);
  expect(Math.abs(wav.samples[0] ?? 0), `${name} start`).toBeLessThan(0.01);
  expect(Math.abs(wav.samples[wav.samples.length - 1] ?? 0), `${name} end`).toBeLessThan(0.01);
}

describe("sound asset budget and recordings", () => {
  it("keeps all sound assets together under 6 MB", () => {
    expect(totalSize(SOUNDS_DIR)).toBeLessThan(6 * 1024 * 1024);
  });

  it("keeps the approved recordings in their credits folder", () => {
    for (const track of Object.values(TRACKS)) {
      expect(track.file).toMatch(/\.mp3$/);
      expect(statSync(join(SOUNDS_DIR, "relax", track.file)).size).toBeGreaterThan(100_000);
    }
  });
});
