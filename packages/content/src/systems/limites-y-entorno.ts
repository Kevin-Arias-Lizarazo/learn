import type { Topic } from "@learn/shared";

/** Límites y entorno */
export const limitesYEntorno: Topic = {
  id: "tgs-limites-y-entorno",
  title: "Límites y entorno",
  description: "Dónde termina el sistema y qué queda afuera, en el entorno.",
  lessons: [
    {
      id: "tgs-l4",
      title: "Límites y entorno",
      summary:
        "El límite marca qué es parte del sistema y qué queda afuera, en el entorno. Definirlo antes de programar evita que el proyecto crezca sin rumbo.",
      cards: [
        {
          title: "Dentro y fuera",
          text: "Un sistema tiene un límite que lo separa del entorno. En una app de delivery, el pedido entra al sistema; el restaurante, la red y el repartidor quedan afuera.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        },
        {
          title: "El límite de una app",
          text: "Antes de programar, definí qué resuelve tu app y qué queda en el entorno. Si la app de delivery no cobra, los pagos viven afuera.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        },
        {
          title: "El entorno",
          text: "El entorno son otros sistemas, personas y redes que rodean al sistema. Tu app de delivery depende del restaurante, del repartidor y de la conexión.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 4,
      exercises: [
        {
          kind: "mc",
          id: "tgs-l3-e2",
          prompt: "¿Por qué conviene definir el LÍMITE de un sistema de software antes de programarlo?",
          options: [
            "Para que el programa compile más rápido",
            "Para saber qué resuelve el programa y qué queda fuera (en el entorno)",
            "Para que la interfaz sea más bonita",
            "No conviene: el límite se descubre programando"
          ],
          correctIndex: 1,
          explanation:
            "El límite define el alcance: qué entra en el diseño y qué se asume externo. Sin límite claro, el proyecto crece sin rumbo (scope creep).",
          concept: "limites-sistema",
          requires: ["software-como-sistema", "definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-l4-e1",
          prompt: "En una app de pedidos, ¿qué queda en el entorno?",
          options: [
            "El pedido del usuario",
            "Los restaurantes y la red",
            "La función que calcula el total",
            "La pantalla de inicio"
          ],
          correctIndex: 1,
          explanation:
            "El entorno son los sistemas y actores externos que rodean a la app: restaurantes, repartidores y la red. El pedido y las funciones son parte del sistema.",
          concept: "limites-sistema",
          requires: ["software-como-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-l4-e2",
          prompt: "¿Qué pasa si el límite de un proyecto no está claro?",
          options: [
            "El proyecto crece sin rumbo",
            "El programa compila más rápido",
            "La app tiene más colores",
            "El sistema pierde todas sus entradas"
          ],
          correctIndex: 0,
          explanation:
            "Sin un límite claro no se sabe qué entra en el trabajo y qué se asume externo; el alcance se desborda (scope creep).",
          concept: "limites-sistema",
          requires: ["software-como-sistema"]
        }
      ]
    }
  ]
};
