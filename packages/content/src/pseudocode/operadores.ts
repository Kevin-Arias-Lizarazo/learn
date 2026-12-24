import type { Topic } from "@learn/shared";

/** Operadores */
export const operadores: Topic = {
  id: "pseudo-operadores",
  title: "Operadores",
  description: "Cuentas y comparaciones para calcular y decidir.",
  lessons: [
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
    }
  ]
};
