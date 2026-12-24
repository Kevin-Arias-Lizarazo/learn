import type { Topic } from "@learn/shared";

/** Retroalimentación */
export const retroalimentacion: Topic = {
  id: "tgs-retroalimentacion",
  title: "Retroalimentación",
  description: "La salida que vuelve como entrada: cómo un sistema corrige su rumbo o amplifica un cambio.",
  lessons: [
    {
      id: "tgs-retroalimentacion-1",
      title: "La salida vuelve",
      summary:
        "En la retroalimentación, la salida vuelve a entrar al sistema para ajustar lo que sigue. Mirar, ajustar y volver a mirar forma un lazo que se repite.",
      cards: [
        {
          title: "La salida vuelve a entrar",
          text: "Abrís la ducha y el agua sale fría; girás la canilla y volvés a sentir. La salida (la temperatura) vuelve como entrada para ajustar: eso es retroalimentación.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion"]
        },
        {
          title: "Un lazo que se repite",
          text: "Mirar, ajustar y volver a mirar forma un lazo de retroalimentación. El lazo se repite hasta que el resultado se acerca a lo que buscás.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion"]
        },
        {
          title: "En la cocina",
          text: "El cocinero prueba la salsa, le agrega sal y vuelve a probar. Cada prueba es una salida que vuelve como entrada antes de servir el plato.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion"]
        },
        {
          title: "Para qué sirve",
          text: "La retroalimentación sirve para corregir el rumbo mientras el sistema funciona. Sin ella, un sistema sigue haciendo lo mismo aunque el resultado no sea el buscado.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion"]
        }
      ],
      soundscape: "engine",
      difficulty: 21,
      exercises: [
        {
          kind: "mc",
          id: "tgs-retroalimentacion-1-e1",
          prompt: "En la ducha, girás la canilla, sentís de nuevo el agua y volvés a ajustar. ¿Qué es eso?",
          options: [
            "Un componente que reemplaza a la canilla",
            "Retroalimentación: la salida vuelve como entrada",
            "Una entrada que no tiene salida en el sistema",
            "Un límite que separa el agua del entorno"
          ],
          correctIndex: 1,
          explanation:
            "La temperatura que sentís es la salida y vuelve como entrada para ajustar la canilla: eso es retroalimentación. No es una entrada cualquiera: es información que vuelve del propio resultado.",
          concept: "retroalimentacion",
          requires: ["entrada-proceso-salida"]
        },
        {
          kind: "mc",
          id: "tgs-retroalimentacion-1-e2",
          prompt: "El cocinero prueba la salsa y agrega sal. ¿Qué es la prueba en el lazo?",
          options: [
            "La salida que vuelve como entrada para ajustar",
            "El proceso que mezcla los tomates con la cebolla",
            "El objetivo del sistema de la cocina",
            "La entrada inicial que llega del proveedor"
          ],
          correctIndex: 0,
          explanation:
            "Probar la salsa es recibir un resultado que vuelve como entrada para corregir el sabor. Los tomates que llegan del proveedor son la entrada inicial del flujo.",
          concept: "retroalimentacion",
          requires: ["entrada-proceso-salida"]
        },
        {
          kind: "fill_blank",
          id: "tgs-retroalimentacion-1-e3",
          prompt: "Completá la definición de retroalimentación:",
          codeTemplate: [
            "La retroalimentación es la ___ que vuelve como ___ para ajustar el sistema."
          ],
          blanks: [
            { options: ["Pregunta", "Entrada", "Salida"], correctIndex: 2 },
            { options: ["Entrada", "Moneda", "Fecha"], correctIndex: 0 }
          ],
          explanation:
            "La salida vuelve como entrada para ajustar el funcionamiento del sistema. Si la salida no vuelve, no hay retroalimentación.",
          concept: "retroalimentacion",
          requires: ["entrada-proceso-salida", "flujo-sistema"]
        },
        {
          kind: "order_steps",
          id: "tgs-retroalimentacion-1-e4",
          prompt: "Ordená el lazo de la ducha con la que regulás la temperatura:",
          steps: [
            "Sentís la temperatura del agua",
            "Comparás con la temperatura que querés",
            "Movés la canilla para corregir",
            "Volvés a sentir la temperatura del agua"
          ],
          explanation:
            "La temperatura sentida vuelve como entrada, se compara con lo que querés y se ajusta la canilla: eso cierra el lazo. El lazo se repite hasta acercarse a la temperatura buscada.",
          concept: "retroalimentacion",
          requires: ["entrada-proceso-salida"]
        }
      ]
    },
    {
      id: "tgs-retroalimentacion-2",
      title: "Reconocer la retroalimentación",
      summary:
        "Para reconocer si hay retroalimentación, buscá si el resultado se usa como entrada nueva. Si el resultado no vuelve, solo hay un flujo simple.",
      cards: [
        {
          title: "Flujo simple y flujo que vuelve",
          text: "Una lámpara que encendés y apagás no usa el resultado para ajustarse: es un flujo simple. Un técnico de fútbol que mira el resultado y cambia jugadores usa retroalimentación.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion"]
        },
        {
          title: "La vuelta está en el resultado",
          text: "Para reconocer la retroalimentación, buscá si el resultado se usa como entrada nueva. Si el resultado no vuelve, solo hay un flujo de entrada a salida.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion"]
        },
        {
          title: "Vuelve con demora",
          text: "El resultado puede volver enseguida, como en la ducha, o tardar, como la cosecha que te dice si la temporada fue buena. Aun con demora, la salida vuelve como entrada.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion"]
        }
      ],
      soundscape: "engine",
      difficulty: 22,
      exercises: [
        {
          kind: "mc",
          id: "tgs-retroalimentacion-2-e1",
          prompt: "¿Cuál de estos casos es retroalimentación?",
          options: [
            "Una lámpara que se prende y se apaga con un botón fijo",
            "Una llave que abre la canilla una sola vez al día",
            "Un cartel que muestra el nombre de una calle siempre igual",
            "Un técnico de fútbol que cambia jugadores según el resultado"
          ],
          correctIndex: 3,
          explanation:
            "El técnico usa el resultado del partido como entrada para cambiar su plan: la salida vuelve al sistema. La lámpara y el cartel no ajustan nada según su resultado.",
          concept: "retroalimentacion",
          requires: ["retroalimentacion"]
        },
        {
          kind: "mc",
          id: "tgs-retroalimentacion-2-e2",
          prompt: "Una cosecha tarda meses en decir si la temporada fue buena. ¿Qué significa eso para la retroalimentación?",
          options: [
            "Que la salida puede volver con demora y aun así servir para ajustar",
            "Que si la salida tarda un tiempo ya no cuenta como retroalimentación",
            "Que la cosecha no tiene entradas ni salidas que la conecten",
            "Que el sistema deja de necesitar el resultado cuando tarda"
          ],
          correctIndex: 0,
          explanation:
            "La información del resultado puede volver tarde y todavía sirve para ajustar la próxima temporada. Que sea lenta no la convierte en un flujo sin vuelta.",
          concept: "retroalimentacion",
          requires: ["retroalimentacion", "ciclo-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-retroalimentacion-2-e3",
          prompt: "¿Cuál de estos sistemas trabaja solo con un flujo simple, sin usar su resultado?",
          options: [
            "Una ducha que vuelve a sentir el agua que dejó salir",
            "Una lámpara que se prende con un botón y no cambia según su luz",
            "Un equipo que cambia su táctica según el marcador del partido",
            "Una panadería que agrega sal según prueba la masa"
          ],
          correctIndex: 1,
          explanation:
            "La lámpara no usa su resultado como entrada nueva: solo hay un flujo simple. Los otros tres casos ajustan lo que hacen con lo que devuelve el sistema.",
          concept: "retroalimentacion",
          requires: ["retroalimentacion"]
        },
        {
          kind: "predict_output",
          id: "tgs-retroalimentacion-2-e4",
          prompt: "¿Cómo se llama la salida que vuelve como entrada para ajustar el sistema? Escribí una palabra.",
          code: ["La salida que vuelve como entrada para ajustar es la ___."],
          acceptedOutputs: ["retroalimentación", "retroalimentacion"],
          explanation: "Cuando la salida vuelve como entrada para corregir lo que sigue, hay retroalimentación. Un flujo simple no tiene esa vuelta.",
          concept: "retroalimentacion",
          requires: ["retroalimentacion"]
        }
      ]
    },
    {
      id: "tgs-retroalimentacion-3",
      title: "Negativa y positiva",
      summary:
        "La retroalimentación negativa corrige el resultado que se aleja del objetivo. La positiva refuerza el mismo cambio y lo amplifica, para bien o para mal.",
      cards: [
        {
          title: "Retroalimentación negativa",
          text: "Cuando el resultado se aleja del objetivo, la corrección lo trae de vuelta: eso es retroalimentación negativa. Si el horno de barro se enfría, le agregás leña hasta que vuelve al calor buscado.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion-negativa"]
        },
        {
          title: "Retroalimentación positiva",
          text: "Cuando el resultado refuerza el mismo cambio, el efecto crece: eso es retroalimentación positiva. Un rumor que cada vez más gente repite se agranda con cada repetición.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion-positiva"]
        },
        {
          title: "Corrige o amplifica",
          text: "La negativa busca acercar el sistema a su objetivo: corrige. La positiva amplifica el cambio: refuerza lo que ya está pasando, para bien o para mal.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion-negativa", "retroalimentacion-positiva"]
        },
        {
          title: "Positiva no siempre es buena",
          text: "Que la retroalimentación sea positiva no significa que sea buena: un rumor que crece es un problema. La negativa no es mala: es la que acerca al objetivo.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion-negativa", "retroalimentacion-positiva"]
        }
      ],
      soundscape: "engine",
      difficulty: 23,
      exercises: [
        {
          kind: "mc",
          id: "tgs-retroalimentacion-3-e1",
          prompt: "El horno de barro se enfría y le agregás leña hasta volver al calor buscado. ¿Qué tipo de retroalimentación es?",
          options: [
            "Un flujo simple sin ninguna vuelta del resultado",
            "Un límite que impide la entrada de leña al horno",
            "Negativa: corrige el resultado que se alejó del objetivo",
            "Positiva: amplifica el cambio que ya está pasando"
          ],
          correctIndex: 2,
          explanation:
            "La corrección acerca el horno al calor buscado: retroalimentación negativa. La positiva no corrige: refuerza el mismo cambio que ya ocurre.",
          concept: "retroalimentacion-negativa",
          requires: ["retroalimentacion"]
        },
        {
          kind: "mc",
          id: "tgs-retroalimentacion-3-e2",
          prompt: "Un rumor que cada vez más gente repite se va agrandando. ¿Qué tipo de retroalimentación es?",
          options: [
            "Negativa: corrige el rumor hasta dejarlo en nada",
            "Un flujo simple que no depende del resultado",
            "Un objetivo que el sistema cambia sin vuelta",
            "Positiva: refuerza el mismo cambio y lo hace crecer"
          ],
          correctIndex: 3,
          explanation:
            "Cada repetición refuerza el rumor y lo agranda: retroalimentación positiva. La negativa traería el efecto de vuelta hacia un objetivo.",
          concept: "retroalimentacion-positiva",
          requires: ["retroalimentacion"]
        },
        {
          kind: "mc",
          id: "tgs-retroalimentacion-3-e3",
          prompt: "¿Qué diferencia a la retroalimentación negativa de la positiva?",
          options: [
            "La negativa corrige hacia el objetivo y la positiva amplifica el cambio",
            "La negativa amplifica el cambio y la positiva corrige hacia el objetivo",
            "La negativa no tiene vuelta y la positiva sí tiene vuelta",
            "La negativa se usa en máquinas y la positiva solo en personas"
          ],
          correctIndex: 0,
          explanation:
            "La negativa reduce la diferencia con el objetivo y la positiva agranda el cambio. Invertir sus nombres confunde la que corrige con la que refuerza.",
          concept: "retroalimentacion-negativa",
          requires: ["retroalimentacion-negativa", "retroalimentacion-positiva"]
        },
        {
          kind: "order_steps",
          id: "tgs-retroalimentacion-3-e4",
          prompt: "Ordená un ejemplo de retroalimentación negativa al estudiar:",
          steps: [
            "Resolvés unos ejercicios de práctica",
            "Comparás tus respuestas con las correctas",
            "Repasás los temas en los que te equivocaste",
            "Volvés a resolver ejercicios para ver si mejoraste"
          ],
          explanation:
            "Mirar el resultado, compararlo con el objetivo y corregir: así trabaja la retroalimentación negativa. El lazo sigue hasta acercarse al resultado buscado.",
          concept: "retroalimentacion-negativa",
          requires: ["retroalimentacion"]
        }
      ]
    },
    {
      id: "tgs-retroalimentacion-4",
      title: "Un caso nuevo: la app que aprende",
      summary:
        "Una app de transporte usa las dos vueltas: corrige cuando un viaje tarda y amplifica con descuentos a quien más pide. Recibir la vuelta no decide por vos.",
      cards: [
        {
          title: "La app que corrige",
          text: "Cuando un viaje tarda demasiado, la app de transporte muestra un aviso y ofrece otro camino. Esa salida vuelve como entrada para corregir el siguiente viaje: retroalimentación negativa.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion-negativa"]
        },
        {
          title: "La app que amplifica",
          text: "Si la app premia con descuentos a quien más pide viajes, esos clientes piden más y reciben más descuentos: retroalimentación positiva. El efecto crece con el mismo cambio.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion-positiva"]
        },
        {
          title: "Elegir qué hacer con la vuelta",
          text: "Recibir la vuelta del resultado no decide por vos: el sistema puede usarla para corregir o para amplificar. Elegir qué tipo de vuelta quiere es parte de diseñarlo.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion"]
        }
      ],
      soundscape: "engine",
      difficulty: 24,
      exercises: [
        {
          kind: "mc",
          id: "tgs-retroalimentacion-4-e1",
          prompt: "La app de transporte avisa que el viaje tardó y ofrece otro camino. ¿Qué tipo de retroalimentación usa?",
          options: [
            "Un flujo simple: el aviso no cambia ninguna entrada",
            "Negativa: usa el aviso para acercar el próximo viaje al objetivo",
            "Positiva: agranda el problema que ya apareció en el viaje",
            "Ninguna: el aviso es una salida que no vuelve al sistema"
          ],
          correctIndex: 1,
          explanation:
            "El aviso del viaje tardío vuelve como entrada para corregir el siguiente viaje: retroalimentación negativa. La positiva agrandaría el problema en vez de acercarse al objetivo.",
          concept: "retroalimentacion-negativa",
          requires: ["retroalimentacion", "entrada-proceso-salida"]
        },
        {
          kind: "mc",
          id: "tgs-retroalimentacion-4-e2",
          prompt: "La app da más descuentos a quien más pide viajes. ¿Qué efecto tiene esa retroalimentación?",
          options: [
            "Ninguna: los descuentos no dependen de los pedidos",
            "Un límite: separa los pedidos del entorno de la app",
            "Positiva: refuerza el cambio y los pedidos crecen",
            "Negativa: corrige los pedidos hasta bajarlos"
          ],
          correctIndex: 2,
          explanation:
            "Más pedidos traen más descuentos, y más descuentos traen más pedidos: la vuelta amplifica el cambio. Es retroalimentación positiva, no negativa.",
          concept: "retroalimentacion-positiva",
          requires: ["retroalimentacion"]
        },
        {
          kind: "mc",
          id: "tgs-retroalimentacion-4-e3",
          prompt: "¿Para qué sirve recibir la vuelta del resultado en un sistema?",
          options: [
            "Para que el sistema no reciba más entradas del entorno",
            "Para que el límite del sistema desaparezca por completo",
            "Para cambiar el objetivo sin mirar lo que el sistema logra",
            "Para decidir si conviene corregir o amplificar lo que pasa"
          ],
          correctIndex: 3,
          explanation:
            "La vuelta del resultado permite elegir: corregir para acercarse al objetivo o amplificar el cambio. Sin esa vuelta, el sistema no puede ajustar su rumbo.",
          concept: "retroalimentacion",
          requires: ["retroalimentacion"]
        }
      ]
    },
    {
      id: "tgs-retroalimentacion-5",
      title: "Mezcla: entradas que vuelven",
      summary:
        "La vuelta del resultado cruza el límite y usa el objetivo como referencia. Un mismo sistema puede tener varias vueltas a la vez.",
      cards: [
        {
          title: "La vuelta cruza el límite",
          text: "La salida sale del sistema por su límite y lo que pasa afuera vuelve como entrada nueva. Si en una panadería sobra pan al final del día, mañana amasan menos.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion", "limites-sistema"]
        },
        {
          title: "Objetivo y corrección",
          text: "El objetivo es la referencia de la retroalimentación negativa: sin saber qué resultado querés, no sabés si el sistema se acercó o se alejó.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion-negativa", "definicion-sistema"]
        },
        {
          title: "Dos vueltas en un sistema",
          text: "Un sistema puede tener varias vueltas a la vez: una corrige el rumbo y otra amplifica lo que funciona. Mirar cada vuelta por separado ayuda a entender el sistema completo.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion"]
        }
      ],
      soundscape: "engine",
      difficulty: 25,
      exercises: [
        {
          kind: "mc",
          id: "tgs-retroalimentacion-5-e1",
          prompt: "En una panadería sobra pan al final del día y al día siguiente amasan menos. ¿Qué muestra esto?",
          options: [
            "Que la salida vuelve como entrada para corregir la próxima vez",
            "Que la panadería no tiene retroalimentación ni flujo",
            "Que el límite de la panadería impide cualquier salida",
            "Que el pan que sobra es una entrada que no tiene salida"
          ],
          correctIndex: 0,
          explanation:
            "El pan que sobra es la salida, y lo que se aprende de ella vuelve como entrada para amasar menos: retroalimentación. La salida cruzó el límite y su efecto regresó al sistema.",
          concept: "retroalimentacion",
          requires: ["retroalimentacion", "limites-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-retroalimentacion-5-e2",
          prompt: "¿Por qué el objetivo es necesario para la retroalimentación negativa?",
          options: [
            "Porque el objetivo hace que la salida crezca sin control",
            "Porque sin objetivo no se sabe si el resultado se acercó o se alejó",
            "Porque sin objetivo el sistema no tiene entradas ni salidas",
            "Porque el objetivo reemplaza la vuelta del resultado al sistema"
          ],
          correctIndex: 1,
          explanation:
            "La retroalimentación negativa compara el resultado con el objetivo para decidir cómo corregir. Sin un objetivo claro no hay referencia para saber si corregir.",
          concept: "retroalimentacion-negativa",
          requires: ["retroalimentacion", "definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-retroalimentacion-5-e3",
          prompt: "Un sistema tiene dos vueltas: una corrige y otra amplifica. ¿Qué es cierto?",
          options: [
            "Si tiene una vuelta negativa, la positiva desaparece",
            "Las vueltas no se relacionan con el objetivo del sistema",
            "Puede tener a la vez una retroalimentación negativa y una positiva",
            "Solo puede tener una vuelta y las demás son flujo simple"
          ],
          correctIndex: 2,
          explanation:
            "Un mismo sistema puede usar dos vueltas a la vez: una corrige y otra amplifica lo que funciona. No se cancelan: cada una actúa sobre lo que pasa.",
          concept: "retroalimentacion",
          requires: ["retroalimentacion-negativa", "retroalimentacion-positiva"]
        },
        {
          kind: "fill_blank",
          id: "tgs-retroalimentacion-5-e4",
          prompt: "Completá el resumen de la vuelta del resultado:",
          codeTemplate: [
            "La retroalimentación es la ___ que vuelve como ___.",
            "La negativa ___: acerca el resultado al objetivo.",
            "La positiva ___: refuerza el mismo cambio."
          ],
          blanks: [
            { options: ["Entrada", "Salida", "Parte"], correctIndex: 1 },
            { options: ["Pregunta", "Estructura", "Entrada"], correctIndex: 2 },
            { options: ["Corrige", "Separa", "Amplifica"], correctIndex: 0 },
            { options: ["Separa", "Amplifica", "Corrige"], correctIndex: 1 }
          ],
          explanation:
            "La retroalimentación es una salida que vuelve como entrada: la negativa corrige y la positiva amplifica. Sin vuelta, solo hay un flujo simple.",
          concept: "retroalimentacion",
          requires: ["retroalimentacion", "retroalimentacion-negativa", "retroalimentacion-positiva"]
        }
      ]
    }
  ]
};
