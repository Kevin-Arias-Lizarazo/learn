import type { Topic } from "@learn/shared";

/** Algoritmos */
export const algoritmos: Topic = {
  id: "pseudo-algoritmos",
  title: "Algoritmos",
  description: "Qué es un algoritmo y cómo se escribe entre INICIO y FIN.",
  lessons: [
    {
      id: "s1-l1",
      title: "Tu primer algoritmo",
      summary:
        "Un algoritmo es una secuencia finita y ordenada de pasos que resuelve un problema. En pseudocódigo, esa secuencia se escribe entre INICIO y FIN; ESCRIBIR muestra un resultado en pantalla.",
      cards: [
        {
          title: "Pasos ordenados",
          text: "Un algoritmo es una secuencia finita y ordenada de pasos que resuelve un problema. Preparar un mate es un algoritmo: pasos claros, en orden, con un final.",
          visual: "algorithm-steps",
          teaches: ["definicion-algoritmo"]
        },
        {
          title: "INICIO y FIN",
          text: "En pseudocódigo, un algoritmo empieza con INICIO y termina con FIN. Entre esas dos palabras van los pasos, uno debajo del otro, en el orden en que se ejecutan.",
          visual: "algorithm-steps",
          teaches: ["estructura-algoritmo"]
        },
        {
          title: "ESCRIBIR muestra",
          text: "ESCRIBIR muestra en la pantalla lo que le pedís. Por ejemplo, ESCRIBIR \"Hola\" muestra el texto Hola. Las comillas marcan que es un texto y no se muestran.",
          visual: "screen-output",
          teaches: ["escribir-salida"]
        }
      ],
      soundscape: "orbit",
      difficulty: 6,
      exercises: [
        {
          kind: "mc",
          id: "s1-l1-e1",
          prompt: "¿Cuál de estas describe mejor un algoritmo?",
          options: [
            "Un programa escrito en un lenguaje como Python",
            "Una secuencia finita y ordenada de pasos que resuelve un problema",
            "Una lista de tareas sin orden específico",
            "Un diagrama de la computadora"
          ],
          correctIndex: 1,
          explanation:
            "Un algoritmo no depende de un lenguaje: es la secuencia de pasos. El programa es la implementación de un algoritmo en un lenguaje concreto.",
          concept: "definicion-algoritmo",
          requires: []
        },
        {
          kind: "mc",
          id: "s1-l1-e2",
          prompt: "¿Qué hace ESCRIBIR \"Hola\" en pseudocódigo?",
          options: [
            "Borra el texto Hola",
            "Pide al usuario que escriba Hola",
            "Muestra el texto Hola en la pantalla",
            "Compara Hola con otro texto"
          ],
          correctIndex: 2,
          explanation:
            "ESCRIBIR muestra información en la pantalla. En términos de sistemas, es una salida del algoritmo.",
          concept: "escribir-salida",
          requires: []
        },
        {
          kind: "order_steps",
          id: "s1-l1-e5",
          prompt: "Ordená un algoritmo que muestra el texto Listo:",
          steps: ["INICIO", "ESCRIBIR \"Listo\"", "FIN"],
          explanation:
            "Primero INICIO, después ESCRIBIR el texto y al final FIN. El orden importa: así se ejecuta línea por línea.",
          concept: "estructura-algoritmo",
          requires: ["escribir-salida"]
        },
        {
          kind: "predict_output",
          id: "s1-l1-e6",
          prompt: "¿Qué muestra este algoritmo?",
          code: ["INICIO", "  ESCRIBIR \"Hola\"", "FIN"],
          acceptedOutputs: ["Hola"],
          explanation: "ESCRIBIR muestra el texto sin las comillas: Hola.",
          concept: "escribir-salida",
          requires: ["estructura-algoritmo"]
        }
      ]
    }
  ]
};
