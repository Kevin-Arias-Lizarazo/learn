import type { Stage } from "@learn/shared";
import { patQueEs } from "./que-es.js";
import { patCrear } from "./crear.js";
import { patEstrategia } from "./estrategia.js";
import { patObservador } from "./observador.js";
import { patConectar } from "./conectar.js";
import { patEnvolver } from "./envolver.js";
import { patComando } from "./comando.js";
import { patEstado } from "./estado.js";
import { patRecorrer } from "./recorrer-pat.js";
import { patCombinar } from "./combinar.js";

/** Stage 8: Patrones de diseño. One file per topic. */
export const stagePatterns: Stage = {
  id: "stage-patterns",
  title: "Patrones de diseño",
  description:
    "Soluciones con nombre para problemas que se repiten: crear, conectar y coordinar objetos sin enredarlos.",
  dependsOn: ["stage-objects", "stage-structures"],
  topics: [patQueEs, patCrear, patEstrategia, patObservador, patConectar, patEnvolver, patComando, patEstado, patRecorrer, patCombinar]
};
