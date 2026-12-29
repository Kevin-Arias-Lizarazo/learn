import type { Stage } from "@learn/shared";
import { arqQueEs } from "./que-es.js";
import { arqModulos } from "./modulos.js";
import { arqCapas } from "./capas.js";
import { arqDepender } from "./depender.js";
import { arqServidor } from "./servidor.js";
import { datosArq } from "./datos-arq.js";
import { estilos } from "./estilos.js";
import { mensajes } from "./mensajes.js";
import { fallas } from "./fallas.js";
import { decidir } from "./decidir.js";

/** Stage 9: Arquitecturas. One file per topic. */
export const stageArchitecture: Stage = {
  id: "stage-architecture",
  title: "Arquitecturas",
  description:
    "Módulos, capas, contratos, servidores, datos, servicios y fallas: cómo organizar un sistema para que se pueda cambiar.",
  dependsOn: ["stage-structures", "stage-objects", "stage-requirements"],
  topics: [arqQueEs, arqModulos, arqCapas, arqDepender, arqServidor, datosArq, estilos, mensajes, fallas, decidir]
};
