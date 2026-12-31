import type { Topic } from "@learn/shared";

/** Funciones como datos */
export const valores: Topic = {
  id: "func-valores",
  title: "Funciones como datos",
  description: "Guardar, pasar y elegir funciones como cualquier valor.",
  lessons: [
    {
      id: "func-valores-1",
      title: "Guardar una función",
      summary: "Una variable puede guardar una función.",
      cards: [
        {
          title: "Un valor más",
          text: "Una variable guarda números, textos, listas... y también funciones. Después la llamás por el nombre de la variable.",
          visual: "function-value",
          teaches: ["funcion-valor"]
        },
        {
          title: "Con paréntesis o sin ellos",
          text: "doble es la función. doble(4) es el resultado de usarla. Sin paréntesis no se ejecuta nada: solo la nombrás.",
          code: [
            "FUNCION doble(n)",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "INICIO",
            "  f <- doble",
            "  ESCRIBIR f(4)",
            "  ESCRIBIR f(10)",
            "FIN"
          ],
          output: ["8", "20"],
          teaches: ["funcion-valor"]
        },
        {
          title: "Cambiar de función",
          text: "Si después guardás otra función en f, la misma línea f(4) hace otra cosa. Cambiás el comportamiento sin tocar la llamada.",
          teaches: ["funcion-valor"]
        }
      ],
      soundscape: "memory",
      difficulty: 311,
      exercises: [
        {
          kind: "mc",
          id: "func-valores-1-e1",
          prompt: "Con f <- triple, ¿qué se guarda en f?",
          options: [
            "El resultado de triple",
            "La función triple",
            "El número 3",
            "El texto \"triple\""
          ],
          correctIndex: 1,
          explanation: "Sin paréntesis no se ejecuta: se guarda la función. El error típico es pensar que ya se calculó algo.",
          concept: "funcion-valor",
          requires: ["asignacion"]
        },
        {
          kind: "predict_output",
          id: "func-valores-1-e2",
          prompt: "La variable cambia de función. ¿Qué muestra?",
          code: [
            "FUNCION sumarDiez(n)",
            "  RETORNAR n + 10",
            "FIN FUNCION",
            "FUNCION mitad(n)",
            "  RETORNAR n / 2",
            "FIN FUNCION",
            "INICIO",
            "  regla <- sumarDiez",
            "  a <- regla(30)",
            "  regla <- mitad",
            "  ESCRIBIR a, \" \", regla(30)",
            "FIN"
          ],
          acceptedOutputs: ["40 15"],
          explanation: "Primero regla es sumarDiez y después es mitad. El error típico es usar la misma función las dos veces.",
          concept: "funcion-valor",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "func-valores-1-e3",
          prompt: "Completá para guardar la función y usarla más tarde:",
          codeTemplate: [
            "FUNCION cuadrado(n)",
            "  RETORNAR n * n",
            "FIN FUNCION",
            "INICIO",
            "  g <- ___",
            "  ESCRIBIR g(5)",
            "FIN"
          ],
          blanks: [
            {
              options: ["cuadrado(5)", "cuadrado", "25"],
              correctIndex: 1
            }
          ],
          explanation: "Se guarda la función, sin paréntesis. El error típico es guardar el resultado: un 25 no se puede llamar.",
          concept: "funcion-valor",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "func-valores-2",
      title: "Pasar una función a otra",
      summary: "Una función puede recibir otra y usarla adentro.",
      cards: [
        {
          title: "Un ayudante con instrucciones",
          text: "Le das a alguien una pila de papeles y una instrucción: \"sellalos\". TRANSFORMAR es igual: recibe la lista y qué hacer con cada valor.",
          visual: "map-each",
          teaches: ["funcion-parametro"]
        },
        {
          title: "También en las tuyas",
          text: "dosVeces recibe una función y un valor. No sabe qué hace esa función: solo la usa dos veces.",
          code: [
            "FUNCION dosVeces(f, x)",
            "  RETORNAR f(f(x))",
            "FIN FUNCION",
            "FUNCION masTres(n)",
            "  RETORNAR n + 3",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR dosVeces(masTres, 10)",
            "FIN"
          ],
          output: ["16"],
          teaches: ["funcion-parametro"]
        },
        {
          title: "Lo fijo y lo que cambia",
          text: "dosVeces es lo fijo: repetir. La función que le pasás es lo que cambia. Separarlos evita escribir una copia para cada caso.",
          teaches: ["funcion-parametro"]
        }
      ],
      soundscape: "network",
      difficulty: 312,
      exercises: [
        {
          kind: "predict_output",
          id: "func-valores-2-e1",
          prompt: "dosVeces recibe la función doble y un 5. ¿Qué muestra?",
          code: [
            "FUNCION dosVeces(f, x)",
            "  RETORNAR f(f(x))",
            "FIN FUNCION",
            "FUNCION doble(n)",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR dosVeces(doble, 5)",
            "FIN"
          ],
          acceptedOutputs: ["20"],
          explanation: "5 pasa a 10 y 10 pasa a 20. El error típico es aplicar doble una sola vez y responder 10.",
          concept: "funcion-parametro",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-valores-2-e2",
          prompt: "dosVeces recibe una función y un valor. En dosVeces(masTres, 10), ¿por qué masTres va sin paréntesis?",
          options: [
            "Porque masTres no recibe datos",
            "Porque los paréntesis son opcionales",
            "Porque dosVeces no devuelve nada",
            "Porque se entrega la función, no su resultado"
          ],
          correctIndex: 3,
          explanation: "dosVeces la va a llamar cuando la necesite. El error típico es escribir masTres(10) y entregar un número.",
          concept: "funcion-parametro",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "func-valores-2-e3",
          prompt: "aplicar recibe una función y un valor. Completá su cuerpo:",
          codeTemplate: [
            "FUNCION aplicar(f, x)",
            "  RETORNAR ___",
            "FIN FUNCION",
            "FUNCION triple(n)",
            "  RETORNAR n * 3",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR aplicar(triple, 7)",
            "FIN"
          ],
          blanks: [
            {
              options: ["f(x)", "x(f)", "f"],
              correctIndex: 0
            }
          ],
          explanation: "Se usa la función recibida con el valor recibido. El error típico es devolver f sin llamarla.",
          concept: "funcion-parametro",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "func-valores-3",
      title: "Funciones sin nombre",
      summary: "Si una función se usa una sola vez, se puede escribir en el lugar.",
      cards: [
        {
          title: "Un apunte rápido",
          text: "Para una instrucción que vas a usar una vez no hace falta un cartel con nombre. Se escribe ahí mismo: es una función anónima.",
          visual: "map-each",
          teaches: ["funcion-anonima"]
        },
        {
          title: "Cómo se lee",
          text: "(n) -> n * 2 se lee \"dado n, devolvé n por 2\". Antes de la flecha, lo que recibe; después, lo que devuelve.",
          code: [
            "INICIO",
            "  ESCRIBIR TRANSFORMAR([1, 2, 3], (n) -> n * 2)",
            "  ESCRIBIR FILTRAR([5, 12, 8], (n) -> n > 6)",
            "FIN"
          ],
          output: ["[2, 4, 6]", "[12, 8]"],
          teaches: ["funcion-anonima"]
        },
        {
          title: "Cuándo ponerle nombre",
          text: "Si es larga o la usás dos veces, un nombre ayuda a entender. Si es corta y se usa una vez, la flecha alcanza.",
          teaches: ["funcion-anonima"]
        }
      ],
      soundscape: "terminal",
      difficulty: 313,
      exercises: [
        {
          kind: "predict_output",
          id: "func-valores-3-e1",
          prompt: "Dado un precio, le resta 5. ¿Qué muestra?",
          code: ["INICIO", "  ESCRIBIR TRANSFORMAR([20, 35], (p) -> p - 5)", "FIN"],
          acceptedOutputs: ["[15, 30]"],
          explanation: "A cada precio se le resta 5. El error típico es restarlo una sola vez, al primero o al total.",
          concept: "funcion-anonima",
          requires: [
            "transformar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "listas",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "func-valores-3-e2",
          prompt: "Queremos solo las temperaturas bajo cero. Completá:",
          codeTemplate: ["INICIO", "  t <- [4, -2, 0, -7]", "  ESCRIBIR FILTRAR(t, ___)", "FIN"],
          blanks: [
            {
              options: ["(g) -> g > 0", "(g) -> g == 0", "(g) -> g < 0"],
              correctIndex: 2
            }
          ],
          explanation: "Se quedan los que responden verdadero a \"menor que 0\". El error típico es dar vuelta la comparación.",
          concept: "funcion-anonima",
          requires: [
            "filtrar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "func-valores-3-e3",
          prompt: "¿Qué hace (a, b) -> a + b?",
          options: [
            "Recibe dos valores y devuelve su suma",
            "Suma b a la variable a y la cambia",
            "Compara si a es mayor que b",
            "Recibe un valor y lo suma dos veces"
          ],
          correctIndex: 0,
          explanation: "Lo de antes de la flecha entra y lo de después sale. El error típico es leer la flecha como una asignación.",
          concept: "funcion-anonima",
          requires: ["expresiones-aritmeticas"]
        }
      ]
    },
    {
      id: "func-valores-4",
      title: "Escribir la tuya",
      summary: "Una función que recibe o devuelve funciones es de orden superior.",
      cards: [
        {
          title: "Ya conocés tres",
          text: "FILTRAR y TRANSFORMAR reciben una función. Tu dosVeces también. A todas se les dice funciones de orden superior.",
          visual: "filter-gate",
          teaches: ["orden-superior"]
        },
        {
          title: "Una que decide",
          text: "siCumple recibe una pregunta y un cambio. Si la respuesta es verdadero, aplica el cambio; si no, deja el valor.",
          code: [
            "FUNCION siCumple(pregunta, cambio, x)",
            "  SI pregunta(x) ENTONCES",
            "    RETORNAR cambio(x)",
            "  FIN SI",
            "  RETORNAR x",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR siCumple((n) -> n > 10, (n) -> n - 5, 30)",
            "  ESCRIBIR siCumple((n) -> n > 10, (n) -> n - 5, 8)",
            "FIN"
          ],
          output: ["25", "8"],
          teaches: ["orden-superior"]
        },
        {
          title: "Para qué",
          text: "En vez de diez funciones casi iguales, una sola con un hueco. El hueco lo llena quien la usa.",
          teaches: ["orden-superior"]
        }
      ],
      soundscape: "machine",
      difficulty: 314,
      exercises: [
        {
          kind: "mc",
          id: "func-valores-4-e1",
          prompt: "¿Cuál de estas es una función de orden superior?",
          options: [
            "La que recibe un número muy grande",
            "La que llama a ESCRIBIR varias veces",
            "La que recibe una función y la repite",
            "La que está escrita primero"
          ],
          correctIndex: 2,
          explanation: "Trabaja con funciones como datos. El error típico es entender \"superior\" como más importante o más rápida.",
          concept: "orden-superior",
          requires: ["escribir-salida"]
        },
        {
          kind: "predict_output",
          id: "func-valores-4-e2",
          prompt: "Se cobra recargo solo a los pedidos chicos. ¿Qué muestra?",
          code: [
            "FUNCION siCumple(pregunta, cambio, x)",
            "  SI pregunta(x) ENTONCES",
            "    RETORNAR cambio(x)",
            "  FIN SI",
            "  RETORNAR x",
            "FIN FUNCION",
            "INICIO",
            "  a <- siCumple((v) -> v < 100, (v) -> v + 10, 40)",
            "  b <- siCumple((v) -> v < 100, (v) -> v + 10, 200)",
            "  ESCRIBIR a, \" \", b",
            "FIN"
          ],
          acceptedOutputs: ["50 200"],
          explanation: "Solo 40 cumple y pasa a 50. El error típico es aplicar el recargo a los dos.",
          concept: "orden-superior",
          requires: [
            "funcion-anonima",
            "transformar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "func-valores-4-e3",
          prompt: "repetir3 aplica una función tres veces. Completá:",
          codeTemplate: [
            "FUNCION repetir3(f, x)",
            "  RETORNAR ___",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR repetir3((n) -> n * 10, 1)",
            "FIN"
          ],
          blanks: [
            {
              options: ["f(x) * 3", "f(f(f(x)))", "f(3)"],
              correctIndex: 1
            }
          ],
          explanation: "La salida de cada vez es la entrada de la siguiente. El error típico es multiplicar por 3 el resultado, que no es repetir.",
          concept: "orden-superior",
          requires: [
            "funcion-anonima",
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "func-valores-5",
      title: "Elegir entre funciones",
      summary: "Las funciones pueden ir en una lista y elegirse por posición.",
      cards: [
        {
          title: "Un menú de acciones",
          text: "Una app de fotos tiene filtros: claro, oscuro, sepia. Cada uno es una función. El menú es una lista de funciones.",
          visual: "function-value",
          teaches: ["lista-funciones"]
        },
        {
          title: "Sacar una y usarla",
          text: "Se toma la función de su posición, se le pone nombre y se la llama. No hizo falta ningún SI.",
          code: [
            "INICIO",
            "  cuentas <- [(a) -> a + 1, (a) -> a * 10]",
            "  elegida <- cuentas[2]",
            "  ESCRIBIR elegida(7)",
            "FIN"
          ],
          output: ["70"],
          teaches: ["lista-funciones"]
        },
        {
          title: "Agregar sin tocar",
          text: "Para sumar otra opción, agregás una función a la lista. El código que elige y llama queda igual.",
          teaches: ["lista-funciones"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 315,
      exercises: [
        {
          kind: "predict_output",
          id: "func-valores-5-e1",
          prompt: "Se aplican las dos reglas, una tras otra. ¿Qué muestra?",
          code: [
            "INICIO",
            "  reglas <- [(x) -> x + 5, (x) -> x * 2]",
            "  valor <- 10",
            "  PARA i <- 1 HASTA 2 HACER",
            "    regla <- reglas[i]",
            "    valor <- regla(valor)",
            "  FIN PARA",
            "  ESCRIBIR valor",
            "FIN"
          ],
          acceptedOutputs: ["30"],
          explanation: "10 pasa a 15 y 15 pasa a 30. El error típico es aplicar cada regla al 10 original.",
          concept: "lista-funciones",
          requires: [
            "funcion-anonima",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "listas",
            "posicion-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-valores-5-e2",
          prompt: "Un juego tiene cinco poderes guardados en una lista de funciones. ¿Qué cambia al agregar otro?",
          options: [
            "Todas las líneas que usan poderes",
            "El nombre de los cinco anteriores",
            "La función que elige por posición",
            "Solo la lista de poderes"
          ],
          correctIndex: 3,
          explanation: "Quien elige y llama no sabe cuántos hay. El error típico es pensar en una cadena de SI que crece con cada poder.",
          concept: "lista-funciones",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "func-valores-5-e3",
          prompt: "El usuario eligió la opción 1, sumar. Completá:",
          codeTemplate: [
            "INICIO",
            "  opciones <- [(a, b) -> a + b, (a, b) -> a * b]",
            "  accion <- ___",
            "  ESCRIBIR accion(4, 5)",
            "FIN"
          ],
          blanks: [
            {
              options: ["opciones[1]", "opciones[2]", "opciones"],
              correctIndex: 0
            }
          ],
          explanation: "La posición 1 guarda la suma. El error típico es quedarse con la lista entera, que no se puede llamar.",
          concept: "lista-funciones",
          requires: [
            "funcion-anonima",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "write_code",
          id: "func-valores-5-e4",
          prompt: "Escribí la función aplicar(f, n), que llama a f con n y devuelve el resultado.",
          starter: [
            "INICIO",
            "  LEER n",
            "  ESCRIBIR aplicar((x) -> x * 2, n)",
            "  ESCRIBIR aplicar((x) -> x + 100, n)",
            "FIN"
          ],
          mustUse: ["FUNCION", "RETORNAR"],
          tests: [
            { inputs: ["5"], output: ["10", "105"] },
            { inputs: ["0"], output: ["0", "100"] }
          ],
          solution: [
            "FUNCION aplicar(f, n)",
            "  RETORNAR f(n)",
            "FIN FUNCION",
            "INICIO",
            "  LEER n",
            "  ESCRIBIR aplicar((x) -> x * 2, n)",
            "  ESCRIBIR aplicar((x) -> x + 100, n)",
            "FIN"
          ],
          explanation: "f llega como un dato más y se llama con paréntesis. El error típico es devolver f sola, que entrega la función sin usarla.",
          concept: "funcion-parametro",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "funcion", "fin-funcion", "retornar", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
