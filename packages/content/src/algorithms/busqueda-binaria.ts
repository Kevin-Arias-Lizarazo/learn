import type { Topic } from "@learn/shared";

/** Búsqueda binaria */
export const busquedaBinaria: Topic = {
  id: "algo-binaria",
  title: "Búsqueda binaria",
  description:
    "Buscar en listas ordenadas partiendo la lista con DIV y descartando la mitad que ya no puede tener el valor.",
  lessons: [
    {
      id: "algo-binaria-1",
      title: "En qué lista se puede usar",
      summary:
        "La búsqueda binaria necesita una lista ordenada y usa DIV para calcular la posición del medio.",
      cards: [
        {
          title: "Lista ordenada",
          text: "Una lista ordenada tiene los valores de menor a mayor. La búsqueda binaria necesita una lista ordenada para poder descartar una mitad.",
          code: [
            "INICIO",
            "  datos <- [2, 4, 6, 8]",
            "  ESCRIBIR datos[1]",
            "  ESCRIBIR datos[4]",
            "FIN"
          ],
          output: ["2", "8"],
          visual: "list-boxes",
          teaches: ["lista-ordenada", "busqueda-binaria"]
        },
        {
          title: "DIV: división entera",
          text: "DIV es la división entera: se queda con la parte entera del resultado. La búsqueda binaria usa DIV para calcular el medio de la lista.",
          code: [
            "INICIO",
            "  ESCRIBIR 7 DIV 2",
            "FIN"
          ],
          output: ["3"],
          visual: "binary-search",
          teaches: ["division-entera", "busqueda-binaria"]
        },
        {
          title: "Por qué ordenada",
          text: "Si la lista no está ordenada, comparar con el medio no dice si el valor está a la izquierda o a la derecha. Por eso la búsqueda binaria solo sirve en listas ordenadas.",
          visual: "binary-search",
          teaches: ["lista-ordenada"]
        },
        {
          title: "Ejemplo",
          text: "Con inicio en 1 y fin en 4, el medio se calcula con DIV. Mirá qué valor queda en esa posición de la lista.",
          code: [
            "INICIO",
            "  datos <- [1, 3, 5, 7]",
            "  inicio <- 1",
            "  fin <- 4",
            "  medio <- (inicio + fin) DIV 2",
            "  ESCRIBIR datos[medio]",
            "FIN"
          ],
          output: ["3"],
          visual: "binary-search",
          teaches: ["division-entera", "busqueda-binaria"]
        }
      ],
      soundscape: "orbit",
      difficulty: 126,
      exercises: [
        {
          kind: "mc",
          id: "algo-binaria-1-e1",
          prompt: "¿En cuál de estas listas se puede usar búsqueda binaria?",
          options: ["[7, 3, 5, 1], con los valores mezclados", "[5, 1, 7, 3], con los valores mezclados", "[1, 3, 5, 7], ordenada de menor a mayor", "[1, 5, 3, 7], con los valores mezclados"],
          correctIndex: 2,
          explanation:
            "La búsqueda binaria necesita que los valores estén ordenados para poder descartar una mitad. El error típico es usarla en una lista desordenada y perder el valor buscado.",
          concept: "lista-ordenada",
          requires: ["listas", "busqueda-binaria"]
        },
        {
          kind: "mc",
          id: "algo-binaria-1-e2",
          prompt: "¿Cuánto da 7 DIV 2?",
          options: ["Da 4", "Da 3.5", "Da 2", "Da 3"],
          correctIndex: 3,
          explanation:
            "DIV se queda con la parte entera de la división, así que 7 DIV 2 da 3. El error típico es redondear hacia arriba o conservar los decimales.",
          concept: "division-entera",
          requires: []
        },
        {
          kind: "predict_output",
          id: "algo-binaria-1-e3",
          prompt: "¿Qué valor está en la posición del medio que calcula el algoritmo?",
          code: [
            "INICIO",
            "  datos <- [2, 4, 6, 8, 10]",
            "  inicio <- 1",
            "  fin <- LONGITUD(datos)",
            "  medio <- (inicio + fin) DIV 2",
            "  ESCRIBIR datos[medio]",
            "FIN"
          ],
          acceptedOutputs: ["6"],
          explanation:
            "La suma de límites es 6 y 6 DIV 2 da la posición 3, que guarda 6. El error típico es usar solo la última posición en lugar de la suma de los límites.",
          concept: "busqueda-binaria",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "division-entera",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-binaria-2",
      title: "Leer la búsqueda paso a paso",
      summary:
        "Para leer la búsqueda binaria se siguen los límites inicio y fin, se calcula el medio con DIV y se descarta una mitad.",
      cards: [
        {
          title: "Inicio, fin y medio",
          text: "Para leer la búsqueda binaria seguí inicio, fin y medio. El medio se calcula sumando los límites y dividiendo con DIV, y se compara con el valor buscado.",
          visual: "binary-search",
          teaches: ["leer-busqueda-binaria", "busqueda-binaria"]
        },
        {
          title: "Descartar una mitad",
          text: "Si el valor del medio es menor que el buscado, inicio pasa a la posición siguiente al medio; si es mayor, fin pasa a la anterior al medio. Así queda solo una mitad.",
          visual: "binary-search",
          teaches: ["leer-busqueda-binaria"]
        },
        {
          title: "Ejemplo",
          text: "Mirá cómo el programa calcula el medio y decide de qué lado sigue la búsqueda del 23.",
          code: [
            "INICIO",
            "  datos <- [2, 5, 8, 12, 16, 23, 38]",
            "  buscado <- 23",
            "  inicio <- 1",
            "  fin <- 7",
            "  medio <- (inicio + fin) DIV 2",
            "  SI datos[medio] < buscado ENTONCES",
            "    ESCRIBIR \"Derecha\"",
            "  SI NO",
            "    ESCRIBIR \"Izquierda\"",
            "  FIN SI",
            "FIN"
          ],
          output: ["Derecha"],
          visual: "binary-search",
          teaches: ["leer-busqueda-binaria"]
        }
      ],
      soundscape: "memory",
      difficulty: 127,
      exercises: [
        {
          kind: "predict_output",
          id: "algo-binaria-2-e1",
          prompt: "Después de comparar con el medio, ¿qué valor toma inicio?",
          code: [
            "INICIO",
            "  datos <- [1, 3, 5, 7, 9, 11, 13]",
            "  buscado <- 11",
            "  inicio <- 1",
            "  fin <- LONGITUD(datos)",
            "  medio <- (inicio + fin) DIV 2",
            "  SI datos[medio] < buscado ENTONCES",
            "    inicio <- medio + 1",
            "  FIN SI",
            "  ESCRIBIR inicio",
            "FIN"
          ],
          acceptedOutputs: ["5"],
          explanation:
            "El medio es la posición 4 con valor 7, menor que 11, así que inicio avanza a la posición 5. El error típico es mover fin o dejar inicio en la posición del medio.",
          concept: "leer-busqueda-binaria",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "division-entera",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "comparaciones",
            "condicion-si",
            "escribir-salida",
            "busqueda-binaria"
          ]
        },
        {
          kind: "mc",
          id: "algo-binaria-2-e2",
          prompt:
            "En una lista ordenada el valor del medio es menor que el buscado. ¿Qué parte se descarta?",
          options: ["La mitad izquierda, incluida la posición del medio", "La mitad derecha, incluida la posición del medio", "Las dos mitades porque el valor no está", "Solo la primera posición del principio"],
          correctIndex: 0,
          explanation:
            "Como el medio es menor que el buscado, todo lo que está a la izquierda también es menor y se descarta. El error típico es descartar la mitad derecha y perder el valor.",
          concept: "leer-busqueda-binaria",
          requires: ["busqueda-binaria", "lista-ordenada", "comparaciones"]
        },
        {
          kind: "fill_blank",
          id: "algo-binaria-2-e3",
          prompt: "Completá la operación que calcula la posición del medio:",
          codeTemplate: [
            "INICIO",
            "  datos <- [3, 6, 9, 12]",
            "  inicio <- 1",
            "  fin <- LONGITUD(datos)",
            "  medio <- (inicio + fin) ___ 2",
            "  ESCRIBIR medio",
            "FIN"
          ],
          blanks: [{ options: ["DIV", "MOD", " / "], correctIndex: 0 }],
          explanation:
            "Con DIV la posición del medio queda entera: (1 + 4) DIV 2 da 2. El error típico es usar / y obtener un decimal o MOD y quedarse con un resto.",
          concept: "leer-busqueda-binaria",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "longitud-lista",
            "division-entera",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "operador-mod",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-binaria-3",
      title: "Escribir la búsqueda binaria",
      summary:
        "La búsqueda binaria se escribe con un MIENTRAS sobre inicio y fin, calcula el medio con DIV y ajusta un límite por vuelta.",
      cards: [
        {
          title: "El bucle completo",
          text: "La búsqueda binaria repite mientras inicio no supere a fin y la posición siga en 0. En cada vuelta calcula el medio con DIV y compara con el buscado.",
          visual: "binary-search",
          teaches: ["escribir-busqueda-binaria", "busqueda-binaria"]
        },
        {
          title: "Ajustar los límites",
          text: "Si el medio es menor que el buscado, inicio se corre a medio más uno; si es mayor, fin se corre a medio menos uno. Si es igual, se guarda la posición y el bucle se corta.",
          visual: "binary-search",
          teaches: ["escribir-busqueda-binaria"]
        },
        {
          title: "El esqueleto del bucle",
          text: "Este es el esqueleto del bucle: calcula el medio y mueve inicio o fin según la comparación. Mirá cómo pos queda con la posición encontrada.",
          code: [
            "INICIO",
            "  datos <- [2, 5, 8, 12, 16, 23, 38]",
            "  buscado <- 23",
            "  inicio <- 1",
            "  fin <- LONGITUD(datos)",
            "  pos <- 0",
            "  MIENTRAS inicio <= fin Y pos == 0 HACER",
            "    medio <- (inicio + fin) DIV 2",
            "    SI datos[medio] == buscado ENTONCES",
            "      pos <- medio",
            "    FIN SI",
            "    SI datos[medio] < buscado ENTONCES",
            "      inicio <- medio + 1",
            "    FIN SI",
            "    SI datos[medio] > buscado ENTONCES",
            "      fin <- medio - 1",
            "    FIN SI",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          output: ["6"],
          visual: "binary-search",
          teaches: ["escribir-busqueda-binaria", "busqueda-binaria"]
        },
        {
          title: "Si el valor no está",
          text: "El 10 no está en la lista. Cada vuelta achica el rango hasta que inicio supera a fin, y pos queda en 0.",
          code: [
            "INICIO",
            "  datos <- [2, 5, 8, 12, 16, 23, 38]",
            "  buscado <- 10",
            "  inicio <- 1",
            "  fin <- LONGITUD(datos)",
            "  pos <- 0",
            "  MIENTRAS inicio <= fin Y pos == 0 HACER",
            "    medio <- (inicio + fin) DIV 2",
            "    SI datos[medio] == buscado ENTONCES",
            "      pos <- medio",
            "    SI NO",
            "      SI datos[medio] < buscado ENTONCES",
            "        inicio <- medio + 1",
            "      SI NO",
            "        fin <- medio - 1",
            "      FIN SI",
            "    FIN SI",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          output: ["0"],
          visual: "binary-search",
          teaches: ["escribir-busqueda-binaria", "busqueda-binaria"]
        }
      ],
      soundscape: "terminal",
      difficulty: 128,
      exercises: [
        {
          kind: "fill_blank",
          id: "algo-binaria-3-e1",
          prompt: "Completá la búsqueda binaria que encuentra el 8 en la lista ordenada:",
          codeTemplate: [
            "INICIO",
            "  datos <- [2, 4, 6, 8, 10]",
            "  buscado <- 8",
            "  inicio <- 1",
            "  fin <- LONGITUD(datos)",
            "  pos <- 0",
            "  MIENTRAS inicio <= fin Y pos == 0 HACER",
            "    medio <- (inicio + fin) ___ 2",
            "    SI datos[medio] == buscado ENTONCES",
            "      pos <- medio",
            "    SI NO",
            "      SI datos[medio] ___ buscado ENTONCES",
            "        inicio <- medio + 1",
            "      SI NO",
            "        fin <- medio - 1",
            "      FIN SI",
            "    FIN SI",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          blanks: [
            { options: [" * ", "DIV", "MOD"], correctIndex: 1 },
            { options: [">", "==", "<"], correctIndex: 2 }
          ],
          explanation:
            "Con DIV se obtiene el medio entero y con < se decide si el valor buscado está a la derecha. El error típico es usar MOD en la división o invertir el signo y descartar la mitad equivocada.",
          concept: "escribir-busqueda-binaria",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "division-entera",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "mientras-bucle",
            "operadores-logicos",
            "condicion-si",
            "comparaciones",
            "operador-mod",
            "escribir-salida",
            "busqueda-binaria"
          ]
        },
        {
          kind: "predict_output",
          id: "algo-binaria-3-e2",
          prompt: "¿Qué posición devuelve la búsqueda binaria cuando 8 no está en la lista?",
          code: [
            "INICIO",
            "  datos <- [1, 5, 9, 13, 17]",
            "  buscado <- 8",
            "  inicio <- 1",
            "  fin <- LONGITUD(datos)",
            "  pos <- 0",
            "  MIENTRAS inicio <= fin Y pos == 0 HACER",
            "    medio <- (inicio + fin) DIV 2",
            "    SI datos[medio] == buscado ENTONCES",
            "      pos <- medio",
            "    SI NO",
            "      SI datos[medio] < buscado ENTONCES",
            "        inicio <- medio + 1",
            "      SI NO",
            "        fin <- medio - 1",
            "      FIN SI",
            "    FIN SI",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          acceptedOutputs: ["0"],
          explanation:
            "La búsqueda revisa las posiciones necesarias y, como 8 no coincide, pos queda en 0 al cruzar inicio y fin. El error típico es responder 5 por el largo de la lista.",
          concept: "escribir-busqueda-binaria",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "division-entera",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "mientras-bucle",
            "operadores-logicos",
            "condicion-si",
            "comparaciones",
            "escribir-salida",
            "busqueda-binaria",
            "valor-ausente"
          ]
        },
        {
          kind: "mc",
          id: "algo-binaria-3-e3",
          prompt: "¿Qué significa que inicio supere a fin en la búsqueda binaria?",
          options: ["Que hay que reiniciar la búsqueda", "Que el valor no está en la lista", "Que el valor está justo en el medio", "Que la lista tiene un solo valor"],
          correctIndex: 1,
          explanation:
            "Cuando inicio supera a fin ya no queda ninguna posición por revisar, así que el valor no está. El error típico es creer que inicio y fin cruzados indican que se encontró el valor.",
          concept: "escribir-busqueda-binaria",
          requires: ["busqueda-binaria", "valor-ausente", "comparaciones"]
        }
      ]
    },
    {
      id: "algo-binaria-4",
      title: "Buscar en una agenda ordenada",
      summary:
        "En una lista ordenada de nombres o precios, la búsqueda binaria descarta mitades hasta encontrar el valor o confirmar que falta.",
      cards: [
        {
          title: "Agenda ordenada",
          text: "En una agenda ordenada alfabéticamente, la búsqueda binaria compara el nombre del medio con el buscado y descarta la mitad que queda antes o después en el alfabeto.",
          visual: "binary-search",
          teaches: ["uso-busqueda-binaria", "lista-ordenada", "busqueda-binaria"]
        },
        {
          title: "El valor que falta",
          text: "Si el valor no está, en algún momento inicio supera a fin y la búsqueda termina con posición 0. No hace falta revisar todas las posiciones.",
          visual: "binary-search",
          teaches: ["uso-busqueda-binaria", "valor-ausente"]
        },
        {
          title: "Las partes del bucle",
          text: "El bucle usa inicio, fin y pos. Calcula el medio con DIV, compara con el nombre buscado y achica el rango hasta encontrarlo o cruzarlo.",
          visual: "binary-search",
          teaches: ["uso-busqueda-binaria", "busqueda-binaria", "division-entera", "comparaciones"]
        },
        {
          title: "Ejemplo",
          text: "La agenda busca Leo: el bucle calcula el medio, compara nombres y descarta mitades hasta guardar la posición 3.",
          code: [
            "INICIO",
            "  nombres <- [\"Ana\", \"Carla\", \"Leo\", \"Sol\"]",
            "  buscado <- \"Leo\"",
            "  inicio <- 1",
            "  fin <- LONGITUD(nombres)",
            "  pos <- 0",
            "  MIENTRAS inicio <= fin Y pos == 0 HACER",
            "    medio <- (inicio + fin) DIV 2",
            "    SI nombres[medio] == buscado ENTONCES",
            "      pos <- medio",
            "    FIN SI",
            "    SI nombres[medio] < buscado ENTONCES",
            "      inicio <- medio + 1",
            "    FIN SI",
            "    SI nombres[medio] > buscado ENTONCES",
            "      fin <- medio - 1",
            "    FIN SI",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          output: ["3"],
          visual: "binary-search",
          teaches: ["uso-busqueda-binaria", "busqueda-binaria", "comparacion-textos"]
        }
      ],
      soundscape: "network",
      difficulty: 129,
      exercises: [
        {
          kind: "mc",
          id: "algo-binaria-4-e1",
          prompt:
            "Buscás Sol en una agenda ordenada alfabéticamente y el nombre del medio es Leo. ¿Qué hacés?",
          options: ["Revisar todas las posiciones desde el final", "Detenerte porque Sol no puede estar", "Seguir por la mitad derecha, después de Leo", "Seguir por la mitad izquierda, antes de Leo"],
          correctIndex: 2,
          explanation:
            "Leo va antes que Sol en el orden alfabético, así que la mitad izquierda queda descartada. El error típico es seguir por la mitad equivocada y no encontrar el nombre.",
          concept: "uso-busqueda-binaria",
          requires: ["lista-ordenada", "busqueda-binaria"]
        },
        {
          kind: "predict_output",
          id: "algo-binaria-4-e2",
          prompt: "¿Qué posición encuentra la búsqueda binaria para el precio 400?",
          code: [
            "INICIO",
            "  precios <- [100, 250, 400, 550]",
            "  buscado <- 400",
            "  inicio <- 1",
            "  fin <- LONGITUD(precios)",
            "  pos <- 0",
            "  MIENTRAS inicio <= fin Y pos == 0 HACER",
            "    medio <- (inicio + fin) DIV 2",
            "    SI precios[medio] == buscado ENTONCES",
            "      pos <- medio",
            "    SI NO",
            "      SI precios[medio] < buscado ENTONCES",
            "        inicio <- medio + 1",
            "      SI NO",
            "        fin <- medio - 1",
            "      FIN SI",
            "    FIN SI",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation:
            "Primero compara con 250 en la posición 2 y avanza a la 3, donde encuentra 400. El error típico es contar desde cero y responder 2.",
          concept: "uso-busqueda-binaria",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "division-entera",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "mientras-bucle",
            "operadores-logicos",
            "condicion-si",
            "comparaciones",
            "escribir-salida",
            "busqueda-binaria"
          ]
        },
        {
          kind: "mc",
          id: "algo-binaria-4-e3",
          prompt:
            "Una búsqueda binaria termina con inicio en 4 y fin en 3. ¿Qué pasó con el valor buscado?",
          options: ["Está en la posición 4 de la lista", "Está en la posición 3 de la lista", "La búsqueda encontró el valor en la posición 0", "No está en la lista revisada"],
          correctIndex: 3,
          explanation:
            "Que inicio supere a fin significa que los límites se cruzaron sin encontrar el valor. El error típico es leer esos números como si fueran la posición encontrada.",
          concept: "uso-busqueda-binaria",
          requires: ["busqueda-binaria", "valor-ausente", "posicion-lista"]
        }
      ]
    },
    {
      id: "algo-binaria-5",
      title: "Búsqueda binaria y casos",
      summary:
        "Repaso de búsqueda binaria con listas ordenadas, casos borde y valores ausentes.",
      cards: [
        {
          title: "Repaso de la binaria",
          text: "La búsqueda binaria solo usa listas ordenadas, parte con DIV y descarta una mitad por vuelta. Si inicio supera a fin, el valor no está y la posición queda en 0.",
          visual: "binary-search",
          teaches: ["repaso-busqueda-binaria", "busqueda-binaria", "lista-ordenada", "division-entera", "valor-ausente"]
        },
        {
          title: "Casos borde",
          text: "Una lista vacía o de un solo valor también se puede probar: con una lista vacía inicio queda en 1 y fin en 0, así que el bucle no corre.",
          visual: "binary-search",
          teaches: ["repaso-busqueda-binaria", "caso-borde", "division-entera"]
        },
        {
          title: "Las partes del bucle",
          text: "El bucle repite mientras inicio no supere a fin y pos siga en 0. Calcula el medio, compara con igualdad y mueve un límite; si no encuentra, pos queda en 0.",
          visual: "binary-search",
          teaches: ["repaso-busqueda-binaria", "busqueda-binaria", "division-entera", "valor-ausente"]
        },
        {
          title: "Ejemplo",
          text: "Con un solo valor, el medio es 1 y coincide con el buscado. Mirá cómo el bucle guarda pos y termina.",
          code: [
            "INICIO",
            "  datos <- [9]",
            "  buscado <- 9",
            "  inicio <- 1",
            "  fin <- LONGITUD(datos)",
            "  pos <- 0",
            "  MIENTRAS inicio <= fin Y pos == 0 HACER",
            "    medio <- (inicio + fin) DIV 2",
            "    SI datos[medio] == buscado ENTONCES",
            "      pos <- medio",
            "    SI NO",
            "      SI datos[medio] > buscado ENTONCES",
            "        fin <- medio - 1",
            "      SI NO",
            "        inicio <- medio + 1",
            "      FIN SI",
            "    FIN SI",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          output: ["1"],
          visual: "binary-search",
          teaches: ["repaso-busqueda-binaria", "busqueda-binaria"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 130,
      exercises: [
        {
          kind: "mc",
          id: "algo-binaria-5-e1",
          prompt: "¿Cuándo no se puede usar búsqueda binaria?",
          options: ["Cuando la lista no está ordenada", "Cuando la lista tiene valores repetidos", "Cuando la búsqueda se hace una sola vez", "Cuando el valor buscado está en el medio"],
          correctIndex: 0,
          explanation:
            "Sin orden, comparar con el medio no permite saber de qué lado seguir y se descarta información útil. El error típico es usarla igual en cualquier lista porque el nombre suena parecido.",
          concept: "repaso-busqueda-binaria",
          requires: ["lista-ordenada", "busqueda-binaria"]
        },
        {
          kind: "fill_blank",
          id: "algo-binaria-5-e2",
          prompt: "Completá la comparación para buscar 4 en la lista ordenada:",
          codeTemplate: [
            "INICIO",
            "  datos <- [4, 8, 12, 16]",
            "  buscado <- 4",
            "  inicio <- 1",
            "  fin <- 4",
            "  pos <- 0",
            "  MIENTRAS inicio <= fin Y pos == 0 HACER",
            "    medio <- (inicio + fin) DIV 2",
            "    SI datos[medio] == buscado ENTONCES",
            "      pos <- medio",
            "    SI NO",
            "      SI datos[medio] ___ buscado ENTONCES",
            "        fin <- medio - 1",
            "      SI NO",
            "        inicio <- medio + 1",
            "      FIN SI",
            "    FIN SI",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          blanks: [{ options: [">", "<", "=="], correctIndex: 0 }],
          explanation:
            "Como 4 es menor que el valor del medio, hay que buscar a la izquierda y mover fin. El error típico es invertir el signo y terminar sin encontrar el valor.",
          concept: "repaso-busqueda-binaria",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "division-entera",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "mientras-bucle",
            "operadores-logicos",
            "condicion-si",
            "comparaciones",
            "escribir-salida",
            "busqueda-binaria"
          ]
        },
        {
          kind: "predict_output",
          id: "algo-binaria-5-e3",
          prompt: "¿Qué posición encuentra la búsqueda binaria en una lista de un solo valor?",
          code: [
            "INICIO",
            "  datos <- [9]",
            "  buscado <- 9",
            "  inicio <- 1",
            "  fin <- LONGITUD(datos)",
            "  pos <- 0",
            "  MIENTRAS inicio <= fin Y pos == 0 HACER",
            "    medio <- (inicio + fin) DIV 2",
            "    SI datos[medio] == buscado ENTONCES",
            "      pos <- medio",
            "    SI NO",
            "      SI datos[medio] < buscado ENTONCES",
            "        inicio <- medio + 1",
            "      SI NO",
            "        fin <- medio - 1",
            "      FIN SI",
            "    FIN SI",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          acceptedOutputs: ["1"],
          explanation:
            "Con un solo valor, el medio es (1 + 1) DIV 2 = 1 y coincide con el buscado. El error típico es creer que el bucle no entra o que el medio queda en cero.",
          concept: "repaso-busqueda-binaria",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "division-entera",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "mientras-bucle",
            "operadores-logicos",
            "condicion-si",
            "comparaciones",
            "escribir-salida",
            "busqueda-binaria"
          ]
        },
        {
          kind: "write_code",
          id: "algo-binaria-5-e4",
          prompt: "La lista está ordenada. Leé un número y buscalo partiendo por la mitad. Mostrá la posición, o 0 si no está.",
          starter: [
            "INICIO",
            "  datos <- [3, 8, 12, 20, 27, 31, 45]",
            "FIN"
          ],
          mustUse: ["DIV"],
          avoid: ["PARA"],
          tests: [
            { inputs: ["27"], output: ["5"] },
            { inputs: ["3"], output: ["1"] },
            { inputs: ["45"], output: ["7"] },
            { inputs: ["10"], output: ["0"] }
          ],
          solution: [
            "INICIO",
            "  datos <- [3, 8, 12, 20, 27, 31, 45]",
            "  LEER buscado",
            "  inicio <- 1",
            "  fin <- LONGITUD(datos)",
            "  pos <- 0",
            "  MIENTRAS inicio <= fin Y pos == 0 HACER",
            "    medio <- (inicio + fin) DIV 2",
            "    SI datos[medio] == buscado ENTONCES",
            "      pos <- medio",
            "    FIN SI",
            "    SI datos[medio] < buscado ENTONCES",
            "      inicio <- medio + 1",
            "    FIN SI",
            "    SI datos[medio] > buscado ENTONCES",
            "      fin <- medio - 1",
            "    FIN SI",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          explanation: "En cada vuelta se descarta la mitad donde no puede estar. El error típico es mover el borde a medio, sin sumar ni restar 1, y no terminar nunca.",
          concept: "busqueda-binaria",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "mientras-bucle", "operadores-logicos", "parentesis-precedencia", "listas", "posicion-lista", "longitud-lista", "division-entera", "comparaciones", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
