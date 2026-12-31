import type { Topic } from "@learn/shared";

/** Reducir */
export const reducir: Topic = {
  id: "func-reducir",
  title: "Reducir",
  description: "Juntar todos los valores de una lista en uno solo.",
  lessons: [
    {
      id: "func-reducir-1",
      title: "De muchos a uno",
      summary: "REDUCIR recorre la lista y va juntando todo en un acumulado.",
      cards: [
        {
          title: "Una alcancía",
          text: "Echás una moneda, después otra. Después de cada una hay un total nuevo. Al final queda un solo valor.",
          visual: "reduce-fold",
          teaches: ["reducir"]
        },
        {
          title: "Los tres datos",
          text: "REDUCIR(lista, función, inicial). La función recibe el acumulado y el valor que llega, y devuelve el acumulado nuevo.",
          code: [
            "INICIO",
            "  monedas <- [4, 5, 2]",
            "  ESCRIBIR REDUCIR(monedas, (total, m) -> total + m, 0)",
            "FIN"
          ],
          output: ["11"],
          teaches: ["reducir"]
        },
        {
          title: "Lo que ya conocías",
          text: "Es el acumulador de los bucles, sin el bucle. Vos escribís solo cómo se juntan dos valores.",
          teaches: ["reducir"]
        }
      ],
      soundscape: "engine",
      difficulty: 326,
      exercises: [
        {
          kind: "predict_output",
          id: "func-reducir-1-e1",
          prompt: "Se junta la distancia de tres etapas. ¿Qué muestra?",
          code: [
            "INICIO",
            "  etapas <- [10, 25, 15]",
            "  ESCRIBIR REDUCIR(etapas, (t, e) -> t + e, 0)",
            "FIN"
          ],
          acceptedOutputs: ["50"],
          explanation: "Va de 0 a 10, a 35 y a 50. El error típico es responder con una lista: REDUCIR devuelve un solo valor.",
          concept: "reducir",
          requires: [
            "funcion-anonima",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-reducir-1-e2",
          prompt: "En REDUCIR(l, (a, b) -> a + b, 0), ¿qué es a?",
          options: [
            "Lo acumulado hasta ese momento",
            "El primer valor de la lista",
            "El valor que llega en esa vuelta",
            "La cantidad de valores"
          ],
          correctIndex: 0,
          explanation: "El primer dato es el acumulado y el segundo, el valor que llega. El error típico es darlos vuelta.",
          concept: "reducir",
          requires: ["funcion-anonima", "expresiones-aritmeticas"]
        },
        {
          kind: "fill_blank",
          id: "func-reducir-1-e3",
          prompt: "Completá para multiplicar todos los valores:",
          codeTemplate: ["INICIO", "  ESCRIBIR REDUCIR([2, 3, 4], ___, 1)", "FIN"],
          blanks: [
            {
              options: ["(a, n) -> a + n", "(a, n) -> n", "(a, n) -> a * n"],
              correctIndex: 2
            }
          ],
          explanation: "El acumulado se multiplica por cada valor. El error típico es devolver solo n y quedarse con el último.",
          concept: "reducir",
          requires: [
            "funcion-anonima",
            "estructura-algoritmo",
            "escribir-salida",
            "listas",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "func-reducir-2",
      title: "Con qué se empieza",
      summary: "Lo común es empezar con el valor que no cambia la cuenta: 0 al sumar, 1 al multiplicar.",
      cards: [
        {
          title: "Una alcancía vacía",
          text: "Para sumar se arranca en 0, porque sumar 0 no cambia nada. Para multiplicar se arranca en 1, por lo mismo.",
          visual: "reduce-fold",
          teaches: ["valor-inicial"]
        },
        {
          title: "Si te equivocás",
          text: "Multiplicar arrancando en 0 da siempre 0. No importa qué haya en la lista.",
          code: [
            "INICIO",
            "  l <- [5, 2]",
            "  ESCRIBIR REDUCIR(l, (a, n) -> a * n, 0)",
            "  ESCRIBIR REDUCIR(l, (a, n) -> a * n, 1)",
            "FIN"
          ],
          output: ["0", "10"],
          teaches: ["valor-inicial"]
        },
        {
          title: "La lista vacía",
          text: "Si no hay valores, el resultado es el inicial. Por eso REDUCIR con una lista vacía no falla: devuelve el valor con el que empezaste.",
          teaches: ["valor-inicial"]
        }
      ],
      soundscape: "memory",
      difficulty: 327,
      exercises: [
        {
          kind: "mc",
          id: "func-reducir-2-e1",
          prompt: "Se reduce una lista vacía con suma e inicial 0. ¿Qué da?",
          options: ["Un error", "La lista vacía", "0", "1"],
          correctIndex: 2,
          explanation: "No entró ningún valor, así que queda el inicial. El error típico es esperar un error porque no hay nada que sumar.",
          concept: "valor-inicial",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-reducir-2-e2",
          prompt: "Ya había 100 puntos guardados. ¿Qué muestra?",
          code: [
            "INICIO",
            "  nuevos <- [10, 20]",
            "  ESCRIBIR REDUCIR(nuevos, (t, n) -> t + n, 100)",
            "FIN"
          ],
          acceptedOutputs: ["130"],
          explanation: "Se empieza en 100 y se suman 30. El error típico es creer que el inicial siempre es 0.",
          concept: "valor-inicial",
          requires: [
            "funcion-anonima",
            "reducir",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-reducir-2-e3",
          prompt: "Se multiplican todos los valores de [2, 3] arrancando en 0. ¿Qué pasa?",
          options: [
            "Da 6, como corresponde",
            "Da 5, porque los suma",
            "Da error por multiplicar por 0",
            "Da 0, sin importar la lista"
          ],
          correctIndex: 3,
          explanation: "0 por cualquier cosa es 0. El error típico es copiar el inicial de la suma.",
          concept: "valor-inicial",
          requires: ["listas"]
        }
      ]
    },
    {
      id: "func-reducir-3",
      title: "El mayor, el menor, cuántos",
      summary: "Cambiando la función, REDUCIR responde otras preguntas.",
      cards: [
        {
          title: "El campeón que defiende",
          text: "Para buscar el mayor, el acumulado es el mejor hasta ahora. Cada valor nuevo lo desafía y queda el que gana.",
          visual: "list-maximum",
          teaches: ["reducir-maximo"]
        },
        {
          title: "Con una función propia",
          text: "mayor recibe dos números y devuelve el más grande. REDUCIR la usa entre el campeón y cada valor.",
          code: [
            "FUNCION mayor(a, b)",
            "  SI a > b ENTONCES",
            "    RETORNAR a",
            "  FIN SI",
            "  RETORNAR b",
            "FIN FUNCION",
            "INICIO",
            "  t <- [18, 31, 25]",
            "  ESCRIBIR REDUCIR(t, mayor, t[1])",
            "FIN"
          ],
          output: ["31"],
          teaches: ["reducir-maximo"]
        },
        {
          title: "También contar",
          text: "Para contar, el acumulado suma 1 por cada valor y no mira cuánto vale: (total, x) -> total + 1.",
          teaches: ["reducir-maximo"]
        }
      ],
      soundscape: "machine",
      difficulty: 328,
      exercises: [
        {
          kind: "predict_output",
          id: "func-reducir-3-e1",
          prompt: "La función no usa el valor que llega. ¿Qué muestra?",
          code: [
            "INICIO",
            "  l <- [70, 80, 90, 10]",
            "  ESCRIBIR REDUCIR(l, (t, x) -> t + 1, 0)",
            "FIN"
          ],
          acceptedOutputs: ["4"],
          explanation: "Suma 1 por cada valor: los cuenta. El error típico es sumar los valores y responder 250.",
          concept: "reducir-maximo",
          requires: [
            "funcion-anonima",
            "reducir",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "func-reducir-3-e2",
          prompt: "Queremos el precio más bajo. Completá la función:",
          codeTemplate: [
            "FUNCION menor(a, b)",
            "  SI ___ ENTONCES",
            "    RETORNAR a",
            "  FIN SI",
            "  RETORNAR b",
            "FIN FUNCION",
            "INICIO",
            "  p <- [90, 40, 65]",
            "  ESCRIBIR REDUCIR(p, menor, p[1])",
            "FIN"
          ],
          blanks: [
            {
              options: ["a > b", "a < b", "a == b"],
              correctIndex: 1
            }
          ],
          explanation: "Si el acumulado es más chico, sigue ganando. El error típico es dejar la comparación del mayor.",
          concept: "reducir-maximo",
          requires: [
            "reducir",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "posicion-lista",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "func-reducir-3-e3",
          prompt: "Todas las temperaturas del día son bajo cero. ¿Por qué no conviene buscar la mayor arrancando en 0?",
          options: [
            "Porque REDUCIR no acepta negativos",
            "Porque ganaría el 0, que no está en la lista",
            "Porque el 0 da siempre un error",
            "Porque saldría la más baja"
          ],
          correctIndex: 1,
          explanation: "Todos los valores pierden contra el 0. El error típico es usar el 0 por costumbre, en vez de un valor de la lista.",
          concept: "reducir-maximo",
          requires: ["reducir"]
        }
      ]
    },
    {
      id: "func-reducir-4",
      title: "Seguirlo paso a paso",
      summary: "Una tabla con el acumulado y el valor muestra qué hizo REDUCIR.",
      cards: [
        {
          title: "Dos columnas",
          text: "Anotá el acumulado y el valor que llega. El resultado de cada renglón es el acumulado del siguiente.",
          visual: "trace-table",
          teaches: ["seguir-reduccion"]
        },
        {
          title: "Con [3, 1, 6]",
          text: "Para la suma: 0 y 3 dan 3; 3 y 1 dan 4; 4 y 6 dan 10. Son tantos renglones como valores.",
          code: [
            "INICIO",
            "  l <- [3, 1, 6]",
            "  a <- 0 + l[1]",
            "  b <- a + l[2]",
            "  c <- b + l[3]",
            "  ESCRIBIR a, \" \", b, \" \", c",
            "  ESCRIBIR REDUCIR(l, (t, n) -> t + n, 0) == c",
            "FIN"
          ],
          output: ["3 4 10", "verdadero"],
          teaches: ["seguir-reduccion"]
        },
        {
          title: "Cuando la cuenta es rara",
          text: "Si la función hace dos cosas, la tabla te salva. No intentes adivinar el resultado de una mirada.",
          teaches: ["seguir-reduccion"]
        }
      ],
      soundscape: "terminal",
      difficulty: 329,
      exercises: [
        {
          kind: "predict_output",
          id: "func-reducir-4-e1",
          prompt: "Se dobla lo acumulado antes de sumar. ¿Qué muestra?",
          code: [
            "INICIO",
            "  ESCRIBIR REDUCIR([1, 1, 1], (a, n) -> a * 2 + n, 0)",
            "FIN"
          ],
          acceptedOutputs: ["7"],
          explanation: "Va de 0 a 1, a 3 y a 7. El error típico es sumar todo primero y doblar una sola vez al final.",
          concept: "seguir-reduccion",
          requires: [
            "funcion-anonima",
            "reducir",
            "estructura-algoritmo",
            "escribir-salida",
            "listas",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-reducir-4-e2",
          prompt: "Al reducir una lista de 6 valores, ¿cuántas veces se usa la función?",
          options: ["1", "5", "6", "12"],
          correctIndex: 2,
          explanation: "Una vez por cada valor que llega, porque hay un inicial. El error típico es contar una sola, como si juntara todo de golpe.",
          concept: "seguir-reduccion",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-reducir-4-e3",
          prompt: "Cada número se agrega al final del anterior. ¿Qué número se arma?",
          code: [
            "INICIO",
            "  ESCRIBIR REDUCIR([4, 0, 7], (a, d) -> a * 10 + d, 0)",
            "FIN"
          ],
          acceptedOutputs: ["407"],
          explanation: "De 0 a 4, a 40 y a 407. El error típico es sumar las cifras y responder 11.",
          concept: "seguir-reduccion",
          requires: [
            "funcion-anonima",
            "reducir",
            "estructura-algoritmo",
            "escribir-salida",
            "listas",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "func-reducir-5",
      title: "Cuando importa el orden",
      summary: "Con la suma dan igual el orden y los grupos; con otras cuentas, no.",
      cards: [
        {
          title: "El orden puede importar",
          text: "REDUCIR va de izquierda a derecha. Al armar un número con cifras, 4 y 7 dan 47, pero 7 y 4 dan 74. Con la suma daría igual.",
          code: [
            "INICIO",
            "  ESCRIBIR REDUCIR([4, 7], (a, d) -> a * 10 + d, 0)",
            "  ESCRIBIR REDUCIR([7, 4], (a, d) -> a * 10 + d, 0)",
            "FIN"
          ],
          output: ["47", "74"],
          teaches: ["reducir-orden"]
        },
        {
          title: "Agrupar de otra forma",
          text: "Con la suma podés juntar por partes y después unir: da lo mismo. Eso permite repartir el trabajo. Con la resta no se puede.",
          visual: "parallel-split",
          teaches: ["reducir-orden", "paralelo"]
        },
        {
          title: "Cómo saberlo",
          text: "Para el orden, invertí la lista y compará. Para repartir, agrupá distinto: (10 - 5) - 2 da 3, pero 10 - (5 - 2) da 7. Por eso la resta no se reparte así.",
          teaches: ["reducir-orden"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 330,
      exercises: [
        {
          kind: "mc",
          id: "func-reducir-5-e1",
          prompt: "¿Con cuál de estas cuentas podés cambiar el orden de la lista sin que cambie el resultado?",
          options: [
            "Quedarse con el mayor",
            "Quedarse con el último",
            "Quedarse con el primero",
            "Armar un número con las cifras"
          ],
          correctIndex: 0,
          explanation: "El mayor es el mismo en cualquier orden. El error típico es suponer que solo la suma tiene esa propiedad.",
          concept: "reducir-orden",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-reducir-5-e2",
          prompt: "Se gastan tres montos de un saldo. ¿Qué muestra?",
          code: [
            "INICIO",
            "  ESCRIBIR REDUCIR([15, 5, 10], (s, g) -> s - g, 80)",
            "FIN"
          ],
          acceptedOutputs: ["50"],
          explanation: "80 baja a 65, a 60 y a 50. El error típico es poner el saldo adentro de la lista y restarlo también.",
          concept: "reducir-orden",
          requires: [
            "funcion-anonima",
            "reducir",
            "estructura-algoritmo",
            "escribir-salida",
            "listas",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "func-reducir-5-e3",
          prompt: "El acumulado es el saldo y llega un gasto. Completá:",
          codeTemplate: ["INICIO", "  ESCRIBIR REDUCIR([20, 30], ___, 90)", "FIN"],
          blanks: [
            {
              options: ["(s, g) -> s - g", "(s, g) -> g - s", "(s, g) -> s + g"],
              correctIndex: 0
            }
          ],
          explanation: "Primero va lo acumulado y se le resta el gasto. El error típico es restar al revés: al gasto, el saldo.",
          concept: "reducir-orden",
          requires: [
            "funcion-anonima",
            "reducir",
            "estructura-algoritmo",
            "escribir-salida",
            "listas",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "write_code",
          id: "func-reducir-5-e4",
          prompt: "Usá REDUCIR para multiplicar todos los números de la lista y mostrá el resultado.",
          starter: [
            "INICIO",
            "  LEER x",
            "  l <- [2, 3, x]",
            "FIN"
          ],
          mustUse: ["REDUCIR"],
          avoid: ["PARA", "MIENTRAS"],
          tests: [
            { inputs: ["4"], output: ["24"] },
            { inputs: ["1"], output: ["6"] },
            { inputs: ["0"], output: ["0"] }
          ],
          solution: [
            "INICIO",
            "  LEER x",
            "  l <- [2, 3, x]",
            "  ESCRIBIR REDUCIR(l, (a, n) -> a * n, 1)",
            "FIN"
          ],
          explanation: "Al multiplicar se arranca en 1, que no cambia nada. El error típico es arrancar en 0, y todo da 0.",
          concept: "reducir",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "listas", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
