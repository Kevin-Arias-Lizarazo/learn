import type { Topic } from "@learn/shared";

/** Vectores y tablas */
export const vectores: Topic = {
  id: "estr-vectores",
  title: "Vectores y tablas",
  description: "Casilleros fijos a los que se llega directo.",
  lessons: [
    {
      id: "estr-vectores-1",
      title: "Casilleros fijos",
      summary: "Un vector tiene una cantidad de casilleros que se decide al crearlo.",
      cards: [
        {
          title: "Una caja de huevos",
          text: "Un vector es una fila de casilleros iguales, pegados y numerados. Como en una caja de huevos, la cantidad se decide al principio.",
          visual: "list-boxes",
          teaches: ["vector"]
        },
        {
          title: "Cómo se crea",
          text: "VECTOR(4) da cuatro casilleros, todos en 0. Después guardás cada valor en su posición, como en una lista.",
          code: [
            "INICIO",
            "  lluvia <- VECTOR(4)",
            "  lluvia[2] <- 35",
            "  ESCRIBIR lluvia[1]",
            "  ESCRIBIR lluvia[2]",
            "FIN"
          ],
          output: ["0", "35"],
          teaches: ["vector"]
        },
        {
          title: "No se estira",
          text: "Si tiene cuatro casilleros, la posición 5 no existe: usarla es un error. A cambio, siempre sabés cuánto lugar ocupa.",
          teaches: ["vector"]
        }
      ],
      soundscape: "memory",
      difficulty: 156,
      exercises: [
        {
          kind: "mc",
          id: "estr-vectores-1-e1",
          prompt: "¿Qué se decide al crear un vector y no cambia después?",
          options: [
            "Qué valores guarda",
            "En qué orden se leen",
            "Qué casillero se usa primero",
            "Cuántos casilleros tiene"
          ],
          correctIndex: 3,
          explanation: "Los valores cambian, la cantidad de casilleros no. El error típico es creer que tampoco se pueden cambiar los valores.",
          concept: "vector",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-vectores-1-e2",
          prompt: "Un estacionamiento con tres lugares. ¿Qué muestra?",
          code: [
            "INICIO",
            "  lugares <- VECTOR(3)",
            "  lugares[1] <- 1",
            "  lugares[3] <- 1",
            "  ESCRIBIR lugares[1] + lugares[2] + lugares[3]",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation: "El lugar 2 sigue en 0, así que la suma es 2. El error típico es contar los tres casilleros y no lo que guardan.",
          concept: "vector",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "posicion-lista"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-vectores-1-e3",
          prompt: "Hacen falta doce casilleros, uno por mes. Completá para que diciembre entre:",
          codeTemplate: [
            "INICIO",
            "  ventas <- VECTOR(___)",
            "  ventas[12] <- 900",
            "  ESCRIBIR ventas[12]",
            "FIN"
          ],
          blanks: [
            {
              options: ["12", "11", "1"],
              correctIndex: 0
            }
          ],
          explanation: "Para usar la posición 12 tiene que haber doce casilleros. El error típico es crear uno menos y quedarse sin el último.",
          concept: "vector",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "posicion-lista"
          ]
        }
      ]
    },
    {
      id: "estr-vectores-2",
      title: "Llegar directo",
      summary: "Con la posición se calcula el lugar exacto, sin pasar por los demás.",
      cards: [
        {
          title: "Sin contar uno por uno",
          text: "Los casilleros están pegados y miden lo mismo. Con saber dónde empieza el primero, se calcula dónde está cualquiera.",
          visual: "vector-access",
          teaches: ["acceso-directo"]
        },
        {
          title: "La cuenta",
          text: "Si el primero está en el metro 100 y cada uno mide 5, el cuarto está en 100 + 3 * 5 = 115. Una cuenta, y listo.",
          teaches: ["acceso-directo"]
        },
        {
          title: "Por eso es O(1)",
          text: "La cuenta es la misma para el casillero 4 y para el 4 millones. Leer o cambiar una posición es O(1).",
          teaches: ["acceso-directo"]
        }
      ],
      soundscape: "engine",
      difficulty: 157,
      exercises: [
        {
          kind: "mc",
          id: "estr-vectores-2-e1",
          prompt: "¿Por qué se llega tan rápido al casillero 900 de un vector?",
          options: [
            "Porque se guardó hace poco",
            "Porque su lugar se calcula con una cuenta",
            "Porque los primeros 899 se recorren rápido",
            "Porque está cerca del final"
          ],
          correctIndex: 1,
          explanation: "No se recorre nada: se calcula. El error típico es pensar que la máquina pasa muy rápido por los anteriores.",
          concept: "acceso-directo",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-vectores-2-e2",
          prompt: "El primer casillero está en el metro 200 y cada uno mide 4. ¿En qué metro empieza el sexto?",
          code: [
            "INICIO",
            "  inicio <- 200",
            "  ancho <- 4",
            "  posicion <- 6",
            "  ESCRIBIR inicio + (posicion - 1) * ancho",
            "FIN"
          ],
          acceptedOutputs: ["220"],
          explanation: "Antes del sexto hay cinco casilleros: 5 por 4 es 20. El error típico es multiplicar por 6 y llegar a 224, el lugar del séptimo.",
          concept: "acceso-directo",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "parentesis-precedencia",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "estr-vectores-2-e3",
          prompt: "Un vector pasa de 10 a 10.000 casilleros. ¿Qué pasa con leer una posición?",
          options: [
            "Cuesta mil veces más",
            "Cuesta el doble",
            "Cuesta lo mismo que antes",
            "Solo es rápido en los primeros"
          ],
          correctIndex: 2,
          explanation: "Leer es O(1), sin importar el tamaño. El error típico es suponer que más datos siempre es más lento.",
          concept: "acceso-directo",
          requires: []
        }
      ]
    },
    {
      id: "estr-vectores-3",
      title: "Hacer lugar cuesta",
      summary: "Meter un dato en el medio obliga a correr los que siguen.",
      cards: [
        {
          title: "Correrse en el banco",
          text: "En un banco lleno de gente, si alguien quiere sentarse en el medio, todos los de un lado se corren. Con casilleros pasa lo mismo.",
          visual: "vector-shift",
          teaches: ["correr-lugares"]
        },
        {
          title: "Se empieza por el final",
          text: "Para no pisar valores, primero se mueve el último, después el anterior, y así. Recién ahí entra el nuevo.",
          code: [
            "INICIO",
            "  fila <- [4, 7, 9, 0]",
            "  fila[4] <- fila[3]",
            "  fila[3] <- fila[2]",
            "  fila[2] <- 5",
            "  ESCRIBIR fila[1], \" \", fila[2], \" \", fila[3], \" \", fila[4]",
            "FIN"
          ],
          output: ["4 5 7 9"],
          teaches: ["correr-lugares"]
        },
        {
          title: "Cuanto más adelante, peor",
          text: "Meter algo al principio mueve a todos: es O(n). Al final no mueve a nadie. Por eso importa dónde entran los datos.",
          teaches: ["correr-lugares"]
        }
      ],
      soundscape: "engine",
      difficulty: 158,
      exercises: [
        {
          kind: "mc",
          id: "estr-vectores-3-e1",
          prompt: "Hay 50 valores y entra uno nuevo en la primera posición. ¿Cuántos se corren?",
          options: ["50", "1", "49", "25"],
          correctIndex: 0,
          explanation: "Todos los que estaban quedan después del nuevo. El error típico es responder 49, como si el primero no se moviera.",
          concept: "correr-lugares",
          requires: []
        },
        {
          kind: "order_steps",
          id: "estr-vectores-3-e2",
          prompt: "Ordená para meter un 2 al principio de [3, 8] sin perder ninguno:",
          steps: [
            "INICIO",
            "fila <- [3, 8, 0]",
            "fila[3] <- fila[2]",
            "fila[2] <- fila[1]",
            "fila[1] <- 2",
            "ESCRIBIR fila[1], fila[2], fila[3]",
            "FIN"
          ],
          explanation: "Se corre primero el 8, después el 3, y al final entra el 2. El error típico es empezar por adelante y pisar un valor.",
          concept: "correr-lugares",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista"
          ]
        },
        {
          kind: "predict_output",
          id: "estr-vectores-3-e3",
          prompt: "Acá se corrió en el orden equivocado. ¿Qué muestra?",
          code: [
            "INICIO",
            "  fila <- [6, 7, 0]",
            "  fila[2] <- fila[1]",
            "  fila[3] <- fila[2]",
            "  ESCRIBIR fila[1], fila[2], fila[3]",
            "FIN"
          ],
          acceptedOutputs: ["666"],
          explanation: "El 6 pisó al 7 antes de que el 7 se corriera. El error típico es responder 667, como si el 7 se hubiera salvado.",
          concept: "correr-lugares",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista"
          ]
        }
      ]
    },
    {
      id: "estr-vectores-4",
      title: "Filas y columnas",
      summary: "Una tabla es una lista de listas: primero la fila, después la columna.",
      cards: [
        {
          title: "Dos números para un lugar",
          text: "En el cine buscás fila y asiento. Una tabla de datos, o matriz, funciona igual: hacen falta dos posiciones.",
          visual: "matrix-cell",
          teaches: ["matriz"]
        },
        {
          title: "Una lista adentro de otra",
          text: "Cada fila es una lista. sala[2] es la fila 2 entera; sala[2][3] es el tercer valor de esa fila.",
          code: [
            "INICIO",
            "  sala <- [[0, 1, 0], [1, 0, 1]]",
            "  ESCRIBIR sala[2][3]",
            "  ESCRIBIR sala[1][3]",
            "FIN"
          ],
          output: ["1", "0"],
          teaches: ["matriz"]
        },
        {
          title: "Cambiar un casillero",
          text: "Se cambia como siempre, con los dos números. En este curso va primero la fila y después la columna.",
          teaches: ["matriz"]
        }
      ],
      soundscape: "memory",
      difficulty: 159,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-vectores-4-e1",
          prompt: "Un tablero con precios. ¿Qué muestra?",
          code: [
            "INICIO",
            "  precios <- [[10, 20], [30, 40], [50, 60]]",
            "  ESCRIBIR precios[3][1]",
            "FIN"
          ],
          acceptedOutputs: ["50"],
          explanation: "Fila 3, columna 1: ahí está el 50. El error típico es leer al revés y buscar la columna 3, que no existe.",
          concept: "matriz",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-vectores-4-e2",
          prompt: "Se vendió el asiento 2 de la fila 1. Completá para marcarlo con un 1:",
          codeTemplate: [
            "INICIO",
            "  sala <- [[0, 0, 0], [0, 0, 0]]",
            "  sala___ <- 1",
            "  ESCRIBIR sala[1][2]",
            "FIN"
          ],
          blanks: [
            {
              options: ["[2][1]", "[2][2]", "[1][2]"],
              correctIndex: 2
            }
          ],
          explanation: "Primero la fila 1, después el asiento 2. El error típico es dar vuelta los números y marcar otro lugar.",
          concept: "matriz",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista"
          ]
        },
        {
          kind: "mc",
          id: "estr-vectores-4-e3",
          prompt: "En tabla[4], sin segundo número, ¿qué hay?",
          options: [
            "La columna 4 entera",
            "La fila 4 entera",
            "El valor número 4",
            "Nada: es un error"
          ],
          correctIndex: 1,
          explanation: "Cada posición de afuera guarda una lista completa. El error típico es creer que siempre hacen falta los dos números.",
          concept: "matriz",
          requires: ["posicion-lista"]
        }
      ]
    },
    {
      id: "estr-vectores-5",
      title: "Recorrer una tabla",
      summary: "Un bucle pasa por las filas y otro, adentro, por las columnas.",
      cards: [
        {
          title: "Como leer un libro",
          text: "Leés un renglón entero, bajás al siguiente y leés ese. Para una tabla: un bucle elige la fila y otro recorre sus columnas.",
          visual: "nested-loops",
          teaches: ["recorrer-matriz"]
        },
        {
          title: "Sumar todo",
          text: "f va por las filas y c por las columnas. Por cada fila, c vuelve a empezar en 1.",
          code: [
            "INICIO",
            "  goles <- [[2, 0], [1, 3]]",
            "  total <- 0",
            "  PARA f <- 1 HASTA 2 HACER",
            "    PARA c <- 1 HASTA 2 HACER",
            "      total <- total + goles[f][c]",
            "    FIN PARA",
            "  FIN PARA",
            "  ESCRIBIR total",
            "FIN"
          ],
          output: ["6"],
          teaches: ["recorrer-matriz"]
        },
        {
          title: "Una sola fila",
          text: "Si solo querés la fila 2, la fila queda fija y alcanza un bucle: goles[2][c]. Si querés una columna, queda fija la columna.",
          teaches: ["recorrer-matriz"]
        }
      ],
      soundscape: "machine",
      difficulty: 160,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-vectores-5-e1",
          prompt: "La fila 1 son las ventas de Ana. ¿Qué muestra?",
          code: [
            "INICIO",
            "  ventas <- [[5, 6, 7], [1, 1, 1]]",
            "  suma <- 0",
            "  PARA c <- 1 HASTA 3 HACER",
            "    suma <- suma + ventas[1][c]",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          acceptedOutputs: ["18"],
          explanation: "La fila queda fija en 1: 5, 6 y 7 suman 18. El error típico es sumar toda la tabla y responder 21.",
          concept: "recorrer-matriz",
          requires: [
            "matriz",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "listas",
            "posicion-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-vectores-5-e2",
          prompt: "Queremos sumar solo la columna 2. Completá:",
          codeTemplate: [
            "INICIO",
            "  notas <- [[7, 9], [4, 10]]",
            "  suma <- 0",
            "  PARA f <- 1 HASTA 2 HACER",
            "    suma <- suma + notas___",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          blanks: [
            {
              options: ["[2][f]", "[f][2]", "[f][1]"],
              correctIndex: 1
            }
          ],
          explanation: "Cambia la fila y la columna queda fija en 2. El error típico es fijar la fila y sumar una fila en vez de una columna.",
          concept: "recorrer-matriz",
          requires: [
            "matriz",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "listas",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "estr-vectores-5-e3",
          prompt: "Una tabla tiene 6 filas y 5 columnas. Para mirarla toda, ¿cuántos casilleros se visitan?",
          options: ["11", "36", "25", "30"],
          correctIndex: 3,
          explanation: "Por cada una de las 6 filas se miran 5 columnas. El error típico es sumar 6 y 5 en vez de multiplicar.",
          concept: "recorrer-matriz",
          requires: []
        },
        {
          kind: "write_code",
          id: "estr-vectores-5-e4",
          prompt: "La tabla tiene las ventas de 2 locales en 3 días; la última se lee. Leé después el número de un local y mostrá cuánto vendió en total.",
          starter: [
            "INICIO",
            "  LEER ultima",
            "  ventas <- [[5, 7, 2], [4, 4, ultima]]",
            "FIN"
          ],
          tests: [
            { inputs: ["9", "1"], output: ["14"] },
            { inputs: ["9", "2"], output: ["17"] },
            { inputs: ["20", "2"], output: ["28"] }
          ],
          solution: [
            "INICIO",
            "  LEER ultima",
            "  ventas <- [[5, 7, 2], [4, 4, ultima]]",
            "  LEER local",
            "  total <- 0",
            "  PARA d <- 1 HASTA 3 HACER",
            "    total <- total + ventas[local][d]",
            "  FIN PARA",
            "  ESCRIBIR total",
            "FIN"
          ],
          explanation: "La primera posición elige la fila y la segunda, el día. El error típico es escribirlas al revés y salirse de la tabla.",
          concept: "recorrer-matriz",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "para-bucle", "listas", "posicion-lista", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
