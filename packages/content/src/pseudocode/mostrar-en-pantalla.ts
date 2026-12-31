import type { Topic } from "@learn/shared";

/** Mostrar en pantalla */
export const mostrarEnPantalla: Topic = {
  id: "pseudo-mostrar-en-pantalla",
  title: "Mostrar en pantalla",
  description: "Cómo ESCRIBIR muestra textos, números y resultados en la pantalla.",
  lessons: [
    {
      id: "pseudo-mostrar-en-pantalla-1",
      title: "La salida en pantalla",
      summary:
        "ESCRIBIR muestra valores en pantalla: los textos van entre comillas y los números sin comillas.",
      cards: [
        {
          title: "La pantalla es la salida",
          text: "ESCRIBIR es la salida del algoritmo: muestra en pantalla lo que le pedís.",
          code: ["INICIO", "  ESCRIBIR \"Hola mundo\"", "FIN"],
          output: ["Hola mundo"],
          visual: "screen-output",
          teaches: ["salida-pantalla", "escribir-salida", "estructura-algoritmo"]
        },
        {
          title: "Textos con comillas",
          text: "Las comillas marcan dónde empieza y dónde termina un texto, y no se muestran. ESCRIBIR \"Hola\" muestra Hola, sin comillas.",
          visual: "screen-output",
          teaches: ["mostrar-texto"]
        },
        {
          title: "Números sin comillas",
          text: "Un número se escribe sin comillas: ESCRIBIR 7 muestra 7. Si le ponés comillas, se muestra igual pero como texto.",
          visual: "screen-output",
          teaches: ["mostrar-numero"]
        }
      ],
      soundscape: "terminal",
      difficulty: 56,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-mostrar-en-pantalla-1-e1",
          prompt: "¿Qué muestra INICIO, ESCRIBIR \"7\", FIN?",
          options: ["La palabra ESCRIBIR", "\"7\" con comillas", "7 sin comillas", "No muestra nada"],
          correctIndex: 2,
          explanation:
            "Las comillas delimitan el texto pero no se imprimen, así que en pantalla se ve 7. El error típico es creer que las comillas aparecen en la salida.",
          concept: "mostrar-texto",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-mostrar-en-pantalla-1-e2",
          prompt: "¿Qué muestra INICIO, ESCRIBIR 7, FIN?",
          options: ["La palabra ESCRIBIR", "El texto \"7\"", "La palabra Siete", "El número 7"],
          correctIndex: 3,
          explanation:
            "ESCRIBIR 7 muestra el número sin comillas ni adornos. El error típico es agregarle comillas o palabras que el algoritmo no pidió.",
          concept: "mostrar-numero",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-mostrar-en-pantalla-1-e3",
          prompt: "Completá el algoritmo que muestra el texto Hola y después el número 42:",
          codeTemplate: ["INICIO", "  ESCRIBIR ___", "  ESCRIBIR ___", "FIN"],
          blanks: [
            { options: ["\"Hola\"", "Hola", "FIN"], correctIndex: 0 },
            { options: ["42", "24", "ESCRIBIR"], correctIndex: 0 }
          ],
          explanation:
            "El texto va entre comillas y el número sin comillas. El error típico es encerrar el número entre comillas o olvidar las del texto.",
          concept: "mostrar-texto",
          requires: ["estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "pseudo-mostrar-en-pantalla-2",
      title: "Leer la salida",
      summary:
        "Leer la salida es imaginar la pantalla: las comillas no se ven, los valores de una coma salen juntos y cada ESCRIBIR abre una línea.",
      cards: [
        {
          title: "Comillas fuera",
          text: "Al leer la salida, las comillas no aparecen: ESCRIBIR \"Hola\" muestra Hola.",
          code: ["INICIO", "  ESCRIBIR \"Ana\"", "FIN"],
          output: ["Ana"],
          visual: "screen-output",
          teaches: ["lectura-salida", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Varios valores",
          text: "ESCRIBIR puede recibir varios valores separados por coma y los muestra uno tras otro, sin agregar espacios. ESCRIBIR \"Hola \", \"Ana\" muestra Hola Ana.",
          visual: "screen-output",
          teaches: ["lectura-salida"]
        },
        {
          title: "Una línea por ESCRIBIR",
          text: "Cada ESCRIBIR nuevo empieza una línea nueva en la pantalla.",
          code: ["INICIO", "  ESCRIBIR \"Arriba\"", "  ESCRIBIR \"Abajo\"", "FIN"],
          output: ["Arriba", "Abajo"],
          visual: "screen-output",
          teaches: ["lectura-salida"]
        }
      ],
      soundscape: "machine",
      difficulty: 57,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-mostrar-en-pantalla-2-e1",
          prompt: "¿Qué muestra INICIO, ESCRIBIR \"Hola \", \"Ana\", FIN?",
          options: ["Hola Ana", "HolaAna", "Hola, Ana", "Hola \"Ana\""],
          correctIndex: 0,
          explanation:
            "La coma separa los valores y el espacio que ves está dentro del primer texto. El error típico es creer que ESCRIBIR agrega un espacio solo.",
          concept: "lectura-salida",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-mostrar-en-pantalla-2-e2",
          prompt: "¿Qué muestra INICIO, ESCRIBIR \"A\", ESCRIBIR \"B\", FIN?",
          options: [
            "Una línea con AB",
            "Dos líneas: A y B",
            "Una línea con A B",
            "Ninguna línea"
          ],
          correctIndex: 1,
          explanation:
            "Cada ESCRIBIR produce su propia línea, así que se ven dos líneas separadas. El error típico es juntar dos ESCRIBIR como si fueran uno.",
          concept: "lectura-salida",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-mostrar-en-pantalla-2-e3",
          prompt: "Completá el segundo valor para mostrar Hola Ana en una línea:",
          codeTemplate: ["INICIO", "  ESCRIBIR \"Hola \", ___", "FIN"],
          blanks: [{ options: ["ESCRIBIR", "Ana", "\"Ana\""], correctIndex: 2 }],
          explanation:
            "El segundo valor es un texto, así que necesita comillas y se une al primero en la misma línea. El error típico es olvidar las comillas del segundo texto.",
          concept: "lectura-salida",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "predict_output",
          id: "pseudo-mostrar-en-pantalla-2-e4",
          prompt: "¿Qué dos letras se ven juntas en la salida de este algoritmo?",
          code: ["INICIO", "  ESCRIBIR \"A\", \"B\"", "FIN"],
          acceptedOutputs: ["AB"],
          explanation:
            "Los dos textos se muestran uno después del otro en la misma línea, sin espacio extra. El error típico es agregar un espacio que el algoritmo no tiene.",
          concept: "lectura-salida",
          requires: ["estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "pseudo-mostrar-en-pantalla-3",
      title: "Escribir mensajes",
      summary:
        "Para escribir un mensaje se usan comillas en cada texto, números sin comillas y comas entre valores.",
      cards: [
        {
          title: "Texto o número",
          text: "Escribí los textos entre comillas y los números sin comillas.",
          code: ["INICIO", "  ESCRIBIR \"Edad: \", 20", "FIN"],
          output: ["Edad: 20"],
          visual: "screen-output",
          teaches: ["escritura-mensaje", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "La coma separa valores",
          text: "Para mostrar varias partes en una línea separalas con coma: ESCRIBIR \"Nivel \", 3. El espacio o signo que querés ver va dentro del texto.",
          visual: "screen-output",
          teaches: ["escritura-mensaje"]
        },
        {
          title: "Revisá las comillas",
          text: "Si abrís comillas, cerralas antes de la coma o del final de la línea. Una comilla suelta cambia el mensaje o rompe el algoritmo.",
          visual: "screen-output",
          teaches: ["escritura-mensaje"]
        }
      ],
      soundscape: "memory",
      difficulty: 58,
      exercises: [
        {
          kind: "fill_blank",
          id: "pseudo-mostrar-en-pantalla-3-e5",
          prompt: "Completá el texto para mostrar Cod: 7 en una línea:",
          codeTemplate: [
            "INICIO",
            "  ESCRIBIR ___, 7",
            "FIN"
          ],
          blanks: [{ options: ["\"Cod: \"", "Cod: ", "ESCRIBIR"], correctIndex: 0 }],
          explanation:
            "El texto Cod: necesita comillas para separarse del número 7 y mostrar Cod: 7. El error típico es olvidarlas o escribir ESCRIBIR en el lugar del texto.",
          concept: "escritura-mensaje",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-mostrar-en-pantalla-3-e2",
          prompt: "¿Cuál línea escribe correctamente el mensaje Hola?",
          options: [
            "ESCRIBIR \"Hola",
            "ESCRIBIR Hola",
            "ESCRIBIR \"Hola\"",
            "ESCRIBIR Hola\""
          ],
          correctIndex: 2,
          explanation:
            "Un texto necesita sus dos comillas, una al principio y otra al final. El error típico es olvidar cerrar las comillas o no abrirlas.",
          concept: "escritura-mensaje",
          requires: ["escribir-salida"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-mostrar-en-pantalla-3-e3",
          prompt: "Completá el número para mostrar Total: 9 en una línea:",
          codeTemplate: ["INICIO", "  ESCRIBIR \"Total: \", ___", "FIN"],
          blanks: [{ options: ["9", "10", "ESCRIBIR"], correctIndex: 0 }],
          explanation:
            "El número se escribe sin comillas y la coma lo une al texto anterior. El error típico es escribir ESCRIBIR en el lugar del valor o cambiar el número pedido.",
          concept: "escritura-mensaje",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-mostrar-en-pantalla-3-e4",
          prompt: "¿Cuál línea muestra el número 12 sin comillas?",
          options: [
            "ESCRIBIR doce",
            "ESCRIBIR \"12\"",
            "ESCRIBIR \"12",
            "ESCRIBIR 12"
          ],
          correctIndex: 3,
          explanation:
            "El número 12 se escribe tal cual, sin comillas, para que ESCRIBIR lo muestre. El error típico es encerrarlo entre comillas como si fuera texto.",
          concept: "escritura-mensaje",
          requires: ["escribir-salida"]
        }
      ]
    },
    {
      id: "pseudo-mostrar-en-pantalla-4",
      title: "Mostrar resultados",
      summary:
        "Mostrar un resultado es decidir qué tiene que leer la persona, armar la línea con textos y números y revisar que no sobre nada.",
      cards: [
        {
          title: "Un mensaje claro",
          text: "ESCRIBIR se usa para comunicar el resultado, no para adivinar. Pensá primero qué necesita leer la persona.",
          code: ["INICIO", "  ESCRIBIR \"Pago aceptado\"", "FIN"],
          output: ["Pago aceptado"],
          visual: "screen-output",
          teaches: ["uso-salida", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Partes de una línea",
          text: "Una línea puede combinar texto y número con comas: ESCRIBIR \"Precio: \", 50. El resultado se lee como una sola frase.",
          visual: "screen-output",
          teaches: ["uso-salida"]
        },
        {
          title: "Una o varias líneas",
          text: "Si el resultado tiene dos datos, podés mostrarlos juntos con comas o en dos ESCRIBIR. Elegí según cómo quieras que se lea en pantalla.",
          visual: "screen-output",
          teaches: ["uso-salida"]
        }
      ],
      soundscape: "engine",
      difficulty: 59,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-mostrar-en-pantalla-4-e4",
          prompt: "¿Qué frase completa se muestra con este algoritmo?",
          code: ["INICIO", "  ESCRIBIR \"Total: \", 50", "FIN"],
          acceptedOutputs: ["Total: 50"],
          explanation:
            "El texto Total: se une con el número 50 en una sola línea. El error típico es olvidar el espacio final del texto y obtener Total:50.",
          concept: "uso-salida",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-mostrar-en-pantalla-4-e2",
          prompt: "¿Cuál línea muestra exactamente Puntaje: 10?",
          options: [
            "ESCRIBIR \"Puntaje: \", 10",
            "ESCRIBIR \"Puntaje:\", 10",
            "ESCRIBIR \"Puntaje: \", 1",
            "ESCRIBIR \"Puntaje\" 10"
          ],
          correctIndex: 0,
          explanation:
            "El texto Puntaje: lleva un espacio al final para separarse del número 10. El error típico es olvidar ese espacio y mostrar Puntaje:10.",
          concept: "uso-salida",
          requires: ["escribir-salida"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-mostrar-en-pantalla-4-e3",
          prompt: "Completá el valor para mostrar Resultado: listo en una línea:",
          codeTemplate: ["INICIO", "  ESCRIBIR \"Resultado: \", ___", "FIN"],
          blanks: [{ options: ["\"listo\"", "listo", "ESCRIBIR"], correctIndex: 0 }],
          explanation:
            "Listo es un texto, así que va entre comillas y se une al mensaje con la coma. El error típico es escribir la palabra sin comillas y romper el texto.",
          concept: "uso-salida",
          requires: ["estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "pseudo-mostrar-en-pantalla-5",
      title: "Pantalla y algoritmos",
      summary:
        "Esta fase mezcla lo anterior: mostrar en pantalla dentro de un algoritmo completo, con el orden y los valores correctos.",
      cards: [
        {
          title: "Salida y pasos juntos",
          text: "Un algoritmo completo no solo muestra algo: también tiene que abrir, mostrar en orden y cerrar.",
          code: ["INICIO", "  ESCRIBIR \"Uno\"", "  ESCRIBIR \"Dos\"", "FIN"],
          output: ["Uno", "Dos"],
          visual: "screen-output",
          teaches: ["repaso-pantalla", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Leer antes de escribir",
          text: "Antes de escribir una salida, leé el problema y decidí qué texto o número tiene que ver la persona. Después elegí comas, comillas y espacios.",
          visual: "algorithm-steps",
          teaches: ["repaso-pantalla"]
        },
        {
          title: "Una o varias líneas",
          text: "Si querés mostrar dos datos en una misma línea, usá comas; si querés dos líneas, usá dos ESCRIBIR. Revisá qué formato pide el enunciado.",
          visual: "screen-output",
          teaches: ["repaso-pantalla"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 60,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-mostrar-en-pantalla-5-e1",
          prompt: "¿Qué está mal en INICIO, ESCRIBIR \"Hola\" \"Ana\", FIN?",
          options: [
            "Falta INICIO al principio del algoritmo",
            "Falta la coma entre los dos textos",
            "Sobra FIN al final del algoritmo",
            "Está perfecto tal cual está"
          ],
          correctIndex: 1,
          explanation:
            "Dos valores de ESCRIBIR van separados por coma; sin ella la línea está mal escrita. El error típico es olvidar la coma entre textos.",
          concept: "repaso-pantalla",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-mostrar-en-pantalla-5-e5",
          prompt: "Completá el valor del medio para mostrar Hola-Ana en una línea:",
          codeTemplate: ["INICIO", "  ESCRIBIR \"Hola\", ___, \"Ana\"", "FIN"],
          blanks: [{ options: ["\"-\"", "\" \"", "ESCRIBIR"], correctIndex: 0 }],
          explanation:
            "Un texto con guion separa las dos partes en la salida sin espacio; el espacio daría Hola Ana. El error típico es olvidar el guion dentro de las comillas.",
          concept: "repaso-pantalla",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "predict_output",
          id: "pseudo-mostrar-en-pantalla-5-e6",
          prompt: "¿Qué código aparece en la pantalla con este algoritmo?",
          code: ["INICIO", "  ESCRIBIR \"Cod\", \"-\", 7", "FIN"],
          acceptedOutputs: ["Cod-7"],
          explanation:
            "Los tres valores se muestran seguidos, sin espacio extra, y el guion está en el segundo texto. El error típico es agregar espacios que el algoritmo no pide.",
          concept: "repaso-pantalla",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-mostrar-en-pantalla-5-e4",
          prompt: "¿Cuál de estos algoritmos muestra el texto Fin?",
          options: [
            "INICIO, FIN, ESCRIBIR \"Fin\"",
            "INICIO, ESCRIBIR Fin, FIN",
            "INICIO, ESCRIBIR \"Fin\", FIN",
            "INICIO, ESCRIBIR \"Fin\""
          ],
          correctIndex: 2,
          explanation:
            "El algoritmo abre con INICIO, muestra el texto entre comillas y cierra con FIN. El error típico es poner FIN antes de la salida o no cerrar las comillas.",
          concept: "repaso-pantalla",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "write_code",
          id: "pseudo-mostrar-en-pantalla-5-e7",
          prompt: "Escribí un programa que muestre el texto Turno y, en la línea de abajo, el número 25.",
          tests: [
            { inputs: [], output: ["Turno", "25"] }
          ],
          solution: [
            "INICIO",
            "  ESCRIBIR \"Turno\"",
            "  ESCRIBIR 25",
            "FIN"
          ],
          explanation: "El texto va entre comillas y el número va solo. El error típico es escribir Turno sin comillas: el programa lo toma como una variable.",
          concept: "escribir-salida",
          requires: ["estructura-algoritmo"]
        }
      ]
    }
  ]
};
