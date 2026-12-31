import type { Topic } from "@learn/shared";

/** Árboles y grafos */
export const arboles: Topic = {
  id: "estr-arboles",
  title: "Árboles y grafos",
  description: "Datos que se ramifican o se conectan entre sí.",
  lessons: [
    {
      id: "estr-arboles-1",
      title: "Ramas",
      summary: "En un árbol, cada nodo puede tener varios debajo.",
      cards: [
        {
          title: "Carpetas",
          text: "Una carpeta tiene carpetas adentro, y esas, otras. No es una fila: se abre en ramas. Eso es un árbol.",
          visual: "nested-subsystems",
          teaches: ["arbol"]
        },
        {
          title: "Los nombres",
          text: "El de arriba es la raíz. Los que cuelgan de un nodo son sus hijos. Un nodo sin hijos es una hoja.",
          teaches: ["arbol"]
        },
        {
          title: "Con dos ramas",
          text: "RAMA(valor, izquierda, derecha) crea un nodo con hasta dos hijos. Si falta uno se pone NADA. IZQUIERDA y DERECHA llevan a cada hijo.",
          code: [
            "INICIO",
            "  t <- RAMA(8, RAMA(4, NADA, NADA), NADA)",
            "  ESCRIBIR VALOR(t)",
            "  ESCRIBIR VALOR(IZQUIERDA(t))",
            "  ESCRIBIR DERECHA(t) == NADA",
            "FIN"
          ],
          output: ["8", "4", "verdadero"],
          teaches: ["arbol"]
        }
      ],
      soundscape: "network",
      difficulty: 191,
      exercises: [
        {
          kind: "mc",
          id: "estr-arboles-1-e1",
          prompt: "En el organigrama de una empresa, ¿qué sería la raíz?",
          options: [
            "Un empleado sin gente a cargo",
            "El área con más personas",
            "La última persona que entró",
            "La dirección general"
          ],
          correctIndex: 3,
          explanation: "Es el nodo de arriba, del que cuelga todo. El error típico es elegir una hoja, que no tiene a nadie debajo.",
          concept: "arbol",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-arboles-1-e2",
          prompt: "Una familia de carpetas. ¿Qué muestra?",
          code: [
            "INICIO",
            "  fotos <- RAMA(\"fotos\", NADA, NADA)",
            "  musica <- RAMA(\"música\", NADA, NADA)",
            "  inicio <- RAMA(\"inicio\", fotos, musica)",
            "  ESCRIBIR VALOR(DERECHA(inicio))",
            "FIN"
          ],
          acceptedOutputs: ["música"],
          explanation: "El tercer dato es la rama derecha. El error típico es confundir los lados y responder fotos.",
          concept: "arbol",
          requires: [
            "nodo",
            "enlace",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-arboles-1-e3",
          prompt: "Completá para llegar al 2, que está dos niveles abajo:",
          codeTemplate: [
            "INICIO",
            "  t <- RAMA(8, RAMA(4, RAMA(2, NADA, NADA), NADA), NADA)",
            "  ESCRIBIR VALOR(___)",
            "FIN"
          ],
          blanks: [
            {
              options: ["IZQUIERDA(IZQUIERDA(t))", "IZQUIERDA(t)", "DERECHA(IZQUIERDA(t))"],
              correctIndex: 0
            }
          ],
          explanation: "Se baja dos veces por la izquierda. El error típico es bajar una sola vez y quedarse en el 4.",
          concept: "arbol",
          requires: [
            "nodo",
            "enlace",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        }
      ]
    },
    {
      id: "estr-arboles-2",
      title: "Árbol de búsqueda",
      summary: "Menores a la izquierda, mayores a la derecha.",
      cards: [
        {
          title: "Una regla para cada nodo",
          text: "Todo lo que cuelga a la izquierda es menor, y lo de la derecha, mayor. En cada nodo sabés para qué lado ir.",
          visual: "tree-search",
          teaches: ["arbol-busqueda"]
        },
        {
          title: "Buscar bajando",
          text: "Se compara y se baja por un solo lado. Acá se busca el 5: del 8 al 4, y del 4 a NADA. No está. Si un nodo lo tuviera, se pararía ahí.",
          code: [
            "INICIO",
            "  t <- RAMA(8, RAMA(4, NADA, NADA), RAMA(12, NADA, NADA))",
            "  n <- t",
            "  MIENTRAS n != NADA HACER",
            "    ESCRIBIR VALOR(n)",
            "    SI VALOR(n) > 5 ENTONCES",
            "      n <- IZQUIERDA(n)",
            "    SI NO",
            "      n <- DERECHA(n)",
            "    FIN SI",
            "  FIN MIENTRAS",
            "FIN"
          ],
          output: ["8", "4"],
          teaches: ["arbol-busqueda"]
        },
        {
          title: "Si está parejo, vuela",
          text: "Un valor nuevo se cuelga donde la búsqueda llega a NADA. Con ramas parejas, cada paso descarta cerca de la mitad: O(log n). Si todo cuelga de un solo lado, parece una lista enlazada: O(n).",
          visual: "growth-curves",
          teaches: ["arbol-busqueda"]
        }
      ],
      soundscape: "engine",
      difficulty: 192,
      exercises: [
        {
          kind: "mc",
          id: "estr-arboles-2-e1",
          prompt: "La raíz es 50 y buscás el 70. ¿Por dónde seguís?",
          options: [
            "Por la derecha",
            "Por la izquierda",
            "Por los dos lados",
            "Volvés a la raíz"
          ],
          correctIndex: 0,
          explanation: "70 es mayor que 50. El error típico es mirar los dos lados, que es perder la ventaja del orden.",
          concept: "arbol-busqueda",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-arboles-2-e2",
          prompt: "Agregás 1, 2, 3, 4 y 5 en ese orden, sin emparejar el árbol. ¿Qué forma queda?",
          options: [
            "Un árbol con el 3 en la raíz",
            "Una fila hacia la izquierda",
            "Una fila hacia la derecha",
            "Dos ramas iguales"
          ],
          correctIndex: 2,
          explanation: "Cada uno es mayor que el anterior y cuelga a su derecha. El error típico es creer que el árbol se acomoda solo.",
          concept: "arbol-busqueda",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-arboles-2-e3",
          prompt: "Se baja siempre por la izquierda. ¿Qué valor se encuentra?",
          code: [
            "INICIO",
            "  t <- RAMA(20, RAMA(9, RAMA(3, NADA, NADA), NADA), RAMA(35, NADA, NADA))",
            "  n <- t",
            "  MIENTRAS IZQUIERDA(n) != NADA HACER",
            "    n <- IZQUIERDA(n)",
            "  FIN MIENTRAS",
            "  ESCRIBIR VALOR(n)",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation: "Siempre a la izquierda se llega al menor. El error típico es detenerse en el 9, que todavía tiene un hijo menor.",
          concept: "arbol-busqueda",
          requires: [
            "nodo",
            "enlace",
            "arbol",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "mientras-bucle",
            "comparaciones"
          ]
        }
      ]
    },
    {
      id: "estr-arboles-3",
      title: "Recorrer un árbol",
      summary: "Una función que se llama a sí misma visita todas las ramas.",
      cards: [
        {
          title: "Un árbol tiene árboles",
          text: "Cada rama es un árbol más chico. Por eso la recursión encaja: resolvés una rama con la misma función.",
          visual: "recursion-stack",
          teaches: ["recorrer-arbol"]
        },
        {
          title: "Caso base: NADA",
          text: "Si no hay nodo, no hay nada que hacer. Si hay, se suman la rama izquierda, la derecha y el valor propio.",
          code: [
            "FUNCION sumar(n)",
            "  SI n == NADA ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR VALOR(n) + sumar(IZQUIERDA(n)) + sumar(DERECHA(n))",
            "FIN FUNCION",
            "INICIO",
            "  t <- RAMA(8, RAMA(4, NADA, NADA), RAMA(12, NADA, NADA))",
            "  ESCRIBIR sumar(t)",
            "FIN"
          ],
          output: ["24"],
          teaches: ["recorrer-arbol"]
        },
        {
          title: "En orden",
          text: "Si visitás izquierda, nodo y derecha en un árbol de búsqueda, los valores salen de menor a mayor. Sin ordenar nada.",
          teaches: ["recorrer-arbol"]
        }
      ],
      soundscape: "machine",
      difficulty: 193,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-arboles-3-e1",
          prompt: "La función cuenta cuántos niveles se baja por la izquierda. ¿Qué muestra?",
          code: [
            "FUNCION niveles(n)",
            "  SI n == NADA ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR 1 + niveles(IZQUIERDA(n))",
            "FIN FUNCION",
            "INICIO",
            "  t <- RAMA(9, RAMA(5, RAMA(2, NADA, NADA), NADA), RAMA(11, NADA, NADA))",
            "  ESCRIBIR niveles(t)",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation: "Pasa por 9, 5 y 2, y ahí se termina. El error típico es contar también el 11, que está en la otra rama.",
          concept: "recorrer-arbol",
          requires: [
            "enlace",
            "arbol",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "comparaciones",
            "expresiones-aritmeticas",
            "recursion"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-arboles-3-e2",
          prompt: "Completá el caso base para contar nodos:",
          codeTemplate: [
            "FUNCION contar(n)",
            "  SI ___ ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR 1 + contar(IZQUIERDA(n)) + contar(DERECHA(n))",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR contar(RAMA(1, RAMA(2, NADA, NADA), NADA))",
            "FIN"
          ],
          blanks: [
            {
              options: ["VALOR(n) == 0", "n != NADA", "n == NADA"],
              correctIndex: 2
            }
          ],
          explanation: "Cuando no hay nodo, hay 0 para contar. El error típico es preguntar por el valor de un nodo que no existe.",
          concept: "recorrer-arbol",
          requires: [
            "nodo",
            "enlace",
            "arbol",
            "estructura-algoritmo",
            "escribir-salida",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "comparaciones",
            "expresiones-aritmeticas",
            "recursion"
          ]
        },
        {
          kind: "mc",
          id: "estr-arboles-3-e3",
          prompt: "En un árbol de búsqueda visitás izquierda, nodo, derecha. ¿Cómo salen los valores?",
          options: [
            "De mayor a menor",
            "En el orden en que se agregaron",
            "Primero todas las hojas",
            "De menor a mayor"
          ],
          correctIndex: 3,
          explanation: "Lo menor está siempre a la izquierda. El error típico es creer que hace falta ordenarlos después.",
          concept: "recorrer-arbol",
          requires: []
        }
      ]
    },
    {
      id: "estr-arboles-4",
      title: "Grafos: todo conectado",
      summary: "Un grafo une cosas con cualquier otra, sin un arriba ni un abajo.",
      cards: [
        {
          title: "Un mapa de calles",
          text: "De una esquina salen calles a otras, y se puede volver. No hay raíz ni hijos: hay conexiones. Eso es un grafo.",
          visual: "graph-walk",
          teaches: ["grafo", "recorrer-grafo"]
        },
        {
          title: "Guardar los vecinos",
          text: "Una forma cómoda es un mapa: la clave es el lugar y el valor, la lista de sus vecinos.",
          code: [
            "INICIO",
            "  calles <- MAPA()",
            "  PONER(calles, \"casa\", [\"plaza\", \"club\"])",
            "  PONER(calles, \"plaza\", [\"casa\", \"escuela\"])",
            "  v <- OBTENER(calles, \"casa\")",
            "  ESCRIBIR LONGITUD(v)",
            "FIN"
          ],
          output: ["2"],
          teaches: ["grafo"]
        },
        {
          title: "Con sentido o sin él",
          text: "Una calle doble mano va y vuelve. Una de una mano, no: si A lleva a B, B puede no llevar a A. \"Seguir\" en una red es así.",
          teaches: ["grafo"]
        }
      ],
      soundscape: "network",
      difficulty: 194,
      exercises: [
        {
          kind: "mc",
          id: "estr-arboles-4-e1",
          prompt: "¿Qué se guarda mejor en un grafo que en un árbol?",
          options: [
            "Las carpetas de un disco",
            "Quién es amigo de quién",
            "El organigrama de una empresa",
            "Los capítulos y secciones de un libro"
          ],
          correctIndex: 1,
          explanation: "Las amistades cruzan para cualquier lado y no hay un principio. El error típico es forzar una raíz donde no la hay.",
          concept: "grafo",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-arboles-4-e2",
          prompt: "¿Cuántos vuelos directos salen de Lima?",
          code: [
            "INICIO",
            "  vuelos <- MAPA()",
            "  PONER(vuelos, \"Lima\", [\"Quito\", \"Bogotá\", \"La Paz\"])",
            "  PONER(vuelos, \"Quito\", [\"Lima\"])",
            "  ESCRIBIR LONGITUD(OBTENER(vuelos, \"Lima\"))",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation: "Son los vecinos de Lima. El error típico es sumar también el que sale de Quito.",
          concept: "grafo",
          requires: [
            "mapa",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "longitud-lista"
          ]
        },
        {
          kind: "mc",
          id: "estr-arboles-4-e3",
          prompt: "En una red, Ana sigue a Leo, pero Leo no sigue a Ana. ¿Cómo es esa conexión?",
          options: [
            "Va para los dos lados",
            "No es una conexión",
            "Tiene un solo sentido",
            "Es un árbol de dos niveles"
          ],
          correctIndex: 2,
          explanation: "Va de Ana a Leo y no vuelve. El error típico es suponer que toda conexión vale en las dos direcciones.",
          concept: "grafo",
          requires: []
        }
      ]
    },
    {
      id: "estr-arboles-5",
      title: "Recorrer por cercanía",
      summary: "Una cola y un conjunto de vistos recorren un grafo sin dar vueltas.",
      cards: [
        {
          title: "Primero los de cerca",
          text: "Se visitan los vecinos, después los vecinos de ellos. Así, a cada lugar se llega con la menor cantidad de pasos.",
          visual: "graph-walk",
          teaches: ["recorrer-grafo"]
        },
        {
          title: "Cola y vistos",
          text: "La cola guarda a quién visitar. El conjunto evita volver: sin él, casa y plaza se mandarían una a la otra para siempre.",
          code: [
            "INICIO",
            "  g <- MAPA()",
            "  PONER(g, \"casa\", [\"plaza\"])",
            "  PONER(g, \"plaza\", [\"casa\", \"río\"])",
            "  PONER(g, \"río\", [\"plaza\"])",
            "  q <- COLA()",
            "  vistos <- CONJUNTO()",
            "  ENCOLAR(q, \"casa\")",
            "  AGREGAR(vistos, \"casa\")",
            "  MIENTRAS NO VACIA(q) HACER",
            "    x <- DESENCOLAR(q)",
            "    ESCRIBIR x",
            "    v <- OBTENER(g, x)",
            "    PARA i <- 1 HASTA LONGITUD(v) HACER",
            "      SI TIENE(vistos, v[i]) == falso ENTONCES",
            "        AGREGAR(vistos, v[i])",
            "        ENCOLAR(q, v[i])",
            "      FIN SI",
            "    FIN PARA",
            "  FIN MIENTRAS",
            "FIN"
          ],
          output: ["casa", "plaza", "río"],
          teaches: ["recorrer-grafo"]
        },
        {
          title: "Las piezas se combinan",
          text: "Mapa, lista, cola y conjunto, cada uno en su papel. Así se calculan rutas con menos paradas y amigos de amigos.",
          teaches: ["recorrer-grafo"]
        }
      ],
      soundscape: "orbit",
      difficulty: 195,
      exercises: [
        {
          kind: "mc",
          id: "estr-arboles-5-e1",
          prompt: "¿Para qué sirve el conjunto de vistos?",
          options: [
            "Para no visitar dos veces lo mismo",
            "Para guardar el orden de visita",
            "Para elegir el camino más corto",
            "Para saber cuántas conexiones hay"
          ],
          correctIndex: 0,
          explanation: "En un grafo se puede volver al punto de partida. El error típico es olvidarlo y dar vueltas sin fin.",
          concept: "recorrer-grafo",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-arboles-5-e2",
          prompt: "¿Por qué una cola y no una pila, si querés visitar primero lo más cercano?",
          options: [
            "Porque la cola no admite repetidos",
            "Porque salen antes los que entraron antes",
            "Porque la pila no guarda textos",
            "Porque la cola ordena por distancia"
          ],
          correctIndex: 1,
          explanation: "Los vecinos directos entran primero, así que salen primero. El error típico es creer que la cola calcula distancias.",
          concept: "recorrer-grafo",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-arboles-5-e3",
          prompt: "Ana conoce a Beto y a Caro; Beto conoce a Dani. Desde Ana, ¿a quién se visita último?",
          options: ["A Beto", "A Caro", "A Ana, otra vez", "A Dani"],
          correctIndex: 3,
          explanation: "Está a dos pasos y los otros a uno. El error típico es seguir por Beto hasta el fondo antes de visitar a Caro.",
          concept: "recorrer-grafo",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "estr-arboles-5-e4",
          prompt: "Completá para sacar de la cola al que más tiempo lleva esperando:",
          codeTemplate: [
            "INICIO",
            "  pendientes <- COLA()",
            "  ENCOLAR(pendientes, \"norte\")",
            "  ENCOLAR(pendientes, \"sur\")",
            "  lugar <- ___",
            "  ESCRIBIR lugar, LONGITUD(pendientes)",
            "FIN"
          ],
          blanks: [
            {
              options: ["FRENTE(pendientes)", "DESENCOLAR(pendientes)", "\"sur\""],
              correctIndex: 1
            }
          ],
          explanation: "Se saca de la cola para visitarlo. El error típico es solo mirarlo: quedaría pendiente y se visitaría otra vez.",
          concept: "recorrer-grafo",
          requires: [
            "cola",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "longitud-lista"
          ]
        },
        {
          kind: "write_code",
          id: "estr-arboles-5-e5",
          prompt: "El mapa dice con quién se conecta cada lugar. Leé un lugar y mostrá sus vecinos, uno por línea.",
          starter: [
            "INICIO",
            "  mapa <- MAPA()",
            "  PONER(mapa, \"casa\", [\"plaza\", \"río\"])",
            "  PONER(mapa, \"plaza\", [\"casa\"])",
            "  PONER(mapa, \"río\", [\"casa\"])",
            "FIN"
          ],
          mustUse: ["PARA"],
          tests: [
            { inputs: ["casa"], output: ["plaza", "río"] },
            { inputs: ["río"], output: ["casa"] }
          ],
          solution: [
            "INICIO",
            "  mapa <- MAPA()",
            "  PONER(mapa, \"casa\", [\"plaza\", \"río\"])",
            "  PONER(mapa, \"plaza\", [\"casa\"])",
            "  PONER(mapa, \"río\", [\"casa\"])",
            "  LEER lugar",
            "  vecinos <- OBTENER(mapa, lugar)",
            "  PARA i <- 1 HASTA LONGITUD(vecinos) HACER",
            "    ESCRIBIR vecinos[i]",
            "  FIN PARA",
            "FIN"
          ],
          explanation: "OBTENER devuelve la lista de vecinos, y después se recorre. El error típico es escribir \"lugar\" entre comillas y buscar esa palabra.",
          concept: "recorrer-grafo",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "para-bucle", "listas", "posicion-lista", "longitud-lista"]
        }
      ]
    }
  ]
};
