/**
 * Builds every short effect from one real recording of a kalimba note, so the
 * whole app sounds like a single instrument. The learner chose this family by
 * ear. Needs ffmpeg in the PATH. Run: pnpm generate:sounds
 *
 * Source: scripts/source/kalimba-g4.wav, "G4 soft - kalimba" by hollandm,
 * CC0 1.0, https://freesound.org/s/691805/ (leading silence trimmed).
 */
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(here, "source", "kalimba-g4.wav");
const OUT = join(here, "..", "assets", "sounds");
const SOURCE_RATE = 44100;

/** Notes are [semitones from G4, start in ms]; length is seconds per note. */
const EFFECTS = {
  // Chosen by the user; keep these five as they are.
  "tap.wav": { length: 0.35, peakDb: -12, notes: [[0, 0]] },
  "correct.wav": { length: 1.1, peakDb: -12, notes: [[0, 0], [7, 120]] },
  "wrong.wav": { length: 0.7, peakDb: -12, notes: [[-5, 0]] },
  "combo.wav": { length: 1.1, peakDb: -12, notes: [[0, 0], [4, 100], [7, 200]] },
  "sfx-unlock.wav": { length: 1.6, peakDb: -12, notes: [[0, 0], [4, 120], [7, 240], [12, 360]] },
  // Diagram beats: same instrument, shorter and quieter.
  "sfx-travel.wav": { length: 0.5, peakDb: -15, notes: [[0, 0], [4, 140]] },
  "sfx-process.wav": { length: 0.6, peakDb: -15, notes: [[-5, 0]] },
  "sfx-arrive.wav": { length: 0.8, peakDb: -15, notes: [[4, 0], [7, 110]] },
  "sfx-drop.wav": { length: 0.6, peakDb: -15, notes: [[0, 0]] },
  "sfx-branch.wav": { length: 0.6, peakDb: -15, notes: [[7, 0], [4, 140]] },
  "sfx-tick.wav": { length: 0.25, peakDb: -16, notes: [[7, 0]] }
};

function ffmpeg(args) {
  const run = spawnSync("ffmpeg", ["-hide_banner", "-nostats", ...args], { encoding: "utf8" });
  if (run.error || run.status !== 0) {
    throw new Error(run.error?.message ?? run.stderr);
  }
  return run.stderr;
}

function chain({ length, notes }) {
  const voices = notes.map(([semitones, delay], index) => {
    const rate = Math.round(SOURCE_RATE * 2 ** (semitones / 12));
    return (
      `[0:a]asetrate=${rate},aresample=${SOURCE_RATE},atrim=0:${length},` +
      `afade=t=out:st=${length * 0.35}:d=${length * 0.65},adelay=${delay}[n${index}]`
    );
  });
  const inputs = notes.map((_, index) => `[n${index}]`).join("");
  // A 4 ms fade-in removes the click of the cut without softening the pluck.
  return `${voices.join(";")};${inputs}amix=inputs=${notes.length}:normalize=0,lowpass=f=6000,afade=t=in:d=0.004`;
}

for (const [file, effect] of Object.entries(EFFECTS)) {
  const filter = chain(effect);
  const report = ffmpeg(["-i", SOURCE, "-filter_complex", `${filter},volumedetect`, "-f", "null", "-"]);
  const peak = Number(/max_volume: (-?[\d.]+) dB/.exec(report)?.[1]);
  if (!Number.isFinite(peak)) throw new Error(`Could not measure ${file}`);
  const gain = effect.peakDb - peak;
  ffmpeg([
    "-loglevel", "error", "-y", "-i", SOURCE,
    "-filter_complex", `${filter},volume=${gain}dB`,
    "-ac", "1", "-ar", "22050", "-c:a", "pcm_s16le", "-map_metadata", "-1", "-fflags", "+bitexact",
    join(OUT, file)
  ]);
  console.log(`${file}: ${effect.notes.length} note(s), peak ${effect.peakDb} dB`);
}
