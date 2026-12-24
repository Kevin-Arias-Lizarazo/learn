import type { Topic } from "@learn/shared";

/** Leer datos */
export const leerDatos: Topic = {
  id: "pseudo-leer-datos",
  title: "Leer datos",
  description: "Cómo pedir datos a la persona que usa el programa.",
  lessons: [
    {
      id: "s1-leer",
      title: "LEER: recibir datos",
      summary:
        "LEER pide un dato a la persona que usa el programa y lo guarda en una variable. Después el algoritmo puede usar ese valor, por ejemplo para mostrarlo con ESCRIBIR.",
      cards: [
        {
          title: "Pedir un dato",
          text: "LEER pide un dato a la persona que usa el programa y lo guarda en una variable. Por ejemplo, LEER nombre espera que la persona escriba un nombre y lo guarda en nombre.",
          visual: "keyboard-input",
          teaches: ["leer-entrada"]
        },
        {
          title: "De la persona a la variable",
          text: "Cuando el programa llega a LEER, se detiene, espera lo que la persona escribe y guarda ese valor en la variable indicada. Después puede usar ese valor.",
          visual: "keyboard-input",
          teaches: ["leer-entrada", "variables"]
        },
        {
          title: "Leer y mostrar",
          text: "Podés combinar LEER y ESCRIBIR: primero LEER nombre guarda lo que la persona escribe y después ESCRIBIR \"Hola, \", nombre muestra el saludo.",
          visual: "screen-output",
          teaches: ["leer-entrada", "escribir-salida"]
        }
      ],
      soundscape: "terminal",
      difficulty: 8,
      exercises: [
        {
          kind: "fill_blank",
          id: "s1-l1-e3",
          prompt: "Completa el algoritmo que saluda al usuario por su nombre:",
          codeTemplate: [
            "INICIO",
            "  ESCRIBIR \"¿Cómo te llamás?\"",
            "  ___ nombre",
            "  ESCRIBIR \"Hola, \", nombre",
            "FIN"
          ],
          blanks: [{ options: ["LEER", "ESCRIBIR", "SUMAR"], correctIndex: 0 }],
          explanation:
            "Para recibir el nombre del usuario usamos LEER: toma lo que la persona teclea y lo guarda en la variable nombre.",
          concept: "leer-entrada",
          requires: ["variables", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "order_steps",
          id: "s1-l1-e4",
          prompt: "Ordená los pasos de un algoritmo que pregunta tu edad y la muestra:",
          steps: ["INICIO", "LEER edad", "ESCRIBIR \"Tu edad es: \", edad", "FIN"],
          explanation:
            "Todo algoritmo empieza con INICIO y termina con FIN. Entre medio, los pasos van en el orden en que se ejecutan: primero se lee el dato, después se usa.",
          concept: "estructura-algoritmo",
          requires: ["leer-entrada", "escribir-salida", "variables"]
        },
        {
          kind: "mc",
          id: "s1-leer-e2",
          prompt: "¿Qué hace LEER edad en pseudocódigo?",
          options: [
            "Muestra el valor de edad en pantalla",
            "Espera un dato de la persona y lo guarda en edad",
            "Borra la variable edad",
            "Suma 1 a edad"
          ],
          correctIndex: 1,
          explanation:
            "LEER recibe un dato de la persona y lo guarda en la variable que le indicás, en este caso edad.",
          concept: "leer-entrada",
          requires: ["variables"]
        },
        {
          kind: "predict_output",
          id: "s1-leer-e3",
          prompt: "Si la persona escribe Ana, ¿qué muestra este algoritmo?",
          code: ["INICIO", "  LEER nombre", "  ESCRIBIR \"Hola, \", nombre", "FIN"],
          acceptedOutputs: ["Hola, Ana"],
          explanation:
            "LEER guarda Ana en nombre y ESCRIBIR muestra el saludo completo: Hola, Ana.",
          concept: "leer-entrada",
          requires: ["variables", "estructura-algoritmo", "escribir-salida"]
        }
      ]
    }
  ]
};
