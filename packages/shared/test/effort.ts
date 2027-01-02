import { runPseudocode } from "../src/index.js";

/** A program that does as many steps as it can, to compare with: on a busy computer it is slower too. */
const REFERENCE = ["INICIO", "i <- 0", "MIENTRAS verdadero HACER", "i <- i + 1", "FIN MIENTRAS", "FIN"];
const TRIES = 5;

/** Time of processor that some work takes, which does not grow while other programs run. */
function spent(work: () => unknown): number {
  const before = process.cpuUsage();
  work();
  const { user, system } = process.cpuUsage(before);
  return user + system;
}

/**
 * How many times longer than the reference some work takes, at best: both are
 * measured together and several times, until it is under what is expected.
 */
export function effort(work: () => unknown, expected: number): number {
  let best = Infinity;
  for (let i = 0; i < TRIES && best > expected; i += 1) {
    // Several together: the clock of the processor goes in steps of some milliseconds.
    const reference = spent(() => [1, 2, 3, 4].forEach(() => runPseudocode(REFERENCE))) / 4;
    best = Math.min(best, spent(work) / Math.max(1_000, reference));
  }
  return best;
}
