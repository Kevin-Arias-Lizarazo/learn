import type { Stage } from "@learn/shared";
import { queEsUnSistema } from "./que-es-un-sistema.js";
import { entradasProcesoSalidas } from "./entradas-proceso-salidas.js";
import { partesYRelaciones } from "./partes-y-relaciones.js";
import { limitesYEntorno } from "./limites-y-entorno.js";
import { retroalimentacion } from "./retroalimentacion.js";
import { subsistemasYJerarquia } from "./subsistemas-jerarquia.js";
import { propiedades } from "./propiedades.js";
import { tiposDeSistemas } from "./tipos-de-sistemas.js";
import { modelarUnSistema } from "./modelar-un-sistema.js";
import { softwareComoSistema } from "./software-como-sistema.js";

/**
 * Stage 1: Sistemas y TGS (Teoría General de Sistemas).
 * One file per topic; each topic is one circle on the section path.
 * 10 topics x 5 phases = 50 phases.
 */
export const stageTGS: Stage = {
  id: "stage-tgs",
  title: "Sistemas y TGS",
  description: "La base de todo: qué es un sistema, sus partes, entradas y salidas, límites, retroalimentación, propiedades y por qué el software también es un sistema.",
  dependsOn: [],
  topics: [
    queEsUnSistema,
    entradasProcesoSalidas,
    partesYRelaciones,
    limitesYEntorno,
    retroalimentacion,
    subsistemasYJerarquia,
    propiedades,
    tiposDeSistemas,
    modelarUnSistema,
    softwareComoSistema
  ]
};
