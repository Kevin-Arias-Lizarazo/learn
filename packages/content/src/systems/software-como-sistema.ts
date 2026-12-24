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
          text: "En una app de pedidos, el pedido que cargás es el dato de entrada; la lógica, la parte que decide y calcula, es el proceso; el seguimiento y la notificación son la salida.",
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
          prompt: "En una app de pedidos, ¿qué es la ENTRADA del sistema?",
          options: [
            "El repartidor que llega a la puerta",
            "La notificación 'tu pedido llegó'",
            "El pedido que hace el usuario",
            "La lista de restaurantes que guarda"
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
            { options: ["funciones", "pantallas", "datos"], correctIndex: 2 },
            { options: ["funciones", "datos", "pantallas"], correctIndex: 0 },
            { options: ["funciones", "pantallas", "entradas"], correctIndex: 1 }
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
            "Módulos del entorno",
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
          title: "Mirá una app de gastos",
          text: "En una app de gastos, el monto y la fecha que cargás son los datos de entrada; la lógica suma y agrupa por categoría; la salida es el total del mes en pantalla.",
          visual: "input-process-output",
          teaches: ["software-como-sistema", "logica-programa", "datos"]
        },
        {
          title: "Sus módulos",
          text: "La app de gastos tiene módulos: carga de gastos, categorías y resumen. Cada módulo agrupa funciones y cumple su parte del objetivo: que sepas en qué gastás.",
          visual: "nested-subsystems",
          teaches: ["modulos", "subsistemas", "funcion-programa"]
        },
        {
          title: "Módulos y funciones",
          text: "Una función hace una tarea puntual, como convertir un monto a otra moneda. Un módulo agrupa varias funciones que trabajan juntas y la app agrupa los módulos.",
          visual: "nested-subsystems",
          teaches: ["modulos", "funcion-programa"]
        }
      ],
      soundscape: "network",
      difficulty: 47,
      exercises: [
        {
          kind: "mc",
          id: "tgs-software-como-sistema-2-e1",
          prompt: "En una app de gastos, ¿qué son los datos de entrada?",
          options: [
            "El monto y la fecha de cada gasto que cargás",
            "El total del mes que muestra la pantalla",
            "El módulo que suma por categoría",
            "La lógica que agrupa los gastos"
          ],
          correctIndex: 0,
          explanation:
            "Los datos de entrada son lo que la persona carga para que la app trabaje: el monto y la fecha. El total que muestra la pantalla es la salida.",
          concept: "software-como-sistema",
          requires: ["software-como-sistema", "datos"]
        },
        {
          kind: "mc",
          id: "tgs-software-como-sistema-2-e2",
          prompt: "En esa app, ¿qué es la lógica?",
          options: [
            "El total del mes que se muestra en pantalla",
            "La parte que suma y agrupa los gastos por categoría",
            "El botón de guardar que aparece en la pantalla",
            "El monto y la fecha que cargás en el formulario"
          ],
          correctIndex: 1,
          explanation:
            "La lógica es la parte que decide y calcula: suma y agrupa los gastos por categoría. El botón es pantalla, el monto y la fecha son datos y el total es la salida.",
          concept: "logica-programa",
          requires: ["logica-programa", "software-como-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-software-como-sistema-2-e3",
          prompt: "Completá las partes de una app de gastos:",
          codeTemplate: [
            "Entrada: el ___ y la fecha de cada gasto.",
            "Proceso: la ___ que suma y agrupa por categoría.",
            "Salida: el ___ del mes en pantalla."
          ],
          blanks: [
            { options: ["Resumen", "Botón", "Monto"], correctIndex: 2 },
            { options: ["Lógica", "Categoría", "Pantalla"], correctIndex: 0 },
            { options: ["Botón", "Total", "Monto"], correctIndex: 1 }
          ],
          explanation:
            "El monto y la fecha entran como datos, la lógica suma y agrupa y la salida es el total del mes. Cada parte aporta al objetivo de saber en qué gastás.",
          concept: "software-como-sistema",
          requires: ["software-como-sistema", "modulos", "logica-programa"]
        },
        {
          kind: "predict_output",
          id: "tgs-software-como-sistema-2-e4",
          prompt: "¿Cómo se llama cada subsistema de una app que agrupa funciones? Escribí una palabra.",
          code: ["Un subsistema de una app que agrupa funciones es un ___."],
          acceptedOutputs: ["módulo", "modulo", "módulos", "modulos"],
          explanation: "Un módulo es un subsistema de la app que agrupa funciones, como la carga de gastos o el resumen. Una función es más chica: hace una tarea puntual.",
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
          text: "Una app de pedidos manda el pedido al sistema del restaurante y recibe si está listo. Esa salida de la app es la entrada de otro sistema: el flujo cruza su límite.",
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
          prompt: "Una app de pedidos manda el pedido al restaurante y recibe si está listo. ¿Qué muestra esto?",
          options: [
            "Que el restaurante es un subsistema dentro de la app",
            "Que la app es un sistema cerrado porque no intercambia información",
            "Que la app es abierta: intercambia salidas y entradas con otros sistemas",
            "Que el pedido es un módulo y no una entrada del sistema"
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
          prompt: "La app de turnos te avisa que el día elegido es feriado, lo cambiás y la app recibe el nuevo día. ¿Qué es eso?",
          options: [
            "Un flujo simple que no tiene ninguna vuelta del resultado",
            "Un módulo nuevo que aparece de golpe en el entorno",
            "Un límite que impide la entrada de datos a la app",
            "Retroalimentación: la salida vuelve como entrada para corregir"
          ],
          correctIndex: 3,
          explanation:
            "El aviso es una salida que vuelve como entrada nueva para corregir el turno: retroalimentación. Sin esa vuelta, la persona no sabría que el día elegido no sirve.",
          concept: "retroalimentacion",
          requires: ["retroalimentacion", "software-como-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-software-como-sistema-3-e3",
          prompt: "¿Qué queda en el entorno de una app de turnos que no cobra?",
          options: [
            "El cobro del turno y la obra social del paciente",
            "La lógica que arma los turnos del día",
            "El módulo de pantallas y sus funciones",
            "Los datos que la persona carga en el formulario"
          ],
          correctIndex: 0,
          explanation:
            "Si la app no cobra, el cobro y la obra social quedan afuera, en el entorno. La lógica, el módulo de pantallas y los datos son partes de la app.",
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
          text: "Querés modelar una app que reserva canchas de fútbol del barrio. El objetivo en una frase: que un grupo encuentre una cancha libre y la reserve. Esa frase guía las decisiones.",
          visual: "process-map",
          teaches: ["analisis-antes-codigo", "modelo"]
        },
        {
          title: "Su límite",
          text: "El límite deja afuera el pago en efectivo en el club y el portón de la cancha. Si el grupo paga en la cancha, ese pago queda en el entorno, no en la app.",
          visual: "boundary-environment",
          teaches: ["limites-sistema", "software-como-sistema"]
        },
        {
          title: "Sus partes y su flujo",
          text: "Las entradas son los datos del grupo, la fecha y la hora; la lógica revisa si la cancha está libre; la salida es la reserva confirmada. Los módulos son reservas, canchas y avisos.",
          visual: "software-system",
          teaches: ["software-como-sistema", "modulos", "logica-programa", "datos"]
        }
      ],
      soundscape: "terminal",
      difficulty: 49,
      exercises: [
        {
          kind: "mc",
          id: "tgs-software-como-sistema-4-e1",
          prompt: "¿Cuál es el objetivo de una app que reserva canchas de fútbol?",
          options: [
            "Que la app funcione sin recibir ninguna entrada de datos",
            "Que un grupo encuentre una cancha libre y la reserve",
            "Que la app guarde la mayor cantidad de datos posible",
            "Que los módulos tengan la mayor cantidad de funciones"
          ],
          correctIndex: 1,
          explanation:
            "El objetivo describe para qué existe la app y para quién: que un grupo encuentre una cancha libre y la reserve. Guardar más datos o tener más funciones son medios, no el objetivo.",
          concept: "analisis-antes-codigo",
          requires: ["analisis-antes-codigo", "modelo"]
        },
        {
          kind: "mc",
          id: "tgs-software-como-sistema-4-e2",
          prompt: "En la app de canchas, ¿qué es la lógica y qué es un módulo?",
          options: [
            "Lógica: el dato de la fecha y la hora. Módulo: la salida que se ve en pantalla",
            "Lógica: el aviso que le llega al grupo. Módulo: la reserva que se confirma",
            "Lógica: la parte que revisa si la cancha está libre. Módulo: el conjunto de reservas",
            "Lógica: la pantalla que muestra la cancha. Módulo: el dato que se carga allí"
          ],
          correctIndex: 2,
          explanation:
            "La lógica decide y calcula, por ejemplo si la cancha está libre; el módulo agrupa las funciones de una tarea, como las reservas. Pantallas y datos son otras partes de la app.",
          concept: "logica-programa",
          requires: ["logica-programa", "modulos", "software-como-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-software-como-sistema-4-e3",
          prompt: "Completá el modelo de la app de canchas:",
          codeTemplate: [
            "Objetivo: que un grupo ___ una cancha libre y la reserve.",
            "Límite: el pago en efectivo queda en el ___.",
            "Flujo: los ___ del grupo, la fecha y la hora entran; sale la reserva confirmada."
          ],
          blanks: [
            { options: ["Pida", "Venda", "Encuentre"], correctIndex: 2 },
            { options: ["Entorno", "Flujo", "Sistema"], correctIndex: 0 },
            { options: ["Avisos", "Datos", "Módulos"], correctIndex: 1 }
          ],
          explanation:
            "El objetivo guía el modelo, el límite deja el pago en efectivo afuera y el flujo va de los datos del grupo a la reserva confirmada. Así se describe una app completa como sistema.",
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
          text: "Los módulos de una app se conectan para lograr algo que ninguno hace solo: guardar, calcular y mostrar forman la app completa. Eso es sinergia.",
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
          prompt: "La app de turnos suma una función que valida la obra social y otra que confirma el turno: recién juntas logran el objetivo. ¿Qué propiedad muestra eso?",
          options: ["Sinergia", "Entropía", "Emergencia", "Homeostasis"],
          correctIndex: 0,
          explanation:
            "Las funciones conectadas logran algo que ninguna hace sola: sinergia. Entropía, emergencia y homeostasis describen otras propiedades del sistema.",
          concept: "sinergia",
          requires: ["sinergia", "modulos", "software-como-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-software-como-sistema-5-e2",
          prompt: "Usás una app de mapas sin abrir su código ni mirar sus módulos. ¿Cómo la estás tratando?",
          options: [
            "Como sistema aislado: no intercambia nada con el entorno",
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
          prompt: "En un equipo de desarrollo, cada parche apurado hace más difícil entender el programa. ¿Qué propiedad describe esa tendencia?",
          options: [
            "Entropía: el desorden crece si no se pone esfuerzo en ordenar",
            "Homeostasis: el programa mantiene su calidad en un rango",
            "Equifinalidad: el mismo programa se logra por caminos distintos",
            "Sinergia: los módulos rinden más juntos que separados"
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
          prompt: "La app premia con un mes gratis a quien invita amigos, y eso trae más invitados cada vez. ¿Qué retroalimentación es?",
          options: [
            "Un límite: separa las invitaciones del entorno",
            "Positiva: refuerza el mismo cambio y lo hace crecer",
            "Negativa: corrige el resultado para acercarlo al objetivo",
            "Un flujo simple: las invitaciones no vuelven a entrar"
          ],
          correctIndex: 1,
          explanation:
            "Cada invitado trae más invitados y más premios: la vuelta amplifica el mismo cambio. Es retroalimentación positiva, no negativa.",
          concept: "retroalimentacion-positiva",
          requires: ["retroalimentacion-negativa", "retroalimentacion-positiva", "software-como-sistema"]
        }
      ]
    }
  ]
};
