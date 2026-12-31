import type { Topic } from "@learn/shared";

/** Pilas */
export const pilas: Topic = {
  id: "estr-pilas",
  title: "Pilas",
  description: "El último que entra es el primero que sale.",
  lessons: [
    {
      id: "estr-pilas-1",
      title: "El último, primero",
      summary: "En una pila se pone y se saca siempre del mismo lado: arriba.",
      cards: [
        {
          title: "Platos lavados",
          text: "Ponés un plato limpio arriba de los otros. Cuando necesitás uno, agarrás el de arriba: el último que pusiste.",
          visual: "stack-lifo",
          teaches: ["pila"]
        },
        {
          title: "Sus dos operaciones",
          text: "APILAR pone un valor arriba. DESAPILAR saca el de arriba y lo devuelve. PILA() crea una vacía.",
          code: [
            "INICIO",
            "  platos <- PILA()",
            "  APILAR(platos, \"azul\")",
            "  APILAR(platos, \"rojo\")",
            "  ESCRIBIR DESAPILAR(platos)",
            "FIN"
          ],
          output: ["rojo"],
          teaches: ["pila"]
        },
        {
          title: "Lo que no se puede",
          text: "No se saca del medio ni de abajo. Parece una limitación, pero es una promesa: sabés siempre cuál va a salir.",
          teaches: ["pila"]
        }
      ],
      soundscape: "memory",
      difficulty: 171,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-pilas-1-e1",
          prompt: "Tres libros se apilan y se saca uno. ¿Qué muestra?",
          code: [
            "INICIO",
            "  libros <- PILA()",
            "  APILAR(libros, \"poesía\")",
            "  APILAR(libros, \"cocina\")",
            "  APILAR(libros, \"viajes\")",
            "  ESCRIBIR DESAPILAR(libros)",
            "FIN"
          ],
          acceptedOutputs: ["viajes"],
          explanation: "Fue el último en entrar y está arriba. El error típico es responder el primero, como si fuera una fila.",
          concept: "pila",
          requires: ["estructura-algoritmo", "escribir-salida", "asignacion"]
        },
        {
          kind: "mc",
          id: "estr-pilas-1-e2",
          prompt: "¿Cuál de estas situaciones funciona como una pila?",
          options: [
            "Las bandejas de un comedor",
            "La fila del banco",
            "Los números de una rifa",
            "Los asientos de un avión"
          ],
          correctIndex: 0,
          explanation: "Se deja arriba y se toma de arriba. El error típico es elegir una fila, donde sale el que llegó primero.",
          concept: "pila",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-pilas-1-e3",
          prompt: "Se sacan dos y se suman. ¿Qué muestra?",
          code: [
            "INICIO",
            "  p <- PILA()",
            "  APILAR(p, 5)",
            "  APILAR(p, 10)",
            "  APILAR(p, 20)",
            "  a <- DESAPILAR(p)",
            "  b <- DESAPILAR(p)",
            "  ESCRIBIR a + b",
            "FIN"
          ],
          acceptedOutputs: ["30"],
          explanation: "Salen el 20 y el 10, y el 5 queda abajo. El error típico es sumar los dos primeros que entraron y dar 15.",
          concept: "pila",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "estr-pilas-2",
      title: "Mirar sin sacar",
      summary: "TOPE muestra el de arriba y VACIA dice si queda algo.",
      cards: [
        {
          title: "Mirar el de arriba",
          text: "TOPE(p) dice cuál está arriba y lo deja ahí. DESAPILAR también lo dice, pero lo saca.",
          visual: "stack-lifo",
          teaches: ["consultar-pila"]
        },
        {
          title: "Antes de sacar, preguntar",
          text: "Sacar de una pila vacía es un error. VACIA(p) responde verdadero o falso, así que puede ir directo en un SI o en un MIENTRAS.",
          code: [
            "INICIO",
            "  p <- PILA()",
            "  APILAR(p, 8)",
            "  ESCRIBIR TOPE(p)",
            "  x <- DESAPILAR(p)",
            "  SI VACIA(p) ENTONCES",
            "    ESCRIBIR \"no queda nada\"",
            "  FIN SI",
            "FIN"
          ],
          output: ["8", "no queda nada"],
          teaches: ["consultar-pila"]
        },
        {
          title: "Vaciarla entera",
          text: "MIENTRAS NO VACIA(p) repite hasta que no quede ninguno. LONGITUD(p) también funciona y dice cuántos hay.",
          teaches: ["consultar-pila"]
        }
      ],
      soundscape: "terminal",
      difficulty: 172,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-pilas-2-e1",
          prompt: "Se mira dos veces y no se saca. ¿Qué muestra?",
          code: [
            "INICIO",
            "  p <- PILA()",
            "  APILAR(p, \"a\")",
            "  APILAR(p, \"b\")",
            "  ESCRIBIR TOPE(p), TOPE(p), LONGITUD(p)",
            "FIN"
          ],
          acceptedOutputs: ["bb2"],
          explanation: "TOPE no saca, así que las dos veces ve la b y siguen siendo dos. El error típico es responder ba, como si se desapilara.",
          concept: "consultar-pila",
          requires: [
            "pila",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "longitud-lista"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-pilas-2-e2",
          prompt: "Completá para sacar todo sin que falle:",
          codeTemplate: [
            "INICIO",
            "  p <- PILA()",
            "  APILAR(p, 1)",
            "  APILAR(p, 2)",
            "  MIENTRAS ___ HACER",
            "    ESCRIBIR DESAPILAR(p)",
            "  FIN MIENTRAS",
            "FIN"
          ],
          blanks: [
            {
              options: ["VACIA(p)", "TOPE(p) > 1", "NO VACIA(p)"],
              correctIndex: 2
            }
          ],
          explanation: "Se sigue mientras quede algo. El error típico es escribir VACIA(p): como al principio no está vacía, el bucle no arranca.",
          concept: "consultar-pila",
          requires: [
            "pila",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "mientras-bucle",
            "operadores-logicos",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "estr-pilas-2-e3",
          prompt: "¿Qué hay que preguntar antes de DESAPILAR?",
          options: [
            "Si el tope es un número",
            "Si la pila está vacía",
            "Cuál fue el primero en entrar",
            "Si hay lugar para otro"
          ],
          correctIndex: 1,
          explanation: "Sin nada adentro, sacar es un error. El error típico es confiar en que siempre va a quedar alguno.",
          concept: "consultar-pila",
          requires: ["pila"]
        }
      ]
    },
    {
      id: "estr-pilas-3",
      title: "Dar vuelta",
      summary: "Pasar datos por una pila los deja en el orden contrario.",
      cards: [
        {
          title: "Entran y salen al revés",
          text: "Si metés 1, 2, 3 y sacás todo, salen 3, 2, 1. La pila da vuelta el orden sin que hagas ninguna cuenta.",
          visual: "stack-lifo",
          teaches: ["invertir-pila"]
        },
        {
          title: "Un texto al revés",
          text: "Se apilan las letras de la lista y después se sacan todas. Salen en el orden contrario.",
          code: [
            "INICIO",
            "  letras <- [\"s\", \"o\", \"l\"]",
            "  p <- PILA()",
            "  PARA i <- 1 HASTA 3 HACER",
            "    APILAR(p, letras[i])",
            "  FIN PARA",
            "  ESCRIBIR DESAPILAR(p), DESAPILAR(p), DESAPILAR(p)",
            "FIN"
          ],
          output: ["los"],
          teaches: ["invertir-pila"]
        },
        {
          title: "Volver sobre tus pasos",
          text: "Doblaste a la izquierda, después a la derecha. Para volver deshacés primero la última vuelta. Un laberinto se resuelve con una pila.",
          teaches: ["invertir-pila"]
        }
      ],
      soundscape: "machine",
      difficulty: 173,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-pilas-3-e1",
          prompt: "¿Qué número queda formado?",
          code: [
            "INICIO",
            "  p <- PILA()",
            "  APILAR(p, 4)",
            "  APILAR(p, 0)",
            "  APILAR(p, 9)",
            "  ESCRIBIR DESAPILAR(p), DESAPILAR(p), DESAPILAR(p)",
            "FIN"
          ],
          acceptedOutputs: ["904"],
          explanation: "Salen del último al primero: 9, 0, 4. El error típico es leerlos en el orden en que entraron.",
          concept: "invertir-pila",
          requires: ["pila", "estructura-algoritmo", "escribir-salida", "asignacion"]
        },
        {
          kind: "mc",
          id: "estr-pilas-3-e2",
          prompt: "Pasás una lista por una pila, y el resultado por otra pila. ¿Cómo queda?",
          options: [
            "Al revés",
            "De menor a mayor",
            "De mayor a menor",
            "Como al principio"
          ],
          correctIndex: 3,
          explanation: "Dar vuelta dos veces devuelve el orden original. El error típico es creer que la segunda pila no cambia nada.",
          concept: "invertir-pila",
          requires: []
        },
        {
          kind: "order_steps",
          id: "estr-pilas-3-e3",
          prompt: "Ordená para mostrar el 2 y después el 1, en la misma línea:",
          steps: [
            "INICIO",
            "p <- PILA()",
            "APILAR(p, 1)",
            "APILAR(p, 2)",
            "ESCRIBIR DESAPILAR(p), DESAPILAR(p)",
            "FIN"
          ],
          explanation: "El 1 entra primero y por eso sale último. El error típico es apilarlos en el orden en que querés verlos.",
          concept: "invertir-pila",
          requires: ["pila", "estructura-algoritmo", "escribir-salida", "asignacion"]
        }
      ]
    },
    {
      id: "estr-pilas-4",
      title: "Deshacer",
      summary: "El botón deshacer es una pila de cambios.",
      cards: [
        {
          title: "Lo último que hiciste",
          text: "Cuando tocás deshacer, vuelve atrás tu último cambio, no el primero. Cada cambio se apila y deshacer desapila.",
          visual: "stack-lifo",
          teaches: ["deshacer"]
        },
        {
          title: "Guardar el valor anterior",
          text: "Antes de cambiar algo, apilás cómo estaba. Para deshacer, sacás ese valor y lo volvés a poner.",
          code: [
            "INICIO",
            "  historia <- PILA()",
            "  color <- \"blanco\"",
            "  APILAR(historia, color)",
            "  color <- \"verde\"",
            "  APILAR(historia, color)",
            "  color <- \"negro\"",
            "  color <- DESAPILAR(historia)",
            "  ESCRIBIR color",
            "FIN"
          ],
          output: ["verde"],
          teaches: ["deshacer"]
        },
        {
          title: "El botón atrás",
          text: "El navegador hace lo mismo: cada página que dejás se apila, y \"atrás\" vuelve a la de arriba.",
          teaches: ["deshacer"]
        }
      ],
      soundscape: "terminal",
      difficulty: 174,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-pilas-4-e1",
          prompt: "Se cambió el volumen dos veces y se deshizo dos veces. ¿Qué muestra?",
          code: [
            "INICIO",
            "  antes <- PILA()",
            "  volumen <- 3",
            "  APILAR(antes, volumen)",
            "  volumen <- 7",
            "  APILAR(antes, volumen)",
            "  volumen <- 10",
            "  volumen <- DESAPILAR(antes)",
            "  volumen <- DESAPILAR(antes)",
            "  ESCRIBIR volumen",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation: "El primer deshacer vuelve a 7 y el segundo a 3. El error típico es deshacer una sola vez y responder 7.",
          concept: "deshacer",
          requires: ["pila", "estructura-algoritmo", "escribir-salida", "asignacion"]
        },
        {
          kind: "mc",
          id: "estr-pilas-4-e2",
          prompt: "Visitaste noticias, después recetas y ahora estás en mapas. Tocás \"atrás\" una vez. ¿Dónde quedás?",
          options: ["En recetas", "En noticias", "En mapas", "En la página de inicio"],
          correctIndex: 0,
          explanation: "Recetas es la última que dejaste. El error típico es ir a la primera, que está abajo de todo.",
          concept: "deshacer",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "estr-pilas-4-e3",
          prompt: "Hay que guardar el texto antes de cambiarlo. Completá:",
          codeTemplate: [
            "INICIO",
            "  copias <- PILA()",
            "  texto <- \"hola\"",
            "  ___",
            "  texto <- \"chau\"",
            "  texto <- DESAPILAR(copias)",
            "  ESCRIBIR texto",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "APILAR(copias, \"chau\")",
                "APILAR(copias, texto)",
                "texto <- TOPE(copias)"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Se guarda el valor de antes para poder volver. El error típico es apilar el nuevo, que no sirve para deshacer.",
          concept: "deshacer",
          requires: [
            "pila",
            "consultar-pila",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        }
      ]
    },
    {
      id: "estr-pilas-5",
      title: "Paréntesis que cierran",
      summary: "Una pila sabe si todo lo que se abrió se cerró en orden.",
      cards: [
        {
          title: "Cajas adentro de cajas",
          text: "Si abrís una caja grande y después una chica, cerrás primero la chica. Lo último que se abre es lo primero que se cierra.",
          visual: "nested-subsystems",
          teaches: ["parentesis-pila"]
        },
        {
          title: "La receta",
          text: "Cada paréntesis que abre se apila y cada uno que cierra desapila. Si hay que desapilar y no queda nada, sobra un cierre. Si al final quedó vacía, todo cerró bien.",
          code: [
            "INICIO",
            "  signos <- [\"abre\", \"abre\", \"cierra\"]",
            "  p <- PILA()",
            "  PARA i <- 1 HASTA 3 HACER",
            "    SI signos[i] == \"abre\" ENTONCES",
            "      APILAR(p, i)",
            "    SI NO",
            "      x <- DESAPILAR(p)",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR LONGITUD(p), \" sin cerrar\"",
            "FIN"
          ],
          output: ["1 sin cerrar"],
          teaches: ["parentesis-pila"]
        },
        {
          title: "También en las llamadas",
          text: "Cuando una función llama a otra, la primera espera. Termina antes la última que empezó. Por eso se habla de pila de llamadas.",
          visual: "recursion-stack",
          teaches: ["parentesis-pila"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 175,
      exercises: [
        {
          kind: "mc",
          id: "estr-pilas-5-e1",
          prompt: "Al terminar de revisar un texto, la pila quedó con un elemento. ¿Qué significa?",
          options: [
            "Todo está bien cerrado",
            "Se cerró algo de más",
            "Algo se abrió y no se cerró",
            "El texto está vacío"
          ],
          correctIndex: 2,
          explanation: "Quedó una apertura esperando su cierre. El error típico es creer que da igual lo que quede en la pila.",
          concept: "parentesis-pila",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-pilas-5-e2",
          prompt: "Llega un \"cierra\" y la pila está vacía. ¿Qué pasó?",
          options: [
            "Falta cerrar algo",
            "Todo cerró bien",
            "La pila se llenó",
            "Se cerró algo que nadie abrió"
          ],
          correctIndex: 3,
          explanation: "No hay ninguna apertura para ese cierre. El error típico es mirar solo el final y no notar un cierre de más.",
          concept: "parentesis-pila",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-pilas-5-e3",
          prompt: "Se guarda la posición de cada apertura. ¿Cuál quedó sin cerrar?",
          code: [
            "INICIO",
            "  p <- PILA()",
            "  APILAR(p, 1)",
            "  APILAR(p, 2)",
            "  x <- DESAPILAR(p)",
            "  APILAR(p, 5)",
            "  x <- DESAPILAR(p)",
            "  ESCRIBIR TOPE(p)",
            "FIN"
          ],
          acceptedOutputs: ["1"],
          explanation: "La 2 y la 5 se cerraron, y la 1 sigue esperando. El error típico es responder la última que se abrió, que ya cerró.",
          concept: "parentesis-pila",
          requires: [
            "pila",
            "consultar-pila",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        },
        {
          kind: "write_code",
          id: "estr-pilas-5-e4",
          prompt: "Leé cuántas palabras vienen y después cada una. Mostralas al revés de como llegaron, usando una pila.",
          mustUse: ["APILAR", "DESAPILAR"],
          tests: [
            { inputs: ["3", "uno", "dos", "tres"], output: ["tres", "dos", "uno"] },
            { inputs: ["1", "sol"], output: ["sol"] }
          ],
          solution: [
            "INICIO",
            "  p <- PILA()",
            "  LEER cantidad",
            "  PARA i <- 1 HASTA cantidad HACER",
            "    LEER palabra",
            "    APILAR(p, palabra)",
            "  FIN PARA",
            "  MIENTRAS NO VACIA(p) HACER",
            "    ESCRIBIR DESAPILAR(p)",
            "  FIN MIENTRAS",
            "FIN"
          ],
          explanation: "Lo último que entra es lo primero que sale. El error típico es desapilar adentro del primer bucle, que las muestra en el mismo orden.",
          concept: "invertir-pila",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "mientras-bucle", "para-bucle", "operadores-logicos"]
        }
      ]
    }
  ]
};
