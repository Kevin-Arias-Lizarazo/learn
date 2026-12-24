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
            "Un límite que deja pasar el agua hacia el entorno",
            "Retroalimentación: la salida vuelve como entrada",
            "Un flujo simple en el que la salida no vuelve a entrar",
            "Una entrada inicial que llega una sola vez al sistema"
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
            "El objetivo del sistema de la cocina",
            "La entrada inicial que llega del proveedor",
            "La salida que vuelve como entrada para ajustar",
            "El proceso que mezcla los tomates con la cebolla"
          ],
          correctIndex: 2,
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
            { options: ["Respuesta", "Entrada", "Salida"], correctIndex: 2 },
            { options: ["Entrada", "Señal", "Salida"], correctIndex: 0 }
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
            "Un cartel que muestra el nombre de la calle siempre igual",
            "Una lámpara que se prende y se apaga con un mismo botón fijo",
            "Una impresora que recibe el mismo archivo cada mañana temprano",
            "Una app de idiomas que repasa los temas en que te equivocaste"
          ],
          correctIndex: 3,
          explanation:
            "La app usa el resultado de tus respuestas para cambiar lo que te propone después: la salida vuelve como entrada. El cartel y la lámpara no ajustan nada según su resultado.",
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
            "Un equipo que cambia su táctica según el marcador",
            "Un cartel luminoso que se prende con un interruptor fijo",
            "Una app que propone repasar según tus errores",
            "Un horno que vuelve a medir la temperatura tras encender"
          ],
          correctIndex: 1,
          explanation:
            "El cartel no usa su resultado como entrada nueva: solo hay un flujo simple. Los otros tres casos ajustan lo que hacen con lo que devuelve el sistema.",
          concept: "retroalimentacion",
          requires: ["retroalimentacion"]
        },
        {
          kind: "predict_output",
          id: "tgs-retroalimentacion-2-e4",
          prompt: "¿Cómo se llama la salida que vuelve como entrada para ajustar el sistema? Escribí una palabra.",
          code: ["La salida que vuelve como entrada para ajustar es la ___."],
          acceptedOutputs: ["retroalimentación", "retroalimentacion", "realimentación", "realimentacion"],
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
          prompt: "La heladera no enfría lo suficiente y enciende el motor hasta volver a la temperatura elegida. ¿Qué tipo de retroalimentación es?",
          options: [
            "Un flujo simple sin ninguna vuelta del resultado",
            "Un límite que impide la entrada de frío a la heladera",
            "Negativa: corrige el resultado que se alejó del objetivo",
            "Positiva: amplifica el cambio que ya está pasando"
          ],
          correctIndex: 2,
          explanation:
            "La corrección acerca la heladera al frío buscado: retroalimentación negativa. La positiva no corrige: refuerza el mismo cambio que ya ocurre.",
          concept: "retroalimentacion-negativa",
          requires: ["retroalimentacion"]
        },
        {
          kind: "mc",
          id: "tgs-retroalimentacion-3-e2",
          prompt: "Un video tiene muchas reproducciones y aparece en la portada, lo que le da todavía más reproducciones. ¿Qué tipo de retroalimentación es?",
          options: [
            "Negativa: corrige las reproducciones hasta bajarlas",
            "Un flujo simple que no depende del resultado",
            "Una relación de paso entre la portada y el video",
            "Positiva: refuerza el mismo cambio y lo hace crecer"
          ],
          correctIndex: 3,
          explanation:
            "Cada reproducción empuja el video a la portada, y la portada trae más reproducciones: retroalimentación positiva. La negativa lo corregiría para acercarlo a un objetivo.",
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
            "La negativa y la positiva sirven para lo mismo en el sistema"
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
          prompt: "Una app de riego prende la bomba cuando el suelo está seco y la apaga cuando se humedece. ¿Qué tipo de retroalimentación usa?",
          options: [
            "Ninguna: la bomba es una salida que no vuelve al sistema",
            "Negativa: corrige para acercar el riego al objetivo",
            "Positiva: amplifica el cambio que ya está pasando",
            "Un flujo simple: la humedad no vuelve a entrar"
          ],
          correctIndex: 1,
          explanation:
            "La humedad medida vuelve como entrada para prender o apagar la bomba: retroalimentación negativa. La positiva agrandaría el cambio en vez de acercarse al objetivo.",
          concept: "retroalimentacion-negativa",
          requires: ["retroalimentacion", "entrada-proceso-salida"]
        },
        {
          kind: "mc",
          id: "tgs-retroalimentacion-4-e2",
          prompt: "Una app de recetas muestra primero las recetas más guardadas, y eso hace que se guarden todavía más. ¿Qué efecto tiene esa retroalimentación?",
          options: [
            "Ninguna: los guardados no dependen de la portada",
            "Un flujo simple: la portada no recibe ninguna entrada",
            "Positiva: refuerza el cambio y lo hace crecer",
            "Negativa: corrige los guardados hasta bajarlos"
          ],
          correctIndex: 2,
          explanation:
            "Más guardados llevan la receta a la portada, y la portada trae más guardados: la vuelta amplifica el cambio. Es retroalimentación positiva, no negativa.",
          concept: "retroalimentacion-positiva",
          requires: ["retroalimentacion"]
        },
        {
          kind: "mc",
          id: "tgs-retroalimentacion-4-e3",
          prompt: "¿Para qué sirve recibir la vuelta del resultado en un sistema?",
          options: [
            "Para que el sistema no reciba más entradas del entorno",
            "Para que el límite del sistema deje pasar todos los cambios",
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
        },
        {
          title: "La vuelta puede tardar",
          text: "En una biblioteca, si un libro se rompe y muchos socios se quejan, la biblioteca cambia cómo presta ese libro. La vuelta tardó, pero sirvió para corregir.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion", "retroalimentacion-negativa"]
        }
      ],
      soundscape: "engine",
      difficulty: 25,
      exercises: [
        {
          kind: "mc",
          id: "tgs-retroalimentacion-5-e1",
          prompt: "En una verdulería, si al final del día quedan muchos tomates, al día siguiente compran menos. ¿Qué muestra esto?",
          options: [
            "Que la salida vuelve como entrada para corregir la próxima vez",
            "Que el límite de la verdulería impide que salgan tomates",
            "Que la verdulería no tiene flujo de entradas ni salidas",
            "Que los tomates son una entrada que no tiene salida"
          ],
          correctIndex: 0,
          explanation:
            "Los tomates que sobran son la salida, y lo que se aprende de ella vuelve como entrada para comprar menos: retroalimentación. La salida cruzó el límite y su efecto regresó al sistema.",
          concept: "retroalimentacion",
          requires: ["retroalimentacion", "limites-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-retroalimentacion-5-e2",
          prompt: "¿Por qué el objetivo es necesario para la retroalimentación negativa?",
          options: [
            "Porque sin objetivo la retroalimentación negativa se vuelve positiva",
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
            { options: ["Entrada", "Salida", "Reacción"], correctIndex: 1 },
            { options: ["Respuesta", "Estructura", "Entrada"], correctIndex: 2 },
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
