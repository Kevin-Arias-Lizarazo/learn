import type { Topic } from "@learn/shared";

/** Resolver problemas */
export const resolverProblemas: Topic = {
  id: "pseudo-resolver-problemas",
  title: "Resolver problemas",
  description: "Entender el enunciado, separar entradas y salidas, dividir el problema, rastrear y encontrar errores.",
  lessons: [
    {
      id: "pseudo-resolver-problemas-1",
      title: "Entender el enunciado",
      summary:
        "Antes de escribir código hay que entender qué pide el problema, qué datos entrega y qué resultado se espera.",
      cards: [
        {
          title: "Qué pide el enunciado",
          text: "Antes de escribir código, leé el enunciado y decí con tus palabras qué resultado se espera. Si no podés explicarlo en una frase, todavía falta entenderlo.",
          visual: "algorithm-steps",
          teaches: ["entender-enunciado"]
        },
        {
          title: "Datos y resultado",
          text: "Separá el enunciado en dos partes: qué datos te dan y qué resultado te piden. Ejemplo: si el enunciado pide mostrar el doble de un número, el dato es el número y el resultado es el doble.",
          visual: "variable-box",
          teaches: ["entender-enunciado"]
        },
        {
          title: "Ejemplo completo",
          text: "El enunciado pide mostrar si un número es positivo: el dato es el número y el resultado es el mensaje. Si la persona escribe \"5\", mirá qué camino sigue el programa.",
          code: [
            "INICIO",
            "  LEER n",
            "  SI n > 0 ENTONCES",
            "    ESCRIBIR \"Es positivo\"",
            "  SI NO",
            "    ESCRIBIR \"No es positivo\"",
            "  FIN SI",
            "FIN"
          ],
          output: ["Es positivo"],
          visual: "screen-output",
          teaches: [
            "entender-enunciado",
            "leer-entrada",
            "condicion-si",
            "comparaciones",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        }
      ],
      soundscape: "memory",
      difficulty: 96,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-resolver-problemas-1-e5",
          prompt:
            "Leé el enunciado: Ingresá la edad de una persona y mostrá si es mayor de edad. ¿Qué dato y qué resultado pide?",
          options: [
            "Dos resultados y un solo dato de entrada",
            "Dos datos de entrada y ningún resultado",
            "Un resultado sin ningún dato de entrada",
            "Un dato de entrada (la edad) y un mensaje de salida"
          ],
          correctIndex: 3,
          explanation:
            "El enunciado pide una edad como entrada y un mensaje como resultado. El error típico es contar el mensaje como si fuera un dato de entrada.",
          concept: "entender-enunciado",
          requires: []
        },
        {
          kind: "mc",
          id: "pseudo-resolver-problemas-1-e2",
          prompt:
            "El enunciado dice: mostrar el doble de un número. ¿Qué te piden como resultado?",
          options: [
            "Mostrar el doble del número recibido",
            "Mostrar el número sin cambios al final",
            "Contar cuántos números hay en total",
            "Leer dos números distintos del problema"
          ],
          correctIndex: 0,
          explanation:
            "El resultado pedido es el doble del número, no el número original ni una cuenta de cuántos hay. El error típico es copiar la entrada como salida sin transformarla.",
          concept: "entender-enunciado",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pseudo-resolver-problemas-1-e3",
          prompt:
            "Si la persona escribe \"8\", completá el algoritmo que responde al enunciado Mostrar la mitad de un número:",
          codeTemplate: ["INICIO", "  LEER n", "  ESCRIBIR n ___ 2", "FIN"],
          blanks: [{ options: ["/", "*", "-"], correctIndex: 0 }],
          explanation:
            "Para mostrar la mitad se divide por 2, y 8 / 2 da 4. El error típico es multiplicar por 2 y mostrar el doble en lugar de la mitad.",
          concept: "entender-enunciado",
          requires: [
            "variables",
            "leer-entrada",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "pseudo-resolver-problemas-1-e6",
          prompt:
            "Si la persona escribe \"15\", completá la condición del algoritmo que responde a Mostrar si un número es mayor que 10:",
          codeTemplate: [
            "INICIO",
            "  LEER n",
            "  SI ___ ENTONCES",
            "    ESCRIBIR \"Mayor\"",
            "  SI NO",
            "    ESCRIBIR \"No es mayor\"",
            "  FIN SI",
            "FIN"
          ],
          blanks: [{ options: ["n > 10", "n < 10", "n == 10"], correctIndex: 0 }],
          explanation:
            "La condición n > 10 responde exactamente al enunciado y con 15 muestra Mayor. El error típico es invertir el signo o comparar solo por igualdad.",
          concept: "entender-enunciado",
          requires: [
            "variables",
            "leer-entrada",
            "comparaciones",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "pseudo-resolver-problemas-2",
      title: "Entradas y salidas",
      summary:
        "Las entradas son los datos que recibe el programa y las salidas son los resultados que muestra.",
      cards: [
        {
          title: "Qué entra y qué sale",
          text: "Las entradas son los datos que el programa recibe; las salidas son los resultados que muestra. Antes de escribir la entrada y la salida, decí qué dato entra y qué resultado sale.",
          visual: "keyboard-input",
          teaches: ["entradas-salidas"]
        },
        {
          title: "Un dato, una variable",
          text: "Cada entrada se guarda en una variable con LEER, y cada salida se muestra con ESCRIBIR. Si el enunciado pide dos datos, vas a necesitar dos variables y dos LEER.",
          visual: "variable-box",
          teaches: ["entradas-salidas"]
        },
        {
          title: "Ejemplo completo",
          text: "El enunciado pide ingresar un precio y mostrar un mensaje con ese valor. Si la persona escribe \"250\", mirá qué sale en pantalla.",
          code: [
            "INICIO",
            "  LEER precio",
            "  ESCRIBIR \"Pagás \", precio",
            "FIN"
          ],
          output: ["Pagás 250"],
          visual: "screen-output",
          teaches: ["entradas-salidas", "leer-entrada", "escribir-salida", "estructura-algoritmo"]
        }
      ],
      soundscape: "terminal",
      difficulty: 97,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-resolver-problemas-2-e1",
          prompt: "¿Cuál es la salida en un programa que pide dos números y muestra su suma?",
          options: [
            "Los dos números que la persona escribe",
            "La suma que se muestra en pantalla",
            "Los mensajes que piden los datos",
            "El orden en que se leen los dos números"
          ],
          correctIndex: 1,
          explanation:
            "La salida es lo que el programa muestra al final, en este caso la suma. El error típico es confundir la salida con los datos que entran.",
          concept: "entradas-salidas",
          requires: []
        },
        {
          kind: "mc",
          id: "pseudo-resolver-problemas-2-e5",
          prompt:
            "¿Cuál enunciado corresponde a INICIO, LEER a, LEER b, ESCRIBIR a MOD b, FIN?",
          options: [
            "Leer un número y mostrar si es par o impar",
            "Leer dos números y mostrar la suma de a y b",
            "Leer dos números y mostrar el resto de dividir a por b",
            "Leer dos números y mostrar cuál de los dos es mayor"
          ],
          correctIndex: 2,
          explanation:
            "El programa lee dos entradas y muestra el resto que devuelve MOD. El error típico es confundir MOD con la suma o con una comparación entre los dos números.",
          concept: "entradas-salidas",
          requires: [
            "leer-entrada",
            "variables",
            "operador-mod",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "pseudo-resolver-problemas-2-e3",
          prompt:
            "Si la persona escribe \"5\" y \"4\", completá la salida que pide el enunciado Mostrar el resto de dividir a por b:",
          codeTemplate: ["INICIO", "  LEER a", "  LEER b", "  ESCRIBIR a ___ b", "FIN"],
          blanks: [{ options: ["MOD", "+", "*"], correctIndex: 0 }],
          explanation:
            "El enunciado pide el resto, así que se usa MOD: 5 MOD 4 da 1. El error típico es sumar o multiplicar en lugar de buscar el resto.",
          concept: "entradas-salidas",
          requires: [
            "variables",
            "leer-entrada",
            "operador-mod",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "predict_output",
          id: "pseudo-resolver-problemas-2-e4",
          prompt: "Si la persona escribe \"4\" y después \"9\", ¿qué frase arma la salida?",
          code: [
            "INICIO",
            "  LEER precio",
            "  LEER pago",
            "  ESCRIBIR \"Pagás \", pago, \" por \", precio",
            "FIN"
          ],
          acceptedOutputs: ["Pagás 9 por 4"],
          explanation:
            "El primer dato entra en precio y el segundo en pago, y la salida los muestra en el orden del texto. El error típico es mezclar las variables y mostrar Pagás 4 por 9.",
          concept: "entradas-salidas",
          requires: [
            "variables",
            "leer-entrada",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "pseudo-resolver-problemas-3",
      title: "Dividir el problema",
      summary:
        "Un problema grande se resuelve más fácil si lo partís en partes chicas que puedas entender y probar por separado.",
      cards: [
        {
          title: "Un problema, varias partes",
          text: "Dividí un problema grande en partes más chicas que puedas resolver por separado. Por ejemplo, mostrar si un número es positivo y su doble se separa en dos partes.",
          visual: "problem-breakdown",
          teaches: ["dividir-problema"]
        },
        {
          title: "De principio a fin",
          text: "Primero identificá las partes: leer datos, calcular y mostrar. Resolvé cada parte en orden y uní los pasos en un algoritmo completo.",
          visual: "problem-breakdown",
          teaches: ["dividir-problema"]
        },
        {
          title: "Ejemplo completo",
          text: "Si piden mostrar si un número es positivo y su doble, dividí el problema en dos partes. Si la persona escribe \"4\", mirá qué muestra cada parte.",
          code: [
            "INICIO",
            "  LEER n",
            "  SI n > 0 ENTONCES",
            "    ESCRIBIR \"Positivo\"",
            "  SI NO",
            "    ESCRIBIR \"No positivo\"",
            "  FIN SI",
            "  ESCRIBIR n * 2",
            "FIN"
          ],
          output: ["Positivo", "8"],
          visual: "problem-breakdown",
          teaches: [
            "dividir-problema",
            "leer-entrada",
            "condicion-si",
            "comparaciones",
            "escribir-salida",
            "expresiones-aritmeticas",
            "estructura-algoritmo"
          ]
        }
      ],
      soundscape: "machine",
      difficulty: 98,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-resolver-problemas-3-e5",
          prompt:
            "Para el enunciado Mostrar si un número es positivo y su doble, ¿qué dos partes conviene resolver?",
          options: [
            "Mostrar un saludo y después el número",
            "Leer el número y no mostrar nada más",
            "Calcular el doble y olvidar si es positivo",
            "Mostrar si es positivo y, aparte, calcular su doble"
          ],
          correctIndex: 3,
          explanation:
            "El enunciado tiene dos resultados: el mensaje de positivo y el doble del número. El error típico es resolver solo el cálculo y olvidar una de las partes.",
          concept: "dividir-problema",
          requires: []
        },
        {
          kind: "mc",
          id: "pseudo-resolver-problemas-3-e2",
          prompt:
            "Para el enunciado Leer dos números y mostrar el mayor, ¿qué parte resuelve primero la lectura?",
          options: [
            "Pedir los dos números con dos LEER",
            "Mostrar el resultado con ESCRIBIR",
            "Comparar el resultado final del algoritmo",
            "Cerrar el algoritmo con FIN"
          ],
          correctIndex: 0,
          explanation:
            "La lectura es la parte de entrada: pedir los dos números antes de calcular o mostrar. El error típico es empezar por la salida cuando todavía no hay datos.",
          concept: "dividir-problema",
          requires: ["leer-entrada", "escribir-salida", "estructura-algoritmo"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-resolver-problemas-3-e3",
          prompt:
            "Si la persona escribe \"4\", completá la parte que muestra el doble de n:",
          codeTemplate: ["INICIO", "  LEER n", "  ___", "FIN"],
          blanks: [{ options: ["ESCRIBIR n * 2", "ESCRIBIR n", "LEER n"], correctIndex: 0 }],
          explanation:
            "La parte de salida debe mostrar el doble de n con ESCRIBIR n * 2, que da 8. El error típico es mostrar n sin operarlo o volver a leer en lugar de mostrar.",
          concept: "dividir-problema",
          requires: [
            "variables",
            "leer-entrada",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "order_steps",
          id: "pseudo-resolver-problemas-3-e4",
          prompt:
            "Si la persona escribe \"4\", ordená las partes que leen n, calculan su doble y lo muestran:",
          steps: [
            "INICIO",
            "LEER n",
            "doble <- n * 2",
            "ESCRIBIR doble",
            "FIN"
          ],
          explanation:
            "Primero se lee n, después se calcula el doble y al final se muestra el resultado guardado. El error típico es mostrar doble antes de calcularlo.",
          concept: "dividir-problema",
          requires: [
            "variables",
            "leer-entrada",
            "asignacion",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "pseudo-resolver-problemas-4",
      title: "Rastrear con tabla",
      summary:
        "Rastrear a mano es anotar los valores de cada variable paso a paso en una tabla para ver qué hace el algoritmo.",
      cards: [
        {
          title: "Una tabla para seguir valores",
          text: "Para rastrear a mano, armá una tabla con una columna por variable y una fila por paso. En cada fila anotá cómo quedan los valores después de ejecutar la línea.",
          visual: "trace-table",
          teaches: ["rastreo-tabla", "variables"]
        },
        {
          title: "Seguir un bucle en la tabla",
          text: "En un bucle, agregá una fila por vuelta y anotá cómo cambian el contador y las variables. Así ves cuándo la condición se vuelve falsa sin adivinar.",
          visual: "trace-table",
          teaches: ["rastreo-tabla"]
        },
        {
          title: "Ejemplo completo",
          text: "La tabla anota el valor de x antes y después de cada vuelta. Mirá cómo x llega a 3 y el bucle termina.",
          code: [
            "INICIO",
            "  x <- 1",
            "  MIENTRAS x < 3 HACER",
            "    x <- x + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR x",
            "FIN"
          ],
          output: ["3"],
          visual: "trace-table",
          teaches: [
            "rastreo-tabla",
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "comparaciones",
            "mientras-bucle",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ],
      soundscape: "memory",
      difficulty: 99,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-resolver-problemas-4-e1",
          prompt: "Siguiendo la tabla de x, ¿qué valor queda al salir del bucle?",
          code: [
            "INICIO",
            "  x <- 2",
            "  MIENTRAS x < 8 HACER",
            "    x <- x * 2",
            "  FIN MIENTRAS",
            "  ESCRIBIR x",
            "FIN"
          ],
          acceptedOutputs: ["8"],
          explanation:
            "La tabla de x va 2, 4, 8: cuando vale 8 la condición x < 8 ya es falsa y se muestra 8. El error típico es multiplicar una vez de más y responder 16.",
          concept: "rastreo-tabla",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "comparaciones",
            "mientras-bucle",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "pseudo-resolver-problemas-4-e2",
          prompt: "Completá el paso que hace que x pase por 0, 1, 2 y 3 en la tabla:",
          codeTemplate: [
            "INICIO",
            "  x <- 0",
            "  MIENTRAS x < 3 HACER",
            "    x <- x + ___",
            "  FIN MIENTRAS",
            "  ESCRIBIR x",
            "FIN"
          ],
          blanks: [{ options: ["1", "2", "0"], correctIndex: 0 }],
          explanation:
            "Si sumás 1 en cada vuelta, x se mueve 0, 1, 2, 3 y el bucle termina mostrando 3. El error típico es sumar 0 y quedar en un bucle infinito.",
          concept: "rastreo-tabla",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "comparaciones",
            "mientras-bucle",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-resolver-problemas-4-e3",
          prompt: "Si x <- 2 y después x <- x + 3, ¿qué valor final tiene x en la tabla?",
          options: ["x vale 2 al terminar", "x vale 5 al terminar", "x vale 3 al terminar", "x vale 23 al terminar"],
          correctIndex: 1,
          explanation:
            "La asignación calcula el lado derecho con el valor anterior: 2 + 3 da 5 y reemplaza a x. El error típico es quedarse con 2 o juntar los números como texto.",
          concept: "rastreo-tabla",
          requires: ["variables", "asignacion", "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "pseudo-resolver-problemas-4-e4",
          prompt: "En una tabla de rastreo, ¿qué anotás en cada fila?",
          options: [
            "El resultado final de cada vuelta",
            "Solo el resultado final del programa",
            "El valor de las variables después de cada paso",
            "Solo los valores que cambian en la última vuelta"
          ],
          correctIndex: 2,
          explanation:
            "Cada fila muestra el estado después de una línea o una vuelta, y así se sigue la evolución. El error típico es anotar solo el final y no poder ver dónde cambió.",
          concept: "rastreo-tabla",
          requires: []
        }
      ]
    },
    {
      id: "pseudo-resolver-problemas-5",
      title: "Encontrar el error",
      summary:
        "Encontrar un error es comparar lo que el programa debería mostrar con lo que muestra de verdad y rastrear dónde se separan.",
      cards: [
        {
          title: "Comparar lo esperado con lo que hace",
          text: "Para encontrar un error, primero decí qué debería mostrar el programa y después rastreá qué muestra de verdad. La diferencia te dice en qué línea mirar.",
          visual: "trace-table",
          teaches: ["encontrar-error", "rastreo-tabla"]
        },
        {
          title: "Errores que se repiten",
          text: "Revisá primero los clásicos: una variable sin inicializar, una condición que no cambia, un contador que se muestra adentro o un orden invertido. Suelen explicar casi todos los fallos.",
          visual: "algorithm-steps",
          teaches: ["encontrar-error"]
        },
        {
          title: "Ejemplo completo",
          text: "Si el programa debe contar cuántos números hay del 1 al 3, mirá los límites y dónde mostrás. Así queda el programa cuando está correcto.",
          code: [
            "INICIO",
            "  cont <- 0",
            "  PARA i <- 1 HASTA 3 HACER",
            "    cont <- cont + 1",
            "  FIN PARA",
            "  ESCRIBIR \"Total: \", cont",
            "FIN"
          ],
          output: ["Total: 3"],
          visual: "counter",
          teaches: [
            "encontrar-error",
            "contador-bucle",
            "para-bucle",
            "asignacion",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ],
      soundscape: "crossroads",
      difficulty: 100,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-resolver-problemas-5-e1",
          prompt:
            "¿Qué error tiene INICIO, cont <- 0, PARA i <- 1 HASTA 3 HACER, ESCRIBIR cont, cont <- cont + 1, FIN PARA, FIN?",
          options: [
            "Falta inicializar cont en cero antes del PARA",
            "Falta incrementar cont dentro del bucle",
            "El PARA debería empezar en 0 en lugar de 1",
            "ESCRIBIR va dentro del bucle y muestra antes de terminar"
          ],
          correctIndex: 3,
          explanation:
            "El ESCRIBIR está dentro del bucle y corre antes del aumento, así que muestra 0, 1 y 2 en vez del total 3. El error típico es mostrar adentro cuando se quería el resultado final.",
          concept: "encontrar-error",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "para-bucle",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-resolver-problemas-5-e2",
          prompt:
            "Si un programa pide mostrar el mayor de dos números, ¿qué error es más típico al empezar?",
          options: [
            "No leer los dos números antes de comparar",
            "Mostrar el resultado adentro de cada SI antes de terminar",
            "Usar la misma variable para los dos números leídos",
            "Olvidar el FIN después de mostrar el resultado"
          ],
          correctIndex: 0,
          explanation:
            "Para comparar dos números primero hay que leerlos y guardarlos; si falta una lectura no hay con qué comparar. El error típico es comparar variables que todavía no recibieron valor.",
          concept: "encontrar-error",
          requires: ["estructura-algoritmo", "condicion-si"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-resolver-problemas-5-e3",
          prompt:
            "Si la persona escribe \"4\", el programa debería mostrar 2 y no 0. Completá el arreglo:",
          codeTemplate: [
            "INICIO",
            "  LEER n",
            "  resultado <- 0",
            "  SI n > 0 ENTONCES",
            "    resultado <- ___",
            "  FIN SI",
            "  ESCRIBIR resultado",
            "FIN"
          ],
          blanks: [{ options: ["0", "n / 2", "n * 2"], correctIndex: 1 }],
          explanation:
            "Para mostrar la mitad de 4 hay que calcular n / 2 y guardar 2 en resultado. El error típico es dejar resultado en 0 o multiplicar por 2 y mostrar 8.",
          concept: "encontrar-error",
          requires: [
            "variables",
            "leer-entrada",
            "comparaciones",
            "condicion-si",
            "asignacion",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "predict_output",
          id: "pseudo-resolver-problemas-5-e4",
          prompt:
            "Con el error en total <- i, ¿qué muestra el algoritmo al final?",
          code: [
            "INICIO",
            "  total <- 0",
            "  PARA i <- 1 HASTA 3 HACER",
            "    total <- i",
            "  FIN PARA",
            "  ESCRIBIR total",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation:
            "total <- i reemplaza el total en cada vuelta, así que al final queda el último valor, 3. El error típico es olvidar acumular con total <- total + i y esperar 6.",
          concept: "encontrar-error",
          requires: [
            "variables",
            "asignacion",
            "para-bucle",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "write_code",
          id: "pseudo-resolver-problemas-5-e5",
          prompt: "Leé las horas de un estacionamiento. Las primeras 2 cuestan 100 en total, y cada hora extra suma 40. Mostrá cuánto se paga.",
          tests: [
            { inputs: ["5"], output: ["220"] },
            { inputs: ["2"], output: ["100"] },
            { inputs: ["1"], output: ["100"] },
            { inputs: ["3"], output: ["140"] }
          ],
          solution: [
            "INICIO",
            "  LEER horas",
            "  total <- 100",
            "  SI horas > 2 ENTONCES",
            "    total <- total + (horas - 2) * 40",
            "  FIN SI",
            "  ESCRIBIR total",
            "FIN"
          ],
          explanation: "Se parte de 100 y solo se cobran las horas que pasan de 2. El error típico es multiplicar todas las horas por 40.",
          concept: "dividir-problema",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "parentesis-precedencia", "comparaciones", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
