import type { Topic } from "@learn/shared";

/** Estructurado y por funciones */
export const estructurado: Topic = {
  id: "para-estructurado",
  title: "Estructurado y por funciones",
  description: "Ordenar el programa con pocas piezas y con funciones.",
  lessons: [
    {
      id: "para-estructurado-1",
      title: "Tres piezas",
      summary: "Con secuencia, decisión y repetición se puede armar cualquier programa ordenado.",
      cards: [
        {
          title: "Solo tres piezas",
          text: "La programación estructurada arma todo con tres piezas: secuencia, decisión y repetición. Son las que muestra el dibujo.",
          visual: "structured-blocks",
          teaches: ["programacion-estructurada"]
        },
        {
          title: "Ya las conocés",
          text: "Secuencia es una línea detrás de otra. Decisión es SI con SI NO. Repetición es MIENTRAS o PARA.",
          visual: "structured-blocks",
          teaches: ["programacion-estructurada"]
        },
        {
          title: "Las tres juntas",
          text: "Buscalas en este programa: hay pasos en secuencia, una repetición y, adentro, una decisión.",
          code: [
            "INICIO",
            "  PARA piso <- 1 HASTA 3 HACER",
            "    SI piso == 2 ENTONCES",
            "      ESCRIBIR \"Baja alguien\"",
            "    SI NO",
            "      ESCRIBIR \"Sigue\"",
            "    FIN SI",
            "  FIN PARA",
            "FIN"
          ],
          output: ["Sigue", "Baja alguien", "Sigue"],
          visual: "condition-branch",
          teaches: ["programacion-estructurada"]
        }
      ],
      soundscape: "engine",
      difficulty: 211,
      exercises: [
        {
          kind: "mc",
          id: "para-estructurado-1-e1",
          prompt: "Una alarma pregunta: si es feriado no suena; si no, suena. ¿Qué pieza usa?",
          options: [
            "Una decisión: elige uno de dos caminos",
            "Una repetición: vuelve a sonar cada día",
            "Una secuencia: hace las dos cosas seguidas",
            "Ninguna: una alarma no es un programa"
          ],
          correctIndex: 0,
          explanation: "Según una condición sigue un solo camino. El error típico es llamarla repetición porque la alarma suena todos los días.",
          concept: "programacion-estructurada",
          requires: []
        },
        {
          kind: "mc",
          id: "para-estructurado-1-e2",
          prompt: "Lavás los platos: mientras quede uno sucio, lavás otro. ¿Qué pieza es?",
          options: [
            "Una secuencia, porque hay varios platos",
            "Una repetición, porque vuelve al mismo paso",
            "Una decisión, porque elegís qué plato lavar",
            "Una función, porque lavar tiene un nombre"
          ],
          correctIndex: 1,
          explanation: "El mismo paso se hace mientras se cumple una condición. El error típico es verlo como una lista de pasos distintos.",
          concept: "programacion-estructurada",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-estructurado-1-e3",
          prompt: "Completá la pieza que hace repetir el saludo tres veces:",
          codeTemplate: [
            "INICIO",
            "  ___ v <- 1 HASTA 3 HACER",
            "    ESCRIBIR \"Hola \", v",
            "  FIN PARA",
            "FIN"
          ],
          blanks: [
            {
              options: ["SI", "LEER", "PARA"],
              correctIndex: 2
            }
          ],
          explanation: "PARA repite el bloque con v en 1, 2 y 3. El error típico es usar SI, que decide pero no repite.",
          concept: "programacion-estructurada",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "leer-entrada",
            "asignacion",
            "condicion-si",
            "para-bucle"
          ]
        }
      ]
    },
    {
      id: "para-estructurado-2",
      title: "Leer un programa por piezas",
      summary: "Reconocer las piezas permite entender un programa sin leerlo palabra por palabra.",
      cards: [
        {
          title: "Primero, de lejos",
          text: "Antes de leer cada línea, buscá las piezas grandes: dónde empieza y termina cada repetición y cada decisión.",
          visual: "structured-blocks",
          teaches: ["leer-por-piezas"]
        },
        {
          title: "Piezas dentro de piezas",
          text: "Una pieza puede tener otras adentro. La sangría te muestra cuál está dentro de cuál.",
          visual: "nested-condition",
          teaches: ["leer-por-piezas"]
        },
        {
          title: "Leelo por capas",
          text: "De afuera hacia adentro: una repetición de 1 a 4; adentro, una decisión; y en ella, una sola orden.",
          code: [
            "INICIO",
            "  pares <- 0",
            "  PARA n <- 1 HASTA 4 HACER",
            "    SI n MOD 2 == 0 ENTONCES",
            "      pares <- pares + n",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR pares",
            "FIN"
          ],
          output: ["6"],
          visual: "nested-condition",
          teaches: ["leer-por-piezas"]
        }
      ],
      soundscape: "terminal",
      difficulty: 212,
      exercises: [
        {
          kind: "mc",
          id: "para-estructurado-2-e1",
          prompt: "Dentro de un PARA hay un SI, y dentro del SI, una orden. ¿Cuándo se ejecuta esa orden?",
          options: [
            "Una sola vez, cuando termina el bucle",
            "En todas las vueltas, sin importar la condición",
            "Antes de la primera vuelta del bucle",
            "En las vueltas en que la condición se cumple"
          ],
          correctIndex: 3,
          explanation: "El PARA repite y el SI decide en cada vuelta. El error típico es olvidar la decisión y contar todas las vueltas.",
          concept: "leer-por-piezas",
          requires: ["condicion-si", "para-bucle"]
        },
        {
          kind: "predict_output",
          id: "para-estructurado-2-e2",
          prompt: "Leé las piezas de afuera hacia adentro. ¿Qué número aparece?",
          code: [
            "INICIO",
            "  suma <- 0",
            "  MIENTRAS suma < 10 HACER",
            "    SI suma < 4 ENTONCES",
            "      suma <- suma + 1",
            "    SI NO",
            "      suma <- suma + 5",
            "    FIN SI",
            "  FIN MIENTRAS",
            "  ESCRIBIR suma",
            "FIN"
          ],
          acceptedOutputs: ["14"],
          explanation: "Sube de a 1 hasta 4, después salta a 9 y a 14, que ya corta el bucle. El error típico es frenar en 10 exacto.",
          concept: "leer-por-piezas",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "mientras-bucle",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "order_steps",
          id: "para-estructurado-2-e3",
          prompt: "Ordená las piezas para mostrar solo el número 2 mientras contás hasta 3:",
          steps: [
            "INICIO",
            "PARA n <- 1 HASTA 3 HACER",
            "SI n == 2 ENTONCES",
            "ESCRIBIR n",
            "FIN SI",
            "FIN PARA",
            "FIN"
          ],
          explanation: "La decisión va adentro de la repetición y cada pieza cierra antes que la que la contiene. El error típico es cerrar el PARA antes que el SI.",
          concept: "leer-por-piezas",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "para-bucle",
            "comparaciones"
          ]
        }
      ]
    },
    {
      id: "para-estructurado-3",
      title: "Funciones para no repetir",
      summary: "Una función se escribe una vez y se usa todas las veces que haga falta.",
      cards: [
        {
          title: "Una vez, muchas veces",
          text: "Si un bloque se repite en varios lugares, dale un nombre. La función se escribe una sola vez y se llama con datos distintos.",
          visual: "procedure-reuse",
          teaches: ["programa-por-funciones"]
        },
        {
          title: "Ana y Leo",
          text: "La misma función saluda a dos personas. Lo único que cambia es el dato que recibe.",
          code: [
            "FUNCION saludar(nombre)",
            "  ESCRIBIR \"Hola, \", nombre",
            "FIN FUNCION",
            "INICIO",
            "  saludar(\"Ana\")",
            "  saludar(\"Leo\")",
            "FIN"
          ],
          output: ["Hola, Ana", "Hola, Leo"],
          visual: "procedure-reuse",
          teaches: ["programa-por-funciones"]
        },
        {
          title: "Un solo lugar para corregir",
          text: "Si el saludo cambia, lo corregís en la función y se actualiza en todas las llamadas. Con copias, tendrías que buscar cada una.",
          visual: "procedure-reuse",
          teaches: ["programa-por-funciones"]
        }
      ],
      soundscape: "machine",
      difficulty: 213,
      exercises: [
        {
          kind: "mc",
          id: "para-estructurado-3-e1",
          prompt: "El mismo cálculo de envío está copiado en cinco lugares y cambió la tarifa. ¿Qué problema traen las copias?",
          options: [
            "Hay que corregir las cinco y es fácil saltear una",
            "La tarifa nueva solo vale en la primera copia",
            "La tarifa nueva se copia sola en las cinco",
            "Las copias se borran cuando cambia un valor"
          ],
          correctIndex: 0,
          explanation: "Con una función se corrige en un solo lugar. El error típico es cambiar algunas copias y dejar otras con la tarifa vieja.",
          concept: "programa-por-funciones",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-estructurado-3-e2",
          prompt: "La función ya está escrita. Completá la segunda llamada para que muestre 45:",
          codeTemplate: [
            "FUNCION cobrar(unidades)",
            "  ESCRIBIR unidades * 15",
            "FIN FUNCION",
            "INICIO",
            "  cobrar(2)",
            "  cobrar(___)",
            "FIN"
          ],
          blanks: [
            {
              options: ["45", "3", "2"],
              correctIndex: 1
            }
          ],
          explanation: "La función multiplica por 15, así que con 3 da 45. El error típico es pasarle el resultado en vez del dato.",
          concept: "programa-por-funciones",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "order_steps",
          id: "para-estructurado-3-e3",
          prompt: "Ordená la función y el programa que la usa:",
          steps: [
            "FUNCION avisar(turno)",
            "ESCRIBIR \"Pasa el turno \", turno",
            "FIN FUNCION",
            "INICIO",
            "avisar(7)",
            "FIN"
          ],
          explanation: "La función se define antes de INICIO y después se llama con su dato. El error típico es llamarla antes de escribirla.",
          concept: "programa-por-funciones",
          requires: ["estructura-algoritmo", "escribir-salida", "funcion", "fin-funcion"]
        }
      ]
    },
    {
      id: "para-estructurado-4",
      title: "Partir un problema en funciones",
      summary: "Cada función resuelve una parte chica y el programa las une.",
      cards: [
        {
          title: "Una tarea por función",
          text: "Un problema grande se parte en tareas chicas. Cada función hace una sola y su nombre dice cuál.",
          visual: "problem-breakdown",
          teaches: ["partir-en-funciones"]
        },
        {
          title: "El precio de un pedido",
          text: "Una función calcula la comida y otra suma el envío. El programa principal se lee casi como una frase.",
          code: [
            "FUNCION comida(platos)",
            "  RETORNAR platos * 40",
            "FIN FUNCION",
            "FUNCION conEnvio(monto)",
            "  RETORNAR monto + 25",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR conEnvio(comida(3))",
            "FIN"
          ],
          output: ["145"],
          visual: "function-return",
          teaches: ["partir-en-funciones"]
        },
        {
          title: "De adentro hacia afuera",
          text: "En conEnvio(comida(3)) primero se calcula comida(3). Ese resultado es el dato que recibe la otra función.",
          visual: "function-return",
          teaches: ["partir-en-funciones"]
        }
      ],
      soundscape: "machine",
      difficulty: 214,
      exercises: [
        {
          kind: "mc",
          id: "para-estructurado-4-e1",
          prompt: "¿Cuál es una buena función para un programa de turnos?",
          options: [
            "Una que calcule, imprima, guarde y mande avisos",
            "Una con un nombre como \"hacerCosas\"",
            "Una que solo calcule cuántos turnos quedan",
            "Una distinta para cada día del calendario"
          ],
          correctIndex: 2,
          explanation: "Una función clara hace una sola tarea y su nombre la cuenta. El error típico es juntar todo en una función enorme.",
          concept: "partir-en-funciones",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-estructurado-4-e2",
          prompt: "Una función adentro de otra: ¿qué número da?",
          code: [
            "FUNCION mitad(n)",
            "  RETORNAR n / 2",
            "FIN FUNCION",
            "FUNCION masDiez(n)",
            "  RETORNAR n + 10",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR masDiez(mitad(8))",
            "FIN"
          ],
          acceptedOutputs: ["14"],
          explanation: "Primero mitad(8) da 4, y después se suman 10. El error típico es empezar por la función de afuera y responder 9.",
          concept: "partir-en-funciones",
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
          kind: "fill_blank",
          id: "para-estructurado-4-e3",
          prompt: "Queremos duplicar 5 y después restarle 1. Completá el orden de las funciones:",
          codeTemplate: [
            "FUNCION doble(n)",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "FUNCION unoMenos(n)",
            "  RETORNAR n - 1",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR ___",
            "FIN"
          ],
          blanks: [
            {
              options: ["unoMenos(doble(5))", "doble(unoMenos(5))", "unoMenos(unoMenos(5))"],
              correctIndex: 0
            }
          ],
          explanation: "Lo de adentro se hace primero: doble da 10 y después queda 9. El error típico es escribirlas en el orden en que se leen.",
          concept: "partir-en-funciones",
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
      id: "para-estructurado-5",
      title: "Saltar sin orden confunde",
      summary: "Las piezas con entrada y salida claras reemplazaron a los saltos.",
      cards: [
        {
          title: "Antes se saltaba",
          text: "En programas viejos una línea podía mandar a cualquier otra: \"seguí en la 80\", \"volvé a la 20\". Seguirlos era como leer un libro salteando páginas.",
          visual: "structured-blocks",
          teaches: ["sin-saltos"]
        },
        {
          title: "Una entrada, una salida",
          text: "Cada pieza estructurada empieza arriba y termina abajo. Por eso podés leer el programa en el orden en que está escrito.",
          visual: "structured-blocks",
          teaches: ["sin-saltos"]
        },
        {
          title: "Sigue siendo imperativo",
          text: "El programa sigue dando órdenes que cambian valores. Lo que se ordenó es la forma del camino, no la forma de pensar.",
          code: [
            "INICIO",
            "  intentos <- 0",
            "  MIENTRAS intentos < 3 HACER",
            "    intentos <- intentos + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR \"Intentos: \", intentos",
            "FIN"
          ],
          output: ["Intentos: 3"],
          visual: "structured-blocks",
          teaches: ["sin-saltos"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 215,
      exercises: [
        {
          kind: "mc",
          id: "para-estructurado-5-e1",
          prompt: "¿Por qué eran difíciles de leer los programas con saltos?",
          options: [
            "Porque usaban números muy grandes",
            "Porque no podían mostrar textos",
            "Porque tenían demasiadas funciones",
            "Porque el orden escrito no era el orden real"
          ],
          correctIndex: 3,
          explanation: "Había que ir y volver para saber qué pasaba. El error típico es creer que el problema era el largo del programa.",
          concept: "sin-saltos",
          requires: []
        },
        {
          kind: "mc",
          id: "para-estructurado-5-e2",
          prompt: "¿Qué cambió con la programación estructurada?",
          options: [
            "El programa dejó de tener variables que cambian",
            "El camino del programa quedó ordenado en piezas",
            "El programa pasó a describir solo el resultado",
            "El programa ya no necesita condiciones"
          ],
          correctIndex: 1,
          explanation: "Se siguen dando órdenes, pero dentro de piezas claras. El error típico es pensar que dejó de ser imperativo.",
          concept: "sin-saltos",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-estructurado-5-e3",
          prompt: "Leelo de arriba abajo, sin saltar. ¿Qué muestra?",
          code: [
            "INICIO",
            "  vueltas <- 5",
            "  MIENTRAS vueltas > 1 HACER",
            "    vueltas <- vueltas - 2",
            "  FIN MIENTRAS",
            "  ESCRIBIR \"Quedan \", vueltas",
            "FIN"
          ],
          acceptedOutputs: ["Quedan 1"],
          explanation: "De 5 baja a 3 y después a 1, donde la condición ya no se cumple. El error típico es restar una vez más y responder -1.",
          concept: "sin-saltos",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "mientras-bucle",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "write_code",
          id: "para-estructurado-5-e4",
          prompt: "Escribí la función precioFinal(precio, socio): si socio es \"sí\", devuelve la mitad; si no, el precio entero.",
          starter: [
            "INICIO",
            "  LEER precio",
            "  LEER socio",
            "  ESCRIBIR precioFinal(precio, socio)",
            "FIN"
          ],
          mustUse: ["FUNCION", "RETORNAR"],
          tests: [
            { inputs: ["80", "sí"], output: ["40"] },
            { inputs: ["80", "no"], output: ["80"] },
            { inputs: ["10", "sí"], output: ["5"] }
          ],
          solution: [
            "FUNCION precioFinal(precio, socio)",
            "  SI socio == \"sí\" ENTONCES",
            "    RETORNAR precio / 2",
            "  FIN SI",
            "  RETORNAR precio",
            "FIN FUNCION",
            "INICIO",
            "  LEER precio",
            "  LEER socio",
            "  ESCRIBIR precioFinal(precio, socio)",
            "FIN"
          ],
          explanation: "La regla vive en una sola función, y el resto solo la llama. El error típico es escribir los parámetros en otro orden que la llamada.",
          concept: "partir-en-funciones",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "condicion-si", "funcion", "fin-funcion", "retornar", "comparaciones", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
