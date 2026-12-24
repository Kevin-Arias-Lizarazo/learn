import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { LESSON_SOUNDSCAPES } from "@learn/shared";
import {
  AMBIENT_SECONDS,
  FEEDBACK_FILES,
  SFX_FILES,
  SFX_KINDS,
  SOUNDSCAPE_FILES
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

describe("soundscape manifest", () => {
  it("maps every shared soundscape and every sfx kind to a file", () => {
    expect(Object.keys(SOUNDSCAPE_FILES).sort()).toEqual([...LESSON_SOUNDSCAPES].sort());
    expect(Object.keys(SFX_FILES).sort()).toEqual([...SFX_KINDS].sort());
    expect(Object.keys(AMBIENT_SECONDS).sort()).toEqual([...LESSON_SOUNDSCAPES].sort());
    for (const key of Object.keys(FEEDBACK_FILES)) {
      expect(existsSync(join(SOUNDS_DIR, FEEDBACK_FILES[key as keyof typeof FEEDBACK_FILES])))
        .toBe(true);
    }
  });

  it("references the ambient and sfx assets from the runtime source map", () => {
    const sources = readFileSync(
      join(__dirname, "..", "src", "audio", "sources.ts"),
      "utf8"
    );
    for (const file of [...Object.values(SOUNDSCAPE_FILES), ...Object.values(SFX_FILES)]) {
      expect(sources, file).toContain(file);
    }
  });
});

describe("generated ambient loops", () => {
  for (const name of LESSON_SOUNDSCAPES) {
    it(`${name}: 12-20s seamless mono loop, quiet peak`, () => {
      const file = SOUNDSCAPE_FILES[name];
      expect(existsSync(join(SOUNDS_DIR, file))).toBe(true);
      const wav = readWav(file);
      expect(wav.channels).toBe(1);
      expect(wav.sampleRate).toBe(22050);
      expect(wav.duration).toBeGreaterThanOrEqual(12);
      expect(wav.duration).toBeLessThanOrEqual(20);
      expect(Math.abs(wav.duration - AMBIENT_SECONDS[name])).toBeLessThan(0.05);

      const amplitude = peak(wav.samples);
      expect(amplitude, `${name} peak`).toBeLessThanOrEqual(0.5);
      expect(amplitude, `${name} audible`).toBeGreaterThan(0.05);
      expect(rms(wav.samples), `${name} rms`).toBeGreaterThan(0.015);

      const first = wav.samples[0] ?? 0;
      const last = wav.samples[wav.samples.length - 1] ?? 0;
      let maxDelta = 0;
      for (let i = 1; i < wav.samples.length; i += 1) {
        const prev = wav.samples[i - 1] ?? 0;
        const cur = wav.samples[i] ?? 0;
        const delta = Math.abs(cur - prev);
        if (delta > maxDelta) maxDelta = delta;
      }
      const wrapDelta = Math.abs(first - last);
      // No click at the loop point: the wrap step must not jump more than the
      // waveform's own steepest sample-to-sample step.
      expect(wrapDelta, `${name} loop seam`).toBeLessThan(0.03);
      expect(wrapDelta, `${name} loop seam vs slope`).toBeLessThanOrEqual(maxDelta * 1.05);
    });
  }
});

describe("generated effects and feedback sounds", () => {
  for (const kind of SFX_KINDS) {
    it(`${kind}: short, audible effect`, () => {
      const wav = readWav(SFX_FILES[kind]);
      expect(wav.channels).toBe(1);
      expect(wav.sampleRate).toBe(22050);
      expect(wav.duration).toBeGreaterThan(0.08);
      expect(wav.duration).toBeLessThan(1.2);
      expect(peak(wav.samples)).toBeLessThanOrEqual(0.6);
      expect(peak(wav.samples)).toBeGreaterThan(0.05);
    });
  }

  it("keeps all sound assets together under 6 MB", () => {
    let total = 0;
    for (const file of readdirSync(SOUNDS_DIR)) {
      if (file.endsWith(".wav")) total += statSync(join(SOUNDS_DIR, file)).size;
    }
    expect(total).toBeLessThan(6 * 1024 * 1024);
  });
});
