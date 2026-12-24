import type { Topic } from "@learn/shared";

/** El software como sistema */
export const softwareComoSistema: Topic = {
  id: "tgs-software-como-sistema",
  title: "El software como sistema",
  description: "El software también es un sistema: datos, lógica, salidas y módulos, con su límite y su entorno.",
  lessons: [
    {
      id: "tgs-l3",
      title: "El software es un sistema",
      summary:
        "El software es un sistema: recibe datos, los procesa con su lógica y devuelve salidas. Adentro se divide en módulos y funciones, cada una con su tarea.",
      cards: [
        {
          title: "Software como sistema",
          text: "El software es el conjunto de programas de una computadora o de una app. Una app recibe datos, los procesa y devuelve pantallas o informes: es un sistema con propósito y partes.",
          visual: "parts-to-system",
          teaches: ["software-como-sistema"]
        },
        {
          title: "Datos, lógica y salida",
          text: "En una app de delivery, el pedido que cargás son los datos de entrada; la lógica, la parte que decide y calcula, es el proceso; el seguimiento y la notificación son la salida.",
          visual: "input-process-output",
          teaches: ["software-como-sistema", "logica-programa"]
        },
        {
          title: "Módulos anidados",
          text: "Una app se divide en subsistemas llamados módulos: pantallas, datos y lógica. Cada módulo tiene su tarea y entre todos cumplen el objetivo de la app.",
          visual: "nested-subsystems",
          teaches: ["software-como-sistema", "subsistemas", "modulos"]
        },
        {
          title: "Funciones dentro de los módulos",
          text: "Una función es una parte del programa con nombre que hace una tarea, como calcular un total. Un módulo agrupa funciones; la app agrupa módulos.",
          visual: "software-system",
          teaches: ["software-como-sistema", "funcion-programa", "modulos"]
        }
      ],
      soundscape: "network",
      difficulty: 46,
      exercises: [
        {
          kind: "mc",
          id: "tgs-l3-e1",
          prompt: "En una app de delivery, ¿qué es la ENTRADA del sistema?",
          options: [
            "La lista de restaurantes que guarda",
            "El repartidor que llega a la puerta",
            "El pedido que hace el usuario",
            "La notificación 'tu pedido llegó'"
          ],
          correctIndex: 2,
          explanation:
            "La entrada es lo que el sistema recibe para procesar: el pedido. El repartidor y los restaurantes son parte del entorno o de otros sistemas.",
          concept: "entrada-proceso-salida",
          requires: ["software-como-sistema", "definicion-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-l3-e3",
          prompt: "Completá la analogía sistema en una app:",
          codeTemplate: [
            "ENTRADA  → los ___ que el usuario carga",
            "PROCESO  → las ___ que transforman esos datos",
            "SALIDA   → las ___ que muestra la app"
          ],
          blanks: [
            { options: ["pantallas", "datos", "funciones"], correctIndex: 1 },
            { options: ["datos", "pantallas", "funciones"], correctIndex: 2 },
            { options: ["pantallas", "entradas", "funciones"], correctIndex: 0 }
          ],
          explanation:
            "La correspondencia clásica en software: datos entran, funciones los transforman y pantallas o informes salen. Esta tríada aparece en toda app que hagas.",
          concept: "software-como-sistema",
          requires: ["entrada-proceso-salida", "software-como-sistema", "funcion-programa"]
        },
        {
          kind: "mc",
          id: "tgs-l3-e5",
          prompt: "En una app, las pantallas, los datos y la lógica son…",
          options: [
            "El entorno de la app",
            "El objetivo de la app",
            "Partes que no se relacionan",
            "Subsistemas de la app"
          ],
          correctIndex: 3,
          explanation:
            "Cada parte resuelve una tarea propia dentro del sistema mayor: son subsistemas, llamados módulos, que aportan al objetivo de la app.",
          concept: "software-como-sistema",
          requires: ["software-como-sistema", "subsistemas", "modulos"]
        }
      ]
    },
    {
      id: "tgs-software-como-sistema-2",
      title: "Reconocer sus partes",
      summary:
        "En una app se reconocen los datos de entrada, la lógica que decide, la salida y los módulos que agrupan funciones. Una app de música sirve para verlo.",
      cards: [
        {
          title: "Mirá una app de música",
          text: "En una app de música, la canción que elegís y tu búsqueda son los datos de entrada; la lógica arma la lista y reproduce; la salida es el sonido y la portada en pantalla.",
          visual: "input-process-output",
          teaches: ["software-como-sistema", "logica-programa", "datos"]
        },
        {
          title: "Sus módulos",
          text: "La app de música tiene módulos: el reproductor, la búsqueda y las listas. Cada módulo agrupa funciones y cumple su parte del objetivo: que escuches música.",
          visual: "nested-subsystems",
          teaches: ["modulos", "subsistemas", "funcion-programa"]
        },
        {
          title: "Cómo reconocerlos",
          text: "Para reconocer los módulos de una app, mirá qué tareas distintas hace: mostrar, calcular, guardar o buscar. Cada tarea grande suele ser un módulo con sus funciones.",
          visual: "nested-subsystems",
          teaches: ["modulos"]
        }
      ],
      soundscape: "network",
      difficulty: 47,
      exercises: [
        {
          kind: "mc",
          id: "tgs-software-como-sistema-2-e1",
          prompt: "En una app de música, ¿qué son los datos de entrada?",
          options: [
            "Lo que elegís buscar y la canción que tocás",
            "El sonido que sale por el parlante",
            "El módulo que arma las listas de canciones",
            "La portada que muestra la canción sonando"
          ],
          correctIndex: 0,
          explanation:
            "Los datos de entrada son lo que la persona carga o elige para que la app trabaje: la búsqueda y la canción. El sonido y la portada son salidas.",
          concept: "software-como-sistema",
          requires: ["software-como-sistema", "datos"]
        },
        {
          kind: "mc",
          id: "tgs-software-como-sistema-2-e2",
          prompt: "En esa app, ¿qué es la lógica?",
          options: [
            "El sonido que sale por el parlante del teléfono",
            "La parte que decide cómo armar la lista y qué reproducir",
            "El módulo que muestra el botón de play en la pantalla",
            "El dato que llega cuando tocás una canción del listado"
          ],
          correctIndex: 1,
          explanation:
            "La lógica es la parte que decide y calcula: arma la lista y elige qué reproducir. El botón es pantalla y el sonido es la salida.",
          concept: "logica-programa",
          requires: ["logica-programa", "software-como-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-software-como-sistema-2-e3",
          prompt: "Completá las partes de una app de música:",
          codeTemplate: [
            "Entrada: la ___ y la canción que elegís.",
            "Proceso: la ___ que arma la lista y reproduce.",
            "Salida: el ___ y la portada en pantalla."
          ],
          blanks: [
            { options: ["Parlante", "Búsqueda", "Portada"], correctIndex: 1 },
            { options: ["Parlante", "Portada", "Lógica"], correctIndex: 2 },
            { options: ["Silencio", "Listado", "Sonido"], correctIndex: 2 }
          ],
          explanation:
            "La búsqueda y la canción entran como datos, la lógica decide qué reproducir y la salida es el sonido con la portada. Cada parte aporta al objetivo de escuchar música.",
          concept: "software-como-sistema",
          requires: ["software-como-sistema", "modulos", "logica-programa"]
        },
        {
          kind: "predict_output",
          id: "tgs-software-como-sistema-2-e4",
          prompt: "¿Cómo se llama cada subsistema de una app que agrupa funciones? Escribí una palabra.",
          code: ["Un subsistema de una app que agrupa funciones es un ___."],
          acceptedOutputs: ["módulo", "modulo"],
          explanation: "Un módulo es un subsistema de la app que agrupa funciones, como la búsqueda o el reproductor. Una función es más chica: hace una tarea puntual.",
          concept: "modulos",
          requires: ["modulos", "software-como-sistema"]
        }
      ]
    },
    {
      id: "tgs-software-como-sistema-3",
      title: "La app en su entorno",
      summary:
        "Una app es un sistema abierto que intercambia con su entorno: manda salidas a otros sistemas, recibe entradas y usa sus avisos como retroalimentación.",
      cards: [
        {
          title: "La app y su entorno",
          text: "Una app es un sistema abierto: recibe datos de las personas y de otros sistemas, y devuelve salidas. Su límite marca qué hace la app y qué queda afuera, como la red o el cobro.",
          visual: "boundary-environment",
          teaches: ["software-como-sistema", "sistema-abierto", "limites-sistema"]
        },
        {
          title: "Flujo con otros sistemas",
          text: "Una app de delivery manda el pedido al sistema del restaurante y recibe si está listo. Esa salida de la app es la entrada de otro sistema: el flujo cruza su límite.",
          visual: "boundary-environment",
          teaches: ["flujo-sistema", "software-como-sistema"]
        },
        {
          title: "Errores que vuelven",
          text: "Cuando la app muestra que falta un dato, la persona lo corrige y la app lo vuelve a recibir: eso es retroalimentación. La salida le sirve al sistema para corregir lo que sigue.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion", "software-como-sistema"]
        },
        {
          title: "Los módulos y su límite",
          text: "Cada módulo tiene su parte del trabajo por dentro: el de pagos habla con el banco y el de pantallas con la persona. Si un módulo falla, el flujo de la app se frena.",
          visual: "boundary-environment",
          teaches: ["modulos", "limites-sistema"]
        }
      ],
      soundscape: "network",
      difficulty: 48,
      exercises: [
        {
          kind: "mc",
          id: "tgs-software-como-sistema-3-e1",
          prompt: "Una app de delivery manda el pedido al restaurante y recibe si está listo. ¿Qué muestra esto?",
          options: [
            "Que el pedido es un módulo y no una entrada del sistema",
            "Que el restaurante es un subsistema dentro de la app",
            "Que la app es abierta: intercambia salidas y entradas con otros sistemas",
            "Que la app es cerrada porque no usa datos de las personas"
          ],
          correctIndex: 2,
          explanation:
            "La app intercambia con el restaurante: manda una salida y recibe una entrada nueva, así que es abierta. El restaurante está en el entorno, no adentro de la app.",
          concept: "sistema-abierto",
          requires: ["sistema-abierto", "software-como-sistema", "limites-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-software-como-sistema-3-e2",
          prompt: "La app muestra que falta tu dirección, la escribís y la app la recibe. ¿Qué es eso?",
          options: [
            "Un flujo simple que no tiene ninguna vuelta del resultado",
            "Un módulo nuevo que aparece de golpe en el entorno",
            "Un límite que impide la entrada de datos a la app",
            "Retroalimentación: la salida vuelve como entrada para corregir"
          ],
          correctIndex: 3,
          explanation:
            "El aviso es una salida que vuelve como entrada nueva para corregir el pedido: retroalimentación. Sin esa vuelta, la persona no sabría qué dato falta.",
          concept: "retroalimentacion",
          requires: ["retroalimentacion", "software-como-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-software-como-sistema-3-e3",
          prompt: "¿Qué queda en el entorno de una app de turnos que no cobra?",
          options: [
            "El cobro y otros sistemas, como la agenda del banco",
            "La lógica que arma los turnos del día",
            "El módulo de pantallas y sus funciones",
            "Los datos que la persona carga en el formulario"
          ],
          correctIndex: 0,
          explanation:
            "Si la app no cobra, el cobro queda afuera, en otros sistemas del entorno. La lógica, el módulo de pantallas y los datos son partes de la app.",
          concept: "limites-sistema",
          requires: ["limites-sistema", "software-como-sistema"]
        }
      ]
    },
    {
      id: "tgs-software-como-sistema-4",
      title: "Un caso nuevo: modelar una app",
      summary:
        "Modelar una app de recetas muestra las ideas juntas: objetivo, datos, lógica, módulos, salida y límite con su entorno.",
      cards: [
        {
          title: "El objetivo de la app",
          text: "Querés modelar una app que guarda recetas de la familia. El objetivo en una frase: que cualquiera de la casa encuentre y cocine una receta guardada. Esa frase guía las decisiones.",
          visual: "process-map",
          teaches: ["analisis-antes-codigo", "modelo"]
        },
        {
          title: "Sus partes y su flujo",
          text: "Las entradas son los datos de la receta que se cargan; la lógica decide cómo guardarla y buscarla; la salida es la receta en pantalla. Los módulos son recetas, búsqueda y pantallas.",
          visual: "software-system",
          teaches: ["software-como-sistema", "modulos", "logica-programa", "datos"]
        },
        {
          title: "Su límite",
          text: "El límite deja afuera la cuenta del banco y la app de mensajes del teléfono. Si la receta se comparte por mensaje, ese envío es parte del entorno, no de la app.",
          visual: "boundary-environment",
          teaches: ["limites-sistema", "software-como-sistema"]
        }
      ],
      soundscape: "terminal",
      difficulty: 49,
      exercises: [
        {
          kind: "mc",
          id: "tgs-software-como-sistema-4-e1",
          prompt: "¿Cuál es el objetivo de una app que guarda recetas de la familia?",
          options: [
            "Que la app funcione sin recibir ninguna entrada de datos",
            "Que cualquiera de la casa encuentre y cocine una receta",
            "Que la app guarde la mayor cantidad de datos posible",
            "Que los módulos tengan la mayor cantidad de funciones"
          ],
          correctIndex: 1,
          explanation:
            "El objetivo describe para qué existe la app y para quién: que cualquiera encuentre y cocine una receta. Guardar más datos o tener más funciones son medios, no el objetivo.",
          concept: "analisis-antes-codigo",
          requires: ["analisis-antes-codigo", "modelo"]
        },
        {
          kind: "mc",
          id: "tgs-software-como-sistema-4-e2",
          prompt: "En la app de recetas, ¿qué es la lógica y qué es un módulo?",
          options: [
            "Lógica: el dato de la receta. Módulo: la salida en pantalla",
            "Lógica: el teléfono que usa la app. Módulo: la receta en papel",
            "Lógica: la parte que decide al buscar. Módulo: el conjunto de búsqueda con sus funciones",
            "Lógica: la pantalla que muestra la receta. Módulo: el dato que se carga"
          ],
          correctIndex: 2,
          explanation:
            "La lógica decide y calcula, por ejemplo cómo buscar; el módulo agrupa las funciones de una tarea, como la búsqueda. Pantallas y datos son otras partes de la app.",
          concept: "logica-programa",
          requires: ["logica-programa", "modulos", "software-como-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-software-como-sistema-4-e3",
          prompt: "Completá el modelo de la app de recetas:",
          codeTemplate: [
            "Objetivo: que la familia ___ y cocine las recetas.",
            "Flujo: los ___ de la receta entran y la receta sale en pantalla.",
            "Límite: la app de ___ del teléfono queda en el entorno."
          ],
          blanks: [
            { options: ["Venda", "Encuentre", "Pinte"], correctIndex: 1 },
            { options: ["Números", "Dibujos", "Datos"], correctIndex: 2 },
            { options: ["Mensajes", "Recetas", "Cocina"], correctIndex: 0 }
          ],
          explanation:
            "El objetivo guía el modelo, los datos entran y la receta sale, y la app de mensajes queda fuera del límite. Así se describe una app completa como sistema.",
          concept: "modelo",
          requires: ["modelo", "software-como-sistema", "limites-sistema"]
        }
      ]
    },
    {
      id: "tgs-software-como-sistema-5",
      title: "Mezcla: todo el software como sistema",
      summary:
        "Repaso final: el software también muestra sinergia, caja negra, entropía y retroalimentación. Mirar la app como sistema ayuda a entenderla completa.",
      cards: [
        {
          title: "Módulos que se potencian",
          text: "Los módulos de una app rinden más juntos: el que guarda, el que calcula y el que muestra se conectan para cumplir el objetivo. Ninguno solo logra la app completa: eso es sinergia.",
          visual: "synergy",
          teaches: ["sinergia", "modulos", "software-como-sistema"]
        },
        {
          title: "La app como caja negra",
          text: "Usás una app todos los días sin mirar sus módulos ni sus funciones: la tratás como caja negra. Cuando algo falla, la abrís para ver su jerarquía y sus subsistemas.",
          visual: "black-box",
          teaches: ["caja-negra", "jerarquia-sistemas", "funcion-programa"]
        },
        {
          title: "El desorden también crece",
          text: "Si nadie revisa ni ordena el programa, el desorden crece: cada cambio apurado vuelve más difícil entender las funciones. Como en todo sistema, mantener el orden lleva esfuerzo.",
          visual: "entropy-order",
          teaches: ["entropia", "software-como-sistema"]
        },
        {
          title: "La vuelta de quien la usa",
          text: "Si la app pide una opinión al terminar y con eso corrige el próximo paso, usa retroalimentación negativa. Si además premia con puntos a quien más usa, esa vuelta positiva amplifica el uso.",
          visual: "feedback-loop",
          teaches: ["retroalimentacion", "retroalimentacion-negativa", "retroalimentacion-positiva", "software-como-sistema"]
        }
      ],
      soundscape: "memory",
      difficulty: 50,
      exercises: [
        {
          kind: "mc",
          id: "tgs-software-como-sistema-5-e1",
          prompt: "Los módulos de una app rinden más juntos que cada uno por separado. ¿Qué propiedad es?",
          options: ["Sinergia", "Entropía", "Homeostasis", "Jerarquía"],
          correctIndex: 0,
          explanation:
            "Las partes conectadas logran más que cada una sola: sinergia. Entropía, homeostasis y jerarquía describen otras propiedades y partes del sistema, no ese rendimiento extra.",
          concept: "sinergia",
          requires: ["sinergia", "modulos", "software-como-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-software-como-sistema-5-e2",
          prompt: "Usás una app sin mirar sus módulos ni sus funciones. ¿Cómo la estás tratando?",
          options: [
            "Como sistema cerrado: no intercambia nada con el entorno",
            "Como un sistema sin jerarquía ni subsistemas adentro",
            "Como un modelo: una representación simplificada de la app",
            "Como caja negra: la estudiás por sus entradas y salidas"
          ],
          correctIndex: 3,
          explanation:
            "Usar la app por sus entradas y salidas sin ver el interior es tratarla como caja negra. Mirar sus módulos y funciones sería abrir la caja.",
          concept: "caja-negra",
          requires: ["caja-negra", "software-como-sistema", "modulos"]
        },
        {
          kind: "mc",
          id: "tgs-software-como-sistema-5-e3",
          prompt: "Un equipo agrega cambios apurados sin revisar ni ordenar el programa. ¿Qué tiende a pasar?",
          options: [
            "El desorden crece y cuesta más entender las funciones",
            "El programa se ordena solo porque tiene módulos",
            "La app se vuelve un sistema cerrado sin entradas",
            "El objetivo de la app cambia sin que nadie lo decida"
          ],
          correctIndex: 0,
          explanation:
            "Mantener el orden de un sistema lleva esfuerzo; sin revisión, el desorden crece y cuesta entender las funciones. Los módulos no ordenan el programa solos.",
          concept: "entropia",
          requires: ["entropia", "software-como-sistema", "funcion-programa"]
        },
        {
          kind: "mc",
          id: "tgs-software-como-sistema-5-e4",
          prompt: "La app pide una opinión al terminar y con eso corrige el próximo paso. ¿Qué usa?",
          options: [
            "Una caja negra: la opinión no se puede observar",
            "Retroalimentación negativa: la salida vuelve para corregir",
            "Retroalimentación positiva: la salida amplifica el uso",
            "Un flujo simple: la opinión no vuelve a entrar"
          ],
          correctIndex: 1,
          explanation:
            "La opinión vuelve como entrada para corregir el siguiente paso: retroalimentación negativa. La positiva amplificaría el uso en vez de corregir.",
          concept: "retroalimentacion-negativa",
          requires: ["retroalimentacion-negativa", "software-como-sistema"]
        }
      ]
    }
  ]
};
