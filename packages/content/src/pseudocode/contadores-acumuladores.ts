import type { Topic } from "@learn/shared";

/** Contadores y acumuladores */
export const contadoresYAcumuladores: Topic = {
  id: "pseudo-contadores-acumuladores",
  title: "Contadores y acumuladores",
  description: "Variables que cuentan y juntan totales en cada vuelta.",
  lessons: [
    {
      id: "s1-acumulador",
      title: "Acumuladores: sumar en cada vuelta",
      summary:
        "Un acumulador es una variable que se inicializa antes del bucle y se actualiza en cada vuelta para juntar un total. Al terminar el bucle guarda la suma o el total recolectado.",
      cards: [
        {
          title: "Una variable que acumula",
          text: "Un acumulador es una variable que se actualiza en cada vuelta de un bucle para juntar un total. Se inicializa antes del bucle, por ejemplo suma <- 0, y dentro suma <- suma + valor.",
          visual: "accumulator",
          teaches: ["acumulador-bucle", "variables", "asignacion"]
        },
        {
          title: "Inicializar y sumar",
          text: "Antes del bucle el acumulador se inicializa en 0. En cada vuelta se suma el valor nuevo al valor que ya tenía. Al terminar el bucle, el acumulador guarda el total de todas las vueltas.",
          visual: "accumulator",
          teaches: ["acumulador-bucle", "asignacion-sobrescribe"]
        },
        {
          title: "Ejemplo completo",
          text: "Con suma <- 0 y un PARA que recorre del 1 al 3, dentro se hace suma <- suma + i. Al terminar, suma vale 6 porque 0 + 1 + 2 + 3 = 6.",
          visual: "accumulator",
          teaches: ["acumulador-bucle", "asignacion"]
        }
      ],
      soundscape: "network",
      difficulty: 16,
      exercises: [
        {
          kind: "predict_output",
          id: "s1-l4-e2",
          prompt: "¿Qué imprime este algoritmo?",
          code: [
            "suma <- 0",
            "PARA i <- 1 HASTA 3 HACER",
            "  suma <- suma + i",
            "FIN PARA",
            "ESCRIBIR suma"
          ],
          acceptedOutputs: ["6"],
          explanation: "El bucle suma 1 + 2 + 3. La variable suma acumula: 0, 1, 3, 6.",
          concept: "acumulador-bucle",
          requires: [
            "variables",
            "asignacion",
            "asignacion-sobrescribe",
            "expresiones-aritmeticas",
            "para-bucle",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "mc",
          id: "s1-acumulador-e2",
          prompt: "¿Qué hace un acumulador dentro de un bucle?",
          options: [
            "Guarda y actualiza un total en cada vuelta",
            "Reinicia el bucle desde el principio",
            "Muestra el resultado en pantalla",
            "Cuenta cuántas variables existen"
          ],
          correctIndex: 0,
          explanation:
            "Un acumulador junta valores: se inicializa antes del bucle y en cada vuelta suma o agrega el valor nuevo al total.",
          concept: "acumulador-bucle",
          requires: ["variables", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "s1-acumulador-e3",
          prompt: "Completá la línea que suma cada vuelta al acumulador:",
          codeTemplate: [
            "INICIO",
            "  suma <- 0",
            "  PARA i <- 1 HASTA 4 HACER",
            "    suma <- ___",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          blanks: [{ options: ["suma + i", "0", "i - suma"], correctIndex: 0 }],
          explanation:
            "Cada vuelta suma i al valor que ya tenía suma. Al terminar recorre 1, 2, 3 y 4 y el total es 10.",
          concept: "acumulador-bucle",
          requires: [
            "variables",
            "asignacion",
            "asignacion-sobrescribe",
            "expresiones-aritmeticas",
            "para-bucle",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "predict_output",
          id: "s1-acumulador-e4",
          prompt: "¿Qué muestra este algoritmo al terminar?",
          code: [
            "total <- 0",
            "PARA i <- 1 HASTA 4 HACER",
            "  total <- total + i",
            "FIN PARA",
            "ESCRIBIR total"
          ],
          acceptedOutputs: ["10"],
          explanation: "El bucle suma 1 + 2 + 3 + 4. El acumulador empieza en 0 y termina en 10.",
          concept: "acumulador-bucle",
          requires: [
            "variables",
            "asignacion",
            "asignacion-sobrescribe",
            "expresiones-aritmeticas",
            "para-bucle",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        }
      ]
    }
  ]
};
