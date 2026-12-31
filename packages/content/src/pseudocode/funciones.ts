import type { Topic } from "@learn/shared";

/** Funciones */
export const funciones: Topic = {
  id: "pseudo-funciones",
  title: "Funciones",
  description: "Bloques con nombre que reciben datos, hacen una tarea y pueden devolver un valor.",
  lessons: [
    {
      id: "pseudo-funciones-1",
      title: "Qué es una función",
      summary:
        "Una función es un bloque de pasos con nombre que se define una vez y se llama cada vez que hace falta. Se escribe entre FUNCION y FIN FUNCION.",
      cards: [
        {
          title: "Un bloque con nombre",
          text: "Una función es un bloque de pasos con nombre que se puede usar varias veces. Se escribe entre FUNCION y FIN FUNCION, y después se llama por su nombre.",
          visual: "function-machine",
          teaches: ["funcion", "fin-funcion", "llamada-funcion"]
        },
        {
          title: "Llamar a una función",
          text: "Para usar una función se la llama con su nombre y paréntesis: saludar(). Cuando la llamás, el programa ejecuta su cuerpo y después sigue donde estaba.",
          visual: "function-machine",
          teaches: ["llamada-funcion"]
        },
        {
          title: "Dónde se define",
          text: "Una función se escribe fuera del programa principal, antes de INICIO. El programa arranca en INICIO y ejecuta la función solo cuando aparece una llamada a su nombre.",
          visual: "function-machine",
          teaches: ["funcion"]
        },
        {
          title: "Sin valor de vuelta",
          text: "Una función que no devuelve valor solo hace pasos, como mostrar un saludo. Se llama en una línea propia, mirá cómo se define y se llama.",
          code: [
            "FUNCION bienvenida()",
            "  ESCRIBIR \"Bienvenido\"",
            "FIN FUNCION",
            "INICIO",
            "  bienvenida()",
            "FIN"
          ],
          output: ["Bienvenido"],
          visual: "function-machine",
          teaches: [
            "funcion",
            "fin-funcion",
            "llamada-funcion",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ],
      soundscape: "orbit",
      difficulty: 91,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-funciones-1-e1",
          prompt: "¿Qué es una función?",
          options: [
            "Una variable que guarda una lista de pasos",
            "Un texto que solo se muestra una vez",
            "Un bucle que repite un bloque sin nombre",
            "Un bloque con nombre que se puede llamar varias veces"
          ],
          correctIndex: 3,
          explanation:
            "Una función agrupa pasos bajo un nombre para reutilizarlos llamándola. El error típico es confundirla con una variable o con un bucle.",
          concept: "funcion",
          requires: []
        },
        {
          kind: "predict_output",
          id: "pseudo-funciones-1-e2",
          prompt: "Al llamar a calcular, ¿qué número aparece en pantalla?",
          code: [
            "FUNCION calcular()",
            "  ESCRIBIR 2 + 3",
            "FIN FUNCION",
            "INICIO",
            "  calcular()",
            "FIN"
          ],
          acceptedOutputs: ["5"],
          explanation:
            "La llamada calcular() ejecuta el cuerpo, donde 2 + 3 se resuelve y ESCRIBIR muestra 5. El error típico es creer que definir la función ya muestra el resultado sin llamarla.",
          concept: "funcion",
          requires: [
            "fin-funcion",
            "llamada-funcion",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-funciones-1-e3",
          prompt: "¿Cuándo se ejecuta el cuerpo de una función?",
          options: [
            "Cuando se la llama por su nombre",
            "Solo cuando se escribe FIN FUNCION",
            "Antes de definir la función siempre",
            "Nunca se ejecuta su cuerpo en un programa"
          ],
          correctIndex: 0,
          explanation:
            "El cuerpo de la función corre cada vez que aparece una llamada a su nombre. El error típico es pensar que se ejecuta al escribir FUNCION o FIN FUNCION.",
          concept: "funcion",
          requires: ["fin-funcion", "llamada-funcion", "estructura-algoritmo"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-funciones-1-e4",
          prompt: "Completá la línea que llama a la función que muestra el aviso:",
          codeTemplate: [
            "FUNCION avisar()",
            "  ESCRIBIR \"Aviso\"",
            "FIN FUNCION",
            "INICIO",
            "  ___",
            "FIN"
          ],
          blanks: [{ options: ["FUNCION", "avisar()", "FIN FUNCION"], correctIndex: 1 }],
          explanation:
            "La función se llama escribiendo su nombre con paréntesis, avisar(). El error típico es escribir FUNCION otra vez o FIN FUNCION en la línea de la llamada.",
          concept: "funcion",
          requires: [
            "fin-funcion",
            "llamada-funcion",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "pseudo-funciones-2",
      title: "Leer una llamada",
      summary:
        "Leer una llamada es seguir el salto: el programa entra al cuerpo de la función, lo ejecuta y vuelve a la línea siguiente.",
      cards: [
        {
          title: "El salto de la llamada",
          text: "Cuando el programa llega a una llamada, salta al cuerpo de la función, lo ejecuta y vuelve a la línea siguiente.",
          code: [
            "FUNCION anunciar()",
            "  ESCRIBIR \"Uno\"",
            "FIN FUNCION",
            "INICIO",
            "  anunciar()",
            "  ESCRIBIR \"Dos\"",
            "FIN"
          ],
          output: ["Uno", "Dos"],
          visual: "function-machine",
          teaches: [
            "lectura-funcion",
            "llamada-funcion",
            "funcion",
            "fin-funcion",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          title: "El orden de las llamadas",
          text: "Las llamadas se ejecutan en el orden en que aparecen. Si llamás dos veces a la misma función, su cuerpo corre dos veces.",
          visual: "function-machine",
          teaches: ["lectura-funcion", "llamada-funcion"]
        },
        {
          title: "Definir no es ejecutar",
          text: "Escribir FUNCION ... FIN FUNCION solo define la función; no muestra nada por sí solo. Lo que se ejecuta es la llamada dentro del programa principal.",
          visual: "function-machine",
          teaches: ["lectura-funcion", "funcion", "fin-funcion"]
        },
        {
          title: "Una definición, varias llamadas",
          text: "Una función se define una sola vez, antes de INICIO. Cada llamada que aparece en el programa ejecuta su cuerpo de nuevo, en ese lugar del orden.",
          visual: "function-machine",
          teaches: ["lectura-funcion", "llamada-funcion", "funcion"]
        }
      ],
      soundscape: "terminal",
      difficulty: 92,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-funciones-2-e1",
          prompt: "¿Qué valor muestra la función revisar después de su bucle?",
          code: [
            "FUNCION revisar()",
            "  n <- 1",
            "  MIENTRAS n < 3 HACER",
            "    n <- n + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR n",
            "FIN FUNCION",
            "INICIO",
            "  revisar()",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation:
            "La llamada revisar() ejecuta el bucle, que lleva n de 1 a 3, y después muestra 3. El error típico es leer solo la definición y creer que el bucle no corre.",
          concept: "lectura-funcion",
          requires: [
            "funcion",
            "fin-funcion",
            "llamada-funcion",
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
          id: "pseudo-funciones-2-e5",
          prompt:
            "Si en un programa se define FUNCION avisar() ESCRIBIR \"Aviso\" FIN FUNCION pero nunca se la llama, ¿qué muestra el programa?",
          options: [
            "Muestra Aviso una sola vez",
            "No muestra absolutamente nada",
            "Muestra Aviso dos veces seguidas",
            "Muestra la palabra FUNCION"
          ],
          correctIndex: 1,
          explanation:
            "Definir una función no muestra nada por sí solo; el cuerpo corre solo cuando aparece una llamada. El error típico es creer que la definición ya ejecuta ESCRIBIR.",
          concept: "lectura-funcion",
          requires: ["funcion", "fin-funcion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "order_steps",
          id: "pseudo-funciones-2-e3",
          prompt: "Ordená una función que muestra Uno al llamarla:",
          steps: [
            "FUNCION mostrar()",
            "ESCRIBIR \"Uno\"",
            "FIN FUNCION",
            "INICIO",
            "mostrar()",
            "FIN"
          ],
          explanation:
            "Primero se define la función con su cuerpo y su cierre, después va el programa principal con la llamada. El error típico es poner la llamada antes de terminar de definir la función.",
          concept: "lectura-funcion",
          requires: [
            "funcion",
            "fin-funcion",
            "llamada-funcion",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-funciones-2-e4",
          prompt: "¿Cuántas veces se ejecuta el cuerpo de una función si se la llama tres veces?",
          options: [
            "Ninguna, la función solo se define",
            "Una sola vez, porque está definida una vez",
            "Tres veces, una por llamada",
            "Solo la primera vez que se la llama"
          ],
          correctIndex: 2,
          explanation:
            "Cada llamada ejecuta el cuerpo completo una vez, así que tres llamadas son tres ejecuciones. El error típico es confundir definir la función con ejecutarla.",
          concept: "lectura-funcion",
          requires: ["funcion", "fin-funcion", "llamada-funcion"]
        }
      ]
    },
    {
      id: "pseudo-funciones-3",
      title: "Escribir parámetros",
      summary:
        "Los parámetros son los valores que recibe una función; se escriben en el encabezado y se pasan en orden al llamarla.",
      cards: [
        {
          title: "Casilleros con nombre",
          text: "Los parámetros son los nombres de los datos que recibe una función, entre paréntesis en su encabezado. Por ejemplo, una función de saludo puede recibir el parámetro nombre.",
          visual: "function-parameters",
          teaches: ["parametros", "funcion"]
        },
        {
          title: "Pasar argumentos",
          text: "Al llamar, los valores van entre paréntesis en el mismo orden que los parámetros. saludar(\"Ana\") pasa Ana al parámetro nombre. Esos valores son los argumentos.",
          visual: "function-parameters",
          teaches: ["parametros", "llamada-funcion"]
        },
        {
          title: "Ejemplo completo",
          text: "Los parámetros reciben los valores en orden y la función trabaja con ellos. La llamada con 4 muestra 8.",
          code: [
            "FUNCION mostrarDoble(n)",
            "  ESCRIBIR n * 2",
            "FIN FUNCION",
            "INICIO",
            "  mostrarDoble(4)",
            "FIN"
          ],
          output: ["8"],
          visual: "function-parameters",
          teaches: [
            "parametros",
            "funcion",
            "fin-funcion",
            "llamada-funcion",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ],
      soundscape: "memory",
      difficulty: 93,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-funciones-3-e1",
          prompt: "Al llamar a mostrar con 7, ¿qué texto aparece?",
          code: [
            "FUNCION mostrar(n)",
            "  ESCRIBIR \"Valor: \", n",
            "FIN FUNCION",
            "INICIO",
            "  mostrar(7)",
            "FIN"
          ],
          acceptedOutputs: ["Valor: 7"],
          explanation:
            "La llamada pasa 7 al parámetro n, y la función muestra Valor: 7. El error típico es mostrar la palabra n en lugar de su valor.",
          concept: "parametros",
          requires: [
            "funcion",
            "fin-funcion",
            "llamada-funcion",
            "parametros",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "pseudo-funciones-3-e2",
          prompt: "Completá el argumento para que la función salude a Ana:",
          codeTemplate: [
            "FUNCION saludar(nombre)",
            "  ESCRIBIR \"Hola, \", nombre",
            "FIN FUNCION",
            "INICIO",
            "  saludar(___)",
            "FIN"
          ],
          blanks: [{ options: ["nombre", "Ana", "\"Ana\""], correctIndex: 2 }],
          explanation:
            "El argumento es el texto Ana entre comillas, que llega al parámetro nombre. El error típico es escribir el nombre del parámetro en lugar del valor.",
          concept: "parametros",
          requires: [
            "funcion",
            "fin-funcion",
            "llamada-funcion",
            "parametros",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-funciones-3-e3",
          prompt: "En FUNCION sumar(a, b), ¿cuántos parámetros recibe la función?",
          options: [
            "Un parámetro llamado a, b",
            "Ningún parámetro hasta que se la llama",
            "Ningún parámetro, es un bloque vacío",
            "Dos parámetros: a y b"
          ],
          correctIndex: 3,
          explanation:
            "Los nombres separados por coma dentro del paréntesis son dos parámetros distintos, a y b. El error típico es contar la coma o el nombre de la función como otro parámetro.",
          concept: "parametros",
          requires: ["funcion"]
        },
        {
          kind: "order_steps",
          id: "pseudo-funciones-3-e4",
          prompt: "Ordená la función que muestra Paz y Sol con sus parámetros:",
          steps: [
            "FUNCION unir(a, b)",
            "ESCRIBIR a, \" y \", b",
            "FIN FUNCION",
            "INICIO",
            "unir(\"Paz\", \"Sol\")",
            "FIN"
          ],
          explanation:
            "Primero se define la función con sus parámetros, después se cierra y al final se llama con los argumentos en orden. El error típico es pasar los argumentos antes de definir la función.",
          concept: "parametros",
          requires: [
            "funcion",
            "fin-funcion",
            "llamada-funcion",
            "parametros",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "pseudo-funciones-4",
      title: "Retornar un valor",
      summary:
        "RETORNAR entrega un valor a quien llamó a la función y termina la ejecución de la función en ese punto.",
      cards: [
        {
          title: "Devolver con RETORNAR",
          text: "RETORNAR entrega un valor y termina la función en ese punto.",
          code: [
            "FUNCION sumar(a, b)",
            "  RETORNAR a + b",
            "FIN FUNCION",
            "INICIO",
            "  total <- sumar(2, 3)",
            "  ESCRIBIR total",
            "FIN"
          ],
          output: ["5"],
          visual: "function-return",
          teaches: [
            "retornar",
            "funcion",
            "fin-funcion",
            "parametros",
            "llamada-funcion",
            "asignacion",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          title: "El resultado vuelve",
          text: "Cuando una función con RETORNAR se llama dentro de una expresión, el valor devuelto ocupa el lugar de la llamada. total <- sumar(2, 3) guarda 5.",
          visual: "function-return",
          teaches: ["retornar"]
        },
        {
          title: "Sin valor no se guarda",
          text: "Una función sin RETORNAR no devuelve un valor para guardar; se llama en una línea propia. Si intentás asignarla, la variable no recibe nada útil.",
          visual: "function-machine",
          teaches: ["retornar"]
        }
      ],
      soundscape: "machine",
      difficulty: 94,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-funciones-4-e1",
          prompt: "¿Qué valor devuelve doble(6) y muestra el algoritmo?",
          code: [
            "FUNCION doble(n)",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR doble(6)",
            "FIN"
          ],
          acceptedOutputs: ["12"],
          explanation:
            "doble(6) devuelve 6 * 2 = 12 y ESCRIBIR muestra ese valor. El error típico es creer que la función imprime sola o que devuelve 6.",
          concept: "retornar",
          requires: [
            "funcion",
            "fin-funcion",
            "llamada-funcion",
            "parametros",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "pseudo-funciones-4-e2",
          prompt: "Completá la palabra que devuelve el resultado de la función:",
          codeTemplate: [
            "FUNCION cuadrado(n)",
            "  ___ n * n",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR cuadrado(4)",
            "FIN"
          ],
          blanks: [{ options: ["RETORNAR", "ESCRIBIR", "FUNCION"], correctIndex: 0 }],
          explanation:
            "RETORNAR devuelve n * n a la llamada para que ESCRIBIR muestre 16. El error típico es usar ESCRIBIR adentro y dejar que la llamada no tenga ningún valor.",
          concept: "retornar",
          requires: [
            "funcion",
            "fin-funcion",
            "llamada-funcion",
            "parametros",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-funciones-4-e3",
          prompt: "¿Qué devuelve una función con RETORNAR a + b si se llama con 2 y 3?",
          options: [
            "Devuelve el valor 5",
            "Devuelve el texto a + b",
            "No devuelve nada porque falta ESCRIBIR",
            "Devuelve los números 2 y 3 sueltos"
          ],
          correctIndex: 0,
          explanation:
            "Los parámetros toman 2 y 3, y a + b se resuelve como 5 antes de devolverlo. El error típico es creer que RETORNAR muestra texto o que hace falta ESCRIBIR para devolver.",
          concept: "retornar",
          requires: ["retornar", "expresiones-aritmeticas", "escribir-salida"]
        },
        {
          kind: "order_steps",
          id: "pseudo-funciones-4-e4",
          prompt: "Ordená la función que devuelve el triple de un número y muestra el resultado:",
          steps: [
            "FUNCION triple(n)",
            "RETORNAR n * 3",
            "FIN FUNCION",
            "INICIO",
            "resultado <- triple(4)",
            "ESCRIBIR resultado",
            "FIN"
          ],
          explanation:
            "Primero se define la función con su RETORNAR, después se llama guardando el valor y por último se muestra. El error típico es mostrar antes de que la llamada guarde el resultado.",
          concept: "retornar",
          requires: [
            "funcion",
            "fin-funcion",
            "llamada-funcion",
            "parametros",
            "asignacion",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "pseudo-funciones-5",
      title: "Combinar funciones",
      summary:
        "Esta fase mezcla funciones con lo anterior: una función puede llamar a otra y combinar sus valores con decisiones y bucles.",
      cards: [
        {
          title: "Funciones que se llaman",
          text: "Una función puede llamar a otra función. La llamada ejecuta el cuerpo de la otra función y después el programa sigue con la siguiente línea.",
          visual: "function-machine",
          teaches: ["combinar-funciones", "funcion", "fin-funcion", "llamada-funcion"]
        },
        {
          title: "Ejemplo completo",
          text: "Una función puede llamar a otra y usar su resultado. Mirá cómo cuatro usa a doble para mostrar 12.",
          code: [
            "FUNCION doble(n)",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "FUNCION cuatro(n)",
            "  RETORNAR doble(n) * 2",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR cuatro(3)",
            "FIN"
          ],
          output: ["12"],
          visual: "function-return",
          teaches: [
            "combinar-funciones",
            "funcion",
            "fin-funcion",
            "retornar",
            "parametros",
            "llamada-funcion",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          title: "Anidar y combinar",
          text: "Podés combinar funciones con parámetros, RETORNAR y decisiones o bucles ya aprendidos. Mantené cada función corta y con una sola tarea clara.",
          visual: "function-parameters",
          teaches: ["combinar-funciones"]
        }
      ],
      soundscape: "network",
      difficulty: 95,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-funciones-5-e1",
          prompt: "¿Qué número resulta de sumar dos llamadas a funciones?",
          code: [
            "FUNCION doble(n)",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "FUNCION triple(n)",
            "  RETORNAR n * 3",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR doble(3) + triple(2)",
            "FIN"
          ],
          acceptedOutputs: ["12"],
          explanation:
            "doble(3) devuelve 6 y triple(2) devuelve 6; al sumarse, ESCRIBIR muestra 12. El error típico es sumar los argumentos 3 + 2 en lugar de los valores que devuelven las funciones.",
          concept: "combinar-funciones",
          requires: [
            "funcion",
            "fin-funcion",
            "llamada-funcion",
            "parametros",
            "retornar",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "pseudo-funciones-5-e2",
          prompt: "Completá la línea de cuadruple para que devuelva cuatro veces n:",
          codeTemplate: [
            "FUNCION doble(n)",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "FUNCION cuadruple(n)",
            "  RETORNAR ___",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR cuadruple(4)",
            "FIN"
          ],
          blanks: [{ options: ["doble(n)", "doble(doble(n))", "n"], correctIndex: 1 }],
          explanation:
            "doble(doble(n)) aplica dos veces el doble y devuelve 16 para n = 4. El error típico es llamar una sola vez a doble y obtener 8.",
          concept: "combinar-funciones",
          requires: [
            "funcion",
            "fin-funcion",
            "llamada-funcion",
            "parametros",
            "retornar",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-funciones-5-e3",
          prompt: "¿Qué hace una función que llama a otra?",
          options: [
            "Copia la definición de la otra función dentro de sí misma",
            "Ejecuta la otra y recibe su valor de vuelta",
            "Cambia los parámetros de la otra función",
            "Define la otra función sin ejecutarla nunca"
          ],
          correctIndex: 1,
          explanation:
            "Llamar a otra función ejecuta su cuerpo y devuelve el resultado a quien la llamó. El error típico es creer que una llamada solo define la función sin ejecutarla.",
          concept: "combinar-funciones",
          requires: ["funcion", "fin-funcion", "llamada-funcion", "retornar"]
        },
        {
          kind: "mc",
          id: "pseudo-funciones-5-e4",
          prompt:
            "¿Qué muestra INICIO, ESCRIBIR sumar(2, 3), FIN si FUNCION sumar(a, b) RETORNAR a + b FIN FUNCION?",
          options: [
            "No muestra nada en pantalla",
            "Muestra el texto a + b",
            "Muestra el valor 5",
            "Muestra el texto sumar(2, 3)"
          ],
          correctIndex: 2,
          explanation:
            "sumar(2, 3) devuelve 5 y ESCRIBIR muestra ese valor en pantalla. El error típico es imprimir la expresión sin resolver la llamada o creer que no devuelve nada.",
          concept: "combinar-funciones",
          requires: [
            "funcion",
            "fin-funcion",
            "llamada-funcion",
            "parametros",
            "retornar",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "write_code",
          id: "pseudo-funciones-5-e5",
          prompt: "Escribí la función triple(n), que devuelve n multiplicado por 3. El programa principal ya la usa.",
          starter: [
            "INICIO",
            "  LEER n",
            "  ESCRIBIR triple(n)",
            "FIN"
          ],
          mustUse: ["FUNCION", "RETORNAR"],
          tests: [
            { inputs: ["4"], output: ["12"] },
            { inputs: ["0"], output: ["0"] },
            { inputs: ["10"], output: ["30"] }
          ],
          solution: [
            "FUNCION triple(n)",
            "  RETORNAR n * 3",
            "FIN FUNCION",
            "INICIO",
            "  LEER n",
            "  ESCRIBIR triple(n)",
            "FIN"
          ],
          explanation: "RETORNAR devuelve el resultado a quien llamó. El error típico es usar ESCRIBIR adentro: lo muestra, pero no devuelve nada.",
          concept: "funcion",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "fin-funcion", "retornar", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
