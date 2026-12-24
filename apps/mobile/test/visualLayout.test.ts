import { describe, expect, it } from "vitest";
import { LESSON_CARD_VISUALS } from "@learn/shared";
import {
  CANVAS,
  VISUAL_LAYOUTS,
  estimateTextBounds,
  layoutText,
  type VisualLayout,
  type VisualText
} from "../src/visuals/layout";
import { VISUAL_SPECS } from "../src/visuals/specs";
import {
  circleCircumference,
  cubicBezierLength,
  dashArray,
  lineLength,
  roundedRectPerimeter
} from "../src/visuals/geometry";
import {
  BINARY_VALUES,
  LIST_VALUES,
  MAX_VALUES,
  SEARCH_VALUES,
  binarySearchSteps,
  listBoxes,
  linearSearchSteps,
  maximumSteps,
  readListPosition,
  traverseSteps
} from "../src/visuals/listAlgorithms";
import {
  SORT_VALUES,
  bubbleSortSteps,
  insertionSortSteps,
  selectionSortSteps
} from "../src/visuals/sortAlgorithms";
import { divideConquerTrace, factorialTrace } from "../src/visuals/recursionRuns";
import {
  GROWTH_LABELS,
  algorithmChecks,
  growthCurves,
  normalizeCurve,
  stepCounterRun,
  testCaseResults
} from "../src/visuals/analysisRuns";

const EPS = 0.01;

const NEW_VISUALS = [
  "synergy",
  "emergence",
  "entropy-order",
  "homeostasis",
  "equifinality",
  "open-closed-system",
  "black-box",
  "process-map",
  "arithmetic-operators",
  "operator-precedence",
  "logic-gates",
  "nested-condition",
  "nested-loops",
  "function-machine",
  "function-parameters",
  "function-return",
  "counter",
  "trace-table",
  "problem-breakdown"
] as const satisfies readonly (typeof LESSON_CARD_VISUALS)[number][];

const ALGORITHM_VISUALS = [
  "list-boxes",
  "list-traverse",
  "list-maximum",
  "linear-search",
  "binary-search",
  "selection-sort",
  "bubble-sort",
  "insertion-sort",
  "growth-curves",
  "step-counter",
  "recursion-stack",
  "divide-conquer",
  "test-cases",
  "algorithm-properties"
] as const satisfies readonly (typeof LESSON_CARD_VISUALS)[number][];

function boxBounds(box: VisualLayout["boxes"][number]) {
  return {
    left: box.x,
    right: box.x + box.w,
    top: box.y,
    bottom: box.y + box.h
  };
}

function boundsOverlap(a: ReturnType<typeof estimateTextBounds>, b: ReturnType<typeof boxBounds>): boolean {
  return (
    Math.min(a.right, b.right) - Math.max(a.left, b.left) > EPS &&
    Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > EPS
  );
}

function intersects(a: ReturnType<typeof estimateTextBounds>, b: ReturnType<typeof estimateTextBounds>): boolean {
  return (
    Math.min(a.right, b.right) - Math.max(a.left, b.left) > EPS &&
    Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > EPS
  );
}

describe("geometry helpers", () => {
  it("computes real stroke lengths for reveal animations", () => {
    expect(roundedRectPerimeter(100, 50, 0)).toBeCloseTo(300);
    expect(roundedRectPerimeter(100, 50, 10)).toBeCloseTo(
      2 * (100 - 20) + 2 * (50 - 20) + 2 * Math.PI * 10
    );
    expect(circleCircumference(10)).toBeCloseTo(20 * Math.PI);
    expect(lineLength(0, 0, 3, 4)).toBeCloseTo(5);
    expect(
      cubicBezierLength([0, 0], [0, 0], [0, 0], [30, 0])
    ).toBeCloseTo(30);
    expect(dashArray(123.456)).toBe("123.46 123.46");
  });
});

