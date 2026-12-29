import { stagePatterns } from "../src/patterns/index.js";
import { checkSection } from "./helpers/section.js";

checkSection({
  stage: stagePatterns,
  titles: [
    "Qué es un patrón",
    "Crear objetos",
    "Estrategia",
    "Observador",
    "Adaptador y fachada",
    "Decorador e intermediario",
    "Comando",
    "Estado",
    "Árboles, recorridos y cadenas",
    "Combinar y decidir"
  ],
  firstDifficulty: 351,
  pieces: [],
  prose: true
});
