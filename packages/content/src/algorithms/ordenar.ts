import type { Topic } from "@learn/shared";

/** Ordenar */
export const ordenar: Topic = {
  id: "algo-ordenar",
  title: "Ordenar",
  description:
    "Ordenar una lista con selección, burbujeo e inserción, y comparar cómo trabaja cada método.",
  lessons: [
    {
      id: "algo-ordenar-1",
      title: "Ordenar por selección",
      summary:
        "La ordenación por selección busca el menor de la parte sin ordenar y lo lleva al frente con un intercambio.",
      cards: [
        {
          title: "Qué es ordenar",
          text: "Ordenar una lista es reubicar sus valores para que queden de menor a mayor. La selección busca el menor de la parte desordenada y lo lleva al frente, posición por posición.",
          visual: "selection-sort",
          teaches: ["ordenar-lista", "orden-seleccion"]
        },
        {
          title: "Buscar el menor y cambiar",
          text: "En cada vuelta, menor guarda la posición del menor y j recorre lo que falta. Al final, un auxiliar intercambia el menor con la primera posición sin ordenar.",
          visual: "selection-sort",
          teaches: ["orden-seleccion", "variables-auxiliares"]
        },
        {
          title: "Ejemplo",
          text: "El programa busca el menor de la parte sin ordenar y lo cambia al frente en cada vuelta. Mirá la lista ordenada que muestra.",
          code: [
            "INICIO",
            "  datos <- [5, 2, 4, 1]",
            "  PARA i <- 1 HASTA LONGITUD(datos) - 1 HACER",
            "    menor <- i",
            "    PARA j <- i + 1 HASTA LONGITUD(datos) HACER",
            "      SI datos[j] < datos[menor] ENTONCES",
            "        menor <- j",
            "      FIN SI",
            "    FIN PARA",
            "    aux <- datos[i]",
            "    datos[i] <- datos[menor]",
            "    datos[menor] <- aux",
            "  FIN PARA",
            "  ESCRIBIR datos[1], \" \", datos[2], \" \", datos[3], \" \", datos[4]",
            "FIN"
          ],
          output: ["1 2 4 5"],
          visual: "selection-sort",
          teaches: ["orden-seleccion", "variables-auxiliares"]
        },
        {
          title: "Selección paso a paso",
          text: "Selección con 3, 1 y 2: la vuelta 1 busca el menor, que es 1, y deja 1, 3, 2; la vuelta 2 busca el menor de lo que queda, que es 2, y deja 1, 2, 3.",
          visual: "selection-sort",
          teaches: ["orden-seleccion"]
        }
      ],
      soundscape: "orbit",
      difficulty: 131,
      exercises: [
        {
          kind: "mc",
          id: "algo-ordenar-1-e1",
          prompt: "¿Qué hace la ordenación por selección en cada vuelta?",
          options: ["Busca el menor de la parte sin ordenar y lo lleva al frente", "Cambia de lugar cualquier valor sin buscar el menor", "Mueve siempre el primer valor al final de la lista", "Recorre la lista una sola vez y la deja ordenada"],
          correctIndex: 0,
          explanation:
            "La selección elige el menor de lo que falta ordenar y lo intercambia con la primera posición libre. El error típico es cambiar valores sin buscar primero el menor.",
          concept: "orden-seleccion",
          requires: ["ordenar-lista", "listas"]
        },
        {
          kind: "predict_output",
          id: "algo-ordenar-1-e2",
          prompt: "¿Cómo queda ordenada la lista después de la selección?",
          code: [
            "INICIO",
            "  numeros <- [4, 1, 3]",
            "  PARA i <- 1 HASTA LONGITUD(numeros) - 1 HACER",
            "    menor <- i",
            "    PARA j <- i + 1 HASTA LONGITUD(numeros) HACER",
            "      SI numeros[j] < numeros[menor] ENTONCES",
            "        menor <- j",
            "      FIN SI",
            "    FIN PARA",
            "    aux <- numeros[i]",
            "    numeros[i] <- numeros[menor]",
            "    numeros[menor] <- aux",
            "  FIN PARA",
            "  ESCRIBIR numeros[1], \" \", numeros[2], \" \", numeros[3]",
            "FIN"
          ],
          acceptedOutputs: ["1 3 4"],
          explanation:
            "La selección lleva el 1 al frente y después el 3 antes del 4, así que la salida es 1 3 4. El error típico es invertir el intercambio o comparar con el signo al revés.",
          concept: "orden-seleccion",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "modificar-lista",
            "longitud-lista",
            "para-bucle",
            "bucle-anidado",
            "comparaciones",
            "condicion-si",
            "variables-auxiliares",
            "expresiones-aritmeticas",
            "escribir-salida",
            "recorrido-lista"
          ]
        },
        {
          kind: "mc",
          id: "algo-ordenar-1-e3",
          prompt: "Si la lista ya está ordenada, ¿qué hace la selección?",
          options: ["Se detiene apenas encuentra el menor de la lista", "Solo revisa el primer valor y termina", "Igual recorre y compara todas las posiciones", "No hace ninguna vuelta porque ya está ordenada"],
          correctIndex: 2,
          explanation:
            "La selección siempre recorre la parte sin ordenar buscando el menor, aunque ya esté todo en su lugar. El error típico es creer que el algoritmo revisa si está ordenada antes de empezar.",
          concept: "orden-seleccion",
          requires: ["ordenar-lista", "recorrido-lista"]
        }
      ]
    },
    {
      id: "algo-ordenar-2",
      title: "Ordenar por burbujeo",
      summary:
        "El burbujeo compara vecinos e intercambia los que están al revés; en cada pasada el mayor queda al final.",
      cards: [
        {
          title: "Vecinos al revés",
          text: "La ordenación por burbujeo compara vecinos y los intercambia si están al revés. En cada pasada el valor mayor sube hasta el final de la parte sin ordenar.",
          visual: "bubble-sort",
          teaches: ["orden-burbuja", "ordenar-lista"]
        },
        {
          title: "Pasadas que achican",
          text: "Después de cada pasada el último lugar ya tiene el mayor, así que la siguiente pasada revisa una posición menos. Las comparaciones siempre son entre vecinos.",
          visual: "bubble-sort",
          teaches: ["orden-burbuja", "variables-auxiliares"]
        },
        {
          title: "Ejemplo",
          text: "El burbujeo compara vecinos y los cambia si están al revés. Mirá cómo el mayor sube hasta el final en cada pasada.",
          code: [
            "INICIO",
            "  datos <- [5, 2, 4, 1]",
            "  PARA i <- 1 HASTA LONGITUD(datos) - 1 HACER",
            "    PARA j <- 1 HASTA LONGITUD(datos) - i HACER",
            "      SI datos[j] > datos[j + 1] ENTONCES",
            "        aux <- datos[j]",
            "        datos[j] <- datos[j + 1]",
            "        datos[j + 1] <- aux",
            "      FIN SI",
            "    FIN PARA",
            "  FIN PARA",
            "  ESCRIBIR datos[1], \" \", datos[2], \" \", datos[3], \" \", datos[4]",
            "FIN"
          ],
          output: ["1 2 4 5"],
          visual: "bubble-sort",
          teaches: ["orden-burbuja", "variables-auxiliares"]
        },
        {
          title: "Burbujeo paso a paso",
          text: "Burbujeo con 3, 1 y 2: comparás 3 con 1 y quedan 1, 3, 2; comparás 3 con 2 y queda 1, 2, 3. La segunda pasada confirma el orden.",
          visual: "bubble-sort",
          teaches: ["orden-burbuja"]
        }
      ],
      soundscape: "memory",
      difficulty: 132,
      exercises: [
        {
          kind: "mc",
          id: "algo-ordenar-2-e1",
          prompt: "¿Qué garantiza una pasada completa de burbujeo?",
          options: ["Que toda la lista quede ordenada en una sola pasada", "Que el menor quede al principio sin comparar", "Que la lista se divida en dos mitades iguales", "Que el mayor de esa pasada quede al final"],
          correctIndex: 3,
          explanation:
            "Cada pasada empuja el mayor de la parte pendiente hasta su último lugar. El error típico es creer que una sola pasada alcanza para ordenar cualquier lista.",
          concept: "orden-burbuja",
          requires: ["ordenar-lista", "listas"]
        },
        {
          kind: "predict_output",
          id: "algo-ordenar-2-e2",
          prompt: "¿Cómo queda ordenada la lista después del burbujeo?",
          code: [
            "INICIO",
            "  numeros <- [3, 2, 1]",
            "  PARA i <- 1 HASTA LONGITUD(numeros) - 1 HACER",
            "    PARA j <- 1 HASTA LONGITUD(numeros) - i HACER",
            "      SI numeros[j] > numeros[j + 1] ENTONCES",
            "        aux <- numeros[j]",
            "        numeros[j] <- numeros[j + 1]",
            "        numeros[j + 1] <- aux",
            "      FIN SI",
            "    FIN PARA",
            "  FIN PARA",
            "  ESCRIBIR numeros[1], \" \", numeros[2], \" \", numeros[3]",
            "FIN"
          ],
          acceptedOutputs: ["1 2 3"],
          explanation:
            "El burbujeo intercambia los vecinos al revés hasta que quedan 1, 2 y 3. El error típico es usar < en la comparación y terminar con la lista al revés.",
          concept: "orden-burbuja",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "modificar-lista",
            "longitud-lista",
            "para-bucle",
            "bucle-anidado",
            "comparaciones",
            "condicion-si",
            "variables-auxiliares",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "algo-ordenar-2-e3",
          prompt: "Completá la comparación que ordena los vecinos de menor a mayor:",
          codeTemplate: [
            "INICIO",
            "  numeros <- [2, 5, 1]",
            "  PARA i <- 1 HASTA LONGITUD(numeros) - 1 HACER",
            "    PARA j <- 1 HASTA LONGITUD(numeros) - i HACER",
            "      SI numeros[j] ___ numeros[j + 1] ENTONCES",
            "        aux <- numeros[j]",
            "        numeros[j] <- numeros[j + 1]",
            "        numeros[j + 1] <- aux",
            "      FIN SI",
            "    FIN PARA",
            "  FIN PARA",
            "  ESCRIBIR numeros[1], \" \", numeros[2], \" \", numeros[3]",
            "FIN"
          ],
          blanks: [{ options: [">", "<", "=="], correctIndex: 0 }],
          explanation:
            "Para ordenar de menor a mayor se cambian los vecinos cuando el de la izquierda es mayor. El error típico es usar < y ordenar de mayor a menor o comparar por igualdad.",
          concept: "orden-burbuja",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "modificar-lista",
            "longitud-lista",
            "para-bucle",
            "bucle-anidado",
            "comparaciones",
            "condicion-si",
            "variables-auxiliares",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-ordenar-3",
      title: "Ordenar por inserción",
      summary:
        "La inserción toma cada valor y lo ubica entre los ya ordenados, corriendo a la derecha los mayores.",
      cards: [
        {
          title: "Insertar en su lugar",
          text: "La ordenación por inserción toma cada valor y lo inserta en el lugar que le corresponde entre los que ya están ordenados, como cuando acomodás cartas en la mano.",
          visual: "insertion-sort",
          teaches: ["orden-insercion", "ordenar-lista"]
        },
        {
          title: "Correr los mayores",
          text: "Para hacer lugar se guarda el valor en una variable auxiliar y se corren a la derecha los valores mayores. Al final se coloca el valor guardado en el hueco.",
          visual: "insertion-sort",
          teaches: ["orden-insercion", "variables-auxiliares"]
        },
        {
          title: "Ejemplo",
          text: "La inserción toma cada valor y lo ubica entre los que ya están ordenados. Mirá cómo el 1 llega al principio y la lista queda ordenada.",
          code: [
            "INICIO",
            "  datos <- [5, 2, 4, 1]",
            "  PARA i <- 2 HASTA LONGITUD(datos) HACER",
            "    clave <- datos[i]",
            "    j <- i - 1",
            "    MIENTRAS j >= 1 Y datos[j] > clave HACER",
            "      datos[j + 1] <- datos[j]",
            "      j <- j - 1",
            "    FIN MIENTRAS",
            "    datos[j + 1] <- clave",
            "  FIN PARA",
            "  ESCRIBIR datos[1], \" \", datos[2], \" \", datos[3], \" \", datos[4]",
            "FIN"
          ],
          output: ["1 2 4 5"],
          visual: "insertion-sort",
          teaches: ["orden-insercion", "variables-auxiliares"]
        },
        {
          title: "Inserción paso a paso",
          text: "Inserción con 3, 1 y 2: tomás el 1, corrés el 3 a la derecha y queda 1, 3, 2; tomás el 2, corrés el 3 y queda 1, 2, 3.",
          visual: "insertion-sort",
          teaches: ["orden-insercion"]
        }
      ],
      soundscape: "terminal",
      difficulty: 133,
      exercises: [
        {
          kind: "mc",
          id: "algo-ordenar-3-e1",
          prompt: "¿Qué hace la ordenación por inserción con cada valor?",
          options: ["Lo inserta en su lugar entre los valores ya ordenados", "Lo manda al final de la lista sin comparar con nadie", "Lo intercambia solo con el primer valor de la lista", "Lo divide en dos mitades antes de ubicarlo"],
          correctIndex: 0,
          explanation:
            "La inserción toma cada valor nuevo y lo ubica entre los que ya están ordenados, corriendo los mayores. El error típico es confundirla con selección o con burbujeo.",
          concept: "orden-insercion",
          requires: ["ordenar-lista", "listas"]
        },
        {
          kind: "predict_output",
          id: "algo-ordenar-3-e2",
          prompt: "¿Cómo queda ordenada la lista después de la inserción?",
          code: [
            "INICIO",
            "  numeros <- [4, 1, 3]",
            "  PARA i <- 2 HASTA LONGITUD(numeros) HACER",
            "    clave <- numeros[i]",
            "    j <- i - 1",
            "    MIENTRAS j >= 1 Y numeros[j] > clave HACER",
            "      numeros[j + 1] <- numeros[j]",
            "      j <- j - 1",
            "    FIN MIENTRAS",
            "    numeros[j + 1] <- clave",
            "  FIN PARA",
            "  ESCRIBIR numeros[1], \" \", numeros[2], \" \", numeros[3]",
            "FIN"
          ],
          acceptedOutputs: ["1 3 4"],
          explanation:
            "La inserción acomoda el 1 al principio y después ubica el 3 entre el 1 y el 4. El error típico es dejar de correr valores antes de llegar a la primera posición.",
          concept: "orden-insercion",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "modificar-lista",
            "longitud-lista",
            "para-bucle",
            "mientras-bucle",
            "operadores-logicos",
            "comparaciones",
            "condicion-si",
            "variables-auxiliares",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "algo-ordenar-3-e3",
          prompt: "Completá la condición que corre los valores mayores que la clave:",
          codeTemplate: [
            "INICIO",
            "  numeros <- [3, 1]",
            "  PARA i <- 2 HASTA LONGITUD(numeros) HACER",
            "    clave <- numeros[i]",
            "    j <- i - 1",
            "    MIENTRAS ___ HACER",
            "      numeros[j + 1] <- numeros[j]",
            "      j <- j - 1",
            "    FIN MIENTRAS",
            "    numeros[j + 1] <- clave",
            "  FIN PARA",
            "  ESCRIBIR numeros[1], \" \", numeros[2]",
            "FIN"
          ],
          blanks: [
            {
              options: ["j >= 1 Y numeros[j] < clave", "j >= 1 Y numeros[j] > clave", "j >= 0 Y numeros[j] > clave"],
              correctIndex: 1
            }
          ],
          explanation:
            "Hay que correr mientras j siga dentro de la lista y el valor sea mayor que la clave. El error típico es dejar j llegar a cero y leer una posición que no existe, o invertir la comparación.",
          concept: "orden-insercion",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "modificar-lista",
            "longitud-lista",
            "para-bucle",
            "mientras-bucle",
            "operadores-logicos",
            "comparaciones",
            "condicion-si",
            "variables-auxiliares",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-ordenar-4",
      title: "Escribir y comparar ordenamientos",
      summary:
        "Selección, burbujeo e inserción dejan la lista ordenada con estrategias distintas que conviene comparar.",
      cards: [
        {
          title: "Los tres ordenan distinto",
          text: "Selección busca el menor y lo intercambia; burbujeo compara vecinos y los intercambia; inserción corre mayores e inserta. Los tres dejan la lista ordenada.",
          visual: "selection-sort",
          teaches: ["comparar-ordenamientos", "orden-seleccion", "orden-burbuja", "orden-insercion"]
        },
        {
          title: "Cuánto recorre cada uno",
          text: "Los tres comparan valores de a dos. Selección y burbujeo recorren casi toda la lista aunque ya esté ordenada; inserción aprovecha lo que ya está en orden.",
          visual: "bubble-sort",
          teaches: ["comparar-ordenamientos"]
        },
        {
          title: "Ejemplo",
          text: "Mirá cómo el burbujeo cambia dos vecinos solo cuando están al revés y deja la lista ordenada.",
          code: [
            "INICIO",
            "  datos <- [3, 1]",
            "  SI datos[1] > datos[2] ENTONCES",
            "    aux <- datos[1]",
            "    datos[1] <- datos[2]",
            "    datos[2] <- aux",
            "  FIN SI",
            "  ESCRIBIR datos[1], \" \", datos[2]",
            "FIN"
          ],
          output: ["1 3"],
          visual: "bubble-sort",
          teaches: ["comparar-ordenamientos", "orden-burbuja"]
        }
      ],
      soundscape: "network",
      difficulty: 134,
      exercises: [
        {
          kind: "mc",
          id: "algo-ordenar-4-e1",
          prompt:
            "¿Cuál de los tres ordenamientos busca el menor de la parte sin ordenar en cada vuelta?",
          options: ["Los tres, porque todos usan el mismo intercambio", "La selección, porque elige el menor y lo cambia al frente", "El burbujeo, porque intercambia vecinos al revés", "La inserción, porque corre valores mayores en cada vuelta"],
          correctIndex: 1,
          explanation:
            "Selección dedica cada vuelta a encontrar el menor de la parte pendiente y llevarlo al frente. El error típico es atribuirle a burbujeo o a inserción esa búsqueda del menor.",
          concept: "comparar-ordenamientos",
          requires: ["orden-seleccion", "orden-burbuja", "orden-insercion"]
        },
        {
          kind: "mc",
          id: "algo-ordenar-4-e2",
          prompt:
            "¿Qué ordenamiento corre hacia la derecha solo los valores mayores que el que está insertando?",
          options: ["El burbujeo, porque cambia siempre los vecinos", "Los tres, porque todos corren valores a la derecha", "La inserción, porque abre el hueco justo", "La selección, porque busca el menor de la lista"],
          correctIndex: 2,
          explanation:
            "La inserción corre solo los valores mayores que la clave para hacerle lugar. El error típico es pensar que selección y burbujeo también corren valores en bloque.",
          concept: "comparar-ordenamientos",
          requires: ["orden-seleccion", "orden-burbuja", "orden-insercion"]
        },
        {
          kind: "fill_blank",
          id: "algo-ordenar-4-e3",
          prompt: "Completá la comparación de selección que busca el menor:",
          codeTemplate: [
            "INICIO",
            "  numeros <- [3, 1]",
            "  PARA i <- 1 HASTA LONGITUD(numeros) - 1 HACER",
            "    menor <- i",
            "    PARA j <- i + 1 HASTA LONGITUD(numeros) HACER",
            "      SI numeros[j] ___ numeros[menor] ENTONCES",
            "        menor <- j",
            "      FIN SI",
            "    FIN PARA",
            "    aux <- numeros[i]",
            "    numeros[i] <- numeros[menor]",
            "    numeros[menor] <- aux",
            "  FIN PARA",
            "  ESCRIBIR numeros[1], \" \", numeros[2]",
            "FIN"
          ],
          blanks: [{ options: [">", "==", "<"], correctIndex: 2 }],
          explanation:
            "Selección cambia el menor cuando encuentra un valor menor que el guardado en numeros[menor]. El error típico es usar > y ordenar la lista de mayor a menor.",
          concept: "comparar-ordenamientos",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "modificar-lista",
            "longitud-lista",
            "para-bucle",
            "bucle-anidado",
            "comparaciones",
            "condicion-si",
            "variables-auxiliares",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-ordenar-5",
      title: "Ordenar en un caso nuevo",
      summary:
        "Ordenar precios permite usarlos mejor y habilita la búsqueda binaria; probar repetidos y vecinos ayuda a revisar el resultado.",
      cards: [
        {
          title: "Ordenar para buscar mejor",
          text: "Ordenar una lista de precios sirve para comparar y para poder usar búsqueda binaria después. Sin orden, la búsqueda binaria no se puede aplicar.",
          visual: "binary-search",
          teaches: ["uso-orden", "ordenar-lista", "busqueda-binaria", "lista-ordenada"]
        },
        {
          title: "Cuánto cuesta cada uno",
          text: "En nuestra versión, selección y burbujeo hacen siempre unas n por n comparaciones, aunque la lista ya esté ordenada; inserción hace menos comparaciones si está casi ordenada. Probá repetidos y un par al revés.",
          visual: "selection-sort",
          teaches: ["uso-orden", "comparar-ordenamientos"]
        },
        {
          title: "Ejemplo",
          text: "El programa revisa si la lista ya está ordenada comparando sus dos valores. Mirá qué mensaje muestra.",
          code: [
            "INICIO",
            "  datos <- [2, 9]",
            "  SI datos[1] > datos[2] ENTONCES",
            "    ESCRIBIR \"Al revés\"",
            "  SI NO",
            "    ESCRIBIR \"En orden\"",
            "  FIN SI",
            "FIN"
          ],
          output: ["En orden"],
          visual: "selection-sort",
          teaches: ["uso-orden"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 135,
      exercises: [
        {
          kind: "mc",
          id: "algo-ordenar-5-e1",
          prompt:
            "Tenés precios <- [900, 250, 600] y querés usar búsqueda binaria. ¿Qué hacés primero?",
          options: ["Ordenar la lista de menor a mayor", "Recorrer la lista para encontrar el más caro", "Buscar cada precio con búsqueda lineal", "Cambiar la búsqueda por uno por uno"],
          correctIndex: 0,
          explanation:
            "La búsqueda binaria necesita una lista ordenada para saber de qué lado descartar. El error típico es usarla directamente en una lista desordenada y perder el valor.",
          concept: "uso-orden",
          requires: [
            "lista-ordenada",
            "busqueda-binaria",
            "ordenar-lista",
            "listas",
            "asignacion"
          ]
        },
        {
          kind: "fill_blank",
          id: "algo-ordenar-5-e2",
          prompt: "Completá la comparación que cambia los vecinos si están al revés en [5, 2]:",
          codeTemplate: [
            "INICIO",
            "  numeros <- [5, 2]",
            "  SI numeros[1] ___ numeros[2] ENTONCES",
            "    aux <- numeros[1]",
            "    numeros[1] <- numeros[2]",
            "    numeros[2] <- aux",
            "  FIN SI",
            "  ESCRIBIR numeros[1], \" \", numeros[2]",
            "FIN"
          ],
          blanks: [{ options: [">", "<", "=="], correctIndex: 0 }],
          explanation:
            "El burbujeo cambia los vecinos cuando el de la izquierda es mayor que el de la derecha. El error típico es usar < y dejar la lista al revés o == y no cambiar nada.",
          concept: "uso-orden",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "condicion-si",
            "comparaciones",
            "variables-auxiliares",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "algo-ordenar-5-e3",
          prompt:
            "Después de ordenar [4, 1, 3] obtuviste [1, 3, 4]. ¿Qué caso conviene probar además?",
          options: ["Uno con valores repetidos como [2,2,1]", "Solo el mismo caso otra vez para confirmar", "Solo uno con [1, 3, 4] otra vez", "Ninguno, con un caso ya alcanza"],
          correctIndex: 0,
          explanation:
            "Un caso con repetidos explora otra situación normal del ordenamiento y suele revelar errores. El error típico es probar solo valores distintos y dar el algoritmo por bueno.",
          concept: "uso-orden",
          requires: ["caso-normal", "caso-borde", "ordenar-lista", "listas"]
        },
        {
          kind: "write_code",
          id: "algo-ordenar-5-e4",
          prompt: "Leé dos números y mostralos de menor a mayor, uno por línea. Si están al revés, intercambialos con una variable auxiliar.",
          tests: [
            { inputs: ["9", "4"], output: ["4", "9"] },
            { inputs: ["2", "6"], output: ["2", "6"] },
            { inputs: ["5", "5"], output: ["5", "5"] }
          ],
          solution: [
            "INICIO",
            "  LEER a",
            "  LEER b",
            "  SI a > b ENTONCES",
            "    aux <- a",
            "    a <- b",
            "    b <- aux",
            "  FIN SI",
            "  ESCRIBIR a",
            "  ESCRIBIR b",
            "FIN"
          ],
          explanation: "aux guarda el primer valor antes de pisarlo. El error típico es hacer a <- b y b <- a, y quedarse con dos números iguales.",
          concept: "variables-auxiliares",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "comparaciones"]
        }
      ]
    }
  ]
};
