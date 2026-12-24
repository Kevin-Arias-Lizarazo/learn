/**
 * Stage 2: Pseudocode bases — the second rung after systems (TGS).
 * Each short lesson introduces one idea and only uses earlier ones.
 * Difficulty 6-16, strictly increasing along the path.
 */
export const stagePseudocode = {
  id: "stage-pseudocode",
  title: "Pseudocódigo",
  description: "La lógica antes que el lenguaje: algoritmos con INICIO/FIN, variables, LEER, ESCRIBIR, decisiones y bucles.",
  dependsOn: ["stage-tgs"],
  lessons: [
    {
      id: "s1-l1",
      title: "Tu primer algoritmo",
      summary:
        "Un algoritmo es una secuencia finita y ordenada de pasos que resuelve un problema. En pseudocódigo, esa secuencia se escribe entre INICIO y FIN; ESCRIBIR muestra un resultado en pantalla.",
      cards: [
        {
          title: "Pasos ordenados",
          text: "Un algoritmo es una secuencia finita y ordenada de pasos que resuelve un problema. Preparar un mate es un algoritmo: pasos claros, en orden, con un final.",
          visual: "algorithm-steps",
          teaches: ["definicion-algoritmo"]
        },
        {
          title: "INICIO y FIN",
          text: "En pseudocódigo, un algoritmo empieza con INICIO y termina con FIN. Entre esas dos palabras van los pasos, uno debajo del otro, en el orden en que se ejecutan.",
          visual: "algorithm-steps",
          teaches: ["estructura-algoritmo"]
        },
        {
          title: "ESCRIBIR muestra",
          text: "ESCRIBIR muestra en la pantalla lo que le pedís. Por ejemplo, ESCRIBIR \"Hola\" muestra el texto Hola. Las comillas marcan que es un texto y no se muestran.",
          visual: "screen-output",
          teaches: ["escribir-salida"]
        }
      ],
      soundscape: "orbit",
      difficulty: 6,
      exercises: [
        {
          kind: "mc",
          id: "s1-l1-e1",
          prompt: "¿Cuál de estas describe mejor un algoritmo?",
          options: [
            "Un programa escrito en un lenguaje como Python",
            "Una secuencia finita y ordenada de pasos que resuelve un problema",
            "Una lista de tareas sin orden específico",
            "Un diagrama de la computadora"
          ],
          correctIndex: 1,
          explanation:
            "Un algoritmo no depende de un lenguaje: es la secuencia de pasos. El programa es la implementación de un algoritmo en un lenguaje concreto.",
          concept: "definicion-algoritmo",
          requires: []
        },
        {
          kind: "mc",
          id: "s1-l1-e2",
          prompt: "¿Qué hace ESCRIBIR \"Hola\" en pseudocódigo?",
          options: [
            "Borra el texto Hola",
            "Pide al usuario que escriba Hola",
            "Muestra el texto Hola en la pantalla",
            "Compara Hola con otro texto"
          ],
          correctIndex: 2,
          explanation:
            "ESCRIBIR muestra información en la pantalla. En términos de sistemas, es una salida del algoritmo.",
          concept: "escribir-salida",
          requires: []
        },
        {
          kind: "order_steps",
          id: "s1-l1-e5",
          prompt: "Ordená un algoritmo que muestra el texto Listo:",
          steps: ["INICIO", "ESCRIBIR \"Listo\"", "FIN"],
          explanation:
            "Primero INICIO, después ESCRIBIR el texto y al final FIN. El orden importa: así se ejecuta línea por línea.",
          concept: "estructura-algoritmo",
          requires: ["escribir-salida"]
        },
        {
          kind: "predict_output",
          id: "s1-l1-e6",
          prompt: "¿Qué muestra este algoritmo?",
          code: ["INICIO", "  ESCRIBIR \"Hola\"", "FIN"],
          acceptedOutputs: ["Hola"],
          explanation: "ESCRIBIR muestra el texto sin las comillas: Hola.",
          concept: "escribir-salida",
          requires: ["estructura-algoritmo"]
        }
      ]
    },
    {
      id: "s1-l2",
      title: "Variables y asignación",
      summary:
        "Una variable es una caja con un nombre que guarda un valor que puede cambiar. La asignación se escribe con <-: a la izquierda va el nombre de la variable y a la derecha el valor que se guarda.",
      cards: [
        {
          title: "Una caja con nombre",
          text: "Una variable es una caja con un nombre que guarda un valor. Por ejemplo, la variable edad puede guardar 15. Ese valor puede cambiar más adelante.",
          visual: "variable-box",
          teaches: ["variables"]
        },
        {
          title: "Guardar con <-",
          text: "La asignación se escribe con <-: a la izquierda va el nombre de la variable y a la derecha el valor que se guarda. edad <- 15 guarda 15 dentro de edad.",
          visual: "assignment-update",
          teaches: ["asignacion", "asignacion-sobrescribe"]
        },
        {
          title: "Se sobrescribe",
          text: "Cada asignación reemplaza el valor anterior. Si primero hacés edad <- 15 y después edad <- 20, edad vale 20: lo último que guardás es lo que queda.",
          visual: "assignment-update",
          teaches: ["asignacion", "asignacion-sobrescribe"]
        }
      ],
      soundscape: "memory",
      difficulty: 7,
      exercises: [
        {
          kind: "mc",
          id: "s1-l2-e5",
          prompt: "Después de x <- 3 y luego x <- 8, ¿cuánto vale x?",
          options: ["3", "8", "11", "No vale nada"],
          correctIndex: 1,
          explanation:
            "La segunda asignación reemplaza el valor anterior: x pasa de 3 a 8.",
          concept: "asignacion-sobrescribe",
          requires: ["variables", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "s1-l2-e6",
          prompt: "Completá la asignación para guardar el texto \"Ana\" en la variable nombre:",
          codeTemplate: ["INICIO", "  nombre <- ___", "  ESCRIBIR nombre", "FIN"],
          blanks: [{ options: ["\"Ana\"", "\"Beto\"", "\"Fin\""], correctIndex: 0 }],
          explanation:
            "La asignación guarda el texto \"Ana\" en nombre; después ESCRIBIR lo muestra.",
          concept: "asignacion",
          requires: ["variables", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "order_steps",
          id: "s1-l2-e7",
          prompt: "Ordená un algoritmo que guarda 7 en numero y lo muestra:",
          steps: ["INICIO", "numero <- 7", "ESCRIBIR numero", "FIN"],
          explanation:
            "Primero se guarda el valor con la asignación, después se muestra y al final se cierra con FIN.",
          concept: "asignacion",
          requires: ["variables", "estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "s1-leer",
      title: "LEER: recibir datos",
      summary:
        "LEER pide un dato a la persona que usa el programa y lo guarda en una variable. Después el algoritmo puede usar ese valor, por ejemplo para mostrarlo con ESCRIBIR.",
      cards: [
        {
          title: "Pedir un dato",
          text: "LEER pide un dato a la persona que usa el programa y lo guarda en una variable. Por ejemplo, LEER nombre espera que la persona escriba un nombre y lo guarda en nombre.",
          visual: "keyboard-input",
          teaches: ["leer-entrada"]
        },
        {
          title: "De la persona a la variable",
          text: "Cuando el programa llega a LEER, se detiene, espera lo que la persona escribe y guarda ese valor en la variable indicada. Después puede usar ese valor.",
          visual: "keyboard-input",
          teaches: ["leer-entrada", "variables"]
        },
        {
          title: "Leer y mostrar",
          text: "Podés combinar LEER y ESCRIBIR: primero LEER nombre guarda lo que la persona escribe y después ESCRIBIR \"Hola, \", nombre muestra el saludo.",
          visual: "screen-output",
          teaches: ["leer-entrada", "escribir-salida"]
        }
      ],
      soundscape: "terminal",
      difficulty: 8,
      exercises: [
        {
          kind: "fill_blank",
          id: "s1-l1-e3",
          prompt: "Completa el algoritmo que saluda al usuario por su nombre:",
          codeTemplate: [
            "INICIO",
            "  ESCRIBIR \"¿Cómo te llamás?\"",
            "  ___ nombre",
            "  ESCRIBIR \"Hola, \", nombre",
            "FIN"
          ],
          blanks: [{ options: ["LEER", "ESCRIBIR", "SUMAR"], correctIndex: 0 }],
          explanation:
            "Para recibir el nombre del usuario usamos LEER: toma lo que la persona teclea y lo guarda en la variable nombre.",
          concept: "leer-entrada",
          requires: ["variables", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "order_steps",
          id: "s1-l1-e4",
          prompt: "Ordená los pasos de un algoritmo que pregunta tu edad y la muestra:",
          steps: ["INICIO", "LEER edad", "ESCRIBIR \"Tu edad es: \", edad", "FIN"],
          explanation:
            "Todo algoritmo empieza con INICIO y termina con FIN. Entre medio, los pasos van en el orden en que se ejecutan: primero se lee el dato, después se usa.",
          concept: "estructura-algoritmo",
          requires: ["leer-entrada", "escribir-salida", "variables"]
        },
        {
          kind: "mc",
          id: "s1-leer-e2",
          prompt: "¿Qué hace LEER edad en pseudocódigo?",
          options: [
            "Muestra el valor de edad en pantalla",
            "Espera un dato de la persona y lo guarda en edad",
            "Borra la variable edad",
            "Suma 1 a edad"
          ],
          correctIndex: 1,
          explanation:
            "LEER recibe un dato de la persona y lo guarda en la variable que le indicás, en este caso edad.",
          concept: "leer-entrada",
          requires: ["variables"]
        },
        {
          kind: "predict_output",
          id: "s1-leer-e3",
          prompt: "Si la persona escribe Ana, ¿qué muestra este algoritmo?",
          code: ["INICIO", "  LEER nombre", "  ESCRIBIR \"Hola, \", nombre", "FIN"],
          acceptedOutputs: ["Hola, Ana"],
          explanation:
            "LEER guarda Ana en nombre y ESCRIBIR muestra el saludo completo: Hola, Ana.",
          concept: "leer-entrada",
          requires: ["variables", "estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "s1-aritmetica",
      title: "Cuentas y actualizar variables",
      summary:
        "Podés calcular valores con variables y números usando +, -, * y /. En una asignación, primero se calcula el lado derecho y después se guarda en la variable de la izquierda.",
      cards: [
        {
          title: "Operaciones básicas",
          text: "Podés calcular con variables y números: sumar, restar, multiplicar y dividir. Por ejemplo, n + 1 suma 1 a la variable n y produce un valor nuevo.",
          visual: "assignment-update",
          teaches: ["expresiones-aritmeticas"]
        },
        {
          title: "Actualizar una variable",
          text: "Actualizar es calcular un valor nuevo y guardarlo en la misma variable. Si n vale 3, después de n <- n + 1, n vale 4: primero se calcula el lado derecho.",
          visual: "assignment-update",
          teaches: ["expresiones-aritmeticas", "asignacion", "asignacion-sobrescribe"]
        },
        {
          title: "El lado derecho primero",
          text: "En una asignación, primero se calcula lo que está a la derecha de <- y después se guarda en la variable de la izquierda. Por eso n <- n * 2 usa el valor viejo de n.",
          visual: "variable-box",
          teaches: ["expresiones-aritmeticas", "asignacion", "asignacion-sobrescribe"]
        }
      ],
      soundscape: "machine",
      difficulty: 9,
      exercises: [
        {
          kind: "mc",
          id: "s1-l2-e1",
          prompt: "Después de ejecutar edad <- 15, edad <- edad + 1, ¿cuánto vale edad?",
          options: ["15", "16", "1", "No se puede: edad no puede cambiar"],
          correctIndex: 1,
          explanation:
            "La asignación sobrescribe: edad pasa a valer 15, luego se calcula 15 + 1 = 16 y se guarda de nuevo en edad.",
          concept: "asignacion-sobrescribe",
          requires: ["variables", "asignacion", "expresiones-aritmeticas"]
        },
        {
          kind: "predict_output",
          id: "s1-l2-e2",
          prompt: "¿Qué imprime este algoritmo?",
          code: ["x <- 3", "x <- x * 2", "ESCRIBIR x"],
          acceptedOutputs: ["6"],
          explanation: "x vale 3, luego 3 * 2 = 6. ESCRIBIR muestra 6.",
          concept: "asignacion-sobrescribe",
          requires: ["variables", "asignacion", "expresiones-aritmeticas", "escribir-salida"]
        },
        {
          kind: "fill_blank",
          id: "s1-l2-e3",
          prompt: "Completa: guardar el doble de un número en otra variable:",
          codeTemplate: ["INICIO", "  LEER n", "  doble <- ___", "  ESCRIBIR doble", "FIN"],
          blanks: [{ options: ["n * 2", "doble * 2", "ESCRIBIR n"], correctIndex: 0 }],
          explanation: "El doble de n se calcula con n * 2 y se guarda en la variable doble.",
          concept: "expresiones-aritmeticas",
          requires: ["variables", "asignacion", "leer-entrada", "estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "s1-intercambio",
      title: "Intercambiar dos valores",
      summary:
        "Para intercambiar los valores de dos variables sin perder ninguno se usa una variable auxiliar, que es una variable de apoyo. Primero se guarda un valor, después se copia el otro y al final se recupera el guardado.",
      cards: [
        {
          title: "El problema del intercambio",
          text: "Querés cambiar los valores de a y b. Si hacés a <- b, perdés el valor viejo de a. Necesitás guardarlo antes en una variable auxiliar, que es una variable de apoyo.",
          visual: "swap-values",
          teaches: ["variables-auxiliares"]
        },
        {
          title: "Tres pasos con temp",
          text: "Usá temp como apoyo: primero temp <- a guarda el valor de a, después a <- b copia b en a y por último b <- temp devuelve el valor guardado.",
          visual: "swap-values",
          teaches: ["variables-auxiliares", "asignacion"]
        },
        {
          title: "Por qué funciona",
          text: "Al terminar, a tiene el valor que tenía b y b tiene el valor que tenía a. temp guarda el valor original para que no se pierda en el camino.",
          visual: "variable-box",
          teaches: ["variables-auxiliares"]
        }
      ],
      soundscape: "memory",
      difficulty: 10,
      exercises: [
        {
          kind: "order_steps",
          id: "s1-l2-e4",
          prompt: "Ordená el algoritmo que intercambia los valores de a y b usando una variable auxiliar:",
          steps: ["temp <- a", "a <- b", "b <- temp"],
          explanation:
            "Para intercambiar sin perder datos: guardá a en temp, copiá b en a y por último recuperá el valor original de a desde temp.",
          concept: "variables-auxiliares",
          requires: ["variables", "asignacion"]
        },
        {
          kind: "mc",
          id: "s1-intercambio-e2",
          prompt: "¿Para qué sirve la variable temp al intercambiar a y b?",
          options: [
            "Para guardar el valor de a antes de pisarlo",
            "Para sumar los valores",
            "Para mostrar el resultado en pantalla",
            "Para borrar la variable b"
          ],
          correctIndex: 0,
          explanation:
            "temp guarda el valor original de a para recuperarlo al final; sin ella, a <- b lo perdería.",
          concept: "variables-auxiliares",
          requires: ["variables", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "s1-intercambio-e3",
          prompt: "Completá el intercambio de a y b:",
          codeTemplate: [
            "INICIO",
            "  LEER a",
            "  LEER b",
            "  temp <- a",
            "  a <- ___",
            "  b <- temp",
            "  ESCRIBIR a, b",
            "FIN"
          ],
          blanks: [{ options: ["b", "a", "temp"], correctIndex: 0 }],
          explanation:
            "Primero se guarda a en temp; después a recibe b y por último b recupera el valor guardado en temp.",
          concept: "variables-auxiliares",
          requires: ["leer-entrada", "variables", "asignacion", "escribir-salida", "estructura-algoritmo"]
        }
      ]
    },
    {
      id: "s1-condiciones",
      title: "Verdadero o falso y comparaciones",
      summary:
        "Una comparación devuelve un valor booleano: verdadero o falso. Se usan >, <, >=, <=, == y !=; ojo con no confundir == (comparar) con <- (guardar).",
      cards: [
        {
          title: "Verdadero o falso",
          text: "Una comparación devuelve un valor verdadero o falso, llamado booleano. Por ejemplo, 5 > 3 es verdadero y 2 > 9 es falso. La respuesta es siempre una de esas dos opciones.",
          visual: "true-false",
          teaches: ["comparaciones"]
        },
        {
          title: "Operadores de comparación",
          text: "Podés comparar con > (mayor), < (menor), >= (mayor o igual), <= (menor o igual), == (igual) y != (distinto). Ojo: == compara y <- guarda un valor.",
          visual: "true-false",
          teaches: ["comparaciones", "asignacion"]
        },
        {
          title: "Comparar variables",
          text: "Las comparaciones pueden usar variables. Si a vale 4 y b vale 9, entonces a < b es verdadero. Se evalúa con los valores actuales que tienen las variables.",
          visual: "true-false",
          teaches: ["comparaciones", "variables"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 11,
      exercises: [
        {
          kind: "mc",
          id: "s1-condiciones-e1",
          prompt: "Si a <- 4 y b <- 9, ¿qué comparación es verdadera?",
          options: ["a > b", "a == b", "a < b", "a >= b"],
          correctIndex: 2,
          explanation:
            "4 es menor que 9, así que a < b es verdadero; las demás comparaciones dan falso.",
          concept: "comparaciones",
          requires: ["variables", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "s1-condiciones-e2",
          prompt: "Completá la comparación que da verdadero si a y b valen lo mismo:",
          codeTemplate: ["INICIO", "  a <- 5", "  b <- 5", "  ESCRIBIR a ___ b", "FIN"],
          blanks: [{ options: ["==", "<-", ">"], correctIndex: 0 }],
          explanation:
            "== compara si dos valores son iguales; 5 == 5 es verdadero. <- se usa para guardar, no para comparar.",
          concept: "comparaciones",
          requires: ["variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "predict_output",
          id: "s1-condiciones-e3",
          prompt: "¿Qué muestra este algoritmo?",
          code: ["INICIO", "  a <- 3", "  b <- 7", "  ESCRIBIR a < b", "FIN"],
          acceptedOutputs: ["verdadero"],
          explanation: "3 < 7 es verdadero; ESCRIBIR muestra esa palabra.",
          concept: "comparaciones",
          requires: ["variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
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
          text: "La condición se evalúa una sola vez al llegar al SI. Por eso conviene usar una comparación clara, como edad >= 18, y no olvidar cerrar con FIN SI.",
          visual: "true-false",
          teaches: ["condicion-si", "comparaciones"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 12,
      exercises: [
        {
          kind: "mc",
          id: "s1-l3-e1",
          prompt: "Con edad <- 20, ¿qué bloque se ejecuta en SI edad >= 18 ... SI NO ... FIN SI?",
          options: ["El bloque del SI", "El bloque del SI NO", "Ambos bloques", "Ninguno"],
          correctIndex: 0,
          explanation:
            "20 >= 18 es verdadero, así que se ejecuta el bloque del SI. El SI NO solo corre cuando la condición es falsa.",
          concept: "condicion-si",
          requires: ["variables", "asignacion", "comparaciones", "estructura-algoritmo"]
        },
        {
          kind: "fill_blank",
          id: "s1-l3-e3",
          prompt: "Completa el control de acceso por edad:",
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
          blanks: [{ options: ["SI", "ESCRIBIR", "LEER"], correctIndex: 0 }],
          explanation: "La estructura condicional en este pseudocódigo se escribe SI <condición> ENTONCES.",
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
          prompt: "Ordená la decisión que muestra si un número es positivo:",
          steps: [
            "LEER n",
            "SI n > 0 ENTONCES",
            "ESCRIBIR \"positivo\"",
            "SI NO",
            "ESCRIBIR \"no positivo\"",
            "FIN SI"
          ],
          explanation:
            "Primero se lee el número, después se evalúa la condición y según el resultado se muestra un mensaje u otro.",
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
          options: ["El bloque del SI", "El bloque del SI NO", "Ambos bloques", "Ninguno"],
          correctIndex: 1,
          explanation: "15 >= 18 es falso, así que corre el bloque del SI NO.",
          concept: "condicion-si",
          requires: ["variables", "asignacion", "comparaciones", "estructura-algoritmo"]
        }
      ]
    },
    {
      id: "s1-mod",
      title: "MOD: el resto de la división",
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
          text: "Podés combinar MOD con SI: SI n MOD 2 == 0 ENTONCES ESCRIBIR \"par\" SI NO ESCRIBIR \"impar\" FIN SI. Primero se calcula el resto y después se compara.",
          visual: "condition-branch",
          teaches: ["operador-mod", "comparaciones", "condicion-si", "escribir-salida"]
        }
      ],
      soundscape: "machine",
      difficulty: 13,
      exercises: [
        {
          kind: "predict_output",
          id: "s1-l3-e2",
          prompt: "¿Qué imprime este algoritmo?",
          code: [
            "n <- 7",
            "SI n MOD 2 == 0 ENTONCES",
            "  ESCRIBIR \"par\"",
            "SI NO",
            "  ESCRIBIR \"impar\"",
            "FIN SI"
          ],
          acceptedOutputs: ["impar"],
          explanation: "7 dividido por 2 deja resto 1, así que MOD devuelve 1 y 1 == 0 es falso: corre el SI NO.",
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
          explanation: "9 dividido 2 es 4 y sobra 1, así que 9 MOD 2 devuelve 1.",
          concept: "operador-mod",
          requires: []
        },
        {
          kind: "predict_output",
          id: "s1-mod-e3",
          prompt: "¿Qué muestra este algoritmo?",
          code: [
            "n <- 8",
            "SI n MOD 2 == 0 ENTONCES",
            "  ESCRIBIR \"par\"",
            "SI NO",
            "  ESCRIBIR \"impar\"",
            "FIN SI"
          ],
          acceptedOutputs: ["par"],
          explanation:
            "8 MOD 2 da 0, la condición es verdadera y corre el bloque del SI: muestra par.",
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
          visual: "loop-while",
          teaches: ["mientras-bucle"]
        },
        {
          title: "Leer antes y dentro",
          text: "Para pedir datos hasta que llegue un 0, se lee el primer dato antes del bucle y se vuelve a leer dentro, antes de FIN MIENTRAS. Así la condición usa el valor nuevo.",
          visual: "keyboard-input",
          teaches: ["mientras-bucle", "lectura-previa", "leer-entrada"]
        }
      ],
      soundscape: "engine",
      difficulty: 14,
      exercises: [
        {
          kind: "mc",
          id: "s1-l4-e1",
          prompt: "¿Cuándo se detiene un MIENTRAS?",
          options: [
            "Cuando el bloque se ejecutó una vez",
            "Cuando su condición se vuelve falsa",
            "Cuando su condición se vuelve verdadera",
            "Nunca se detiene"
          ],
          correctIndex: 1,
          explanation:
            "MIENTRAS evalúa la condición antes de cada vuelta: si es falsa, el bucle termina y el algoritmo sigue después de FIN MIENTRAS.",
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
            "Se lee el primer dato antes del bucle (lectura previa) y se vuelve a leer dentro, antes de FIN MIENTRAS: así el valor nuevo se reevalúa en la condición.",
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
            "El bloque se repite sin fin",
            "El bloque se ejecuta una sola vez",
            "La condición se vuelve verdadera sola"
          ],
          correctIndex: 1,
          explanation:
            "MIENTRAS sigue mientras la condición sea verdadera; si nunca cambia a falsa, el bucle no termina. Hay que cambiar algo dentro.",
          concept: "mientras-bucle",
          requires: ["comparaciones"]
        },
        {
          kind: "predict_output",
          id: "s1-l4-e6",
          prompt: "¿Qué muestra este algoritmo al terminar?",
          code: ["n <- 3", "MIENTRAS n > 0 HACER", "  n <- n - 1", "FIN MIENTRAS", "ESCRIBIR n"],
          acceptedOutputs: ["0"],
          explanation:
            "n baja de 3 a 0; cuando n vale 0 la condición n > 0 es falsa, el bucle termina y ESCRIBIR muestra 0.",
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
          text: "Usá PARA cuando sabés cuántas vueltas querés dar, por ejemplo mostrar los números del 1 al 5. Usá MIENTRAS cuando no sabés cuántas vueltas harán falta.",
          visual: "loop-count",
          teaches: ["para-bucle", "mientras-bucle"]
        }
      ],
      soundscape: "engine",
      difficulty: 15,
      exercises: [
        {
          kind: "mc",
          id: "s1-para-e1",
          prompt: "¿Cuántas veces se ejecuta el bloque en PARA i <- 1 HASTA 4 HACER?",
          options: ["3", "4", "5", "1"],
          correctIndex: 1,
          explanation:
            "El contador toma 1, 2, 3 y 4: el final se incluye, así que son 4 vueltas.",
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
          blanks: [{ options: ["3", "1", "0"], correctIndex: 0 }],
          explanation:
            "El límite incluye el 3: con HASTA 3 el contador recorre 1, 2 y 3.",
          concept: "para-bucle",
          requires: ["variables", "asignacion", "escribir-salida", "estructura-algoritmo"]
        },
        {
          kind: "order_steps",
          id: "s1-para-e3",
          prompt: "Ordená un algoritmo que muestra los números del 1 al 3 con PARA:",
          steps: ["INICIO", "PARA i <- 1 HASTA 3 HACER", "ESCRIBIR i", "FIN PARA", "FIN"],
          explanation:
            "Primero INICIO, después el PARA con su contador, adentro ESCRIBIR, y al final se cierran el PARA y el algoritmo.",
          concept: "para-bucle",
          requires: ["variables", "asignacion", "escribir-salida", "estructura-algoritmo"]
        },
        {
          kind: "mc",
          id: "s1-para-e4",
          prompt: "En PARA i <- 1 HASTA 3 HACER, ¿qué valor tiene i en la última vuelta?",
          options: ["1", "2", "3", "4"],
          correctIndex: 2,
          explanation:
            "El contador llega hasta el límite inclusive: en la última vuelta i vale 3.",
          concept: "para-bucle",
          requires: ["variables", "asignacion"]
        }
      ]
    },
    {
      id: "s1-acumulador",
      title: "Acumuladores: sumar en cada vuelta",
      summary:
        "Un acumulador es una variable que se inicializa antes del bucle y se actualiza en cada vuelta para juntar un total. Al terminar el bucle guarda la suma o el total recolectado.",
      cards: [
        {
          title: "Una variable que acumula",
          text: "Un acumulador es una variable que se actualiza en cada vuelta de un bucle para juntar un total. Se inicializa antes del bucle, por ejemplo suma <- 0, y dentro suma <- suma + valor.",
          visual: "accumulator",
          teaches: ["acumulador-bucle", "variables", "asignacion"]
        },
        {
          title: "Inicializar y sumar",
          text: "Antes del bucle el acumulador se inicializa en 0. En cada vuelta se suma el valor nuevo al valor que ya tenía. Al terminar el bucle, el acumulador guarda el total de todas las vueltas.",
          visual: "accumulator",
          teaches: ["acumulador-bucle", "asignacion-sobrescribe"]
        },
        {
          title: "Ejemplo completo",
          text: "Con suma <- 0 y un PARA que recorre del 1 al 3, dentro se hace suma <- suma + i. Al terminar, suma vale 6 porque 0 + 1 + 2 + 3 = 6.",
          visual: "accumulator",
          teaches: ["acumulador-bucle", "asignacion"]
        }
      ],
      soundscape: "network",
      difficulty: 16,
      exercises: [
        {
          kind: "predict_output",
          id: "s1-l4-e2",
          prompt: "¿Qué imprime este algoritmo?",
          code: [
            "suma <- 0",
            "PARA i <- 1 HASTA 3 HACER",
            "  suma <- suma + i",
            "FIN PARA",
            "ESCRIBIR suma"
          ],
          acceptedOutputs: ["6"],
          explanation: "El bucle suma 1 + 2 + 3. La variable suma acumula: 0, 1, 3, 6.",
          concept: "acumulador-bucle",
          requires: [
            "variables",
            "asignacion",
            "asignacion-sobrescribe",
            "expresiones-aritmeticas",
            "para-bucle",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "mc",
          id: "s1-acumulador-e2",
          prompt: "¿Qué hace un acumulador dentro de un bucle?",
          options: [
            "Guarda y actualiza un total en cada vuelta",
            "Reinicia el bucle desde el principio",
            "Muestra el resultado en pantalla",
            "Cuenta cuántas variables existen"
          ],
          correctIndex: 0,
          explanation:
            "Un acumulador junta valores: se inicializa antes del bucle y en cada vuelta suma o agrega el valor nuevo al total.",
          concept: "acumulador-bucle",
          requires: ["variables", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "s1-acumulador-e3",
          prompt: "Completá la línea que suma cada vuelta al acumulador:",
          codeTemplate: [
            "INICIO",
            "  suma <- 0",
            "  PARA i <- 1 HASTA 4 HACER",
            "    suma <- ___",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          blanks: [{ options: ["suma + i", "0", "i - suma"], correctIndex: 0 }],
          explanation:
            "Cada vuelta suma i al valor que ya tenía suma. Al terminar recorre 1, 2, 3 y 4 y el total es 10.",
          concept: "acumulador-bucle",
          requires: [
            "variables",
            "asignacion",
            "asignacion-sobrescribe",
            "expresiones-aritmeticas",
            "para-bucle",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "predict_output",
          id: "s1-acumulador-e4",
          prompt: "¿Qué muestra este algoritmo al terminar?",
          code: [
            "total <- 0",
            "PARA i <- 1 HASTA 4 HACER",
            "  total <- total + i",
            "FIN PARA",
            "ESCRIBIR total"
          ],
          acceptedOutputs: ["10"],
          explanation: "El bucle suma 1 + 2 + 3 + 4. El acumulador empieza en 0 y termina en 10.",
          concept: "acumulador-bucle",
          requires: [
            "variables",
            "asignacion",
            "asignacion-sobrescribe",
            "expresiones-aritmeticas",
            "para-bucle",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        }
      ]
    }
  ]
} as const;
