import type { Topic } from "@learn/shared";

/** Modelar un sistema */
export const modelarUnSistema: Topic = {
  id: "tgs-modelar-un-sistema",
  title: "Modelar un sistema",
  description: "Cómo pensar y modelar un sistema antes de programar.",
  lessons: [
    {
      id: "tgs-l5",
      title: "Pensar el sistema antes de programar",
      summary:
        "Antes de escribir código, analizá el sistema: definí el objetivo, identificá entradas, proceso y salidas, y marcá el límite. Recién al final decidí cómo implementarlo.",
      cards: [
        {
          title: "Primero el objetivo",
          text: "Antes de escribir código, decí en una frase qué problema resuelve el sistema y para quién. Ese objetivo guía todas las decisiones que siguen.",
          visual: "software-system",
          teaches: ["analisis-antes-codigo"]
        },
        {
          title: "Mirar el flujo completo",
          text: "Después identificá entradas, proceso y salidas. Si podés contar el sistema como una historia de principio a fin, ya tenés su flujo completo.",
          visual: "input-process-output",
          teaches: ["analisis-antes-codigo", "entrada-proceso-salida"]
        },
        {
          title: "Recién después, cómo",
          text: "Con el objetivo, el flujo y el límite claros, recién ahí elegís herramientas y escribís código. Programar sin ese mapa es avanzar a ciegas.",
          visual: "boundary-environment",
          teaches: ["analisis-antes-codigo", "limites-sistema"]
        }
      ],
      soundscape: "engine",
      difficulty: 5,
      exercises: [
        {
          kind: "order_steps",
          id: "tgs-l3-e4",
          prompt: "Ordená los pasos para analizar un sistema antes de programarlo:",
          steps: [
            "Definir el objetivo del sistema",
            "Identificar entradas, proceso y salidas",
            "Marcar el límite: qué queda dentro y qué fuera",
            "Recién ahí, decidir cómo implementarlo"
          ],
          explanation:
            "Primero QUÉ y PARA QUÉ (objetivo, flujo, límite), después CÓMO (implementación). Saltar directo al código es programar a ciegas.",
          concept: "analisis-antes-codigo",
          requires: ["limites-sistema", "entrada-proceso-salida", "software-como-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-l5-e1",
          prompt: "¿Cuál es el primer paso para analizar un sistema antes de programarlo?",
          options: [
            "Definir el objetivo del sistema",
            "Elegir el lenguaje de programación",
            "Dibujar la pantalla final",
            "Escribir las funciones principales"
          ],
          correctIndex: 0,
          explanation:
            "Primero se define para qué existe el sistema. Sin objetivo claro, el resto de las decisiones no tiene rumbo.",
          concept: "analisis-antes-codigo",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-l5-e2",
          prompt: "¿Qué conviene decidir recién al final del análisis?",
          options: [
            "Cómo se va a implementar",
            "Cuál es el objetivo",
            "Qué recibe el sistema",
            "Dónde está el límite"
          ],
          correctIndex: 0,
          explanation:
            "Objetivo, flujo y límite son el QUÉ y el PARA QUÉ. La implementación (el CÓMO) viene después.",
          concept: "analisis-antes-codigo",
          requires: ["limites-sistema"]
        }
      ]
    }
  ]
};
