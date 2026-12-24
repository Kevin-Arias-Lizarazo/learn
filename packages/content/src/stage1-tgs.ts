/**
 * Stage 1: Sistemas y TGS (Teoría General de Sistemas).
 * The conceptual base before any code: what a system is, its parts,
 * and how thinking in systems helps software development.
 * No pseudocode here: cards and exercises stay in everyday language.
 */
export const stageTGS = {
  id: "stage-tgs",
  title: "Sistemas y TGS",
  description: "La base de todo: qué es un sistema, sus partes, entradas/salidas, límites y por qué el software también es un sistema.",
  dependsOn: [],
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
    },
    {
      id: "tgs-l2",
      title: "Partes de un sistema",
      summary:
        "Dentro de un sistema hay subsistemas (sistemas más chicos que lo componen), componentes y retroalimentación (la salida que vuelve para ajustar el funcionamiento). Un termostato es el ejemplo típico: mide, actúa y vuelve a medir para corregir el rumbo.",
      cards: [
        {
          title: "Subsistemas",
          text: "Un sistema se arma con subsistemas, que son sistemas más chicos con su propio objetivo. La escuela es un sistema y el registro de notas es uno de sus subsistemas.",
          visual: "nested-subsystems",
          teaches: ["subsistemas"]
        },
        {
          title: "La salida vuelve",
          text: "Un termostato mide la temperatura y enciende o apaga la calefacción. La salida vuelve como entrada para corregir el rumbo: eso es retroalimentación.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion"]
        },
        {
          title: "Jerarquía",
          text: "Un subsistema puede contener componentes. En software: la app es el sistema, los módulos son subsistemas y las funciones son componentes. Cada nivel cumple su parte.",
          visual: "nested-subsystems",
          teaches: ["jerarquia-sistemas", "subsistemas"]
        },
        {
          title: "Una ayuda en tu app",
          text: "Si escribís mal tu correo, la app te avisa y vos lo corregís. El aviso es una salida que provoca una entrada nueva: eso también es retroalimentación.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion"]
        }
      ],
      soundscape: "machine",
      difficulty: 2,
      exercises: [
        {
          kind: "mc",
          id: "tgs-l2-e1",
          prompt: "En una escuela, el sistema de notas es…",
          options: [
            "El entorno de la escuela",
            "Un subsistema de la escuela",
            "La salida de la escuela",
            "El objetivo de la escuela"
          ],
          correctIndex: 1,
          explanation:
            "Un subsistema es un sistema dentro de otro, con su propio objetivo (registrar y calcular notas) que aporta al objetivo mayor (enseñar).",
          concept: "subsistemas",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-l2-e2",
          prompt: "Un termostato mide la temperatura y enciende/apaga la calefacción. ¿Qué propiedad de los sistemas es?",
          options: ["Objetivo", "Subsistema", "Retroalimentación", "Jerarquía"],
          correctIndex: 2,
          explanation:
            "La salida (temperatura actual) vuelve como entrada para corregir el funcionamiento: eso es retroalimentación, y es la base del control en cualquier sistema, también en software.",
          concept: "retroalimentacion",
          requires: ["entrada-proceso-salida"]
        },
        {
          kind: "mc",
          id: "tgs-l2-e5",
          prompt:
            "Un termostato marca 18 °C y su objetivo es 20 °C. Enciende la calefacción y vuelve a medir. ¿Qué es esa nueva medición que vuelve a entrar?",
          options: [
            "Una entrada nueva que sirve para corregir el rumbo",
            "Una salida que no afecta al sistema",
            "Un subsistema de la calefacción",
            "El objetivo del termostato"
          ],
          correctIndex: 0,
          explanation:
            "La salida (la temperatura medida) vuelve a entrar como entrada para decidir si sigue calentando: eso es retroalimentación. Sirve para acercar el sistema a su objetivo.",
          concept: "retroalimentacion",
          requires: ["entrada-proceso-salida"]
        },
        {
          kind: "order_steps",
          id: "tgs-l2-e4",
          prompt: "Ordená de mayor a menor estos niveles de un sistema:",
          steps: ["Sistema", "Subsistema", "Componente"],
          explanation:
            "Jerarquía típica: el sistema contiene subsistemas, y cada subsistema contiene componentes. En software: la app (sistema) tiene módulos (subsistemas) que tienen funciones (componentes).",
          concept: "jerarquia-sistemas",
          requires: ["subsistemas", "definicion-sistema"]
        }
      ]
    },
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
    },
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
    },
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
} as const;