describe("visual layout data", () => {
  it("defines a layout entry for every shared visual and no extras", () => {
    expect(Object.keys(VISUAL_LAYOUTS).sort()).toEqual(
      [...LESSON_CARD_VISUALS].sort()
    );
  });

  it("keeps every box and text inside the canvas and every text inside its own box", () => {
    for (const visual of LESSON_CARD_VISUALS) {
      const layout = VISUAL_LAYOUTS[visual];
      const boxes = new Map(layout.boxes.map((box) => [box.id, box]));
      for (const box of layout.boxes) {
        expect(box.x, `${visual}: box ${box.id} left`).toBeGreaterThanOrEqual(-EPS);
        expect(box.y, `${visual}: box ${box.id} top`).toBeGreaterThanOrEqual(-EPS);
        expect(box.x + box.w, `${visual}: box ${box.id} right`).toBeLessThanOrEqual(
          CANVAS.width + EPS
        );
        expect(box.y + box.h, `${visual}: box ${box.id} bottom`).toBeLessThanOrEqual(
          CANVAS.height + EPS
        );
      }

      for (const text of layout.texts) {
        const bounds = estimateTextBounds(text);
        const label = `${visual}: "${text.text}"`;
        expect(bounds.left, `${label} left`).toBeGreaterThanOrEqual(-EPS);
        expect(bounds.top, `${label} top`).toBeGreaterThanOrEqual(-EPS);
        expect(bounds.right, `${label} right`).toBeLessThanOrEqual(CANVAS.width + EPS);
        expect(bounds.bottom, `${label} bottom`).toBeLessThanOrEqual(CANVAS.height + EPS);

        if (text.box) {
          const box = boxes.get(text.box);
          expect(box, `${visual}: text "${text.text}" references box ${text.box}`).toBeDefined();
          if (!box) continue;
          expect(bounds.left, `${label} fits box ${box.id} left`).toBeGreaterThanOrEqual(
            box.x - EPS
          );
          expect(bounds.top, `${label} fits box ${box.id} top`).toBeGreaterThanOrEqual(
            box.y - EPS
          );
          expect(bounds.right, `${label} fits box ${box.id} right`).toBeLessThanOrEqual(
            box.x + box.w + EPS
          );
          expect(bounds.bottom, `${label} fits box ${box.id} bottom`).toBeLessThanOrEqual(
            box.y + box.h + EPS
          );
        }
      }
    }
  });

  it("gives every new visual identified texts and a clean final frame", () => {
    for (const visual of NEW_VISUALS) {
      const layout = VISUAL_LAYOUTS[visual];
      expect(layout.texts.length, `${visual}: final frame texts`).toBeGreaterThanOrEqual(2);
      for (const text of layout.texts) {
        expect(text.id, `${visual}: "${text.text}" has an id`).toBeTruthy();
        if (text.box) continue;
        const bounds = estimateTextBounds(text);
        for (const box of layout.boxes) {
          expect(
            boundsOverlap(bounds, boxBounds(box)),
            `${visual}: "${text.text}" crosses box ${box.id}`
          ).toBe(false);
        }
      }
    }
  });

  it("centers a sole middle-anchored text inside its box", () => {
    for (const visual of LESSON_CARD_VISUALS) {
      const layout = VISUAL_LAYOUTS[visual];
      const boxes = new Map(layout.boxes.map((box) => [box.id, box]));
      for (const text of layout.texts) {
        if (text.anchor !== "middle" || !text.box) continue;
        const rowTexts = layout.texts.filter(
          (other) =>
            other.box === text.box && Math.abs(other.y - text.y) <= 2
        );
        if (rowTexts.length !== 1) continue;
        const box = boxes.get(text.box);
        if (!box) continue;
        const boxCenter = box.x + box.w / 2;
        expect(
          Math.abs(text.x - boxCenter),
          `${visual}: "${text.text}" centered in box ${box.id}`
        ).toBeLessThanOrEqual(2);
      }
    }
  });

  it("never overlaps two texts in the same visual", () => {
    for (const visual of LESSON_CARD_VISUALS) {
      const texts: VisualText[] = VISUAL_LAYOUTS[visual].texts;
      for (let i = 0; i < texts.length; i += 1) {
        for (let j = i + 1; j < texts.length; j += 1) {
          const a = texts[i];
          const b = texts[j];
          if (!a || !b) continue;
          const boundsA = estimateTextBounds(a);
          const boundsB = estimateTextBounds(b);
          expect(
            intersects(boundsA, boundsB),
            `${visual}: "${a.text}" overlaps "${b.text}"`
          ).toBe(false);
        }
      }
    }
  });
});


