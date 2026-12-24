import type { Stage } from "@learn/shared";
import { algoritmos } from "./algoritmos.js";
import { variables } from "./variables.js";
import { leerDatos } from "./leer-datos.js";
import { operadores } from "./operadores.js";
import { condicionales } from "./condicionales.js";
import { bucles } from "./bucles.js";
import { contadoresYAcumuladores } from "./contadores-acumuladores.js";

/**
 * Stage 2: Pseudocódigo bases — the second rung after systems (TGS).
 * One file per topic; each topic is one circle on the section path.
 */
export const stagePseudocode: Stage = {
  id: "stage-pseudocode",
  title: "Pseudocódigo",
  description: "La lógica antes que el lenguaje: algoritmos con INICIO/FIN, variables, LEER, ESCRIBIR, decisiones y bucles.",
  dependsOn: ["stage-tgs"],
  topics: [algoritmos, variables, leerDatos, operadores, condicionales, bucles, contadoresYAcumuladores]
};
