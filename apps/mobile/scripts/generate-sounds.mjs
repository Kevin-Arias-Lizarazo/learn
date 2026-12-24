/**
 * Generates every lesson sound asset without downloads or third-party audio:
 * feedback blips, diagram beat effects and one seamless ambient loop per
 * soundscape, all synthesized as PCM 16-bit mono WAV at 22.05 kHz.
 *
 * Usage: node apps/mobile/scripts/generate-sounds.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SAMPLE_RATE = 22050;
const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "assets", "sounds");
const TAU = Math.PI * 2;

// Target loop lengths (seconds); must match src/audio/manifest.ts.
const AMBIENT_SECONDS = {
  orbit: 16,
  machine: 14,
  network: 15,
  terminal: 14,
  memory: 17,
  crossroads: 18,
  engine: 13
};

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
    const fundamental = Math.sin(TAU * freq * t);
    const second = Math.sin(TAU * freq * 2 * t) * harmonics;
    const third = Math.sin(TAU * freq * 3 * t) * (harmonics * 0.4);
    note[i] = (fundamental + second + third) * env * volume;
  }
  return note;
}

/** Soft plucked note with exponential decay, used for ambient motifs. */
function pluck(freq, duration = 1.2, volume = 0.14, decay = 4.5) {
  const samples = Math.floor(duration * SAMPLE_RATE);
  const note = new Float32Array(samples);
  for (let i = 0; i < samples; i += 1) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.012);
    const fall = Math.exp(-t * decay);
    const tail = Math.min(1, Math.max(0, (duration - t) / 0.06));
    const env = attack * fall * tail;
    const f = Math.sin(TAU * freq * t);
    const second = Math.sin(TAU * freq * 2 * t) * 0.22;
    const third = Math.sin(TAU * freq * 3 * t) * 0.08;
    note[i] = (f + second + third) * env * volume;
  }
  return note;
}

/** Soft airy bell for sparse ambient accents. */
function bell(freq, duration = 1.6, volume = 0.1) {
  const samples = Math.floor(duration * SAMPLE_RATE);
  const note = new Float32Array(samples);
  for (let i = 0; i < samples; i += 1) {
    const t = i / SAMPLE_RATE;
    const env =
      Math.min(1, t / 0.01) *
      Math.exp(-t * 2.6) *
      Math.min(1, Math.max(0, (duration - t) / 0.08));
    note[i] =
      (Math.sin(TAU * freq * t) +
        Math.sin(TAU * freq * 2.01 * t) * 0.25 +
        Math.sin(TAU * freq * 3.02 * t) * 0.08) *
      env *
      volume;
  }
  return note;
}

/** Short soft click/tick (keyboard or mechanical) with a fast decay. */
function click(duration = 0.05, volume = 0.09, freq = 1500) {
  const samples = Math.floor(duration * SAMPLE_RATE);
  const note = new Float32Array(samples);
  for (let i = 0; i < samples; i += 1) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 90) * Math.min(1, t / 0.0015);
    const tail = Math.min(1, Math.max(0, (duration - t) / 0.008));
    note[i] = (Math.sin(TAU * freq * t) * 0.6 + Math.sin(TAU * freq * 1.7 * t) * 0.3) * env * tail * volume;
  }
  return note;
}

/** Low soft thump for rhythmic ambient pulses. */
function thump(freq = 84, duration = 0.32, volume = 0.16) {
  const samples = Math.floor(duration * SAMPLE_RATE);
  const note = new Float32Array(samples);
  for (let i = 0; i < samples; i += 1) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.006) * Math.exp(-t * 14);
    const tail = Math.min(1, Math.max(0, (duration - t) / 0.04));
    const sweep = freq * (1 + 0.35 * Math.exp(-t * 26));
    const phase = TAU * (sweep * t);
    note[i] = Math.sin(phase) * env * tail * volume;
  }
  return note;
}