describe("list algorithms", () => {
  it("numbers list boxes from 1 and reads one position", () => {
    expect(listBoxes(LIST_VALUES)).toEqual([
      { position: 1, value: 4 },
      { position: 2, value: 8 },
      { position: 3, value: 15 }
    ]);
    expect(readListPosition(LIST_VALUES, 1)).toBe(4);
    expect(readListPosition(LIST_VALUES, 2)).toBe(8);
    expect(() => readListPosition(LIST_VALUES, 0)).toThrow();
    expect(() => readListPosition(LIST_VALUES, 4)).toThrow();
  });

  it("traverses every position in order while i goes up", () => {
    expect(traverseSteps(LIST_VALUES)).toEqual([
      { i: 1, position: 1, value: 4 },
      { i: 2, position: 2, value: 8 },
      { i: 3, position: 3, value: 15 }
    ]);
  });

  it("replaces the maximum only when a bigger value appears", () => {
    const steps = maximumSteps(MAX_VALUES);
    expect(steps).toEqual([
      { position: 2, value: 3, best: 7, bestPosition: 1, replaced: false },
      { position: 3, value: 9, best: 9, bestPosition: 3, replaced: true },
      { position: 4, value: 4, best: 9, bestPosition: 3, replaced: false }
    ]);
    expect(steps.filter((step) => step.replaced)).toHaveLength(1);
  });

  it("checks linear search one position at a time until it finds the value", () => {
    const search = linearSearchSteps(SEARCH_VALUES, 16);
    expect(search.found).toBe(true);
    expect(search.position).toBe(4);
    expect(search.steps.map((step) => step.position)).toEqual([1, 2, 3, 4]);
    expect(search.steps.map((step) => step.found)).toEqual([
      false,
      false,
      false,
      true
    ]);
    expect(search.steps[3]?.value).toBe(16);
  });

  it("halves an ordered list and discards the side that cannot hold the value", () => {
    const search = binarySearchSteps(BINARY_VALUES, 38);
    expect(search.found).toBe(true);
    expect(search.position).toBe(7);
    expect(search.steps.map((step) => step.start)).toEqual([1, 5, 7]);
    expect(search.steps.map((step) => step.end)).toEqual([7, 7, 7]);
    expect(search.steps.map((step) => step.middle)).toEqual([4, 6, 7]);
    expect(search.steps.map((step) => step.value)).toEqual([12, 23, 38]);
    expect(search.steps.map((step) => step.discarded)).toEqual([
      "left",
      "left",
      null
    ]);
    expect(search.steps.map((step) => step.discardedRange)).toEqual([
      [1, 4],
      [5, 6],
      null
    ]);
    expect(binarySearchSteps(BINARY_VALUES, 2)).toMatchObject({
      found: true,
      position: 1
    });
    expect(binarySearchSteps(BINARY_VALUES, 99)).toMatchObject({
      found: false,
      position: null
    });
  });
});

