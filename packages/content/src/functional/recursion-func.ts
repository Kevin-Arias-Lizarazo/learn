import type { Topic } from "@learn/shared";

/** Recursión con listas */
export const recursionFunc: Topic = {
  id: "func-recursion",
  title: "Recursión con listas",
  description: "Partir una lista en el primero y el resto.",
  lessons: [
    {
      id: "func-recursion-1",
      title: "Primero y resto",
      summary: "Una lista es un primer valor y otra lista más corta.",
      cards: [
        {
          title: "Una fila de fichas",
          text: "Sacás la primera ficha y te queda una fila más corta. Con esa fila podés hacer lo mismo. Y otra vez, hasta que no quede nada.",
          visual: "head-tail",
          teaches: ["primero-resto"]
        },
        {
          title: "Las dos piezas",
          text: "PRIMERO(lista) da el primer valor. RESTO(lista) da otra lista con los demás. La original no cambia.",
          code: [
            "INICIO",
            "  l <- [4, 7, 2]",
            "  ESCRIBIR PRIMERO(l)",
            "  ESCRIBIR RESTO(l)",
            "  ESCRIBIR PRIMERO(RESTO(l))",
            "FIN"
          ],
          output: ["4", "[7, 2]", "7"],
          teaches: ["primero-resto"]
        },
        {
          title: "Con uno solo",
          text: "El resto de una lista de un valor es la lista vacía, []. Ahí se termina el camino. Una lista vacía no tiene primero.",
          teaches: ["primero-resto"]
        }
      ],
      soundscape: "machine",
      difficulty: 336,
      exercises: [
        {
          kind: "predict_output",
          id: "func-recursion-1-e1",
          prompt: "¿Qué muestra?",
          code: [
            "INICIO",
            "  l <- [10, 20, 30, 40]",
            "  ESCRIBIR LONGITUD(RESTO(RESTO(l)))",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation: "Cada RESTO saca uno: quedan 30 y 40. El error típico es creer que RESTO devuelve un valor suelto.",
          concept: "primero-resto",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "longitud-lista"
          ]
        },
        {
          kind: "fill_blank",
          id: "func-recursion-1-e2",
          prompt: "Queremos el segundo valor. Completá:",
          codeTemplate: [
            "INICIO",
            "  l <- [\"lunes\", \"martes\", \"jueves\"]",
            "  ESCRIBIR ___",
            "FIN"
          ],
          blanks: [
            {
              options: ["RESTO(PRIMERO(l))", "PRIMERO(l)", "PRIMERO(RESTO(l))"],
              correctIndex: 2
            }
          ],
          explanation: "El segundo es el primero de lo que queda. El error típico es darlos vuelta: PRIMERO da un texto, y un texto no tiene resto.",
          concept: "primero-resto",
          requires: ["estructura-algoritmo", "escribir-salida", "asignacion", "listas"]
        },
        {
          kind: "mc",
          id: "func-recursion-1-e3",
          prompt: "¿Qué da RESTO([8])?",
          options: ["Una lista vacía", "El número 8", "El número 0", "Un error"],
          correctIndex: 0,
          explanation: "Al sacar el único valor no queda ninguno. El error típico es esperar un número: RESTO siempre da una lista.",
          concept: "primero-resto",
          requires: ["listas"]
        }
      ]
    },
    {
      id: "func-recursion-2",
      title: "Sumar sin bucle",
      summary: "La suma de una lista es el primero más la suma del resto.",
      cards: [
        {
          title: "La misma tarea, más chica",
          text: "Para contar una fila larga: contás una persona y le preguntás al de atrás cuántos hay desde ahí. Cada uno hace un poquito.",
          visual: "recursion-stack",
          teaches: ["recursion-lista"]
        },
        {
          title: "En código",
          text: "Caso base: la lista vacía suma 0. Si no, el primero más la suma del resto. Cada llamada recibe una lista más corta.",
          code: [
            "FUNCION sumaDe(l)",
            "  SI LONGITUD(l) == 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR PRIMERO(l) + sumaDe(RESTO(l))",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR sumaDe([4, 7, 2])",
            "FIN"
          ],
          output: ["13"],
          teaches: ["recursion-lista"]
        },
        {
          title: "Las dos preguntas de siempre",
          text: "¿Cuándo termina? Con la lista vacía. ¿Se acerca al final? Sí: el resto siempre tiene uno menos.",
          teaches: ["recursion-lista"]
        }
      ],
      soundscape: "engine",
      difficulty: 337,
      exercises: [
        {
          kind: "fill_blank",
          id: "func-recursion-2-e1",
          prompt: "Contar sin LONGITUD en el paso recursivo. Completá:",
          codeTemplate: [
            "FUNCION contar(l)",
            "  SI LONGITUD(l) == 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR ___",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR contar([9, 9, 9])",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "PRIMERO(l) + contar(RESTO(l))",
                "1 + contar(RESTO(l))",
                "1 + contar(l)"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Cada llamada cuenta 1 y sigue con el resto. El error típico es pasar la misma lista, que nunca se acorta.",
          concept: "recursion-lista",
          requires: [
            "primero-resto",
            "estructura-algoritmo",
            "escribir-salida",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "longitud-lista",
            "recursion",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "predict_output",
          id: "func-recursion-2-e2",
          prompt: "Se multiplica en vez de sumar. ¿Qué muestra?",
          code: [
            "FUNCION producto(l)",
            "  SI LONGITUD(l) == 0 ENTONCES",
            "    RETORNAR 1",
            "  FIN SI",
            "  RETORNAR PRIMERO(l) * producto(RESTO(l))",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR producto([5, 2, 3])",
            "FIN"
          ],
          acceptedOutputs: ["30"],
          explanation: "5 por 2 por 3, y al final por 1. El error típico es creer que el caso base vuelve todo 0.",
          concept: "recursion-lista",
          requires: [
            "primero-resto",
            "estructura-algoritmo",
            "escribir-salida",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "longitud-lista",
            "comparaciones",
            "recursion"
          ]
        },
        {
          kind: "mc",
          id: "func-recursion-2-e3",
          prompt: "Una función recursiva suma una lista: el primero más la suma del resto. ¿Qué pasa si falta el caso de la lista vacía?",
          options: [
            "La suma da siempre 0",
            "Se pide el primero de una lista sin valores",
            "La lista se da vuelta",
            "Se suma dos veces el último"
          ],
          correctIndex: 1,
          explanation: "Sin freno, tarde o temprano llega a una lista sin valores y falla. El error típico es creer que la recursión se detiene sola.",
          concept: "recursion-lista",
          requires: ["recursion"]
        }
      ]
    },
    {
      id: "func-recursion-3",
      title: "Llevar la cuenta en la mano",
      summary: "El acumulado puede viajar como un parámetro más.",
      cards: [
        {
          title: "Una posta",
          text: "En una carrera de postas, cada corredor pasa el testigo. El acumulado es el testigo: cada llamada lo recibe, le suma y lo pasa.",
          visual: "accumulator",
          teaches: ["recursion-acumulador"]
        },
        {
          title: "Un parámetro más",
          text: "Al llegar a la lista vacía, el resultado ya está hecho: es el acumulado.",
          code: [
            "FUNCION sumaCon(l, total)",
            "  SI LONGITUD(l) == 0 ENTONCES",
            "    RETORNAR total",
            "  FIN SI",
            "  RETORNAR sumaCon(RESTO(l), total + PRIMERO(l))",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR sumaCon([4, 7, 2], 0)",
            "FIN"
          ],
          output: ["13"],
          teaches: ["recursion-acumulador"]
        },
        {
          title: "¿Te suena?",
          text: "Es lo mismo que hace REDUCIR: un acumulado que arranca con un valor y cambia con cada elemento.",
          teaches: ["recursion-acumulador"]
        }
      ],
      soundscape: "memory",
      difficulty: 338,
      exercises: [
        {
          kind: "predict_output",
          id: "func-recursion-3-e1",
          prompt: "Se arranca con 10. ¿Qué muestra?",
          code: [
            "FUNCION sumaCon(l, total)",
            "  SI LONGITUD(l) == 0 ENTONCES",
            "    RETORNAR total",
            "  FIN SI",
            "  RETORNAR sumaCon(RESTO(l), total + PRIMERO(l))",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR sumaCon([1, 2], 10)",
            "FIN"
          ],
          acceptedOutputs: ["13"],
          explanation: "Pasa por 11 y llega a 13. El error típico es olvidar el valor con que se empezó y responder 3.",
          concept: "recursion-acumulador",
          requires: [
            "primero-resto",
            "estructura-algoritmo",
            "escribir-salida",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "longitud-lista",
            "comparaciones",
            "expresiones-aritmeticas",
            "recursion"
          ]
        },
        {
          kind: "mc",
          id: "func-recursion-3-e2",
          prompt: "sumaCon(l, total) suma una lista y pasa el total en cada llamada. ¿Qué devuelve al llegar a la lista vacía?",
          options: [
            "Siempre 0",
            "El último valor",
            "La lista original",
            "El total acumulado"
          ],
          correctIndex: 3,
          explanation: "Todo ya se sumó en el camino. El error típico es copiar el RETORNAR 0 de la versión sin acumulador y perder el resultado.",
          concept: "recursion-acumulador",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "func-recursion-3-e3",
          prompt: "Completá para que cada llamada pase el total actualizado:",
          codeTemplate: [
            "FUNCION suma(l, t)",
            "  SI LONGITUD(l) == 0 ENTONCES",
            "    RETORNAR t",
            "  FIN SI",
            "  RETORNAR suma(RESTO(l), ___)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR suma([6, 3], 0)",
            "FIN"
          ],
          blanks: [
            {
              options: ["t + PRIMERO(l)", "t", "PRIMERO(l)"],
              correctIndex: 0
            }
          ],
          explanation: "El testigo pasa con lo que ya traía más el valor de ahora. El error típico es pasar solo el valor y olvidar lo acumulado.",
          concept: "recursion-acumulador",
          requires: [
            "primero-resto",
            "estructura-algoritmo",
            "escribir-salida",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "longitud-lista",
            "comparaciones",
            "expresiones-aritmeticas",
            "recursion"
          ]
        }
      ]
    },
    {
      id: "func-recursion-4",
      title: "Hasta dónde llega",
      summary: "Cada llamada pendiente ocupa lugar, y el lugar se termina.",
      cards: [
        {
          title: "Una pila de llamadas",
          text: "Con PRIMERO(l) + sumaDe(RESTO(l)) cada llamada espera a la siguiente. Con 100.000 valores hay 100.000 esperando: puede no alcanzar.",
          visual: "recursion-stack",
          teaches: ["recursion-limite"]
        },
        {
          title: "La versión con posta",
          text: "Si después de llamar no queda nada por hacer, es una llamada de cola. Algunos lenguajes lo aprovechan: reutilizan el lugar y no apilan.",
          teaches: ["recursion-limite"]
        },
        {
          title: "No confíes a ciegas",
          text: "No todos los lenguajes lo hacen. Con listas grandes, REDUCIR o un bucle son más seguros.",
          teaches: ["recursion-limite"]
        }
      ],
      soundscape: "terminal",
      difficulty: 339,
      exercises: [
        {
          kind: "mc",
          id: "func-recursion-4-e1",
          prompt: "¿Por qué una recursión muy larga puede fallar aunque esté bien escrita?",
          options: [
            "Porque se acumulan llamadas esperando",
            "Porque las listas largas se desordenan",
            "Porque los números se hacen negativos",
            "Porque el caso base deja de cumplirse"
          ],
          correctIndex: 0,
          explanation: "Cada llamada pendiente ocupa memoria. El error típico es buscar el error en la cuenta, cuando el límite es el espacio.",
          concept: "recursion-limite",
          requires: ["recursion"]
        },
        {
          kind: "mc",
          id: "func-recursion-4-e2",
          prompt: "¿En cuál no queda nada por hacer después de la llamada?",
          options: [
            "RETORNAR 1 + suma(RESTO(l))",
            "RETORNAR PRIMERO(l) * suma(RESTO(l))",
            "RETORNAR suma(RESTO(l), t + 1)",
            "RETORNAR suma(RESTO(l)) - 1"
          ],
          correctIndex: 2,
          explanation: "Las otras tienen que esperar para sumar, multiplicar o restar. El error típico es fijarse en cuántos datos recibe y no en qué falta hacer.",
          concept: "recursion-limite",
          requires: ["primero-resto", "retornar", "expresiones-aritmeticas"]
        },
        {
          kind: "predict_output",
          id: "func-recursion-4-e3",
          prompt: "¿Cuántas llamadas se hacen para una lista de 3, contando la de la lista vacía?",
          code: [
            "FUNCION llamadas(l)",
            "  SI LONGITUD(l) == 0 ENTONCES",
            "    RETORNAR 1",
            "  FIN SI",
            "  RETORNAR 1 + llamadas(RESTO(l))",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR llamadas([7, 7, 7])",
            "FIN"
          ],
          acceptedOutputs: ["4"],
          explanation: "Hay una por valor y una más con la lista vacía. El error típico es olvidar la última, que es el caso base.",
          concept: "recursion-limite",
          requires: [
            "primero-resto",
            "estructura-algoritmo",
            "escribir-salida",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "longitud-lista",
            "comparaciones",
            "expresiones-aritmeticas",
            "recursion"
          ]
        }
      ]
    },
    {
      id: "func-recursion-5",
      title: "¿Recursión o REDUCIR?",
      summary: "Para listas simples, REDUCIR. Para formas que se ramifican, recursión.",
      cards: [
        {
          title: "Lo común ya está hecho",
          text: "Sumar, contar, buscar el mayor: REDUCIR ya sabe recorrer. Escribirlo con recursión es repetir trabajo.",
          visual: "reduce-fold",
          teaches: ["recursion-o-reducir"]
        },
        {
          title: "Cuando se ramifica",
          text: "Una carpeta con carpetas adentro no es una lista. Ahí la recursión es la forma natural: cada carpeta se trata como la de afuera.",
          visual: "nested-subsystems",
          teaches: ["recursion-o-reducir"]
        },
        {
          title: "Dan lo mismo",
          text: "Para una lista, las dos formas responden igual. Elegí la que se entienda más rápido.",
          code: [
            "FUNCION suma(l)",
            "  SI LONGITUD(l) == 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR PRIMERO(l) + suma(RESTO(l))",
            "FIN FUNCION",
            "INICIO",
            "  l <- [8, 1]",
            "  ESCRIBIR suma(l) == REDUCIR(l, (a, n) -> a + n, 0)",
            "FIN"
          ],
          output: ["verdadero"],
          teaches: ["recursion-o-reducir"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 340,
      exercises: [
        {
          kind: "mc",
          id: "func-recursion-5-e1",
          prompt: "Hay que sumar el tamaño de una carpeta con carpetas adentro, sin saber cuántos niveles hay. ¿Qué conviene?",
          options: ["Un solo SUMAR", "Un bucle hasta 10", "Un FILTRAR", "Una recursión"],
          correctIndex: 3,
          explanation: "Cada carpeta se resuelve igual que la de afuera. El error típico es usar un bucle por nivel sin saber cuántos niveles hay.",
          concept: "recursion-o-reducir",
          requires: ["filtrar-lista", "sumar-lista", "recursion"]
        },
        {
          kind: "mc",
          id: "func-recursion-5-e2",
          prompt: "Hay que juntar las ventas de una lista de 200.000 valores. ¿Qué conviene?",
          options: ["Recursión", "REDUCIR", "FILTRAR", "TRANSFORMAR"],
          correctIndex: 1,
          explanation: "Recorre sin apilar llamadas. El error típico es elegir la recursión porque suena más funcional.",
          concept: "recursion-o-reducir",
          requires: ["filtrar-lista", "transformar-lista", "reducir", "recursion"]
        },
        {
          kind: "predict_output",
          id: "func-recursion-5-e3",
          prompt: "La misma cuenta de dos formas. ¿Qué muestra?",
          code: [
            "FUNCION max2(a, b)",
            "  SI a > b ENTONCES",
            "    RETORNAR a",
            "  FIN SI",
            "  RETORNAR b",
            "FIN FUNCION",
            "INICIO",
            "  l <- [6, 14, 9]",
            "  ESCRIBIR REDUCIR(l, max2, l[1]) - REDUCIR(RESTO(l), max2, l[2])",
            "FIN"
          ],
          acceptedOutputs: ["0"],
          explanation: "El 14 es el mayor en las dos listas, así que la resta da 0. El error típico es creer que RESTO deja afuera al mayor.",
          concept: "recursion-o-reducir",
          requires: [
            "reducir",
            "primero-resto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "comparaciones",
            "posicion-lista"
          ]
        },
        {
          kind: "write_code",
          id: "func-recursion-5-e4",
          prompt: "Escribí la función grandes(l), que devuelve cuántos números de la lista son mayores que 10. Hacelo con recursión: mirá el primero y seguí con el resto.",
          starter: [
            "INICIO",
            "  LEER a",
            "  ESCRIBIR grandes([a, 5, 30])",
            "  ESCRIBIR grandes([])",
            "FIN"
          ],
          mustUse: ["PRIMERO", "RESTO"],
          avoid: ["PARA", "MIENTRAS", "FILTRAR", "REDUCIR"],
          tests: [
            { inputs: ["20"], output: ["2", "0"] },
            { inputs: ["1"], output: ["1", "0"] },
            { inputs: ["10"], output: ["1", "0"] }
          ],
          solution: [
            "FUNCION grandes(l)",
            "  SI LONGITUD(l) == 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  SI PRIMERO(l) > 10 ENTONCES",
            "    RETORNAR 1 + grandes(RESTO(l))",
            "  FIN SI",
            "  RETORNAR grandes(RESTO(l))",
            "FIN FUNCION",
            "INICIO",
            "  LEER a",
            "  ESCRIBIR grandes([a, 5, 30])",
            "  ESCRIBIR grandes([])",
            "FIN"
          ],
          explanation: "Se resuelve el primero y se le pide lo demás a la misma función, hasta que la lista queda vacía. El error típico es olvidar el caso de la lista vacía y pedir su primero.",
          concept: "recursion-lista",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "condicion-si", "funcion", "fin-funcion", "retornar", "listas", "longitud-lista", "recursion", "comparaciones", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
