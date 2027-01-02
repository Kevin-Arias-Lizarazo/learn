import { describe, expect, it } from "vitest";
import { checkProject } from "@learn/shared";
import { LEARN_PATH } from "../src/index.js";

const project = (id: string) => LEARN_PATH.projects!.find((one) => one.id === id)!;

/** The usual mistakes of each project, as a change to its solution. */
const MISTAKES: Record<string, [string, string][]> = {
  "proy-frenado": [
    ["total < distancia", "total <= distancia"],
    ["(2 * freno)", "2 * freno"]
  ],
  "proy-raiz": [
    ["medio * medio <= n", "medio * medio < n"],
    ["desde <= hasta", "desde < hasta"]
  ],
  "proy-kiosco": [
    ["pedido <= hay", "pedido < hay"],
    ["hay - pedido", "hay - 1"]
  ],
  "proy-luz": [
    ["200 + (unidades - 100) * 3", "unidades * 3"],
    ["500 + (unidades - 200) * 5", "unidades * 5"]
  ],
  "proy-tanque": [
    ["lugar <- capacidad - litros", "lugar <- capacidad"],
    ["litros <- litros - l", "litros <- 0"]
  ],
  "proy-mediciones": [
    ["n >= centro - 20 Y ", ""],
    ["n >= centro - 20", "n > centro - 20"]
  ],
  "proy-envios": [
    ["base.precio() + suma", "suma"],
    ["100 + km * 10", "km * 10"]
  ],
  "proy-piedra": [
    ["hambre == 5", "evento.segundos == 5"],
    ["hambre == 10", "hambre == 11"],
    ['    ventana.olvidar("segundo", esperar)\n', ""],
    ["    piedra.visible <- falso\n", ""],
    ['    quien <- "La piedra"\n', ""],
    [
      "USA aviso, respuestas\n  aviso.texto <- azar.elegir(respuestas)",
      "USA aviso, respuestas, hambre\n  hambre <- 0\n  aviso.texto <- azar.elegir(respuestas)"
    ]
  ]
};

describe("projects", () => {
  it("has one at least for each section where programs are written", () => {
    expect(new Set(LEARN_PATH.projects!.map((one) => one.stageId))).toEqual(
      new Set(["pseudocode", "algorithms", "structures", "paradigms", "objects", "functional", "patterns", "interfaces"].map((id) => `stage-${id}`))
    );
    expect(Object.keys(MISTAKES).sort()).toEqual(LEARN_PATH.projects!.map((one) => one.id).sort());
  });

  it.each(Object.entries(MISTAKES).flatMap(([id, list]) => list.map(([right, wrong]) => ({ id, right, wrong }))))(
    "$id notices $wrong instead of $right",
    ({ id, right, wrong }) => {
      const one = project(id);
      const code = one.solution.join("\n");
      expect(code).toContain(right);
      expect(checkProject(code.replace(right, wrong).split("\n"), one).failure).toBeDefined();
    }
  );

  it.each(LEARN_PATH.projects!.filter((one) => one.tests))("$id does not accept the example written by hand", (one) => {
    const program = ["INICIO", ...one.tests![0]!.output.map((line) => `  ESCRIBIR "${line}"`), "FIN"];
    expect(checkProject(program, one).failure).toBeDefined();
  });
});