describe("sorting algorithms", () => {
  it("selection sort moves the smallest of the unsorted part to the front", () => {
    const run = selectionSortSteps(SORT_VALUES);
    expect(run.final).toEqual([1, 2, 4, 5]);
    expect(run.swapCount).toBe(1);
    expect(run.passes).toHaveLength(3);
    expect(run.passes[0]).toMatchObject({
      pass: 1,
      start: 1,
      minimumPosition: 4,
      minimumValue: 1,
      swapped: true,
      swap: { from: 4, to: 1 },
      array: [1, 2, 4, 5],
      sortedCount: 1
    });
    expect(run.passes[1]).toMatchObject({
      minimumPosition: 2,
      minimumValue: 2,
      swapped: false,
      swap: null,
      sortedCount: 2
    });
    expect(run.passes[2]).toMatchObject({
      minimumPosition: 3,
      minimumValue: 4,
      swapped: false,
      swap: null,
      sortedCount: 3
    });
  });

  it("bubble sort swaps neighbours and leaves the largest at the end", () => {
    const run = bubbleSortSteps(SORT_VALUES);
    expect(run.final).toEqual([1, 2, 4, 5]);
    expect(run.swapCount).toBe(5);
    expect(run.passes).toHaveLength(3);
    expect(run.passes[0]).toMatchObject({
      pass: 1,
      array: [2, 4, 1, 5],
      largestAtEnd: 5
    });
    expect(run.passes[0]?.swaps).toEqual([
      { left: 1, right: 2 },
      { left: 2, right: 3 },
      { left: 3, right: 4 }
    ]);
    expect(run.passes[1]).toMatchObject({
      pass: 2,
      array: [2, 1, 4, 5],
      largestAtEnd: 4
    });
    expect(run.passes[2]).toMatchObject({
      pass: 3,
      array: [1, 2, 4, 5],
      largestAtEnd: 2
    });
    expect(run.events).toHaveLength(5);
    expect(run.events.map((event) => event.array)).toEqual([
      [2, 5, 4, 1],
      [2, 4, 5, 1],
      [2, 4, 1, 5],
      [2, 1, 4, 5],
      [1, 2, 4, 5]
    ]);
  });

  it("insertion sort inserts each value among the already sorted ones", () => {
    const run = insertionSortSteps(SORT_VALUES);
    expect(run.final).toEqual([1, 2, 4, 5]);
    expect(run.steps).toHaveLength(3);
    expect(run.steps.map((step) => step.value)).toEqual([2, 4, 1]);
    expect(run.steps.map((step) => step.position)).toEqual([1, 2, 1]);
    expect(run.steps.map((step) => step.array)).toEqual([
      [2, 5, 4, 1],
      [2, 4, 5, 1],
      [1, 2, 4, 5]
    ]);
  });
});

describe("recursion runs", () => {
  it("piles factorial calls up to the base case and returns in reverse order", () => {
    const trace = factorialTrace(3);
    expect(trace.calls.map((call) => call.label)).toEqual([
      "fact(3)",
      "fact(2)",
      "fact(1)",
      "fact(0)"
    ]);
    expect(trace.base.arg).toBe(0);
    expect(trace.base.base).toBe(true);
    expect(trace.returns.map((item) => item.label)).toEqual([
      "fact(0) = 1",
      "fact(1) = 1",
      "fact(2) = 2",
      "fact(3) = 6"
    ]);
    expect(trace.returns.map((item) => item.value)).toEqual([1, 1, 2, 6]);
    expect(trace.returns.map((item) => item.depth)).toEqual([4, 3, 2, 1]);
    expect(trace.result).toBe(6);
  });

  it("divides a problem into halves, solves the small parts and joins them", () => {
    const trace = divideConquerTrace(8, 2);
    expect(trace.levels.map((level) => level.kind)).toEqual([
      "split",
      "split",
      "solve",
      "join",
      "join"
    ]);
    expect(trace.levels.map((level) => level.sizes)).toEqual([
      [4, 4],
      [2, 2, 2, 2],
      [2, 2, 2, 2],
      [4, 4],
      [8]
    ]);
    expect(trace.final).toBe(8);
    for (const level of trace.levels) {
      expect(level.sizes.reduce((sum, size) => sum + size, 0)).toBe(8);
    }
    const solve = trace.levels.find((level) => level.kind === "solve");
    expect(solve?.sizes.every((size) => size <= trace.base)).toBe(true);
    for (const join of trace.levels.filter((level) => level.kind === "join")) {
      expect(join.from?.reduce((sum, size) => sum + size, 0)).toBe(8);
    }
  });
});

