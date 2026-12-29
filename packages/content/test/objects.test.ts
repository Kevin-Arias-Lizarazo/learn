import { stageObjects } from "../src/objects/index.js";
import { checkSection } from "./helpers/section.js";

checkSection({
  stage: stageObjects,
  titles: [
    "Clases y objetos",
    "Datos de cada objeto",
    "Acciones",
    "Construir objetos",
    "Encapsulamiento",
    "Objetos que tienen objetos",
    "Herencia",
    "Polimorfismo",
    "Contratos",
    "Diseñar con objetos"
  ],
  firstDifficulty: 251,
  pieces: [
    [/\bCONSTRUIR\b/, "constructor"],
    [/\bPRIVADO\b/, "dato-privado"],
    [/\bHEREDA\b/, "herencia"],
    [/\bCONTRATO\b|\bCUMPLE\b/, "contrato"],
    [/\bESTE\b/, "este-objeto"]
  ]
});
