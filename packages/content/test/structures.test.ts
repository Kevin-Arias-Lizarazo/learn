import { stageStructures } from "../src/structures/index.js";
import { checkSection } from "./helpers/section.js";

checkSection({
  stage: stageStructures,
  titles: [
    "Qué es una estructura",
    "Vectores y tablas",
    "Listas que crecen",
    "Listas enlazadas",
    "Pilas",
    "Colas",
    "Mapas",
    "Conjuntos",
    "Árboles y grafos",
    "Elegir la estructura"
  ],
  firstDifficulty: 151,
  pieces: [
    [/\bVECTOR\b/, "vector"],
    [/\]\[/, "matriz"],
    [/\bAGREGAR\b/, "lista-dinamica"],
    [/\bINSERTAR\b|\bQUITAR\b/, "insertar-quitar"],
    [/\bNODO\b/, "nodo"],
    [/\bENLAZAR\b|\bSIGUIENTE\b/, "enlace"],
    [/\bA?PILA\b|\bAPILAR\b|\bDESAPILAR\b/, "pila"],
    [/\bTOPE\b|\bVACIA\b/, "consultar-pila"],
    [/\bCOLA\b|\bENCOLAR\b|\bDESENCOLAR\b|\bFRENTE\b/, "cola"],
    [/\bMAPA\b|\bPONER\b|\bOBTENER\b/, "mapa"],
    [/\bTIENE\b/, "clave-ausente"],
    [/\bCLAVES\b/, "recorrer-mapa"],
    [/\bCONJUNTO\b/, "conjunto"],
    [/\bUNION\b|\bCOMUNES\b/, "union-interseccion"],
    [/\bRAMA\b|\bIZQUIERDA\b|\bDERECHA\b/, "arbol"]
  ]
});
