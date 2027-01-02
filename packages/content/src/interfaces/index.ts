import type { Stage } from "@learn/shared";
import { ventanaPrimera } from "./primera-ventana.js";
import { cuandoTocan } from "./cuando-tocan.js";
import { cambiarLoQueSeVe } from "./cambiar.js";
import { queTraeElEvento } from "./evento.js";
import { queElijaLaSuerte } from "./azar.js";
import { elTiempoPasa } from "./tiempo.js";
import { moverseYEsconderse } from "./moverse.js";
import { dejarDeResponder } from "./olvidar.js";
import { dibujarConElDedo } from "./dibujar.js";

/**
 * Stage 9: Interfaces. One file per topic.
 *
 * "Lo que alguien escribe" goes between queTraeElEvento and queElijaLaSuerte,
 * with the difficulties 421 to 425, which nobody else uses.
 */
export const stageInterfaces: Stage = {
  id: "stage-interfaces",
  title: "Interfaces",
  description:
    "Ventanas con botones, dibujos y relojes que responden a lo que alguien hace. Para hacer cosas bobas, a mano.",
  dependsOn: ["stage-patterns", "stage-functional"],
  topics: [
    ventanaPrimera,
    cuandoTocan,
    cambiarLoQueSeVe,
    queTraeElEvento,
    queElijaLaSuerte,
    elTiempoPasa,
    moverseYEsconderse,
    dejarDeResponder,
    dibujarConElDedo
  ]
};
