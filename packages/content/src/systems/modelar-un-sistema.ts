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
          title: "Marcar el límite",
          text: "Antes de seguir, marcá el límite: qué queda dentro del sistema y qué queda afuera, en el entorno. Sin ese límite no se sabe qué entradas y salidas mirar.",
          visual: "boundary-environment",
          teaches: ["analisis-antes-codigo", "limites-sistema"]
        },
        {
          title: "El flujo y después el cómo",
          text: "Con el límite marcado, identificá entradas, proceso y salidas: ese es el flujo. Recién con objetivo, límite y flujo claros elegís herramientas y escribís el programa.",
          visual: "input-process-output",
          teaches: ["analisis-antes-codigo", "entrada-proceso-salida", "limites-sistema"]
        }
      ],
      soundscape: "engine",
      difficulty: 41,
      exercises: [
        {
          kind: "order_steps",
          id: "tgs-l5-e3",
          prompt: "Ordená los pasos para analizar un sistema antes de programarlo:",
          steps: [
            "Definir el objetivo del sistema",
            "Marcar el límite: qué queda dentro y qué fuera",
            "Identificar entradas, proceso y salidas",
            "Recién ahí, decidir cómo construirlo"
          ],
          explanation:
            "Primero el para qué (objetivo) y el alcance (límite), después el flujo, y recién al final el cómo (la construcción). Sin límite no se sabe qué son entradas y qué queda en el entorno.",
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
            "Objetivo, límite y flujo son el qué y el para qué. La construcción es el cómo y viene después.",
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
            "Entradas, decisiones y salidas conectadas por líneas, sin pasos en el medio",
            "Inicio, pasos y fin conectados por flechas, sin ninguna decisión posible",
            "Inicio, pasos y fin conectados por flechas, con decisiones cuando el camino se divide",
            "Inicio, objetivo y fin conectados por flechas, con pasos cuando hace falta"
          ],
          correctIndex: 2,
          explanation:
            "El mapa de proceso muestra el recorrido con inicio, pasos y fin unidos por flechas, y suma decisiones cuando el camino se divide. Un mapa sin pasos o con decisiones siempre presentes no representa un recorrido real.",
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
            { options: ["Inicio", "Objetivo", "Paso"], correctIndex: 0 },
            { options: ["Medio", "Fin", "Proceso"], correctIndex: 1 },
            { options: ["Flecha", "Marca", "Decisión"], correctIndex: 2 }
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
            "Copiás el mapa de otra panadería sin contar el recorrido",
            "Contás el recorrido como una historia con inicio y fin"
          ],
          correctIndex: 3,
          explanation:
            "El mapa se arma desde el recorrido: cada acción es un paso y cada pregunta es una decisión. Copiar un mapa ajeno o empezar por componentes deja el flujo real sin mapa.",
          concept: "mapa-proceso",
          requires: ["mapa-proceso"]
        },
        {
          kind: "mc",
          id: "tgs-modelar-un-sistema-3-e2",
          prompt: "En tu mapa de proceso, un paso no tiene flecha de entrada ni de salida. ¿Qué conviene revisar?",
          options: [
            "Si falta un paso o si el mapa está incompleto",
            "Si el mapa tiene demasiadas decisiones juntas",
            "Si el objetivo de la panadería cambia por sí solo",
            "Si el fin del proceso queda lejos del inicio en el dibujo"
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
      title: "Un caso nuevo: el mapa del comedor",
      summary:
        "Modelar un torneo de fútbol del barrio muestra cómo el mapa de proceso ordena pasos, decisiones y fines antes de construir nada.",
      cards: [
        {
          title: "El caso: el comedor de una escuela",
          text: "Querés modelar el comedor de una escuela. El objetivo es que cada curso almuerce a horario. Primero el límite: la cocina y el patio están adentro; el proveedor de verduras queda afuera.",
          visual: "process-map",
          teaches: ["modelo", "mapa-proceso", "limites-sistema"]
        },
        {
          title: "El recorrido del comedor",
          text: "Con el límite marcado, el recorrido va del pedido del curso al plato servido: llega el pedido, se revisa si hay comida y se sirve.",
          visual: "process-map",
          teaches: ["mapa-proceso", "flujo-sistema"]
        },
        {
          title: "La decisión y el fin del mapa",
          text: "En el recorrido hay una decisión: ¿hay comida para ese curso? Si hay, se sirve el almuerzo; si no, se avisa a la dirección. Cada camino termina en el plato servido o en el aviso.",
          visual: "process-map",
          teaches: ["mapa-proceso", "decision-mapa"]
        }
      ],
      soundscape: "engine",
      difficulty: 44,
      exercises: [
        {
          kind: "mc",
          id: "tgs-modelar-un-sistema-4-e1",
          prompt: "En el mapa del comedor, ¿cuál es una decisión?",
          options: [
            "Se sirve el almuerzo en las mesas del patio de la escuela",
            "¿Hay comida? Si hay, se sirve; si no, se avisa",
            "Llega el pedido de un curso a la cocina del comedor",
            "Se lavan los platos al terminar el turno del mediodía"
          ],
          correctIndex: 1,
          explanation:
            "Una decisión es el punto donde el camino se divide según una condición: hay comida o no. Que llegue el pedido o se sirva el almuerzo son pasos, no decisiones.",
          concept: "decision-mapa",
          requires: ["mapa-proceso"]
        },
        {
          kind: "mc",
          id: "tgs-modelar-un-sistema-4-e2",
          prompt: "¿Cuál es el objetivo del comedor y cuál es el fin del mapa?",
          options: [
            "Objetivo: la compra de verduras al proveedor. Fin: el plato servido",
            "Objetivo: la cocina y el patio de la escuela. Fin: el aviso a la dirección",
            "Objetivo: que cada curso almuerce a horario. Fin: el plato servido o el aviso a la dirección",
            "Objetivo: que cada curso almuerce a horario. Fin: la llegada del pedido a la cocina"
          ],
          correctIndex: 2,
          explanation:
            "El objetivo del comedor es que cada curso almuerce a horario, y el fin del mapa es el resultado: el plato servido o el aviso a la dirección. Confundir el fin con un paso del medio cambia el recorrido.",
          concept: "modelo",
          requires: ["modelo", "mapa-proceso"]
        },
        {
          kind: "fill_blank",
          id: "tgs-modelar-un-sistema-4-e3",
          prompt: "Completá el mapa del comedor:",
          codeTemplate: [
            "Inicio: llega el pedido de un curso.",
            "Paso: se revisa si hay ___.",
            "Decisión: si hay, se sirve; si no, se avisa a la ___.",
            "Fin: el plato servido o el aviso hecho."
          ],
          blanks: [
            { options: ["Comida", "Bandeja", "Dirección"], correctIndex: 0 },
            { options: ["Cocina", "Dirección", "Bandeja"], correctIndex: 1 }
          ],
          explanation:
            "El mapa revisa si hay comida y, según la respuesta, divide el camino entre servir o avisar a la dirección. Esa división es la decisión del proceso.",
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
          text: "Para modelar un sistema nuevo, primero ubicá su objetivo y su límite; después su flujo; luego qué subsistemas lo forman y qué vueltas de retroalimentación tiene. Recién entonces dibujá su mapa.",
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
        },
        {
          title: "Antes de dibujar, decidí el límite",
          text: "Antes de dibujar el mapa, decidí el límite: sin saber qué queda adentro y qué afuera, no se puede saber qué entradas y salidas tiene el sistema. El flujo se dibuja después del límite.",
          visual: "boundary-environment",
          teaches: ["modelo", "limites-sistema"]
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
            "Flujo, después el mapa y al final el objetivo de todo el sistema",
            "Objetivo, límite y flujo; luego subsistemas y vueltas; después el mapa"
          ],
          correctIndex: 3,
          explanation:
            "Primero se aclaran objetivo y límite; después el flujo; luego los subsistemas y las vueltas; el mapa se dibuja con eso claro. Empezar por el mapa sin saber el objetivo deja un dibujo sin rumbo.",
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
            "Cerrar el límite para que no entren más entradas"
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
            "Cambiando el límite para que no entre nada",
            "Abriendo todos sus subsistemas sin probar nada"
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
            { options: ["Programa", "Archivo", "Modelo"], correctIndex: 2 },
            { options: ["Mapa", "Programa", "Modelo"], correctIndex: 0 },
            { options: ["Modelo", "Programa", "Mapa"], correctIndex: 1 }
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
