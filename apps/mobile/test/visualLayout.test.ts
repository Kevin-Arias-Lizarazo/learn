import { describe, expect, it } from "vitest";
import { LESSON_CARD_VISUALS } from "@learn/shared";
import {
  CANVAS,
  VISUAL_LAYOUTS,
  estimateTextBounds,
  layoutBox,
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
import {
  DIVIDE_VALUES,
  divideConquerMaximum,
  factorialTrace
} from "../src/visuals/recursionRuns";
import {
  GROWTH_LABELS,
  algorithmChecks,
  growthChart,
  growthCurves,
  growthWork,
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
        if (!box || box.id === "plot") continue;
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
      "factorial(3)",
      "factorial(2)",
      "factorial(1)",
      "factorial(0)"
    ]);
    expect(trace.base.arg).toBe(0);
    expect(trace.base.base).toBe(true);
    expect(trace.returns.map((item) => item.label)).toEqual([
      "factorial(0) = 1",
      "factorial(1) = 1",
      "factorial(2) = 2",
      "factorial(3) = 6"
    ]);
    expect(trace.returns.map((item) => item.value)).toEqual([1, 1, 2, 6]);
    expect(trace.returns.map((item) => item.depth)).toEqual([4, 3, 2, 1]);
    expect(trace.result).toBe(6);
  });

  it("finds the largest of [4, 9, 2, 7] by splitting, solving halves and joining", () => {
    expect(DIVIDE_VALUES).toEqual([4, 9, 2, 7]);
    const run = divideConquerMaximum(DIVIDE_VALUES);
    expect(run.values).toEqual([4, 9, 2, 7]);
    expect(run.split).toEqual({ left: [4, 9], right: [2, 7] });
    expect(run.leaves).toEqual([[4], [9], [2], [7]]);
    expect(run.halves).toEqual([
      { values: [4, 9], result: 9 },
      { values: [2, 7], result: 7 }
    ]);
    expect(run.results).toEqual([9, 7]);
    expect(run.final).toBe(9);
    expect(run.final).toBe(Math.max(...DIVIDE_VALUES));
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

  it("draws one growth chart with a shared scale and ordered right edge", () => {
    const chart = growthChart(8, 9);
    expect(chart.maxN).toBe(8);
    expect(chart.yMax).toBe(9);
    expect(chart.rightEdgeOrder).toEqual([
      "constante",
      "logaritmico",
      "lineal",
      "cuadratico"
    ]);
    expect(chart.rightEdge).toEqual({
      constante: 1,
      logaritmico: 4,
      lineal: 8,
      cuadratico: 64
    });
    const labels = [1, 2, 3, 4, 5, 6, 7, 8];
    for (const series of chart.series) {
      expect(series.points.map((point) => point.n)).toEqual(labels);
      expect(series.rightEdge).toBe(chart.rightEdge[series.kind]);
      expect(series.points.every((point) => point.value === growthCurves(8)[point.n - 1]![series.kind])).toBe(true);
      expect(series.points.every((point) => Math.abs(point.ratio - point.value / chart.yMax) < 1e-9)).toBe(true);
    }
    const ratios = chart.rightEdgeOrder.map((kind) => chart.rightEdge[kind]! / chart.yMax);
    expect(ratios).toEqual([1 / 9, 4 / 9, 8 / 9, 64 / 9]);
    for (let index = 1; index < ratios.length; index += 1) {
      expect(ratios[index]!).toBeGreaterThan(ratios[index - 1]!);
    }
    expect(ratios[3]).toBeGreaterThan(1);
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
    expect(cases.every((item) => item.program === "programa: ESCRIBIR n + n")).toBe(true);
  });

  it("checks that an algorithm is precise, finite and gives the right answer", () => {
    const checks = algorithmChecks();
    expect(checks.map((check) => check.id)).toEqual([
      "preciso",
      "finito",
      "correcto"
    ]);
    expect(checks.map((check) => check.title)).toEqual([
      "preciso",
      "finito",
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
    const traverseBoxes = ["pos1", "pos2", "pos3"].map((id) =>
      layoutBox(VISUAL_LAYOUTS["list-traverse"], id)
    );
    const traverseLeft = Math.min(...traverseBoxes.map((box) => box.x));
    const traverseRight = Math.max(...traverseBoxes.map((box) => box.x + box.w));
    expect((traverseLeft + traverseRight) / 2).toBe(CANVAS.width / 2);
    expect(layoutText(VISUAL_LAYOUTS["list-maximum"], "best").text).toContain("9");
    expect(layoutText(VISUAL_LAYOUTS["list-maximum"], "note").text).toContain("posición 3");
    expect(SEARCH_VALUES).toEqual([15, 4, 23, 16, 8]);
    expect(boxTexts("linear-search", "val")).toEqual(SEARCH_VALUES.map(String));
    expect(linearSearchSteps(SEARCH_VALUES, 16).steps.map((step) => step.value)).toEqual([
      15, 4, 23, 16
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
    expect(layoutText(VISUAL_LAYOUTS["bubble-sort"], "header").text).toContain(
      "burbujeo"
    );
    expect(VISUAL_SPECS["bubble-sort"].beats[0]?.caption.toLowerCase()).toContain(
      "burbujeo"
    );
    expect(VISUAL_SPECS["bubble-sort"].beats[3]?.caption).toContain(
      "el 4 queda en su lugar, antes del 5"
    );
  });

  it("keeps growth labels in words, one shared chart and avoids big-O and seconds", () => {
    const layout = VISUAL_LAYOUTS["growth-curves"];
    expect(layout.boxes.map((box) => box.id)).toEqual(["plot"]);
    expect(layoutText(layout, "constante").text).toBe(GROWTH_LABELS.constante);
    expect(layoutText(layout, "logaritmico").text).toBe(GROWTH_LABELS.logaritmico);
    expect(layoutText(layout, "lineal").text).toBe(GROWTH_LABELS.lineal);
    expect(layoutText(layout, "cuadratico").text).toBe(GROWTH_LABELS.cuadratico);
    expect(layoutText(layout, "xAxis").text).toBe("cantidad de datos");
    expect(layoutText(layout, "yAxis").text).toBe("pasos");
    expect(layoutText(layout, "bottom").text).toBe(
      "el trabajo crece distinto según el algoritmo"
    );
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
    expect(layoutText(recursionLayout, "header").text).toBe("FUNCION factorial(n)");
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
    for (const id of ["call3", "call2", "call1", "call0"]) {
      const label = layoutText(recursionLayout, id);
      const bounds = estimateTextBounds(label);
      const box = layoutBox(recursionLayout, id);
      expect(bounds.left, `${id} left`).toBeGreaterThanOrEqual(box.x - EPS);
      expect(bounds.right, `${id} right`).toBeLessThanOrEqual(box.x + box.w + EPS);
    }

    const divide = divideConquerMaximum(DIVIDE_VALUES);
    const divideLayout = VISUAL_LAYOUTS["divide-conquer"];
    const divideTexts = divideLayout.texts.map((text) => text.text);
    expect(divideTexts).toContain("mayor de [4, 9, 2, 7]");
    expect(divideTexts).toContain("[4, 9]");
    expect(divideTexts).toContain("[2, 7]");
    for (const value of DIVIDE_VALUES) {
      expect(divideTexts).toContain(String(value));
    }
    expect(divideTexts).toContain(`resultado: ${divide.final}`);
    const solutionBox = layoutBox(divideLayout, "solution");
    expect(solutionBox.y + solutionBox.h).toBeLessThanOrEqual(CANVAS.height);
    expect(divideTexts).toContain("mayor 9");
    expect(divideTexts).toContain("mayor 7");

    const cases = testCaseResults();
    const caseLayout = VISUAL_LAYOUTS["test-cases"];
    expect(layoutText(caseLayout, "program").text).toBe(
      "programa: ESCRIBIR n + n"
    );
    const caseTexts = caseLayout.texts.map((text) => text.text);
    for (const item of cases) {
      expect(caseTexts).toContain(item.label);
      expect(caseTexts.some((text) => text.startsWith(`${item.result} `))).toBe(true);
    }
    const table = layoutBox(caseLayout, "table");
    const inner = ["head", "row1", "row2", "row3"].map((id) =>
      layoutBox(caseLayout, id)
    );
    for (const box of inner) {
      expect(box.x - table.x).toBeGreaterThanOrEqual(6);
      expect(table.x + table.w - (box.x + box.w)).toBeGreaterThanOrEqual(6);
      expect(box.y - table.y).toBeGreaterThanOrEqual(6);
      expect(table.y + table.h - (box.y + box.h)).toBeGreaterThanOrEqual(6);
    }
    for (let index = 1; index < inner.length; index += 1) {
      const previous = inner[index - 1]!;
      const current = inner[index]!;
      expect(current.y - (previous.y + previous.h)).toBeGreaterThanOrEqual(4);
    }

    const checks = algorithmChecks();
    const propertyLayout = VISUAL_LAYOUTS["algorithm-properties"];
    expect(layoutText(propertyLayout, "titleT").text).toBe("finito");
    const propertyTexts = propertyLayout.texts.map((text) => text.text);
    for (const check of checks) {
      expect(propertyTexts).toContain(check.title);
      for (const line of check.lines) expect(propertyTexts).toContain(line);
    }
    const propertyStory = [
      VISUAL_SPECS["algorithm-properties"].label,
      ...VISUAL_SPECS["algorithm-properties"].beats.map((beat) => beat.caption),
      ...propertyTexts
    ].join("\n");
    expect(propertyStory).toContain("finito");
    expect(propertyStory.toLowerCase()).toContain("siempre llega al final");
  });
});

describe("growth chart labels", () => {
  it("keeps every curve label clear of every curve", () => {
    const layout = VISUAL_LAYOUTS["growth-curves"];
    const plot = layout.boxes.find((box) => box.id === "plot")!;
    const left = plot.x + 14;
    const right = plot.x + plot.w - 10;
    const top = plot.y + 10;
    const bottom = plot.y + plot.h - 8;
    const kinds = ["constante", "logaritmico", "lineal", "cuadratico"] as const;
    for (const labelKind of kinds) {
      const label = layout.texts.find((text) => text.id === labelKind)!;
      const half = (label.text.length * label.fontSize * 0.58) / 2;
      for (const kind of kinds) {
        for (let x = label.x - half; x <= label.x + half; x += 1) {
          const y = bottom - (growthWork(kind, 1 + ((x - left) / (right - left)) * 7) / 9) * (bottom - top);
          const inside = y > label.y - label.fontSize * 0.8 && y < label.y + 3;
          expect(inside, `${labelKind} label over ${kind} curve`).toBe(false);
        }
      }
    }
  });
});
