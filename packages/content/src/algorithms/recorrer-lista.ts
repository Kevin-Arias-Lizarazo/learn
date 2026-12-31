import type { Topic } from "@learn/shared";

/** Recorrer una lista */
export const recorrerLista: Topic = {
  id: "algo-recorrer",
  title: "Recorrer una lista",
  description:
    "Visitar cada posición para mostrar, sumar, contar y encontrar el máximo y el mínimo.",
  lessons: [
    {
      id: "algo-recorrer-1",
      title: "Qué es recorrer una lista",
      summary:
        "Recorrer una lista es visitar cada posición en orden con un contador que va de 1 a LONGITUD(lista).",
      cards: [
        {
          title: "Visitar cada posición",
          text: "Recorrer una lista es visitar sus posiciones en orden, una por una, desde la 1 hasta la última. En cada vuelta se trabaja con el valor de esa posición.",
          visual: "list-traverse",
          teaches: ["recorrido-lista", "mostrar-lista"]
        },
        {
          title: "Mostrar cada valor",
          text: "Con un bucle y un contador se recorre la lista y se muestra cada valor. El contador va tomando las posiciones 1, 2 y 3.",
          visual: "list-traverse",
          teaches: ["recorrido-lista", "mostrar-lista", "posicion-lista"]
        },
        {
          title: "Ejemplo",
          text: "Mirá cómo el contador visita las tres posiciones y muestra cada valor en orden.",
          code: [
            "INICIO",
            "  numeros <- [4, 7, 2]",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    ESCRIBIR numeros[i]",
            "  FIN PARA",
            "FIN"
          ],
          output: ["4", "7", "2"],
          visual: "list-traverse",
          teaches: ["recorrido-lista", "mostrar-lista"]
        }
      ],
      soundscape: "orbit",
      difficulty: 116,
      exercises: [
        {
          kind: "mc",
          id: "algo-recorrer-1-e1",
          prompt: "¿Qué hace el contador i en PARA i <- 1 HASTA LONGITUD(numeros) HACER?",
          options: ["Guarda el valor más grande que aparece en la lista", "Cuenta cuántos valores distintos tiene la lista", "Avanza de a dos posiciones en cada vuelta", "Toma cada posición de la lista, de 1 a su largo"],
          correctIndex: 3,
          explanation:
            "El contador i va marcando la posición que se visita en cada vuelta, desde la 1 hasta el largo. El error típico es creer que i guarda el valor que hay en la lista.",
          concept: "recorrido-lista",
          requires: ["listas", "longitud-lista", "para-bucle", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "algo-recorrer-1-e2",
          prompt: "Completá el límite del PARA que recorre toda la lista:",
          codeTemplate: [
            "INICIO",
            "  numeros <- [3, 5, 2]",
            "  PARA i <- 1 HASTA ___ HACER",
            "    ESCRIBIR numeros[i]",
            "  FIN PARA",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "LONGITUD(numeros)",
                "LONGITUD(numeros) - 1",
                "LONGITUD(numeros) + 1"
              ],
              correctIndex: 0
            }
          ],
          explanation:
            "El límite del PARA debe ser LONGITUD(numeros) para visitar todas las posiciones. El error típico es restar una posición y saltear el último valor o sumar una y pasarse del largo.",
          concept: "recorrido-lista",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        },
        {
          kind: "predict_output",
          id: "algo-recorrer-1-e3",
          prompt: "¿Qué número queda y se muestra después de recorrer la lista?",
          code: [
            "INICIO",
            "  numeros <- [4, 7, 2]",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    ultimo <- numeros[i]",
            "  FIN PARA",
            "  ESCRIBIR ultimo",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation:
            "En cada vuelta ultimo guarda el valor visitado y en la última i vale 3, así que queda 2. El error típico es responder 4 o 7 por mirar solo el comienzo de la lista.",
          concept: "recorrido-lista",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-recorrer-2",
      title: "Leer un recorrido",
      summary:
        "Para leer un recorrido que suma o cuenta se sigue la variable acumuladora vuelta por vuelta.",
      cards: [
        {
          title: "Seguir la suma",
          text: "Para leer un recorrido que suma, anotá el acumulador antes y después de cada vuelta. En cada vuelta se suma el valor de la posición que marca i.",
          visual: "list-traverse",
          teaches: ["leer-recorrido", "sumar-lista", "recorrido-lista"]
        },
        {
          title: "Acumular y contar",
          text: "Sumar junta los valores en un acumulador; contar sube un contador de a uno por cada elemento. Las dos variables empiezan en 0.",
          code: [
            "INICIO",
            "  numeros <- [2, 4, 6]",
            "  suma <- 0",
            "  cont <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    suma <- suma + numeros[i]",
            "    cont <- cont + 1",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "  ESCRIBIR cont",
            "FIN"
          ],
          output: ["12", "3"],
          visual: "list-traverse",
          teaches: ["sumar-lista", "contar-lista"]
        },
        {
          title: "Ejemplo",
          text: "El acumulador arranca en 0 y suma cada valor; mirá cuánto queda al terminar el recorrido.",
          code: [
            "INICIO",
            "  numeros <- [2, 4, 6]",
            "  suma <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    suma <- suma + numeros[i]",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          output: ["12"],
          visual: "list-traverse",
          teaches: ["leer-recorrido", "sumar-lista"]
        }
      ],
      soundscape: "memory",
      difficulty: 117,
      exercises: [
        {
          kind: "predict_output",
          id: "algo-recorrer-2-e1",
          prompt: "¿Qué total muestra el algoritmo al recorrer la lista?",
          code: [
            "INICIO",
            "  precios <- [5, 8, 2]",
            "  suma <- 0",
            "  PARA i <- 1 HASTA LONGITUD(precios) HACER",
            "    suma <- suma + precios[i]",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          acceptedOutputs: ["15"],
          explanation:
            "El recorrido suma 5, 8 y 2, así que el acumulador termina en 15. El error típico es sumar el contador i en lugar de los valores o saltear el último.",
          concept: "sumar-lista",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "expresiones-aritmeticas",
            "escribir-salida",
            "recorrido-lista"
          ]
        },
        {
          kind: "mc",
          id: "algo-recorrer-2-e2",
          prompt:
            "En un recorrido que cuenta con cont <- cont + 1, ¿qué valor tiene cont al terminar una lista de 4 valores?",
          options: ["Cuatro", "Tres", "Cinco", "Dos"],
          correctIndex: 0,
          explanation:
            "El contador sube una vez por cada una de las cuatro posiciones visitadas. El error típico es restar uno al largo o contar solo hasta la penúltima posición.",
          concept: "contar-lista",
          requires: [
            "contar-lista",
            "recorrido-lista",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "order_steps",
          id: "algo-recorrer-2-e3",
          prompt: "Ordená el algoritmo que recorre la lista 7, 2 y 5 y muestra cada valor:",
          steps: [
            "INICIO",
            "numeros <- [7, 2, 5]",
            "PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "ESCRIBIR \"Valor: \", numeros[i]",
            "FIN PARA",
            "FIN"
          ],
          explanation:
            "Primero se arma la lista, después se abre el PARA con su límite y adentro se muestra la posición que marca i. El error típico es mostrar antes de abrir el bucle o cerrar el PARA fuera de lugar.",
          concept: "leer-recorrido",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "escribir-salida",
            "recorrido-lista"
          ]
        }
      ]
    },
    {
      id: "algo-recorrer-3",
      title: "Escribir un recorrido",
      summary:
        "Para escribir un recorrido se inicializa la variable que junta datos antes del PARA y se actualiza adentro con lista[i].",
      cards: [
        {
          title: "Escribir el PARA",
          text: "Para recorrer una lista usá un bucle que vaya de la posición 1 hasta la última. El contador arranca en 1 y llega a la última posición.",
          code: [
            "INICIO",
            "  lista <- [3, 6]",
            "  PARA i <- 1 HASTA LONGITUD(lista) HACER",
            "    ESCRIBIR lista[i]",
            "  FIN PARA",
            "FIN"
          ],
          output: ["3", "6"],
          visual: "list-traverse",
          teaches: ["escribir-recorrido", "recorrido-lista"]
        },
        {
          title: "Inicializar antes",
          text: "Las variables que juntan datos, como una suma o un contador, se inicializan antes del recorrido y se actualizan adentro con cada valor. Así no se pierde el total.",
          visual: "list-traverse",
          teaches: ["escribir-recorrido", "sumar-lista", "contar-lista"]
        },
        {
          title: "Ejemplo",
          text: "El contador se inicializa antes del bucle y sube una vez por cada valor; mirá cuánto da al terminar.",
          code: [
            "INICIO",
            "  lista <- [3, 6]",
            "  cont <- 0",
            "  PARA i <- 1 HASTA LONGITUD(lista) HACER",
            "    cont <- cont + 1",
            "  FIN PARA",
            "  ESCRIBIR cont",
            "FIN"
          ],
          output: ["2"],
          visual: "list-traverse",
          teaches: ["escribir-recorrido", "contar-lista"]
        }
      ],
      soundscape: "terminal",
      difficulty: 118,
      exercises: [
        {
          kind: "fill_blank",
          id: "algo-recorrer-3-e1",
          prompt: "Completá el paso que suma cada valor de la lista:",
          codeTemplate: [
            "INICIO",
            "  numeros <- [2, 5, 3]",
            "  suma <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    suma <- suma + ___",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          blanks: [{ options: ["numeros[i]", "i + 1", "numeros[1]"], correctIndex: 0 }],
          explanation:
            "En cada vuelta hay que sumar el valor de la lista en la posición i, no el contador ni la propia suma. El error típico es sumar el contador i en lugar de sus valores o repetir siempre la primera posición.",
          concept: "escribir-recorrido",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "expresiones-aritmeticas",
            "escribir-salida",
            "recorrido-lista",
            "sumar-lista"
          ]
        },
        {
          kind: "mc",
          id: "algo-recorrer-3-e2",
          prompt: "¿Dónde se inicializa el contador de un recorrido?",
          options: ["No se inicializa, ya empieza en el último valor", "Antes del PARA, para no arrastrar cuentas viejas", "Adentro del PARA, después de sumar cada valor", "Después de ESCRIBIR, para mostrar el final"],
          correctIndex: 1,
          explanation:
            "El contador debe partir de cero antes de entrar al bucle para contar solo este recorrido. El error típico es inicializarlo adentro y perder la cuenta de las vueltas anteriores.",
          concept: "escribir-recorrido",
          requires: [
            "recorrido-lista",
            "contar-lista",
            "para-bucle",
            "escribir-salida"
          ]
        },
        {
          kind: "predict_output",
          id: "algo-recorrer-3-e3",
          prompt: "¿Cuántos valores mayores que 5 cuenta el recorrido?",
          code: [
            "INICIO",
            "  numeros <- [4, 9, 2, 8]",
            "  cont <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    SI numeros[i] > 5 ENTONCES",
            "      cont <- cont + 1",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR cont",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation:
            "Solo 9 y 8 superan 5, así que el contador sube dos veces. El error típico es poner el aumento fuera del SI y contar los cuatro valores.",
          concept: "escribir-recorrido",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "condicion-si",
            "comparaciones",
            "contador-bucle",
            "expresiones-aritmeticas",
            "escribir-salida",
            "recorrido-lista"
          ]
        }
      ]
    },
    {
      id: "algo-recorrer-4",
      title: "Máximo y mínimo",
      summary:
        "Para encontrar el máximo o el mínimo se recorre la lista guardando el mejor valor visto hasta el momento.",
      cards: [
        {
          title: "El máximo hasta ahora",
          text: "Para encontrar el máximo arrancá con el primer valor como mejor y recorré la lista. Solo cambiás el máximo cuando aparece un valor mayor.",
          visual: "list-maximum",
          teaches: ["maximo-lista", "recorrido-lista", "comparaciones"]
        },
        {
          title: "El mínimo hasta ahora",
          text: "Para el mínimo se hace lo mismo con la comparación al revés: arrancás con el primer valor y solo lo cambiás cuando aparece uno menor.",
          visual: "list-maximum",
          teaches: ["minimo-lista", "recorrido-lista"]
        },
        {
          title: "Ejemplo",
          text: "El máximo arranca con el primer valor y solo cambia si aparece uno mayor; mirá qué número queda.",
          code: [
            "INICIO",
            "  numeros <- [3, 9]",
            "  mayor <- numeros[1]",
            "  PARA i <- 2 HASTA LONGITUD(numeros) HACER",
            "    SI numeros[i] > mayor ENTONCES",
            "      mayor <- numeros[i]",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR mayor",
            "FIN"
          ],
          output: ["9"],
          visual: "list-maximum",
          teaches: ["maximo-lista", "recorrido-lista"]
        }
      ],
      soundscape: "network",
      difficulty: 119,
      exercises: [
        {
          kind: "mc",
          id: "algo-recorrer-4-e1",
          prompt: "Al buscar el máximo de una lista, ¿con qué valor conviene arrancar?",
          options: ["Con el último valor de la lista", "Con la cantidad de valores de la lista", "Con el primer valor de la lista", "Con la posición 1 en lugar de su valor"],
          correctIndex: 2,
          explanation:
            "Arrancar con el primer valor funciona aunque los números sean negativos, porque siempre es un valor real de la lista. El error típico es arrancar con la posición 1 o con el último valor en lugar del primero.",
          concept: "maximo-lista",
          requires: ["recorrido-lista", "posicion-lista"]
        },
        {
          kind: "predict_output",
          id: "algo-recorrer-4-e2",
          prompt: "¿Qué temperatura mínima muestra el algoritmo?",
          code: [
            "INICIO",
            "  temps <- [18, 12, 15]",
            "  menor <- temps[1]",
            "  PARA i <- 2 HASTA LONGITUD(temps) HACER",
            "    SI temps[i] < menor ENTONCES",
            "      menor <- temps[i]",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR menor",
            "FIN"
          ],
          acceptedOutputs: ["12"],
          explanation:
            "El recorrido arranca en 18 y solo baja el mínimo cuando encuentra uno menor, que es 12. El error típico es cambiar el signo y terminar mostrando el máximo.",
          concept: "minimo-lista",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "condicion-si",
            "comparaciones",
            "escribir-salida",
            "recorrido-lista"
          ]
        },
        {
          kind: "fill_blank",
          id: "algo-recorrer-4-e3",
          prompt: "Completá la comparación para encontrar la edad máxima:",
          codeTemplate: [
            "INICIO",
            "  edades <- [14, 21, 17]",
            "  mayor <- edades[1]",
            "  PARA i <- 2 HASTA LONGITUD(edades) HACER",
            "    SI edades[i] ___ mayor ENTONCES",
            "      mayor <- edades[i]",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR mayor",
            "FIN"
          ],
          blanks: [{ options: [">", "<", "=="], correctIndex: 0 }],
          explanation:
            "Para el máximo solo se reemplaza cuando el valor nuevo es mayor que el que ya se tenía. El error típico es usar el signo al revés y terminar con el mínimo.",
          concept: "maximo-lista",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "condicion-si",
            "comparaciones",
            "escribir-salida",
            "recorrido-lista"
          ]
        }
      ]
    },
    {
      id: "algo-recorrer-5",
      title: "Recorridos juntos",
      summary:
        "Repaso de recorridos: mostrar, sumar, contar, máximo y mínimo comparten el mismo PARA, con cuidado en los casos borde.",
      cards: [
        {
          title: "Repaso de recorridos",
          text: "Recorrer sirve para mostrar, sumar, contar y buscar el máximo o el mínimo. Casi todos empiezan en la posición 1; el máximo y el mínimo arrancan con el primer valor y miran desde la posición 2.",
          visual: "list-traverse",
          teaches: ["repaso-recorrido", "recorrido-lista", "maximo-lista", "minimo-lista"]
        },
        {
          title: "Caso borde: lista vacía",
          text: "Una lista vacía no tiene posición 1 para tomar como máximo. Por eso un recorrido de máximo o mínimo necesita una lista con al menos un valor.",
          visual: "list-maximum",
          teaches: ["repaso-recorrido", "caso-borde", "maximo-lista"]
        },
        {
          title: "Ejemplo",
          text: "El contador sube una vez por cada valor de la lista. Mirá cuántos valores cuenta al final.",
          code: [
            "INICIO",
            "  datos <- [2, 4, 6]",
            "  cont <- 0",
            "  PARA i <- 1 HASTA LONGITUD(datos) HACER",
            "    cont <- cont + 1",
            "  FIN PARA",
            "  ESCRIBIR cont",
            "FIN"
          ],
          output: ["3"],
          visual: "list-traverse",
          teaches: ["repaso-recorrido", "contar-lista"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 120,
      exercises: [
        {
          kind: "mc",
          id: "algo-recorrer-5-e1",
          prompt:
            "¿Qué recorrido sirve para encontrar el valor menor de una lista con al menos un elemento?",
          options: ["Recorrer mostrando todos los valores por pantalla", "Sumar todos los valores y dividirlos por el largo", "Contar cuántos valores diferentes tiene la lista", "Recorrer con un mínimo que arranca en el primer valor"],
          correctIndex: 3,
          explanation:
            "El mínimo se encuentra igual que el máximo, arrancando con el primer valor y cambiando solo si aparece uno menor. El error típico es confundir el mínimo con el promedio de la lista.",
          concept: "repaso-recorrido",
          requires: ["minimo-lista", "recorrido-lista", "maximo-lista"]
        },
        {
          kind: "order_steps",
          id: "algo-recorrer-5-e2",
          prompt: "Ordená el algoritmo que suma 2, 4 y 6 empezando la suma con el primer valor:",
          steps: [
            "INICIO",
            "datos <- [2, 4, 6]",
            "suma <- datos[1]",
            "PARA i <- 2 HASTA LONGITUD(datos) HACER",
            "suma <- suma + datos[i]",
            "FIN PARA",
            "ESCRIBIR suma",
            "FIN"
          ],
          explanation:
            "Se toma el primer valor como suma inicial, después el PARA recorre desde la posición 2 y suma el resto. El error típico es recorrer desde la posición 1 y sumar dos veces el primer valor.",
          concept: "repaso-recorrido",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "expresiones-aritmeticas",
            "escribir-salida",
            "recorrido-lista",
            "sumar-lista"
          ]
        },
        {
          kind: "predict_output",
          id: "algo-recorrer-5-e3",
          prompt: "¿Qué total suman solo los valores pares del recorrido?",
          code: [
            "INICIO",
            "  numeros <- [3, 4, 7, 8]",
            "  suma <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    SI numeros[i] MOD 2 == 0 ENTONCES",
            "      suma <- suma + numeros[i]",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          acceptedOutputs: ["12"],
          explanation:
            "El recorrido suma solo 4 y 8 porque MOD 2 da cero en los pares, así que llega a 12. El error típico es sumar todos los valores o revisar el contador i en lugar del valor.",
          concept: "repaso-recorrido",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "condicion-si",
            "comparaciones",
            "operador-mod",
            "expresiones-aritmeticas",
            "escribir-salida",
            "recorrido-lista",
            "sumar-lista"
          ]
        },
        {
          kind: "write_code",
          id: "algo-recorrer-5-e4",
          prompt: "La primera temperatura se lee y las otras ya están. Mostrá la más alta de la lista.",
          starter: [
            "INICIO",
            "  LEER x",
            "  temp <- [x, 21, 34, 19]",
            "FIN"
          ],
          tests: [
            { inputs: ["15"], output: ["34"] },
            { inputs: ["40"], output: ["40"] },
            { inputs: ["34"], output: ["34"] }
          ],
          solution: [
            "INICIO",
            "  LEER x",
            "  temp <- [x, 21, 34, 19]",
            "  mayor <- temp[1]",
            "  PARA i <- 2 HASTA LONGITUD(temp) HACER",
            "    SI temp[i] > mayor ENTONCES",
            "      mayor <- temp[i]",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR mayor",
            "FIN"
          ],
          explanation: "Se arranca con la primera y se cambia cada vez que aparece una mayor. El error típico es mostrar adentro del bucle, que imprime varias.",
          concept: "maximo-lista",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "para-bucle", "listas", "posicion-lista", "longitud-lista", "comparaciones"]
        }
      ]
    }
  ]
};
