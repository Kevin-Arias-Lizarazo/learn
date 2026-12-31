import type { Topic } from "@learn/shared";

/** Elegir la estructura */
export const elegir: Topic = {
  id: "estr-elegir",
  title: "Elegir la estructura",
  description: "Mirar el problema y decidir dónde guardar los datos.",
  lessons: [
    {
      id: "estr-elegir-1",
      title: "La tabla de costos",
      summary: "Cada estructura tiene algo que hace barato y algo que hace caro.",
      cards: [
        {
          title: "Llegar por posición",
          text: "Vector y lista: O(1) para leer una posición, O(n) para insertar al principio o para buscar un valor sin orden.",
          visual: "vector-access",
          teaches: ["comparar-estructuras"]
        },
        {
          title: "Las puntas y las claves",
          text: "Pila y cola: O(1) en sus puntas. Mapa y conjunto: O(1) en promedio para buscar por clave. Árbol de búsqueda parejo: O(log n).",
          visual: "map-lookup",
          teaches: ["comparar-estructuras"]
        },
        {
          title: "Con números",
          text: "Con un millón de datos: una lista sin orden puede mirar un millón; un árbol parejo, unos veinte; un mapa, uno o dos.",
          code: [
            "INICIO",
            "  n <- 1000000",
            "  pasos <- 0",
            "  MIENTRAS n > 1 HACER",
            "    n <- n DIV 2",
            "    pasos <- pasos + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR pasos",
            "FIN"
          ],
          output: ["19"],
          teaches: ["comparar-estructuras"]
        }
      ],
      soundscape: "engine",
      difficulty: 196,
      exercises: [
        {
          kind: "mc",
          id: "estr-elegir-1-e1",
          prompt: "¿Cuál busca un dato por su nombre con menos trabajo, en promedio?",
          options: ["Un mapa", "Una lista sin orden", "Una lista enlazada", "Una cola"],
          correctIndex: 0,
          explanation: "Calcula el lugar con la clave. El error típico es elegir una lista porque es la más conocida.",
          concept: "comparar-estructuras",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-elegir-1-e2",
          prompt: "¿Qué le cuesta mucho a una lista y poco a una lista enlazada, estando ya en el lugar?",
          options: [
            "Leer la posición 500",
            "Contar cuántos hay",
            "Insertar ahí un valor",
            "Mostrar todos los valores"
          ],
          correctIndex: 2,
          explanation: "La lista corre valores y la enlazada cambia dos flechas. El error típico es olvidar la condición: hay que estar parado en ese lugar.",
          concept: "comparar-estructuras",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-elegir-1-e3",
          prompt: "En un árbol parejo con 64 nodos, ¿cuántas veces se puede partir a la mitad hasta quedar en 1?",
          code: [
            "INICIO",
            "  n <- 64",
            "  veces <- 0",
            "  MIENTRAS n > 1 HACER",
            "    n <- n / 2",
            "    veces <- veces + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR veces",
            "FIN"
          ],
          acceptedOutputs: ["6"],
          explanation: "64, 32, 16, 8, 4, 2, 1: seis mitades. El error típico es contar los siete números en vez de los pasos.",
          concept: "comparar-estructuras",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "mientras-bucle",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "estr-elegir-2",
      title: "Pistas en el enunciado",
      summary: "Ciertas palabras señalan una estructura.",
      cards: [
        {
          title: "Palabras que ayudan",
          text: "\"El último\", \"deshacer\", \"volver\": pila. \"En orden de llegada\", \"turno\": cola. \"Por nombre\", \"por código\": mapa.",
          visual: "structure-choice",
          teaches: ["pistas-estructura"]
        },
        {
          title: "Más palabras",
          text: "\"Sin repetir\", \"distintos\", \"¿está?\": conjunto. \"Adentro de\", \"depende de\": árbol. \"Conectado con\", \"ruta\": grafo.",
          teaches: ["pistas-estructura"]
        },
        {
          title: "Pista no es prueba",
          text: "Una palabra orienta, pero decide lo que más se repite. \"Clientes por orden de llegada\" puede necesitar una cola y además un mapa.",
          teaches: ["pistas-estructura"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 197,
      exercises: [
        {
          kind: "mc",
          id: "estr-elegir-2-e1",
          prompt: "\"Dado un código de barras, mostrar el producto.\" ¿Qué estructura señala?",
          options: ["Una pila", "Un conjunto", "Una cola", "Un mapa"],
          correctIndex: 3,
          explanation: "Hay una clave, el código, que lleva a un dato. El error típico es elegir conjunto, que diría si existe pero no cuál es.",
          concept: "pistas-estructura",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-elegir-2-e2",
          prompt: "\"Mostrar cuántas palabras distintas tiene un libro.\" ¿Qué estructura señala?",
          options: ["Una cola", "Un conjunto", "Un árbol", "Una pila"],
          correctIndex: 1,
          explanation: "Importa cada palabra una sola vez. El error típico es usar una lista y contar también las repetidas.",
          concept: "pistas-estructura",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-elegir-2-e3",
          prompt: "\"Sugerir un recorrido con pocas paradas entre dos estaciones.\" ¿Qué estructura señala?",
          options: ["Una pila", "Un conjunto", "Un grafo", "Un vector"],
          correctIndex: 2,
          explanation: "Son estaciones conectadas entre sí. El error típico es pensarlo como una lista: las líneas se cruzan.",
          concept: "pistas-estructura",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "estr-elegir-2-e4",
          prompt: "\"Avisar cuando una patente ya entró.\" Completá con la estructura:",
          codeTemplate: [
            "INICIO",
            "  adentro <- ___",
            "  AGREGAR(adentro, \"XY99\")",
            "  AGREGAR(adentro, \"XY99\")",
            "  ESCRIBIR LONGITUD(adentro)",
            "FIN"
          ],
          blanks: [
            {
              options: ["CONJUNTO()", "[]", "PILA()"],
              correctIndex: 0
            }
          ],
          explanation: "Con un conjunto, la misma patente cuenta una vez. El error típico es usar una lista y registrar dos autos.",
          concept: "pistas-estructura",
          requires: [
            "agregar-dato",
            "pila",
            "conjunto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "longitud-lista"
          ]
        }
      ]
    },
    {
      id: "estr-elegir-3",
      title: "Combinar estructuras",
      summary: "Un problema real suele usar varias estructuras a la vez.",
      cards: [
        {
          title: "Una de cada una",
          text: "Una app de comidas: mapa de platos por nombre, cola de pedidos y lista de platos en cada pedido. Cada parte, su estructura.",
          visual: "problem-breakdown",
          teaches: ["combinar-estructuras"]
        },
        {
          title: "Un mapa con listas",
          text: "El valor de una clave puede ser una lista. OBTENER da esa misma lista, no una copia: lo que le agregás queda guardado en el mapa.",
          code: [
            "INICIO",
            "  mesas <- MAPA()",
            "  PONER(mesas, 4, [])",
            "  AGREGAR(OBTENER(mesas, 4), \"sopa\")",
            "  AGREGAR(OBTENER(mesas, 4), \"pan\")",
            "  ESCRIBIR LONGITUD(OBTENER(mesas, 4))",
            "FIN"
          ],
          output: ["2"],
          teaches: ["combinar-estructuras"]
        },
        {
          title: "El mismo dato, dos veces",
          text: "Una cola para el orden y un conjunto para saber si alguien ya está en ella. Hay que cambiar las dos juntas o se contradicen.",
          teaches: ["combinar-estructuras"]
        }
      ],
      soundscape: "network",
      difficulty: 198,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-elegir-3-e1",
          prompt: "Cada grupo tiene su lista. ¿Qué muestra?",
          code: [
            "INICIO",
            "  grupos <- MAPA()",
            "  PONER(grupos, \"rojo\", [\"Ana\"])",
            "  PONER(grupos, \"azul\", [\"Leo\", \"Sol\"])",
            "  AGREGAR(OBTENER(grupos, \"rojo\"), \"Teo\")",
            "  r <- OBTENER(grupos, \"rojo\")",
            "  ESCRIBIR r[2], LONGITUD(r)",
            "FIN"
          ],
          acceptedOutputs: ["Teo2"],
          explanation: "Teo entra segundo en la lista de rojo, y azul no cambia. El error típico es creer que se agrega un grupo nuevo.",
          concept: "combinar-estructuras",
          requires: [
            "agregar-dato",
            "mapa",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista"
          ]
        },
        {
          kind: "mc",
          id: "estr-elegir-3-e2",
          prompt: "Una fila virtual no debe anotar dos veces a la misma persona. ¿Qué combinás?",
          options: [
            "Una cola y un conjunto",
            "Dos pilas",
            "Un árbol y una pila",
            "Dos colas iguales"
          ],
          correctIndex: 0,
          explanation: "La cola guarda el orden y el conjunto dice quién ya está. El error típico es recorrer la cola entera en cada pregunta.",
          concept: "combinar-estructuras",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-elegir-3-e3",
          prompt: "Al atender a alguien lo sacás de la cola, pero no del conjunto. ¿Qué problema aparece?",
          options: [
            "Se atiende dos veces a la misma persona",
            "No va a poder volver a anotarse",
            "La cola queda en otro orden",
            "Desaparecen los que seguían"
          ],
          correctIndex: 1,
          explanation: "El conjunto sigue diciendo que está en la fila. El error típico es actualizar una estructura y olvidar la otra.",
          concept: "combinar-estructuras",
          requires: []
        }
      ]
    },
    {
      id: "estr-elegir-4",
      title: "Errores al elegir",
      summary: "Elegir por costumbre sale caro cuando los datos crecen.",
      cards: [
        {
          title: "Todo en una lista",
          text: "Con veinte datos cualquier cosa anda. Con un millón, buscar en una lista sin orden se nota en cada clic.",
          visual: "growth-curves",
          teaches: ["errores-estructura"]
        },
        {
          title: "Lo contrario también",
          text: "Un grafo para guardar los días de la semana complica sin ganar nada. Si los datos son pocos y simples, una lista alcanza.",
          teaches: ["errores-estructura"]
        },
        {
          title: "Medir lo que se repite",
          text: "Contá qué operación se hace más. Si es \"¿está?\" dentro de un bucle, una lista convierte O(n) en O(n²).",
          teaches: ["errores-estructura"]
        }
      ],
      soundscape: "terminal",
      difficulty: 199,
      exercises: [
        {
          kind: "mc",
          id: "estr-elegir-4-e1",
          prompt: "Un programa anda bien con 50 clientes y se vuelve lentísimo con 500.000. ¿Qué mirarías primero?",
          options: [
            "Cuántas líneas de código tiene en total",
            "Qué tan nueva es la computadora que lo usa",
            "Cuánto tarda en abrirse con 50 clientes",
            "Qué operación se repite y cuánto cuesta"
          ],
          correctIndex: 3,
          explanation: "Lo que se repite por cada cliente crece con los datos. El error típico es culpar a la máquina, cuando con 50 clientes anda bien.",
          concept: "errores-estructura",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-elegir-4-e2",
          prompt: "Hay que guardar los siete días de la semana. ¿Qué alcanza?",
          options: [
            "Una lista o un vector",
            "Un grafo con sus conexiones",
            "Un árbol de búsqueda",
            "Una cola con prioridad"
          ],
          correctIndex: 0,
          explanation: "Son pocos, fijos y tienen orden. El error típico es elegir algo complejo porque parece más profesional.",
          concept: "errores-estructura",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-elegir-4-e3",
          prompt: "Por cada dato nuevo se recorre una lista de 4. ¿Cuántas miradas hay en total?",
          code: [
            "INICIO",
            "  nuevos <- 3",
            "  guardados <- 4",
            "  miradas <- 0",
            "  PARA i <- 1 HASTA nuevos HACER",
            "    PARA j <- 1 HASTA guardados HACER",
            "      miradas <- miradas + 1",
            "    FIN PARA",
            "  FIN PARA",
            "  ESCRIBIR miradas",
            "FIN"
          ],
          acceptedOutputs: ["12"],
          explanation: "Son 4 miradas por cada uno de los 3 nuevos. El error típico es sumar 3 y 4: los bucles, uno adentro de otro, multiplican.",
          concept: "errores-estructura",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "estr-elegir-5",
      title: "Diseñar una biblioteca",
      summary: "Se parte el problema y se elige una estructura para cada parte.",
      cards: [
        {
          title: "Leer el pedido",
          text: "\"Buscar un libro por código, saber si está prestado y respetar la lista de espera.\" Son tres necesidades distintas.",
          visual: "problem-breakdown",
          teaches: ["disenar-estructura"]
        },
        {
          title: "Una para cada una",
          text: "Buscar por código: mapa. ¿Está prestado?: conjunto. Lista de espera: cola. No hace falta que una resuelva todo.",
          teaches: ["disenar-estructura"]
        },
        {
          title: "Juntas",
          text: "Se devuelve el libro y pasa al primero de la espera. Cada estructura hace su parte.",
          code: [
            "INICIO",
            "  prestados <- CONJUNTO()",
            "  AGREGAR(prestados, \"L7\")",
            "  espera <- COLA()",
            "  ENCOLAR(espera, \"Ana\")",
            "  ENCOLAR(espera, \"Leo\")",
            "  BORRAR(prestados, \"L7\")",
            "  SI LONGITUD(espera) > 0 ENTONCES",
            "    ESCRIBIR \"avisar a \", DESENCOLAR(espera)",
            "    AGREGAR(prestados, \"L7\")",
            "  FIN SI",
            "  ESCRIBIR TIENE(prestados, \"L7\")",
            "FIN"
          ],
          output: ["avisar a Ana", "verdadero"],
          teaches: ["disenar-estructura"]
        }
      ],
      soundscape: "orbit",
      difficulty: 200,
      exercises: [
        {
          kind: "mc",
          id: "estr-elegir-5-e1",
          prompt: "En la biblioteca quieren mostrar los últimos cinco libros que miraste, del más nuevo al más viejo. ¿Qué ayuda?",
          options: ["Una cola", "Un conjunto", "Una pila", "Un árbol"],
          correctIndex: 2,
          explanation: "Se muestran empezando por el último. El error típico es usar una cola, que empezaría por el más viejo.",
          concept: "disenar-estructura",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-elegir-5-e2",
          prompt: "Las categorías tienen subcategorías: Arte, Música, Jazz. ¿Qué forma tienen esos datos?",
          options: ["Una cola", "Un conjunto", "Una pila", "Un árbol"],
          correctIndex: 3,
          explanation: "Cada categoría contiene a otras. El error típico es guardarlas en una lista y perder cuál está adentro de cuál.",
          concept: "disenar-estructura",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-elegir-5-e3",
          prompt: "El código lleva al título. ¿Qué muestra?",
          code: [
            "INICIO",
            "  libros <- MAPA()",
            "  PONER(libros, \"L1\", \"Rayuela\")",
            "  PONER(libros, \"L2\", \"Ficciones\")",
            "  pedido <- \"L2\"",
            "  SI TIENE(libros, pedido) ENTONCES",
            "    ESCRIBIR OBTENER(libros, pedido)",
            "  SI NO",
            "    ESCRIBIR \"no está\"",
            "  FIN SI",
            "FIN"
          ],
          acceptedOutputs: ["Ficciones"],
          explanation: "El pedido es L2 y esa clave existe. El error típico es responder el primer libro cargado.",
          concept: "disenar-estructura",
          requires: [
            "mapa",
            "clave-ausente",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si"
          ]
        },
        {
          kind: "order_steps",
          id: "estr-elegir-5-e4",
          prompt: "Mia se anota antes que Leo. Ordená para avisarle a quien le toca y contar los que siguen esperando:",
          steps: [
            "INICIO",
            "espera <- COLA()",
            "ENCOLAR(espera, \"Mia\")",
            "ENCOLAR(espera, \"Leo\")",
            "ESCRIBIR DESENCOLAR(espera), \" y queda \", LONGITUD(espera)",
            "FIN"
          ],
          explanation: "Primero se anotan las dos personas en su orden y después sale la primera. El error típico es avisar antes de que se anote Leo y contar cero.",
          concept: "disenar-estructura",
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
          id: "estr-elegir-5-e5",
          prompt: "Leé cuántos pedidos hay y después cada cliente. Atendé en orden, pero a cada cliente una sola vez. Mostrá a quién atendés.",
          mustUse: ["COLA", "CONJUNTO"],
          tests: [
            { inputs: ["4", "Ana", "Leo", "Ana", "Eva"], output: ["Ana", "Leo", "Eva"] },
            { inputs: ["2", "Leo", "Leo"], output: ["Leo"] }
          ],
          solution: [
            "INICIO",
            "  fila <- COLA()",
            "  vistos <- CONJUNTO()",
            "  LEER cantidad",
            "  PARA i <- 1 HASTA cantidad HACER",
            "    LEER nombre",
            "    SI NO TIENE(vistos, nombre) ENTONCES",
            "      AGREGAR(vistos, nombre)",
            "      ENCOLAR(fila, nombre)",
            "    FIN SI",
            "  FIN PARA",
            "  MIENTRAS NO VACIA(fila) HACER",
            "    ESCRIBIR DESENCOLAR(fila)",
            "  FIN MIENTRAS",
            "FIN"
          ],
          explanation: "El conjunto recuerda a quién ya anotaste, y la cola cuida el orden. El error típico es usar solo el conjunto, que no promete ningún orden.",
          concept: "combinar-estructuras",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "mientras-bucle", "para-bucle", "operadores-logicos"]
        }
      ]
    }
  ]
};
