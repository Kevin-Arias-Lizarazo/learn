import type { Stage } from "@learn/shared";
import { queEs } from "./que-es.js";
import { vectores } from "./vectores.js";
import { listasDinamicas } from "./listas.js";
import { enlazadas } from "./enlazadas.js";
import { pilas } from "./pilas.js";
import { colas } from "./colas.js";
import { mapas } from "./mapas.js";
import { conjuntos } from "./conjuntos.js";
import { arboles } from "./arboles.js";
import { elegir } from "./elegir.js";

/** Stage 6: Estructuras de datos. One file per topic. */
export const stageStructures: Stage = {
  id: "stage-structures",
  title: "Estructuras de datos",
  description:
    "Vectores, listas, pilas, colas, mapas, conjuntos, árboles y grafos: cómo organizar los datos para trabajar con ellos.",
  dependsOn: ["stage-algorithms"],
  topics: [queEs, vectores, listasDinamicas, enlazadas, pilas, colas, mapas, conjuntos, arboles, elegir]
};
