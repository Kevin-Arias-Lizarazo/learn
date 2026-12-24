import type { Topic } from "@learn/shared";

/** Variables */
export const variables: Topic = {
  id: "pseudo-variables",
  title: "Variables",
  description: "Cajas con nombre que guardan valores que pueden cambiar.",
  lessons: [
    {
      id: "s1-l2",
      title: "Variables y asignación",
      summary:
        "Una variable es una caja con un nombre que guarda un valor que puede cambiar. La asignación se escribe con <-: a la izquierda va el nombre de la variable y a la derecha el valor que se guarda.",
      cards: [
        {
          title: "Una caja con nombre",
          text: "Una variable es una caja con un nombre que guarda un valor. Por ejemplo, la variable edad puede guardar 15. Ese valor puede cambiar más adelante.",
          visual: "variable-box",
          teaches: ["variables"]
        },
        {
          title: "Guardar con <-",
          text: "La asignación se escribe con <-: a la izquierda va el nombre de la variable y a la derecha el valor que se guarda. edad <- 15 guarda 15 dentro de edad.",
          visual: "variable-box",
          teaches: ["asignacion", "asignacion-sobrescribe"]
        },
        {
          title: "Se sobrescribe",
          text: "Cada asignación reemplaza el valor anterior. Si primero hacés edad <- 15 y después edad <- 20, edad vale 20: lo último que guardás es lo que queda.",
          visual: "variable-box",
          teaches: ["asignacion", "asignacion-sobrescribe"]
        }
      ],
      soundscape: "memory",
      difficulty: 7,
      exercises: [
        {
          kind: "mc",
          id: "s1-l2-e5",
          prompt: "Después de x <- 3 y luego x <- 8, ¿cuánto vale x?",
          options: ["3", "8", "11", "No vale nada"],
          correctIndex: 1,
          explanation:
            "La segunda asignación reemplaza el valor anterior: x pasa de 3 a 8.",
          concept: "asignacion-sobrescribe",
          requires: ["variables", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "s1-l2-e6",
          prompt: "Completá la asignación para guardar el texto \"Ana\" en la variable nombre:",
          codeTemplate: ["INICIO", "  nombre <- ___", "  ESCRIBIR nombre", "FIN"],
          blanks: [{ options: ["\"Ana\"", "\"Beto\"", "\"Fin\""], correctIndex: 0 }],
          explanation:
            "La asignación guarda el texto \"Ana\" en nombre; después ESCRIBIR lo muestra.",
          concept: "asignacion",
          requires: ["variables", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "order_steps",
          id: "s1-l2-e7",
          prompt: "Ordená un algoritmo que guarda 7 en numero y lo muestra:",
          steps: ["INICIO", "numero <- 7", "ESCRIBIR numero", "FIN"],
          explanation:
            "Primero se guarda el valor con la asignación, después se muestra y al final se cierra con FIN.",
          concept: "asignacion",
          requires: ["variables", "estructura-algoritmo", "escribir-salida"]
        }
      ]
    }
  ]
};
