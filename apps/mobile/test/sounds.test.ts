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

function peakTime(samples: Float32Array, sampleRate: number): number {
  let index = 0;
  let max = 0;
  for (let i = 0; i < samples.length; i += 1) {
    const value = Math.abs(samples[i] ?? 0);
    if (value > max) {
      max = value;
      index = i;
    }
  }
  return index / sampleRate;
}

function maxStep(samples: Float32Array): number {
  let max = 0;
  for (let i = 1; i < samples.length; i += 1) {
    const delta = Math.abs((samples[i] ?? 0) - (samples[i - 1] ?? 0));
    if (delta > max) max = delta;
  }
  return max;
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

describe("generated effects and feedback sounds", () => {
  for (const kind of SFX_KINDS) {
    it(`sfx ${kind}: subtle, soft and short`, () => {
      const wav = readWav(SFX_FILES[kind]);
      assertSoft(wav, kind, 0.25);
    });
  }

  for (const kind of FEEDBACK_KINDS) {
    it(`feedback ${kind}: soft, low level and short`, () => {
      const wav = readWav(FEEDBACK_FILES[kind]);
      assertSoft(wav, kind, 0.32);
    });
  }

  it("keeps the wrong sound neutral: one soft, low, steady tone", () => {
    const wav = readWav(FEEDBACK_FILES.wrong);
    expect(wav.duration).toBeLessThanOrEqual(0.4);
    const audible = Array.from(wav.samples.slice(0, Math.floor(wav.samples.length * 0.85)));
    const half = Math.floor(audible.length / 2);
    const first = crossingFrequency(Float32Array.from(audible.slice(0, half)), wav.sampleRate);
    const second = crossingFrequency(Float32Array.from(audible.slice(half)), wav.sampleRate);
    expect(first).toBeGreaterThan(120);
    expect(first).toBeLessThan(450);
    expect(Math.abs(first - second) / first).toBeLessThan(0.2);
  });
});

function assertSoft(wav: Wav, name: string, maxPeak: number): void {
  expect(wav.channels, name).toBe(1);
  expect(wav.sampleRate, name).toBe(22050);
  expect(wav.duration, name).toBeGreaterThan(0.04);
  expect(wav.duration, name).toBeLessThan(0.7);

  const amplitude = peak(wav.samples);
  expect(amplitude, `${name} low level`).toBeLessThanOrEqual(maxPeak);
  expect(amplitude, `${name} audible`).toBeGreaterThan(0.06);
  expect(rms(wav.samples), `${name} rms`).toBeGreaterThan(0.012);

  // Slow attack: the loudest sample arrives well after the start, never a click.
  expect(peakTime(wav.samples, wav.sampleRate), `${name} attack`).toBeGreaterThanOrEqual(0.006);
  expect(Math.abs(wav.samples[0] ?? 0), `${name} start`).toBeLessThan(0.01);
  expect(Math.abs(wav.samples[wav.samples.length - 1] ?? 0), `${name} end`).toBeLessThan(0.01);

  // No harsh highs or buzz: the waveform never jumps steeply and the pitch stays low.
  expect(maxStep(wav.samples), `${name} smooth`).toBeLessThanOrEqual(amplitude * 0.24);
  expect(crossingFrequency(wav.samples, wav.sampleRate), `${name} low pitch`).toBeLessThan(700);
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
