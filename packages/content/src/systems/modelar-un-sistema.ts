import type { Topic } from "@learn/shared";

/** Modelar un sistema */
export const modelarUnSistema: Topic = {
  id: "tgs-modelar-un-sistema",
  title: "Modelar un sistema",
  description: "Cómo pensar un sistema antes de construir: objetivo, flujo y límite, un modelo y un mapa de proceso.",
  lessons: [
    {
      id: "tgs-l5",
      title: "Pensar antes de construir",
      summary:
        "Antes de escribir un programa, analizá el sistema: definí el objetivo, mirá el flujo completo y marcá el límite. Recién al final decidí cómo construirlo.",
      cards: [
        {
          title: "Qué es un programa",
          text: "Un programa es un conjunto de instrucciones que le dice a una computadora qué hacer. Antes de escribirlo, conviene analizar el sistema completo en vez de empezar a ciegas.",
          visual: "parts-to-system",
          teaches: ["analisis-antes-codigo"]
        },
        {
          title: "Primero el objetivo",
          text: "Antes de construir, decí en una frase qué problema resuelve el sistema y para quién. Ese objetivo guía todo lo que sigue.",
          visual: "parts-to-system",
          teaches: ["analisis-antes-codigo", "definicion-sistema"]
        },
        {
          title: "Mirar el flujo completo",
          text: "Después identificá entradas, proceso y salidas. Si podés contar el sistema como una historia de principio a fin, ya tenés su flujo completo.",
          visual: "input-process-output",
          teaches: ["analisis-antes-codigo", "entrada-proceso-salida"]
        },
        {
          title: "Recién después, cómo",
          text: "Con el objetivo, el flujo y el límite claros, recién ahí elegís herramientas y escribís el programa. Empezar sin ese análisis es avanzar a ciegas.",
          visual: "boundary-environment",
          teaches: ["analisis-antes-codigo", "limites-sistema"]
        }
      ],
      soundscape: "engine",
      difficulty: 41,
      exercises: [
        {
          kind: "order_steps",
          id: "tgs-l3-e4",
          prompt: "Ordená los pasos para analizar un sistema antes de programarlo:",
          steps: [
            "Definir el objetivo del sistema",
            "Identificar entradas, proceso y salidas",
            "Marcar el límite: qué queda dentro y qué fuera",
            "Recién ahí, decidir cómo construirlo"
          ],
          explanation:
            "Primero el qué y el para qué (objetivo, flujo y límite), después el cómo (la construcción). Saltar directo al programa es avanzar a ciegas.",
          concept: "analisis-antes-codigo",
          requires: ["limites-sistema", "entrada-proceso-salida", "definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-l5-e1",
          prompt: "¿Cuál es el primer paso para analizar un sistema antes de programarlo?",
          options: [
            "Elegir la herramienta para construirlo",
            "Dibujar la pantalla que se va a ver",
            "Escribir las partes del programa",
            "Definir el objetivo del sistema"
          ],
          correctIndex: 3,
          explanation:
            "Primero se define para qué existe el sistema. Sin objetivo claro, el resto de las elecciones no tiene rumbo.",
          concept: "analisis-antes-codigo",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-l5-e2",
          prompt: "¿Qué conviene decidir recién al final del análisis?",
          options: [
            "Cómo se va a construir",
            "Cuál es el objetivo",
            "Qué recibe el sistema",
            "Dónde está el límite"
          ],
          correctIndex: 0,
          explanation:
            "Objetivo, flujo y límite son el qué y el para qué. La construcción es el cómo y viene después.",
          concept: "analisis-antes-codigo",
          requires: ["limites-sistema"]
        }
      ]
    },
    {
      id: "tgs-modelar-un-sistema-2",
      title: "El modelo y el mapa",
      summary:
        "Un modelo es una representación simplificada del sistema. El mapa de proceso muestra su recorrido con inicio, pasos, decisiones y fin unidos por flechas.",
      cards: [
        {
          title: "Qué es un modelo",
          text: "Un modelo es una representación simplificada de un sistema que sirve para pensarlo antes de construirlo. No es el sistema real: deja afuera los detalles que no importan para el objetivo.",
          visual: "parts-to-system",
          teaches: ["modelo"]
        },
        {
          title: "El mapa de proceso",
          text: "Un mapa de proceso es un dibujo que muestra el recorrido: empieza en el inicio, sigue con pasos y termina en el fin; cuando el camino se divide según una condición, hay una decisión.",
          visual: "process-map",
          teaches: ["mapa-proceso", "decision-mapa"]
        },
        {
          title: "Una decisión en el mapa",
          text: "En un mapa de proceso puede haber una decisión: un punto donde el camino se divide en dos según una condición. Por ejemplo: ¿llegó el pago? Si llegó, sigue; si no, espera.",
          visual: "process-map",
          teaches: ["mapa-proceso", "decision-mapa"]
        },
        {
          title: "Para qué sirve el modelo",
          text: "Un modelo sirve para probar ideas antes de construir: si en el mapa un paso no tiene salida, se ve en el papel y no en el sistema terminado. También sirve para explicar el sistema a otras personas.",
          visual: "process-map",
          teaches: ["modelo", "mapa-proceso"]
        }
      ],
      soundscape: "engine",
      difficulty: 42,
      exercises: [
        {
          kind: "mc",
          id: "tgs-modelar-un-sistema-2-e1",
          prompt: "¿Qué es un modelo de un sistema?",
          options: [
            "La lista de todos los objetivos que el sistema busca cumplir",
            "Una representación simplificada que sirve para pensarlo antes de construirlo",
            "Una copia exacta del sistema con todos sus detalles más chicos",
            "El sistema real ya construido y funcionando en el local"
          ],
          correctIndex: 1,
          explanation:
            "Un modelo deja afuera los detalles que no importan y sirve para pensar antes de construir. Una copia exacta con todos los detalles no sería un modelo simplificado.",
          concept: "modelo",
          requires: ["definicion-sistema", "analisis-antes-codigo"]
        },
        {
          kind: "mc",
          id: "tgs-modelar-un-sistema-2-e2",
          prompt: "¿Qué partes tiene un mapa de proceso?",
          options: [
            "Componentes, precios y colores conectados por líneas",
            "Entradas, salidas y un solo paso sin ninguna flecha",
            "Inicio, pasos, una decisión y un fin conectados por flechas",
            "Objetivo, historia y personas conectadas por dibujos"
          ],
          correctIndex: 2,
          explanation:
            "El mapa de proceso muestra el recorrido con inicio, pasos, decisiones y fin unidos por flechas. Las otras opciones mezclan cosas que no son partes del mapa.",
          concept: "mapa-proceso",
          requires: ["modelo", "flujo-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-modelar-un-sistema-2-e3",
          prompt: "Completá las partes de un mapa de proceso:",
          codeTemplate: [
            "El mapa empieza en el ___ y termina en el ___.",
            "Cuando el camino se divide en dos, hay una ___."
          ],
          blanks: [
            { options: ["Precio", "Color", "Inicio"], correctIndex: 2 },
            { options: ["Fin", "Suelo", "Ruido"], correctIndex: 0 },
            { options: ["Temporada", "Decisión", "Moneda"], correctIndex: 1 }
          ],
          explanation:
            "El mapa de proceso va del inicio al fin, con pasos unidos por flechas y decisiones que dividen el camino. Es un modelo para pensar el flujo antes de construirlo.",
          concept: "mapa-proceso",
          requires: ["mapa-proceso", "flujo-sistema"]
        },
        {
          kind: "predict_output",
          id: "tgs-modelar-un-sistema-2-e4",
          prompt: "¿Cómo se llama la representación simplificada que sirve para pensar un sistema? Escribí una palabra.",
          code: ["La representación simplificada que sirve para pensar un sistema es el ___."],
          acceptedOutputs: ["modelo"],
          explanation: "El modelo es la representación simplificada del sistema que sirve para pensarlo antes de construir. El sistema real es otra cosa: tiene todos los detalles.",
          concept: "modelo",
          requires: ["modelo"]
        }
      ]
    },
    {
      id: "tgs-modelar-un-sistema-3",
      title: "Cómo se arma un mapa",
      summary:
        "Para armar un mapa de proceso se cuenta el recorrido como una historia, se escribe cada paso, se marcan las decisiones y se unen con flechas hasta que todos los caminos llegan al fin.",
      cards: [
        {
          title: "Del recorrido al mapa",
          text: "Para armar un mapa de proceso, contá el recorrido en voz alta como una historia con principio y fin: cada acción es un paso y cada pregunta que divide el camino es una decisión.",
          visual: "process-map",
          teaches: ["mapa-proceso"]
        },
        {
          title: "Conectar con flechas",
          text: "Después uní los pasos con flechas que muestren el orden. Si un paso queda sin flecha de entrada o de salida, revisá si falta un paso o si el mapa está incompleto.",
          visual: "process-map",
          teaches: ["mapa-proceso"]
        },
        {
          title: "Revisar antes de construir",
          text: "Antes de construir, seguí cada camino del mapa: todos deberían llegar al fin. Si un camino se pierde o da vueltas sin salida, el modelo muestra el problema antes que el sistema real.",
          visual: "process-map",
          teaches: ["mapa-proceso", "modelo"]
        }
      ],
      soundscape: "engine",
      difficulty: 43,
      exercises: [
        {
          kind: "mc",
          id: "tgs-modelar-un-sistema-3-e1",
          prompt: "Estás armando un mapa de proceso de una panadería. ¿Cómo empezás?",
          options: [
            "Dibujás todos los componentes de la panadería primero",
            "Escribís primero el programa que ordena la producción",
            "Pintás las flechas de colores según lo largas que son",
            "Contás el recorrido como una historia con inicio y fin"
          ],
          correctIndex: 3,
          explanation:
            "El mapa se arma desde el recorrido: cada acción es un paso y cada pregunta es una decisión. Empezar por componentes o por el programa deja el flujo sin mapa.",
          concept: "mapa-proceso",
          requires: ["mapa-proceso"]
        },
        {
          kind: "mc",
          id: "tgs-modelar-un-sistema-3-e2",
          prompt: "En tu mapa de proceso, un paso no tiene flecha de entrada ni de salida. ¿Qué conviene revisar?",
          options: [
            "Si falta un paso o si el mapa está incompleto",
            "Si el objetivo de la panadería cambia solo",
            "Si el mapa tiene demasiadas decisiones juntas",
            "Si el fin del proceso se puede borrar sin problema"
          ],
          correctIndex: 0,
          explanation:
            "Un paso sin flechas de entrada o salida es una señal de que falta algo en el mapa. Revisar el recorrido completo evita que el modelo quede incompleto.",
          concept: "mapa-proceso",
          requires: ["mapa-proceso"]
        },
        {
          kind: "order_steps",
          id: "tgs-modelar-un-sistema-3-e3",
          prompt: "Ordená los pasos para armar un mapa de proceso:",
          steps: [
            "Contar el recorrido como una historia con inicio y fin",
            "Escribir cada acción como un paso",
            "Marcar las decisiones donde el camino se divide",
            "Unir los pasos con flechas y revisar que todo llegue al fin"
          ],
          explanation:
            "Primero se cuenta el recorrido, después se escribe cada paso, se marcan las decisiones y se unen con flechas. Al final se revisa que todos los caminos lleguen al fin del mapa.",
          concept: "mapa-proceso",
          requires: ["mapa-proceso"]
        }
      ]
    },
    {
      id: "tgs-modelar-un-sistema-4",
      title: "Un caso nuevo: el mapa de un torneo",
      summary:
        "Modelar un torneo de fútbol del barrio muestra cómo el mapa de proceso ordena pasos, decisiones y fines antes de construir nada.",
      cards: [
        {
          title: "El caso: un torneo de fútbol",
          text: "Querés modelar la organización de un torneo de fútbol del barrio. El objetivo es armar los partidos y jugarlos. Después contás el recorrido: llega la inscripción, se revisa si hay cupo y se confirma.",
          visual: "process-map",
          teaches: ["modelo", "mapa-proceso"]
        },
        {
          title: "La decisión del mapa",
          text: "En el recorrido del torneo hay una decisión: ¿hay cupo? Si hay cupo, el equipo se inscribe; si no hay cupo, va a la lista de espera. El mapa separa esos dos caminos.",
          visual: "process-map",
          teaches: ["mapa-proceso", "decision-mapa"]
        },
        {
          title: "Todos los caminos llegan al fin",
          text: "Cada camino del mapa termina en el fin del proceso: un equipo inscripto o un equipo en lista de espera. Si un camino no llegara a ningún lado, el modelo estaría mostrando un problema.",
          visual: "process-map",
          teaches: ["mapa-proceso"]
        }
      ],
      soundscape: "engine",
      difficulty: 44,
      exercises: [
        {
          kind: "mc",
          id: "tgs-modelar-un-sistema-4-e1",
          prompt: "En el mapa de un torneo, ¿cuál es una decisión?",
          options: [
            "El torneo termina cuando se juega la final del campeonato",
            "¿Hay cupo? Si hay, se inscribe; si no, va a lista de espera",
            "Llega la inscripción de un equipo al organizador",
            "Se sortean los partidos del torneo entre los inscriptos"
          ],
          correctIndex: 1,
          explanation:
            "Una decisión es el punto donde el camino se divide según una condición: hay cupo o no. Que llegue la inscripción o se sorteen los partidos son pasos, no decisiones.",
          concept: "decision-mapa",
          requires: ["mapa-proceso"]
        },
        {
          kind: "mc",
          id: "tgs-modelar-un-sistema-4-e2",
          prompt: "¿Cuál es el objetivo del sistema del torneo y cuál es el fin en el mapa?",
          options: [
            "Objetivo: la inscripción de equipos. Fin: la revisión del cupo",
            "Objetivo: el sorteo de partidos. Fin: la planilla del torneo",
            "Objetivo: armar y jugar los partidos. Fin: el torneo jugado",
            "Objetivo: la lista de espera. Fin: la llegada de la inscripción"
          ],
          correctIndex: 2,
          explanation:
            "El objetivo del sistema es armar y jugar el torneo, y el fin del mapa es el resultado: el torneo jugado. Confundir el fin con un paso del medio cambia el recorrido.",
          concept: "modelo",
          requires: ["modelo", "mapa-proceso"]
        },
        {
          kind: "fill_blank",
          id: "tgs-modelar-un-sistema-4-e3",
          prompt: "Completá el mapa del torneo:",
          codeTemplate: [
            "Inicio: llega la inscripción de un equipo.",
            "Paso: se revisa si hay ___.",
            "Decisión: si hay cupo, se inscribe; si no, va a la ___ de espera.",
            "Fin: el equipo tiene su lugar confirmado o queda esperando."
          ],
          blanks: [
            { options: ["Precio", "Color", "Cupo"], correctIndex: 2 },
            { options: ["Lista", "Mesa", "Fiesta"], correctIndex: 0 }
          ],
          explanation:
            "El mapa revisa si hay cupo y, según la respuesta, divide el camino entre inscribir o dejar en lista de espera. Esa división es la decisión del proceso.",
          concept: "mapa-proceso",
          requires: ["mapa-proceso", "decision-mapa"]
        }
      ]
    },
    {
      id: "tgs-modelar-un-sistema-5",
      title: "Mezcla: modelar con todo lo anterior",
      summary:
        "Modelar un sistema junta las ideas anteriores: límite, flujo, subsistemas, retroalimentación y caja negra. El modelo se corrige cuando el sistema real muestra algo nuevo.",
      cards: [
        {
          title: "Del sistema al modelo",
          text: "Para modelar un sistema nuevo, primero ubicá su límite, su objetivo y su flujo; después mirá qué subsistemas lo forman y qué vueltas de retroalimentación tiene. Recién entonces dibujá su mapa.",
          visual: "process-map",
          teaches: ["modelo", "mapa-proceso", "limites-sistema", "subsistemas", "retroalimentacion"]
        },
        {
          title: "Modelar como caja negra o abierta",
          text: "Si el sistema es desconocido por dentro, empezá como caja negra: probá entradas y mirá salidas. Cuando necesites entender una falla, abrí el sistema y bajá por sus subsistemas.",
          visual: "black-box",
          teaches: ["caja-negra", "modelo", "subsistemas"]
        },
        {
          title: "Un modelo que se puede corregir",
          text: "El modelo no queda fijo: si al construir aparece una entrada que no estaba en el mapa, se corrige el modelo. Un modelo sirve si representa el sistema real lo suficiente para decidir.",
          visual: "process-map",
          teaches: ["modelo"]
        }
      ],
      soundscape: "engine",
      difficulty: 45,
      exercises: [
        {
          kind: "mc",
          id: "tgs-modelar-un-sistema-5-e1",
          prompt: "¿En qué orden conviene modelar un sistema nuevo?",
          options: [
            "Mapa completo, después el objetivo y al final el límite del sistema",
            "Subsistemas, después el mapa y al final el objetivo del conjunto",
            "Flujo, después el mapa y nunca el objetivo ni el límite del sistema",
            "Objetivo, límite y flujo, luego subsistemas y vueltas; después el mapa"
          ],
          correctIndex: 3,
          explanation:
            "Primero se aclaran objetivo, límite y flujo; luego los subsistemas y las vueltas; el mapa se dibuja con eso claro. Empezar por el mapa sin saber el objetivo deja un dibujo sin rumbo.",
          concept: "modelo",
          requires: ["modelo", "analisis-antes-codigo", "limites-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-modelar-un-sistema-5-e2",
          prompt: "Llegó una entrada nueva que no estaba en tu modelo. ¿Qué conviene hacer?",
          options: [
            "Corregir el modelo para que represente el sistema real",
            "Ignorarla porque el modelo ya estaba dibujado",
            "Borrar el objetivo del sistema para que coincida",
            "Cerrar el sistema para que no entren más entradas"
          ],
          correctIndex: 0,
          explanation:
            "El modelo sirve si representa el sistema lo suficiente para decidir; si aparece algo nuevo, se corrige. Dejarlo igual solo porque ya está dibujado hace que deje de servir.",
          concept: "modelo",
          requires: ["modelo"]
        },
        {
          kind: "mc",
          id: "tgs-modelar-un-sistema-5-e3",
          prompt: "No conocés un sistema por dentro y querés entender qué hace antes de modelarlo completo. ¿Por dónde empezás?",
          options: [
            "Cambiando su objetivo por el que vos prefieras",
            "Por probarlo como caja negra: entradas y salidas",
            "Abriendo todos sus subsistemas sin probar nada",
            "Borrando su límite para ver qué queda afuera"
          ],
          correctIndex: 1,
          explanation:
            "Empezar como caja negra da una idea de qué hace con sus entradas y salidas. Abrir subsistemas sin probar antes suele ser más lento y confuso.",
          concept: "caja-negra",
          requires: ["caja-negra", "modelo"]
        },
        {
          kind: "fill_blank",
          id: "tgs-modelar-un-sistema-5-e4",
          prompt: "Completá el repaso de modelar un sistema:",
          codeTemplate: [
            "Un ___ es una representación simplificada del sistema.",
            "El ___ de proceso muestra inicio, pasos, decisión y fin.",
            "Un ___ es un conjunto de instrucciones que le dice a una computadora qué hacer."
          ],
          blanks: [
            { options: ["Color", "Modelo", "Precio"], correctIndex: 1 },
            { options: ["Precio", "Ruido", "Mapa"], correctIndex: 2 },
            { options: ["Programa", "Mapa", "Color"], correctIndex: 0 }
          ],
          explanation:
            "El modelo representa el sistema, el mapa de proceso muestra su recorrido y el programa es lo que se escribe al construir. Primero se modela, después se construye.",
          concept: "modelo",
          requires: ["modelo", "mapa-proceso", "analisis-antes-codigo"]
        }
      ]
    }
  ]
};
