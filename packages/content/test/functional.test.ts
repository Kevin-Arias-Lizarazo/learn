import { stageFunctional } from "../src/functional/index.js";
import { checkSection } from "./helpers/section.js";

checkSection({
  stage: stageFunctional,
  titles: [
    "Funciones puras a fondo",
    "Datos que no cambian",
    "Funciones como datos",
    "Funciones que fabrican funciones",
    "Listas sin bucles",
    "Reducir",
    "Componer",
    "Recursión con listas",
    "Datos que pueden faltar",
    "Pensar en funcional"
  ],
  firstDifficulty: 301,
  pieces: [
    [/->/, "funcion-anonima"],
    [/\bREDUCIR\b/, "reducir"],
    [/\bPRIMERO\b|\bRESTO\b/, "primero-resto"],
    [/\bNADA\b/, "posible-valor"]
  ]
});