/** Frequency sweep used by travel/drop effects. */
function sweep(fromFreq, toFreq, duration, volume = 0.16) {
  const samples = Math.floor(duration * SAMPLE_RATE);
  const note = new Float32Array(samples);
  let phase = 0;
  for (let i = 0; i < samples; i += 1) {
    const t = i / SAMPLE_RATE;
    const k = t / duration;
    const freq = fromFreq + (toFreq - fromFreq) * k;
    phase += (TAU * freq) / SAMPLE_RATE;
    const env = envelope(t, duration, 0.012, duration * 0.45);
    note[i] = (Math.sin(phase) + Math.sin(phase * 2) * 0.12) * env * volume;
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

function rmsOf(samples) {
  let sum = 0;
  for (const value of samples) sum += value * value;
  return Math.sqrt(sum / Math.max(1, samples.length));
}

function peakOf(samples) {
  let peak = 0;
  for (const value of samples) peak = Math.max(peak, Math.abs(value));
  return peak;
}

/** Scale a buffer to a target peak and verify it is not effectively silent. */
function master(samples, targetPeak = 0.42) {
  const peak = peakOf(samples);
  if (peak < 0.0001) return samples;
  const scale = targetPeak / peak;
  const out = new Float32Array(samples.length);
  for (let i = 0; i < samples.length; i += 1) out[i] = samples[i] * scale;
  return out;
}

/** Add a note into a circular loop so its tail wraps and the seam stays click-free. */
function addCircular(out, startSec, note) {
  const n = out.length;
  const offset = Math.round(startSec * SAMPLE_RATE);
  for (let i = 0; i < note.length; i += 1) {
    const index = (((offset + i) % n) + n) % n;
    out[index] += note[i];
  }
}

/**
 * Add a periodic sine oscillator whose frequency is snapped to an integer
 * number of cycles per loop, so phase matches exactly at the loop point.
 * `lfoCycles` adds a slow amplitude LFO also periodic over the loop.
 */
function addOsc(out, freq, amp, { phase = 0, lfoCycles = 0, lfoDepth = 0 } = {}) {
  const n = out.length;
  const loopSec = n / SAMPLE_RATE;
  const cycles = Math.max(1, Math.round(freq * loopSec));
  const w = (TAU * cycles) / n;
  for (let i = 0; i < n; i += 1) {
    const lfo =
      lfoCycles === 0
        ? 1
        : 1 - lfoDepth * (0.5 - 0.5 * Math.cos((TAU * lfoCycles * i) / n));
    out[i] += Math.sin(w * i + phase) * amp * lfo;
  }
}

function makeLoop(seconds, build, targetPeak = 0.42) {
  const n = Math.round(seconds * SAMPLE_RATE);
  const out = new Float32Array(n);
  build(out, seconds);
  return master(out, targetPeak);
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
// Feedback sounds (kept compatible with the existing app).
// ---------------------------------------------------------------------------

writeWav("tap", mixSequential([tone(660, 0.055, 0.01, 0.18, 0.08)]));

writeWav(
  "correct",
  mixSequential([
    tone(523.25, 0.11, 0.005, 0.24),
    tone(659.25, 0.11, 0.005, 0.24),
    tone(783.99, 0.16, 0.01, 0.26)
  ])
);

writeWav(
  "wrong",
  mixSequential([
    tone(392.0, 0.12, 0.01, 0.16, 0.05),
    tone(329.63, 0.16, 0.02, 0.14, 0.04)
  ])
);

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

// ---------------------------------------------------------------------------
// Diagram beat effects: short, soft, recognizable.
// ---------------------------------------------------------------------------

writeWav("sfx-travel", sweep(330, 560, 0.22, 0.2));
writeWav(
  "sfx-process",
  mixSequential([
    tone(392, 0.08, 0.005, 0.2, 0.1),
    tone(493.88, 0.12, 0.01, 0.2, 0.1)
  ])
);
writeWav(
  "sfx-arrive",
  mixSequential([
    tone(587.33, 0.09, 0.004, 0.22, 0.1),
    tone(783.99, 0.16, 0.01, 0.24, 0.12)
  ])
);
writeWav("sfx-drop", sweep(660, 392, 0.18, 0.2));
writeWav(
  "sfx-branch",
  mixSequential([
    tone(523.25, 0.08, 0.004, 0.18, 0.08),
    tone(659.25, 0.1, 0.01, 0.2, 0.08)
  ])
);
writeWav("sfx-tick", mixSequential([tone(880, 0.05, 0.05, 0.13, 0.05)]));
writeWav(
  "sfx-unlock",
  mixSequential([
    tone(523.25, 0.09, 0.004, 0.18, 0.12),
    tone(659.25, 0.09, 0.004, 0.2, 0.12),
    tone(783.99, 0.09, 0.004, 0.22, 0.12),
    tone(1046.5, 0.18, 0.01, 0.24, 0.15)
  ])
);

// ---------------------------------------------------------------------------
// Ambient loops: one per soundscape, periodic over the whole loop.
// ---------------------------------------------------------------------------

// orbit: airy space pad with slow shimmer and sparse high bells.
writeWav(
  "ambient-orbit",
  makeLoop(AMBIENT_SECONDS.orbit, (out, seconds) => {
    addOsc(out, 110, 0.11, { lfoCycles: 1, lfoDepth: 0.35 });
    addOsc(out, 164.81, 0.09, { phase: 0.7, lfoCycles: 2, lfoDepth: 0.4 });
    addOsc(out, 220, 0.065, { phase: 1.3, lfoCycles: 1, lfoDepth: 0.45 });
    addOsc(out, 329.63, 0.028, { phase: 0.4, lfoCycles: 3, lfoDepth: 0.6 });
    addOsc(out, 440, 0.012, { phase: 1.1, lfoCycles: 5, lfoDepth: 0.8 });
    for (let i = 0; i < 4; i += 1) {
      const at = (seconds / 4) * i + 1.1;
      addCircular(out, at, bell(880 + (i % 2) * 220, 2.4, 0.055));
    }
  })
);

// machine: soft mechanical pulse plus warm hum and gentle ratchet ticks.
writeWav(
  "ambient-machine",
  makeLoop(AMBIENT_SECONDS.machine, (out) => {
    addOsc(out, 82.41, 0.12, { lfoCycles: 2, lfoDepth: 0.25 });
    addOsc(out, 164.81, 0.05, { phase: 0.6, lfoCycles: 1, lfoDepth: 0.35 });
    addOsc(out, 246.94, 0.02, { phase: 1.2, lfoCycles: 3, lfoDepth: 0.6 });
    for (let i = 0; i < AMBIENT_SECONDS.machine; i += 1) {
      addCircular(out, i + 0.05, thump(84, 0.34, 0.22));
      if (i % 2 === 1) addCircular(out, i + 0.55, click(0.05, 0.07, 1200));
    }
  })
);

// network: soft drone with scattered data blips.
writeWav(
  "ambient-network",
  makeLoop(AMBIENT_SECONDS.network, (out, seconds) => {
    addOsc(out, 98, 0.09, { lfoCycles: 1, lfoDepth: 0.3 });
    addOsc(out, 196, 0.05, { phase: 0.9, lfoCycles: 2, lfoDepth: 0.45 });
    addOsc(out, 293.66, 0.028, { phase: 1.7, lfoCycles: 3, lfoDepth: 0.6 });
    const blipNotes = [880, 1174.66, 987.77, 1318.51, 783.99, 1046.5];
    for (let i = 0; i < seconds; i += 1) {
      if (i % 3 === 1) continue;
      const freq = blipNotes[i % blipNotes.length];
      addCircular(out, i + 0.18 + (i % 2) * 0.22, bell(freq, 0.42, 0.09));
    }
  })
);

// terminal: quiet key ticks over a low electrical hum.
writeWav(
  "ambient-terminal",
  makeLoop(AMBIENT_SECONDS.terminal, (out, seconds) => {
    addOsc(out, 60, 0.1, { lfoCycles: 1, lfoDepth: 0.2 });
    addOsc(out, 120, 0.055, { phase: 0.5, lfoCycles: 1, lfoDepth: 0.3 });
    addOsc(out, 180, 0.022, { phase: 1.4, lfoCycles: 2, lfoDepth: 0.5 });
    const pattern = [0.6, 1.15, 1.7, 2.55, 3.1, 3.45, 4.2, 4.85, 5.4, 6.3, 6.9, 7.5];
    for (let cycle = 0; cycle < Math.ceil(seconds / 8); cycle += 1) {
      for (const at of pattern) {
        const time = at + cycle * 8;
        if (time >= seconds) continue;
        addCircular(out, time, click(0.045, 0.075, 1400 + ((cycle + Math.round(at * 2)) % 3) * 180));
      }
    }
  })
);

// memory: warm pentatonic plucks over a soft pad.
writeWav(
  "ambient-memory",
  makeLoop(AMBIENT_SECONDS.memory, (out, seconds) => {
    addOsc(out, 130.81, 0.08, { lfoCycles: 1, lfoDepth: 0.3 });
    addOsc(out, 196, 0.05, { phase: 0.8, lfoCycles: 2, lfoDepth: 0.4 });
    const scale = [261.63, 293.66, 329.63, 392, 440, 523.25];
    const steps = [0, 2, 4, 3, 5, 2, 1, 3, 4, 2, 5, 3];
    const spacing = seconds / steps.length;
    steps.forEach((step, index) => {
      const freq = scale[step % scale.length];
      addCircular(out, index * spacing + 0.12, pluck(freq, 1.5, 0.12, 3.6));
    });
  })
);

// crossroads: two alternating motifs, A then B, seamless over 18s.
writeWav(
  "ambient-crossroads",
  makeLoop(AMBIENT_SECONDS.crossroads, (out, seconds) => {
    addOsc(out, 146.83, 0.075, { lfoCycles: 1, lfoDepth: 0.25 });
    addOsc(out, 220, 0.045, { phase: 0.7, lfoCycles: 2, lfoDepth: 0.4 });
    const half = seconds / 2;
    const motifA = [
      [0.15, 329.63],
      [1.1, 392],
      [2.05, 440],
      [3.0, 392],
      [4.1, 329.63],
      [5.2, 293.66],
      [6.35, 329.63],
      [7.4, 392]
    ];
    const motifB = [
      [0.2, 293.66],
      [1.05, 349.23],
      [1.95, 440],
      [2.9, 523.25],
      [3.85, 440],
      [4.9, 349.23],
      [6.0, 329.63],
      [7.05, 293.66]
    ];
    for (const [offset, freq] of motifA) {
      addCircular(out, offset, pluck(freq, 1.1, 0.12, 4.2));
    }
    for (const [offset, freq] of motifB) {
      addCircular(out, half + offset, pluck(freq, 1.1, 0.12, 4.2));
    }
  })
);

// engine: steady soft rhythm over a warm drone.
writeWav(
  "ambient-engine",
  makeLoop(AMBIENT_SECONDS.engine, (out, seconds) => {
    addOsc(out, 73.42, 0.11, { lfoCycles: 1, lfoDepth: 0.22 });
    addOsc(out, 146.83, 0.05, { phase: 0.6, lfoCycles: 2, lfoDepth: 0.35 });
    addOsc(out, 220, 0.022, { phase: 1.2, lfoCycles: 4, lfoDepth: 0.5 });
    const pulses = Math.round(seconds * 2);
    for (let i = 0; i < pulses; i += 1) {
      const at = i * 0.5;
      if (i % 4 === 0) {
        addCircular(out, at + 0.02, thump(78, 0.28, 0.2));
      } else {
        addCircular(out, at + 0.02, thump(117, 0.16, 0.09));
      }
      if (i % 2 === 1) addCircular(out, at + 0.26, click(0.04, 0.055, 1100));
    }
  })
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
  "sfx-unlock",
  ...Object.keys(AMBIENT_SECONDS).map((name) => `ambient-${name}`)
];
console.log(`Generated ${soundFiles.length} sounds in ${outDir}`);
