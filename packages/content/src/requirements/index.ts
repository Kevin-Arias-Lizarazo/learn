import type { Stage } from "@learn/shared";
import { reqQueEs } from "./que-es.js";
import { reqLevantar } from "./levantar.js";
import { reqEscribir } from "./escribir.js";
import { reqHistorias } from "./historias.js";
import { reqCasosUso } from "./casos-uso.js";
import { reqProcesos } from "./procesos.js";
import { reqMejorar } from "./mejorar.js";
import { reqDatos } from "./datos.js";
import { reqPriorizar } from "./priorizar.js";
import { reqAcompanar } from "./acompanar.js";

/** Stage 10: Requerimientos y procesos. One file per topic. */
export const stageRequirements: Stage = {
  id: "stage-requirements",
  title: "Requerimientos y procesos",
  description:
    "Entender qué necesita la gente, escribirlo sin dudas, dibujar cómo se trabaja y decidir qué hacer primero.",
  dependsOn: ["stage-pseudocode"],
  topics: [reqQueEs, reqLevantar, reqEscribir, reqHistorias, reqCasosUso, reqProcesos, reqMejorar, reqDatos, reqPriorizar, reqAcompanar]
};
