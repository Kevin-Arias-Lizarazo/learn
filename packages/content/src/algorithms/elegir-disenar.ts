import type { Topic } from "@learn/shared";

/** Elegir y diseñar */
export const elegirDisenar: Topic = {
  id: "algo-elegir",
  title: "Elegir y diseñar",
  description:
    "Diseñar soluciones con fuerza bruta o dividir y conquistar, comparar dos soluciones al mismo problema y elegir con supuestos.",
  lessons: [
    {
      id: "algo-elegir-1",
      title: "Qué es diseñar una solución",
      summary:
        "Diseñar un algoritmo es entender el problema, elegir una estrategia como la fuerza bruta y revisar sus supuestos y su resultado.",
      cards: [
        {
          title: "Entender antes de elegir",
          text: "Diseñar un algoritmo es entender qué entra y qué sale, elegir una estrategia y revisar sus supuestos. Antes de escribir código, decidí qué problema resolvés y con qué datos.",
          visual: "test-cases",
          teaches: ["disenar-algoritmo"]
        },
        {
          title: "Fuerza bruta",
          text: "La fuerza bruta prueba todas las posibilidades una por una, sin atajos. Es fácil de entender y suele servir de primera solución para comparar.",
          visual: "linear-search",
          teaches: ["fuerza-bruta"]
        },
        {
          title: "Ejemplo",
          text: "La fuerza bruta prueba todas las posiciones, una por una, y muestra dónde está el 7.",
          code: [
            "INICIO",
            "  datos <- [2, 9, 7]",
            "  buscado <- 7",
            "  PARA i <- 1 HASTA LONGITUD(datos) HACER",
            "    SI datos[i] == buscado ENTONCES",
            "      ESCRIBIR i",
            "    FIN SI",
            "  FIN PARA",
            "FIN"
          ],
          output: ["3"],
          visual: "linear-search",
          teaches: ["disenar-algoritmo", "fuerza-bruta"]
        }
      ],
      soundscape: "orbit",
      difficulty: 146,
      exercises: [
        {
          kind: "mc",
          id: "algo-elegir-1-e1",
          prompt: "¿Qué es una solución por fuerza bruta?",
          options: ["Mirar solo el primer dato de la entrada", "Probar todas las posibilidades una por una", "Repetir el mismo paso hasta que aparezca la respuesta", "Usar siempre la fórmula más corta posible"],
          correctIndex: 1,
          explanation:
            "La fuerza bruta recorre todas las posibilidades sin intentar atajos. El error típico es creer que alcanza con mirar un solo dato.",
          concept: "fuerza-bruta",
          requires: ["disenar-algoritmo"]
        },
        {
          kind: "mc",
          id: "algo-elegir-1-e2",
          prompt: "Antes de elegir una estrategia, ¿qué conviene hacer?",
          options: ["Elegir la primera idea que se te ocurra", "Copiar la solución de otro problema parecido", "Entender qué datos entran y qué resultado se espera", "Empezar a escribir el código antes de mirar los datos"],
          correctIndex: 2,
          explanation:
            "Sin saber qué entra y qué resultado se pide es imposible elegir una estrategia con sentido. El error típico es empezar a escribir pasos antes de entender el problema.",
          concept: "disenar-algoritmo",
          requires: ["fuerza-bruta"]
        },
        {
          kind: "predict_output",
          id: "algo-elegir-1-e3",
          prompt: "¿Qué total suma la fuerza bruta al multiplicar todos los pares de 2 y 5?",
          code: [
            "INICIO",
            "  valores <- [2, 5]",
            "  suma <- 0",
            "  PARA i <- 1 HASTA LONGITUD(valores) HACER",
            "    PARA j <- 1 HASTA LONGITUD(valores) HACER",
            "      suma <- suma + valores[i] * valores[j]",
            "    FIN PARA",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          acceptedOutputs: ["49"],
          explanation:
            "La fuerza bruta multiplica cada valor por cada uno, incluidos los pares repetidos, y suma 4 + 10 + 10 + 25. El error típico es saltear los pares con el mismo valor.",
          concept: "fuerza-bruta",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "bucle-anidado",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-elegir-2",
      title: "Dividir y conquistar",
      summary:
        "Dividir y conquistar parte un problema en casos más chicos, resuelve cada parte y une las respuestas.",
      cards: [
        {
          title: "Partir el problema",
          text: "Dividir y conquistar parte un problema en casos más chicos, resuelve cada parte y junta las respuestas. Para el mayor de 4, 9, 2 y 7, buscás el mayor de cada mitad y te quedás con el más grande.",
          visual: "divide-conquer",
          teaches: ["dividir-conquistar", "unir-soluciones", "dividir-problema"]
        },
        {
          title: "Resolver cada mitad",
          text: "La división sirve si las partes son más fáciles que el problema original. En la lista 4, 9, 2 y 7 cada mitad tiene dos valores y después se unen sus mayores para obtener 9.",
          visual: "divide-conquer",
          teaches: ["dividir-conquistar", "unir-soluciones"]
        },
        {
          title: "Cómo trabaja la función",
          text: "La función recibe la lista, inicio y fin. Si inicio y fin coinciden devuelve ese valor; si no, parte en dos mitades, busca el mayor de cada una y los junta.",
          visual: "divide-conquer",
          teaches: ["dividir-conquistar", "unir-soluciones", "recursion"]
        },
        {
          title: "Ejemplo",
          text: "La función parte la lista en dos mitades, busca el mayor de cada una y los junta en 9.",
          code: [
            "FUNCION mayor(datos, inicio, fin)",
            "  SI inicio == fin ENTONCES",
            "    RETORNAR datos[inicio]",
            "  FIN SI",
            "  medio <- (inicio + fin) DIV 2",
            "  izquierda <- mayor(datos, inicio, medio)",
            "  derecha <- mayor(datos, medio + 1, fin)",
            "  SI izquierda > derecha ENTONCES",
            "    RETORNAR izquierda",
            "  FIN SI",
            "  RETORNAR derecha",
            "FIN FUNCION",
            "INICIO",
            "  datos <- [4, 9, 2, 7]",
            "  ESCRIBIR mayor(datos, 1, 4)",
            "FIN"
          ],
          output: ["9"],
          visual: "divide-conquer",
          teaches: ["dividir-conquistar", "unir-soluciones"]
        }
      ],
      soundscape: "memory",
      difficulty: 147,
      exercises: [
        {
          kind: "mc",
          id: "algo-elegir-2-e1",
          prompt: "¿Qué hace dividir y conquistar?",
          options: ["Prueba todas las posibilidades una por una", "Repite el mismo problema sin achicarlo nunca", "Ordena la lista antes de mirar el problema", "Parte el problema, resuelve las partes y las une"],
          correctIndex: 3,
          explanation:
            "Dividir y conquistar achica el problema en partes, las resuelve y combina los resultados. El error típico es confundirlo con la fuerza bruta que prueba todo sin dividir.",
          concept: "dividir-conquistar",
          requires: ["unir-soluciones", "dividir-problema"]
        },
        {
          kind: "mc",
          id: "algo-elegir-2-e2",
          prompt:
            "En una búsqueda binaria sobre una lista ordenada, ¿dónde está la parte de dividir y conquistar?",
          options: ["Cada paso parte el rango de búsqueda en dos mitades", "Cada paso ordena la lista antes de buscar el valor", "Cada paso prueba todas las posiciones una por una", "Cada paso suma todos los valores de la lista"],
          correctIndex: 0,
          explanation:
            "La búsqueda binaria divide el rango en dos y descarta una mitad en cada vuelta. El error típico es creer que ordena la lista en cada paso.",
          concept: "dividir-conquistar",
          requires: ["busqueda-binaria", "lista-ordenada"]
        },
        {
          kind: "mc",
          id: "algo-elegir-2-e3",
          prompt:
            "¿Por qué una división no sirve si las partes siguen siendo tan difíciles como el problema original?",
          options: ["Porque el resultado se pierde al juntar las partes", "Porque no se achica el trabajo y no hay avance", "Porque el problema se vuelve más fácil solo", "Porque las partes resuelven otro problema distinto"],
          correctIndex: 1,
          explanation:
            "Para que dividir sirva, cada parte debe ser más chica y fácil que el problema original. El error típico es dividir sin achicar el trabajo y quedar en un ciclo.",
          concept: "dividir-conquistar",
          requires: ["unir-soluciones", "dividir-problema"]
        }
      ]
    },
    {
      id: "algo-elegir-3",
      title: "Escribir y comparar soluciones",
      summary:
        "Para el mismo problema puede haber varias soluciones correctas; se comparan supuestos, crecimiento en el peor caso y claridad.",
      cards: [
        {
          title: "Dos soluciones, mismo problema",
          text: "Para el mismo problema puede haber varias soluciones: una búsqueda lineal revisa uno por uno y una búsqueda binaria parte en mitades si la lista está ordenada. Compará casos y pasos.",
          visual: "growth-curves",
          teaches: ["comparar-soluciones", "busqueda-lineal", "busqueda-binaria"]
        },
        {
          title: "Elegir con supuestos",
          text: "Elegir no es solo buscar la solución más corta: mirá qué supuestos pide, cuánto crece en el peor caso y cuánto cuesta entenderla. Si la lista no está ordenada, la búsqueda binaria no sirve.",
          visual: "growth-curves",
          teaches: ["elegir-solucion", "comparar-soluciones"]
        },
        {
          title: "Ejemplo",
          text: "La función divide el número en mitades hasta llegar a 0 y cuenta cuántas veces pudo partir. Mirá el resultado para 8.",
          code: [
            "FUNCION mitad(n)",
            "  SI n == 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR 1 + mitad(n DIV 2)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR mitad(8)",
            "FIN"
          ],
          output: ["4"],
          visual: "growth-curves",
          teaches: ["comparar-soluciones", "crecimiento-logaritmico"]
        }
      ],
      soundscape: "terminal",
      difficulty: 148,
      exercises: [
        {
          kind: "mc",
          id: "algo-elegir-3-e1",
          prompt: "¿Cuándo conviene búsqueda binaria en lugar de búsqueda lineal?",
          options: ["Cuando el valor buscado no existe en la lista", "Cuando la lista tiene un solo valor para revisar", "Cuando la lista está ordenada y querés pocas comparaciones", "Cuando la lista está desordenada y no se puede tocar"],
          correctIndex: 2,
          explanation:
            "La búsqueda binaria aprovecha el orden para descartar mitades y hacer menos comparaciones. El error típico es usarla en listas desordenadas, donde el descarte pierde el valor.",
          concept: "elegir-solucion",
          requires: [
            "busqueda-binaria",
            "busqueda-lineal",
            "comparar-soluciones",
            "lista-ordenada"
          ]
        },
        {
          kind: "fill_blank",
          id: "algo-elegir-3-e2",
          prompt: "Completá lo que devuelve el algoritmo cuando la mitad izquierda no es mayor que la derecha:",
          codeTemplate: [
            "FUNCION mayor(lista, inicio, fin)",
            "  SI inicio == fin ENTONCES",
            "    RETORNAR lista[inicio]",
            "  FIN SI",
            "  medio <- (inicio + fin) DIV 2",
            "  izq <- mayor(lista, inicio, medio)",
            "  der <- mayor(lista, medio + 1, fin)",
            "  SI izq > der ENTONCES",
            "    RETORNAR izq",
            "  FIN SI",
            "  RETORNAR ___",
            "FIN FUNCION",
            "INICIO",
            "  datos <- [2, 7, 4]",
            "  ESCRIBIR mayor(datos, 1, 3)",
            "FIN"
          ],
          blanks: [{ options: ["medio", "der", "izq"], correctIndex: 1 }],
          explanation:
            "Si la izquierda no es mayor, la respuesta es el resultado de la mitad derecha. El error típico es devolver izq o el medio y perder el valor mayor de la otra mitad.",
          concept: "comparar-soluciones",
          requires: [
            "estructura-algoritmo",
            "funcion",
            "fin-funcion",
            "retornar",
            "parametros",
            "llamada-funcion",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "comparaciones",
            "condicion-si",
            "division-entera",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "escribir-salida",
            "dividir-conquistar",
            "unir-soluciones",
            "recursion",
            "caso-base",
            "caso-recursivo"
          ]
        },
        {
          kind: "mc",
          id: "algo-elegir-3-e3",
          prompt:
            "Tenés una lista ordenada de 1000 nombres. ¿Qué solución conviene para buscar uno y por qué?",
          options: ["Búsqueda lineal: revisa mil nombres uno por uno", "Búsqueda lineal: porque no necesita orden en la lista", "Las dos hacen la misma cantidad de comparaciones", "Búsqueda binaria: pocas comparaciones y la lista ya está ordenada"],
          correctIndex: 3,
          explanation:
            "Con la lista ya ordenada, la búsqueda binaria descarta mitades y hace crecer mucho menos su trabajo. El error típico es elegir la lineal aunque el orden ya esté disponible.",
          concept: "comparar-soluciones",
          requires: [
            "busqueda-binaria",
            "busqueda-lineal",
            "lista-ordenada",
            "comparar-soluciones"
          ]
        }
      ]
    },
    {
      id: "algo-elegir-4",
      title: "Diseñar para un caso nuevo",
      summary:
        "Antes de escribir código se elige la estrategia según los datos, se lista qué casos pueden aparecer y se revisa si la lista está ordenada.",
      cards: [
        {
          title: "Elegir según los datos",
          text: "Si los datos están ordenados y hay que buscar muchas veces, conviene una solución que descarte mitades. Si están desordenados, primero hay que ordenarlos o buscar uno por uno.",
          visual: "divide-conquer",
          teaches: ["uso-diseno", "elegir-solucion", "lista-ordenada"]
        },
        {
          title: "Plan antes de código",
          text: "Para diseñar una solución escribí qué datos tenés, qué resultado querés, qué casos pueden aparecer y qué estrategia elegís. Recién después escribí el algoritmo.",
          visual: "test-cases",
          teaches: ["uso-diseno", "disenar-algoritmo"]
        },
        {
          title: "Ejemplo",
          text: "El programa revisa si cada par vecino está en orden y marca la lista como desordenada si encuentra uno al revés. Mirá el resultado.",
          code: [
            "INICIO",
            "  numeros <- [2, 5, 4]",
            "  ordenada <- 1",
            "  PARA i <- 1 HASTA LONGITUD(numeros) - 1 HACER",
            "    SI numeros[i] > numeros[i + 1] ENTONCES",
            "      ordenada <- 0",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR ordenada",
            "FIN"
          ],
          output: ["0"],
          visual: "list-traverse",
          teaches: ["uso-diseno", "lista-ordenada"]
        }
      ],
      soundscape: "network",
      difficulty: 149,
      exercises: [
        {
          kind: "mc",
          id: "algo-elegir-4-e1",
          prompt:
            "Tenés datos desordenados y querés buscar un valor una sola vez. ¿Qué conviene hacer primero?",
          options: ["Buscar uno por uno sin gastar en ordenar", "Ordenar siempre porque la búsqueda binaria es rápida", "Usar búsqueda binaria aunque la lista no esté ordenada", "Sumar todos los valores antes de buscar el dato"],
          correctIndex: 0,
          explanation:
            "Para una sola búsqueda en datos desordenados, recorrer una vez suele costar menos que ordenar primero. El error típico es ordenar siempre sin mirar cuántas búsquedas se harán.",
          concept: "uso-diseno",
          requires: [
            "lista-ordenada",
            "busqueda-lineal",
            "busqueda-binaria",
            "comparar-soluciones"
          ]
        },
        {
          kind: "predict_output",
          id: "algo-elegir-4-e2",
          prompt: "¿Cuántos pares vecinos están fuera de orden en la lista?",
          code: [
            "INICIO",
            "  numeros <- [4, 1, 6, 2]",
            "  cont <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) - 1 HACER",
            "    SI numeros[i] > numeros[i + 1] ENTONCES",
            "      cont <- cont + 1",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR cont",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation:
            "Los pares 4 con 1 y 6 con 2 están al revés, así que el contador sube dos veces. El error típico es revisar todos los pares y no solo los vecinos.",
          concept: "uso-diseno",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "algo-elegir-4-e3",
          prompt: "Completá la comparación que detecta si la lista ordenada tiene un par al revés:",
          codeTemplate: [
            "INICIO",
            "  numeros <- [2, 2, 5]",
            "  ordenada <- 1",
            "  PARA i <- 1 HASTA LONGITUD(numeros) - 1 HACER",
            "    SI numeros[i] ___ numeros[i + 1] ENTONCES",
            "      ordenada <- 0",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR ordenada",
            "FIN"
          ],
          blanks: [{ options: ["<", "==", ">"], correctIndex: 2 }],
          explanation:
            "Un par está al revés cuando el valor de la izquierda es mayor que el de la derecha. El error típico es usar < o == y marcar como desordenada una lista que ya está en orden.",
          concept: "uso-diseno",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-elegir-5",
      title: "Elegir y diseñar juntos",
      summary:
        "Repaso de estrategias: fuerza bruta, dividir y conquistar, recursión y bucles, comparando soluciones con sus supuestos.",
      cards: [
        {
          title: "Repaso de estrategias",
          text: "Fuerza bruta prueba todo; dividir y conquistar parte y une; la recursión se apoya en un caso base; un bucle repite con un contador. Elegí según los datos y el peor caso.",
          visual: "divide-conquer",
          teaches: ["repaso-diseno", "fuerza-bruta", "dividir-conquistar"]
        },
        {
          title: "Comparar antes de elegir",
          text: "Antes de elegir compará supuestos, crecimiento en el peor caso y cuánto se entiende cada solución. Una solución con menos pasos puede no servir si los datos no cumplen su supuesto.",
          visual: "growth-curves",
          teaches: ["repaso-diseno", "comparar-soluciones", "elegir-solucion"]
        },
        {
          title: "Ejemplo",
          text: "Junta dos mitades ya resueltas en un caso chico; mirá el mayor que devuelve.",
          code: [
            "FUNCION mayor(a, b)",
            "  SI a > b ENTONCES",
            "    RETORNAR a",
            "  FIN SI",
            "  RETORNAR b",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR mayor(4, 9)",
            "FIN"
          ],
          output: ["9"],
          visual: "algorithm-properties",
          teaches: ["repaso-diseno", "dividir-conquistar", "unir-soluciones"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 150,
      exercises: [
        {
          kind: "mc",
          id: "algo-elegir-5-e1",
          prompt:
            "Para buscar un valor en una lista ordenada muchas veces, ¿qué solución conviene y por qué?",
          options: ["Búsqueda binaria: ordena la lista en cada búsqueda", "Búsqueda binaria: parte en mitades y respeta el orden", "Fuerza bruta: prueba todas las posiciones una por una", "Búsqueda lineal: recorre todo sin usar el orden"],
          correctIndex: 1,
          explanation:
            "Con una lista ordenada y muchas búsquedas, la binaria aprovecha el orden para descartar mitades. El error típico es elegir recorrer todo aunque el orden ya esté disponible.",
          concept: "repaso-diseno",
          requires: [
            "fuerza-bruta",
            "dividir-conquistar",
            "busqueda-binaria",
            "busqueda-lineal",
            "lista-ordenada",
            "comparar-soluciones",
            "recursion"
          ]
        },
        {
          kind: "mc",
          id: "algo-elegir-5-e2",
          prompt:
            "Tenés dos soluciones correctas para el mismo problema. ¿Qué conviene comparar para elegir?",
          options: ["Supuestos, crecimiento en el peor caso y claridad", "Solo qué tan largo es el código", "Solo cuántas veces la ejecutaste en tu máquina", "Solo qué tan difícil es de leer"],
          correctIndex: 0,
          explanation:
            "Comparar supuestos, crecimiento y claridad ayuda a elegir la solución que sirve para los datos reales. El error típico es mirar solo segundos de una prueba en tu máquina.",
          concept: "comparar-soluciones",
          requires: ["elegir-solucion", "notacion-o", "disenar-algoritmo"]
        },
        {
          kind: "predict_output",
          id: "algo-elegir-5-e3",
          prompt: "¿Qué total devuelve la función al unir las mitades de la lista?",
          code: [
            "FUNCION sumaMitades(lista, inicio, fin)",
            "  SI inicio == fin ENTONCES",
            "    RETORNAR lista[inicio]",
            "  FIN SI",
            "  medio <- (inicio + fin) DIV 2",
            "  izquierda <- sumaMitades(lista, inicio, medio)",
            "  derecha <- sumaMitades(lista, medio + 1, fin)",
            "  RETORNAR izquierda + derecha",
            "FIN FUNCION",
            "INICIO",
            "  datos <- [1, 2, 3, 4]",
            "  ESCRIBIR sumaMitades(datos, 1, 4)",
            "FIN"
          ],
          acceptedOutputs: ["10"],
          explanation:
            "Cada mitad suma sus valores y al final se unen las dos respuestas: 1 + 2 + 3 + 4 da 10. El error típico es olvidar una mitad al juntar o cortar el caso base antes de tiempo.",
          concept: "repaso-diseno",
          requires: [
            "estructura-algoritmo",
            "funcion",
            "fin-funcion",
            "retornar",
            "parametros",
            "llamada-funcion",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "comparaciones",
            "condicion-si",
            "division-entera",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "escribir-salida",
            "dividir-conquistar",
            "unir-soluciones",
            "recursion",
            "caso-base",
            "caso-recursivo"
          ]
        },
        {
          kind: "write_code",
          id: "algo-elegir-5-e4",
          prompt: "Leé un presupuesto. Mostrá el precio más alto de la lista que se pueda pagar, o 0 si no alcanza para ninguno.",
          starter: [
            "INICIO",
            "  precios <- [80, 35, 120, 60]",
            "FIN"
          ],
          tests: [
            { inputs: ["100"], output: ["80"] },
            { inputs: ["60"], output: ["60"] },
            { inputs: ["20"], output: ["0"] },
            { inputs: ["500"], output: ["120"] }
          ],
          solution: [
            "INICIO",
            "  precios <- [80, 35, 120, 60]",
            "  LEER dinero",
            "  mejor <- 0",
            "  PARA i <- 1 HASTA LONGITUD(precios) HACER",
            "    SI precios[i] <= dinero Y precios[i] > mejor ENTONCES",
            "      mejor <- precios[i]",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR mejor",
            "FIN"
          ],
          explanation: "Se recorre una vez y se guarda el mejor que entra en el presupuesto. El error típico es cortar en el primero que alcanza.",
          concept: "disenar-algoritmo",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "para-bucle", "operadores-logicos", "listas", "posicion-lista", "longitud-lista", "comparaciones"]
        }
      ]
    }
  ]
};
