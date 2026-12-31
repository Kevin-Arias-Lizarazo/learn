import type { Topic } from "@learn/shared";

/** Contar pasos y crecimiento */
export const pasosCrecimiento: Topic = {
  id: "algo-pasos",
  title: "Contar pasos y crecimiento",
  description:
    "Contar comparaciones y pasos, distinguir mejor y peor caso y entender el crecimiento constante, logarítmico, lineal y cuadrático antes de la notación O.",
  lessons: [
    {
      id: "algo-pasos-1",
      title: "Qué es contar pasos",
      summary:
        "Contar pasos es sumar uno por cada operación principal o cada comparación que se hace, para comparar algoritmos sin mirar el reloj.",
      cards: [
        {
          title: "Un contador de pasos",
          text: "Contar pasos es sumar uno por cada operación principal que el programa hace. Un contador de pasos empieza en 0 y sube mientras el programa corre, así comparás algoritmos sin mirar el reloj.",
          visual: "step-counter",
          teaches: ["contar-pasos", "variables"]
        },
        {
          title: "Contar comparaciones",
          text: "Contar comparaciones suma uno cada vez que se compara un valor de la lista; la condición del bucle no se cuenta. Así medís el trabajo sin usar segundos.",
          visual: "step-counter",
          teaches: ["contar-comparaciones", "contar-pasos"]
        },
        {
          title: "Ejemplo",
          text: "El contador sube una vez por cada comparación con 5, y solo se muestra el valor que la cumple. Mirá las dos salidas.",
          code: [
            "INICIO",
            "  numeros <- [3, 8]",
            "  comparaciones <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    comparaciones <- comparaciones + 1",
            "    SI numeros[i] > 5 ENTONCES",
            "      ESCRIBIR numeros[i]",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR comparaciones",
            "FIN"
          ],
          output: ["8", "2"],
          visual: "step-counter",
          teaches: ["contar-pasos"]
        }
      ],
      soundscape: "orbit",
      difficulty: 136,
      exercises: [
        {
          kind: "mc",
          id: "algo-pasos-1-e1",
          prompt: "¿Qué hace un contador de pasos en un programa?",
          options: ["Cuenta cuántas variables distintas hay", "Suma uno por cada operación principal", "Mide cuántos segundos tarda el programa", "Guarda el valor más grande de la lista"],
          correctIndex: 1,
          explanation:
            "El contador de pasos registra cuántas operaciones o comparaciones se ejecutan mientras corre el programa. El error típico es confundir pasos con segundos o con el valor máximo.",
          concept: "contar-pasos",
          requires: ["variables"]
        },
        {
          kind: "predict_output",
          id: "algo-pasos-1-e2",
          prompt: "¿Cuántos pasos guarda el contador al recorrer los tres valores?",
          code: [
            "INICIO",
            "  numeros <- [4, 7, 9]",
            "  pasos <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    pasos <- pasos + 1",
            "  FIN PARA",
            "  ESCRIBIR pasos",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation:
            "El cuerpo del PARA se ejecuta una vez por cada uno de los tres valores y suma uno cada vez. El error típico es contar también la inicialización o restar una vuelta.",
          concept: "contar-pasos",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "longitud-lista",
            "para-bucle",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "algo-pasos-1-e3",
          prompt: "Completá la salida que cuenta los números pares:",
          codeTemplate: [
            "INICIO",
            "  numeros <- [2, 5, 4]",
            "  pares <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    SI numeros[i] MOD 2 == 0 ENTONCES",
            "      pares <- pares + 1",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR ___",
            "FIN"
          ],
          blanks: [{ options: ["pares", "i + 1", "numeros"], correctIndex: 0 }],
          explanation:
            "El contador pares junta cuántos valores cumplen la condición de ser pares. El error típico es mostrar la lista entera o el contador del bucle en lugar del total.",
          concept: "contar-pasos",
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
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-pasos-2",
      title: "Leer mejor y peor caso",
      summary:
        "El mejor caso usa la entrada que menos trabajo pide y el peor caso la que más pide; siempre hay que decir qué caso y qué entrada se está comparando.",
      cards: [
        {
          title: "Mejor y peor caso",
          text: "El mejor caso es la entrada que hace menos trabajo y el peor caso la que hace más. Para comparar algoritmos hay que decir de qué caso se habla.",
          visual: "step-counter",
          teaches: ["caso-mejor", "caso-peor", "contar-pasos"]
        },
        {
          title: "Cómo encontrar cada caso",
          text: "Para contar el peor caso, mirá la entrada que obliga a recorrer todo, como buscar un valor que no está. Para el mejor, la que lo encuentra enseguida, en la posición 1.",
          visual: "step-counter",
          teaches: ["caso-mejor", "caso-peor"]
        },
        {
          title: "Ejemplo",
          text: "El máximo arranca con el primer valor y solo cambia si aparece uno mayor; mirá qué número muestra.",
          code: [
            "INICIO",
            "  numeros <- [4, 9]",
            "  mayor <- numeros[1]",
            "  i <- 2",
            "  MIENTRAS i <= LONGITUD(numeros) HACER",
            "    SI numeros[i] > mayor ENTONCES",
            "      mayor <- numeros[i]",
            "    FIN SI",
            "    i <- i + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR mayor",
            "FIN"
          ],
          output: ["9"],
          visual: "step-counter",
          teaches: ["caso-mejor", "caso-peor", "contar-comparaciones"]
        },
        {
          title: "Cuánto crece el peor caso",
          text: "Con 5 valores el máximo hace 4 comparaciones; con 2 haría 1. Siempre compara un valor menos que la cantidad de elementos.",
          code: [
            "INICIO",
            "  numeros <- [4, 9, 3, 7, 2]",
            "  mayor <- numeros[1]",
            "  comparaciones <- 0",
            "  PARA i <- 2 HASTA LONGITUD(numeros) HACER",
            "    comparaciones <- comparaciones + 1",
            "    SI numeros[i] > mayor ENTONCES",
            "      mayor <- numeros[i]",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR mayor",
            "  ESCRIBIR comparaciones",
            "FIN"
          ],
          output: ["9", "4"],
          visual: "step-counter",
          teaches: ["caso-peor", "contar-comparaciones"]
        }
      ],
      soundscape: "memory",
      difficulty: 137,
      exercises: [
        {
          kind: "mc",
          id: "algo-pasos-2-e1",
          prompt: "En una búsqueda lineal sobre una lista de 5 valores, ¿cuál es el peor caso?",
          options: ["Que la lista esté ordenada de menor a mayor", "Que la lista tenga solo números pares", "Que el valor buscado esté al final o no esté", "Que el valor buscado esté en la primera posición"],
          correctIndex: 2,
          explanation:
            "El peor caso obliga a revisar todas las posiciones, como cuando el valor está al final o falta. El error típico es llamar peor caso a que la lista esté ordenada.",
          concept: "caso-peor",
          requires: ["busqueda-lineal", "caso-mejor"]
        },
        {
          kind: "mc",
          id: "algo-pasos-2-e2",
          prompt: "¿Por qué no alcanza decir que un algoritmo tarda mucho sin aclarar el caso?",
          options: ["Porque el tiempo se mide en segundos y no en pasos", "Porque los algoritmos más cortos siempre tardan menos", "Porque la máquina donde corre cambia el número de pasos", "Porque el trabajo cambia según la entrada que recibe"],
          correctIndex: 3,
          explanation:
            "La misma búsqueda hace poco trabajo si encuentra el valor al principio y mucho si debe revisar todo. El error típico es hablar de tiempo sin decir qué entrada se prueba.",
          concept: "caso-mejor",
          requires: ["caso-peor", "contar-pasos"]
        },
        {
          kind: "predict_output",
          id: "algo-pasos-2-e3",
          prompt: "¿Cuántas comparaciones guarda el contador al buscar el mayor?",
          code: [
            "INICIO",
            "  numeros <- [2, 6, 4]",
            "  mayor <- numeros[1]",
            "  comparaciones <- 0",
            "  PARA i <- 2 HASTA LONGITUD(numeros) HACER",
            "    comparaciones <- comparaciones + 1",
            "    SI numeros[i] > mayor ENTONCES",
            "      mayor <- numeros[i]",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR comparaciones",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation:
            "El recorrido compara las posiciones 2 y 3 con el mayor guardado, así que son 2 comparaciones. El error típico es contar las tres posiciones de la lista en lugar de las comparaciones.",
          concept: "contar-comparaciones",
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
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-pasos-3",
      title: "Cómo crecen los pasos",
      summary:
        "Al crecer la cantidad de datos n, los pasos pueden crecer de forma constante, logarítmica, lineal o cuadrática.",
      cards: [
        {
          title: "Cuatro formas de crecer",
          text: "En los mismos ejes, las curvas muestran cómo crecen los pasos al crecer n: constante (igual), logarítmico (muy despacio), lineal (proporcional) y cuadrático (como n por n).",
          visual: "growth-curves",
          teaches: ["crecimiento-constante", "crecimiento-logaritmico", "crecimiento-lineal", "crecimiento-cuadratico"]
        },
        {
          title: "Ejemplos de cada crecimiento",
          text: "Revisar siempre el primero es constante; partir a la mitad es logarítmico; recorrer la lista es lineal; comparar todos los pares es cuadrático. n es la cantidad de datos.",
          visual: "growth-curves",
          teaches: ["crecimiento-constante", "crecimiento-logaritmico", "crecimiento-lineal", "crecimiento-cuadratico"]
        },
        {
          title: "Ejemplo",
          text: "El contador sube una vez por cada vuelta del bucle. Para 4 datos muestra 4 y crece de forma lineal.",
          code: [
            "INICIO",
            "  n <- 4",
            "  pasos <- 0",
            "  PARA i <- 1 HASTA n HACER",
            "    pasos <- pasos + 1",
            "  FIN PARA",
            "  ESCRIBIR pasos",
            "FIN"
          ],
          output: ["4"],
          visual: "growth-curves",
          teaches: ["crecimiento-lineal", "contar-pasos"]
        }
      ],
      soundscape: "terminal",
      difficulty: 138,
      exercises: [
        {
          kind: "mc",
          id: "algo-pasos-3-e1",
          prompt:
            "Un algoritmo revisa siempre el primer valor de una lista sin importar su largo. ¿Cómo crecen sus pasos al crecer n?",
          options: ["Constante, porque hace siempre lo mismo", "Lineal, porque crece con la lista", "Cuadrático, porque multiplica cada par", "Logarítmico, porque parte la lista en dos"],
          correctIndex: 0,
          explanation:
            "Si el trabajo no cambia al crecer n, el crecimiento es constante. El error típico es confundir revisar un solo valor con recorrer toda la lista.",
          concept: "crecimiento-constante",
          requires: ["crecimiento-lineal", "crecimiento-logaritmico", "crecimiento-cuadratico"]
        },
        {
          kind: "mc",
          id: "algo-pasos-3-e2",
          prompt:
            "Recorrer una lista de n valores comparando cada uno hace que los pasos crezcan de forma:",
          options: ["Logarítmica, partiendo en mitades", "Lineal, proporcional a n", "Constante, siempre iguales", "Cuadrática, como n por n"],
          correctIndex: 1,
          explanation:
            "Si duplicás la lista, el recorrido hace cerca del doble de trabajo, así que crece de forma lineal. El error típico es confundir una lista recorrida con pares anidados.",
          concept: "crecimiento-lineal",
          requires: ["crecimiento-constante", "crecimiento-logaritmico", "crecimiento-cuadratico"]
        },
        {
          kind: "mc",
          id: "algo-pasos-3-e3",
          prompt:
            "Comparar todos los pares de una lista de n valores hace que el trabajo crezca de forma:",
          options: ["Constante, sin cambiar con n", "Logarítmica, como mitades", "Cuadrática, como n por n", "Lineal, como n"],
          correctIndex: 2,
          explanation:
            "Comparar cada valor con todos los demás multiplica el trabajo de n por n. El error típico es creer que dos bucles anidados crecen igual que uno solo.",
          concept: "crecimiento-cuadratico",
          requires: ["crecimiento-constante", "crecimiento-logaritmico", "crecimiento-lineal"]
        }
      ]
    },
    {
      id: "algo-pasos-4",
      title: "La notación O",
      summary:
        "La notación O describe cómo crecen los pasos cuando n se hace grande; no mide segundos ni depende de la máquina.",
      cards: [
        {
          title: "O describe el crecimiento",
          text: "La notación O(...) describe cómo crecen los pasos cuando n se hace grande. Se lee como una curva de crecimiento, no como una cantidad de segundos.",
          visual: "growth-curves",
          teaches: ["notacion-o"]
        },
        {
          title: "Las cuatro O",
          text: "O(1) es constante, O(log n) logarítmico, O(n) lineal y O(n²) cuadrático, que se lee n por n. Cada una corresponde a una curva distinta de los mismos ejes.",
          visual: "growth-curves",
          teaches: ["notacion-o", "crecimiento-constante", "crecimiento-logaritmico", "crecimiento-lineal", "crecimiento-cuadratico"]
        },
        {
          title: "No son segundos",
          text: "Que un algoritmo sea O(n) no dice cuántos segundos tarda en tu máquina: dice cómo crece su trabajo al crecer la entrada. Dos máquinas pueden tardar distinto con el mismo O(n).",
          visual: "growth-curves",
          teaches: ["notacion-o"]
        },
        {
          title: "Ejemplo",
          text: "El bucle hace tres vueltas y el contador termina en 3. Así se ve un crecimiento lineal.",
          code: [
            "INICIO",
            "  n <- 3",
            "  cont <- 0",
            "  PARA i <- 1 HASTA n HACER",
            "    cont <- cont + 1",
            "  FIN PARA",
            "  ESCRIBIR cont",
            "FIN"
          ],
          output: ["3"],
          visual: "growth-curves",
          teaches: ["notacion-o"]
        }
      ],
      soundscape: "network",
      difficulty: 139,
      exercises: [
        {
          kind: "mc",
          id: "algo-pasos-4-e1",
          prompt:
            "¿Cuál es el crecimiento de una búsqueda binaria sobre una lista ordenada de n valores?",
          options: ["O(n), porque recorre toda la lista", "O(n²), porque compara todos los pares", "O(1), porque siempre mira un solo valor", "O(log n), porque parte la lista en mitades"],
          correctIndex: 3,
          explanation:
            "Cada paso de la búsqueda binaria descarta una mitad, así que el trabajo crece de forma logarítmica. El error típico es confundirla con recorrer la lista entera.",
          concept: "notacion-o",
          requires: [
            "busqueda-binaria",
            "lista-ordenada",
            "crecimiento-logaritmico",
            "crecimiento-lineal",
            "crecimiento-cuadratico",
            "crecimiento-constante"
          ]
        },
        {
          kind: "mc",
          id: "algo-pasos-4-e2",
          prompt:
            "Un algoritmo hace siempre la misma cantidad de comparaciones sin importar el tamaño de la lista. ¿Cómo se escribe su crecimiento?",
          options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
          correctIndex: 0,
          explanation:
            "Hacer siempre la misma cantidad de trabajo no crece con n, así que se escribe O(1). El error típico es responder O(n) solo porque la cantidad de comparaciones suena a tamaño de lista.",
          concept: "notacion-o",
          requires: ["crecimiento-constante"]
        },
        {
          kind: "predict_output",
          id: "algo-pasos-4-e3",
          prompt: "¿Qué número muestra el algoritmo al comparar todos los pares?",
          code: [
            "INICIO",
            "  numeros <- [2, 5]",
            "  cont <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    PARA j <- 1 HASTA LONGITUD(numeros) HACER",
            "      SI numeros[i] > numeros[j] ENTONCES",
            "        cont <- cont + 1",
            "      FIN SI",
            "    FIN PARA",
            "  FIN PARA",
            "  ESCRIBIR cont",
            "FIN"
          ],
          acceptedOutputs: ["1"],
          explanation:
            "Con la lista de dos valores el algoritmo hace 4 comparaciones, pero solo una resulta verdadera. El error típico es contar todas las comparaciones en lugar de las que cumplen la condición.",
          concept: "crecimiento-cuadratico",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "bucle-anidado",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "algo-pasos-5",
      title: "Pasos y casos juntos",
      summary:
        "Repaso de conteo de pasos, mejor y peor caso y crecimiento, uniendo búsqueda, listas y supuestos.",
      cards: [
        {
          title: "Repaso de crecimiento",
          text: "Contar comparaciones ayuda a comparar algoritmos: búsqueda lineal crece como O(n) en el peor caso y búsqueda binaria como O(log n) en listas ordenadas. Decir el supuesto importa.",
          visual: "growth-curves",
          teaches: ["repaso-pasos", "notacion-o"]
        },
        {
          title: "Mejor y peor caso",
          text: "El mismo algoritmo tiene mejor y peor caso: la búsqueda binaria hace una comparación si el valor está en el medio y O(log n) comparaciones en el peor; la búsqueda uno por uno depende de dónde esté.",
          visual: "growth-curves",
          teaches: ["repaso-pasos", "caso-mejor", "caso-peor"]
        },
        {
          title: "Ejemplo",
          text: "El recorrido revisa cada valor y cuenta cuántos superan 3. Mirá la salida y fijate que hizo 2 comparaciones.",
          code: [
            "INICIO",
            "  numeros <- [2, 4]",
            "  cont <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    SI numeros[i] > 3 ENTONCES",
            "      cont <- cont + 1",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR cont",
            "FIN"
          ],
          output: ["1"],
          visual: "step-counter",
          teaches: ["repaso-pasos", "contar-comparaciones"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 140,
      exercises: [
        {
          kind: "mc",
          id: "algo-pasos-5-e1",
          prompt:
            "Una búsqueda binaria en una lista ordenada de n valores, ¿cómo crece en el peor caso?",
          options: ["O(1), porque no depende de n", "O(log n), porque cada paso parte en mitades", "O(n), porque revisa todas las posiciones", "O(n²), porque compara todos los pares"],
          correctIndex: 1,
          explanation:
            "En cada vuelta se descarta una mitad, así que el número de pasos crece de forma logarítmica. El error típico es confundirla con la búsqueda lineal que recorre toda la lista.",
          concept: "repaso-pasos",
          requires: [
            "notacion-o",
            "busqueda-binaria",
            "crecimiento-logaritmico",
            "caso-peor"
          ]
        },
        {
          kind: "mc",
          id: "algo-pasos-5-e2",
          prompt: "En una búsqueda lineal con corte, ¿cuál es el mejor caso?",
          options: ["Que el valor no esté en ninguna posición", "Que la lista esté ordenada de mayor a menor", "Que el valor buscado esté en la primera posición", "Que el valor buscado esté en la última posición"],
          correctIndex: 2,
          explanation:
            "Si el valor está en la primera posición, la búsqueda con corte lo encuentra enseguida y deja de revisar. El error típico es llamar mejor caso a que el valor falte o esté al final.",
          concept: "caso-mejor",
          requires: ["busqueda-con-corte", "caso-peor"]
        },
        {
          kind: "predict_output",
          id: "algo-pasos-5-e3",
          prompt:
            "¿Cuántas comparaciones guarda el contador al comparar cada par vecino?",
          code: [
            "INICIO",
            "  numeros <- [4, 1, 6, 2]",
            "  comparaciones <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) - 1 HACER",
            "    comparaciones <- comparaciones + 1",
            "    SI numeros[i] > numeros[i + 1] ENTONCES",
            "      ultimo <- numeros[i]",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR comparaciones",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation:
            "El recorrido revisa los tres pares vecinos y cuenta una comparación por cada uno. El error típico es contar los cuatro valores de la lista entera.",
          concept: "repaso-pasos",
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
            "expresiones-aritmeticas",
            "escribir-salida"
          ]
        },
        {
          kind: "write_code",
          id: "algo-pasos-5-e4",
          prompt: "Leé n. Mostrá cuántas vueltas en total dan dos bucles, uno adentro del otro, si cada uno va de 1 a n. Contalas con una variable.",
          mustUse: ["PARA"],
          tests: [
            { inputs: ["3"], output: ["9"] },
            { inputs: ["1"], output: ["1"] },
            { inputs: ["5"], output: ["25"] }
          ],
          solution: [
            "INICIO",
            "  LEER n",
            "  pasos <- 0",
            "  PARA i <- 1 HASTA n HACER",
            "    PARA j <- 1 HASTA n HACER",
            "      pasos <- pasos + 1",
            "    FIN PARA",
            "  FIN PARA",
            "  ESCRIBIR pasos",
            "FIN"
          ],
          explanation: "El de adentro da n vueltas por cada una del de afuera: n por n. El error típico es contar afuera del bucle interno y mostrar n.",
          concept: "contar-pasos",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "para-bucle", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