describe("algorithm analysis and tests", () => {
  it("computes relative growth curves with constant, log, linear and quadratic work", () => {
    const points = growthCurves(8);
    expect(points).toHaveLength(8);
    expect(points.map((point) => point.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(points[7]).toEqual({
      n: 8,
      constante: 1,
      logaritmico: 4,
      lineal: 8,
      cuadratico: 64
    });
    for (const key of ["constante", "logaritmico", "lineal", "cuadratico"] as const) {
      const series = points.map((point) => point[key]);
      for (let i = 1; i < series.length; i += 1) {
        expect(series[i]!, key).toBeGreaterThanOrEqual(series[i - 1]!);
      }
    }
    expect(GROWTH_LABELS).toEqual({
      constante: "constante",
      logaritmico: "logarítmico",
      lineal: "lineal",
      cuadratico: "cuadrático"
    });
    expect(normalizeCurve([1, 4, 8, 64])).toEqual([1 / 64, 4 / 64, 8 / 64, 1]);
  });

  it("counts one step for each executed line", () => {
    const run = stepCounterRun();
    expect(run.program).toEqual(["x <- 1", "x <- x + 1", "x <- x + 1", "ESCRIBIR x"]);
    expect(run.events.map((event) => event.step)).toEqual([1, 2, 3, 4]);
    expect(run.events.map((event) => event.line)).toEqual([1, 2, 3, 4]);
    expect(run.events.map((event) => event.code)).toEqual(run.program);
    expect(run.finalCount).toBe(4);
    expect(run.finalX).toBe(3);
  });

  it("runs normal, edge and invalid test cases through the program", () => {
    const cases = testCaseResults();
    expect(cases.map((item) => item.kind)).toEqual(["normal", "borde", "invalido"]);
    expect(cases.map((item) => item.label)).toEqual(["normal", "borde", "inválido"]);
    expect(cases.map((item) => item.input)).toEqual(["5", "0", '"hola"']);
    expect(cases.map((item) => item.expected)).toEqual(["10", "0", "error"]);
    expect(cases.map((item) => item.result)).toEqual(["10", "0", "error"]);
    expect(cases.every((item) => item.matches)).toBe(true);
  });

  it("checks that an algorithm is precise, ends and gives the right answer", () => {
    const checks = algorithmChecks();
    expect(checks.map((check) => check.id)).toEqual([
      "preciso",
      "termina",
      "correcto"
    ]);
    expect(checks.map((check) => check.title)).toEqual([
      "preciso",
      "termina",
      "correcto"
    ]);
    expect(checks.map((check) => check.lines.length)).toEqual([2, 2, 3]);
  });
});

describe("algorithms section diagrams", () => {
  it("gives every algorithm visual identified texts and a clean final frame", () => {
    for (const visual of ALGORITHM_VISUALS) {
      const layout = VISUAL_LAYOUTS[visual];
      expect(layout.texts.length, `${visual}: final frame texts`).toBeGreaterThanOrEqual(2);
      for (const text of layout.texts) {
        expect(text.id, `${visual}: "${text.text}" has an id`).toBeTruthy();
        if (text.box) continue;
        const bounds = estimateTextBounds(text);
        for (const box of layout.boxes) {
          expect(
            boundsOverlap(bounds, boxBounds(box)),
            `${visual}: "${text.text}" crosses box ${box.id}`
          ).toBe(false);
        }
      }
    }
  });

  it("draws list, search and sort final frames from the computed algorithm states", () => {
    const boxTexts = (visual: (typeof ALGORITHM_VISUALS)[number], prefix: string) =>
      VISUAL_LAYOUTS[visual].texts
        .filter((text) => text.id?.startsWith(prefix))
        .map((text) => text.text);

    expect(boxTexts("list-boxes", "val")).toEqual(
      listBoxes(LIST_VALUES).map((box) => String(box.value))
    );
    expect(layoutText(VISUAL_LAYOUTS["list-boxes"], "read").text).toContain(
      String(readListPosition(LIST_VALUES, 2))
    );
    expect(layoutText(VISUAL_LAYOUTS["list-traverse"], "header").text).toContain(
      "LONGITUD"
    );
    expect(boxTexts("list-traverse", "val")).toEqual(
      traverseSteps(LIST_VALUES).map((step) => String(step.value))
    );
    expect(layoutText(VISUAL_LAYOUTS["list-traverse"], "iValue").text).toContain("i = 3");
    expect(layoutText(VISUAL_LAYOUTS["list-maximum"], "best").text).toContain("9");
    expect(layoutText(VISUAL_LAYOUTS["list-maximum"], "note").text).toContain("posición 3");
    expect(boxTexts("linear-search", "val")).toEqual(SEARCH_VALUES.map(String));
    expect(linearSearchSteps(SEARCH_VALUES, 16).steps.map((step) => step.value)).toEqual([
      4, 8, 15, 16
    ]);
    expect(layoutText(VISUAL_LAYOUTS["linear-search"], "result").text).toContain(
      "posición 4"
    );
    expect(boxTexts("binary-search", "val")).toEqual(
      BINARY_VALUES.map(String)
    );
    const binary = binarySearchSteps(BINARY_VALUES, 38);
    const last = binary.steps[binary.steps.length - 1]!;
    expect(layoutText(VISUAL_LAYOUTS["binary-search"], "bounds").text).toBe(
      `inicio = ${last.start} · medio = ${last.middle} · fin = ${last.end}`
    );
    const extra = VISUAL_LAYOUTS["binary-search"].extraTexts ?? [];
    for (const step of binary.steps.slice(0, -1)) {
      expect(extra).toContain(
        `inicio = ${step.start} · medio = ${step.middle} · fin = ${step.end}`
      );
    }

    for (const visual of ["selection-sort", "bubble-sort", "insertion-sort"] as const) {
      const final =
        visual === "selection-sort"
          ? selectionSortSteps(SORT_VALUES).final
          : visual === "bubble-sort"
            ? bubbleSortSteps(SORT_VALUES).final
            : insertionSortSteps(SORT_VALUES).final;
      expect(boxTexts(visual, "val")).toEqual(final.map(String));
      expect(layoutText(VISUAL_LAYOUTS[visual], "result").text).toContain(
        final.join(", ")
      );
    }
  });

  it("keeps growth labels in words and avoids big-O and seconds", () => {
    const layout = VISUAL_LAYOUTS["growth-curves"];
    expect(layoutText(layout, "constante").text).toBe(GROWTH_LABELS.constante);
    expect(layoutText(layout, "logaritmico").text).toBe(GROWTH_LABELS.logaritmico);
    expect(layoutText(layout, "lineal").text).toBe(GROWTH_LABELS.lineal);
    expect(layoutText(layout, "cuadratico").text).toBe(GROWTH_LABELS.cuadratico);
    const texts = [
      ...layout.texts.map((text) => text.text),
      ...(layout.extraTexts ?? []),
      ...VISUAL_SPECS["growth-curves"].beats.map((beat) => beat.caption),
      VISUAL_SPECS["growth-curves"].label
    ].join("\n");
    expect(texts).not.toMatch(/\bO\s*\(/);
    expect(texts).not.toMatch(/segundo/i);
  });

  it("draws step counter, recursion, divide and conquer, test cases and properties from their runs", () => {
    const run = stepCounterRun();
    const stepLayout = VISUAL_LAYOUTS["step-counter"];
    expect(layoutText(stepLayout, "line1").text).toBe(run.program[0]);
    expect(layoutText(stepLayout, "line4").text).toBe(run.program[3]);
    expect(layoutText(stepLayout, "value").text).toBe(String(run.finalCount));

    const recursion = factorialTrace(3);
    const recursionLayout = VISUAL_LAYOUTS["recursion-stack"];
    expect(layoutText(recursionLayout, "header").text).toContain("FUNCION");
    expect(layoutText(recursionLayout, "note1").text).toContain("RETORNAR");
    const finalLabels = ["call3", "call2", "call1", "call0"].map(
      (id) => layoutText(recursionLayout, id).text
    );
    for (const item of recursion.returns) {
      expect(finalLabels.some((text) => text.includes(`${item.label}`))).toBe(true);
    }
    expect(recursionLayout.extraTexts ?? []).toEqual(
      expect.arrayContaining(recursion.calls.map((call) => call.label))
    );

    const divide = divideConquerTrace(8, 2);
    const divideTexts = VISUAL_LAYOUTS["divide-conquer"].texts.map((text) => text.text);
    expect(divideTexts).toContain(`problema ${divide.problem}`);
    expect(divideTexts).toContain(`solución ${divide.final}`);

    const cases = testCaseResults();
    const caseTexts = VISUAL_LAYOUTS["test-cases"].texts.map((text) => text.text);
    for (const item of cases) {
      expect(caseTexts).toContain(item.label);
      expect(caseTexts.some((text) => text.startsWith(`${item.result} `))).toBe(true);
    }

    const checks = algorithmChecks();
    const propertyLayout = VISUAL_LAYOUTS["algorithm-properties"];
    const propertyTexts = propertyLayout.texts.map((text) => text.text);
    for (const check of checks) {
      expect(propertyTexts).toContain(check.title);
      for (const line of check.lines) expect(propertyTexts).toContain(line);
    }
  });
});
