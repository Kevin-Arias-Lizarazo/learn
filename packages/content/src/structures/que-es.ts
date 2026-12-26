import type { Topic } from "@learn/shared";

/** Qué es una estructura */
export const queEs: Topic = {
  id: "estr-que-es",
  title: "Qué es una estructura",
  description: "Por qué importa dónde guardás los datos.",
  lessons: [
    {
      id: "estr-que-es-1",
      title: "Ordenar para encontrar",
      summary: "Una estructura de datos es una forma de organizar datos para poder usarlos.",
      cards: [
        {
          title: "Los mismos libros",
          text: "Cien libros en una caja y cien libros en estantes son los mismos libros. Cambia lo fácil que es encontrar uno.",
          visual: "list-boxes",
          teaches: ["estructura-datos"]
        },
        {
          title: "Con los datos pasa igual",
          text: "Una estructura de datos es una forma de guardar datos y de trabajar con ellos. La lista que ya conocés es una.",
          teaches: ["estructura-datos"]
        },
        {
          title: "No hay una sola",
          text: "Vas a ver varias: unas son rápidas para buscar, otras para agregar, otras cuidan un orden. Ninguna es la mejor en todo.",
          teaches: ["estructura-datos"]
        }
      ],
      soundscape: "memory",
      difficulty: 251,
      exercises: [
        {
          kind: "mc",
          id: "estr-que-es-1-e1",
          prompt: "Una cocina guarda las especias en frascos con etiqueta, por orden alfabético. ¿Qué gana?",
          options: [
            "Tiene más especias que antes",
            "Encuentra cada especia más rápido",
            "Las especias duran más tiempo",
            "Gasta menos especias al cocinar"
          ],
          correctIndex: 1,
          explanation: "Organizar no cambia lo que hay, cambia lo que cuesta encontrarlo. El error típico es pensar que ordenar agrega datos.",
          concept: "estructura-datos",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-que-es-1-e2",
          prompt: "¿Qué describe mejor a una estructura de datos?",
          options: [
            "Un programa que calcula resultados",
            "Una pantalla que muestra los datos",
            "La cantidad de datos que hay",
            "Una forma de guardar datos y trabajar con ellos"
          ],
          correctIndex: 3,
          explanation: "Dice cómo se guardan y qué se puede hacer con ellos. El error típico es confundirla con el programa que la usa.",
          concept: "estructura-datos",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-que-es-1-e3",
          prompt: "Una lista es una estructura que ya usaste. ¿Qué muestra este programa?",
          code: [
            "INICIO",
            "  estantes <- [12, 30, 8]",
            "  ESCRIBIR LONGITUD(estantes), \" estantes, el último con \", estantes[3]",
            "FIN"
          ],
          acceptedOutputs: ["3 estantes, el último con 8"],
          explanation: "Hay tres posiciones y en la tercera está el 8. El error típico es confundir cuántos hay con el valor del último.",
          concept: "estructura-datos",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista"
          ]
        }
      ]
    },
    {
      id: "estr-que-es-2",
      title: "Cuatro cosas que se hacen",
      summary: "Agregar, quitar, buscar y recorrer son las operaciones de siempre.",
      cards: [
        {
          title: "Lo que se le pide",
          text: "Casi todo lo que hacés con un grupo de datos es agregar, quitar, buscar o recorrer. Se llaman operaciones.",
          visual: "list-traverse",
          teaches: ["operaciones-datos"]
        },
        {
          title: "Reconocerlas",
          text: "\"Anotar un invitado\" es agregar. \"¿Vino Marta?\" es buscar. \"Leer la lista entera\" es recorrer. \"Se bajó Luis\" es quitar.",
          teaches: ["operaciones-datos"]
        },
        {
          title: "Cuál hacés más",
          text: "Un detector de humo agrega medidas todo el día y casi nunca busca. Un diccionario se consulta mucho y casi no cambia.",
          teaches: ["operaciones-datos"]
        }
      ],
      soundscape: "machine",
      difficulty: 252,
      exercises: [
        {
          kind: "mc",
          id: "estr-que-es-2-e1",
          prompt: "En la guardia preguntan: \"¿Está internado Pedro Gómez?\" ¿Qué operación es?",
          options: ["Buscar", "Agregar", "Quitar", "Recorrer"],
          correctIndex: 0,
          explanation: "Se quiere saber si un dato está. El error típico es responder recorrer: a veces se busca recorriendo, pero lo que se pide es encontrar.",
          concept: "operaciones-datos",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-que-es-2-e2",
          prompt: "¿Qué se hace más seguido en la lista de contactos del teléfono?",
          options: [
            "Quitar un contacto",
            "Agregar un contacto",
            "Buscar un contacto",
            "Cambiarle el nombre a uno"
          ],
          correctIndex: 2,
          explanation: "Se agregan pocos y se consultan todos los días. El error típico es elegir la estructura pensando en lo que hacés una vez al mes.",
          concept: "operaciones-datos",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "estr-que-es-2-e3",
          prompt: "El programa recorre los asistentes y los muestra a todos. Completá:",
          codeTemplate: [
            "INICIO",
            "  asistentes <- [\"Mia\", \"Teo\", \"Sol\"]",
            "  PARA i <- 1 HASTA ___ HACER",
            "    ESCRIBIR asistentes[i]",
            "  FIN PARA",
            "FIN"
          ],
          blanks: [
            {
              options: ["1", "LONGITUD(asistentes)", "2"],
              correctIndex: 1
            }
          ],
          explanation: "Recorrer es pasar por todas las posiciones, hasta la última. El error típico es escribir un número fijo y dejar gente afuera.",
          concept: "operaciones-datos",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "listas",
            "posicion-lista",
            "longitud-lista"
          ]
        }
      ]
    },
    {
      id: "estr-que-es-3",
      title: "Cada operación tiene un costo",
      summary: "Una misma operación puede dar pocos pasos o muchísimos, según la estructura.",
      cards: [
        {
          title: "Contar pasos",
          text: "Ya sabés contar pasos. Con estructuras se cuenta igual: cuántos datos hay que mirar o mover para hacer una operación.",
          visual: "growth-curves",
          teaches: ["costo-operacion"]
        },
        {
          title: "Dos costos muy distintos",
          text: "O(1): el trabajo es el mismo con diez datos o con un millón, como leer una posición de una lista. O(n): crece a la par de los datos, como buscar uno por uno.",
          teaches: ["costo-operacion"]
        },
        {
          title: "Pagar una vez o siempre",
          text: "Mantener una lista ordenada cuesta al agregar, pero después permite la búsqueda binaria. Muchas estructuras hacen ese trato.",
          visual: "binary-search",
          teaches: ["costo-operacion"]
        }
      ],
      soundscape: "engine",
      difficulty: 253,
      exercises: [
        {
          kind: "mc",
          id: "estr-que-es-3-e1",
          prompt: "Buscar un nombre en una lista sin orden de 5.000 personas, en el peor caso, ¿cuántos hay que mirar?",
          options: ["Uno solo", "Unos 12", "La mitad, siempre", "Los 5.000"],
          correctIndex: 3,
          explanation: "Sin orden, el que buscás puede ser el último o no estar. El error típico es usar la cuenta de la búsqueda binaria, que necesita orden.",
          concept: "costo-operacion",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-que-es-3-e2",
          prompt: "Leer lista[1] y leer lista[4000]. ¿Qué pasa con el costo?",
          options: [
            "La posición 4000 cuesta 4000 veces más",
            "Es el mismo en los dos casos",
            "La posición 1 cuesta un poco más",
            "Depende del valor guardado ahí"
          ],
          correctIndex: 1,
          explanation: "Leer una posición es O(1). El error típico es imaginar que se cuenta casillero por casillero hasta llegar.",
          concept: "costo-operacion",
          requires: ["posicion-lista"]
        },
        {
          kind: "mc",
          id: "estr-que-es-3-e3",
          prompt: "Se agrega un dato por año y se busca mil veces por día. ¿Qué conviene?",
          options: [
            "Que agregar sea barato, aunque buscar cueste",
            "Que las dos cosas cuesten lo mismo",
            "Que buscar sea barato, aunque agregar cueste",
            "No guardar los datos en ningún orden"
          ],
          correctIndex: 2,
          explanation: "Se abarata lo que más se repite. El error típico es mirar una operación sola, sin contar cuántas veces se hace.",
          concept: "costo-operacion",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-que-es-3-e4",
          prompt: "Se cuentan los datos que se miran hasta encontrar el 40. ¿Qué muestra?",
          code: [
            "INICIO",
            "  datos <- [15, 22, 40, 9, 31]",
            "  mirados <- 0",
            "  i <- 1",
            "  MIENTRAS datos[i] != 40 HACER",
            "    mirados <- mirados + 1",
            "    i <- i + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR mirados + 1",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation: "Se descartan dos y el tercero es el 40. El error típico es responder 2 y olvidar que al 40 también hubo que mirarlo.",
          concept: "costo-operacion",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "mientras-bucle",
            "listas",
            "posicion-lista",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "estr-que-es-4",
      title: "Qué hace y cómo lo hace",
      summary: "Para usar una estructura alcanza con conocer sus operaciones.",
      cards: [
        {
          title: "Por fuera y por dentro",
          text: "Para usar un ascensor tocás el piso; no pensás en el motor. Una estructura también tiene un afuera, sus operaciones, y un adentro.",
          visual: "black-box",
          teaches: ["tipo-abstracto"]
        },
        {
          title: "Lo de afuera tiene nombre",
          text: "El conjunto de operaciones y lo que promete cada una se llama tipo abstracto de datos. No dice cómo está hecho.",
          teaches: ["tipo-abstracto"]
        },
        {
          title: "Para qué sirve separarlos",
          text: "Si cambiás el adentro por uno más rápido y las operaciones siguen igual, los programas que la usan no se tocan.",
          teaches: ["tipo-abstracto"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 254,
      exercises: [
        {
          kind: "mc",
          id: "estr-que-es-4-e1",
          prompt: "¿Cuál de estas frases habla solo del afuera de una estructura?",
          options: [
            "Se puede agregar un dato al final",
            "Usa casilleros pegados en la memoria",
            "Copia todo cuando se queda sin lugar",
            "Guarda una flecha hacia el siguiente"
          ],
          correctIndex: 0,
          explanation: "Dice qué se le puede pedir, no cómo lo resuelve. El error típico es mezclar la promesa con la manera de cumplirla.",
          concept: "tipo-abstracto",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-que-es-4-e2",
          prompt: "Cambiaron el adentro de una lista y agregar quedó más rápido. ¿Qué hay que cambiar en los programas que la usan?",
          options: [
            "Todas las líneas donde se agrega algo",
            "Nada, si las operaciones siguen iguales",
            "El nombre de cada variable",
            "Los datos que ya estaban guardados"
          ],
          correctIndex: 1,
          explanation: "Los programas dependen de las operaciones. El error típico es creer que un cambio interno obliga a reescribir todo.",
          concept: "tipo-abstracto",
          requires: []
        },
        {
          kind: "order_steps",
          id: "estr-que-es-4-e3",
          prompt: "Ordená para guardar un turno, usarlo y mostrar cómo quedó:",
          steps: [
            "INICIO",
            "turnos <- [8, 10]",
            "turnos[2] <- 11",
            "ESCRIBIR turnos[2]",
            "FIN"
          ],
          explanation: "La lista tiene que existir antes de cambiarla, y se muestra después del cambio. El error típico es mostrar antes y ver el turno viejo.",
          concept: "tipo-abstracto",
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
      id: "estr-que-es-5",
      title: "Preguntas para elegir",
      summary: "Tres preguntas alcanzan para empezar a elegir una estructura.",
      cards: [
        {
          title: "Primera: ¿cómo busco?",
          text: "¿Por posición, como el asiento 12? ¿Por nombre, como un contacto? ¿O solo me importa el más viejo o el más nuevo?",
          teaches: ["preguntas-estructura"]
        },
        {
          title: "Segunda: ¿qué cambia?",
          text: "¿La cantidad es fija, como los días de la semana, o entran y salen datos todo el tiempo? ¿Entran al final o en el medio?",
          visual: "list-boxes",
          teaches: ["preguntas-estructura"]
        },
        {
          title: "Tercera: ¿qué orden importa?",
          text: "¿Importa el orden de llegada? ¿Puede haber repetidos? Las respuestas van a señalar una estructura. En los próximos temas las vas a conocer.",
          teaches: ["preguntas-estructura"]
        }
      ],
      soundscape: "orbit",
      difficulty: 255,
      exercises: [
        {
          kind: "mc",
          id: "estr-que-es-5-e1",
          prompt: "Un cine vende asientos numerados del 1 al 90. ¿Cómo se busca un asiento?",
          options: [
            "Por orden de llegada",
            "Por el nombre de la persona",
            "Por el más nuevo",
            "Por su posición"
          ],
          correctIndex: 3,
          explanation: "El número lleva directo al lugar. El error típico es pensar en quién lo compró, que es otro dato.",
          concept: "preguntas-estructura",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-que-es-5-e2",
          prompt: "En la fila de la verdulería, ¿qué orden importa?",
          options: [
            "El de llegada",
            "El alfabético",
            "El de quién compra más",
            "Ninguno en especial"
          ],
          correctIndex: 0,
          explanation: "Se atiende primero al que llegó primero. El error típico es ordenar por algo que se ve, como el nombre, y no por lo que se necesita.",
          concept: "preguntas-estructura",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-que-es-5-e3",
          prompt: "¿En cuál de estos casos la cantidad de datos es fija?",
          options: [
            "Los mensajes de un chat",
            "Los pedidos de una pizzería",
            "Las lluvias de cada mes de un año",
            "Los amigos en una red social"
          ],
          correctIndex: 2,
          explanation: "Un año siempre tiene doce meses. El error típico es elegir algo que hoy tiene pocos datos, pero que puede crecer.",
          concept: "preguntas-estructura",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-que-es-5-e4",
          prompt: "Los días abiertos de la semana, en 1 si abre y en 0 si no. ¿Qué muestra?",
          code: [
            "INICIO",
            "  abre <- [1, 1, 0, 1, 1, 1, 0]",
            "  dias <- 0",
            "  PARA i <- 1 HASTA 7 HACER",
            "    dias <- dias + abre[i]",
            "  FIN PARA",
            "  ESCRIBIR dias",
            "FIN"
          ],
          acceptedOutputs: ["5"],
          explanation: "Se suman los unos: cinco días abiertos. El error típico es responder 7, que es la cantidad de casilleros.",
          concept: "preguntas-estructura",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "listas",
            "posicion-lista",
            "expresiones-aritmeticas"
          ]
        }
      ]
    }
  ]
};
