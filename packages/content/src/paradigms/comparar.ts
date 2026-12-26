import type { Topic } from "@learn/shared";

/** Comparar soluciones */
export const comparar: Topic = {
  id: "para-comparar",
  title: "Comparar soluciones",
  description: "Mirar dos soluciones del mismo problema con criterio.",
  lessons: [
    {
      id: "para-comparar-1",
      title: "Un problema, dos soluciones",
      summary: "El mismo problema se resuelve de dos maneras y se comparan.",
      cards: [
        {
          title: "El problema",
          text: "¿Cuántas personas aprobaron? Las notas están en una lista y se aprueba con 6. Vamos a resolverlo de dos maneras.",
          visual: "paradigm-lenses",
          teaches: ["comparar-soluciones"]
        },
        {
          title: "Con órdenes",
          text: "Un contador empieza en 0, el bucle mira cada nota y suma 1 cuando corresponde.",
          code: [
            "INICIO",
            "  examenes <- [9, 3, 6, 7]",
            "  aprobados <- 0",
            "  PARA i <- 1 HASTA LONGITUD(examenes) HACER",
            "    SI examenes[i] >= 6 ENTONCES",
            "      aprobados <- aprobados + 1",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR aprobados",
            "FIN"
          ],
          output: ["3"],
          visual: "counter",
          teaches: ["comparar-soluciones"]
        },
        {
          title: "Con funciones",
          text: "Se dice qué es aprobar, se filtran las notas y se cuenta cuántas quedaron. Ninguna variable cambia de valor.",
          code: [
            "FUNCION aprueba(nota)",
            "  RETORNAR nota >= 6",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR LONGITUD(FILTRAR([9, 3, 6, 7], aprueba))",
            "FIN"
          ],
          output: ["3"],
          visual: "function-pipeline",
          teaches: ["comparar-soluciones"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 191,
      exercises: [
        {
          kind: "mc",
          id: "para-comparar-1-e1",
          prompt: "Las dos soluciones dan 3. ¿Qué diferencia hay entre ellas?",
          options: [
            "Una es correcta y la otra solo se parece",
            "Una usa las notas y la otra las inventa",
            "Una sirve para listas y la otra para un número",
            "Una cambia un contador y la otra no cambia nada"
          ],
          correctIndex: 3,
          explanation: "La primera lleva la cuenta en una variable; la segunda filtra y mide. El error típico es buscar cuál está mal cuando las dos están bien.",
          concept: "comparar-soluciones",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-comparar-1-e2",
          prompt: "Contamos los días con lluvia de más de 5 milímetros. Completá:",
          codeTemplate: [
            "FUNCION llovioMucho(milimetros)",
            "  RETORNAR milimetros > 5",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR ___(FILTRAR([0, 12, 7], llovioMucho))",
            "FIN"
          ],
          blanks: [
            {
              options: ["SUMAR", "LONGITUD", "FILTRAR"],
              correctIndex: 1
            }
          ],
          explanation: "Se cuentan los días que quedaron: 2. El error típico es usar SUMAR, que daría los milímetros y no los días.",
          concept: "comparar-soluciones",
          requires: [
            "filtrar-lista",
            "sumar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "longitud-lista",
            "comparaciones"
          ]
        },
        {
          kind: "predict_output",
          id: "para-comparar-1-e3",
          prompt: "Esta es la versión con órdenes del mismo conteo. ¿Qué muestra?",
          code: [
            "INICIO",
            "  lluvias <- [0, 12, 7]",
            "  muchos <- 0",
            "  PARA d <- 1 HASTA LONGITUD(lluvias) HACER",
            "    SI lluvias[d] > 10 ENTONCES",
            "      muchos <- muchos + 1",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR \"Días fuertes: \", muchos",
            "FIN"
          ],
          acceptedOutputs: ["Días fuertes: 1"],
          explanation: "Ahora el límite es 10 y solo 12 lo supera. El error típico es no mirar la condición y repetir el resultado anterior.",
          concept: "comparar-soluciones",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "para-bucle",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "para-comparar-2",
      title: "Qué comparar",
      summary: "Claridad, cambios de estado, facilidad para probar y pasos.",
      cards: [
        {
          title: "Cuatro preguntas",
          text: "¿Se entiende al leerla? ¿Cuántas variables cambian? ¿Se puede probar por partes? ¿Cuántos pasos hace?",
          visual: "paradigm-lenses",
          teaches: ["criterios"]
        },
        {
          title: "La más corta no siempre gana",
          text: "Tres funciones encadenadas en una línea pueden ser más difíciles de leer que tres líneas con nombre. Corto y claro no es lo mismo.",
          visual: "function-pipeline",
          teaches: ["criterios"]
        },
        {
          title: "Contar los pasos",
          text: "Las dos maneras de contar aprobados miran cada nota una vez: las dos crecen de forma lineal. Acá los pasos no deciden.",
          visual: "growth-curves",
          teaches: ["criterios"]
        }
      ],
      soundscape: "memory",
      difficulty: 192,
      exercises: [
        {
          kind: "mc",
          id: "para-comparar-2-e1",
          prompt: "Dos soluciones hacen los mismos pasos. ¿Qué mirás para elegir?",
          options: [
            "Cuál se entiende y se prueba mejor",
            "Cuál tiene los nombres más cortos",
            "Cuál fue escrita primero",
            "Cuál usa más paradigmas distintos"
          ],
          correctIndex: 0,
          explanation: "Si el trabajo es igual, pesa que otra persona pueda leerla y probarla. El error típico es elegir por el largo del texto.",
          concept: "criterios",
          requires: []
        },
        {
          kind: "mc",
          id: "para-comparar-2-e2",
          prompt: "Una función pura y una que cambia tres variables de afuera hacen lo mismo. ¿Cuál es más fácil de probar?",
          options: [
            "La otra, porque tiene más variables",
            "La pura, porque siempre es más corta",
            "La pura, porque alcanza con darle la entrada",
            "La otra, porque muestra lo que hace"
          ],
          correctIndex: 2,
          explanation: "Con la pura no hay que preparar nada de afuera. El error típico es creer que el motivo es el largo.",
          concept: "criterios",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-comparar-2-e3",
          prompt: "Para que se lea mejor, separamos la cuenta en pasos con nombre. Completá:",
          codeTemplate: [
            "FUNCION sinEnvio(monto)",
            "  RETORNAR monto >= 500",
            "FIN FUNCION",
            "INICIO",
            "  gratis <- FILTRAR([300, 500, 900], sinEnvio)",
            "  ESCRIBIR \"Pedidos sin envío: \", LONGITUD(___)",
            "FIN"
          ],
          blanks: [
            {
              options: ["gratis", "sinEnvio", "500"],
              correctIndex: 0
            }
          ],
          explanation: "El nombre gratis cuenta qué guarda ese paso, y hay 2. El error típico es pasar la función en vez de la lista.",
          concept: "criterios",
          requires: [
            "filtrar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "longitud-lista",
            "comparaciones"
          ]
        }
      ]
    },
    {
      id: "para-comparar-3",
      title: "Qué cambia y qué no",
      summary: "Cambiar de forma no debe cambiar el resultado.",
      cards: [
        {
          title: "El resultado se queda quieto",
          text: "Si reescribís un programa con otra mirada, el resultado tiene que ser el mismo. Si cambió, apareció un error.",
          visual: "paradigm-lenses",
          teaches: ["mismo-resultado"]
        },
        {
          title: "Los casos de prueba ayudan",
          text: "Probá las dos versiones con los mismos casos: normal, borde e inválido. Si coinciden en todos, vas bien.",
          visual: "test-cases",
          teaches: ["mismo-resultado"]
        },
        {
          title: "Las dos, lado a lado",
          text: "Con una lista vacía, el bucle no da vueltas y SUMAR no tiene nada que sumar. Las dos dan 0.",
          code: [
            "INICIO",
            "  ventas <- []",
            "  acumulado <- 0",
            "  PARA i <- 1 HASTA LONGITUD(ventas) HACER",
            "    acumulado <- acumulado + ventas[i]",
            "  FIN PARA",
            "  ESCRIBIR acumulado",
            "  ESCRIBIR SUMAR(ventas)",
            "FIN"
          ],
          output: ["0", "0"],
          visual: "test-cases",
          teaches: ["mismo-resultado"]
        }
      ],
      soundscape: "memory",
      difficulty: 193,
      exercises: [
        {
          kind: "mc",
          id: "para-comparar-3-e1",
          prompt: "Pasaste un bucle a FILTRAR y ahora da un resultado menos. ¿Qué hacés?",
          options: [
            "Me quedo con la nueva porque es más moderna",
            "Borro los datos que dan distinto",
            "Acepto el cambio: otra forma, otro resultado",
            "Busco en qué caso difieren y corrijo la condición"
          ],
          correctIndex: 3,
          explanation: "Las dos versiones tienen que coincidir. El error típico es aceptar la diferencia; suele venir de un > donde iba >=.",
          concept: "mismo-resultado",
          requires: ["filtrar-lista"]
        },
        {
          kind: "predict_output",
          id: "para-comparar-3-e2",
          prompt: "La versión vieja incluía el 100 y la nueva no. ¿Qué muestra este programa?",
          code: [
            "FUNCION vieja(n)",
            "  RETORNAR n >= 100",
            "FIN FUNCION",
            "FUNCION nueva(n)",
            "  RETORNAR n > 100",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR vieja(100) == nueva(100)",
            "FIN"
          ],
          acceptedOutputs: ["falso"],
          explanation: "En el borde, una da verdadero y la otra falso: no son equivalentes. El error típico es probar solo con números lejos del límite.",
          concept: "mismo-resultado",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "para-comparar-3-e3",
          prompt: "¿Qué caso muestra mejor si las dos versiones coinciden en una condición \"18 o más\"?",
          options: [
            "Una edad de 40, bien lejos del límite",
            "Una edad de 18, justo en el límite",
            "Una edad de 5, bien lejos del límite",
            "Una edad de 41, parecida a la de 40"
          ],
          correctIndex: 1,
          explanation: "En el borde se nota la diferencia entre > y >=. El error típico es probar valores cómodos que nunca fallan.",
          concept: "mismo-resultado",
          requires: []
        }
      ]
    },
    {
      id: "para-comparar-4",
      title: "Traducir de una forma a otra",
      summary: "Las partes de una solución tienen su equivalente en otra.",
      cards: [
        {
          title: "Un diccionario",
          text: "El SI de un bucle suele pasar a FILTRAR o a DONDE. Sumar en una variable pasa a SUMAR. Cambiar cada valor pasa a TRANSFORMAR.",
          visual: "how-vs-what",
          teaches: ["traducir"]
        },
        {
          title: "El original",
          text: "Este bucle suma solo los sueldos altos. Tiene una condición y un acumulador: dos piezas para traducir.",
          code: [
            "INICIO",
            "  sueldos <- [400, 900, 700]",
            "  altos <- 0",
            "  PARA i <- 1 HASTA LONGITUD(sueldos) HACER",
            "    SI sueldos[i] > 500 ENTONCES",
            "      altos <- altos + sueldos[i]",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR altos",
            "FIN"
          ],
          output: ["1600"],
          visual: "accumulator",
          teaches: ["traducir"]
        },
        {
          title: "La traducción",
          text: "La condición pasó a la función esAlto y el acumulador, a SUMAR. El resultado es el mismo.",
          code: [
            "FUNCION esAlto(sueldo)",
            "  RETORNAR sueldo > 500",
            "FIN FUNCION",
            "INICIO",
            "  sueldos <- [400, 900, 700]",
            "  ESCRIBIR SUMAR(FILTRAR(sueldos, esAlto))",
            "FIN"
          ],
          output: ["1600"],
          visual: "function-pipeline",
          teaches: ["traducir"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 194,
      exercises: [
        {
          kind: "mc",
          id: "para-comparar-4-e1",
          prompt: "Un bucle le suma 10 a cada precio y arma otra lista. ¿A qué se traduce?",
          options: [
            "A FILTRAR con una función que suma 10",
            "A SUMAR con la lista de precios",
            "A TRANSFORMAR con una función que suma 10",
            "A una consulta con la condición precio > 10"
          ],
          correctIndex: 2,
          explanation: "Cada valor se cambia y ninguno queda afuera. El error típico es usar FILTRAR, que elige pero no modifica.",
          concept: "traducir",
          requires: ["filtrar-lista", "transformar-lista", "sumar-lista", "comparaciones"]
        },
        {
          kind: "fill_blank",
          id: "para-comparar-4-e2",
          prompt: "El bucle mostraba las ciudades con más de 20 grados. Completá la consulta:",
          codeTemplate: [
            "TABLA clima: ciudad, grados",
            "  \"Jujuy\", 28",
            "  \"Bariloche\", 9",
            "FIN TABLA",
            "MOSTRAR ciudad DE ___ DONDE grados > 20"
          ],
          blanks: [
            {
              options: ["ciudad", "grados", "clima"],
              correctIndex: 2
            }
          ],
          explanation: "Después de DE va el nombre de la tabla, y la respuesta es Jujuy. El error típico es repetir una columna.",
          concept: "traducir",
          requires: [
            "tabla-datos",
            "consulta-declarativa",
            "estructura-algoritmo",
            "comparaciones"
          ]
        },
        {
          kind: "order_steps",
          id: "para-comparar-4-e3",
          prompt: "Ordená la versión con función del bucle que duplica los tiempos y los suma:",
          steps: [
            "FUNCION idaYVuelta(minutos)",
            "RETORNAR minutos * 2",
            "FIN FUNCION",
            "INICIO",
            "viajes <- TRANSFORMAR([15, 20], idaYVuelta)",
            "ESCRIBIR SUMAR(viajes)",
            "FIN"
          ],
          explanation: "Primero la función, después se transforma la lista y al final se suma: 70. El error típico es sumar antes de tener la lista nueva.",
          concept: "traducir",
          requires: [
            "transformar-lista",
            "sumar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "para-comparar-5",
      title: "Ninguno gana siempre",
      summary: "La mejor forma depende del problema y de quién lo lee.",
      cards: [
        {
          title: "Depende del problema",
          text: "Una consulta es ideal para elegir datos y mala para controlar un robot. Cada mirada tiene un lugar donde brilla.",
          visual: "paradigm-lenses",
          teaches: ["depende"]
        },
        {
          title: "También depende del equipo",
          text: "Una solución que nadie del equipo entiende es difícil de mantener, por más elegante que sea.",
          visual: "paradigm-lenses",
          teaches: ["depende"]
        },
        {
          title: "Preguntas para decidir",
          text: "Fijate qué hay en tu problema: pasos que controlar, datos que elegir, cosas con estado, cálculos o reglas. La respuesta te acerca a una mirada.",
          visual: "problem-breakdown",
          teaches: ["depende"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 195,
      exercises: [
        {
          kind: "mc",
          id: "para-comparar-5-e1",
          prompt: "\"El funcional es mejor que el imperativo.\" ¿Qué le responderías?",
          options: [
            "Que depende del problema que haya que resolver",
            "Que es verdad, porque no cambia variables",
            "Que es al revés, porque el imperativo es más viejo",
            "Que son iguales y da lo mismo cuál usar"
          ],
          correctIndex: 0,
          explanation: "Cada mirada ayuda en problemas distintos. El error típico es querer un ganador, o creer que da todo lo mismo.",
          concept: "depende",
          requires: []
        },
        {
          kind: "mc",
          id: "para-comparar-5-e2",
          prompt: "Tu solución es brillante, pero nadie más la entiende. ¿Qué problema trae?",
          options: [
            "Que va a dar resultados distintos cada vez",
            "Que cuando haya que cambiarla nadie va a poder",
            "Que el programa no se puede ejecutar",
            "Que deja de pertenecer a un paradigma"
          ],
          correctIndex: 1,
          explanation: "Los programas se leen y se cambian muchas veces. El error típico es pensar solo en que funcione hoy.",
          concept: "depende",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-comparar-5-e3",
          prompt: "Para una cuenta única, una línea alcanza. ¿Qué muestra?",
          code: [
            "INICIO",
            "  ESCRIBIR \"Por persona: \", SUMAR([90, 60, 30]) / 3",
            "FIN"
          ],
          acceptedOutputs: ["Por persona: 60"],
          explanation: "El total es 180 y dividido 3 da 60. El error típico es dividir solo el último gasto.",
          concept: "depende",
          requires: [
            "sumar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "listas",
            "expresiones-aritmeticas"
          ]
        }
      ]
    }
  ]
};
