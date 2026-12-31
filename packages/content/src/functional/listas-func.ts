import type { Topic } from "@learn/shared";

/** Listas sin bucles */
export const listasFunc: Topic = {
  id: "func-listas",
  title: "Listas sin bucles",
  description: "Elegir, cambiar y preguntar con FILTRAR y TRANSFORMAR.",
  lessons: [
    {
      id: "func-listas-1",
      title: "¿Elegir o cambiar?",
      summary: "FILTRAR elige cuáles quedan; TRANSFORMAR cambia cómo son.",
      cards: [
        {
          title: "Elegir",
          text: "FILTRAR elige. Los que pasan salen iguales a como entraron. Pueden salir todos, algunos o ninguno.",
          visual: "filter-gate",
          teaches: ["filtrar-o-transformar"]
        },
        {
          title: "Cambiar",
          text: "TRANSFORMAR cambia cada uno. Salen siempre tantos como entraron.",
          visual: "map-each",
          teaches: ["filtrar-o-transformar"]
        },
        {
          title: "Dos preguntas",
          text: "¿Quiero menos valores? Filtro. ¿Quiero otros valores? Transformo. ¿Las dos cosas? Uno después del otro.",
          code: [
            "INICIO",
            "  notas <- [4, 9, 7]",
            "  ESCRIBIR LONGITUD(FILTRAR(notas, (n) -> n >= 6))",
            "  ESCRIBIR LONGITUD(TRANSFORMAR(notas, (n) -> n + 1))",
            "FIN"
          ],
          output: ["2", "3"],
          teaches: ["filtrar-o-transformar"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 321,
      exercises: [
        {
          kind: "mc",
          id: "func-listas-1-e1",
          prompt: "De una lista de temperaturas en grados Celsius querés la misma lista en Fahrenheit. ¿Qué usás?",
          options: ["FILTRAR", "SUMAR", "LONGITUD", "TRANSFORMAR"],
          correctIndex: 3,
          explanation: "Cada valor se convierte y no se pierde ninguno. El error típico es usar FILTRAR, que no modifica valores.",
          concept: "filtrar-o-transformar",
          requires: ["filtrar-lista", "transformar-lista", "sumar-lista", "longitud-lista"]
        },
        {
          kind: "mc",
          id: "func-listas-1-e2",
          prompt: "Una lista de 8 valores pasó por una sola operación y ahora tiene 5. ¿Cuál fue?",
          options: [
            "TRANSFORMAR",
            "FILTRAR",
            "Cualquiera de las dos",
            "Ninguna de las dos"
          ],
          correctIndex: 1,
          explanation: "Solo FILTRAR puede devolver menos. El error típico es creer que TRANSFORMAR saca los que no le sirven.",
          concept: "filtrar-o-transformar",
          requires: ["filtrar-lista", "transformar-lista"]
        },
        {
          kind: "predict_output",
          id: "func-listas-1-e3",
          prompt: "Se elige y después se cambia. ¿Qué muestra?",
          code: [
            "INICIO",
            "  edades <- [12, 20, 35]",
            "  grandes <- FILTRAR(edades, (e) -> e >= 18)",
            "  ESCRIBIR TRANSFORMAR(grandes, (e) -> e - 18)",
            "FIN"
          ],
          acceptedOutputs: ["[2, 17]"],
          explanation: "Pasan 20 y 35, y a cada uno se le resta 18. El error típico es restarle también al 12 que ya quedó afuera.",
          concept: "filtrar-o-transformar",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "transformar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "func-listas-2",
      title: "En una sola pasada mental",
      summary: "Con funciones cortas, el código se lee como una frase.",
      cards: [
        {
          title: "Leer de corrido",
          text: "\"De los pedidos, quedate con los pagados y mostrá su total\". Cada parte de la frase es una operación.",
          visual: "function-pipeline",
          teaches: ["con-anonimas"]
        },
        {
          title: "Escrito así",
          text: "Cada 100 pesos pagados dan un punto. Un nombre por paso y una función corta en cada uno: se entiende sin seguir ningún contador.",
          code: [
            "INICIO",
            "  pedidos <- [500, 0, 300]",
            "  pagados <- FILTRAR(pedidos, (p) -> p > 0)",
            "  puntos <- TRANSFORMAR(pagados, (p) -> p / 100)",
            "  ESCRIBIR SUMAR(puntos)",
            "FIN"
          ],
          output: ["8"],
          teaches: ["con-anonimas"]
        },
        {
          title: "Contra el bucle",
          text: "Con un bucle tendrías lista vacía, contador, condición y agregado mezclados. Acá cada idea está en su línea.",
          teaches: ["con-anonimas"]
        }
      ],
      soundscape: "terminal",
      difficulty: 322,
      exercises: [
        {
          kind: "predict_output",
          id: "func-listas-2-e1",
          prompt: "Se suman los descuentos de los productos caros. ¿Qué muestra?",
          code: [
            "INICIO",
            "  p <- [50, 200, 400]",
            "  caros <- FILTRAR(p, (x) -> x > 100)",
            "  desc <- TRANSFORMAR(caros, (x) -> x / 10)",
            "  ESCRIBIR SUMAR(desc)",
            "FIN"
          ],
          acceptedOutputs: ["60"],
          explanation: "Son 200 y 400: descuentan 20 y 40. El error típico es incluir el de 50 y responder 65.",
          concept: "con-anonimas",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "transformar-lista",
            "sumar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "order_steps",
          id: "func-listas-2-e2",
          prompt: "Ordená: quedarse con los días de lluvia, pasarlos a centímetros y sumarlos:",
          steps: [
            "INICIO",
            "mm <- [0, 30, 50]",
            "lluvia <- FILTRAR(mm, (x) -> x > 0)",
            "cm <- TRANSFORMAR(lluvia, (x) -> x / 10)",
            "ESCRIBIR SUMAR(cm)",
            "FIN"
          ],
          explanation: "Cada línea usa el nombre que creó la anterior. El error típico es sumar antes de convertir.",
          concept: "con-anonimas",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "transformar-lista",
            "sumar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "func-listas-2-e3",
          prompt: "La lista dice cuántas letras tiene cada nombre. Completá para quedarte con los de hasta 4:",
          codeTemplate: [
            "INICIO",
            "  letras <- [3, 9, 4]",
            "  cortos <- FILTRAR(letras, ___)",
            "  ESCRIBIR LONGITUD(cortos)",
            "FIN"
          ],
          blanks: [
            {
              options: ["(n) -> n + 4", "(n) -> n > 4", "(n) -> n <= 4"],
              correctIndex: 2
            }
          ],
          explanation: "FILTRAR necesita una pregunta que dé verdadero o falso. El error típico es darle una cuenta, como n + 4.",
          concept: "con-anonimas",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "longitud-lista",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "func-listas-3",
      title: "El orden de los pasos",
      summary: "Filtrar antes o después puede cambiar el resultado o el trabajo.",
      cards: [
        {
          title: "A veces cambia el resultado",
          text: "Sumar 5 y después pedir \"más de 10\" no es igual que pedir \"más de 10\" y después sumar 5. El 8 pasa solo en un caso.",
          visual: "function-pipeline",
          teaches: ["orden-pasos"]
        },
        {
          title: "Los dos órdenes",
          text: "Mismos datos y mismas funciones. Lo único distinto es quién va primero.",
          code: [
            "INICIO",
            "  l <- [8, 20]",
            "  a <- FILTRAR(TRANSFORMAR(l, (n) -> n + 5), (n) -> n > 10)",
            "  b <- TRANSFORMAR(FILTRAR(l, (n) -> n > 10), (n) -> n + 5)",
            "  ESCRIBIR a",
            "  ESCRIBIR b",
            "FIN"
          ],
          output: ["[13, 25]", "[25]"],
          teaches: ["orden-pasos"]
        },
        {
          title: "A veces cambia el trabajo",
          text: "Si el resultado es el mismo, filtrá primero: hay menos valores para transformar. Con un millón de datos se nota.",
          teaches: ["orden-pasos"]
        }
      ],
      soundscape: "engine",
      difficulty: 323,
      exercises: [
        {
          kind: "predict_output",
          id: "func-listas-3-e1",
          prompt: "Primero se duplica y después se filtra. ¿Qué muestra?",
          code: [
            "INICIO",
            "  l <- [3, 6]",
            "  d <- TRANSFORMAR(l, (n) -> n * 2)",
            "  ESCRIBIR FILTRAR(d, (n) -> n > 5)",
            "FIN"
          ],
          acceptedOutputs: ["[6, 12]"],
          explanation: "Duplicados son 6 y 12, y los dos superan 5. El error típico es filtrar los valores originales y perder el 3.",
          concept: "orden-pasos",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "transformar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-listas-3-e2",
          prompt: "De un millón de fotos querés achicar solo las de hoy. ¿Qué va primero?",
          options: [
            "Achicar todas y después FILTRAR",
            "Da exactamente el mismo trabajo",
            "FILTRAR las de hoy y después achicar",
            "Achicar dos veces las de hoy"
          ],
          correctIndex: 2,
          explanation: "Así se achican pocas. El error típico es mirar solo el resultado y no cuánto trabajo costó.",
          concept: "orden-pasos",
          requires: ["filtrar-lista"]
        },
        {
          kind: "mc",
          id: "func-listas-3-e3",
          prompt: "¿Cuándo da igual cuál va primero, mirando solo el resultado?",
          options: [
            "Cuando el filtro responde igual en los dos",
            "Cuando la lista tiene pocos valores",
            "Cuando los valores son positivos",
            "Cuando la lista ya está ordenada"
          ],
          correctIndex: 0,
          explanation: "Si cada valor responde lo mismo antes y después del cambio, el resultado coincide. El error típico es buscar la razón en el tamaño o en los números.",
          concept: "orden-pasos",
          requires: []
        }
      ]
    },
    {
      id: "func-listas-4",
      title: "Preguntarle a una lista",
      summary: "¿Hay alguno? ¿Son todos? ¿Cuántos? Se responden filtrando.",
      cards: [
        {
          title: "Tres preguntas comunes",
          text: "\"¿Alguien llegó tarde?\", \"¿todos pagaron?\", \"¿cuántos faltan?\". Las tres miran cuántos quedan después de filtrar.",
          visual: "filter-gate",
          teaches: ["preguntar-lista"]
        },
        {
          title: "Contar los que pasan",
          text: "Alguno: quedó más de 0. Todos: quedaron tantos como había.",
          code: [
            "INICIO",
            "  pagos <- [100, 0, 50]",
            "  pagaron <- FILTRAR(pagos, (p) -> p > 0)",
            "  ESCRIBIR LONGITUD(pagaron) > 0",
            "  ESCRIBIR LONGITUD(pagaron) == LONGITUD(pagos)",
            "FIN"
          ],
          output: ["verdadero", "falso"],
          teaches: ["preguntar-lista"]
        },
        {
          title: "La lista vacía engaña",
          text: "Con una lista vacía, \"¿todos?\" da verdadero: no hay ninguno que falle. Conviene decidir antes qué querés en ese caso.",
          visual: "test-cases",
          teaches: ["preguntar-lista"]
        }
      ],
      soundscape: "machine",
      difficulty: 324,
      exercises: [
        {
          kind: "predict_output",
          id: "func-listas-4-e1",
          prompt: "¿Todos los tanques están llenos? ¿Qué muestra?",
          code: [
            "INICIO",
            "  tanques <- [100, 100, 95]",
            "  llenos <- FILTRAR(tanques, (t) -> t == 100)",
            "  ESCRIBIR LONGITUD(llenos) == LONGITUD(tanques)",
            "FIN"
          ],
          acceptedOutputs: ["falso"],
          explanation: "Hay dos llenos de tres. El error típico es responder verdadero porque la mayoría está llena.",
          concept: "preguntar-lista",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "longitud-lista",
            "comparaciones"
          ]
        },
        {
          kind: "fill_blank",
          id: "func-listas-4-e2",
          prompt: "¿Hay algún paquete de más de 20 kilos? Completá:",
          codeTemplate: [
            "INICIO",
            "  kilos <- [3, 25, 8]",
            "  pesados <- FILTRAR(kilos, (k) -> k > 20)",
            "  ESCRIBIR ___",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "LONGITUD(pesados) > 1",
                "LONGITUD(pesados) > 0",
                "LONGITUD(kilos) == 0"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Con que haya uno alcanza. El error típico es pedir más de 1 y perder justo este caso.",
          concept: "preguntar-lista",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "longitud-lista",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "func-listas-4-e3",
          prompt: "Para saber si todos los alumnos aprobaron, ¿qué comparás?",
          options: [
            "La nota más alta con 6",
            "Cuántos aprobaron con cuántos hay",
            "La suma de notas con 6",
            "El primer alumno con el último"
          ],
          correctIndex: 1,
          explanation: "Si las dos cantidades son iguales, nadie quedó afuera. El error típico es mirar solo el mejor o el primero.",
          concept: "preguntar-lista",
          requires: []
        }
      ]
    },
    {
      id: "func-listas-5",
      title: "Errores frecuentes",
      summary: "Tres tropiezos comunes al trabajar con listas y funciones.",
      cards: [
        {
          title: "Darle una cuenta a FILTRAR",
          text: "FILTRAR necesita una pregunta: n > 5. Si le das n + 5, no sabe si el valor pasa o no.",
          visual: "filter-gate",
          teaches: ["errores-listas"]
        },
        {
          title: "Llamar antes de tiempo",
          text: "Se pasa la función, no su resultado: TRANSFORMAR(l, doble), y no TRANSFORMAR(l, doble(2)).",
          code: [
            "FUNCION doble(n)",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR TRANSFORMAR([4, 6], doble)",
            "FIN"
          ],
          output: ["[8, 12]"],
          teaches: ["errores-listas"]
        },
        {
          title: "Tirar el resultado",
          text: "FILTRAR no cambia la lista: devuelve otra. Si no la guardás ni la usás, es como si no hubieras filtrado.",
          teaches: ["errores-listas"]
        }
      ],
      soundscape: "terminal",
      difficulty: 325,
      exercises: [
        {
          kind: "predict_output",
          id: "func-listas-5-e1",
          prompt: "El resultado de FILTRAR no se guarda. ¿Qué muestra?",
          code: [
            "INICIO",
            "  l <- [1, 50, 90]",
            "  FILTRAR(l, (n) -> n > 10)",
            "  ESCRIBIR LONGITUD(l)",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation: "La lista original no cambió y la nueva se perdió. El error típico es responder 2, como si FILTRAR modificara l.",
          concept: "errores-listas",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "longitud-lista",
            "comparaciones"
          ]
        },
        {
          kind: "fill_blank",
          id: "func-listas-5-e2",
          prompt: "Completá para guardar los valores mayores que 10 y después contarlos:",
          codeTemplate: [
            "INICIO",
            "  l <- [2, 30, 41]",
            "  ___",
            "  ESCRIBIR LONGITUD(altos)",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "altos <- FILTRAR(l, (n) -> n > 10)",
                "altos <- l",
                "altos <- FILTRAR(l, (n) -> n > 50)"
              ],
              correctIndex: 0
            }
          ],
          explanation: "El resultado se guarda con un nombre. El error típico es guardar la lista original y creer que ya está filtrada.",
          concept: "errores-listas",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "longitud-lista",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "func-listas-5-e3",
          prompt: "¿Qué le falta a FILTRAR(precios, (p) -> p * 2) para tener sentido?",
          options: [
            "Que la función tenga nombre",
            "Que la lista esté ordenada",
            "Que los precios sean pares",
            "Que la función responda verdadero o falso"
          ],
          correctIndex: 3,
          explanation: "p * 2 es un número, no una respuesta. El error típico es confundir lo que pide FILTRAR con lo que pide TRANSFORMAR.",
          concept: "errores-listas",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "transformar-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "write_code",
          id: "func-listas-5-e4",
          prompt: "Quedate con los precios menores que 100, sumale 10 de envío a cada uno y mostrá la lista. No uses bucles.",
          starter: [
            "INICIO",
            "  LEER x",
            "  precios <- [95, 300, x]",
            "FIN"
          ],
          mustUse: ["FILTRAR", "TRANSFORMAR"],
          avoid: ["PARA", "MIENTRAS"],
          tests: [
            { inputs: ["40"], output: ["[105, 50]"] },
            { inputs: ["100"], output: ["[105]"] }
          ],
          solution: [
            "INICIO",
            "  LEER x",
            "  precios <- [95, 300, x]",
            "  baratos <- FILTRAR(precios, (p) -> p < 100)",
            "  ESCRIBIR TRANSFORMAR(baratos, (p) -> p + 10)",
            "FIN"
          ],
          explanation: "Primero se filtra y después se suma. El error típico es sumar antes: el de 95 pasa a 105 y queda afuera.",
          concept: "orden-pasos",
          requires: ["transformar-lista", "filtrar-lista", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "listas", "comparaciones", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
