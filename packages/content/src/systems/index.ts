import type { Stage } from "@learn/shared";
import { queEsUnSistema } from "./que-es-un-sistema.js";
import { partesYRelaciones } from "./partes-y-relaciones.js";
import { softwareComoSistema } from "./software-como-sistema.js";
import { limitesYEntorno } from "./limites-y-entorno.js";
import { modelarUnSistema } from "./modelar-un-sistema.js";

/**
 * Stage 1: Sistemas y TGS (Teoría General de Sistemas).
 * One file per topic; each topic is one circle on the section path.
 */
export const stageTGS: Stage = {
  id: "stage-tgs",
  title: "Sistemas y TGS",
  description: "La base de todo: qué es un sistema, sus partes, entradas/salidas, límites y por qué el software también es un sistema.",
  dependsOn: [],
  topics: [queEsUnSistema, partesYRelaciones, softwareComoSistema, limitesYEntorno, modelarUnSistema]
};
