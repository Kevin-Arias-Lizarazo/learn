import { stageArchitecture } from "../src/architecture/index.js";
import { checkSection } from "./helpers/section.js";

checkSection({
  stage: stageArchitecture,
  titles: [
    "Qué es una arquitectura",
    "Módulos",
    "Capas",
    "Depender de contratos",
    "Cliente y servidor",
    "Guardar datos",
    "Un programa o varios",
    "Avisar sin esperar",
    "Cuando algo falla",
    "Decidir y cambiar"
  ],
  firstDifficulty: 451,
  pieces: [],
  prose: true
});
