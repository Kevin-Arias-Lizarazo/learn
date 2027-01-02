import { expect, type Page } from "@playwright/test";
import { LEARN_PATH } from "@learn/content";
import { pathLessons, type Exercise } from "@learn/shared";

const EXERCISES = new Map(pathLessons(LEARN_PATH).flatMap((lesson) => lesson.exercises.map((each) => [each.id, each])));

export function exerciseOf(id: string): Exercise {
  const found = EXERCISES.get(id);
  if (!found) throw new Error(`No exercise ${id} in the content`);
  return found;
}

export function rightAnswer(exercise: Exercise) {
  const base = { exerciseId: exercise.id };
  switch (exercise.kind) {
    case "mc":
      return { ...base, kind: "mc", selectedIndex: exercise.correctIndex };
    case "fill_blank":
      return { ...base, kind: "fill_blank", selectedIndices: exercise.blanks.map((blank) => blank.correctIndex) };
    case "order_steps":
      return { ...base, kind: "order_steps", steps: exercise.steps };
    case "predict_output":
      return { ...base, kind: "predict_output", output: exercise.acceptedOutputs[0]! };
    case "write_code":
      return { ...base, kind: "write_code", code: exercise.solution.join("\n") };
  }
}

/** Puts an answer on the screen as a person does, without sending it. */
export async function fillAnswer(page: Page, id: string, right: boolean) {
  const exercise = exerciseOf(id);
  const pick = (correct: number, count: number) => (right ? correct : (correct + 1) % count);
  switch (exercise.kind) {
    case "mc":
      await page
        .getByRole("button", { name: exercise.options[pick(exercise.correctIndex, exercise.options.length)], exact: true })
        .click();
      return;
    case "fill_blank":
      for (const [index, blank] of exercise.blanks.entries()) {
        const option = blank.options[pick(blank.correctIndex, blank.options.length)];
        await page.getByRole("button", { name: `Espacio ${index + 1}: ${option}`, exact: true }).click();
      }
      return;
    case "order_steps": {
      const wanted = right ? exercise.steps : [...exercise.steps].reverse();
      for (const [index, step] of wanted.entries()) {
        const up = page.getByRole("button", { name: new RegExp(`^Subir paso \\d+: ${escape(step)}$`) }).nth(0);
        // Equal steps would be ambiguous: only those still below its place count.
        for (;;) {
          const place = Number(/^Subir paso (\d+)/.exec((await up.getAttribute("aria-label"))!)![1]);
          if (place <= index + 1) break;
          await up.click();
          await expect(up).toHaveAttribute("aria-label", `Subir paso ${place - 1}: ${step}`);
        }
      }
      return;
    }
    case "predict_output":
      await page.getByLabel("Respuesta: salida del código").fill(right ? exercise.acceptedOutputs[0]! : "esto no sale");
      return;
    case "write_code":
      await page.getByLabel("Tu programa").fill(right ? exercise.solution.join("\n") : "INICIO\nFIN");
  }
}

export const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
