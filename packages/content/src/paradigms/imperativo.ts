import type { Topic } from "@learn/shared";

/** Imperativo: órdenes y estado */
export const imperativo: Topic = {
  id: "para-imperativo",
  title: "Imperativo: órdenes y estado",
  description: "Órdenes en secuencia que cambian los valores guardados.",
  lessons: [
    {
      id: "para-imperativo-1",
      title: "Órdenes en secuencia",
      summary: "El paradigma imperativo resuelve con órdenes que se ejecutan una detrás de otra.",
      cards: [
        {
          title: "Dar órdenes",
          text: "En el paradigma imperativo un programa es una lista de órdenes. Se ejecutan de arriba abajo, una por vez.",
          visual: "algorithm-steps",
          teaches: ["paradigma-imperativo"]
        },
        {
          title: "Ya lo venías usando",
          text: "Todo lo que escribiste en pseudocódigo con INICIO, asignaciones y bucles es imperativo. Ahora le ponés nombre a esa forma de pensar.",
          visual: "algorithm-steps",
          teaches: ["paradigma-imperativo"]
        },
        {
          title: "Cargar la tarjeta",
          text: "Tres órdenes: cuánto hay, cuánto se carga y cuánto cuesta el viaje. Cada una deja listo el terreno para la siguiente.",
          code: [
            "INICIO",
            "  tarjeta <- 40",
            "  tarjeta <- tarjeta + 200",
            "  tarjeta <- tarjeta - 90",
            "  ESCRIBIR tarjeta",
            "FIN"
          ],
          output: ["150"],
          visual: "assignment-update",
          teaches: ["paradigma-imperativo"]
        }
      ],
      soundscape: "engine",
      difficulty: 206,
      exercises: [
        {
          kind: "mc",
          id: "para-imperativo-1-e1",
          prompt: "¿Qué caracteriza a un programa imperativo?",
          options: [
            "Es una descripción del resultado sin pasos",
            "Es una lista de preguntas para la persona",
            "Es un conjunto de datos sin instrucciones",
            "Es una serie de órdenes que se ejecutan en orden"
          ],
          correctIndex: 3,
          explanation: "Imperativo viene de ordenar: hacé esto, después esto. El error típico es confundirlo con describir solamente el resultado.",
          concept: "paradigma-imperativo",
          requires: []
        },
        {
          kind: "order_steps",
          id: "para-imperativo-1-e2",
          prompt: "Ordená las órdenes para descontar 50 de una caja con 200 y mostrar lo que queda:",
          steps: ["INICIO", "caja <- 200", "caja <- caja - 50", "ESCRIBIR caja", "FIN"],
          explanation: "Primero se guarda 200, después se descuenta y al final se muestra 150. El error típico es descontar antes de tener un valor guardado.",
          concept: "paradigma-imperativo",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "predict_output",
          id: "para-imperativo-1-e3",
          prompt: "¿Qué número queda después de las tres órdenes?",
          code: [
            "INICIO",
            "  bateria <- 80",
            "  bateria <- bateria - 30",
            "  bateria <- bateria + 15",
            "  ESCRIBIR bateria",
            "FIN"
          ],
          acceptedOutputs: ["65"],
          explanation: "80 menos 30 es 50, y 50 más 15 es 65. El error típico es hacer cada cuenta sobre el 80 del principio.",
          concept: "paradigma-imperativo",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "para-imperativo-2",
      title: "El estado",
      summary: "El estado es el conjunto de valores guardados en un momento del programa.",
      cards: [
        {
          title: "Una foto del programa",
          text: "El estado es todo lo que el programa tiene guardado en un momento. Es como sacarle una foto a las variables.",
          visual: "state-changes",
          teaches: ["estado-programa"]
        },
        {
          title: "Cada orden saca otra foto",
          text: "En el dibujo, saldo vale 100, después 150 y al final 120. Son tres estados distintos de la misma variable.",
          code: [
            "INICIO",
            "  saldo <- 100",
            "  ESCRIBIR saldo",
            "  saldo <- saldo + 50",
            "  ESCRIBIR saldo",
            "  saldo <- saldo - 30",
            "  ESCRIBIR saldo",
            "FIN"
          ],
          output: ["100", "150", "120"],
          visual: "state-changes",
          teaches: ["estado-programa", "paradigma-imperativo"]
        },
        {
          title: "El valor viejo se pierde",
          text: "Cuando guardás un valor nuevo, el anterior desaparece. Si lo vas a necesitar, guardalo antes en otra variable.",
          visual: "variable-box",
          teaches: ["estado-programa"]
        }
      ],
      soundscape: "memory",
      difficulty: 207,
      exercises: [
        {
          kind: "mc",
          id: "para-imperativo-2-e1",
          prompt: "Un programa tiene nivel en 3 y vidas en 2. ¿Cuál es su estado en ese momento?",
          options: [
            "Los valores de nivel y vidas: 3 y 2",
            "La cantidad de variables: dos",
            "La última orden que se ejecutó",
            "El texto que se ve en la pantalla"
          ],
          correctIndex: 0,
          explanation: "El estado son los valores guardados en ese momento. El error típico es contar las variables en vez de mirar qué guardan.",
          concept: "estado-programa",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-imperativo-2-e2",
          prompt: "Se guarda una copia antes del cambio. ¿Qué se muestra?",
          code: [
            "INICIO",
            "  vidas <- 3",
            "  antes <- vidas",
            "  vidas <- vidas - 1",
            "  ESCRIBIR antes, \" y \", vidas",
            "FIN"
          ],
          acceptedOutputs: ["3 y 2"],
          explanation: "antes guardó una copia del 3, y vidas bajó a 2. El error típico es creer que antes también cambia.",
          concept: "estado-programa",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "para-imperativo-2-e3",
          prompt: "Completá para que el programa recuerde el puntaje viejo antes de cambiarlo:",
          codeTemplate: [
            "INICIO",
            "  puntaje <- 70",
            "  viejo <- ___",
            "  puntaje <- 95",
            "  ESCRIBIR \"Subiste \", puntaje - viejo",
            "FIN"
          ],
          blanks: [
            {
              options: ["viejo", "puntaje", "95"],
              correctIndex: 1
            }
          ],
          explanation: "viejo guarda el 70 antes de que se pierda, y la diferencia es 25. El error típico es guardar el valor nuevo y que la diferencia dé 0.",
          concept: "estado-programa",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "para-imperativo-3",
      title: "Seguir el estado línea por línea",
      summary: "Anotar los valores después de cada orden evita adivinar.",
      cards: [
        {
          title: "Una fila por orden",
          text: "Para entender un programa imperativo, anotá los valores después de cada orden. No adivines: seguí la fila.",
          visual: "trace-table",
          teaches: ["seguir-estado"]
        },
        {
          title: "Con dos variables",
          text: "Acá cambian dos valores por turno. Después de cada línea, solo una variable es distinta a la fila anterior.",
          code: [
            "INICIO",
            "  mate <- 5",
            "  termo <- 10",
            "  termo <- termo - mate",
            "  mate <- mate - 1",
            "  termo <- termo - mate",
            "  ESCRIBIR \"Termo: \", termo",
            "  ESCRIBIR \"Mate: \", mate",
            "FIN"
          ],
          output: ["Termo: 1", "Mate: 4"],
          visual: "trace-table",
          teaches: ["seguir-estado"]
        },
        {
          title: "En un bucle, una fila por vuelta",
          text: "Con un bucle, agregá una fila por vuelta. Si algo sale mal, la primera fila que no esperabas te muestra dónde.",
          visual: "trace-table",
          teaches: ["seguir-estado"]
        }
      ],
      soundscape: "memory",
      difficulty: 208,
      exercises: [
        {
          kind: "predict_output",
          id: "para-imperativo-3-e1",
          prompt: "Seguí el estado: ¿qué vale b al final?",
          code: [
            "INICIO",
            "  a <- 2",
            "  b <- 3",
            "  a <- a + b",
            "  b <- a * 2",
            "  ESCRIBIR b",
            "FIN"
          ],
          acceptedOutputs: ["10"],
          explanation: "a pasa a valer 5 y b guarda el doble, 10. El error típico es usar el 2 original de a y responder 4.",
          concept: "seguir-estado",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "para-imperativo-3-e2",
          prompt: "Anotás los valores después de cada línea y en la cuarta aparece uno que no esperabas. ¿Dónde mirás primero?",
          options: [
            "En la última línea, porque muestra el resultado",
            "En la primera línea, porque ahí empieza todo",
            "En la cuarta línea y en los valores que usa",
            "En todas las líneas otra vez, sin un orden"
          ],
          correctIndex: 2,
          explanation: "El estado estaba bien hasta la tercera, así que el problema aparece en la cuarta. El error típico es mirar solo el resultado final.",
          concept: "seguir-estado",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-imperativo-3-e3",
          prompt: "¿Qué número muestra el programa cuando termina el bucle?",
          code: [
            "INICIO",
            "  hojas <- 1",
            "  dia <- 1",
            "  MIENTRAS dia <= 3 HACER",
            "    hojas <- hojas * 2",
            "    dia <- dia + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR hojas",
            "FIN"
          ],
          acceptedOutputs: ["8"],
          explanation: "hojas se duplica tres veces: 2, 4 y 8. El error típico es multiplicar por el número de día y responder 6.",
          concept: "seguir-estado",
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
      id: "para-imperativo-4",
      title: "El orden cambia el resultado",
      summary: "Las mismas órdenes en otro orden pueden dejar otro estado.",
      cards: [
        {
          title: "Primero las medias",
          text: "Ponerte las medias y después las zapatillas no es lo mismo que al revés. Con las órdenes de un programa pasa igual.",
          visual: "algorithm-steps",
          teaches: ["orden-ordenes"]
        },
        {
          title: "Primero el descuento",
          text: "Restar 20 y después duplicar da un resultado. Mirá cuánto queda con ese orden.",
          code: [
            "INICIO",
            "  precio <- 100",
            "  precio <- precio - 20",
            "  precio <- precio * 2",
            "  ESCRIBIR precio",
            "FIN"
          ],
          output: ["160"],
          visual: "assignment-update",
          teaches: ["orden-ordenes"]
        },
        {
          title: "Primero duplicar",
          text: "Las mismas dos órdenes, al revés. El precio de partida es igual, pero el final cambia.",
          code: [
            "INICIO",
            "  precio <- 100",
            "  precio <- precio * 2",
            "  precio <- precio - 20",
            "  ESCRIBIR precio",
            "FIN"
          ],
          output: ["180"],
          visual: "assignment-update",
          teaches: ["orden-ordenes"]
        },
        {
          title: "A veces no cambia",
          text: "Sumar 50 y restar 30 da lo mismo en cualquier orden. Pero para estar seguro hay que seguir el estado, no suponerlo.",
          visual: "state-changes",
          teaches: ["orden-ordenes"]
        }
      ],
      soundscape: "engine",
      difficulty: 209,
      exercises: [
        {
          kind: "mc",
          id: "para-imperativo-4-e1",
          prompt: "¿Por qué el orden importa en un programa imperativo?",
          options: [
            "Porque cada orden vuelve a empezar del valor inicial",
            "Porque el programa acomoda las órdenes antes de empezar",
            "Porque la última orden anula a todas las anteriores",
            "Porque cada orden usa los valores que dejó la anterior"
          ],
          correctIndex: 3,
          explanation: "Cada orden trabaja sobre el estado que encuentra. El error típico es creer que cada línea empieza de cero.",
          concept: "orden-ordenes",
          requires: []
        },
        {
          kind: "order_steps",
          id: "para-imperativo-4-e2",
          prompt: "Un boleto cuesta 30. Ordená para sumarle 10, duplicarlo y mostrar 80:",
          steps: [
            "INICIO",
            "boleto <- 30",
            "boleto <- boleto + 10",
            "boleto <- boleto * 2",
            "ESCRIBIR boleto",
            "FIN"
          ],
          explanation: "30 más 10 es 40, y el doble es 80. El error típico es duplicar primero, que da 70.",
          concept: "orden-ordenes",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "para-imperativo-4-e3",
          prompt: "Para que muestre 14, ¿qué orden va en el espacio?",
          codeTemplate: ["INICIO", "  n <- 4", "  n <- n + 3", "  ___", "  ESCRIBIR n", "FIN"],
          blanks: [
            {
              options: ["n <- n * 2", "n <- n + 2", "n <- 2 * 4"],
              correctIndex: 0
            }
          ],
          explanation: "n vale 7 y el doble es 14. El error típico es duplicar el 4 del principio, que ya no está guardado.",
          concept: "orden-ordenes",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "para-imperativo-5",
      title: "Ventajas y riesgos",
      summary: "El imperativo da control, pero muchos cambios son difíciles de seguir.",
      cards: [
        {
          title: "Control sobre cada paso",
          text: "Con órdenes decidís exactamente qué pasa y cuándo. Es natural para recetas, trámites y cálculos por etapas.",
          visual: "state-changes",
          teaches: ["limites-imperativo"]
        },
        {
          title: "El riesgo: muchos cambios",
          text: "Si diez partes del programa modifican la misma variable, cuesta saber quién dejó ese valor. Ahí aparecen los errores.",
          visual: "variable-box",
          teaches: ["limites-imperativo"]
        },
        {
          title: "Cambios en dos lugares",
          text: "El stock cambia en dos líneas distintas, y una depende del día. Para saber por qué termina en 9 hay que seguir cada vuelta.",
          code: [
            "INICIO",
            "  stock <- 10",
            "  PARA dia <- 1 HASTA 3 HACER",
            "    stock <- stock - dia",
            "    SI dia == 2 ENTONCES",
            "      stock <- stock + 5",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR stock",
            "FIN"
          ],
          output: ["9"],
          teaches: ["limites-imperativo"]
        }
      ],
      soundscape: "engine",
      difficulty: 210,
      exercises: [
        {
          kind: "mc",
          id: "para-imperativo-5-e1",
          prompt: "¿Cuándo resulta cómodo pensar de forma imperativa?",
          options: [
            "Cuando solo importa describir un resultado",
            "Cuando la tarea es una secuencia clara de pasos",
            "Cuando nadie sabe en qué orden van los pasos",
            "Cuando muchas partes cambian el mismo dato"
          ],
          correctIndex: 1,
          explanation: "Si los pasos y su orden están claros, dar órdenes es directo. El error típico es usarlo también cuando todo cambia el mismo dato.",
          concept: "limites-imperativo",
          requires: []
        },
        {
          kind: "mc",
          id: "para-imperativo-5-e2",
          prompt: "Un valor quedó mal y siete funciones distintas lo modifican. ¿Qué riesgo del imperativo se ve?",
          options: [
            "Que el programa no puede tener funciones",
            "Que las variables no guardan números",
            "Que cuesta saber qué parte lo cambió",
            "Que el orden de las líneas no importa"
          ],
          correctIndex: 2,
          explanation: "Cuantas más partes cambian un dato, más difícil es encontrar el error. El error típico es culpar a la última función que se ejecutó.",
          concept: "limites-imperativo",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-imperativo-5-e3",
          prompt: "Los tres cambios tocan el mismo valor. ¿Cuánto vale energia al final?",
          code: [
            "INICIO",
            "  energia <- 10",
            "  PARA hora <- 1 HASTA 3 HACER",
            "    energia <- energia - hora",
            "  FIN PARA",
            "  ESCRIBIR energia",
            "FIN"
          ],
          acceptedOutputs: ["4"],
          explanation: "Se resta 1, después 2 y después 3: de 10 queda 4. El error típico es restar 3 una sola vez y responder 7.",
          concept: "limites-imperativo",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "expresiones-aritmeticas"
          ]
        }
      ]
    }
  ]
};
