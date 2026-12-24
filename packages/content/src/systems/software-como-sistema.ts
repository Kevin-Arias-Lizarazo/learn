import type { Topic } from "@learn/shared";

/** El software como sistema */
export const softwareComoSistema: Topic = {
  id: "tgs-software-como-sistema",
  title: "El software como sistema",
  description: "El software también es un sistema: entradas, procesos, salidas y subsistemas.",
  lessons: [
    {
      id: "tgs-l3",
      title: "El software es un sistema",
      summary:
        "El software es un sistema: tiene entradas (datos del usuario), procesos (funciones que transforman) y salidas (pantallas, reportes). Además se divide en subsistemas como pantallas, datos y lógica de negocio.",
      cards: [
        {
          title: "Software como sistema",
          text: "Una app también recibe datos, los procesa y devuelve pantallas o informes. Pensá el programa como un sistema: tiene propósito, partes y reglas de funcionamiento claras.",
          visual: "software-system",
          teaches: ["software-como-sistema"]
        },
        {
          title: "Entrada, proceso y salida en una app",
          text: "En una app de delivery, el pedido que cargás es la entrada; las funciones que calculan todo son el proceso; el seguimiento y la notificación son la salida.",
          visual: "input-process-output",
          teaches: ["software-como-sistema", "entrada-proceso-salida"]
        },
        {
          title: "Módulos anidados",
          text: "Una app se divide en subsistemas: pantallas, datos y lógica de negocio. Cada uno tiene su tarea y entre todos cumplen el objetivo de la app.",
          visual: "nested-subsystems",
          teaches: ["software-como-sistema", "subsistemas"]
        }
      ],
      soundscape: "network",
      difficulty: 3,
      exercises: [
        {
          kind: "mc",
          id: "tgs-l3-e1",
          prompt: "En una app de delivery, ¿qué es la ENTRADA del sistema?",
          options: [
            "El repartidor que llega a la puerta",
            "El pedido que hace el usuario",
            "La notificación 'tu pedido llegó'",
            "La base de datos de restaurantes"
          ],
          correctIndex: 1,
          explanation:
            "La entrada es lo que el sistema recibe para procesar: el pedido. El repartidor y los restaurantes son parte del entorno o de otros sistemas.",
          concept: "entrada-proceso-salida",
          requires: ["software-como-sistema", "definicion-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-l3-e3",
          prompt: "Completa la analogía sistema en una app:",
          codeTemplate: [
            "ENTRADA  → los ___ que el usuario carga",
            "PROCESO  → las ___ que transforman esos datos",
            "SALIDA   → las ___ que muestra la app"
          ],
          blanks: [
            { options: ["datos", "funciones", "pantallas"], correctIndex: 0 },
            { options: ["pantallas", "funciones", "datos"], correctIndex: 1 },
            { options: ["funciones", "pantallas", "entradas"], correctIndex: 1 }
          ],
          explanation:
            "La correspondencia clásica en software: datos entran, funciones los transforman, pantallas/informes salen. Esta tríada aparece en toda app que hagas.",
          concept: "software-como-sistema",
          requires: ["entrada-proceso-salida"]
        },
        {
          kind: "mc",
          id: "tgs-l3-e5",
          prompt: "En una app, las pantallas, los datos y la lógica son…",
          options: [
            "Partes que no se relacionan",
            "Subsistemas de la app",
            "El entorno de la app",
            "El objetivo de la app"
          ],
          correctIndex: 1,
          explanation:
            "Cada parte resuelve una tarea propia dentro del sistema mayor: son subsistemas que aportan al objetivo de la app.",
          concept: "software-como-sistema",
          requires: ["subsistemas"]
        }
      ]
    }
  ]
};
