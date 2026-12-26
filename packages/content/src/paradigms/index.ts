import type { Stage } from "@learn/shared";
import { queEs } from "./que-es.js";
import { imperativo } from "./imperativo.js";
import { estructurado } from "./estructurado.js";
import { declarativo } from "./declarativo.js";
import { objetos } from "./objetos.js";
import { funcional } from "./funcional.js";
import { logico } from "./logico.js";
import { eventos } from "./eventos.js";
import { comparar } from "./comparar.js";
import { elegir } from "./elegir.js";

/**
 * Stage 4: Paradigmas de programación — the fourth playable section.
 * One file per topic; each topic is one circle on the section path.
 */
export const stageParadigms: Stage = {
  id: "stage-paradigms",
  title: "Paradigmas de programación",
  description:
    "Qué es un paradigma, el imperativo, el estructurado, el declarativo, objetos, funcional, lógico, eventos, comparación y elección de soluciones.",
  dependsOn: ["stage-algorithms"],
  topics: [
    queEs,
    imperativo,
    estructurado,
    declarativo,
    objetos,
    funcional,
    logico,
    eventos,
    comparar,
    elegir
  ]
};
