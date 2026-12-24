import type { Topic } from "@learn/shared";

/** Condicionales */
export const condicionales: Topic = {
  id: "pseudo-condicionales",
  title: "Condicionales",
  description: "Decisiones con SI, SI NO y el operador MOD.",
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
    }
  ]
};
