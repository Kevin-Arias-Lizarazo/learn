import type { Topic } from "@learn/shared";

/** Listas enlazadas */
export const enlazadas: Topic = {
  id: "estr-enlazadas",
  title: "Listas enlazadas",
  description: "Nodos sueltos que señalan al siguiente.",
  lessons: [
    {
      id: "estr-enlazadas-1",
      title: "Nodos y flechas",
      summary: "Cada nodo guarda un valor y señala cuál es el siguiente.",
      cards: [
        {
          title: "La búsqueda del tesoro",
          text: "Cada pista dice algo y además dónde está la próxima. Una lista enlazada es así: nodos sueltos, unidos por flechas.",
          visual: "linked-nodes",
          teaches: ["nodo", "enlace"]
        },
        {
          title: "Crear y enlazar",
          text: "NODO(4) crea un nodo con el valor 4. ENLAZAR(a, b) hace que a señale a b. VALOR y SIGUIENTE leen cada parte.",
          code: [
            "INICIO",
            "  a <- NODO(4)",
            "  b <- NODO(7)",
            "  ENLAZAR(a, b)",
            "  ESCRIBIR VALOR(a)",
            "  ESCRIBIR VALOR(SIGUIENTE(a))",
            "FIN"
          ],
          output: ["4", "7"],
          teaches: ["nodo", "enlace"]
        },
        {
          title: "El final",
          text: "El último nodo no señala a ninguno. Eso se escribe NADA, y así se sabe que la lista terminó.",
          teaches: ["nodo", "enlace"]
        }
      ],
      soundscape: "network",
      difficulty: 166,
      exercises: [
        {
          kind: "mc",
          id: "estr-enlazadas-1-e1",
          prompt: "¿Qué guarda un nodo de una lista enlazada?",
          options: [
            "Un valor y cuál es el siguiente",
            "Todos los valores de la lista",
            "Solo su número de posición",
            "Una copia del nodo anterior"
          ],
          correctIndex: 0,
          explanation: "Con esas dos cosas alcanza para armar la cadena. El error típico es pensar que cada nodo conoce la lista entera.",
          concept: "nodo",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-enlazadas-1-e2",
          prompt: "Un tren con dos vagones. ¿Qué muestra?",
          code: [
            "INICIO",
            "  primero <- NODO(\"comedor\")",
            "  segundo <- NODO(\"dormitorio\")",
            "  ENLAZAR(primero, segundo)",
            "  ESCRIBIR VALOR(SIGUIENTE(primero))",
            "FIN"
          ],
          acceptedOutputs: ["dormitorio"],
          explanation: "El siguiente de primero es segundo, y su valor es dormitorio. El error típico es quedarse en el nodo de partida.",
          concept: "enlace",
          requires: ["nodo", "estructura-algoritmo", "escribir-salida", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "estr-enlazadas-1-e3",
          prompt: "Completá para que después de \"ida\" venga \"vuelta\":",
          codeTemplate: [
            "INICIO",
            "  a <- NODO(\"ida\")",
            "  b <- NODO(\"vuelta\")",
            "  ___",
            "  ESCRIBIR VALOR(SIGUIENTE(a))",
            "FIN"
          ],
          blanks: [
            {
              options: ["ENLAZAR(a, b)", "ENLAZAR(b, a)", "ENLAZAR(a, a)"],
              correctIndex: 0
            }
          ],
          explanation: "La flecha sale del primero y llega al segundo. El error típico es dar vuelta los nombres y dejar al nodo de \"ida\" sin siguiente.",
          concept: "enlace",
          requires: ["nodo", "estructura-algoritmo", "escribir-salida", "asignacion"]
        }
      ]
    },
    {
      id: "estr-enlazadas-2",
      title: "Seguir las flechas",
      summary: "Para recorrerla se avanza de nodo en nodo hasta llegar a NADA.",
      cards: [
        {
          title: "No hay posición 3",
          text: "Los nodos no están pegados, así que no se puede calcular dónde está el tercero. Hay que ir desde el primero.",
          visual: "linked-nodes",
          teaches: ["recorrer-enlazada"]
        },
        {
          title: "Un nodo por vez",
          text: "actual dice en qué nodo estás. Mostrás su valor y saltás al siguiente. Cuando actual es NADA, terminaste.",
          code: [
            "INICIO",
            "  a <- NODO(4)",
            "  b <- NODO(7)",
            "  ENLAZAR(a, b)",
            "  actual <- a",
            "  MIENTRAS actual != NADA HACER",
            "    ESCRIBIR VALOR(actual)",
            "    actual <- SIGUIENTE(actual)",
            "  FIN MIENTRAS",
            "FIN"
          ],
          output: ["4", "7"],
          teaches: ["recorrer-enlazada"]
        },
        {
          title: "Buscar cuesta",
          text: "Llegar al nodo 500 son 499 saltos. Leer por lugar, que en un vector es O(1), acá es O(n).",
          teaches: ["recorrer-enlazada"]
        }
      ],
      soundscape: "machine",
      difficulty: 167,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-enlazadas-2-e1",
          prompt: "Se suman los kilómetros de cada tramo. ¿Qué muestra?",
          code: [
            "INICIO",
            "  a <- NODO(12)",
            "  b <- NODO(30)",
            "  c <- NODO(8)",
            "  ENLAZAR(a, b)",
            "  ENLAZAR(b, c)",
            "  actual <- a",
            "  total <- 0",
            "  MIENTRAS actual != NADA HACER",
            "    total <- total + VALOR(actual)",
            "    actual <- SIGUIENTE(actual)",
            "  FIN MIENTRAS",
            "  ESCRIBIR total",
            "FIN"
          ],
          acceptedOutputs: ["50"],
          explanation: "Pasa por los tres nodos: 12, 30 y 8. El error típico es olvidar el último, que también se suma antes de llegar a NADA.",
          concept: "recorrer-enlazada",
          requires: [
            "nodo",
            "enlace",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "mientras-bucle",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-enlazadas-2-e2",
          prompt: "Completá para avanzar al nodo que sigue:",
          codeTemplate: [
            "INICIO",
            "  a <- NODO(\"lunes\")",
            "  b <- NODO(\"martes\")",
            "  ENLAZAR(a, b)",
            "  actual <- a",
            "  actual <- ___",
            "  ESCRIBIR VALOR(actual)",
            "FIN"
          ],
          blanks: [
            {
              options: ["VALOR(actual)", "a", "SIGUIENTE(actual)"],
              correctIndex: 2
            }
          ],
          explanation: "SIGUIENTE da el próximo nodo. El error típico es pedir VALOR, que da el dato y no el nodo.",
          concept: "recorrer-enlazada",
          requires: [
            "nodo",
            "enlace",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        },
        {
          kind: "mc",
          id: "estr-enlazadas-2-e3",
          prompt: "¿Cuántos saltos hay desde el primer nodo hasta el décimo?",
          options: ["1", "9", "10", "Ninguno"],
          correctIndex: 1,
          explanation: "Del primero al segundo hay un salto, así que al décimo hay nueve. El error típico es contar un salto por nodo.",
          concept: "recorrer-enlazada",
          requires: []
        }
      ]
    },
    {
      id: "estr-enlazadas-3",
      title: "Entrar sin empujar",
      summary: "Meter un nodo en el medio cambia dos flechas y no mueve valores.",
      cards: [
        {
          title: "Una ronda de manos",
          text: "Para entrar en una ronda, dos personas se sueltan y te dan la mano. Los demás ni se enteran. Con nodos es igual.",
          visual: "linked-insert",
          teaches: ["insertar-enlazada"]
        },
        {
          title: "El orden de las flechas",
          text: "Primero el nuevo señala al que sigue. Después el anterior señala al nuevo. Al revés, perderías la flecha hacia el resto.",
          code: [
            "INICIO",
            "  a <- NODO(4)",
            "  c <- NODO(9)",
            "  ENLAZAR(a, c)",
            "  b <- NODO(7)",
            "  ENLAZAR(b, SIGUIENTE(a))",
            "  ENLAZAR(a, b)",
            "  ESCRIBIR VALOR(SIGUIENTE(a))",
            "  ESCRIBIR VALOR(SIGUIENTE(b))",
            "FIN"
          ],
          output: ["7", "9"],
          teaches: ["insertar-enlazada"]
        },
        {
          title: "Lo que se gana",
          text: "Si ya estás parado en el lugar, insertar es O(1): dos flechas, aunque haya un millón de nodos después.",
          teaches: ["insertar-enlazada"]
        }
      ],
      soundscape: "network",
      difficulty: 168,
      exercises: [
        {
          kind: "mc",
          id: "estr-enlazadas-3-e1",
          prompt: "Entre los nodos 4 y 9 entra el 7. ¿Cuántos valores se mueven?",
          options: ["Uno", "Dos", "Todos", "Ninguno"],
          correctIndex: 3,
          explanation: "Cambian las flechas, no los valores. El error típico es pensar en casilleros, donde sí hay que correr.",
          concept: "insertar-enlazada",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "estr-enlazadas-3-e2",
          prompt: "\"museo\" entra entre \"plaza\" y \"puerto\". Completá la primera flecha, la del nodo nuevo:",
          codeTemplate: [
            "INICIO",
            "  plaza <- NODO(\"plaza\")",
            "  ENLAZAR(plaza, NODO(\"puerto\"))",
            "  museo <- NODO(\"museo\")",
            "  ENLAZAR(museo, ___)",
            "  ENLAZAR(plaza, museo)",
            "  ESCRIBIR VALOR(SIGUIENTE(SIGUIENTE(plaza)))",
            "FIN"
          ],
          blanks: [
            {
              options: ["plaza", "SIGUIENTE(plaza)", "museo"],
              correctIndex: 1
            }
          ],
          explanation: "El nuevo señala al que venía después de plaza. El error típico es hacer que señale a plaza y quedar dando vueltas.",
          concept: "insertar-enlazada",
          requires: [
            "nodo",
            "enlace",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        },
        {
          kind: "mc",
          id: "estr-enlazadas-3-e3",
          prompt: "Cambiaste primero la flecha del anterior, sin guardar nada más. ¿Qué pasó?",
          options: [
            "Se perdió el camino a los que seguían",
            "Se borraron los valores anteriores",
            "La lista quedó en orden inverso",
            "No pasó nada, el orden da igual"
          ],
          correctIndex: 0,
          explanation: "Esa flecha era la única que llevaba al resto. El error típico es creer que los nodos siguientes se encuentran solos.",
          concept: "insertar-enlazada",
          requires: []
        }
      ]
    },
    {
      id: "estr-enlazadas-4",
      title: "Sacar un nodo",
      summary: "Para sacar un nodo, el anterior señala al que viene después.",
      cards: [
        {
          title: "Saltearlo",
          text: "No hace falta borrar el valor. Si el anterior señala al que sigue, ese nodo queda fuera de la cadena.",
          visual: "linked-nodes",
          teaches: ["quitar-enlazada"]
        },
        {
          title: "En código",
          text: "SIGUIENTE(SIGUIENTE(a)) es el que está dos lugares más adelante. El primer nodo pasa a señalarlo y el del medio queda afuera.",
          code: [
            "INICIO",
            "  a <- NODO(\"Ana\")",
            "  b <- NODO(\"Beto\")",
            "  c <- NODO(\"Caro\")",
            "  ENLAZAR(a, b)",
            "  ENLAZAR(b, c)",
            "  ENLAZAR(a, SIGUIENTE(SIGUIENTE(a)))",
            "  ESCRIBIR VALOR(SIGUIENTE(a))",
            "FIN"
          ],
          output: ["Caro"],
          teaches: ["quitar-enlazada"]
        },
        {
          title: "Hace falta el anterior",
          text: "Un nodo solo conoce al que sigue. Para sacarlo tenés que estar parado en el anterior, y para llegar ahí hay que recorrer.",
          teaches: ["quitar-enlazada"]
        }
      ],
      soundscape: "network",
      difficulty: 169,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-enlazadas-4-e1",
          prompt: "Se cancela una parada del recorrido. ¿Qué muestra?",
          code: [
            "INICIO",
            "  a <- NODO(10)",
            "  b <- NODO(20)",
            "  c <- NODO(30)",
            "  ENLAZAR(a, b)",
            "  ENLAZAR(b, c)",
            "  ENLAZAR(a, c)",
            "  ESCRIBIR VALOR(a) + VALOR(SIGUIENTE(a))",
            "FIN"
          ],
          acceptedOutputs: ["40"],
          explanation: "Ahora a señala a c, así que se suman 10 y 30. El error típico es seguir contando el 20, que quedó afuera.",
          concept: "quitar-enlazada",
          requires: [
            "nodo",
            "enlace",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        },
        {
          kind: "mc",
          id: "estr-enlazadas-4-e2",
          prompt: "Para sacar el tercer nodo, ¿en cuál hay que estar parado?",
          options: ["En el tercero", "En el cuarto", "En el segundo", "En el último"],
          correctIndex: 2,
          explanation: "La flecha que hay que cambiar sale del anterior. El error típico es ir hasta el nodo que querés sacar, que no conoce al que lo señala.",
          concept: "quitar-enlazada",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-enlazadas-4-e3",
          prompt: "Ya estás en el nodo anterior. ¿Cuánto cuesta sacar el que sigue en una lista de 10.000?",
          options: [
            "Mil veces más que en una de 10",
            "Unos 10.000 pasos, siempre",
            "Depende del valor que saques",
            "Lo mismo que en una de 10"
          ],
          correctIndex: 3,
          explanation: "Se cambia una sola flecha: O(1). El error típico es sumarle el costo de llegar, que ya se pagó.",
          concept: "quitar-enlazada",
          requires: []
        }
      ]
    },
    {
      id: "estr-enlazadas-5",
      title: "Vector o enlazada",
      summary: "Uno llega directo; la otra cambia barato en el medio.",
      cards: [
        {
          title: "Cada una paga algo",
          text: "El vector llega directo a cualquier posición, pero mover en el medio cuesta. La enlazada, al revés.",
          visual: "vector-access",
          teaches: ["vector-o-enlazada"]
        },
        {
          title: "Cómo decidir",
          text: "Si pedís mucho por posición, vector o lista. Si insertás y quitás mucho en lugares donde ya estás parado, enlazada.",
          teaches: ["vector-o-enlazada"]
        },
        {
          title: "En la práctica",
          text: "La lista dinámica se usa mucho más: los casilleros pegados se leen muy rápido. La enlazada suele estar adentro de otras estructuras.",
          teaches: ["vector-o-enlazada"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 170,
      exercises: [
        {
          kind: "mc",
          id: "estr-enlazadas-5-e1",
          prompt: "Un juego pide todo el tiempo \"el casillero 47 del tablero\". ¿Qué conviene?",
          options: [
            "Una lista enlazada",
            "Un vector",
            "Cualquiera de las dos",
            "Ninguna de las dos"
          ],
          correctIndex: 1,
          explanation: "Se llega por posición, y el vector lo hace con una cuenta. El error típico es elegir la enlazada porque suena más avanzada.",
          concept: "vector-o-enlazada",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-enlazadas-5-e2",
          prompt: "En un editor, el cursor ya está en su lugar y se insertan miles de letras ahí. ¿Dónde cuesta menos cada inserción?",
          options: [
            "En un vector",
            "En una lista dinámica",
            "En una lista enlazada",
            "En una tabla"
          ],
          correctIndex: 2,
          explanation: "Cada letra cambia dos flechas y no corre a las demás. El error típico es elegir un vector, que mueve todo lo que viene después.",
          concept: "vector-o-enlazada",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "estr-enlazadas-5-e3",
          prompt: "Hay que leer el tercer valor. Completá para que se llegue directo:",
          codeTemplate: [
            "INICIO",
            "  dias <- [\"lun\", \"mar\", \"mié\"]",
            "  ESCRIBIR ___",
            "FIN"
          ],
          blanks: [
            {
              options: ["dias[3]", "dias[1]", "LONGITUD(dias)"],
              correctIndex: 0
            }
          ],
          explanation: "Con la posición se llega sin pasar por los otros. El error típico es usar LONGITUD, que dice cuántos hay y no qué guarda el último.",
          concept: "vector-o-enlazada",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista"
          ]
        },
        {
          kind: "write_code",
          id: "estr-enlazadas-5-e4",
          prompt: "Hay tres vagones enlazados. Recorrelos desde el primero y mostrá el valor de cada uno.",
          starter: [
            "INICIO",
            "  LEER carga",
            "  a <- NODO(carga)",
            "  b <- NODO(20)",
            "  c <- NODO(30)",
            "  ENLAZAR(a, b)",
            "  ENLAZAR(b, c)",
            "FIN"
          ],
          mustUse: ["MIENTRAS", "SIGUIENTE"],
          tests: [
            { inputs: ["10"], output: ["10", "20", "30"] },
            { inputs: ["5"], output: ["5", "20", "30"] }
          ],
          solution: [
            "INICIO",
            "  LEER carga",
            "  a <- NODO(carga)",
            "  b <- NODO(20)",
            "  c <- NODO(30)",
            "  ENLAZAR(a, b)",
            "  ENLAZAR(b, c)",
            "  actual <- a",
            "  MIENTRAS actual != NADA HACER",
            "    ESCRIBIR VALOR(actual)",
            "    actual <- SIGUIENTE(actual)",
            "  FIN MIENTRAS",
            "FIN"
          ],
          explanation: "Se avanza con SIGUIENTE hasta llegar a NADA. El error típico es no avanzar y mostrar siempre el primero.",
          concept: "recorrer-enlazada",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "mientras-bucle", "comparaciones"]
        }
      ]
    }
  ]
};
