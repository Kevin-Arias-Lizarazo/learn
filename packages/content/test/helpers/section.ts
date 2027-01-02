import { describe, expect, it } from "vitest";
import { hasWindow, type Exercise, type Lesson, type Stage } from "@learn/shared";
import { runObjectProgram } from "./objects.js";

type FillBlank = Extract<Exercise, { kind: "fill_blank" }>;

function fill(exercise: FillBlank, picks: readonly number[]): string[] {
  let blank = 0;
  return exercise.codeTemplate.map((line) =>
    line.replace(/___/g, () => exercise.blanks[blank]!.options[picks[blank++]!]!)
  );
}

function outcome(lines: readonly string[]): string {
  try {
    return runObjectProgram(lines).join("\n");
  } catch (error) {
    return `ERROR ${(error as Error).message}`;
  }
}

/** Every order of the steps, for the exercises short enough to try them all. */
function* orders(steps: readonly string[]): Generator<string[]> {
  if (steps.length < 2) {
    yield [...steps];
    return;
  }
  for (let i = 0; i < steps.length; i += 1) {
    for (const rest of orders([...steps.slice(0, i), ...steps.slice(i + 1)])) yield [steps[i]!, ...rest];
  }
}

export interface SectionRules {
  stage: Stage;
  titles: readonly string[];
  firstDifficulty: number;
  /** Pieces of the notation and the concept a card must teach before them. */
  pieces: readonly (readonly [RegExp, string])[];
  /** The section teaches with sentences: only what has INICIO is a program. */
  prose?: boolean;
  /**
   * The section has programs that open a window. What happens in each one is
   * checked by the tests of the section; here only the other programs run. A
   * program to try is the moving picture of its phase.
   */
  windows?: boolean;
  /** When a topic is still to be written and its numbers wait for it. */
  difficulties?: readonly number[];
}

