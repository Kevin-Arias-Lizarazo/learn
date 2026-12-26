import type { Stage } from "@learn/shared";
import { clases } from "./clases.js";
import { atributos } from "./atributos.js";
import { acciones } from "./acciones.js";
import { construir } from "./construir.js";
import { encapsular } from "./encapsular.js";
import { componer } from "./componer.js";
import { herencia } from "./herencia.js";
import { polimorfismo } from "./polimorfismo.js";
import { contratos } from "./contratos.js";
import { diseno } from "./diseno.js";

/** Stage 5: Programación orientada a objetos. One file per topic. */
export const stageObjects: Stage = {
  id: "stage-objects",
  title: "Programación orientada a objetos",
  description:
    "Clases, objetos, encapsulamiento, composición, herencia, polimorfismo y contratos para modelar problemas.",
  dependsOn: ["stage-paradigms"],
  topics: [
    clases,
    atributos,
    acciones,
    construir,
    encapsular,
    componer,
    herencia,
    polimorfismo,
    contratos,
    diseno
  ]
};
