import type { Topic } from "@learn/shared";

/** Subsistemas y jerarquía */
export const subsistemasYJerarquia: Topic = {
  id: "tgs-subsistemas-jerarquia",
  title: "Subsistemas y jerarquía",
  description: "Sistemas dentro de sistemas: subsistemas, niveles y jerarquía, y cómo se regulan con retroalimentación.",
  lessons: [
    {
      id: "tgs-subsistemas-jerarquia-1",
      title: "Sistemas dentro de sistemas",
      summary:
        "Un subsistema es un sistema dentro de otro, con su propio objetivo y su parte del trabajo. Cada nivel contiene al siguiente y aporta al objetivo mayor.",
      cards: [
        {
          title: "Sistemas dentro de sistemas",
          text: "Un subsistema es un sistema dentro de otro, con su propio objetivo y una parte del trabajo. En una escuela, el registro de notas es un subsistema.",
          visual: "parts-to-system",
          teaches: ["subsistemas"]
        },
        {
          title: "Cada nivel tiene su parte",
          text: "El sistema mayor ocupa un nivel y cada subsistema ocupa un nivel dentro de él. El nivel de arriba coordina y el de abajo hace su parte del trabajo.",
          visual: "nested-subsystems",
          teaches: ["subsistemas", "niveles"]
        },
        {
          title: "Subsistema o componente simple",
          text: "No toda parte es un subsistema: las sillas son componentes simples; un aula es un subsistema porque tiene sus propias partes y su objetivo.",
          visual: "nested-subsystems",
          teaches: ["subsistemas", "componentes"]
        },
        {
          title: "Por qué conviene mirar por partes",
          text: "Mirar un sistema como partes más chicas ayuda a entenderlo: cada subsistema se puede analizar por separado y después ver cómo aporta al conjunto.",
          visual: "parts-to-system",
          teaches: ["subsistemas"]
        }
      ],
      soundscape: "network",
      difficulty: 26,
      exercises: [
        {
          kind: "mc",
          id: "tgs-subsistemas-jerarquia-1-e1",
          prompt: "En un hospital, la farmacia que entrega medicamentos es…",
          options: [
            "El entorno del hospital",
            "El objetivo del hospital",
            "Un componente simple sin partes",
            "Un subsistema del hospital"
          ],
          correctIndex: 3,
          explanation:
            "La farmacia es un sistema dentro del hospital, con su propio objetivo y su parte del trabajo: un subsistema. Un componente simple sería una parte sin partes propias conectadas.",
          concept: "subsistemas",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-subsistemas-jerarquia-1-e2",
          prompt: "¿Cuál de estas partes es un componente simple y no un subsistema?",
          options: [
            "Un tornillo dentro de una bicicleta",
            "La caja de cambios de un auto",
            "La cocina de un restaurante",
            "La biblioteca de una escuela"
          ],
          correctIndex: 0,
          explanation:
            "El tornillo es una parte sin partes propias conectadas: un componente simple. La caja de cambios, la cocina y la biblioteca tienen sus propias partes y su objetivo, así que son subsistemas.",
          concept: "subsistemas",
          requires: ["subsistemas", "componentes"]
        },
        {
          kind: "fill_blank",
          id: "tgs-subsistemas-jerarquia-1-e3",
          prompt: "Completá qué es un subsistema:",
          codeTemplate: [
            "Un ___ es un sistema dentro de otro, con su propio ___.",
            "Cada subsistema ocupa un ___ dentro del sistema mayor."
          ],
          blanks: [
            { options: ["Límite", "Entorno", "Subsistema"], correctIndex: 2 },
            { options: ["Objetivo", "Espacio", "Diseño"], correctIndex: 0 },
            { options: ["Peso", "Nivel", "Tamaño"], correctIndex: 1 }
          ],
          explanation:
            "Un subsistema es un sistema dentro de otro, con su propio objetivo, y ocupa un nivel dentro del sistema mayor. No es lo mismo que un componente simple sin partes conectadas.",
          concept: "subsistemas",
          requires: ["subsistemas", "niveles"]
        }
      ]
    },
    {
      id: "tgs-subsistemas-jerarquia-2",
      title: "Reconocer subsistemas",
      summary:
        "Para reconocer un subsistema, mirá si esa parte tiene sus propias piezas conectadas y un objetivo propio. Un equipo, una app y un restaurante tienen subsistemas.",
      cards: [
        {
          title: "En un equipo de fútbol",
          text: "En un equipo de fútbol, la defensa, el mediocampo y el ataque son subsistemas. Cada uno tiene su tarea y entre todos buscan el gol.",
          visual: "nested-subsystems",
          teaches: ["subsistemas"]
        },
        {
          title: "En una app de pedidos",
          text: "En una app de pedidos, la parte que muestra los menús, la que calcula el total y la que avisa al repartidor son subsistemas. Cada una hace su parte dentro de la app.",
          visual: "nested-subsystems",
          teaches: ["subsistemas"]
        },
        {
          title: "Reconocerlos es mirar adentro",
          text: "Para reconocer un subsistema, mirá si esa parte tiene sus propias piezas conectadas y un objetivo propio. Si las tiene, es un sistema dentro del sistema.",
          visual: "nested-subsystems",
          teaches: ["subsistemas"]
        }
      ],
      soundscape: "network",
      difficulty: 27,
      exercises: [
        {
          kind: "mc",
          id: "tgs-subsistemas-jerarquia-2-e1",
          prompt: "En un equipo de fútbol, el mediocampo es…",
          options: [
            "El objetivo que busca todo el equipo",
            "Un subsistema con su propia tarea dentro del equipo",
            "El entorno del equipo cuando juega de local",
            "Un componente simple sin partes conectadas"
          ],
          correctIndex: 1,
          explanation:
            "El mediocampo tiene sus propias partes conectadas y su tarea: es un subsistema del equipo. Un componente simple no tendría partes propias.",
          concept: "subsistemas",
          requires: ["subsistemas"]
        },
        {
          kind: "mc",
          id: "tgs-subsistemas-jerarquia-2-e2",
          prompt: "¿Cómo reconocés un subsistema dentro de un sistema mayor?",
          options: [
            "Mirando si queda fuera del límite del sistema mayor",
            "Mirando si no recibe entradas ni devuelve salidas",
            "Mirando si tiene sus propias partes conectadas y su objetivo",
            "Mirando si es más grande que el sistema que lo contiene"
          ],
          correctIndex: 2,
          explanation:
            "Un subsistema es un sistema dentro de otro: tiene partes conectadas y un objetivo propio. Que quede fuera del límite o que no reciba entradas no corresponde a un subsistema.",
          concept: "subsistemas",
          requires: ["subsistemas", "limites-sistema"]
        },
        {
          kind: "order_steps",
          id: "tgs-subsistemas-jerarquia-2-e3",
          prompt: "Ordená las partes de un restaurante de mayor a menor:",
          steps: [
            "El restaurante completo",
            "La cocina del restaurante",
            "La heladera de la cocina",
            "La manija de la heladera"
          ],
          explanation:
            "El restaurante contiene a la cocina, la cocina contiene a la heladera y la heladera a la manija. Cada nivel contiene partes más chicas y aporta su tarea al conjunto.",
          concept: "niveles",
          requires: ["subsistemas", "niveles"]
        },
        {
          kind: "predict_output",
          id: "tgs-subsistemas-jerarquia-2-e4",
          prompt: "¿Cómo se llama un sistema que está dentro de otro y tiene su propio objetivo? Escribí una palabra.",
          code: ["Un sistema dentro de otro es un ___."],
          acceptedOutputs: ["subsistema", "subsistemas"],
          explanation: "Un subsistema es un sistema dentro de otro, como la cocina dentro de un restaurante. Un componente simple no tiene partes propias conectadas.",
          concept: "subsistemas",
          requires: ["subsistemas"]
        }
      ]
    },
    {
      id: "tgs-subsistemas-jerarquia-3",
      title: "La jerarquía",
      summary:
        "La jerarquía es el orden de niveles: sistema, subsistemas y componentes. Cada nivel contiene al siguiente y un subsistema puede tener subsistemas propios.",
      cards: [
        {
          title: "Niveles ordenados",
          text: "La jerarquía es el orden de niveles de un sistema: sistema, subsistemas y componentes. Cada nivel contiene al siguiente y aporta al objetivo mayor.",
          visual: "nested-subsystems",
          teaches: ["jerarquia-sistemas"]
        },
        {
          title: "Un subsistema también tiene subsistemas",
          text: "Dentro de un subsistema también hay subsistemas: en una escuela, el área de deportes tiene su propio equipo de fútbol. La jerarquía puede seguir bajando.",
          visual: "nested-subsystems",
          teaches: ["jerarquia-sistemas", "subsistemas"]
        },
        {
          title: "Cada nivel con su tarea",
          text: "En una jerarquía, los niveles de arriba coordinan y los de abajo hacen el trabajo de detalle. Si un nivel no cumple su tarea, el objetivo del sistema mayor se resiente.",
          visual: "nested-subsystems",
          teaches: ["jerarquia-sistemas"]
        },
        {
          title: "Mirar la jerarquía",
          text: "Mirar la jerarquía sirve para ubicar un problema: si una app tarda, se puede revisar qué subsistema y qué componente lo demoran.",
          visual: "nested-subsystems",
          teaches: ["jerarquia-sistemas"]
        }
      ],
      soundscape: "network",
      difficulty: 28,
      exercises: [
        {
          kind: "mc",
          id: "tgs-subsistemas-jerarquia-3-e1",
          prompt: "¿Qué es la jerarquía de un sistema?",
          options: [
            "La lista de todos los componentes del sistema sin orden",
            "El entorno que rodea al sistema y lo alimenta",
            "La suma de las entradas y salidas del sistema",
            "El orden de niveles: sistema, subsistemas y componentes"
          ],
          correctIndex: 3,
          explanation:
            "La jerarquía ordena los niveles: el sistema contiene subsistemas y los subsistemas contienen componentes. Una lista sin orden no muestra qué contiene a qué.",
          concept: "jerarquia-sistemas",
          requires: ["subsistemas", "niveles"]
        },
        {
          kind: "mc",
          id: "tgs-subsistemas-jerarquia-3-e2",
          prompt: "En un hospital, el laboratorio tiene su propio sector de análisis clínicos. ¿Qué muestra esto?",
          options: [
            "Que un subsistema puede tener otros subsistemas adentro",
            "Que el laboratorio es el entorno del hospital",
            "Que el hospital no tiene jerarquía entre sus partes",
            "Que el sector de análisis es un componente simple"
          ],
          correctIndex: 0,
          explanation:
            "Un subsistema es a su vez un sistema, así que puede tener subsistemas propios. La jerarquía sigue bajando mientras las partes tengan su tarea y su objetivo.",
          concept: "jerarquia-sistemas",
          requires: ["jerarquia-sistemas", "subsistemas"]
        },
        {
          kind: "mc",
          id: "tgs-subsistemas-jerarquia-3-e3",
          prompt: "Una app tarda en confirmar un pedido. ¿Cómo ayuda la jerarquía a buscar la causa?",
          options: [
            "Se saca del análisis todo lo que está en el entorno",
            "Se revisa qué subsistema y qué componente están demorando el pedido",
            "Se cambia el objetivo del sistema sin mirar qué pasa adentro",
            "Se revisan todos los componentes sueltos y sin ningún orden"
          ],
          correctIndex: 1,
          explanation:
            "La jerarquía ubica el problema: primero en qué subsistema y después en qué componente. Saltar directo a cambiar todo el sistema suele dar vueltas sin encontrar la demora.",
          concept: "jerarquia-sistemas",
          requires: ["jerarquia-sistemas", "subsistemas", "componentes"]
        },
        {
          kind: "fill_blank",
          id: "tgs-subsistemas-jerarquia-3-e4",
          prompt: "Completá la jerarquía de un sistema:",
          codeTemplate: [
            "El sistema contiene ___.",
            "Cada subsistema contiene ___.",
            "El orden de niveles se llama ___."
          ],
          blanks: [
            { options: ["Montones", "Listados", "Subsistemas"], correctIndex: 2 },
            { options: ["Componentes", "Entornos", "Flujos"], correctIndex: 0 },
            { options: ["Secuencia", "Jerarquía", "Estructura"], correctIndex: 1 }
          ],
          explanation:
            "El sistema contiene subsistemas y cada subsistema contiene componentes: ese orden de niveles es la jerarquía. Confundirla con la estructura o con un flujo deja afuera qué contiene a qué.",
          concept: "jerarquia-sistemas",
          requires: ["jerarquia-sistemas", "subsistemas", "componentes"]
        }
      ]
    },
    {
      id: "tgs-subsistemas-jerarquia-4",
      title: "Un caso nuevo: repartir el trabajo",
      summary:
        "Un club de barrio reparte su trabajo en subsistemas. Un cambio en uno de ellos se siente en el sistema mayor.",
      cards: [
        {
          title: "Mirá una empresa de colectivos",
          text: "En una empresa de colectivos hay subsistemas: la oficina que arma los recorridos, el taller que revisa los coches y los choferes que manejan. Cada uno tiene su objetivo y su parte del trabajo.",
          visual: "nested-subsystems",
          teaches: ["subsistemas"]
        },
        {
          title: "Repartir el trabajo en niveles",
          text: "La oficina arma recorridos y horarios, el taller revisa motores y frenos, y los choferes cumplen los viajes. Cada subsistema ayuda al objetivo mayor: que los pasajeros lleguen a destino.",
          visual: "nested-subsystems",
          teaches: ["jerarquia-sistemas"]
        },
        {
          title: "Un cambio en un subsistema",
          text: "Si el taller tarda más en revisar un coche, salen menos unidades a la calle y los pasajeros esperan más. Cambiar un subsistema cambia el resultado del sistema mayor.",
          visual: "nested-subsystems",
          teaches: ["subsistemas", "jerarquia-sistemas"]
        }
      ],
      soundscape: "network",
      difficulty: 29,
      exercises: [
        {
          kind: "mc",
          id: "tgs-subsistemas-jerarquia-4-e1",
          prompt: "En una empresa de colectivos, el taller es…",
          options: [
            "El entorno que rodea a la empresa todos los días",
            "Un componente simple que no tiene partes conectadas",
            "Un subsistema con su objetivo y su nivel en la jerarquía",
            "El sistema mayor que contiene a toda la empresa"
          ],
          correctIndex: 2,
          explanation:
            "El taller tiene sus partes conectadas y su objetivo, y ayuda al objetivo de la empresa: es un subsistema. El sistema mayor es la empresa completa.",
          concept: "subsistemas",
          requires: ["subsistemas", "jerarquia-sistemas"]
        },
        {
          kind: "mc",
          id: "tgs-subsistemas-jerarquia-4-e2",
          prompt: "El taller tarda más en revisar un coche y salen menos unidades a la calle. ¿Qué muestra esto?",
          options: [
            "Que los subsistemas no se relacionan con el sistema mayor",
            "Que la empresa pierde su jerarquía al cambiar un horario",
            "Que el entorno de la empresa deja de tener entradas",
            "Que cambiar un subsistema afecta al sistema mayor"
          ],
          correctIndex: 3,
          explanation:
            "Los subsistemas aportan al objetivo mayor: si el taller se atrasa, los pasajeros esperan más. Un subsistema no vive separado del resto del sistema.",
          concept: "subsistemas",
          requires: ["subsistemas", "jerarquia-sistemas"]
        },
        {
          kind: "order_steps",
          id: "tgs-subsistemas-jerarquia-4-e3",
          prompt: "Ordená de mayor a menor los niveles de una empresa de colectivos:",
          steps: [
            "La empresa de colectivos",
            "El taller de la empresa",
            "El equipo que revisa motores",
            "Un tornillo del motor"
          ],
          explanation:
            "La empresa contiene al taller, el taller contiene al equipo y el equipo contiene al tornillo. Cada nivel contiene al siguiente y cumple su parte.",
          concept: "jerarquia-sistemas",
          requires: ["subsistemas", "jerarquia-sistemas", "niveles"]
        }
      ]
    },
    {
      id: "tgs-l2",
      title: "Mezcla: partes que se regulan",
      summary:
        "Los subsistemas y la jerarquía se combinan con la retroalimentación: dentro de un sistema, un termostato o un aviso de la app corrigen el rumbo.",
      cards: [
        {
          title: "Sistemas dentro del sistema",
          text: "En una panadería, el área de horneado es un subsistema: un sistema dentro de otro con su propio objetivo, que aporta al objetivo mayor de vender pan.",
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
          title: "Jerarquía de niveles",
          text: "Un subsistema puede contener componentes. En un hospital: el hospital contiene a la guardia, y la guardia contiene camillas y consultorios. Cada nivel cumple su parte.",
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
      difficulty: 30,
      exercises: [
        {
          kind: "mc",
          id: "tgs-l2-e1",
          prompt: "En una escuela, el sistema de notas es…",
          options: [
            "Un subsistema de la escuela",
            "La salida de la escuela",
            "El objetivo de la escuela",
            "El entorno de la escuela"
          ],
          correctIndex: 0,
          explanation:
            "El registro de notas es un sistema dentro de la escuela, con su propio objetivo que aporta a enseñar: un subsistema. No es el entorno porque está adentro, y no es la salida porque hace su propia tarea.",
          concept: "subsistemas",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-l2-e2",
          prompt: "Un termostato mide la temperatura y enciende o apaga la calefacción. ¿Qué proceso del sistema muestra?",
          options: ["Objetivo", "Subsistema", "Retroalimentación", "Jerarquía"],
          correctIndex: 2,
          explanation:
            "La temperatura medida vuelve como entrada para corregir la calefacción: retroalimentación. El termostato es un subsistema del sistema de calefacción, y lo que hace es regular con retroalimentación.",
          concept: "retroalimentacion",
          requires: ["entrada-proceso-salida"]
        },
        {
          kind: "mc",
          id: "tgs-l2-e5",
          prompt: "Un horno eléctrico marca 180 °C y su objetivo es 200 °C. Enciende la resistencia y vuelve a medir. ¿Qué es esa nueva medición que vuelve a entrar?",
          options: [
            "Un componente que reemplaza a la resistencia",
            "Una entrada nueva que sirve para corregir el rumbo",
            "Una salida que no vuelve a entrar al sistema",
            "El objetivo que el horno busca cumplir"
          ],
          correctIndex: 1,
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
            "Jerarquía típica: el sistema contiene subsistemas, y cada subsistema contiene componentes. En una escuela, la escuela contiene al registro de notas y el registro a las planillas.",
          concept: "jerarquia-sistemas",
          requires: ["subsistemas", "definicion-sistema"]
        }
      ]
    }
  ]
};
