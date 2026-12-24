import type { Topic } from "@learn/shared";

/** Qué es un sistema */
export const queEsUnSistema: Topic = {
  id: "tgs-que-es-un-sistema",
  title: "Qué es un sistema",
  description: "Qué es un sistema: partes que se relacionan para lograr un objetivo.",
  lessons: [
    {
      id: "tgs-l1",
      title: "¿Qué es un sistema?",
      summary:
        "Un sistema es un conjunto de partes que se relacionan entre sí para lograr un objetivo. Ninguna parte vale sola: una rueda no transporta, el auto sí. Todo sistema tiene entradas (lo que recibe), procesos (lo que transforma) y salidas (lo que produce), y la salida vuelve al entorno como una nueva entrada.",
      cards: [
        {
          title: "Partes que se conectan",
          text: "Mirá una bici: ruedas, pedales y cadena. Sueltas no sirven; conectadas te llevan a destino. Un sistema son partes que se relacionan para lograr un objetivo.",
          visual: "parts-to-system",
          teaches: ["definicion-sistema"]
        },
        {
          title: "Entrada, proceso y salida",
          text: "Pensá en un pedido a una cocina: entra tu orden, la cocina la transforma y sale el plato. Todo sistema recibe algo, lo procesa y devuelve un resultado.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida"]
        },
        {
          title: "Más que la suma",
          text: "Un auto no es solo chapa, ruedas y motor: aparece la propiedad de transportar, que ninguna pieza tiene sola. Cuando las partes trabajan juntas, surge algo nuevo.",
          visual: "parts-to-system",
          teaches: ["definicion-sistema"]
        },
        {
          title: "La salida vuelve al entorno",
          text: "El entorno es todo lo que rodea al sistema. La salida vuelve ahí, el entorno reacciona y genera una entrada nueva. Por eso un sistema funciona como un ciclo.",
          visual: "feedback-loop",
          teaches: ["ciclo-sistema"]
        }
      ],
      soundscape: "orbit",
      difficulty: 1,
      exercises: [
        {
          kind: "mc",
          id: "tgs-l1-e1",
          prompt: "¿Cuál de estos es un sistema según la definición?",
          options: [
            "Una pila de ladrillos sueltos",
            "Un equipo de música: piezas conectadas que producen sonido",
            "Una lista de compras",
            "Un número grande"
          ],
          correctIndex: 1,
          explanation:
            "Lo que hace a un sistema no son las partes sino sus RELACIONES orientadas a un objetivo. El equipo produce sonido porque sus partes interactúan; la pila de ladrillos no interactúa.",
          concept: "definicion-sistema",
          requires: []
        },
        {
          kind: "mc",
          id: "tgs-l1-e2",
          prompt: "En un sistema, ¿qué son las entradas?",
          options: [
            "Lo que el sistema produce hacia afuera",
            "Lo que el sistema recibe del entorno para procesar",
            "Las partes internas del sistema",
            "El objetivo del sistema"
          ],
          correctIndex: 1,
          explanation:
            "Entrada → proceso → salida es el flujo básico: el sistema recibe algo del entorno (datos, materia, energía), lo transforma y devuelve un resultado.",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-l1-e3",
          prompt: "Completa el flujo básico de todo sistema:",
          codeTemplate: ["___ → PROCESO → ___", "(lo que entra)      (lo que sale)"],
          blanks: [
            { options: ["ENTRADA", "SALIDA", "OBJETIVO"], correctIndex: 0 },
            { options: ["SALIDA", "ENTRADA", "PROCESO"], correctIndex: 0 }
          ],
          explanation:
            "El esquema canónico: ENTRADA → PROCESO → SALIDA. Ejemplo: pedidos (entrada) → cocina (proceso) → plato servido (salida).",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema"]
        },
        {
          kind: "order_steps",
          id: "tgs-l1-e4",
          prompt: "Ordená el ciclo de funcionamiento de un sistema:",
          steps: [
            "El sistema recibe una entrada del entorno",
            "El proceso transforma la entrada",
            "El sistema produce una salida",
            "La salida vuelve al entorno y puede generar una nueva entrada"
          ],
          explanation:
            "Es un ciclo: la salida vuelve al entorno, el entorno reacciona y alimenta nuevas entradas. Por eso se piensa en sistemas como ciclos, no líneas.",
          concept: "ciclo-sistema",
          requires: ["entrada-proceso-salida"]
        }
      ]
    }
  ]
};
