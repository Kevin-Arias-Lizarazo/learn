/**
 * Generates the lesson feedback WAV files without downloads or third-party
 * audio: short, soft synthesized tones written as PCM 16-bit mono WAV.
 *
 * Usage: node apps/mobile/scripts/generate-sounds.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SAMPLE_RATE = 22050;
const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "assets", "sounds");

function envelope(t, duration, attack = 0.008, release = 0.08) {
  const fadeIn = Math.min(1, t / Math.max(attack, 0.0001));
  const fadeOut = Math.min(1, Math.max(0, (duration - t) / Math.max(release, 0.0001)));
  return Math.max(0, Math.min(fadeIn, fadeOut));
}

/** A soft note with a gentle attack/release; no harsh square edges. */
function tone(freq, duration, gap = 0.01, volume = 0.28, harmonics = 0.15) {
  const samples = Math.floor((duration + gap) * SAMPLE_RATE);
  const note = new Float32Array(samples);
  for (let i = 0; i < samples; i += 1) {
    const t = i / SAMPLE_RATE;
    if (t > duration) continue;
    const env = envelope(t, duration);
    const fundamental = Math.sin(2 * Math.PI * freq * t);
    const second = Math.sin(2 * Math.PI * freq * 2 * t) * harmonics;
    const third = Math.sin(2 * Math.PI * freq * 3 * t) * (harmonics * 0.4);
    note[i] = (fundamental + second + third) * env * volume;
  }
  return note;
}

function mixSequential(notes) {
  const total = notes.reduce((sum, n) => sum + n.length, 0);
  const out = new Float32Array(total);
  let offset = 0;
  for (const note of notes) {
    out.set(note, offset);
    offset += note.length;
  }
  return out;
}

function mixParallel(notes) {
  const total = Math.max(...notes.map((n) => n.length));
  const out = new Float32Array(total);
  for (const note of notes) {
    for (let i = 0; i < note.length; i += 1) {
      out[i] = Math.max(-0.95, Math.min(0.95, (out[i] ?? 0) + note[i]));
    }
  }
  return out;
}

function writeWav(name, samples) {
  const dataSize = samples.length * 2;
  const buffer = Buffer.alloc(44 + dataSize);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(1, 22); // mono
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);
  for (let i = 0; i < samples.length; i += 1) {
    const value = Math.max(-1, Math.min(1, samples[i] ?? 0));
    buffer.writeInt16LE(Math.round(value * 32767), 44 + i * 2);
  }
  writeFileSync(join(outDir, `${name}.wav`), buffer);
}

mkdirSync(outDir, { recursive: true });

// tap: a tiny soft click-blip (~70ms).
writeWav(
  "tap",
  mixSequential([tone(660, 0.055, 0.01, 0.18, 0.08)])
);

// correct: a warm ascending arpeggio (~320ms).
writeWav(
  "correct",
  mixSequential([
    tone(523.25, 0.11, 0.005, 0.24),
    tone(659.25, 0.11, 0.005, 0.24),
    tone(783.99, 0.16, 0.01, 0.26)
  ])
);

// wrong: gentle two-note descent, never a harsh buzz (~280ms).
writeWav(
  "wrong",
  mixSequential([
    tone(392.0, 0.12, 0.01, 0.16, 0.05),
    tone(329.63, 0.16, 0.02, 0.14, 0.04)
  ])
);

// combo: bright sparkle chord (~420ms) for a 2+ streak.
writeWav(
  "combo",
  mixParallel([
    mixSequential([
      tone(659.25, 0.09, 0.005, 0.18),
      tone(783.99, 0.09, 0.005, 0.2),
      tone(987.77, 0.09, 0.005, 0.22),
      tone(1318.51, 0.16, 0.01, 0.24)
    ]),
    mixSequential([tone(1318.51, 0.34, 0.01, 0.08, 0.2), new Float32Array(1)])
  ])
);

console.log(`Generated tap.wav, correct.wav, wrong.wav and combo.wav in ${outDir}`);
