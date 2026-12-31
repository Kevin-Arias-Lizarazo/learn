import type { Topic } from "@learn/shared";

/** Listas */
export const listas: Topic = {
  id: "algo-listas",
  title: "Listas",
  description:
    "Varios valores en fila bajo un nombre: posiciones desde 1, cambio de un valor y LONGITUD.",
  lessons: [
    {
      id: "algo-listas-1",
      title: "Qué es una lista",
      summary:
        "Una lista guarda varios valores en fila bajo un nombre. Se escribe entre corchetes y sus posiciones empiezan en 1.",
      cards: [
        {
          title: "Varios valores en fila",
          text: "Una lista guarda varios valores en fila bajo un nombre. Las posiciones empiezan en 1: fijate qué valor muestra la posición 1.",
          code: [
            "INICIO",
            "  numeros <- [4, 8, 15]",
            "  ESCRIBIR numeros[1]",
            "FIN"
          ],
          output: ["4"],
          visual: "list-boxes",
          teaches: ["listas", "posicion-lista"]
        },
        {
          title: "Un nombre, varios valores",
          text: "La lista se guarda en una variable y cada posición tiene un valor. Mirá cómo se leen la primera, la segunda y la tercera posición.",
          code: [
            "INICIO",
            "  valores <- [6, 2, 9]",
            "  ESCRIBIR valores[1]",
            "  ESCRIBIR valores[2]",
            "  ESCRIBIR valores[3]",
            "FIN"
          ],
          output: ["6", "2", "9"],
          visual: "list-boxes",
          teaches: ["listas", "posicion-lista"]
        },
        {
          title: "Ejemplo",
          text: "La posición 2 guarda el 15; seguí cómo se pide un valor por su posición.",
          code: [
            "INICIO",
            "  edades <- [12, 15, 18]",
            "  edad <- edades[2]",
            "  ESCRIBIR edad",
            "FIN"
          ],
          output: ["15"],
          visual: "list-boxes",
          teaches: ["listas", "posicion-lista"]
        }
      ],
      soundscape: "orbit",
      difficulty: 111,
      exercises: [
        {
          kind: "mc",
          id: "algo-listas-1-e1",
          prompt: "¿Qué valor guarda la posición 2 de la lista notas <- [7, 9, 4]?",
          options: ["7", "4", "2", "9"],
          correctIndex: 3,
          explanation:
            "La posición 1 guarda 7, la posición 2 guarda 9 y la 3 guarda 4. El error típico es contar desde cero o responder el número de la posición.",
          concept: "listas",
          requires: ["posicion-lista", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "algo-listas-1-e2",
          prompt: "Completá la lista para que la posición 2 guarde 20:",
          codeTemplate: ["INICIO", "  precios <- [___]", "  ESCRIBIR precios[2]", "FIN"],
          blanks: [{ options: ["10, 20, 30", "20, 10, 30", "10, 30, 20"], correctIndex: 0 }],
          explanation:
            "Con 10, 20, 30 el valor de la posición 2 es 20. El error típico es poner 20 primero y leer la posición 1 en lugar de la 2.",
          concept: "listas",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "posicion-lista",
            "escribir-salida"
          ]
        },
        {
          kind: "predict_output",
          id: "algo-listas-1-e3",
          prompt: "¿Qué número muestra el algoritmo al leer la lista?",
          code: ["INICIO", "  numeros <- [5, 8]", "  ESCRIBIR numeros[1]", "FIN"],
          acceptedOutputs: ["5"],
          explanation:
            "La posición 1 es el primer valor de la lista, que es 5. El error típico es leer la posición 2 por creer que se empieza en cero.",
          concept: "posicion-lista",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-listas-2",
      title: "Leer posiciones",
      summary:
        "Leer una posición es pedir el valor que está en ese lugar de la lista. Las posiciones empiezan en 1 y terminan en LONGITUD.",
      cards: [
        {
          title: "Posiciones desde 1",
          text: "Las posiciones de una lista empiezan en 1, no en 0. Si la lista tiene tres valores, sus posiciones son 1, 2 y 3; no existe la posición 0.",
          visual: "list-boxes",
          teaches: ["posicion-lista", "listas"]
        },
        {
          title: "Leer una posición",
          text: "Para leer una posición escribí el nombre de la lista y la posición entre corchetes. Mirá qué valor devuelve la posición 3.",
          code: [
            "INICIO",
            "  colores <- [\"rojo\", \"verde\", \"azul\"]",
            "  valor <- colores[3]",
            "  ESCRIBIR valor",
            "FIN"
          ],
          output: ["azul"],
          visual: "list-boxes",
          teaches: ["posicion-lista"]
        },
        {
          title: "Ejemplo",
          text: "La posición 3 guarda miércoles. Los textos también se pueden guardar en una lista y comparar con ==.",
          code: [
            "INICIO",
            "  dias <- [\"lunes\", \"martes\", \"miércoles\"]",
            "  posicion <- 3",
            "  ESCRIBIR dias[posicion]",
            "FIN"
          ],
          output: ["miércoles"],
          visual: "list-boxes",
          teaches: ["posicion-lista", "listas", "comparacion-textos"]
        }
      ],
      soundscape: "memory",
      difficulty: 112,
      exercises: [
        {
          kind: "mc",
          id: "algo-listas-2-e1",
          prompt: "Si valores <- [4, 7, 1], ¿qué pasa al leer valores[4]?",
          options: ["No existe esa posición porque la lista tiene tres", "Da 0 porque la posición está fuera de rango", "Da la lista completa otra vez desde el inicio", "Da el último valor de la lista sin avisar"],
          correctIndex: 0,
          explanation:
            "La lista tiene tres posiciones, así que la posición 4 no existe y leerla es un error. El error típico es contar una posición de más o creer que la lista da la vuelta.",
          concept: "posicion-lista",
          requires: ["listas", "asignacion"]
        },
        {
          kind: "order_steps",
          id: "algo-listas-2-e2",
          prompt: "Ordená el algoritmo que muestra el valor de la posición 2:",
          steps: [
            "INICIO",
            "numeros <- [2, 4, 6]",
            "pos <- numeros[2]",
            "ESCRIBIR pos",
            "FIN"
          ],
          explanation:
            "Primero se arma la lista, después se lee la posición 2 en pos y al final se muestra ese valor. El error típico es mostrar antes de guardar el valor leído.",
          concept: "posicion-lista",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "escribir-salida"
          ]
        },
        {
          kind: "predict_output",
          id: "algo-listas-2-e3",
          prompt: "¿Qué nombre muestra el algoritmo al leer la lista?",
          code: ["INICIO", "  nombres <- [\"Ana\", \"Sol\", \"Leo\"]", "  ESCRIBIR nombres[1]", "FIN"],
          acceptedOutputs: ["Ana"],
          explanation:
            "La posición 1 guarda a Ana, el primer nombre de la lista. El error típico es elegir Sol por contar desde cero.",
          concept: "posicion-lista",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-listas-3",
      title: "Cambiar y medir",
      summary:
        "Cambiar una posición reemplaza solo ese valor y LONGITUD devuelve cuántos valores tiene la lista.",
      cards: [
        {
          title: "Cambiar una posición",
          text: "Para cambiar un valor de la lista escribí la posición a la izquierda. Solo se reemplaza esa posición: mirá qué queda en pantalla.",
          code: [
            "INICIO",
            "  numeros <- [1, 2, 3]",
            "  numeros[2] <- 10",
            "  ESCRIBIR numeros[2]",
            "FIN"
          ],
          output: ["10"],
          visual: "list-boxes",
          teaches: ["modificar-lista", "posicion-lista", "listas"]
        },
        {
          title: "Cuántos valores hay",
          text: "LONGITUD cuenta cuántos valores tiene la lista. Mirá cuántos valores tiene esta lista de tres.",
          code: [
            "INICIO",
            "  numeros <- [4, 8, 15]",
            "  ESCRIBIR LONGITUD(numeros)",
            "FIN"
          ],
          output: ["3"],
          visual: "list-boxes",
          teaches: ["longitud-lista", "listas"]
        },
        {
          title: "Ejemplo",
          text: "Se cambió la posición 2 por 9 y después se pidió el largo. Fijate en las dos salidas.",
          code: [
            "INICIO",
            "  numeros <- [1, 2, 3]",
            "  numeros[2] <- 9",
            "  ESCRIBIR numeros[2]",
            "  ESCRIBIR LONGITUD(numeros)",
            "FIN"
          ],
          output: ["9", "3"],
          visual: "list-boxes",
          teaches: ["modificar-lista", "longitud-lista"]
        }
      ],
      soundscape: "terminal",
      difficulty: 113,
      exercises: [
        {
          kind: "fill_blank",
          id: "algo-listas-3-e1",
          prompt: "Completá la posición para que el algoritmo muestre 10:",
          codeTemplate: [
            "INICIO",
            "  numeros <- [3, 6, 9]",
            "  numeros[___] <- 10",
            "  ESCRIBIR numeros[2]",
            "FIN"
          ],
          blanks: [{ options: ["3", "2", "1"], correctIndex: 1 }],
          explanation:
            "Cambiar la posición 2 reemplaza el 6 por 10 y la salida muestra eso. El error típico es cambiar la posición 1 o la 3 y dejar el 6 en su lugar.",
          concept: "modificar-lista",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "algo-listas-3-e2",
          prompt: "Si colores <- [\"rojo\", \"verde\", \"azul\"], ¿cuánto vale LONGITUD(colores)?",
          options: ["Da 3", "Da 2", "Da 4", "Da 1"],
          correctIndex: 0,
          explanation:
            "La lista tiene tres valores, así que LONGITUD devuelve tres. El error típico es confundir la cantidad con la posición del último valor.",
          concept: "longitud-lista",
          requires: ["listas", "asignacion"]
        },
        {
          kind: "predict_output",
          id: "algo-listas-3-e3",
          prompt: "¿Qué número muestra el algoritmo después de cambiar la lista?",
          code: [
            "INICIO",
            "  datos <- [5, 7, 9, 11]",
            "  datos[1] <- 20",
            "  ESCRIBIR datos[1] + LONGITUD(datos)",
            "FIN"
          ],
          acceptedOutputs: ["24"],
          explanation:
            "La posición 1 pasa a valer 20 y la lista tiene cuatro valores, así que la suma da 24. El error típico es sumar el valor viejo o contar tres posiciones por error.",
          concept: "modificar-lista",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-listas-4",
      title: "Listas en un caso nuevo",
      summary:
        "En una lista de precios o de turnos se leen posiciones, se cambia un valor y se consulta el largo con LONGITUD.",
      cards: [
        {
          title: "Lista de precios",
          text: "En una lista de precios podés guardar lo que cuesta cada producto. La posición 1 es el primer producto y LONGITUD dice cuántos hay.",
          code: [
            "INICIO",
            "  precios <- [100, 200, 350]",
            "  ESCRIBIR precios[1]",
            "  ESCRIBIR LONGITUD(precios)",
            "FIN"
          ],
          output: ["100", "3"],
          visual: "list-boxes",
          teaches: ["uso-listas", "listas", "posicion-lista", "longitud-lista"]
        },
        {
          title: "Actualizar un precio",
          text: "Si cambia el precio de un producto reemplazá solo su posición. Mirá cómo queda el segundo precio después del cambio.",
          code: [
            "INICIO",
            "  precios <- [100, 200]",
            "  precios[2] <- 350",
            "  ESCRIBIR precios[1]",
            "  ESCRIBIR precios[2]",
            "FIN"
          ],
          output: ["100", "350"],
          visual: "list-boxes",
          teaches: ["uso-listas", "modificar-lista"]
        },
        {
          title: "Leer el último",
          text: "Para leer el último valor usá la posición que devuelve LONGITUD. Mirá qué marca muestra el programa para la última posición.",
          code: [
            "INICIO",
            "  marcas <- [\"A\", \"B\", \"C\"]",
            "  ESCRIBIR marcas[LONGITUD(marcas)]",
            "FIN"
          ],
          output: ["C"],
          visual: "list-boxes",
          teaches: ["uso-listas", "longitud-lista", "posicion-lista"]
        }
      ],
      soundscape: "network",
      difficulty: 114,
      exercises: [
        {
          kind: "mc",
          id: "algo-listas-4-e1",
          prompt:
            "Tenés turnos <- [\"Ana\", \"Beto\", \"Caro\"] y querés cambiar a Beto por Dani. ¿Qué escribís?",
          options: ["turnos[3] <- \"Dani\"", "turnos <- \"Dani\"", "turnos[2] <- \"Dani\"", "turnos[1] <- \"Dani\""],
          correctIndex: 2,
          explanation:
            "Beto ocupa la posición 2, así que se reemplaza esa posición por Dani. El error típico es usar la posición 1 porque se piensa en el segundo lugar desde cero.",
          concept: "uso-listas",
          requires: [
            "listas",
            "posicion-lista",
            "modificar-lista",
            "asignacion"
          ]
        },
        {
          kind: "predict_output",
          id: "algo-listas-4-e2",
          prompt: "¿Qué cantidad muestra el algoritmo después de actualizar el stock?",
          code: [
            "INICIO",
            "  stock <- [4, 7, 2]",
            "  stock[3] <- stock[3] + 5",
            "  ESCRIBIR stock[3]",
            "FIN"
          ],
          acceptedOutputs: ["7"],
          explanation:
            "La posición 3 valía 2, se le suman 5 y queda en 7 antes de mostrarla. El error típico es mostrar la posición 2 o no reemplazar el valor viejo.",
          concept: "uso-listas",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "modificar-lista",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "algo-listas-4-e3",
          prompt: "Completá la posición para que el algoritmo muestre a Mía, la última de la fila:",
          codeTemplate: [
            "INICIO",
            "  fila <- [\"Sol\", \"Leo\", \"Mía\"]",
            "  ESCRIBIR fila[___]",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "LONGITUD(fila)",
                "LONGITUD(fila) - 1",
                "LONGITUD(fila) - 2"
              ],
              correctIndex: 0
            }
          ],
          explanation:
            "La última posición es la cantidad de valores de la lista, que se obtiene con LONGITUD. El error típico es restar uno o dos y quedar una posición antes de la última.",
          concept: "uso-listas",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-listas-5",
      title: "Listas y casos juntos",
      summary:
        "Una lista vacía o de un solo valor son casos borde que conviene probar antes de leer posiciones.",
      cards: [
        {
          title: "Lista y caso borde",
          text: "Una lista vacía es un caso borde: no tiene posiciones para leer. Probar una lista con un solo valor también ayuda.",
          code: [
            "INICIO",
            "  vacia <- []",
            "  ESCRIBIR LONGITUD(vacia)",
            "FIN"
          ],
          output: ["0"],
          visual: "list-boxes",
          teaches: ["repaso-listas", "listas", "longitud-lista", "caso-borde"]
        },
        {
          title: "Ejemplo",
          text: "Con una sola nota no hay posición 2; mirá las dos salidas de la lista de un solo valor.",
          code: [
            "INICIO",
            "  notas <- [8]",
            "  ESCRIBIR LONGITUD(notas)",
            "  ESCRIBIR notas[1]",
            "FIN"
          ],
          output: ["1", "8"],
          visual: "list-boxes",
          teaches: ["repaso-listas", "caso-borde", "longitud-lista", "posicion-lista"]
        },
        {
          title: "Revisar antes de leer",
          text: "Antes de leer una posición verificá que exista: si pedís la posición 3 de una lista de dos valores, el programa da error de posición fuera de rango. Compará la posición con el largo de la lista.",
          visual: "list-boxes",
          teaches: ["repaso-listas", "posicion-lista", "longitud-lista"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 115,
      exercises: [
        {
          kind: "mc",
          id: "algo-listas-5-e1",
          prompt: "¿Cuáles posiciones podés leer con seguridad en datos <- [3, 6]?",
          options: ["Solo la posición 0 del inicio", "La posición 3 sin ningún problema", "Cualquier posición que le pidas", "La posición 1 o la posición 2"],
          correctIndex: 3,
          explanation:
            "La lista tiene dos valores, así que solo existen las posiciones 1 y 2. El error típico es pedir la posición 3 o creer que existe la posición 0.",
          concept: "repaso-listas",
          requires: ["listas", "posicion-lista", "longitud-lista", "asignacion"]
        },
        {
          kind: "mc",
          id: "algo-listas-5-e2",
          prompt: "Si una lista tiene 5 valores, ¿cuál es su última posición?",
          options: ["5", "6", "0", "4"],
          correctIndex: 0,
          explanation:
            "Las posiciones van de 1 a 5, así que la última es la posición 5. El error típico es restar uno como si la lista empezara en cero.",
          concept: "repaso-listas",
          requires: ["listas", "posicion-lista", "longitud-lista"]
        },
        {
          kind: "predict_output",
          id: "algo-listas-5-e3",
          prompt: "¿Qué número muestra el algoritmo al sumar los datos de la lista?",
          code: [
            "INICIO",
            "  datos <- [2, 4]",
            "  datos[2] <- 9",
            "  ESCRIBIR datos[1] + datos[2] + LONGITUD(datos)",
            "FIN"
          ],
          acceptedOutputs: ["13"],
          explanation:
            "Los valores quedan 2 y 9, y LONGITUD da 2, así que la suma es 13. El error típico es usar el 4 viejo o contar una sola posición.",
          concept: "repaso-listas",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "modificar-lista",
            "longitud-lista",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        },
        {
          kind: "write_code",
          id: "algo-listas-5-e4",
          prompt: "La lista tiene tres precios. Leé un precio nuevo, ponelo en la posición 2 y mostrá los tres, uno por línea.",
          starter: [
            "INICIO",
            "  precios <- [10, 20, 30]",
            "FIN"
          ],
          tests: [
            { inputs: ["25"], output: ["10", "25", "30"] },
            { inputs: ["7"], output: ["10", "7", "30"] }
          ],
          solution: [
            "INICIO",
            "  precios <- [10, 20, 30]",
            "  LEER nuevo",
            "  precios[2] <- nuevo",
            "  ESCRIBIR precios[1]",
            "  ESCRIBIR precios[2]",
            "  ESCRIBIR precios[3]",
            "FIN"
          ],
          explanation: "Los corchetes eligen la posición, y la primera es la 1. El error típico es escribir precios <- nuevo y perder la lista entera.",
          concept: "modificar-lista",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "listas", "posicion-lista"]
        }
      ]
    }
  ]
};
