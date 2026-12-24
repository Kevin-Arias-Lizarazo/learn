/**
 * Generates the short lesson effects and feedback sounds: soft warm sine /
 * marimba-like tones with slow attacks, natural decay, low level and no harsh
 * highs or buzz, as PCM 16-bit mono WAV at 22.05 kHz.
 *
 * The long relaxing ambients are approved recordings under
 * `assets/sounds/relax/` and are not generated here.
 *
 * Usage: node apps/mobile/scripts/generate-sounds.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SAMPLE_RATE = 22050;
const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "assets", "sounds");
const TAU = Math.PI * 2;

// Low peak targets keep every generated sound soft.
const FEEDBACK_PEAK = 0.28;
const SFX_PEAK = 0.22;

function smoothRamp(value) {
  const k = Math.max(0, Math.min(1, value));
  return 0.5 - 0.5 * Math.cos(Math.PI * k);
}

function envelope(t, duration, attack = 0.02, decay = 5) {
  if (t < 0 || t >= duration) return 0;
  const attackShape = smoothRamp(t / Math.max(attack, 0.0001));
  const fall = Math.exp(-t * decay);
  const release = Math.min(0.05, duration * 0.45);
  const releaseShape = smoothRamp((duration - t) / Math.max(release, 0.0001));
  return attackShape * fall * releaseShape;
}

/** Warm marimba-like note: mostly fundamental with faint upper harmonics. */
function marimba(freq, duration, { volume = 1, attack = 0.02, decay = 6 } = {}) {
  const samples = Math.floor(duration * SAMPLE_RATE);
  const note = new Float32Array(samples);
  for (let i = 0; i < samples; i += 1) {
    const t = i / SAMPLE_RATE;
    const phase = TAU * freq * t;
    const wave =
      Math.sin(phase) +
      Math.sin(phase * 2) * 0.1 +
      Math.sin(phase * 3) * 0.02;
    note[i] = wave * envelope(t, duration, attack, decay) * volume;
  }
  return note;
}

/** Soft sine glide between two low pitches with a rounded attack. */
function glide(fromFreq, toFreq, duration, { volume = 1, attack = 0.035, decay = 3 } = {}) {
  const samples = Math.floor(duration * SAMPLE_RATE);
  const note = new Float32Array(samples);
  let phase = 0;
  for (let i = 0; i < samples; i += 1) {
    const t = i / SAMPLE_RATE;
    const k = smoothRamp(t / duration);
    const freq = fromFreq + (toFreq - fromFreq) * k;
    phase += (TAU * freq) / SAMPLE_RATE;
    const wave = Math.sin(phase) + Math.sin(phase * 2) * 0.08;
    note[i] = wave * envelope(t, duration, attack, decay) * volume;
  }
  return note;
}

function mixSequential(notes) {
  const total = notes.reduce((sum, note) => sum + note.length, 0);
  const out = new Float32Array(total);
  let offset = 0;
  for (const note of notes) {
    out.set(note, offset);
    offset += note.length;
  }
  return out;
}

function peakOf(samples) {
  let peak = 0;
  for (const value of samples) peak = Math.max(peak, Math.abs(value));
  return peak;
}

/** Scale a buffer to a target peak so the level stays low and predictable. */
function master(samples, targetPeak) {
  const peak = peakOf(samples);
  if (peak < 0.0001) return samples;
  const scale = targetPeak / peak;
  const out = new Float32Array(samples.length);
  for (let i = 0; i < samples.length; i += 1) out[i] = samples[i] * scale;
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
  return samples.length;
}

mkdirSync(outDir, { recursive: true });

// ---------------------------------------------------------------------------
// Feedback sounds: soft and low. `wrong` is a single neutral note, never harsh.
// ---------------------------------------------------------------------------

writeWav(
  "tap",
  master(
    mixSequential([
      marimba(392, 0.085, { attack: 0.012, decay: 12 })
    ]),
    FEEDBACK_PEAK
  )
);

writeWav(
  "correct",
  master(
    mixSequential([
      marimba(392, 0.19, { attack: 0.022, decay: 6 }),
      marimba(523.25, 0.25, { attack: 0.024, decay: 5.5 })
    ]),
    FEEDBACK_PEAK
  )
);

writeWav(
  "wrong",
  master(
    mixSequential([
      marimba(261.63, 0.24, { attack: 0.024, decay: 6.5 })
    ]),
    FEEDBACK_PEAK * 0.9
  )
);

writeWav(
  "combo",
  master(
    mixSequential([
      marimba(329.63, 0.15, { attack: 0.018, decay: 8 }),
      marimba(392, 0.15, { attack: 0.02, decay: 7 }),
      marimba(493.88, 0.22, { attack: 0.022, decay: 6 })
    ]),
    FEEDBACK_PEAK
  )
);

// ---------------------------------------------------------------------------
// Diagram beat effects: shorter and quieter so they stay in the background.
// ---------------------------------------------------------------------------

writeWav("sfx-travel", master(glide(196, 277.18, 0.3), SFX_PEAK));

writeWav(
  "sfx-process",
  master(
    mixSequential([
      marimba(293.66, 0.15, { attack: 0.022, decay: 8 }),
      marimba(349.23, 0.19, { attack: 0.024, decay: 7 })
    ]),
    SFX_PEAK
  )
);

writeWav(
  "sfx-arrive",
  master(
    mixSequential([
      marimba(392, 0.15, { attack: 0.02, decay: 8 }),
      marimba(523.25, 0.23, { attack: 0.024, decay: 6.5 })
    ]),
    SFX_PEAK
  )
);

writeWav("sfx-drop", master(glide(329.63, 220, 0.28, { attack: 0.04, decay: 3.4 }), SFX_PEAK));

writeWav(
  "sfx-branch",
  master(
    mixSequential([
      marimba(329.63, 0.14, { attack: 0.02, decay: 9 }),
      marimba(392, 0.17, { attack: 0.022, decay: 8 })
    ]),
    SFX_PEAK
  )
);

writeWav(
  "sfx-tick",
  master(
    mixSequential([
      marimba(440, 0.08, { attack: 0.014, decay: 13 })
    ]),
    SFX_PEAK * 0.85
  )
);

writeWav(
  "sfx-unlock",
  master(
    mixSequential([
      marimba(329.63, 0.13, { attack: 0.02, decay: 8 }),
      marimba(392, 0.13, { attack: 0.022, decay: 8 }),
      marimba(493.88, 0.21, { attack: 0.024, decay: 6.5 })
    ]),
    SFX_PEAK
  )
);

const soundFiles = [
  "tap",
  "correct",
  "wrong",
  "combo",
  "sfx-travel",
  "sfx-process",
  "sfx-arrive",
  "sfx-drop",
  "sfx-branch",
  "sfx-tick",
  "sfx-unlock"
];
console.log(`Generated ${soundFiles.length} sounds in ${outDir}`);
