import type { Topic } from "@learn/shared";

/** Condicionales */
export const condicionales: Topic = {
  id: "pseudo-condicionales",
  title: "Condicionales",
  description: "Decisiones con SI, SI NO, FIN SI y el operador MOD dentro de una condición.",
  lessons: [
    {
      id: "s1-l3",
      title: "Decisiones: SI y SI NO",
      summary:
        "Con SI <condición> ENTONCES ... SI NO ... FIN SI el algoritmo elige un camino. La condición se evalúa una vez: si es verdadera corre el bloque del SI; si es falsa corre el del SI NO.",
      cards: [
        {
          title: "Elegir un camino",
          text: "La estructura SI <condición> ENTONCES ejecuta un bloque solo si la condición es verdadera. Si la condición es falsa, ese bloque se saltea. FIN SI marca dónde termina la decisión.",
          visual: "condition-branch",
          teaches: ["condicion-si"]
        },
        {
          title: "Dos caminos: SI NO",
          text: "SI NO agrega un camino para cuando la condición es falsa. Se ejecuta el bloque del SI o se ejecuta el bloque del SI NO, nunca los dos. Después se sigue con el resto del algoritmo.",
          visual: "condition-branch",
          teaches: ["condicion-si"]
        },
        {
          title: "Condición primero",
          text: "La condición se evalúa una sola vez. Ejemplo completo: INICIO, LEER edad, SI edad >= 18 ENTONCES ESCRIBIR \"Sí\", SI NO ESCRIBIR \"No\", FIN SI, FIN.",
          visual: "true-false",
          teaches: ["condicion-si", "comparaciones"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 76,
      exercises: [
        {
          kind: "mc",
          id: "s1-l3-e1",
          prompt:
            "Con edad <- 20, ¿qué bloque se ejecuta en SI edad >= 18 ... SI NO ... FIN SI?",
          options: [
            "El bloque que está después del SI",
            "El bloque que está después del SI NO",
            "Los dos bloques se ejecutan siempre",
            "Ninguno de los dos bloques se ejecuta"
          ],
          correctIndex: 0,
          explanation:
            "20 >= 18 es verdadero, así que se ejecuta el bloque del SI y se saltea el SI NO. El error típico es creer que los dos bloques se ejecutan.",
          concept: "condicion-si",
          requires: ["variables", "asignacion", "comparaciones", "estructura-algoritmo"]
        },
        {
          kind: "fill_blank",
          id: "s1-l3-e3",
          prompt:
            "Si la persona escribe \"20\", completá el control de acceso por edad:",
          codeTemplate: [
            "INICIO",
            "  LEER edad",
            "  ___ edad >= 18 ENTONCES",
            "    ESCRIBIR \"Ingresá\"",
            "  SI NO",
            "    ESCRIBIR \"No podés entrar\"",
            "  FIN SI",
            "FIN"
          ],
          blanks: [{ options: ["ESCRIBIR", "SI", "FIN SI"], correctIndex: 1 }],
          explanation:
            "La estructura condicional de este pseudocódigo se escribe SI <condición> ENTONCES. El error típico es completar con ESCRIBIR o saltear la palabra SI.",
          concept: "condicion-si",
          requires: [
            "variables",
            "leer-entrada",
            "comparaciones",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "order_steps",
          id: "s1-l3-e5",
          prompt:
            "Si la persona escribe \"-3\", ordená la decisión que muestra si un número es positivo:",
          steps: [
            "INICIO",
            "LEER n",
            "SI n > 0 ENTONCES",
            "ESCRIBIR \"positivo\"",
            "SI NO",
            "ESCRIBIR \"no positivo\"",
            "FIN SI",
            "FIN"
          ],
          explanation:
            "Primero se lee el número, después se evalúa la condición y según el resultado se muestra un mensaje u otro. El error típico es dejar el SI NO fuera de lugar o cerrar antes de tiempo.",
          concept: "condicion-si",
          requires: [
            "variables",
            "leer-entrada",
            "comparaciones",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "mc",
          id: "s1-l3-e6",
          prompt: "Con edad <- 15, ¿qué bloque se ejecuta en SI edad >= 18 ENTONCES ... SI NO ... FIN SI?",
          options: [
            "El bloque que está después del SI",
            "El bloque que está después del SI NO",
            "Los dos bloques se ejecutan siempre",
            "Ninguno de los dos bloques se ejecuta"
          ],
          correctIndex: 1,
          explanation:
            "15 >= 18 es falso, así que corre el bloque del SI NO. El error típico es seguir el primer camino aunque la condición sea falsa.",
          concept: "condicion-si",
          requires: ["variables", "asignacion", "comparaciones", "estructura-algoritmo"]
        }
      ]
    },
    {
      id: "pseudo-condicionales-2",
      title: "Leer decisiones",
      summary:
        "Leer una decisión es evaluar la condición con los valores actuales y seguir solo el camino que corresponde.",
      cards: [
        {
          title: "Evaluar y elegir",
          text: "Para leer un SI, calculá la condición con los valores actuales y seguí solo el camino que corresponde. Ejemplo completo: INICIO, n <- 4, SI n > 0 ENTONCES ESCRIBIR \"positivo\" SI NO ESCRIBIR \"negativo\" FIN SI, FIN.",
          visual: "condition-branch",
          teaches: [
            "lectura-condicional",
            "condicion-si",
            "estructura-algoritmo",
            "comparaciones",
            "asignacion",
            "escribir-salida"
          ]
        },
        {
          title: "Solo un camino",
          text: "En un SI con SI NO se ejecuta el bloque del SI o el del SI NO, nunca los dos. El resto del algoritmo sigue después de FIN SI.",
          visual: "condition-branch",
          teaches: ["lectura-condicional"]
        },
        {
          title: "Condición falsa",
          text: "Si la condición es falsa y no hay SI NO, el bloque del SI se saltea y el programa continúa después de FIN SI. Ejemplo: SI 3 > 8 ENTONCES ESCRIBIR \"no\" FIN SI no muestra nada.",
          visual: "condition-branch",
          teaches: ["lectura-condicional", "condicion-si", "estructura-algoritmo"]
        }
      ],
      soundscape: "terminal",
      difficulty: 77,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-condicionales-2-e1",
          prompt: "Con n = 5, ¿qué palabra elige la decisión?",
          code: [
            "INICIO",
            "  n <- 5",
            "  SI n > 3 ENTONCES",
            "    ESCRIBIR \"mayor\"",
            "  SI NO",
            "    ESCRIBIR \"menor\"",
            "  FIN SI",
            "FIN"
          ],
          acceptedOutputs: ["mayor"],
          explanation:
            "Como 5 > 3 es verdadero, se ejecuta el bloque del SI y se muestra mayor. El error típico es ejecutar también el bloque del SI NO.",
          concept: "lectura-condicional",
          requires: [
            "variables",
            "asignacion",
            "comparaciones",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-condicionales-2-e2",
          prompt:
            "Con n <- 2 y el SI n > 4 ENTONCES ESCRIBIR \"sí\" SI NO ESCRIBIR \"no\" FIN SI, ¿qué se muestra?",
          options: [
            "Se muestran las dos palabras",
            "Se muestra la palabra sí",
            "Se muestra la palabra no",
            "No se muestra ninguna palabra"
          ],
          correctIndex: 2,
          explanation:
            "2 > 4 es falso, así que se ejecuta el bloque del SI NO y se muestra no. El error típico es mirar solo la primera palabra del mensaje sin evaluar la condición.",
          concept: "lectura-condicional",
          requires: [
            "variables",
            "asignacion",
            "comparaciones",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-condicionales-2-e3",
          prompt: "¿Cuándo se ejecuta el bloque de un SI sin SI NO?",
          options: [
            "Nunca se ejecuta ese bloque",
            "Siempre, sea verdadera o falsa",
            "Solo si la condición es falsa",
            "Solo si la condición es verdadera"
          ],
          correctIndex: 3,
          explanation:
            "Sin SI NO, el bloque del SI corre únicamente cuando la condición resulta verdadera. El error típico es pensar que el bloque corre de todos modos.",
          concept: "lectura-condicional",
          requires: ["condicion-si"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-condicionales-2-e4",
          prompt:
            "Si la persona escribe \"12\", completá la decisión que muestra si es mayor de edad:",
          codeTemplate: [
            "INICIO",
            "  LEER edad",
            "  SI edad >= 18 ENTONCES",
            "    ESCRIBIR \"Mayor\"",
            "  ___",
            "    ESCRIBIR \"Menor\"",
            "  FIN SI",
            "FIN"
          ],
          blanks: [{ options: ["ENTONCES", "FIN SI", "SI NO"], correctIndex: 2 }],
          explanation:
            "La rama falsa empieza con SI NO antes de su bloque. El error típico es escribir FIN SI en ese lugar y cerrar la decisión antes de mostrar Menor.",
          concept: "lectura-condicional",
          requires: [
            "variables",
            "leer-entrada",
            "comparaciones",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "pseudo-condicionales-3",
      title: "Escribir decisiones",
      summary:
        "Para escribir una decisión van la condición, ENTONCES, el bloque indentado, el SI NO opcional y el FIN SI que cierra.",
      cards: [
        {
          title: "La forma del SI",
          text: "Un SI se escribe con la condición, ENTONCES, los pasos indentados y al final FIN SI. Ejemplo completo: INICIO, SI 2 > 1 ENTONCES ESCRIBIR \"Sí\" FIN SI, FIN.",
          visual: "condition-branch",
          teaches: [
            "escritura-condicional",
            "condicion-si",
            "estructura-algoritmo",
            "comparaciones",
            "escribir-salida"
          ]
        },
        {
          title: "Agregar SI NO",
          text: "Si querés otro camino para cuando la condición es falsa, agregá SI NO antes del bloque alternativo. Cerrá siempre con FIN SI después de los dos bloques.",
          visual: "condition-branch",
          teaches: ["escritura-condicional"]
        },
        {
          title: "Indentar para leer",
          text: "Indentá los bloques del SI y del SI NO para ver qué pasos quedan adentro de cada camino. Un paso mal indentado o fuera de lugar cambia la decisión.",
          visual: "condition-branch",
          teaches: ["escritura-condicional"]
        }
      ],
      soundscape: "machine",
      difficulty: 78,
      exercises: [
        {
          kind: "fill_blank",
          id: "pseudo-condicionales-3-e1",
          prompt:
            "Si la persona escribe \"7\", completá la decisión que muestra si el número es mayor que 5:",
          codeTemplate: [
            "INICIO",
            "  LEER n",
            "  ___ n > 5 ENTONCES",
            "    ESCRIBIR \"Mayor\"",
            "  SI NO",
            "    ESCRIBIR \"No es mayor\"",
            "  FIN SI",
            "FIN"
          ],
          blanks: [{ options: ["SI", "FIN SI", "ESCRIBIR"], correctIndex: 0 }],
          explanation:
            "Toda decisión arranca con SI seguido de la condición y ENTONCES. El error típico es poner FIN SI al principio o confundir la palabra que inicia la decisión.",
          concept: "escritura-condicional",
          requires: [
            "variables",
            "leer-entrada",
            "comparaciones",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "order_steps",
          id: "pseudo-condicionales-3-e2",
          prompt: "Ordená la decisión que compara 2 con 4 y al final muestra Fin:",
          steps: [
            "INICIO",
            "SI 2 > 4 ENTONCES",
            "ESCRIBIR \"Sí\"",
            "FIN SI",
            "ESCRIBIR \"Fin\"",
            "FIN"
          ],
          explanation:
            "Como 2 > 4 es falso, el bloque del SI se saltea y luego se muestra Fin. El error típico es cerrar el SI antes de su bloque o sacar la salida del lugar que le toca.",
          concept: "escritura-condicional",
          requires: [
            "estructura-algoritmo",
            "condicion-si",
            "comparaciones",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-condicionales-3-e3",
          prompt: "¿Dónde va FIN SI en una decisión con SI NO?",
          options: [
            "Después del bloque del SI NO",
            "Antes del bloque del SI NO",
            "Antes de la palabra ENTONCES",
            "Al principio, antes del mismo SI"
          ],
          correctIndex: 0,
          explanation:
            "FIN SI cierra toda la decisión, así que va después de los dos caminos posibles. El error típico es ponerlo entre el SI y el SI NO.",
          concept: "escritura-condicional",
          requires: ["condicion-si", "estructura-algoritmo"]
        },
        {
          kind: "mc",
          id: "pseudo-condicionales-3-e4",
          prompt:
            "¿Qué error tiene este SI? INICIO, LEER n, SI n > 0 ENTONCES, ESCRIBIR \"pos\", FIN",
          options: [
            "Sobra ENTONCES antes del bloque",
            "Falta FIN SI para cerrar la decisión",
            "Falta SI NO para cerrar el SI",
            "El LEER no puede ir antes del SI"
          ],
          correctIndex: 1,
          explanation:
            "Toda decisión abierta con SI necesita su FIN SI antes de terminar el algoritmo. El error típico es confundir el FIN general con el cierre del SI.",
          concept: "escritura-condicional",
          requires: [
            "variables",
            "leer-entrada",
            "comparaciones",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "s1-mod",
      title: "MOD en decisiones",
      summary:
        "MOD devuelve el resto de dividir un número por otro. Sirve para saber si un número entero es par (n MOD 2 == 0) o impar (n MOD 2 == 1), y se puede usar en una condición.",
      cards: [
        {
          title: "Qué es el resto",
          text: "MOD devuelve el resto de dividir un número por otro. Por ejemplo, 7 MOD 2 da 1, porque 7 dividido 2 es 3 y sobra 1. El resto es lo que no entra en un reparto justo.",
          visual: "remainder",
          teaches: ["operador-mod"]
        },
        {
          title: "Par o impar",
          text: "Un número entero es par cuando n MOD 2 da 0, porque se divide en dos sin sobrar nada. Si n MOD 2 da 1, es impar. Así podés decidir con una condición.",
          visual: "remainder",
          teaches: ["operador-mod", "condicion-si"]
        },
        {
          title: "Usar MOD en una decisión",
          text: "Podés combinar MOD con SI. Ejemplo completo: INICIO, n <- 7, SI n MOD 2 == 0 ENTONCES ESCRIBIR \"par\" SI NO ESCRIBIR \"impar\" FIN SI, FIN.",
          visual: "condition-branch",
          teaches: ["operador-mod", "comparaciones", "condicion-si", "escribir-salida"]
        }
      ],
      soundscape: "machine",
      difficulty: 79,
      exercises: [
        {
          kind: "predict_output",
          id: "s1-l3-e2",
          prompt: "Con n = 7, ¿qué palabra imprime la decisión de par o impar?",
          code: [
            "INICIO",
            "  n <- 7",
            "  SI n MOD 2 == 0 ENTONCES",
            "    ESCRIBIR \"par\"",
            "  SI NO",
            "    ESCRIBIR \"impar\"",
            "  FIN SI",
            "FIN"
          ],
          acceptedOutputs: ["impar"],
          explanation:
            "7 MOD 2 da 1, la comparación 1 == 0 es falsa y corre el bloque del SI NO. El error típico es usar el cociente 3 en lugar del resto para decidir.",
          concept: "operador-mod",
          requires: [
            "variables",
            "asignacion",
            "comparaciones",
            "condicion-si",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "mc",
          id: "s1-mod-e2",
          prompt: "¿Cuánto vale 9 MOD 2?",
          options: ["4", "1", "0", "2"],
          correctIndex: 1,
          explanation:
            "9 dividido 2 es 4 y sobra 1, así que 9 MOD 2 devuelve 1. El error típico es responder el cociente 4 en lugar del resto.",
          concept: "operador-mod",
          requires: []
        },
        {
          kind: "predict_output",
          id: "s1-mod-e3",
          prompt: "Con n = 8, ¿qué resultado muestra el algoritmo sobre par o impar?",
          code: [
            "INICIO",
            "  n <- 8",
            "  SI n MOD 2 == 0 ENTONCES",
            "    ESCRIBIR \"par\"",
            "  SI NO",
            "    ESCRIBIR \"impar\"",
            "  FIN SI",
            "FIN"
          ],
          acceptedOutputs: ["par"],
          explanation:
            "8 MOD 2 da 0, la condición es verdadera y corre el bloque del SI. El error típico es invertir los bloques y mostrar impar cuando el resto es cero.",
          concept: "operador-mod",
          requires: [
            "variables",
            "asignacion",
            "comparaciones",
            "condicion-si",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        }
      ]
    },
    {
      id: "pseudo-condicionales-5",
      title: "Decisiones anidadas",
      summary:
        "Esta fase mezcla decisiones con lo anterior: un SI puede ir dentro de otro y cada nivel necesita su propio FIN SI.",
      cards: [
        {
          title: "Un SI dentro de otro",
          text: "Un SI puede ir dentro de otro SI. Ejemplo completo: INICIO, LEER edad, SI edad >= 18 ENTONCES SI edad >= 65 ENTONCES ESCRIBIR \"Jubilado\" FIN SI FIN SI, FIN.",
          visual: "nested-condition",
          teaches: [
            "condicional-anidada",
            "condicion-si",
            "comparaciones",
            "estructura-algoritmo",
            "leer-entrada",
            "escribir-salida"
          ]
        },
        {
          title: "Pensar en orden",
          text: "Antes de anidar preguntate si las decisiones son independientes. Si podés combinarlas con Y, un solo SI suele ser más claro; anidá solo cuando una depende de la otra.",
          visual: "nested-condition",
          teaches: ["condicional-anidada", "operadores-logicos"]
        },
        {
          title: "Cerrar cada nivel",
          text: "Cada SI anidado necesita su propio FIN SI. Contá cuántos SI abriste y verificá que haya la misma cantidad de FIN SI antes de cerrar el algoritmo.",
          visual: "condition-branch",
          teaches: ["condicional-anidada", "estructura-algoritmo"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 80,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-condicionales-5-e1",
          prompt: "Si la persona escribe \"9\", ¿qué etiqueta muestra la decisión anidada?",
          code: [
            "INICIO",
            "  LEER nota",
            "  SI nota >= 6 ENTONCES",
            "    SI nota >= 9 ENTONCES",
            "      ESCRIBIR \"Excelente\"",
            "    SI NO",
            "      ESCRIBIR \"Aprobado\"",
            "    FIN SI",
            "  SI NO",
            "    ESCRIBIR \"Desaprobado\"",
            "  FIN SI",
            "FIN"
          ],
          acceptedOutputs: ["Excelente"],
          explanation:
            "9 >= 6 es verdadero y entra al SI interior, donde 9 >= 9 también es verdadero y muestra Excelente. El error típico es evaluar primero la condición interior sin mirar la exterior.",
          concept: "condicional-anidada",
          requires: [
            "variables",
            "leer-entrada",
            "comparaciones",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-condicionales-5-e2",
          prompt:
            "Si edad <- 15, ¿qué se evalúa en SI edad >= 18 ENTONCES SI edad >= 65 ENTONCES ... FIN SI FIN SI?",
          options: [
            "Las dos condiciones se evalúan siempre",
            "La condición interior se evalúa primero",
            "La condición interior no se evalúa",
            "El SI interior se ejecuta sin condición"
          ],
          correctIndex: 2,
          explanation:
            "Con edad = 15 la condición exterior es falsa, así que el bloque interior ni se alcanza. El error típico es creer que las dos condiciones se revisan siempre.",
          concept: "condicional-anidada",
          requires: [
            "variables",
            "asignacion",
            "comparaciones",
            "condicion-si",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "fill_blank",
          id: "pseudo-condicionales-5-e3",
          prompt:
            "Si la persona escribe \"8\", completá el camino para que la decisión anidada funcione:",
          codeTemplate: [
            "INICIO",
            "  LEER n",
            "  SI n > 0 ENTONCES",
            "    SI n > 5 ENTONCES",
            "      ESCRIBIR \"Grande\"",
            "    ___",
            "      ESCRIBIR \"Chico\"",
            "    FIN SI",
            "  FIN SI",
            "FIN"
          ],
          blanks: [{ options: ["FIN SI", "SI NO", "ENTONCES"], correctIndex: 1 }],
          explanation:
            "El SI interior necesita su rama falsa con SI NO antes de mostrar Chico. El error típico es cerrar el SI interior con FIN SI y dejar Chico fuera del bloque.",
          concept: "condicional-anidada",
          requires: [
            "variables",
            "leer-entrada",
            "comparaciones",
            "condicion-si",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-condicionales-5-e4",
          prompt:
            "¿Qué le falta a INICIO, SI a > 0 ENTONCES, SI b > 0 ENTONCES, ESCRIBIR \"ok\", FIN SI, FIN?",
          options: [
            "Falta un ENTONCES en el SI interior",
            "Falta un INICIO adicional al comienzo",
            "Sobra el FIN SI del SI interior",
            "Falta un FIN SI para el SI exterior"
          ],
          correctIndex: 3,
          explanation:
            "Hay dos SI abiertos y solo un FIN SI, así que falta cerrar el SI exterior antes del FIN del algoritmo. El error típico es contar mal los niveles y dejar una decisión abierta.",
          concept: "condicional-anidada",
          requires: [
            "condicion-si",
            "estructura-algoritmo",
            "comparaciones",
            "escribir-salida"
          ]
        }
      ]
    }
  ]
};
