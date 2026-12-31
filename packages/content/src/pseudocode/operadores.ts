import type { Topic } from "@learn/shared";

/** Operadores */
export const operadores: Topic = {
  id: "pseudo-operadores",
  title: "Operadores",
  description: "Cuentas, precedencia, MOD, comparaciones y lógica para calcular y decidir.",
  lessons: [
    {
      id: "s1-aritmetica",
      title: "Operadores aritméticos",
      summary:
        "Podés calcular valores con variables y números usando +, -, * y /. En una asignación, primero se calcula el lado derecho y después se guarda en la variable de la izquierda.",
      cards: [
        {
          title: "Operaciones básicas",
          text: "Podés calcular con variables y números: + suma, - resta, * multiplica y / divide. Por ejemplo, n + 1 suma 1 a la variable n y produce un valor nuevo; 8 / 2 da 4.",
          visual: "arithmetic-operators",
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
          text: "En una asignación, primero se calcula lo que está a la derecha de <- y después se guarda en la variable de la izquierda.",
          code: [
            "INICIO",
            "  doble <- 4 * 2",
            "  ESCRIBIR doble",
            "FIN"
          ],
          output: ["8"],
          visual: "variable-box",
          teaches: ["expresiones-aritmeticas", "asignacion", "asignacion-sobrescribe"]
        }
      ],
      soundscape: "machine",
      difficulty: 71,
      exercises: [
        {
          kind: "mc",
          id: "s1-l2-e1",
          prompt: "Después de ejecutar edad <- 15, edad <- edad + 1, ¿cuánto vale edad?",
          options: ["15", "0", "1", "16"],
          correctIndex: 3,
          explanation:
            "La asignación sobrescribe: edad pasa a valer 15, luego se calcula 15 + 1 y se guarda 16. El error típico es creer que la primera asignación queda como resultado final.",
          concept: "asignacion-sobrescribe",
          requires: ["variables", "asignacion", "expresiones-aritmeticas"]
        },
        {
          kind: "predict_output",
          id: "s1-l2-e2",
          prompt: "Luego de duplicar x, ¿qué número imprime el algoritmo?",
          code: ["INICIO", "  x <- 3", "  x <- x * 2", "  ESCRIBIR x", "FIN"],
          acceptedOutputs: ["6"],
          explanation:
            "x vale 3, luego se calcula 3 * 2 y ESCRIBIR muestra 6. El error típico es sumar 3 + 2 o usar el valor viejo después de actualizar.",
          concept: "asignacion-sobrescribe",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "escribir-salida",
            "estructura-algoritmo"
          ]
        },
        {
          kind: "fill_blank",
          id: "s1-l2-e3",
          prompt:
            "Si la persona escribe \"5\", completá el algoritmo que guarda el doble de n en doble:",
          codeTemplate: [
            "INICIO",
            "  LEER n",
            "  doble <- ___",
            "  ESCRIBIR doble",
            "FIN"
          ],
          blanks: [{ options: ["doble * 2", "n * 2", "ESCRIBIR n"], correctIndex: 1 }],
          explanation:
            "El doble de n se calcula con n * 2 y se guarda en doble. El error típico es usar doble * 2, que todavía no tiene valor.",
          concept: "expresiones-aritmeticas",
          requires: [
            "variables",
            "asignacion",
            "leer-entrada",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "pseudo-operadores-2",
      title: "Leer expresiones",
      summary:
        "Para leer una expresión hay que respetar la precedencia: primero paréntesis, después multiplicación y división, y por último suma y resta.",
      cards: [
        {
          title: "Primero multiplicar y dividir",
          text: "En una expresión, la multiplicación y la división se resuelven antes que la suma y la resta.",
          code: [
            "INICIO",
            "  x <- 3 + 2 * 5",
            "  ESCRIBIR x",
            "FIN"
          ],
          output: ["13"],
          visual: "operator-precedence",
          teaches: [
            "precedencia-operatoria",
            "expresiones-aritmeticas",
            "asignacion",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          title: "Mismo nivel, de izquierda a derecha",
          text: "Las operaciones del mismo nivel se resuelven de izquierda a derecha. Por eso 10 - 3 + 2 da 9, no 5.",
          visual: "operator-precedence",
          teaches: ["precedencia-operatoria"]
        },
        {
          title: "Paréntesis mandan",
          text: "Los paréntesis se resuelven primero: (2 + 3) * 4 da 20, mientras 2 + 3 * 4 da 14. Usalos para dejar clara la precedencia.",
          visual: "operator-precedence",
          teaches: ["precedencia-operatoria", "parentesis-precedencia"]
        }
      ],
      soundscape: "memory",
      difficulty: 72,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-operadores-2-e1",
          prompt: "¿Qué resultado queda en x al respetar la precedencia?",
          code: ["INICIO", "  x <- 2 + 3 * 4", "  ESCRIBIR x", "FIN"],
          acceptedOutputs: ["14"],
          explanation:
            "Primero se resuelve 3 * 4 = 12 y después se suma 2, así que x vale 14. El error típico es sumar 2 + 3 primero y obtener 20.",
          concept: "precedencia-operatoria",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-operadores-2-e2",
          prompt: "¿Cuál expresión da 20 como resultado?",
          options: ["(2 + 3) * 4", "2 + 3 * 4", "2 * 3 + 4", "2 + (3 * 4)"],
          correctIndex: 0,
          explanation:
            "Los paréntesis fuerzan a resolver 2 + 3 antes de multiplicar por 4. El error típico es ignorar los paréntesis o multiplicar primero aunque agrupen distinto.",
          concept: "parentesis-precedencia",
          requires: ["expresiones-aritmeticas", "precedencia-operatoria"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-operadores-2-e3",
          prompt: "Completá la expresión para que x valga 20:",
          codeTemplate: ["INICIO", "  x <- ___ * 4", "  ESCRIBIR x", "FIN"],
          blanks: [{ options: ["(2 * 3)", "2 + 3", "(2 + 3)"], correctIndex: 2 }],
          explanation:
            "Con paréntesis, (2 + 3) da 5 y 5 * 4 da 20; sin paréntesis se multiplica primero. El error típico es olvidar los paréntesis y obtener 14.",
          concept: "parentesis-precedencia",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "precedencia-operatoria",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-operadores-2-e4",
          prompt: "En la expresión 10 - 3 + 2, ¿cuál es el resultado y por qué?",
          options: [
            "12, porque se suma 10 + 2 y se ignora el 3",
            "9, resolviendo de izquierda a derecha",
            "5, porque primero se suma 3 + 2",
            "2, porque se resta 10 - 3 - 2"
          ],
          correctIndex: 1,
          explanation:
            "La resta y la suma tienen el mismo nivel, así que se resuelven de izquierda a derecha: 10 - 3 = 7 y 7 + 2 = 9. El error típico es sumar primero 3 + 2 por leerlo al revés.",
          concept: "precedencia-operatoria",
          requires: ["expresiones-aritmeticas"]
        }
      ]
    },
    {
      id: "pseudo-operadores-3",
      title: "Escribir con MOD",
      summary:
        "MOD devuelve el resto de una división entera. Se escribe entre dos valores y se puede guardar o mostrar.",
      cards: [
        {
          title: "Qué es MOD",
          text: "MOD devuelve el resto de una división entera: 7 MOD 2 da 1 porque 7 dividido 2 es 3 y sobra 1.",
          code: [
            "INICIO",
            "  r <- 7 MOD 2",
            "  ESCRIBIR r",
            "FIN"
          ],
          output: ["1"],
          visual: "remainder",
          teaches: [
            "operador-mod",
            "escritura-operadores",
            "expresiones-aritmeticas",
            "asignacion",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          title: "Pensar la división entera",
          text: "Antes de usar MOD, pensá la división entera: 9 dividido 3 es 3 y sobra 0, así que 9 MOD 3 da 0. Con 10 dividido 3, el resto es 1.",
          visual: "remainder",
          teaches: ["operador-mod"]
        },
        {
          title: "Escribir el resto",
          text: "MOD se escribe entre dos números o expresiones, como 17 MOD 5. El resultado se puede guardar en una variable o mostrar con ESCRIBIR.",
          visual: "remainder",
          teaches: ["operador-mod", "escritura-operadores"]
        }
      ],
      soundscape: "machine",
      difficulty: 73,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-operadores-3-e1",
          prompt: "¿Cuánto vale 10 MOD 3?",
          options: ["0", "3", "1", "10"],
          correctIndex: 2,
          explanation:
            "10 dividido 3 da 3 y sobra 1, así que MOD devuelve 1. El error típico es responder el 3 de la división en lugar del resto.",
          concept: "operador-mod",
          requires: []
        },
        {
          kind: "predict_output",
          id: "pseudo-operadores-3-e2",
          prompt: "¿Qué resto guarda r con 17 MOD 5?",
          code: ["INICIO", "  r <- 17 MOD 5", "  ESCRIBIR r", "FIN"],
          acceptedOutputs: ["2"],
          explanation:
            "17 dividido 5 da 3 y sobran 2, así que r vale 2. El error típico es quedarse con el 3 de la división y olvidar que MOD entrega el resto.",
          concept: "operador-mod",
          requires: [
            "variables",
            "asignacion",
            "escritura-operadores",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "pseudo-operadores-3-e3",
          prompt: "Completá el operador que devuelve el resto de 14 dividido 4:",
          codeTemplate: ["INICIO", "  resto <- 14 ___ 4", "  ESCRIBIR resto", "FIN"],
          blanks: [{ options: ["MOD", "-", "*"], correctIndex: 0 }],
          explanation:
            "Para obtener el resto de 14 dividido 4 se usa MOD, que da 2. El error típico es restar 4 a 14 y quedarse con 10.",
          concept: "operador-mod",
          requires: [
            "variables",
            "asignacion",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-operadores-3-e4",
          prompt: "¿Qué operación conviene para saber cuánto sobra al repartir 13 en grupos de 4?",
          options: [
            "13 MOD 4, porque da 3 y no sobra nada",
            "13 - 4, porque sobra 9",
            "13 + 4, porque sobra 17",
            "13 MOD 4, porque sobra 1"
          ],
          correctIndex: 3,
          explanation:
            "MOD devuelve exactamente lo que sobra al repartir en grupos iguales: 13 MOD 4 da 1. El error típico es usar una resta suelta o confundir el resto con el 3 de la división.",
          concept: "operador-mod",
          requires: ["expresiones-aritmeticas"]
        }
      ]
    },
    {
      id: "s1-condiciones",
      title: "Comparar y combinar",
      summary:
        "Una comparación devuelve verdadero o falso. Se usan >, <, >=, <=, == y !=, y se pueden combinar con Y, O y NO.",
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
          text: "Las comparaciones pueden usar variables.",
          code: [
            "INICIO",
            "  a <- 4",
            "  b <- 9",
            "  ESCRIBIR a < b",
            "FIN"
          ],
          output: ["verdadero"],
          visual: "true-false",
          teaches: ["comparaciones", "variables"]
        },
        {
          title: "Combinar condiciones",
          text: "Podés unir comparaciones con Y, O y NO. Y exige que las dos sean verdaderas, O que alcance una, y NO invierte verdadero por falso.",
          visual: "logic-gates",
          teaches: ["operadores-logicos"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 74,
      exercises: [
        {
          kind: "mc",
          id: "s1-condiciones-e1",
          prompt: "Si a <- 4 y b <- 9, ¿qué comparación es verdadera?",
          options: ["a < b", "a == b", "a > b", "a >= b"],
          correctIndex: 0,
          explanation:
            "4 es menor que 9, así que a < b es verdadero; las demás comparaciones dan falso. El error típico es confundir el signo y elegir a > b.",
          concept: "comparaciones",
          requires: ["variables", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "s1-condiciones-e2",
          prompt: "Completá la comparación que da verdadero si a y b valen lo mismo:",
          codeTemplate: ["INICIO", "  a <- 5", "  b <- 5", "  ESCRIBIR a ___ b", "FIN"],
          blanks: [{ options: ["<-", "==", ">"], correctIndex: 1 }],
          explanation:
            "== compara si dos valores son iguales y con 5 y 5 da verdadero. El error típico es usar <-, que guarda un valor en lugar de comparar.",
          concept: "comparaciones",
          requires: ["variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "predict_output",
          id: "s1-condiciones-e3",
          prompt: "Con a <- 3 y b <- 7, ¿qué valor booleano muestra ESCRIBIR a < b?",
          code: ["INICIO", "  a <- 3", "  b <- 7", "  ESCRIBIR a < b", "FIN"],
          acceptedOutputs: ["verdadero"],
          explanation:
            "3 < 7 es verdadero, así que ESCRIBIR muestra la palabra verdadero. El error típico es responder en inglés o escribir la comparación en lugar del resultado.",
          concept: "comparaciones",
          requires: ["variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "s1-condiciones-e4",
          prompt: "Si a <- 5 y b <- 8, ¿qué expresión es verdadera?",
          options: [
            "a > b O b < a",
            "a < b Y b > 0",
            "NO (a < b)",
            "a == b Y a < b"
          ],
          correctIndex: 1,
          explanation:
            "a < b es verdadero y b > 0 también, así que la combinación con Y resulta verdadera. El error típico es confundir Y con O o aplicar mal el NO.",
          concept: "operadores-logicos",
          requires: [
            "variables",
            "asignacion",
            "comparaciones",
            "parentesis-precedencia"
          ]
        }
      ]
    },
    {
      id: "pseudo-operadores-5",
      title: "Operadores combinados",
      summary:
        "Esta fase mezcla cuentas, paréntesis, MOD, comparaciones y lógica con variables y entrada.",
      cards: [
        {
          title: "Una expresión completa",
          text: "Podés mezclar cuentas, paréntesis y comparaciones en una misma línea.",
          code: [
            "INICIO",
            "  a <- (9 - 1) / 2",
            "  ESCRIBIR a == 4",
            "FIN"
          ],
          output: ["verdadero"],
          visual: "arithmetic-operators",
          teaches: [
            "operadores-combinados",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "comparaciones",
            "asignacion",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          title: "MOD junto al resto",
          text: "MOD se puede combinar con sumas y restas: 10 + 7 MOD 5 da 12 porque primero se calcula 7 MOD 5 y después la suma.",
          visual: "remainder",
          teaches: ["operadores-combinados", "operador-mod", "precedencia-operatoria"]
        },
        {
          title: "Leer y comparar",
          text: "Un dato leído se puede operar y comparar como cualquier otro valor. Si la persona escribe \"8\", mirá qué muestra el programa.",
          code: [
            "INICIO",
            "  LEER n",
            "  ESCRIBIR n MOD 2 == 0",
            "FIN"
          ],
          output: ["verdadero"],
          visual: "true-false",
          teaches: ["operadores-combinados"]
        }
      ],
      soundscape: "engine",
      difficulty: 75,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-operadores-5-e5",
          prompt: "¿Qué número resulta de restar y dividir con paréntesis?",
          code: ["INICIO", "  total <- (10 - 2) / 4", "  ESCRIBIR total", "FIN"],
          acceptedOutputs: ["2"],
          explanation:
            "Primero se resuelve el paréntesis 10 - 2 = 8 y después 8 / 4 da 2. El error típico es restar después de dividir o dividir 2 / 4 por leer al revés.",
          concept: "operadores-combinados",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "parentesis-precedencia",
            "precedencia-operatoria",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "predict_output",
          id: "pseudo-operadores-5-e2",
          prompt: "Si la persona escribe \"8\", ¿qué resultado lógico muestra el algoritmo?",
          code: [
            "INICIO",
            "  LEER n",
            "  ESCRIBIR (n MOD 2 == 0) Y n > 5",
            "FIN"
          ],
          acceptedOutputs: ["verdadero"],
          explanation:
            "Con n = 8, n MOD 2 da 0 y la comparación es verdadera; además 8 > 5 es verdadero, así que el Y da verdadero. El error típico es evaluar el Y como si alcanzara una sola parte verdadera.",
          concept: "operadores-combinados",
          requires: [
            "leer-entrada",
            "variables",
            "operador-mod",
            "comparaciones",
            "operadores-logicos",
            "parentesis-precedencia",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "pseudo-operadores-5-e3",
          prompt: "Completá el operador para que x valga 3:",
          codeTemplate: ["INICIO", "  x <- 1 + 12 ___ 5", "  ESCRIBIR x", "FIN"],
          blanks: [{ options: ["*", "-", "MOD"], correctIndex: 2 }],
          explanation:
            "Con MOD, 12 MOD 5 da 2 y 1 + 2 da 3. El error típico es elegir la resta o la multiplicación y obtener 8 o 61.",
          concept: "operadores-combinados",
          requires: [
            "variables",
            "asignacion",
            "expresiones-aritmeticas",
            "operador-mod",
            "precedencia-operatoria",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-operadores-5-e4",
          prompt: "Si a <- 6 y b <- 4, ¿qué expresión es verdadera?",
          options: [
            "a < b O a == b",
            "NO (a > b)",
            "a > b Y NO a == b",
            "a == b Y b < a"
          ],
          correctIndex: 2,
          explanation:
            "a > b es verdadero y NO a == b también, porque 6 y 4 son distintos, así que el Y da verdadero. El error típico es olvidar el NO o cambiar el Y por un O.",
          concept: "operadores-combinados",
          requires: [
            "variables",
            "asignacion",
            "comparaciones",
            "operadores-logicos",
            "parentesis-precedencia"
          ]
        },
        {
          kind: "write_code",
          id: "pseudo-operadores-5-e6",
          prompt: "Leé el precio de una entrada y después cuántas se compran. Mostrá el total sumando 10 de envío.",
          tests: [
            { inputs: ["50", "2"], output: ["110"] },
            { inputs: ["30", "4"], output: ["130"] },
            { inputs: ["7", "1"], output: ["17"] }
          ],
          solution: [
            "INICIO",
            "  LEER precio",
            "  LEER cantidad",
            "  ESCRIBIR precio * cantidad + 10",
            "FIN"
          ],
          explanation: "Primero se multiplica y después se suma el envío, una sola vez. El error típico es agrupar la cantidad con el envío y multiplicar de más.",
          concept: "expresiones-aritmeticas",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada"]
        }
      ]
    }
  ]
};
