import type { Topic } from "@learn/shared";

/** Bucles */
export const bucles: Topic = {
  id: "pseudo-bucles",
  title: "Bucles",
  description: "Repetir pasos con MIENTRAS y PARA.",
  lessons: [
    {
      id: "s1-l4",
      title: "Repetir mientras: MIENTRAS",
      summary:
        "MIENTRAS <condición> HACER repite un bloque mientras la condición sea verdadera. La condición se evalúa antes de cada vuelta y algo dentro debe cambiarla para que el bucle termine.",
      cards: [
        {
          title: "Repetir mientras sea verdadero",
          text: "MIENTRAS <condición> HACER repite un bloque mientras la condición sea verdadera. Antes de cada vuelta evalúa la condición; si es falsa, sale y sigue después de FIN MIENTRAS.",
          visual: "loop-while",
          teaches: ["mientras-bucle"]
        },
        {
          title: "Cambiar la condición",
          text: "Para que el bucle termine, algo dentro tiene que cambiar la condición. Si la condición nunca se vuelve falsa, el programa repite el bloque para siempre: eso es un bucle infinito.",
          visual: "loop-while",
          teaches: ["mientras-bucle"]
        },
        {
          title: "Leer antes y dentro",
          text: "Para pedir datos hasta que llegue un 0, se lee el primer dato antes del bucle y se vuelve a leer dentro, antes de FIN MIENTRAS. Así la condición usa el valor nuevo.",
          visual: "keyboard-input",
          teaches: ["mientras-bucle", "lectura-previa", "leer-entrada"]
        }
      ],
      soundscape: "engine",
      difficulty: 14,
      exercises: [
        {
          kind: "mc",
          id: "s1-l4-e1",
          prompt: "¿Cuándo se detiene un MIENTRAS?",
          options: [
            "Cuando el bloque se ejecutó una vez",
            "Cuando su condición se vuelve falsa",
            "Cuando su condición se vuelve verdadera",
            "Nunca se detiene"
          ],
          correctIndex: 1,
          explanation:
            "MIENTRAS evalúa la condición antes de cada vuelta: si es falsa, el bucle termina y el algoritmo sigue después de FIN MIENTRAS.",
          concept: "mientras-bucle",
          requires: ["comparaciones"]
        },
        {
          kind: "order_steps",
          id: "s1-l4-e4",
          prompt: "Ordená el esqueleto de un MIENTRAS que pide números hasta que llegue un 0:",
          steps: [
            "LEER n antes del bucle",
            "MIENTRAS n != 0 HACER",
            "ESCRIBIR \"dato recibido\"",
            "LEER n dentro del bucle",
            "FIN MIENTRAS"
          ],
          explanation:
            "Se lee el primer dato antes del bucle (lectura previa) y se vuelve a leer dentro, antes de FIN MIENTRAS: así el valor nuevo se reevalúa en la condición.",
          concept: "lectura-previa",
          requires: [
            "variables",
            "leer-entrada",
            "mientras-bucle",
            "comparaciones",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "mc",
          id: "s1-l4-e5",
          prompt: "¿Qué pasa si la condición de un MIENTRAS nunca se vuelve falsa?",
          options: [
            "El bucle termina después de dos vueltas",
            "El bloque se repite sin fin",
            "El bloque se ejecuta una sola vez",
            "La condición se vuelve verdadera sola"
          ],
          correctIndex: 1,
          explanation:
            "MIENTRAS sigue mientras la condición sea verdadera; si nunca cambia a falsa, el bucle no termina. Hay que cambiar algo dentro.",
          concept: "mientras-bucle",
          requires: ["comparaciones"]
        },
        {
          kind: "predict_output",
          id: "s1-l4-e6",
          prompt: "¿Qué muestra este algoritmo al terminar?",
          code: ["n <- 3", "MIENTRAS n > 0 HACER", "  n <- n - 1", "FIN MIENTRAS", "ESCRIBIR n"],
          acceptedOutputs: ["0"],
          explanation:
            "n baja de 3 a 0; cuando n vale 0 la condición n > 0 es falsa, el bucle termina y ESCRIBIR muestra 0.",
          concept: "mientras-bucle",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "comparaciones",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        }
      ]
    },
    {
      id: "s1-para",
      title: "Repetir con contador: PARA",
      summary:
        "PARA i <- 1 HASTA 4 HACER repite el bloque con el contador i tomando 1, 2, 3 y 4: el número final se incluye. Se usa cuando sabés cuántas vueltas querés dar.",
      cards: [
        {
          title: "Contar vueltas",
          text: "PARA i <- 1 HASTA 4 HACER repite el bloque con i valiendo 1, 2, 3 y 4: incluye el número final. FIN PARA cierra el bucle. i es la variable contadora.",
          visual: "loop-count",
          teaches: ["para-bucle", "variables"]
        },
        {
          title: "El contador avanza solo",
          text: "En un PARA no hace falta escribir i <- i + 1: el contador avanza solo en cada vuelta. Si el inicio es 1 y el final es 4, el bloque se ejecuta exactamente 4 veces.",
          visual: "loop-count",
          teaches: ["para-bucle", "expresiones-aritmeticas", "asignacion"]
        },
        {
          title: "Cuándo usarlo",
          text: "Usá PARA cuando sabés cuántas vueltas querés dar, por ejemplo mostrar los números del 1 al 5. Usá MIENTRAS cuando no sabés cuántas vueltas harán falta.",
          visual: "loop-count",
          teaches: ["para-bucle", "mientras-bucle"]
        }
      ],
      soundscape: "engine",
      difficulty: 15,
      exercises: [
        {
          kind: "mc",
          id: "s1-para-e1",
          prompt: "¿Cuántas veces se ejecuta el bloque en PARA i <- 1 HASTA 4 HACER?",
          options: ["3", "4", "5", "1"],
          correctIndex: 1,
          explanation:
            "El contador toma 1, 2, 3 y 4: el final se incluye, así que son 4 vueltas.",
          concept: "para-bucle",
          requires: ["variables", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "s1-para-e2",
          prompt: "Completá el límite para mostrar los números 1, 2 y 3 con un PARA:",
          codeTemplate: [
            "INICIO",
            "  PARA i <- 1 HASTA ___ HACER",
            "    ESCRIBIR i",
            "  FIN PARA",
            "FIN"
          ],
          blanks: [{ options: ["3", "1", "0"], correctIndex: 0 }],
          explanation:
            "El límite incluye el 3: con HASTA 3 el contador recorre 1, 2 y 3.",
          concept: "para-bucle",
          requires: ["variables", "asignacion", "escribir-salida", "estructura-algoritmo"]
        },
        {
          kind: "order_steps",
          id: "s1-para-e3",
          prompt: "Ordená un algoritmo que muestra los números del 1 al 3 con PARA:",
          steps: ["INICIO", "PARA i <- 1 HASTA 3 HACER", "ESCRIBIR i", "FIN PARA", "FIN"],
          explanation:
            "Primero INICIO, después el PARA con su contador, adentro ESCRIBIR, y al final se cierran el PARA y el algoritmo.",
          concept: "para-bucle",
          requires: ["variables", "asignacion", "escribir-salida", "estructura-algoritmo"]
        },
        {
          kind: "mc",
          id: "s1-para-e4",
          prompt: "En PARA i <- 1 HASTA 3 HACER, ¿qué valor tiene i en la última vuelta?",
          options: ["1", "2", "3", "4"],
          correctIndex: 2,
          explanation:
            "El contador llega hasta el límite inclusive: en la última vuelta i vale 3.",
          concept: "para-bucle",
          requires: ["variables", "asignacion"]
        }
      ]
    }
  ]
};
