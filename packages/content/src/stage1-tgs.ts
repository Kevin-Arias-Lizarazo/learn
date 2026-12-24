/**
 * Stage 1: Sistemas y TGS (Teoría General de Sistemas).
 * The conceptual base before any code: what a system is, its parts,
 * and how thinking in systems helps software development.
 */
export const stageTGS = {
  id: "stage-tgs",
  title: "Sistemas y TGS",
  description: "La base de todo: qué es un sistema, sus partes, entradas/salidas y por qué el software también es un sistema.",
  dependsOn: [],
  lessons: [
    {
      id: "tgs-l1",
      title: "¿Qué es un sistema?",
      summary:
        "Un sistema es un conjunto de partes que se relacionan entre sí para lograr un objetivo. Ninguna parte vale sola: una rueda no transporta, el auto sí. Todo sistema tiene entradas (lo que recibe), procesos (lo que transforma) y salidas (lo que produce), y vive dentro de un entorno con el que intercambia cosas.",
      cards: [
        {
          title: "Partes que se conectan",
          text: "Mirá una bici: ruedas, pedales y cadena. Sueltas no sirven; conectadas te llevan a destino. Un sistema son partes que se relacionan para lograr un objetivo.",
          visual: "parts-to-system"
        },
        {
          title: "Entrada, proceso y salida",
          text: "Pensá en un pedido a una cocina: entra tu orden, la cocina la transforma y sale el plato. Todo sistema recibe algo, lo procesa y devuelve un resultado.",
          visual: "input-process-output"
        },
        {
          title: "Dentro y fuera",
          text: "Un sistema tiene un límite que lo separa del entorno. En una app de delivery, el pedido entra al sistema; el restaurante, la red y el repartidor son parte de afuera.",
          visual: "boundary-environment"
        },
        {
          title: "Más que la suma",
          text: "Un auto no es solo chapa, ruedas y motor: aparece la propiedad de transportar, que ninguna pieza tiene sola. Cuando las partes trabajan juntas, surge algo nuevo."
        },
        {
          title: "Tu objetivo al estudiar",
          text: "Antes de escribir código, preguntate: ¿qué recibe mi programa, qué hace con eso y qué devuelve? Esa mirada de sistema te guía y evita perderte en detalles."
        }
      ],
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
          concept: "definicion-sistema"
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
          concept: "entrada-proceso-salida"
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
          concept: "entrada-proceso-salida"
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
          concept: "ciclo-sistema"
        }
      ]
    },
    {
      id: "tgs-l2",
      title: "Partes de un sistema",
      summary:
        "Dentro de un sistema hay subsistemas (sistemas más pequeños que lo componen), límites (lo que separa el sistema de su entorno), y retroalimentación (la salida que vuelve para ajustar el funcionamiento). Un sistema es más que la suma de sus partes: emergen propiedades que ninguna parte tiene por sí sola.",
      cards: [
        {
          title: "Subsistemas",
          text: "Un sistema se arma con subsistemas, que son sistemas más chicos con su propio objetivo. La escuela es un sistema y el registro de notas es uno de sus subsistemas.",
          visual: "nested-subsystems"
        },
        {
          title: "La salida vuelve",
          text: "Un termostato mide la temperatura y enciende o apaga la calefacción. La salida vuelve como entrada para corregir el rumbo: eso es retroalimentación, y también cuida tu app.",
          visual: "feedback-loop"
        },
        {
          title: "El límite",
          text: "El límite te dice qué es parte del sistema y qué queda afuera. Si diseñás una app de pedidos, definí pronto si las compras las resuelve ella o otro sistema del entorno.",
          visual: "boundary-environment"
        },
        {
          title: "Partes y todo",
          text: "Juntá las piezas y mirá el conjunto. Un sistema tiene propiedades que aparecen solo cuando las partes se conectan: el equipo de música suena, el auto transporta.",
          visual: "parts-to-system"
        },
        {
          title: "Una ayuda para tu app",
          text: "Cuando una app te avisa que guardó tus datos, te está devolviendo una salida para que confíes y sigas usando el programa. Ese es el lazo de retroalimentación funcionando."
        }
      ],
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
            "Un límite de la escuela"
          ],
          correctIndex: 1,
          explanation:
            "Un subsistema es un sistema dentro de otro, con su propio objetivo (registrar y calcular notas) que aporta al objetivo mayor (enseñar).",
          concept: "subsistemas"
        },
        {
          kind: "mc",
          id: "tgs-l2-e2",
          prompt: "Un termostato mide la temperatura y enciende/apaga la calefacción. ¿Qué propiedad de los sistemas es?",
          options: [
            "Límite",
            "Subsistema",
            "Retroalimentación",
            "Entorno"
          ],
          correctIndex: 2,
          explanation:
            "La salida (temperatura actual) vuelve como entrada para corregir el funcionamiento: eso es retroalimentación, y es la base del control en cualquier sistema, también en software.",
          concept: "retroalimentacion"
        },
        {
          kind: "predict_output",
          id: "tgs-l2-e3",
          prompt:
            "Un sistema de recompensas: si el usuario practica, sube su racha; con más racha, practica más. ¿Qué pasa si el sistema solo castiga y nunca recompensa? Elegí la salida más probable:",
          code: ["SI practica ENTONCES racha <- racha + 1", "SI NO racha <- 0", "ESCRIBIR motivacion"],
          acceptedOutputs: ["baja", "baja la motivacion", "se cae", "menos motivacion", "decrece"],
          explanation:
            "Es un ejemplo de retroalimentación en sistemas humanos: la salida (racha) afecta la entrada (motivación para practicar). Sin refuerzo positivo, la retroalimentación empuja hacia abajo.",
          concept: "retroalimentacion"
        },
        {
          kind: "order_steps",
          id: "tgs-l2-e4",
          prompt: "Ordená de mayor a menor estos niveles de un sistema:",
          steps: ["Sistema", "Subsistema", "Componente"],
          explanation:
            "Jerarquía típica: el sistema contiene subsistemas, y cada subsistema contiene componentes. En software: la app (sistema) tiene módulos (subsistemas) que tienen funciones (componentes).",
          concept: "jerarquia-sistemas"
        }
      ]
    },
    {
      id: "tgs-l3",
      title: "Sistemas y software",
      summary:
        "El software es un sistema: tiene entradas (datos del usuario), procesos (funciones que transforman) y salidas (pantallas, reportes). Además vive en un entorno (otros sistemas, usuarios, la red) y necesita límites claros: saber qué es parte del programa y qué no. Pensar en sistemas antes de escribir código es lo que separa un programa de un programa bien diseñado.",
      cards: [
        {
          title: "Software como sistema",
          text: "Una app también recibe datos, los procesa y devuelve pantallas o informes. Pensá el programa como un sistema: tiene propósito, partes y reglas de funcionamiento claras.",
          visual: "software-system"
        },
        {
          title: "Entrada, proceso y salida",
          text: "En una app de delivery, el pedido que cargás es la entrada; las funciones que calculan todo son el proceso; el seguimiento y la notificación son la salida.",
          visual: "input-process-output"
        },
        {
          title: "Marcar el límite",
          text: "Antes de programar, definí qué resuelve tu sistema y qué queda en el entorno. Si la app de delivery no se encarga de los pagos, los pagos viven afuera.",
          visual: "boundary-environment"
        },
        {
          title: "Módulos anidados",
          text: "Una app se divide en subsistemas: pantallas, datos y lógica de negocio. Cada uno tiene su tarea y entre todos cumplen el objetivo de la app.",
          visual: "nested-subsystems"
        },
        {
          title: "Probar y ajustar",
          text: "Los reportes de error vuelven al equipo como entrada para corregir el sistema. Así el software aprende de su salida y mejora día a día.",
          visual: "feedback-loop"
        }
      ],
      difficulty: 3,
      exercises: [
        {
          kind: "mc",
          id: "tgs-l3-e1",
          prompt: "En una app de delivery, ¿qué es la ENTRADA del sistema?",
          options: [
            "El repartidor que llega al door",
            "El pedido que hace el usuario",
            "La notificación 'tu pedido llegó'",
            "La base de datos de restaurantes"
          ],
          correctIndex: 1,
          explanation:
            "La entrada es lo que el sistema recibe para procesar: el pedido. El repartidor y los restaurantes son parte del entorno o de otros sistemas.",
          concept: "entrada-proceso-salida"
        },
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
          concept: "limites-sistema"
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
          concept: "software-como-sistema"
        },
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
          concept: "analisis-antes-codigo"
        }
      ]
    }
  ]
} as const;
