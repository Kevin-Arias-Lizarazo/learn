import type { Topic } from "@learn/shared";

/** Límites y entorno */
export const limitesYEntorno: Topic = {
  id: "tgs-limites-y-entorno",
  title: "Límites y entorno",
  description: "Dónde termina el sistema y qué queda afuera, en el entorno.",
  lessons: [
    {
      id: "tgs-l4",
      title: "Dentro y fuera",
      summary:
        "El límite marca qué es parte del sistema y qué queda afuera, en el entorno. Definirlo antes de construir evita que el proyecto crezca sin rumbo.",
      cards: [
        {
          title: "Dentro y fuera",
          text: "Un sistema tiene un límite: una frontera que marca qué es parte del sistema y qué queda afuera, en el entorno. En una escuela, las aulas están adentro; la familia y el barrio quedan en el entorno.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        },
        {
          title: "El entorno",
          text: "El entorno son otros sistemas, personas y redes que rodean al sistema. Una app de pedidos depende del restaurante, del repartidor y de la conexión.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        },
        {
          title: "El límite de un proyecto",
          text: "Antes de construir, definí qué resuelve tu sistema y qué queda en el entorno. Si el sistema de una biblioteca solo presta libros, el reparto a domicilio queda afuera.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        },
        {
          title: "El entorno cambia",
          text: "El entorno no está quieto: cambian las personas, las reglas y otros sistemas. Un sistema que ignora esos cambios se queda sin entradas o sin salidas útiles.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 16,
      exercises: [
        {
          kind: "mc",
          id: "tgs-l4-e1",
          prompt: "En una app de pedidos, ¿qué queda en el entorno?",
          options: [
            "El pedido que carga el usuario",
            "Los restaurantes y la red",
            "La parte que calcula el total",
            "La pantalla de seguimiento del pedido"
          ],
          correctIndex: 1,
          explanation:
            "El entorno son los sistemas y actores externos que rodean a la app: restaurantes, repartidores y la red. El pedido y lo que la app calcula o muestra son parte del sistema.",
          concept: "limites-sistema",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-l4-e2",
          prompt: "¿Qué pasa si el límite de un proyecto no está claro?",
          options: [
            "El proyecto cambia de objetivo sin querer",
            "El proyecto se reparte mejor entre las partes",
            "El proyecto crece sin rumbo definido",
            "El proyecto necesita menos partes cada vez"
          ],
          correctIndex: 2,
          explanation:
            "Sin un límite claro no se sabe qué entra en el trabajo y qué se asume externo, y el alcance crece sin control. Un límite difuso no ordena nada por sí mismo.",
          concept: "limites-sistema",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-l3-e2",
          prompt: "¿Por qué conviene definir el límite de un sistema antes de construirlo?",
          options: [
            "Para que el sistema tenga más componentes",
            "Para que el objetivo cambie según el entorno",
            "No conviene: el límite aparece al terminar",
            "Para saber qué resuelve y qué queda afuera"
          ],
          correctIndex: 3,
          explanation:
            "El límite define el alcance: qué entra en el diseño y qué se asume externo. Sin límite claro, el trabajo crece sin rumbo.",
          concept: "limites-sistema",
          requires: ["definicion-sistema"]
        }
      ]
    },
    {
      id: "tgs-limites-y-entorno-2",
      title: "Reconocer la frontera",
      summary:
        "El límite de un sistema no siempre es una pared: está en quién o qué es parte del sistema. Trazarlo es una elección del análisis.",
      cards: [
        {
          title: "Dónde trazar la línea",
          text: "En un club de fútbol, la cancha y los jugadores están dentro del sistema; la liga, los árbitros y los clubes rivales quedan en el entorno.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        },
        {
          title: "Un límite que no es una pared",
          text: "El límite de un equipo de fútbol no es una pared: está en quién está en la lista y quién no. El límite de una app está en qué hace y qué deja para otros sistemas.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        },
        {
          title: "Una frontera que se decide",
          text: "Cuando analizás un sistema, el límite no viene dado: lo elegís vos. Elegir qué queda adentro cambia qué partes, entradas y salidas analizás.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 17,
      exercises: [
        {
          kind: "mc",
          id: "tgs-limites-y-entorno-2-e1",
          prompt: "En una cabina de peaje, ¿qué queda en el entorno?",
          options: [
            "La ruta y los autos que pasan",
            "La caja que guarda el dinero",
            "La máquina que lee el pase",
            "La barrera que se levanta y baja"
          ],
          correctIndex: 0,
          explanation:
            "La ruta y los autos rodean a la cabina y no son parte de su sistema: quedan en el entorno. La caja, la máquina y la barrera están adentro.",
          concept: "limites-sistema",
          requires: ["limites-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-limites-y-entorno-2-e2",
          prompt: "¿Qué significa que el límite de un sistema se elige?",
          options: [
            "Que el entorno deja de existir cuando se elige un límite",
            "Que quien analiza decide qué queda adentro y qué queda afuera",
            "Que el sistema no tiene partes hasta que alguien lo elige",
            "Que el límite siempre coincide con las paredes del edificio"
          ],
          correctIndex: 1,
          explanation:
            "Analizar un sistema empieza por decidir dónde trazar el límite: qué partes entran y qué queda en el entorno. El límite no siempre coincide con una pared visible.",
          concept: "limites-sistema",
          requires: ["limites-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-limites-y-entorno-2-e3",
          prompt: "Completá la frontera del kiosco:",
          codeTemplate: [
            "El ___ marca dónde empieza el kiosco y qué queda afuera.",
            "Los clientes y el proveedor quedan en el ___."
          ],
          blanks: [
            { options: ["Límite", "Objetivo", "Flujo"], correctIndex: 0 },
            { options: ["Sistema", "Entorno", "Límite"], correctIndex: 1 }
          ],
          explanation:
            "El límite marca dónde empieza el kiosco y qué queda afuera; los clientes y el proveedor quedan en el entorno. Reconocerlos ayuda a saber qué es parte del sistema y qué no.",
          concept: "limites-sistema",
          requires: ["limites-sistema"]
        },
        {
          kind: "predict_output",
          id: "tgs-limites-y-entorno-2-e4",
          prompt: "¿Cómo se llama lo que separa el sistema del entorno? Escribí una palabra.",
          code: ["Lo que separa el sistema del entorno es el ___."],
          acceptedOutputs: ["límite", "limite", "frontera"],
          explanation: "El límite marca qué es parte del sistema y qué queda en el entorno. El entorno es lo que rodea, no la frontera misma.",
          concept: "limites-sistema",
          requires: ["limites-sistema"]
        }
      ]
    },
    {
      id: "tgs-limites-y-entorno-3",
      title: "Cómo se cruza el límite",
      summary:
        "Las entradas y las salidas cruzan el límite. El límite además filtra: cada sistema acepta ciertas entradas y rechaza otras.",
      cards: [
        {
          title: "Por dónde pasa el flujo",
          text: "Lo que entra y lo que sale cruza el límite del sistema. En una juguera, la fruta entra por la puerta; el jugo sale por el mostrador.",
          visual: "boundary-environment",
          teaches: ["limites-sistema", "flujo-sistema"]
        },
        {
          title: "El límite filtra",
          text: "El límite no deja pasar cualquier cosa: la juguera recibe fruta y no recibe piedras. Cada sistema acepta ciertas entradas y rechaza otras.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        },
        {
          title: "Límite y flujo juntos",
          text: "Si no sabés dónde está el límite, no sabés qué son entradas y qué es entorno. Trazar el límite es lo que permite ordenar el flujo del sistema.",
          visual: "boundary-environment",
          teaches: ["limites-sistema", "flujo-sistema"]
        },
        {
          title: "Tres preguntas sobre el límite",
          text: "Para revisar un límite, preguntate: ¿qué trabajo hace el sistema?, ¿qué depende de otros?, ¿dónde empieza y dónde termina?",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 18,
      exercises: [
        {
          kind: "mc",
          id: "tgs-limites-y-entorno-3-e1",
          prompt: "En una juguera, ¿qué cruza el límite como entrada?",
          options: [
            "El motor que está dentro de la máquina de jugos",
            "El mostrador donde se atiende al público",
            "La fruta que llega del proveedor cada mañana",
            "El jugo que se lleva el cliente en la mañana"
          ],
          correctIndex: 2,
          explanation:
            "La fruta entra al sistema desde el entorno: cruza el límite como entrada. El jugo es la salida, y el motor y el mostrador son partes internas.",
          concept: "limites-sistema",
          requires: ["limites-sistema", "entrada-proceso-salida"]
        },
        {
          kind: "mc",
          id: "tgs-limites-y-entorno-3-e2",
          prompt: "¿Qué significa que el límite filtra lo que pasa?",
          options: [
            "Que ninguna entrada puede cruzar el límite jamás",
            "Que el sistema rechaza todas las entradas que llegan",
            "Que todas las salidas vuelven como entradas nuevas",
            "Que el sistema acepta algunas entradas y otras no"
          ],
          correctIndex: 3,
          explanation:
            "El límite deja pasar ciertas entradas y rechaza otras: una juguera recibe fruta y no recibe piedras. Que nada cruce el límite dejaría al sistema sin entradas ni salidas.",
          concept: "limites-sistema",
          requires: ["limites-sistema"]
        },
        {
          kind: "order_steps",
          id: "tgs-limites-y-entorno-3-e3",
          prompt: "Ordená cómo analizar el límite de una verdulería:",
          steps: [
            "Identificar qué trabajo hace la verdulería",
            "Separar lo que depende de otros, como el proveedor",
            "Marcar dónde empieza lo de la verdulería y dónde termina",
            "Revisar qué entra y qué sale por ese límite"
          ],
          explanation:
            "Primero se define el trabajo del sistema, después se separa lo que depende de otros y recién ahí se traza el límite. Con el límite marcado se puede mirar qué cruza como entrada y salida.",
          concept: "limites-sistema",
          requires: ["limites-sistema", "flujo-sistema"]
        }
      ]
    },
    {
      id: "tgs-limites-y-entorno-4",
      title: "Un caso nuevo: elegir el límite",
      summary:
        "Elegir el límite de una app de turnos cambia qué partes, entradas y salidas tiene. Definirlo primero evita prometer trabajo que el sistema no hace.",
      cards: [
        {
          title: "El límite de una app de turnos",
          text: "En una app de turnos médicos, decidí el límite: ¿la app solo reserva turnos o también cobra? Lo que decidís que quede adentro cambia qué partes necesitás.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        },
        {
          title: "Dos límites posibles",
          text: "Si el límite de una app de turnos deja afuera los pagos, esos pagos son parte del entorno. El mismo sistema, con otro límite, tiene más entradas, salidas y partes.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        },
        {
          title: "Por qué conviene decidirlo primero",
          text: "Definir el límite antes de construir evita prometer trabajo que el sistema no hace. Primero se marca adentro y afuera; después se arman las partes.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 19,
      exercises: [
        {
          kind: "mc",
          id: "tgs-limites-y-entorno-4-e1",
          prompt: "Una app de turnos médicos solo reserva turnos y no cobra. ¿Qué queda en el entorno?",
          options: [
            "El cobro del turno y la obra social del paciente",
            "El calendario de turnos disponibles",
            "La pantalla donde se elige el día",
            "La confirmación del turno en el teléfono"
          ],
          correctIndex: 0,
          explanation:
            "Si el límite de la app deja afuera el cobro, el cobro y la obra social quedan en el entorno. El calendario, la pantalla y la confirmación son parte del sistema.",
          concept: "limites-sistema",
          requires: ["limites-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-limites-y-entorno-4-e2",
          prompt: "El mismo sistema con otro límite, ¿qué cambia?",
          options: [
            "Cambia el objetivo sin cambiar ninguna de sus partes",
            "Cambia qué partes, entradas y salidas tiene el sistema",
            "Cambia solo el nombre que el sistema usa por dentro",
            "Cambia la cantidad de personas que usan el sistema"
          ],
          correctIndex: 1,
          explanation:
            "Mover el límite cambia qué partes entran, qué recibís del entorno y qué devolvés. El límite es una elección del análisis, no algo fijo.",
          concept: "limites-sistema",
          requires: ["limites-sistema"]
        },
        {
          kind: "order_steps",
          id: "tgs-limites-y-entorno-4-e3",
          prompt: "Ordená cómo decidir el límite de una app nueva:",
          steps: [
            "Escribir en una frase qué problema resuelve la app",
            "Decidir qué tareas quedan adentro de la app",
            "Dejar en el entorno lo que dependa de otros sistemas",
            "Revisar qué entradas y salidas cruzan ese límite"
          ],
          explanation:
            "Primero se dice qué problema resuelve, después qué tareas entran, qué queda afuera y por último qué cruza la frontera. Si empezás por las pantallas, el límite queda desordenado.",
          concept: "limites-sistema",
          requires: ["limites-sistema", "flujo-sistema"]
        }
      ]
    },
    {
      id: "tgs-limites-y-entorno-5",
      title: "Mezcla: el límite y el flujo",
      summary:
        "Límite, partes y flujo se miran juntos: el límite separa el sistema del entorno, adentro se conectan las partes y el flujo transforma entradas en salidas.",
      cards: [
        {
          title: "Límite, partes y flujo",
          text: "El límite separa el sistema del entorno; adentro, las partes se conectan y el flujo transforma las entradas en salidas. Las tres ideas se miran juntas.",
          visual: "boundary-environment",
          teaches: ["limites-sistema", "estructura-sistema", "flujo-sistema"]
        },
        {
          title: "Un caso con las tres ideas",
          text: "En un club de fútbol, el límite deja afuera a la liga y a los clubes rivales; adentro, los jugadores y la cancha se conectan; el flujo va de la inscripción del equipo al partido jugado.",
          visual: "boundary-environment",
          teaches: ["limites-sistema", "estructura-sistema", "flujo-sistema"]
        },
        {
          title: "Si el límite está mal",
          text: "Si el límite de un taller deja afuera a los proveedores de repuestos, el análisis no explica por qué a veces falta material. El límite decide qué parte del problema estás mirando.",
          visual: "boundary-environment",
          teaches: ["limites-sistema"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 20,
      exercises: [
        {
          kind: "mc",
          id: "tgs-limites-y-entorno-5-e1",
          prompt: "En una biblioteca, ¿qué queda afuera del límite?",
          options: [
            "El registro de socios y préstamos",
            "El mostrador donde se entrega el libro",
            "Las librerías donde se compran los libros nuevos",
            "Los estantes donde se guardan los libros"
          ],
          correctIndex: 2,
          explanation:
            "Las librerías son otros sistemas que venden libros: quedan en el entorno. Los estantes, el registro y el mostrador son partes de la biblioteca.",
          concept: "limites-sistema",
          requires: ["limites-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-limites-y-entorno-5-e2",
          prompt: "Una biblioteca deja afuera las compras de libros nuevos. ¿Qué muestra eso?",
          options: [
            "Que la biblioteca no tiene entradas ni salidas posibles",
            "Que la estructura de la biblioteca pierde sus conexiones",
            "Que el objetivo de la biblioteca deja de existir por eso",
            "Que el límite elegido deja las compras fuera del análisis"
          ],
          correctIndex: 3,
          explanation:
            "Si las compras quedan en el entorno, la biblioteca las trata como algo externo. Elegir otro límite las traería adentro como parte del sistema.",
          concept: "limites-sistema",
          requires: ["limites-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-limites-y-entorno-5-e3",
          prompt: "En un sistema, ¿cómo se relacionan el límite y las entradas?",
          options: [
            "Las entradas cruzan el límite desde el entorno hacia adentro",
            "Las entradas quedan siempre dentro sin cruzar el límite",
            "El límite es otra entrada que el sistema recibe de afuera",
            "El límite impide que existan salidas hacia el entorno"
          ],
          correctIndex: 0,
          explanation:
            "El límite separa el sistema del entorno y las entradas lo cruzan para llegar adentro. El límite no es una entrada más: es la frontera que las ordena.",
          concept: "limites-sistema",
          requires: ["limites-sistema", "entrada-proceso-salida"]
        },
        {
          kind: "fill_blank",
          id: "tgs-limites-y-entorno-5-e4",
          prompt: "Completá el resumen de fronteras:",
          codeTemplate: [
            "El ___ separa el sistema de lo que lo rodea.",
            "Lo que rodea al sistema se llama ___.",
            "Las entradas y salidas ___ esa frontera."
          ],
          blanks: [
            { options: ["Objetivo", "Proceso", "Límite"], correctIndex: 2 },
            { options: ["Entorno", "Estructura", "Sistema"], correctIndex: 0 },
            { options: ["Reparten", "Cruzan", "Cortan"], correctIndex: 1 }
          ],
          explanation:
            "El límite separa el sistema del entorno, y las entradas y salidas cruzan esa frontera. Reconocerla ayuda a saber qué es parte del sistema y qué no.",
          concept: "limites-sistema",
          requires: ["limites-sistema"]
        }
      ]
    }
  ]
};
