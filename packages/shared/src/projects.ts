import { checkScenes, checkWritten } from "./pseudocode/check-scenes.js";
import { checkAllTests, type ProgramFailure, type ProgramRules, type ProgramTest } from "./pseudocode/index.js";
import type { Scene } from "./pseudocode/scenes.js";

/** What a project asks for: `tests` or, when it opens a window, `scenes`. */
export interface ProjectRules extends Omit<ProgramRules, "tests"> {
  tests?: readonly ProgramTest[];
  scenes?: readonly Scene[];
}

/** Checks a program with everything its project asks, and counts what goes right. All of it shares the time of one run. */
export function checkProject(
  lines: readonly string[],
  { tests = [], scenes, ...words }: ProjectRules,
  now: () => number = Date.now
): { correct: boolean; passed: number; total: number; failure?: ProgramFailure } {
  if (!scenes) return checkAllTests(lines, { tests, ...words });
  const start = now();
  /** The time of a check goes from the first time it asks: for every scene, the start of the first one. */
  const shared = () => {
    let asked = false;
    return () => {
      if (asked) return now();
      asked = true;
      return start;
    };
  };
  const failures = scenes.flatMap((scene, at): ProgramFailure[] => {
    const failure = checkScenes(lines, { scenes: [scene] }, shared());
    return failure ? ["steps" in failure ? { ...failure, scene: at + 1 } : failure] : [];
  });
  const failure = failures[0] ?? checkScenes(lines, { scenes: scenes.slice(0, 1), ...words }, shared());
  return { correct: !failure, passed: scenes.length - failures.length, total: scenes.length, ...(failure && { failure }) };
}

/** What is wrong with a project as it was written, for its schema. */
export function projectProblem({ solution, ...rules }: ProjectRules & { solution: readonly string[] }): string | undefined {
  if (Boolean(rules.tests) === Boolean(rules.scenes)) return "it needs tests or scenes, one of the two";
  const failure = checkWritten(solution, rules);
  if (failure) return `the solution is not right: ${JSON.stringify(failure)}`;
  return checkWritten(["INICIO", "FIN"], rules) ? undefined : "an empty program is already right";
}
