import type { Topic } from "@learn/shared";

/** Bucles */
export const bucles: Topic = {
  id: "pseudo-bucles",
  title: "Bucles",
  description: "Repetir pasos con MIENTRAS y PARA, elegir el bucle y combinar bucles anidados.",
  lessons: [
    {
      id: "s1-l4",
      title: "Repetir mientras: MIENTRAS",
      summary:
        "MIENTRAS <condición> HACER repite un bloque mientras la condición sea verdadera. La condición se evalúa antes de cada vuelta y algo dentro debe cambiarla para que el bucle termine.",
      cards: [
        {
          title: "Repetir mientras sea verdadero",
          text: "MIENTRAS <condición> HACER repite un bloque mientras la condición sea verdadera. Antes de cada vuelta evalúa la condición; si es falsa, sale y sigue después de FIN MIENTRAS.",
          visual: "loop-while",
          teaches: ["mientras-bucle"]
        },
        {
          title: "Cambiar la condición",
          text: "Para que el bucle termine, algo dentro tiene que cambiar la condición. Si la condición nunca se vuelve falsa, el programa repite el bloque para siempre: eso es un bucle infinito.",
          visual: "assignment-update",
          teaches: ["mientras-bucle"]
        },
        {
          title: "Leer antes y dentro",
          text: "Antes del bucle se lee el primer dato y dentro se vuelve a leer. Si la persona escribe \"3\" y \"0\", mirá qué se muestra en cada vuelta.",
          code: [
            "INICIO",
            "  LEER n",
            "  MIENTRAS n != 0 HACER",
            "    ESCRIBIR n",
            "    LEER n",
            "  FIN MIENTRAS",
            "FIN"
          ],
          output: ["3"],
          visual: "keyboard-input",
          teaches: ["mientras-bucle", "lectura-previa", "leer-entrada"]
        }
      ],
      soundscape: "engine",
      difficulty: 81,
      exercises: [
        {
          kind: "mc",
          id: "s1-l4-e1",
          prompt: "¿Cuándo se detiene un MIENTRAS?",
          options: [
            "Cuando el bloque ya se ejecutó una vez",
            "Cuando su condición se vuelve verdadera",
            "Cuando su condición se vuelve falsa",
            "Nunca se detiene por más vueltas que dé"
          ],
          correctIndex: 2,
          explanation:
            "MIENTRAS evalúa la condición antes de cada vuelta: si es falsa, el bucle termina. El error típico es invertir la condición y creer que se detiene cuando es verdadera.",
          concept: "mientras-bucle",
          requires: ["comparaciones"]
        },
        {
          kind: "order_steps",
          id: "s1-l4-e4",
          prompt: "Ordená el esqueleto de un MIENTRAS que pide números hasta que llegue un 0:",
          steps: [
            "LEER n antes del bucle",
            "MIENTRAS n != 0 HACER",
            "ESCRIBIR \"dato recibido\"",
            "LEER n dentro del bucle",
            "FIN MIENTRAS"
          ],
          explanation:
            "Se lee el primer dato antes del bucle y se vuelve a leer dentro, antes de FIN MIENTRAS: así la condición usa el valor nuevo. El error típico es leer solo una vez y repetir para siempre el mismo dato.",
          concept: "lectura-previa",
          requires: [
            "variables",
            "leer-entrada",
            "mientras-bucle",
            "comparaciones",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "mc",
          id: "s1-l4-e5",
          prompt: "¿Qué pasa si la condición de un MIENTRAS nunca se vuelve falsa?",
          options: [
            "El bucle termina después de dos vueltas",
            "El bloque se ejecuta una sola vez",
            "La condición se vuelve verdadera sola",
            "El bloque se repite sin fin"
          ],
          correctIndex: 3,
          explanation:
            "MIENTRAS sigue mientras la condición sea verdadera; si nunca cambia, el bucle no termina. El error típico es olvidar actualizar la variable dentro del bucle.",
          concept: "mientras-bucle",
          requires: ["comparaciones"]
        },
        {
          kind: "predict_output",
          id: "s1-l4-e6",
          prompt: "Al terminar el MIENTRAS, ¿qué valor muestra n?",
          code: [
            "INICIO",
            "  n <- 3",
            "  MIENTRAS n > 0 HACER",
            "    n <- n - 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR n",
            "FIN"
          ],
          acceptedOutputs: ["0"],
          explanation:
            "n baja de 3 a 0; cuando n vale 0 la condición n > 0 es falsa y se muestra 0. El error típico es responder 1 por creer que el bucle corta antes de llegar a cero.",
          concept: "mientras-bucle",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "comparaciones",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        }
      ]
    },
    {
      id: "s1-para",
      title: "Repetir con contador: PARA",
      summary:
        "PARA i <- 1 HASTA 4 HACER repite el bloque con el contador i tomando 1, 2, 3 y 4: el número final se incluye. Se usa cuando sabés cuántas vueltas querés dar.",
      cards: [
        {
          title: "Contar vueltas",
          text: "PARA i <- 1 HASTA 4 HACER repite el bloque con i valiendo 1, 2, 3 y 4: incluye el número final. FIN PARA cierra el bucle. i es la variable contadora.",
          visual: "loop-count",
          teaches: ["para-bucle", "variables"]
        },
        {
          title: "El contador avanza solo",
          text: "En un PARA no hace falta escribir i <- i + 1: el contador avanza solo en cada vuelta. Si el inicio es 1 y el final es 4, el bloque se ejecuta exactamente 4 veces.",
          visual: "loop-count",
          teaches: ["para-bucle", "expresiones-aritmeticas", "asignacion"]
        },
        {
          title: "Cuándo usarlo",
          text: "Usá PARA cuando sabés cuántas vueltas querés dar y MIENTRAS cuando no sabés cuántas harán falta. Mirá cómo el contador recorre del 1 al 2.",
          code: [
            "INICIO",
            "  PARA i <- 1 HASTA 2 HACER",
            "    ESCRIBIR i",
            "  FIN PARA",
            "FIN"
          ],
          output: ["1", "2"],
          visual: "loop-while",
          teaches: ["para-bucle", "mientras-bucle"]
        }
      ],
      soundscape: "engine",
      difficulty: 82,
      exercises: [
        {
          kind: "mc",
          id: "s1-para-e1",
          prompt: "¿Cuántas veces se ejecuta el bloque en PARA i <- 1 HASTA 4 HACER?",
          options: ["4", "3", "5", "1"],
          correctIndex: 0,
          explanation:
            "El contador toma 1, 2, 3 y 4: el final se incluye, así que son 4 vueltas. El error típico es restar uno y responder 3 por creer que el límite no se incluye.",
          concept: "para-bucle",
          requires: ["variables", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "s1-para-e2",
          prompt: "Completá el límite para mostrar los números 1, 2 y 3 con un PARA:",
          codeTemplate: [
            "INICIO",
            "  PARA i <- 1 HASTA ___ HACER",
            "    ESCRIBIR i",
            "  FIN PARA",
            "FIN"
          ],
          blanks: [{ options: ["1", "3", "0"], correctIndex: 1 }],
          explanation:
            "El límite incluye el 3: con HASTA 3 el contador recorre 1, 2 y 3. El error típico es poner 1 o 0 y ejecutar demasiado poco.",
          concept: "para-bucle",
          requires: ["variables", "asignacion", "escribir-salida", "estructura-algoritmo"]
        },
        {
          kind: "order_steps",
          id: "s1-para-e3",
          prompt: "Ordená un algoritmo que muestra los números del 1 al 3 con PARA:",
          steps: ["INICIO", "PARA i <- 1 HASTA 3 HACER", "ESCRIBIR i", "FIN PARA", "FIN"],
          explanation:
            "Primero INICIO, después el PARA con su contador, adentro ESCRIBIR, y al final se cierran el PARA y el algoritmo. El error típico es cerrar el algoritmo antes que el PARA.",
          concept: "para-bucle",
          requires: ["variables", "asignacion", "escribir-salida", "estructura-algoritmo"]
        },
        {
          kind: "mc",
          id: "s1-para-e4",
          prompt: "En PARA i <- 1 HASTA 3 HACER, ¿qué valor tiene i en la última vuelta?",
          options: ["1", "3", "2", "4"],
          correctIndex: 1,
          explanation:
            "El contador llega hasta el límite inclusive: en la última vuelta i vale 3. El error típico es responder 4 por creer que el contador se pasa del límite.",
          concept: "para-bucle",
          requires: ["variables", "asignacion"]
        }
      ]
    },
    {
      id: "pseudo-bucles-3",
      title: "Escribir bucles",
      summary:
        "Para escribir un bucle van su encabezado, el cuerpo indentado y el cierre correcto: FIN MIENTRAS o FIN PARA.",
      cards: [
        {
          title: "Escribir un MIENTRAS",
          text: "Un MIENTRAS evalúa su condición antes de cada vuelta y cierra con FIN MIENTRAS. Adentro van los pasos indentados después de HACER; mirá cómo n baja hasta cero.",
          code: [
            "INICIO",
            "  n <- 2",
            "  MIENTRAS n > 0 HACER",
            "    ESCRIBIR n",
            "    n <- n - 1",
            "  FIN MIENTRAS",
            "FIN"
          ],
          output: ["2", "1"],
          visual: "loop-while",
          teaches: [
            "escritura-bucle",
            "mientras-bucle",
            "asignacion",
            "expresiones-aritmeticas",
            "comparaciones",
            "estructura-algoritmo"
          ]
        },
        {
          title: "Escribir un PARA",
          text: "Un PARA lleva su variable, el valor inicial con <-, HASTA, el valor final y HACER. Mirá cómo el contador recorre del 1 al 5.",
          code: [
            "INICIO",
            "  PARA i <- 1 HASTA 5 HACER",
            "    ESCRIBIR i",
            "  FIN PARA",
            "FIN"
          ],
          output: ["1", "2", "3", "4", "5"],
          visual: "loop-count",
          teaches: ["escritura-bucle", "para-bucle"]
        },
        {
          title: "No olvidar el avance",
          text: "Dentro de un MIENTRAS algo tiene que acercar la condición a falsa, como cambiar la variable. Si te olvidás, el bucle no termina nunca.",
          visual: "assignment-update",
          teaches: ["escritura-bucle", "mientras-bucle"]
        }
      ],
      soundscape: "machine",
      difficulty: 83,
      exercises: [
        {
          kind: "fill_blank",
          id: "pseudo-bucles-3-e5",
          prompt: "Completá el paso que hace terminar el bucle:",
          codeTemplate: [
            "INICIO",
            "  n <- 3",
            "  MIENTRAS n > 0 HACER",
            "    ___",
            "    ESCRIBIR n",
            "  FIN MIENTRAS",
            "FIN"
          ],
          blanks: [{ options: ["n <- n - 1", "n <- n + 1", "FIN MIENTRAS"], correctIndex: 0 }],
          explanation:
            "Restar 1 a n acerca la condición n > 0 a falsa y el bucle termina después de mostrar 2, 1 y 0. El error típico es sumar 1 o cerrar el bucle antes de tiempo.",
          concept: "escritura-bucle",
          requires: [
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
          kind: "order_steps",
          id: "pseudo-bucles-3-e6",
          prompt: "Ordená el bucle que muestra 3, 2 y 1:",
          steps: [
            "INICIO",
            "n <- 3",
            "MIENTRAS n > 0 HACER",
            "ESCRIBIR n",
            "n <- n - 1",
            "FIN MIENTRAS",
            "FIN"
          ],
          explanation:
            "Primero se inicializa n, después se abre el MIENTRAS, adentro se muestra n y después se actualiza, y al final se cierra el bucle. El error típico es actualizar antes de mostrar y perder el 3.",
          concept: "escritura-bucle",
          requires: [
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
          id: "pseudo-bucles-3-e3",
          prompt: "¿Qué línea cierra un bucle PARA?",
          options: [
            "Con la línea FIN SI",
            "Con la línea FIN MIENTRAS",
            "Con la línea FIN PARA",
            "Con la línea FIN"
          ],
          correctIndex: 2,
          explanation:
            "Cada PARA se cierra con FIN PARA, que corresponde al bloque abierto. El error típico es cerrar con FIN MIENTRAS o con un FIN general.",
          concept: "escritura-bucle",
          requires: [
            "para-bucle",
            "mientras-bucle",
            "condicion-si",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-bucles-3-e4",
          prompt:
            "¿Qué le falta a INICIO, n <- 3, MIENTRAS n > 0 HACER, ESCRIBIR n, FIN MIENTRAS, FIN?",
          options: [
            "Un segundo ESCRIBIR adentro del bucle",
            "Un FIN SI después de FIN MIENTRAS",
            "Un PARA al principio del algoritmo",
            "Cambiar n dentro del bucle para que termine"
          ],
          correctIndex: 3,
          explanation:
            "Si n nunca cambia, la condición n > 0 sigue siendo verdadera para siempre y el bucle no termina. El error típico es olvidar el paso que actualiza la variable.",
          concept: "escritura-bucle",
          requires: [
            "variables",
            "asignacion",
            "mientras-bucle",
            "comparaciones",
            "condicion-si",
            "para-bucle",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        }
      ]
    },
    {
      id: "pseudo-bucles-4",
      title: "Elegir el bucle",
      summary:
        "Usá PARA cuando sabés cuántas vueltas querés dar y MIENTRAS cuando no sabés cuántas harán falta.",
      cards: [
        {
          title: "Sabés cuántas vueltas",
          text: "Usá PARA cuando sabés cuántas vueltas querés dar, por ejemplo mostrar del 1 al 5. El contador avanza solo y el final se incluye.",
          visual: "loop-count",
          teaches: ["eleccion-bucle", "para-bucle"]
        },
        {
          title: "No sabés cuántas vueltas",
          text: "Usá MIENTRAS cuando no sabés cuántas vueltas harán falta, por ejemplo leer datos hasta que llegue un 0. Repetís mientras la condición siga siendo verdadera.",
          visual: "keyboard-input",
          teaches: ["eleccion-bucle", "mientras-bucle"]
        },
        {
          title: "Cuidado con el infinito",
          text: "Un bucle infinito aparece si la condición del MIENTRAS nunca se vuelve falsa. Revisá que algo adentro la cambie, como en este ejemplo que sí termina.",
          code: [
            "INICIO",
            "  n <- 1",
            "  MIENTRAS n > 0 HACER",
            "    ESCRIBIR n",
            "    n <- n - 1",
            "  FIN MIENTRAS",
            "FIN"
          ],
          output: ["1"],
          visual: "loop-while",
          teaches: ["eleccion-bucle", "mientras-bucle"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 84,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-bucles-4-e1",
          prompt: "Querés mostrar los números del 1 al 10. ¿Qué bucle conviene?",
          options: [
            "PARA, porque sabés cuántas vueltas dar",
            "MIENTRAS, porque no sabés cuándo parar",
            "PARA, porque no sabés cuántas vueltas",
            "MIENTRAS, porque el contador avanza solo"
          ],
          correctIndex: 0,
          explanation:
            "Cuando sabés de antemano cuántas vueltas querés, PARA es más claro y el contador avanza solo. El error típico es elegir MIENTRAS aunque la cantidad sea conocida.",
          concept: "eleccion-bucle",
          requires: ["para-bucle", "mientras-bucle"]
        },
        {
          kind: "mc",
          id: "pseudo-bucles-4-e2",
          prompt: "Querés pedir números hasta que la persona escriba 0. ¿Qué bucle conviene?",
          options: [
            "PARA, porque el final es conocido",
            "MIENTRAS, porque no sabés cuántas vueltas",
            "PARA, porque lee hasta que llega el 0",
            "MIENTRAS, porque el contador avanza solo"
          ],
          correctIndex: 1,
          explanation:
            "No sabés cuántos números escribirán antes del 0, así que MIENTRAS repite hasta que la condición cambie. El error típico es usar PARA porque no hay una cantidad fija de vueltas.",
          concept: "eleccion-bucle",
          requires: ["para-bucle", "mientras-bucle"]
        },
        {
          kind: "mc",
          id: "pseudo-bucles-4-e4",
          prompt:
            "¿Por qué no termina este bucle? INICIO, n <- 3, MIENTRAS n > 0 HACER, ESCRIBIR n, FIN MIENTRAS, FIN",
          options: [
            "Porque n empieza valiendo 3",
            "Porque el ESCRIBIR va antes de FIN MIENTRAS",
            "Porque n nunca cambia dentro del bucle",
            "Porque falta un SI dentro del bucle"
          ],
          correctIndex: 2,
          explanation:
            "La condición n > 0 siempre es verdadera porque n no se modifica, así que el bucle no termina. El error típico es agregar una salida pero olvidar la actualización que rompe el ciclo.",
          concept: "eleccion-bucle",
          requires: [
            "variables",
            "asignacion",
            "mientras-bucle",
            "comparaciones",
            "condicion-si",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "fill_blank",
          id: "pseudo-bucles-4-e5",
          prompt:
            "Querés mostrar los números del 1 al 4 y sabés cuántas vueltas son. Completá el encabezado:",
          codeTemplate: [
            "INICIO",
            "  ___ i <- 1 HASTA 4 HACER",
            "    ESCRIBIR i",
            "  FIN PARA",
            "FIN"
          ],
          blanks: [{ options: ["PARA", "MIENTRAS", "SI"], correctIndex: 0 }],
          explanation:
            "Como la cantidad de vueltas es conocida, el encabezado correcto es PARA i <- 1 HASTA 4 HACER. El error típico es usar MIENTRAS aunque ya sepas cuántas vueltas necesitás.",
          concept: "eleccion-bucle",
          requires: [
            "variables",
            "asignacion",
            "para-bucle",
            "mientras-bucle",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "pseudo-bucles-5",
      title: "Bucles anidados",
      summary:
        "Un bucle puede ir dentro de otro: por cada vuelta exterior, el bucle interior se ejecuta completo.",
      cards: [
        {
          title: "Un bucle dentro de otro",
          text: "Un bucle puede ir dentro de otro. Por cada vuelta exterior, el interior se ejecuta completo.",
          code: [
            "INICIO",
            "  PARA i <- 1 HASTA 2 HACER",
            "    PARA j <- 1 HASTA 2 HACER",
            "      ESCRIBIR j",
            "    FIN PARA",
            "  FIN PARA",
            "FIN"
          ],
          output: ["1", "2", "1", "2"],
          visual: "nested-loops",
          teaches: [
            "bucle-anidado",
            "para-bucle",
            "asignacion",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          title: "Cada vuelta cuenta",
          text: "El bucle interior arranca de nuevo en cada vuelta del exterior. Con dos vueltas exteriores y tres interiores, el cuerpo interior corre seis veces.",
          visual: "nested-loops",
          teaches: ["bucle-anidado", "para-bucle"]
        },
        {
          title: "Cerrar el de adentro primero",
          text: "Cada bucle necesita su propio cierre: FIN PARA o FIN MIENTRAS. El que abriste último se cierra primero, igual que los paréntesis.",
          visual: "nested-loops",
          teaches: ["bucle-anidado", "estructura-algoritmo"]
        }
      ],
      soundscape: "engine",
      difficulty: 85,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-bucles-5-e1",
          prompt: "Después de los dos bucles anidados, ¿qué valor guarda ultimo?",
          code: [
            "INICIO",
            "  ultimo <- 0",
            "  PARA i <- 1 HASTA 2 HACER",
            "    PARA j <- 1 HASTA 3 HACER",
            "      ultimo <- j",
            "    FIN PARA",
            "  FIN PARA",
            "  ESCRIBIR ultimo",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation:
            "En cada vuelta interior ultimo toma el valor de j, y la última vez j vale 3. El error típico es creer que el bucle interior corre una sola vez o que ultimo queda en 6.",
          concept: "bucle-anidado",
          requires: [
            "variables",
            "asignacion",
            "para-bucle",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-bucles-5-e2",
          prompt:
            "¿Cuántas veces se ejecuta el cuerpo interior cuando un PARA de 1 a 2 contiene otro PARA de 1 a 3?",
          options: ["Dos veces en total", "Cinco veces en total", "Tres veces en total", "Seis veces en total"],
          correctIndex: 3,
          explanation:
            "El interior corre 3 veces por cada una de las 2 vueltas exteriores, así que van 6 ejecuciones. El error típico es sumar 2 + 3 en lugar de multiplicar.",
          concept: "bucle-anidado",
          requires: ["variables", "asignacion", "para-bucle"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-bucles-5-e3",
          prompt: "Completá el cierre que falta en el bucle anidado para mostrar 1 y 2:",
          codeTemplate: [
            "INICIO",
            "  PARA i <- 1 HASTA 2 HACER",
            "    PARA j <- 1 HASTA 1 HACER",
            "      ESCRIBIR i",
            "    FIN PARA",
            "  ___",
            "FIN"
          ],
          blanks: [{ options: ["FIN PARA", "FIN MIENTRAS", "FIN SI"], correctIndex: 0 }],
          explanation:
            "El PARA exterior se cierra con FIN PARA después de cerrar el interior. El error típico es cerrar el exterior con el cierre de otro tipo de bloque.",
          concept: "bucle-anidado",
          requires: [
            "variables",
            "asignacion",
            "para-bucle",
            "mientras-bucle",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-bucles-5-e4",
          prompt:
            "¿Qué imprime el bucle anidado PARA i <- 1 HASTA 2 HACER PARA j <- 1 HASTA 2 HACER ESCRIBIR j FIN PARA FIN PARA?",
          options: [
            "Cuatro líneas: 1, 2, 1, 2",
            "Dos líneas: 1 y después 2",
            "Cuatro líneas: 1, 1, 2, 2",
            "Una línea con 1 2 1 2 juntos"
          ],
          correctIndex: 0,
          explanation:
            "Por cada vuelta exterior, el interior recorre j de 1 a 2 y por eso se ve 1, 2, 1, 2 en cuatro líneas. El error típico es ordenar 1, 1, 2, 2 como si los bucles corrieran al revés.",
          concept: "bucle-anidado",
          requires: [
            "variables",
            "asignacion",
            "para-bucle",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "write_code",
          id: "pseudo-bucles-5-e5",
          prompt: "Leé un número n. Mostrá los números del 1 al n, uno por línea.",
          tests: [
            { inputs: ["4"], output: ["1", "2", "3", "4"] },
            { inputs: ["1"], output: ["1"] },
            { inputs: ["6"], output: ["1", "2", "3", "4", "5", "6"] }
          ],
          solution: [
            "INICIO",
            "  LEER n",
            "  PARA i <- 1 HASTA n HACER",
            "    ESCRIBIR i",
            "  FIN PARA",
            "FIN"
          ],
          explanation: "El bucle va de 1 hasta n, y en cada vuelta muestra por dónde va. El error típico es mostrar n en vez de i y repetir siempre el mismo número.",
          concept: "para-bucle",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion"]
        }
      ]
    }
  ]
};
