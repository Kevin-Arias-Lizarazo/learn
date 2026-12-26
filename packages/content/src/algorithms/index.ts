import type { Stage } from "@learn/shared";
import { queHaceBueno } from "./que-hace-bueno.js";
import { probarCasos } from "./probar-casos.js";
import { listas } from "./listas.js";
import { recorrerLista } from "./recorrer-lista.js";
import { buscarLineal } from "./buscar-lineal.js";
import { busquedaBinaria } from "./busqueda-binaria.js";
import { ordenar } from "./ordenar.js";
import { pasosCrecimiento } from "./pasos-crecimiento.js";
import { recursion } from "./recursion.js";
import { elegirDisenar } from "./elegir-disenar.js";

/**
 * Stage 3: Bases de algoritmos — the third playable section.
 * One file per topic; each topic is one circle on the section path.
 */
export const stageAlgorithms: Stage = {
  id: "stage-algorithms",
  title: "Bases de algoritmos",
  description:
    "Qué hace bueno a un algoritmo, cómo probarlo con casos, listas, recorridos, búsquedas, ordenamientos, conteo de pasos, recursión y diseño de soluciones.",
  dependsOn: ["stage-pseudocode"],
  topics: [
    queHaceBueno,
    probarCasos,
    listas,
    recorrerLista,
    buscarLineal,
    busquedaBinaria,
    ordenar,
    pasosCrecimiento,
    recursion,
    elegirDisenar
  ]
};