/** What every section written by phases has to meet; programs really run. */
export function checkSection({ stage, titles, firstDifficulty, pieces, prose = false, windows = false, difficulties }: SectionRules) {
  const runs = (lines: readonly string[]) => (!prose || lines.includes("INICIO")) && !(windows && hasWindow(lines));
  const lessons: Lesson[] = stage.topics.flatMap((topic) => topic.lessons);
  const exercises: Exercise[] = lessons.flatMap((lesson) => lesson.exercises);

  describe(`${stage.id} section`, () => {
    it("has programs with a window only when it says so", () => {
      const programs = [
        ...lessons.flatMap((lesson) => lesson.cards!.flatMap(({ code = [], tryIt }) => [code, tryIt?.code ?? []])),
        ...exercises.map((item) =>
          item.kind === "predict_output" ? item.code : item.kind === "fill_blank" ? item.codeTemplate : item.kind === "write_code" ? item.solution : []
        )
      ];
      expect(programs.some(hasWindow)).toBe(windows);
    });

    it("has its topics, of five phases, with steady ids and difficulty", () => {
      expect(stage.topics.map((topic) => topic.title)).toEqual(titles);
      for (const topic of stage.topics) {
        expect(topic.lessons.map((lesson) => lesson.id)).toEqual(
          [1, 2, 3, 4, 5].map((n) => `${topic.id}-${n}`)
        );
      }
      expect(lessons.map((lesson) => lesson.difficulty)).toEqual(difficulties ?? lessons.map((_, i) => firstDifficulty + i));
    });

    it("gives every phase 3-4 cards, a diagram and at least two kinds of exercise", () => {
      for (const lesson of lessons) {
        expect(lesson.cards!.length, lesson.id).toBeGreaterThanOrEqual(3);
        expect(lesson.cards!.length, lesson.id).toBeLessThanOrEqual(4);
        expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(3);
        expect(new Set(lesson.exercises.map((item) => item.kind)).size, lesson.id).toBeGreaterThanOrEqual(2);
        expect(lesson.soundscape, lesson.id).toBeDefined();
      }
      const without = lessons.filter((lesson) => !lesson.cards!.some((card) => card.visual || (windows && card.tryIt)));
      expect(without.map((lesson) => lesson.id)).toEqual([]);
    });

    it("shows exactly what every card program prints", () => {
      for (const lesson of lessons) {
        for (const card of lesson.cards!) {
          if (!card.code || !runs(card.code)) continue;
          expect(outcome(card.code), `${lesson.id}: ${card.title}`).toBe((card.output ?? []).join("\n"));
        }
      }
    });

    it("accepts exactly what every program of an exercise prints", () => {
      for (const item of exercises) {
        if (item.kind !== "predict_output" || (windows && hasWindow(item.code))) continue;
        expect(item.acceptedOutputs, item.id).toEqual([outcome(item.code)]);
      }
    });

    it("makes every wrong option of a blank change the result", () => {
      for (const item of exercises) {
        if (item.kind !== "fill_blank" || !runs(item.codeTemplate)) continue;
        const right = item.blanks.map((blank) => blank.correctIndex);
        const expected = outcome(fill(item, right));
        expect(expected, item.id).not.toMatch(/^ERROR|^$/);
        item.blanks.forEach((blank, index) =>
          blank.options.forEach((option, pick) => {
            if (pick === blank.correctIndex) return;
            const picks = [...right];
            picks[index] = pick;
            expect(outcome(fill(item, picks)), `${item.id}: ${option}`).not.toBe(expected);
          })
        );
      }
    });

    it("leaves a single valid order in every ordering", () => {
      for (const item of exercises) {
        if (item.kind !== "order_steps" || !runs(item.steps)) continue;
        const expected = outcome(item.steps);
        expect(expected, item.id).not.toMatch(/^ERROR|^$/);
        for (let i = 0; i + 1 < item.steps.length; i += 1) {
          const swapped = [...item.steps];
          [swapped[i], swapped[i + 1]] = [swapped[i + 1]!, swapped[i]!];
          expect(outcome(swapped), `${item.id}: ${i + 1} y ${i + 2}`).not.toBe(expected);
        }
        // A learner must never be told that a program that works is wrong.
        const inner = item.steps.slice(1, -1);
        if (item.steps[0] !== "INICIO" || inner.length > 7) continue;
        for (const other of orders(inner)) {
          if (other.join() === inner.join()) continue;
          expect(outcome(["INICIO", ...other, "FIN"]), `${item.id}: ${other.join(" / ")}`).not.toBe(expected);
        }
      }
    });

    it("never repeats a prompt or a program", () => {
      const seen = new Set<string>();
      const add = (text: string, owner: string) => {
        const key = text.toLowerCase().replace(/\s+/g, " ").trim();
        expect(seen.has(key), owner).toBe(false);
        seen.add(key);
      };
      for (const lesson of lessons) {
        for (const card of lesson.cards!) if (card.code) add(card.code.join("\n"), `${lesson.id}: ${card.title}`);
        for (const item of lesson.exercises) {
          add(item.prompt, item.id);
          if (item.kind === "predict_output") add(item.code.join("\n"), item.id);
          if (item.kind === "fill_blank") add(item.codeTemplate.join("\n"), item.id);
        }
      }
    });

    it("never asks about a program that a card of the phase runs", () => {
      for (const lesson of lessons) {
        const tried = lesson.cards!.flatMap((card) => (card.tryIt ? [card.tryIt.code.join("\n")] : []));
        for (const item of lesson.exercises) {
          if (item.kind === "predict_output") expect(tried, item.id).not.toContain(item.code.join("\n"));
        }
      }
    });

    it("offers four choices of similar length and spreads the right one", () => {
      const positions = [0, 0, 0, 0];
      for (const item of exercises) {
        if (item.kind !== "mc") continue;
        expect(new Set(item.options).size, item.id).toBe(4);
        const lengths = item.options.map((option) => option.length);
        if (Math.max(...lengths) - Math.min(...lengths) > 14) {
          expect(Math.max(...lengths) / Math.min(...lengths), item.id).toBeLessThanOrEqual(2.5);
        }
        positions[item.correctIndex]! += 1;
      }
      for (const count of positions) expect(count, positions.join("/")).toBeGreaterThanOrEqual(Math.floor(exercises.filter((item) => item.kind === "mc").length / 6));
    });

    it("explains each answer in two sentences and names the usual mistake", () => {
      for (const item of exercises) {
        expect(item.explanation, item.id).toMatch(/El error típico es/);
        expect(item.explanation.split(/[.!?]+(?=\s|$)/).filter((part) => part.trim()).length, item.id).toBeLessThanOrEqual(2);
      }
    });

    it("uses each piece of the notation only after a card shows it", () => {
      const taught = new Set<string>();
      for (const lesson of lessons) {
        for (const card of lesson.cards!) for (const concept of card.teaches) taught.add(concept);
        const text = JSON.stringify([lesson.cards, lesson.exercises]);
        for (const [pattern, concept] of pieces) {
          if (pattern.test(text)) expect(taught.has(concept), `${lesson.id}: ${concept}`).toBe(true);
        }
      }
    });
  });
}
