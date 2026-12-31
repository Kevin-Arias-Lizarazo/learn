import type { Topic } from "@learn/shared";

/** Colas */
export const colas: Topic = {
  id: "estr-colas",
  title: "Colas",
  description: "El primero que llega es el primero que sale.",
  lessons: [
    {
      id: "estr-colas-1",
      title: "Por orden de llegada",
      summary: "En una cola se entra por un lado y se sale por el otro.",
      cards: [
        {
          title: "La fila de la panadería",
          text: "Llegás y te ponés al final. Atienden al que está adelante, que es el que más esperó. Eso es una cola.",
          visual: "queue-fifo",
          teaches: ["cola"]
        },
        {
          title: "Sus operaciones",
          text: "ENCOLAR pone un valor al final. DESENCOLAR saca el del frente y lo devuelve. FRENTE lo mira sin sacarlo.",
          code: [
            "INICIO",
            "  fila <- COLA()",
            "  ENCOLAR(fila, \"Ana\")",
            "  ENCOLAR(fila, \"Beto\")",
            "  ESCRIBIR FRENTE(fila)",
            "  ESCRIBIR DESENCOLAR(fila)",
            "  ESCRIBIR FRENTE(fila)",
            "FIN"
          ],
          output: ["Ana", "Ana", "Beto"],
          teaches: ["cola"]
        },
        {
          title: "Cada uno en su turno",
          text: "Nadie se adelanta: el orden de salida es el de llegada. LONGITUD(fila) dice cuántos están esperando.",
          teaches: ["cola"]
        }
      ],
      soundscape: "machine",
      difficulty: 176,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-colas-1-e1",
          prompt: "Tres autos llegan al lavadero y entra uno. ¿Qué muestra?",
          code: [
            "INICIO",
            "  autos <- COLA()",
            "  ENCOLAR(autos, \"rojo\")",
            "  ENCOLAR(autos, \"gris\")",
            "  ENCOLAR(autos, \"azul\")",
            "  ESCRIBIR DESENCOLAR(autos)",
            "FIN"
          ],
          acceptedOutputs: ["rojo"],
          explanation: "Sale el que llegó primero. El error típico es responder azul, que es lo que haría una pila.",
          concept: "cola",
          requires: ["estructura-algoritmo", "escribir-salida", "asignacion"]
        },
        {
          kind: "mc",
          id: "estr-colas-1-e2",
          prompt: "¿Cuál de estas cosas funciona como una cola?",
          options: [
            "Las hojas ya impresas, una sobre otra",
            "Los documentos que esperan en la impresora",
            "Los botones de una calculadora",
            "Los libros apilados en una mesa"
          ],
          correctIndex: 1,
          explanation: "Se imprimen en el orden en que se mandaron. El error típico es mirar las hojas que salen, que se apilan unas sobre otras.",
          concept: "cola",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "estr-colas-1-e3",
          prompt: "Completá para saber quién sigue, sin sacarlo de la fila:",
          codeTemplate: [
            "INICIO",
            "  fila <- COLA()",
            "  ENCOLAR(fila, \"Eva\")",
            "  ENCOLAR(fila, \"Leo\")",
            "  ESCRIBIR ___, \" \", LONGITUD(fila)",
            "FIN"
          ],
          blanks: [
            {
              options: ["FRENTE(fila)", "DESENCOLAR(fila)", "LONGITUD(fila)"],
              correctIndex: 0
            }
          ],
          explanation: "FRENTE mira y deja todo como está. El error típico es desencolar solo para mirar y perder a la persona.",
          concept: "cola",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "longitud-lista"
          ]
        }
      ]
    },
    {
      id: "estr-colas-2",
      title: "Atender hasta terminar",
      summary: "Mientras la cola no esté vacía, se atiende al del frente.",
      cards: [
        {
          title: "El mismo bucle",
          text: "VACIA también sirve para colas. MIENTRAS NO VACIA(fila) atiende a cada uno en su orden, hasta que no quede nadie.",
          visual: "queue-fifo",
          teaches: ["atender-cola"]
        },
        {
          title: "Cuándo termina cada una",
          text: "El reloj suma lo que tarda cada tarea. La primera termina en el minuto 5 y la segunda en el 7, porque antes esperó los 5 de la primera.",
          code: [
            "INICIO",
            "  tareas <- COLA()",
            "  ENCOLAR(tareas, 5)",
            "  ENCOLAR(tareas, 2)",
            "  reloj <- 0",
            "  MIENTRAS NO VACIA(tareas) HACER",
            "    reloj <- reloj + DESENCOLAR(tareas)",
            "    ESCRIBIR reloj",
            "  FIN MIENTRAS",
            "FIN"
          ],
          output: ["5", "7"],
          teaches: ["atender-cola"]
        },
        {
          title: "Guardar para después",
          text: "Una cola también separa ritmos: los pedidos llegan de golpe, se guardan, y la cocina los toma a su velocidad.",
          teaches: ["atender-cola"]
        }
      ],
      soundscape: "engine",
      difficulty: 177,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-colas-2-e1",
          prompt: "Tres mensajes se envían en orden. ¿Qué se arma?",
          code: [
            "INICIO",
            "  salida <- COLA()",
            "  ENCOLAR(salida, \"a\")",
            "  ENCOLAR(salida, \"b\")",
            "  ENCOLAR(salida, \"c\")",
            "  ESCRIBIR DESENCOLAR(salida), DESENCOLAR(salida), DESENCOLAR(salida)",
            "FIN"
          ],
          acceptedOutputs: ["abc"],
          explanation: "Salen en el mismo orden en que entraron. El error típico es darlos vuelta, como en una pila.",
          concept: "atender-cola",
          requires: ["cola", "estructura-algoritmo", "escribir-salida", "asignacion"]
        },
        {
          kind: "mc",
          id: "estr-colas-2-e2",
          prompt: "Un negocio recibe 200 pedidos en un minuto y procesa 20. ¿Para qué sirve la cola?",
          options: [
            "Para procesarlos diez veces más rápido",
            "Para rechazar los que sobran",
            "Para que esperen sin perderse",
            "Para atender primero los más caros"
          ],
          correctIndex: 2,
          explanation: "Los pedidos esperan su turno. El error típico es creer que la cola acelera el trabajo: solo lo ordena.",
          concept: "atender-cola",
          requires: []
        },
        {
          kind: "order_steps",
          id: "estr-colas-2-e3",
          prompt: "Ordená para encolar un trabajo de 4 minutos y mostrar cuánto se tardó:",
          steps: [
            "INICIO",
            "trabajos <- COLA()",
            "ENCOLAR(trabajos, 4)",
            "minutos <- DESENCOLAR(trabajos)",
            "ESCRIBIR minutos",
            "FIN"
          ],
          explanation: "La cola se crea, recibe el trabajo y recién después lo entrega. El error típico es desencolar antes de que haya algo.",
          concept: "atender-cola",
          requires: ["cola", "estructura-algoritmo", "escribir-salida", "asignacion"]
        }
      ]
    },
    {
      id: "estr-colas-3",
      title: "Turnos que dan vuelta",
      summary: "El que sale puede volver a entrar al final.",
      cards: [
        {
          title: "Una ronda de juego",
          text: "En un juego de mesa, el que jugó pasa al final y espera su próximo turno. Sale del frente y entra atrás.",
          visual: "queue-fifo",
          teaches: ["turnos-cola"]
        },
        {
          title: "Una línea alcanza",
          text: "ENCOLAR(ronda, DESENCOLAR(ronda)) saca al del frente y lo manda al final, todo junto.",
          code: [
            "INICIO",
            "  ronda <- COLA()",
            "  ENCOLAR(ronda, \"Ana\")",
            "  ENCOLAR(ronda, \"Beto\")",
            "  ENCOLAR(ronda, \"Caro\")",
            "  ENCOLAR(ronda, DESENCOLAR(ronda))",
            "  ESCRIBIR FRENTE(ronda)",
            "FIN"
          ],
          output: ["Beto"],
          teaches: ["turnos-cola"]
        },
        {
          title: "Tu computadora lo hace",
          text: "Hay más programas abiertos que procesadores. Cada uno trabaja un ratito y vuelve al final de la cola. Parece que andan todos a la vez.",
          teaches: ["turnos-cola"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 178,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-colas-3-e1",
          prompt: "Tres jugadores y pasan cuatro turnos. ¿A quién le toca ahora?",
          code: [
            "INICIO",
            "  r <- COLA()",
            "  ENCOLAR(r, \"Uma\")",
            "  ENCOLAR(r, \"Teo\")",
            "  ENCOLAR(r, \"Sol\")",
            "  PARA i <- 1 HASTA 4 HACER",
            "    ENCOLAR(r, DESENCOLAR(r))",
            "  FIN PARA",
            "  ESCRIBIR FRENTE(r)",
            "FIN"
          ],
          acceptedOutputs: ["Teo"],
          explanation: "A los tres turnos la ronda está como al principio, y el cuarto pasa a Uma al final. El error típico es olvidar que da la vuelta.",
          concept: "turnos-cola",
          requires: [
            "cola",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-colas-3-e2",
          prompt: "Completá para que el que jugó vuelva a la ronda:",
          codeTemplate: [
            "INICIO",
            "  ronda <- COLA()",
            "  ENCOLAR(ronda, 1)",
            "  ENCOLAR(ronda, 2)",
            "  jugo <- DESENCOLAR(ronda)",
            "  ___",
            "  ESCRIBIR LONGITUD(ronda)",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "x <- FRENTE(ronda)",
                "x <- DESENCOLAR(ronda)",
                "ENCOLAR(ronda, jugo)"
              ],
              correctIndex: 2
            }
          ],
          explanation: "Salió uno y entra el mismo, al final. El error típico es olvidar volver a ponerlo: la ronda se va quedando sin gente.",
          concept: "turnos-cola",
          requires: [
            "cola",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "longitud-lista"
          ]
        },
        {
          kind: "mc",
          id: "estr-colas-3-e3",
          prompt: "Cuatro programas se turnan: cada uno trabaja un ratito y vuelve al final. Uno tarda muchísimo. ¿Qué pasa con los otros?",
          options: [
            "Avanzan un poco en cada vuelta",
            "Esperan a que termine el largo",
            "Se cierran para dejarle lugar",
            "Terminan todos al mismo tiempo"
          ],
          correctIndex: 0,
          explanation: "Cada uno usa un ratito y le deja el lugar al siguiente. El error típico es pensar que el primero no suelta el turno.",
          concept: "turnos-cola",
          requires: []
        }
      ]
    },
    {
      id: "estr-colas-4",
      title: "Cuando hay urgencias",
      summary: "En una cola con prioridad sale primero el más urgente.",
      cards: [
        {
          title: "La guardia del hospital",
          text: "En una guardia no se atiende por orden de llegada, sino por gravedad. Eso es una cola con prioridad.",
          visual: "list-maximum",
          teaches: ["cola-prioridad"]
        },
        {
          title: "Elegir al más urgente",
          text: "Una forma simple: guardar las prioridades en una lista y buscar la mayor. Acá la mayor está en la posición 2.",
          code: [
            "INICIO",
            "  gravedad <- [2, 9, 5]",
            "  mejor <- 1",
            "  PARA i <- 2 HASTA 3 HACER",
            "    SI gravedad[i] > gravedad[mejor] ENTONCES",
            "      mejor <- i",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR \"pasa el \", mejor",
            "FIN"
          ],
          output: ["pasa el 2"],
          teaches: ["cola-prioridad"]
        },
        {
          title: "Ojo con los que esperan",
          text: "Si llegan urgencias sin parar, los casos leves no pasan nunca. Muchas veces la prioridad sube con el tiempo de espera.",
          teaches: ["cola-prioridad"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 179,
      exercises: [
        {
          kind: "mc",
          id: "estr-colas-4-e1",
          prompt: "Llegan un esguince a las 10, un infarto a las 10:20 y una tos a las 10:30. ¿Quién pasa primero?",
          options: ["El esguince", "El infarto", "La tos", "Los tres juntos"],
          correctIndex: 1,
          explanation: "En la guardia manda la gravedad. El error típico es aplicar el orden de llegada, que es la regla de una cola común.",
          concept: "cola-prioridad",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-colas-4-e2",
          prompt: "Se atiende primero el número más chico, que es lo que vence antes. ¿Qué día se muestra?",
          code: [
            "INICIO",
            "  vence <- [15, 4, 9]",
            "  antes <- vence[1]",
            "  PARA i <- 2 HASTA 3 HACER",
            "    SI vence[i] < antes ENTONCES",
            "      antes <- vence[i]",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR antes",
            "FIN"
          ],
          acceptedOutputs: ["4"],
          explanation: "Acá la prioridad es vencer antes, así que gana el menor. El error típico es suponer que la prioridad siempre es el número más grande.",
          concept: "cola-prioridad",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "para-bucle",
            "listas",
            "posicion-lista",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "estr-colas-4-e3",
          prompt: "Un caso leve lleva horas esperando porque siempre llegan otros más urgentes. ¿Qué lo resuelve?",
          options: [
            "Atender siempre por orden de llegada",
            "No recibir más casos leves",
            "Poner a todos la misma prioridad",
            "Subirle la prioridad con la espera"
          ],
          correctIndex: 3,
          explanation: "Así, tarde o temprano, le toca. El error típico es abandonar la prioridad por completo y hacer esperar a las urgencias.",
          concept: "cola-prioridad",
          requires: []
        }
      ]
    },
    {
      id: "estr-colas-5",
      title: "¿Pila o cola?",
      summary: "La pregunta es una sola: ¿sale el más nuevo o el más viejo?",
      cards: [
        {
          title: "Una pregunta decide",
          text: "Si necesitás el más nuevo, pila. Si necesitás el más viejo, cola. Si es por importancia, cola con prioridad.",
          visual: "queue-fifo",
          teaches: ["pila-o-cola"]
        },
        {
          title: "Mismos datos, otro orden",
          text: "Entran 1, 2 y 3 en las dos. La pila entrega el 3 y la cola entrega el 1.",
          code: [
            "INICIO",
            "  p <- PILA()",
            "  q <- COLA()",
            "  PARA i <- 1 HASTA 3 HACER",
            "    APILAR(p, i)",
            "    ENCOLAR(q, i)",
            "  FIN PARA",
            "  ESCRIBIR DESAPILAR(p), \" y \", DESENCOLAR(q)",
            "FIN"
          ],
          output: ["3 y 1"],
          teaches: ["pila-o-cola"]
        },
        {
          title: "Las dos son baratas",
          text: "Por dentro solo se toca una punta para entrar y una para salir. Bien hechas, todas sus operaciones son O(1).",
          teaches: ["pila-o-cola"]
        }
      ],
      soundscape: "network",
      difficulty: 180,
      exercises: [
        {
          kind: "mc",
          id: "estr-colas-5-e1",
          prompt: "Un sitio procesa las compras en el orden en que se hicieron. ¿Qué usa?",
          options: ["Una cola", "Una pila", "Un vector", "Una tabla"],
          correctIndex: 0,
          explanation: "Sale la más vieja que esté esperando. El error típico es usar una pila y dejar esperando para siempre a las primeras.",
          concept: "pila-o-cola",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-colas-5-e2",
          prompt: "Un dibujante quiere borrar su último trazo, después el anterior, y así. ¿Qué guarda los trazos?",
          options: ["Una cola", "Un vector", "Una pila", "Una tabla"],
          correctIndex: 2,
          explanation: "Se vuelve por el más nuevo. El error típico es elegir una cola, que borraría el primer trazo del dibujo.",
          concept: "pila-o-cola",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-colas-5-e3",
          prompt: "Una pila pasa sus datos a una cola. ¿Qué muestra?",
          code: [
            "INICIO",
            "  p <- PILA()",
            "  q <- COLA()",
            "  APILAR(p, \"x\")",
            "  APILAR(p, \"y\")",
            "  ENCOLAR(q, DESAPILAR(p))",
            "  ENCOLAR(q, DESAPILAR(p))",
            "  ESCRIBIR DESENCOLAR(q)",
            "FIN"
          ],
          acceptedOutputs: ["y"],
          explanation: "La y sale primero de la pila y entra primero en la cola. El error típico es creer que la cola también da vuelta el orden.",
          concept: "pila-o-cola",
          requires: ["pila", "cola", "estructura-algoritmo", "escribir-salida", "asignacion"]
        },
        {
          kind: "write_code",
          id: "estr-colas-5-e4",
          prompt: "Leé cuántas personas llegan y después sus nombres. Atendelas en orden de llegada: por cada una mostrá Pasa y su nombre, como Pasa Ana.",
          mustUse: ["ENCOLAR", "DESENCOLAR"],
          tests: [
            { inputs: ["2", "Ana", "Leo"], output: ["Pasa Ana", "Pasa Leo"] },
            { inputs: ["1", "Eva"], output: ["Pasa Eva"] }
          ],
          solution: [
            "INICIO",
            "  fila <- COLA()",
            "  LEER cantidad",
            "  PARA i <- 1 HASTA cantidad HACER",
            "    LEER nombre",
            "    ENCOLAR(fila, nombre)",
            "  FIN PARA",
            "  MIENTRAS NO VACIA(fila) HACER",
            "    ESCRIBIR \"Pasa \", DESENCOLAR(fila)",
            "  FIN MIENTRAS",
            "FIN"
          ],
          explanation: "En una cola sale primero quien llegó primero. El error típico es olvidar el espacio después de Pasa y pegarlo al nombre.",
          concept: "atender-cola",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "mientras-bucle", "para-bucle", "operadores-logicos"]
        }
      ]
    }
  ]
};
