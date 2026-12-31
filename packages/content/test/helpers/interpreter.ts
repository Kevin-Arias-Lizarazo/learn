import { tracePseudocode, type Exercise, type TraceOptions } from "@learn/shared";

/**
 * Programs of the course on the engine of the app. Cards may show a piece of a
 * program, so INICIO is not asked for; what goes wrong is thrown.
 */
export function runProgramWithStats(
  lines: readonly string[],
  inputs: readonly string[] = [],
  options: TraceOptions = {}
): { output: string[]; comparisons: number } {
  const { output, error, comparisons } = tracePseudocode(lines, inputs, { fragment: true, ...options });
  if (error) throw new Error(error.message);
  return { output, comparisons };
}

export function runProgram(lines: readonly string[], inputs: readonly string[] = [], options?: TraceOptions): string[] {
  return runProgramWithStats(lines, inputs, options).output;
}

export function inputsFromPrompt(prompt: string): string[] {
  return [...prompt.matchAll(/"([^"]*)"/g)].map((match) => match[1]!);
}

export function normalizeOutput(value: string): string {
  return value.trim().toLowerCase().replace(/[ \t]+/g, " ");
}

export function outputKey(lines: readonly string[]): string {
  return lines.map((line) => line.trim().toLowerCase()).join("\n");
}

export function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

export function normalizeProgram(lines: readonly string[]): string {
  return lines
    .map((line) => line.trim().replace(/\s+/g, " "))
    .join("\n")
    .toLowerCase();
}

export function completeTemplateWithChoices(
  exercise: Extract<Exercise, { kind: "fill_blank" }>,
  choices: readonly number[]
): string[] {
  let blankIndex = 0;
  return exercise.codeTemplate.map((line) =>
    line.replace(/___/g, () => {
      const index = blankIndex++;
      const blank = exercise.blanks[index];
      if (!blank) throw new Error(`Faltan opciones para los blancos en ${exercise.id}`);
      return blank.options[choices[index] ?? blank.correctIndex]!;
    })
  );
}

export function completeTemplate(exercise: Extract<Exercise, { kind: "fill_blank" }>): string[] {
  return completeTemplateWithChoices(
    exercise,
    exercise.blanks.map((blank) => blank.correctIndex)
  );
}

export function probeInputSets(code: readonly string[], promptInputs: string[]): string[][] {
  const probes: string[][] = [promptInputs];
  if (!code.some((line) => /\bLEER\b/.test(line)) || promptInputs.length === 0) return probes;
  if (promptInputs.every((value) => /^-?\d+$/.test(value))) {
    for (const value of ["0", "1", "5", "-3"]) {
      if (promptInputs.length === 1) probes.push([value]);
      else {
        for (let pos = 0; pos < promptInputs.length; pos++) {
          const copy = [...promptInputs];
          copy[pos] = value;
          probes.push(copy);
        }
      }
    }
  } else {
    for (const value of ["Ana", "Zoe", "Sol"]) {
      if (promptInputs.length === 1) probes.push([value]);
      else {
        const copy = [...promptInputs];
        copy[0] = value;
        probes.push(copy);
      }
    }
  }
  return [...new Map(probes.map((set) => [set.join("\u0000"), set])).values()];
}
