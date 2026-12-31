import type { Topic } from "@learn/shared";

/** Recursión */
export const recursion: Topic = {
  id: "algo-recursion",
  title: "Recursión",
  description:
    "Funciones que se llaman a sí mismas: caso base, caso recursivo, pila de llamadas, errores sin base y cuándo conviene un bucle.",
  lessons: [
    {
      id: "algo-recursion-1",
      title: "Qué es la recursión",
      summary:
        "Una función recursiva se llama a sí misma con un caso más chico hasta llegar a un caso base que la corta.",
      cards: [
        {
          title: "Caso base y caso recursivo",
          text: "Una función recursiva se llama a sí misma para resolver un caso más chico. El caso base corta la cadena y el caso recursivo da el paso; las llamadas se apilan y vuelven una por una.",
          visual: "recursion-stack",
          teaches: ["recursion", "caso-base", "caso-recursivo", "pila-llamadas"]
        },
        {
          title: "Qué es el factorial",
          text: "El factorial de n multiplica todos los números de 1 a n; por ejemplo, el factorial de 3 es 1 * 2 * 3 = 6. El factorial de 0 es 1.",
          visual: "recursion-stack",
          teaches: ["factorial", "caso-base"]
        },
        {
          title: "El caso recursivo",
          text: "El factorial de n se define como n por el factorial de n - 1, y el factorial de 0 es 1. Ese caso base evita que la función siga llamándose.",
          visual: "recursion-stack",
          teaches: ["recursion", "caso-base", "caso-recursivo"]
        },
        {
          title: "Ejemplo",
          text: "La función se llama con un número más chico hasta llegar al caso base. Mirá qué devuelve el factorial de 3.",
          code: [
            "FUNCION factorial(n)",
            "  SI n == 0 ENTONCES",
            "    RETORNAR 1",
            "  FIN SI",
            "  RETORNAR n * factorial(n - 1)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR factorial(3)",
            "FIN"
          ],
          output: ["6"],
          visual: "recursion-stack",
          teaches: ["recursion", "caso-base", "caso-recursivo"]
        }
      ],
      soundscape: "orbit",
      difficulty: 141,
      exercises: [
        {
          kind: "mc",
          id: "algo-recursion-1-e1",
          prompt: "¿Qué parte de una función recursiva la hace terminar?",
          options: ["El caso base, que ya no se llama a sí misma", "El caso recursivo, que repite la llamada", "La variable que guarda el resultado final", "La línea FIN FUNCION que cierra la función"],
          correctIndex: 0,
          explanation:
            "El caso base tiene una respuesta directa y no vuelve a llamar a la función. El error típico es confundir el caso base con el caso recursivo que hace la llamada.",
          concept: "recursion",
          requires: ["caso-base", "caso-recursivo", "estructura-algoritmo", "funcion", "fin-funcion"]
        },
        {
          kind: "predict_output",
          id: "algo-recursion-1-e2",
          prompt: "¿Qué valor devuelve la función multiplicar(3, 4)?",
          code: [
            "FUNCION multiplicar(a, b)",
            "  SI b == 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR a + multiplicar(a, b - 1)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR multiplicar(3, 4)",
            "FIN"
          ],
          acceptedOutputs: ["12"],
          explanation:
            "La función suma 3 cuatro veces mientras baja b hasta 0, así que devuelve 12. El error típico es olvidar el caso base o sumar una vez de más.",
          concept: "recursion",
          requires: [
            "estructura-algoritmo",
            "funcion",
            "fin-funcion",
            "retornar",
            "parametros",
            "llamada-funcion",
            "variables",
            "asignacion",
            "comparaciones",
            "condicion-si",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "escribir-salida",
            "recursion",
            "caso-base",
            "caso-recursivo"
          ]
        },
        {
          kind: "fill_blank",
          id: "algo-recursion-1-e3",
          prompt: "Completá el caso base que hace terminar la potencia:",
          codeTemplate: [
            "FUNCION potencia(base, exp)",
            "  SI exp == ___ ENTONCES",
            "    RETORNAR 1",
            "  FIN SI",
            "  RETORNAR base * potencia(base, exp - 1)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR potencia(2, 3)",
            "FIN"
          ],
          blanks: [{ options: ["2", "0", "1"], correctIndex: 1 }],
          explanation:
            "Con exponente 0 el resultado es 1 y la función no vuelve a llamarse. El error típico es cortar en 1 o en 2 y multiplicar una vez de menos.",
          concept: "recursion",
          requires: [
            "estructura-algoritmo",
            "funcion",
            "fin-funcion",
            "retornar",
            "parametros",
            "llamada-funcion",
            "variables",
            "comparaciones",
            "condicion-si",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "escribir-salida",
            "recursion",
            "caso-base",
            "caso-recursivo"
          ]
        }
      ]
    },
    {
      id: "algo-recursion-2",
      title: "Leer la pila de llamadas",
      summary:
        "Para leer una recursión se sigue la pila: las llamadas se apilan hasta el caso base y después vuelven en orden inverso.",
      cards: [
        {
          title: "Las llamadas se apilan",
          text: "Cuando una función recursiva se llama, la llamada queda esperando mientras corre la siguiente. Esa pila crece hasta el caso base y después las llamadas vuelven en orden inverso.",
          visual: "recursion-stack",
          teaches: ["leer-recursion", "pila-llamadas", "recursion"]
        },
        {
          title: "Seguir la vuelta",
          text: "Para leer una recursión anotá cada llamada con su valor de n, bajá hasta el caso base y después volvé multiplicando o sumando. La primera en volver es la última que se llamó.",
          visual: "recursion-stack",
          teaches: ["leer-recursion"]
        },
        {
          title: "Ejemplo",
          text: "La función suma baja de uno en uno hasta el caso base y después vuelve sumando. Mirá qué devuelve para 3.",
          code: [
            "FUNCION suma(n)",
            "  SI n == 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR n + suma(n - 1)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR suma(3)",
            "FIN"
          ],
          output: ["6"],
          visual: "recursion-stack",
          teaches: ["leer-recursion", "pila-llamadas"]
        },
        {
          title: "Traza de suma(3)",
          text: "La llamada con 3 baja a 2, después a 1 y a 0. Desde el caso base vuelve 0, después 1, después 3 y al final 6.",
          visual: "recursion-stack",
          teaches: ["leer-recursion", "pila-llamadas"]
        }
      ],
      soundscape: "memory",
      difficulty: 142,
      exercises: [
        {
          kind: "mc",
          id: "algo-recursion-2-e1",
          prompt: "En suma(3), que baja hasta suma(0), ¿en qué orden vuelven las llamadas?",
          options: ["Solo vuelve suma(0) y las demás se pierden", "Primero suma(0), después suma(1), suma(2) y suma(3)", "Primero suma(3), después suma(2), suma(1) y suma(0)", "Todas vuelven juntas al mismo tiempo"],
          correctIndex: 1,
          explanation:
            "La última llamada que llegó al caso base es la primera en devolver su valor, y así sube la pila. El error típico es leer el regreso en el mismo orden en que se hicieron las llamadas.",
          concept: "leer-recursion",
          requires: ["pila-llamadas", "recursion", "caso-base"]
        },
        {
          kind: "predict_output",
          id: "algo-recursion-2-e2",
          prompt: "La función fib es la sucesión de Fibonacci: cada valor es la suma de los dos anteriores. ¿Qué valor devuelve fib(4) al seguir la pila de llamadas?",
          code: [
            "FUNCION fib(n)",
            "  SI n <= 1 ENTONCES",
            "    RETORNAR n",
            "  FIN SI",
            "  RETORNAR fib(n - 1) + fib(n - 2)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR fib(4)",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation:
            "fib(4) junta fib(3) y fib(2), que devuelven 2 y 1 siguiendo el mismo caso base. El error típico es responder 5 por confundir la posición con un valor más alto.",
          concept: "leer-recursion",
          requires: [
            "estructura-algoritmo",
            "funcion",
            "fin-funcion",
            "retornar",
            "parametros",
            "llamada-funcion",
            "variables",
            "comparaciones",
            "condicion-si",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "escribir-salida",
            "recursion",
            "caso-base",
            "caso-recursivo",
            "pila-llamadas"
          ]
        },
        {
          kind: "fill_blank",
          id: "algo-recursion-2-e3",
          prompt: "Completá el paso recursivo que suma los primeros impares:",
          codeTemplate: [
            "FUNCION impares(n)",
            "  SI n == 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR ___ + impares(n - 1)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR impares(3)",
            "FIN"
          ],
          blanks: [
            {
              options: ["2 * n + 1", "n + n", "2 * n - 1"],
              correctIndex: 2
            }
          ],
          explanation:
            "Cada término suma el impar que corresponde a n: para n = 3 es 5, después 3 y 1. El error típico es usar 2 * n + 1 y desplazar todos los impares una posición.",
          concept: "leer-recursion",
          requires: [
            "estructura-algoritmo",
            "funcion",
            "fin-funcion",
            "retornar",
            "parametros",
            "llamada-funcion",
            "variables",
            "comparaciones",
            "condicion-si",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "escribir-salida",
            "recursion",
            "caso-base",
            "caso-recursivo",
            "pila-llamadas"
          ]
        }
      ]
    },
    {
      id: "algo-recursion-3",
      title: "Escribir una función recursiva",
      summary:
        "Para escribir una función recursiva se empieza por el caso base y se sigue con un caso recursivo que achica la entrada.",
      cards: [
        {
          title: "Escribir la base primero",
          text: "Para escribir una función recursiva empezás por el caso base: el valor de entrada que ya tiene respuesta sin llamar a nadie. Después escribís el caso recursivo con una entrada más chica.",
          visual: "recursion-stack",
          teaches: ["escribir-recursion", "caso-base", "caso-recursivo"]
        },
        {
          title: "Achicar la entrada",
          text: "Cada llamada recursiva debe acercarse al caso base, por ejemplo restando uno o dividiendo por dos. Si la entrada no se achica, la cadena de llamadas no termina.",
          visual: "recursion-stack",
          teaches: ["escribir-recursion"]
        },
        {
          title: "Ejemplo",
          text: "La función separa el último dígito y vuelve a llamarse con el número sin ese dígito. Mirá cuánto suma para 23.",
          code: [
            "FUNCION sumaDigitos(n)",
            "  SI n == 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR n MOD 10 + sumaDigitos(n DIV 10)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR sumaDigitos(23)",
            "FIN"
          ],
          output: ["5"],
          visual: "recursion-stack",
          teaches: ["escribir-recursion", "recursion", "caso-base", "caso-recursivo"]
        },
        {
          title: "Traza de sumaDigitos(23)",
          text: "La función toma el último dígito de 23, que es 3, y vuelve a llamarse con 2; al volver suma 3 + 2 y da 5.",
          visual: "recursion-stack",
          teaches: ["escribir-recursion", "recursion"]
        }
      ],
      soundscape: "terminal",
      difficulty: 143,
      exercises: [
        {
          kind: "mc",
          id: "algo-recursion-3-e1",
          prompt: "¿Qué debe hacer cada llamada recursiva para acercarse al caso base?",
          options: ["Agrandar la entrada en cada vuelta nueva", "Llamar a otra función que no sea recursiva", "Achicar la entrada, por ejemplo restando uno", "Mantener la misma entrada en cada llamada"],
          correctIndex: 2,
          explanation:
            "Si la entrada se achica en cada llamada, en algún momento alcanza el caso base. El error típico es dejar la entrada igual y generar llamadas infinitas.",
          concept: "escribir-recursion",
          requires: ["caso-base", "caso-recursivo", "recursion"]
        },
        {
          kind: "fill_blank",
          id: "algo-recursion-3-e2",
          prompt: "Completá el paso recursivo que cuenta hasta cero:",
          codeTemplate: [
            "FUNCION cuenta(n)",
            "  SI n == 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR ___",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR cuenta(4)",
            "FIN"
          ],
          blanks: [
            {
              options: ["1 + cuenta(n - 1)", "1 + cuenta(n)", "0 + cuenta(n - 1)"],
              correctIndex: 0
            }
          ],
          explanation:
            "La llamada con n - 1 acerca la entrada al caso base y suma uno por cada escalón. El error típico es llamar con la misma n y quedar en un ciclo sin fin.",
          concept: "escribir-recursion",
          requires: [
            "estructura-algoritmo",
            "funcion",
            "fin-funcion",
            "retornar",
            "parametros",
            "llamada-funcion",
            "variables",
            "comparaciones",
            "condicion-si",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "escribir-salida",
            "recursion",
            "caso-base",
            "caso-recursivo"
          ]
        },
        {
          kind: "mc",
          id: "algo-recursion-3-e3",
          prompt: "¿Cuál es el orden correcto para escribir una función recursiva?",
          options: ["Primero el caso recursivo y después el caso base", "Solo el caso recursivo sin una condición de corte", "Un bucle PARA que reemplace la llamada recursiva", "Primero el caso base y después el caso recursivo que achica"],
          correctIndex: 3,
          explanation:
            "Escribir primero el caso base asegura una salida directa antes de armar el paso recursivo. El error típico es escribir la llamada sin pensar cuándo se corta la cadena.",
          concept: "escribir-recursion",
          requires: ["caso-base", "caso-recursivo", "recursion", "para-bucle"]
        }
      ]
    },
    {
      id: "algo-recursion-4",
      title: "Recursión que no termina",
      summary:
        "Sin caso base o sin acercarse a él, la pila de llamadas crece sin fin; una recursión de uso real también se apoya en el caso base.",
      cards: [
        {
          title: "Falta el caso base",
          text: "Si una función recursiva no tiene caso base o la entrada no llega a él, cada llamada queda esperando y la pila crece sin fin. Decir caso base no alcanza: la entrada debe acercarse a él.",
          visual: "recursion-stack",
          teaches: ["recursion-sin-base", "caso-base", "pila-llamadas"]
        },
        {
          title: "Un caso nuevo: contar carpetas",
          text: "Para contar carpetas dentro de carpetas, una función puede contar una carpeta y llamarse para cada carpeta interior. El caso base es una carpeta vacía que devuelve 0.",
          visual: "recursion-stack",
          teaches: ["uso-recursion", "caso-base"]
        },
        {
          title: "Ejemplo",
          text: "La función se llama mientras n sea mayor o igual que 0 y termina al llegar a un negativo. Mirá la traza de llamadas que muestra.",
          code: [
            "FUNCION cuenta(n)",
            "  SI n >= 0 ENTONCES",
            "    ESCRIBIR n",
            "    RETORNAR cuenta(n - 1)",
            "  FIN SI",
            "  RETORNAR 0",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR cuenta(3)",
            "FIN"
          ],
          output: ["3", "2", "1", "0", "0"],
          visual: "recursion-stack",
          teaches: ["uso-recursion", "recursion"]
        },
        {
          title: "Así no: no termina",
          text: "Esto está mal: llama a la función con la misma n, nunca llega al caso base y la pila crece sin fin.",
          code: [
            "FUNCION cuenta(n)",
            "  SI n == 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR 1 + cuenta(n)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR cuenta(2)",
            "FIN"
          ],
          visual: "recursion-stack",
          teaches: ["recursion-sin-base", "pila-llamadas"]
        }
      ],
      soundscape: "network",
      difficulty: 144,
      exercises: [
        {
          kind: "mc",
          id: "algo-recursion-4-e1",
          prompt: "¿Qué pasa si una función recursiva no tiene caso base?",
          options: ["Sigue llamándose hasta agotar la pila de llamadas", "Devuelve cero automáticamente al final", "Se detiene después de dos llamadas", "Se ejecuta una sola vez y se detiene sola"],
          correctIndex: 0,
          explanation:
            "Sin una condición que corte, cada llamada crea otra y la pila de llamadas no deja de crecer. El error típico es creer que el lenguaje detiene la recursión en algún momento.",
          concept: "recursion-sin-base",
          requires: ["recursion", "pila-llamadas", "caso-base"]
        },
        {
          kind: "fill_blank",
          id: "algo-recursion-4-e2",
          prompt: "Completá el caso base que hace terminar la suma de pares:",
          codeTemplate: [
            "FUNCION sumaPares(n)",
            "  SI n == ___ ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR n * 2 + sumaPares(n - 1)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR sumaPares(3)",
            "FIN"
          ],
          blanks: [{ options: ["2", "0", "1"], correctIndex: 1 }],
          explanation:
            "Con n en 0 la suma ya no tiene pares que agregar y la función se detiene. El error típico es cortar en 1 o en 2 y perder los términos menores (2, o 4 y 2).",
          concept: "uso-recursion",
          requires: [
            "estructura-algoritmo",
            "funcion",
            "fin-funcion",
            "retornar",
            "parametros",
            "llamada-funcion",
            "variables",
            "comparaciones",
            "condicion-si",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "escribir-salida",
            "recursion",
            "caso-base",
            "caso-recursivo"
          ]
        },
        {
          kind: "mc",
          id: "algo-recursion-4-e3",
          prompt: "¿Cómo se reconoce que falta el caso base en una función recursiva?",
          options: ["La función llama a otra función en el mismo programa", "La condición de corte no aparece o la entrada no se acerca a ella", "La función tiene un RETORNAR con una suma de valores", "La función recibe más de un parámetro distinto"],
          correctIndex: 1,
          explanation:
            "Sin condición de corte o sin una entrada que se acerque a ella, la pila de llamadas nunca se frena. El error típico es fijarse solo en que haya un RETORNAR y no en cómo termina.",
          concept: "recursion-sin-base",
          requires: ["recursion", "caso-base", "pila-llamadas", "retornar"]
        }
      ]
    },
    {
      id: "algo-recursion-5",
      title: "Recursión o bucle",
      summary:
        "Un bucle suele ser más claro para repetir con un contador; la recursión conviene cuando el problema se parte en un caso más chico.",
      cards: [
        {
          title: "Cuándo un bucle es mejor",
          text: "Si la tarea se puede repetir con un contador o sobre una lista, un bucle suele ser más claro y no apila llamadas. La recursión conviene cuando el problema se parte en un caso más chico.",
          visual: "recursion-stack",
          teaches: ["recursion-vs-bucle", "recursion"]
        },
        {
          title: "Comparar las dos soluciones",
          text: "La recursión y el bucle pueden resolver lo mismo: ambos necesitan un final. Comparalos contando pasos y llamadas, y elegí el que se lee más simple.",
          visual: "recursion-stack",
          teaches: ["recursion-vs-bucle"]
        },
        {
          title: "Ejemplo",
          text: "Un bucle suma del 1 al 4 sin apilar llamadas. Mirá cuánto da al terminar y comparalo con una recursión.",
          code: [
            "INICIO",
            "  suma <- 0",
            "  i <- 1",
            "  MIENTRAS i <= 4 HACER",
            "    suma <- suma + i",
            "    i <- i + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR suma",
            "FIN"
          ],
          output: ["10"],
          visual: "step-counter",
          teaches: ["recursion-vs-bucle"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 145,
      exercises: [
        {
          kind: "mc",
          id: "algo-recursion-5-e1",
          prompt: "¿En qué caso conviene usar un bucle en lugar de recursión?",
          options: ["Cuando cada llamada tiene que esperar a la siguiente", "Cuando hay que apilar llamadas hasta un caso base", "Cuando la tarea se repite con un contador simple", "Cuando el problema se divide en un caso más chico"],
          correctIndex: 2,
          explanation:
            "Repetir con un contador se escribe más claro con un bucle y sin pila de llamadas. El error típico es usar recursión para una repetición simple que el bucle resuelve mejor.",
          concept: "recursion-vs-bucle",
          requires: ["recursion", "para-bucle"]
        },
        {
          kind: "order_steps",
          id: "algo-recursion-5-e2",
          prompt:
            "Ordená el bucle que muestra del 1 al 4 sin apilar llamadas:",
          steps: [
            "INICIO",
            "i <- 1",
            "MIENTRAS i <= 4 HACER",
            "ESCRIBIR i",
            "i <- i + 1",
            "FIN MIENTRAS",
            "FIN"
          ],
          explanation:
            "Primero se inicializa i en 1, después el bucle muestra cada valor y lo avanza hasta pasar 4. El error típico es mostrarlo antes de actualizar i o no avanzar el contador.",
          concept: "recursion-vs-bucle",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "mientras-bucle",
            "comparaciones",
            "expresiones-aritmeticas",
            "escribir-salida",
            "recursion"
          ]
        },
        {
          kind: "predict_output",
          id: "algo-recursion-5-e3",
          prompt: "¿Qué suma devuelve la función al recorrer la lista?",
          code: [
            "FUNCION sumaLista(lista, i)",
            "  SI i > LONGITUD(lista) ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR lista[i] + sumaLista(lista, i + 1)",
            "FIN FUNCION",
            "INICIO",
            "  datos <- [2, 5, 3]",
            "  ESCRIBIR sumaLista(datos, 1)",
            "FIN"
          ],
          acceptedOutputs: ["10"],
          explanation:
            "La función suma la posición i y vuelve a llamarse con la siguiente hasta pasar el largo. El error típico es terminar con >= en lugar de > y saltear el último valor.",
          concept: "recursion-vs-bucle",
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
            "longitud-lista",
            "comparaciones",
            "condicion-si",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "escribir-salida",
            "recursion",
            "caso-base",
            "caso-recursivo",
            "pila-llamadas"
          ]
        },
        {
          kind: "write_code",
          id: "algo-recursion-5-e4",
          prompt: "Escribí la función suma(n), que devuelve 1 + 2 + ... + n llamándose a sí misma. suma(0) vale 0.",
          starter: [
            "INICIO",
            "  LEER n",
            "  ESCRIBIR suma(n)",
            "FIN"
          ],
          mustUse: ["FUNCION", "RETORNAR"],
          avoid: ["PARA", "MIENTRAS"],
          tests: [
            { inputs: ["4"], output: ["10"] },
            { inputs: ["0"], output: ["0"] },
            { inputs: ["10"], output: ["55"] }
          ],
          solution: [
            "FUNCION suma(n)",
            "  SI n == 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR n + suma(n - 1)",
            "FIN FUNCION",
            "INICIO",
            "  LEER n",
            "  ESCRIBIR suma(n)",
            "FIN"
          ],
          explanation: "El caso base corta en 0, y cada llamada resuelve uno menos. El error típico es olvidar el caso base y que nunca termine.",
          concept: "recursion",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "condicion-si", "funcion", "fin-funcion", "retornar", "parentesis-precedencia", "comparaciones", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
