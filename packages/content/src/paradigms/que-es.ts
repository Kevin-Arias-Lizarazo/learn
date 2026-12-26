import type { Topic } from "@learn/shared";

/** Qué es un paradigma */
export const queEs: Topic = {
  id: "para-que-es",
  title: "Qué es un paradigma",
  description: "Qué es una forma de pensar un programa y cómo reconocerla.",
  lessons: [
    {
      id: "para-que-es-1",
      title: "Una forma de pensar",
      summary: "Un paradigma es una forma de pensar y organizar la solución de un problema.",
      cards: [
        {
          title: "Más de una manera",
          text: "Un mismo problema se puede encarar de varias maneras. Para sumar 2, 4 y 6 podés dar órdenes paso a paso, decir qué resultado querés o usar una función.",
          visual: "paradigm-lenses",
          teaches: ["paradigma"]
        },
        {
          title: "Eso es un paradigma",
          text: "Un paradigma de programación es una forma de pensar y organizar la solución. No cambia el problema: cambia desde dónde lo mirás.",
          visual: "paradigm-lenses",
          teaches: ["paradigma"]
        },
        {
          title: "Mirada uno: paso a paso",
          text: "Acá el programa cuenta cada paso: empieza en 0, recorre la lista y va sumando.",
          code: [
            "INICIO",
            "  numeros <- [2, 4, 6]",
            "  total <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    total <- total + numeros[i]",
            "  FIN PARA",
            "  ESCRIBIR total",
            "FIN"
          ],
          output: ["12"],
          visual: "paradigm-lenses",
          teaches: ["paradigma"]
        },
        {
          title: "Mirada dos: una función",
          text: "SUMAR recibe una lista y da su total. El programa ya no cuenta los pasos: se los deja a la función.",
          code: ["INICIO", "  numeros <- [2, 4, 6]", "  ESCRIBIR SUMAR(numeros)", "FIN"],
          output: ["12"],
          visual: "paradigm-lenses",
          teaches: ["paradigma", "sumar-lista"]
        }
      ],
      soundscape: "orbit",
      difficulty: 151,
      exercises: [
        {
          kind: "mc",
          id: "para-que-es-1-e1",
          prompt: "Dos personas ordenan la misma biblioteca: una mueve libro por libro, la otra pide \"por autor\" a un ayudante. ¿Qué cambia entre las dos?",
          options: [
            "El resultado que quieren conseguir",
            "La forma de encarar el mismo problema",
            "La cantidad de libros que hay que ordenar",
            "El problema que tienen que resolver"
          ],
          correctIndex: 1,
          explanation: "Las dos quieren la biblioteca ordenada; cambia la manera de lograrlo. El error típico es creer que otra manera significa otro problema.",
          concept: "paradigma",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-que-es-1-e2",
          prompt: "¿Qué número aparece en pantalla?",
          code: ["INICIO", "  puntos <- [5, 1, 4]", "  ESCRIBIR SUMAR(puntos)", "FIN"],
          acceptedOutputs: ["10"],
          explanation: "SUMAR da el total de la lista: 5 + 1 + 4 es 10. El error típico es responder 3, que es la cantidad de valores.",
          concept: "sumar-lista",
          requires: ["estructura-algoritmo", "escribir-salida", "asignacion", "listas"]
        },
        {
          kind: "mc",
          id: "para-que-es-1-e3",
          prompt: "¿Qué te dice un paradigma de programación?",
          options: [
            "Qué problema conviene resolver primero",
            "Qué computadora necesita el programa",
            "Cuántas líneas tiene que tener el programa",
            "Desde qué mirada organizar una solución"
          ],
          correctIndex: 3,
          explanation: "Un paradigma es una forma de pensar la solución. El error típico es confundirlo con el problema o con la máquina.",
          concept: "paradigma",
          requires: []
        }
      ]
    },
    {
      id: "para-que-es-2",
      title: "El mismo problema, tres formas",
      summary: "Cambiar la forma de resolver no cambia el resultado que se busca.",
      cards: [
        {
          title: "Un problema de todos los días",
          text: "Querés saber cuánto gastaste en tres días. El problema es uno solo; lo que podés elegir es cómo contárselo al programa.",
          visual: "paradigm-lenses",
          teaches: ["paradigma"]
        },
        {
          title: "Con órdenes",
          text: "Recorrés los gastos y los vas juntando en una variable. Mirá que cada orden cambia lo que hay guardado.",
          code: [
            "INICIO",
            "  gastos <- [120, 80, 50]",
            "  gastado <- 0",
            "  PARA dia <- 1 HASTA LONGITUD(gastos) HACER",
            "    gastado <- gastado + gastos[dia]",
            "  FIN PARA",
            "  ESCRIBIR \"Gastaste \", gastado",
            "FIN"
          ],
          output: ["Gastaste 250"],
          visual: "paradigm-lenses",
          teaches: ["paradigma"]
        },
        {
          title: "Con una función propia",
          text: "También podés darle un nombre a la cuenta y usarlo. El programa principal queda en una línea.",
          code: [
            "FUNCION gastoTotal(lista)",
            "  RETORNAR SUMAR(lista)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR \"Gastaste \", gastoTotal([120, 80, 50])",
            "FIN"
          ],
          output: ["Gastaste 250"],
          visual: "paradigm-lenses",
          teaches: ["paradigma"]
        },
        {
          title: "Qué cambia y qué no",
          text: "El resultado es el mismo: 250. Cambia qué tan largo es el programa, cuántas variables se modifican y qué tan fácil es leerlo.",
          visual: "paradigm-lenses",
          teaches: ["paradigma"]
        }
      ],
      soundscape: "orbit",
      difficulty: 152,
      exercises: [
        {
          kind: "fill_blank",
          id: "para-que-es-2-e1",
          prompt: "Los pasos cuentan cuántos kilómetros corriste. Completá la línea que junta cada día:",
          codeTemplate: [
            "INICIO",
            "  kilometros <- [3, 5, 2]",
            "  corridos <- 0",
            "  PARA d <- 1 HASTA LONGITUD(kilometros) HACER",
            "    corridos <- corridos + ___",
            "  FIN PARA",
            "  ESCRIBIR corridos",
            "FIN"
          ],
          blanks: [
            {
              options: ["d", "kilometros[d]", "kilometros[1]"],
              correctIndex: 1
            }
          ],
          explanation: "En cada vuelta se suma el valor del día d, y el total es 10. El error típico es sumar la posición d en vez del valor que está ahí.",
          concept: "paradigma",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "predict_output",
          id: "para-que-es-2-e2",
          prompt: "¿Qué texto aparece en pantalla?",
          code: [
            "FUNCION aguaTotal(vasos)",
            "  RETORNAR SUMAR(vasos)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR \"Vasos: \", aguaTotal([2, 1, 3])",
            "FIN"
          ],
          acceptedOutputs: ["Vasos: 6"],
          explanation: "La función devuelve el total de la lista, 6, y se escribe después del texto. El error típico es olvidar el texto que va adelante.",
          concept: "paradigma",
          requires: [
            "sumar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas"
          ]
        },
        {
          kind: "mc",
          id: "para-que-es-2-e3",
          prompt: "Dos programas calculan el mismo total: uno con un bucle y otro con una función. ¿Qué es seguro?",
          options: [
            "Que el resultado es el mismo y cambia la forma",
            "Que el del bucle da un número más exacto",
            "Que el más corto es siempre el correcto",
            "Que uno de los dos está mal escrito"
          ],
          correctIndex: 0,
          explanation: "Los dos resuelven el mismo problema de maneras distintas. El error típico es creer que una sola forma puede estar bien.",
          concept: "paradigma",
          requires: []
        }
      ]
    },
    {
      id: "para-que-es-3",
      title: "Paradigma no es lenguaje",
      summary: "Un lenguaje es la herramienta; un paradigma es la mirada con la que se usa.",
      cards: [
        {
          title: "Dos palabras distintas",
          text: "Un lenguaje de programación tiene reglas para escribir programas. Un paradigma es la forma de pensar lo que vas a escribir.",
          visual: "paradigm-lenses",
          teaches: ["paradigma-y-lenguaje"]
        },
        {
          title: "Como con el castellano",
          text: "En castellano podés escribir una carta, una receta o un poema. El idioma es el mismo; cambia la forma de armar el texto.",
          visual: "problem-breakdown",
          teaches: ["paradigma-y-lenguaje"]
        },
        {
          title: "Un lenguaje, dos miradas",
          text: "Este programa hace la misma cuenta de dos maneras con el mismo pseudocódigo. Las dos dan 7.",
          code: [
            "INICIO",
            "  goles <- [3, 3, 1]",
            "  total <- 0",
            "  PARA i <- 1 HASTA 3 HACER",
            "    total <- total + goles[i]",
            "  FIN PARA",
            "  ESCRIBIR \"Paso a paso: \", total",
            "  ESCRIBIR \"Con función: \", SUMAR(goles)",
            "FIN"
          ],
          output: ["Paso a paso: 7", "Con función: 7"],
          visual: "paradigm-lenses",
          teaches: ["paradigma-y-lenguaje"]
        },
        {
          title: "Y al revés también",
          text: "Una misma mirada existe en muchos lenguajes. Si aprendés a pensar de una forma, te sirve aunque después cambies de lenguaje.",
          visual: "paradigm-lenses",
          teaches: ["paradigma-y-lenguaje"]
        }
      ],
      soundscape: "network",
      difficulty: 153,
      exercises: [
        {
          kind: "mc",
          id: "para-que-es-3-e1",
          prompt: "Alguien dice: \"aprendí un lenguaje, así que ya aprendí un paradigma\". ¿Qué está confundiendo?",
          options: [
            "El problema con el resultado esperado",
            "El programa con la persona que lo usa",
            "La herramienta con la forma de pensar",
            "La función con el bucle que la reemplaza"
          ],
          correctIndex: 2,
          explanation: "El lenguaje es la herramienta y el paradigma es la mirada con la que se usa. El error típico es creer que cada lenguaje trae una sola.",
          concept: "paradigma-y-lenguaje",
          requires: []
        },
        {
          kind: "mc",
          id: "para-que-es-3-e2",
          prompt: "Cambiás de lenguaje, pero seguís resolviendo todo con órdenes paso a paso. ¿Qué pasó?",
          options: [
            "Cambió la forma de pensar y no la herramienta",
            "Cambiaron las dos cosas al mismo tiempo",
            "Cambió el problema que estabas resolviendo",
            "Cambió la herramienta y no la forma de pensar"
          ],
          correctIndex: 3,
          explanation: "Escribís con otras reglas, pero la mirada es la misma. El error típico es pensar que otro lenguaje obliga a pensar distinto.",
          concept: "paradigma-y-lenguaje",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-que-es-3-e3",
          prompt: "El mismo pseudocódigo permite otra mirada. Completá para que muestre el total sin escribir los pasos:",
          codeTemplate: ["INICIO", "  tantos <- [2, 2, 5]", "  ESCRIBIR ___(tantos)", "FIN"],
          blanks: [
            {
              options: ["SUMAR", "LONGITUD", "ESCRIBIR"],
              correctIndex: 0
            }
          ],
          explanation: "SUMAR da el total, 9, sin que escribas el recorrido. El error típico es usar LONGITUD, que da cuántos valores hay.",
          concept: "paradigma-y-lenguaje",
          requires: [
            "sumar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "longitud-lista"
          ]
        }
      ]
    },
    {
      id: "para-que-es-4",
      title: "Un mapa de paradigmas",
      summary: "Los paradigmas se reparten en dos grandes lados: decir cómo y decir qué.",
      cards: [
        {
          title: "Dos grandes lados",
          text: "Imperativo es decir CÓMO se hace, paso a paso. Declarativo es decir QUÉ querés, y dejar los pasos en otras manos.",
          visual: "how-vs-what",
          teaches: ["mapa-paradigmas", "como-y-que"]
        },
        {
          title: "En un taxi",
          text: "\"Seguí dos cuadras y doblá a la izquierda\" es decir cómo. \"Llevame a la terminal\" es decir qué.",
          visual: "how-vs-what",
          teaches: ["mapa-paradigmas", "como-y-que"]
        },
        {
          title: "Dónde va cada uno",
          text: "Del lado del cómo suelen estar el estructurado y los objetos; del lado del qué, el funcional y el lógico. Digo \"suelen\" porque hay mezclas.",
          visual: "paradigm-lenses",
          teaches: ["mapa-paradigmas"]
        },
        {
          title: "No es una carrera",
          text: "El mapa no ordena de peor a mejor. Sirve para saber qué opciones tenés cuando aparece un problema.",
          visual: "paradigm-lenses",
          teaches: ["mapa-paradigmas"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 154,
      exercises: [
        {
          kind: "mc",
          id: "para-que-es-4-e1",
          prompt: "¿Cuál de estos pedidos dice QUÉ y no CÓMO?",
          options: [
            "\"Agarrá cuatro platos y ponelos en fila\"",
            "\"Quiero la mesa puesta para cuatro\"",
            "\"Primero el mantel, después los vasos\"",
            "\"Abrí el cajón y sacá los cubiertos\""
          ],
          correctIndex: 1,
          explanation: "Ese pedido describe el resultado y no los pasos. El error típico es elegir uno corto: no importa el largo, sino si da pasos.",
          concept: "como-y-que",
          requires: []
        },
        {
          kind: "mc",
          id: "para-que-es-4-e2",
          prompt: "Una receta dice: \"batí tres huevos, agregá harina, mezclá diez minutos\". ¿De qué lado del mapa está?",
          options: [
            "Del declarativo, porque nombra ingredientes",
            "Del declarativo, porque se sabe el resultado",
            "Del imperativo, porque da los pasos en orden",
            "Del imperativo, porque la receta es corta"
          ],
          correctIndex: 2,
          explanation: "Dar pasos en orden es decir cómo. El error típico es mirar el tema de la receta y no la manera en que está escrita.",
          concept: "mapa-paradigmas",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-que-es-4-e3",
          prompt: "Este programa dice cómo buscar el mayor. Completá la comparación:",
          codeTemplate: [
            "INICIO",
            "  alturas <- [150, 172, 165]",
            "  mayor <- alturas[1]",
            "  PARA i <- 2 HASTA LONGITUD(alturas) HACER",
            "    SI alturas[i] ___ mayor ENTONCES",
            "      mayor <- alturas[i]",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR mayor",
            "FIN"
          ],
          blanks: [
            {
              options: ["<", "==", ">"],
              correctIndex: 2
            }
          ],
          explanation: "Se cambia el mayor solo cuando aparece uno más alto, y queda 172. El error típico es invertir el signo y quedarse con el más bajo.",
          concept: "como-y-que",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "para-bucle",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "comparaciones"
          ]
        }
      ]
    },
    {
      id: "para-que-es-5",
      title: "Reconocer pistas",
      summary: "La forma de describir una solución deja pistas de su paradigma.",
      cards: [
        {
          title: "Pistas del cómo",
          text: "Aparecen verbos en orden: tomá, sumá, repetí, guardá. También variables que cambian de valor en el camino.",
          visual: "how-vs-what",
          teaches: ["reconocer-paradigma"]
        },
        {
          title: "Pistas del qué",
          text: "Aparece la descripción del resultado: \"los que aprobaron\", \"el total\", \"quién es abuela de quién\". No hay pasos.",
          visual: "how-vs-what",
          teaches: ["reconocer-paradigma"]
        },
        {
          title: "Un programa que dice cómo",
          text: "Mirá las pistas: hay un bucle, una variable que cambia y una decisión en cada vuelta.",
          code: [
            "INICIO",
            "  edades <- [15, 20, 33]",
            "  mayores <- 0",
            "  PARA i <- 1 HASTA LONGITUD(edades) HACER",
            "    SI edades[i] >= 18 ENTONCES",
            "      mayores <- mayores + 1",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR mayores",
            "FIN"
          ],
          output: ["2"],
          visual: "algorithm-steps",
          teaches: ["reconocer-paradigma"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 155,
      exercises: [
        {
          kind: "mc",
          id: "para-que-es-5-e1",
          prompt: "\"Dame los turnos de mañana que estén libres.\" ¿Qué pista te dice de qué lado está?",
          options: [
            "Describe el resultado y no da ningún paso",
            "Nombra el día y por eso es imperativo",
            "Es una orden y por eso es imperativo",
            "Usa pocas palabras y por eso es declarativo"
          ],
          correctIndex: 0,
          explanation: "Dice qué turnos quiere, no cómo encontrarlos: es declarativo. El error típico es pensar que todo pedido es imperativo porque suena a orden.",
          concept: "reconocer-paradigma",
          requires: []
        },
        {
          kind: "mc",
          id: "para-que-es-5-e2",
          prompt: "¿Qué descripción es imperativa?",
          options: [
            "El archivo tiene todos los mails viejos",
            "Mirá cada mail, y si es viejo, movelo al archivo",
            "Los mails viejos del último año",
            "Todo mail de más de un año es viejo"
          ],
          correctIndex: 1,
          explanation: "Es la única que da pasos: mirar, decidir y mover. El error típico es fijarse en que las cuatro hablan de mails.",
          concept: "reconocer-paradigma",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-que-es-5-e3",
          prompt: "Este programa dice cómo contar. ¿Qué número aparece?",
          code: [
            "INICIO",
            "  temperaturas <- [31, 24, 35, 29]",
            "  calurosos <- 0",
            "  PARA i <- 1 HASTA LONGITUD(temperaturas) HACER",
            "    SI temperaturas[i] > 30 ENTONCES",
            "      calurosos <- calurosos + 1",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR \"Días: \", calurosos",
            "FIN"
          ],
          acceptedOutputs: ["Días: 2"],
          explanation: "Solo 31 y 35 superan 30, así que el contador llega a 2. El error típico es sumar las temperaturas en vez de contar los días.",
          concept: "reconocer-paradigma",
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
    }
  ]
};
