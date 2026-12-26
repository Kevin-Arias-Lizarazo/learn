import type { Stage } from "@learn/shared";
import { puras } from "./puras.js";
import { inmutable } from "./inmutable.js";
import { valores } from "./valores.js";
import { fabricas } from "./fabricas.js";
import { listasFunc } from "./listas-func.js";
import { reducir } from "./reducir.js";
import { componerFunc } from "./componer-func.js";
import { recursionFunc } from "./recursion-func.js";
import { ausentes } from "./ausentes.js";
import { pensar } from "./pensar.js";

/** Stage 7: Programación funcional. One file per topic. */
export const stageFunctional: Stage = {
  id: "stage-functional",
  title: "Programación funcional",
  description:
    "Funciones puras, datos que no cambian, funciones como valores, reducir, componer y recursión para programar sin sorpresas.",
  dependsOn: ["stage-paradigms"],
  topics: [puras, inmutable, valores, fabricas, listasFunc, reducir, componerFunc, recursionFunc, ausentes, pensar]
};
