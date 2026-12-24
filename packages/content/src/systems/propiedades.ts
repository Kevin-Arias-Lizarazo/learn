import type { Topic } from "@learn/shared";

/** Propiedades de los sistemas */
export const propiedades: Topic = {
  id: "tgs-propiedades",
  title: "Propiedades",
  description: "Sinergia, emergencia, entropía, homeostasis y equifinalidad: lo que el conjunto logra y ninguna parte tiene sola.",
  lessons: [
    {
      id: "tgs-propiedades-1",
      title: "Sinergia: juntas rinden más",
      summary:
        "Una propiedad de un sistema es algo que muestra el conjunto y no una parte aislada. La sinergia es cuando las partes conectadas logran más que cada una por separado.",
      cards: [
        {
          title: "Qué es una propiedad del sistema",
          text: "Una propiedad de un sistema es una característica que el conjunto muestra y que no se ve en una parte aislada. Por ejemplo, transportar aparece en el auto, no en la rueda.",
          visual: "parts-to-system",
          teaches: ["propiedad-sistema"]
        },
        {
          title: "Sinergia",
          text: "Dos personas empujan el mismo carro cargado y lo mueven más lejos que empujando cada una por su lado. La sinergia es cuando las partes juntas logran más que la suma de cada una.",
          visual: "synergy",
          teaches: ["sinergia"]
        },
        {
          title: "Sinergia en un equipo",
          text: "En un equipo de fútbol, dos jugadores que se pasan la pelota logran una jugada que ninguno hace solo. Juntos rinden más que separados: eso es sinergia.",
          visual: "synergy",
          teaches: ["sinergia"]
        },
        {
          title: "Sinergia no es solo sumar partes",
          text: "La sinergia no es juntar partes y ya: tienen que estar conectadas. Tres músicos que tocan cada uno por su lado no suenan como una banda.",
          visual: "synergy",
          teaches: ["sinergia"]
        }
      ],
      soundscape: "orbit",
      difficulty: 31,
      exercises: [
        {
          kind: "mc",
          id: "tgs-propiedades-1-e1",
          prompt: "Dos personas empujan el mismo carro y lo mueven más lejos que empujando por separado. ¿Qué propiedad es?",
          options: [
            "Reparto: cada persona empuja la mitad del carro",
            "Esfuerzo: cada persona empuja con más fuerza que antes",
            "Sinergia: juntas logran más que la suma de cada una",
            "Acuerdo: las personas se ponen de acuerdo para empujar"
          ],
          correctIndex: 2,
          explanation:
            "Las partes conectadas logran más que cada una por su lado: eso es sinergia. Repartir el trabajo o esforzarse más no describen un rendimiento mayor que la suma de las partes.",
          concept: "sinergia",
          requires: ["definicion-sistema", "propiedad-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-propiedades-1-e2",
          prompt: "¿Qué hace falta para que haya sinergia entre partes?",
          options: [
            "Que cada parte trabaje sola por su lado",
            "Que el sistema no tenga objetivo ni salida",
            "Que las partes se cambien por otras distintas",
            "Que las partes estén conectadas y trabajen juntas"
          ],
          correctIndex: 3,
          explanation:
            "La sinergia aparece cuando las partes conectadas logran más juntas que separadas. Juntar partes sin conexión no produce ese rendimiento extra.",
          concept: "sinergia",
          requires: ["sinergia", "relaciones-partes"]
        },
        {
          kind: "fill_blank",
          id: "tgs-propiedades-1-e3",
          prompt: "Completá la definición de sinergia:",
          codeTemplate: [
            "La ___ es cuando las partes ___ logran más que cada una por separado."
          ],
          blanks: [
            { options: ["Repetición", "Velocidad", "Sinergia"], correctIndex: 2 },
            { options: ["Conectadas", "Aisladas", "Dormidas"], correctIndex: 0 }
          ],
          explanation:
            "La sinergia aparece cuando las partes conectadas rinden más que cada una sola. Si las partes trabajan aisladas, no hay sinergia.",
          concept: "sinergia",
          requires: ["sinergia", "relaciones-partes"]
        },
        {
          kind: "predict_output",
          id: "tgs-propiedades-1-e4",
          prompt: "¿Cómo se llama la propiedad en la que las partes juntas logran más que separadas? Escribí una palabra.",
          code: ["Las partes conectadas logran más que cada una sola: eso es la ___."],
          acceptedOutputs: ["sinergia"],
          explanation: "La sinergia es el rendimiento mayor de las partes conectadas: dos personas mueven el carro más lejos que por separado. Sin conexión no hay sinergia.",
          concept: "sinergia",
          requires: ["sinergia"]
        }
      ]
    },
    {
      id: "tgs-propiedades-2",
      title: "Emergencia: algo nuevo aparece",
      summary:
        "La emergencia es una propiedad que aparece cuando partes simples interactúan, como el patrón de una bandada o el camino de las hormigas. Ninguna parte tiene ese patrón sola.",
      cards: [
        {
          title: "Emergencia",
          text: "Muchas hormigas siguen reglas simples y entre todas forman un camino que ninguna hormiga ve. La emergencia es una propiedad que aparece por la interacción y que ninguna parte tiene sola.",
          visual: "emergence",
          teaches: ["emergencia"]
        },
        {
          title: "Puntos y patrones",
          text: "En una bandada de pájaros, cada pájaro sigue reglas simples y el conjunto dibuja formas que ningún pájaro decide. La emergencia aparece en el patrón del conjunto.",
          visual: "emergence",
          teaches: ["emergencia"]
        },
        {
          title: "Emergencia y sinergia",
          text: "La sinergia es rendir más juntas; la emergencia es ver algo nuevo que ninguna parte tiene. Suelen ir juntas: el patrón emerge del conjunto que también rinde más.",
          visual: "emergence",
          teaches: ["emergencia", "sinergia"]
        }
      ],
      soundscape: "orbit",
      difficulty: 32,
      exercises: [
        {
          kind: "mc",
          id: "tgs-propiedades-2-e1",
          prompt: "Cada hormiga sigue reglas simples y entre todas forman un camino que ninguna hormiga ve. ¿Qué propiedad es?",
          options: [
            "Emergencia: aparece un patrón que ninguna parte tiene sola",
            "Sinergia: cada hormiga rinde más que el camino entero",
            "Repetición: el camino se copia de una colonia vecina",
            "Azar: las hormigas se mueven sin ninguna regla propia"
          ],
          correctIndex: 0,
          explanation:
            "El camino aparece por la interacción de reglas simples y ninguna hormiga lo tiene sola: es emergencia. Sinergia hablaría de rendir más juntas, no de un patrón nuevo.",
          concept: "emergencia",
          requires: ["sinergia", "propiedad-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-propiedades-2-e2",
          prompt: "¿Qué diferencia a la emergencia de la sinergia?",
          options: [
            "La emergencia se planifica y la sinergia aparece sin planearla",
            "La emergencia es un patrón nuevo; la sinergia es rendir más juntas",
            "La emergencia es rendir más juntas; la sinergia es un patrón nuevo",
            "La emergencia necesita más partes que la sinergia para aparecer"
          ],
          correctIndex: 1,
          explanation:
            "La emergencia nombra algo nuevo que aparece en el conjunto, como el patrón de una bandada. La sinergia nombra el rendimiento mayor de las partes conectadas.",
          concept: "emergencia",
          requires: ["emergencia", "sinergia"]
        },
        {
          kind: "order_steps",
          id: "tgs-propiedades-2-e3",
          prompt: "Ordená cómo aparece un patrón por emergencia en una bandada:",
          steps: [
            "Cada pájaro mira solo a los pájaros vecinos",
            "Cada pájaro ajusta su vuelo según esa regla simple",
            "Los ajustes se repiten en todo el grupo",
            "El conjunto dibuja una forma que ningún pájaro decidió"
          ],
          explanation:
            "Reglas simples, repetidas por cada parte, producen un patrón que ninguna parte tiene sola: eso es emergencia. Si cada pájaro decidiera el dibujo completo, no sería emergente.",
          concept: "emergencia",
          requires: ["emergencia"]
        }
      ]
    },
    {
      id: "tgs-propiedades-3",
      title: "Entropía: el orden se gasta",
      summary:
        "La entropía es la tendencia al desorden cuando no se le pone energía o esfuerzo al sistema. Mantener el orden exige trabajo.",
      cards: [
        {
          title: "El orden no se mantiene solo",
          text: "Si no ponés energía o esfuerzo, el orden de un sistema se gasta: la pieza se afloja, la plaza se llena de yuyos. Eso se llama entropía: la tendencia al desorden.",
          visual: "entropy-order",
          teaches: ["entropia"]
        },
        {
          title: "Para ordenar hay que poner energía",
          text: "Para que una cocina vuelva a estar ordenada hay que limpiarla; para que una cadena vuelva a estar tensa hay que ajustarla. La entropía se frena con energía o trabajo puestos en el sistema.",
          visual: "entropy-order",
          teaches: ["entropia"]
        },
        {
          title: "En el sistema completo",
          text: "En un sistema ordenado, cada parte en su lugar hace que el conjunto trabaje mejor. Si el desorden crece, el sistema pierde rendimiento y necesita más esfuerzo para lograr su objetivo.",
          visual: "entropy-order",
          teaches: ["entropia"]
        }
      ],
      soundscape: "orbit",
      difficulty: 33,
      exercises: [
        {
          kind: "mc",
          id: "tgs-propiedades-3-e1",
          prompt: "¿Qué describe la entropía de un sistema?",
          options: [
            "La capacidad de lograr más juntas que separadas",
            "La propiedad de volver siempre al mismo resultado",
            "La tendencia al desorden cuando no se le pone energía",
            "La tendencia a ordenarse solo con el paso del tiempo"
          ],
          correctIndex: 2,
          explanation:
            "La entropía es la tendencia al desorden si nadie pone energía o trabajo. Ordenar un sistema exige esfuerzo, no ocurre solo.",
          concept: "entropia",
          requires: ["propiedad-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-propiedades-3-e2",
          prompt: "Una huerta se llena de yuyos si nadie la limpia. ¿Cómo se relaciona con la entropía?",
          options: [
            "El orden crece solo y los yuyos desaparecen con el tiempo",
            "La huerta no tiene desorden porque es un sistema natural",
            "La entropía hace que la huerta logre más que sus partes",
            "El desorden crece sin esfuerzo; limpiar repone orden con energía"
          ],
          correctIndex: 3,
          explanation:
            "El desorden crece sin que nadie haga nada: eso es entropía. Volver a poner orden lleva energía, como limpiar la tierra.",
          concept: "entropia",
          requires: ["entropia"]
        },
        {
          kind: "fill_blank",
          id: "tgs-propiedades-3-e3",
          prompt: "Completá la idea de entropía:",
          codeTemplate: [
            "Sin ___ o esfuerzo, el orden de un sistema se ___.",
            "Para recuperar el orden hay que ___ energía al sistema."
          ],
          blanks: [
            { options: ["Precio", "Energía", "Color"], correctIndex: 1 },
            { options: ["Agranda", "Ordena", "Pierde"], correctIndex: 2 },
            { options: ["Poner", "Cortar", "Sacar"], correctIndex: 0 }
          ],
          explanation:
            "Sin energía ni esfuerzo el orden se pierde: la entropía crece. Poner energía o trabajo devuelve el orden al sistema.",
          concept: "entropia",
          requires: ["entropia"]
        },
        {
          kind: "predict_output",
          id: "tgs-propiedades-3-e4",
          prompt: "¿Cómo se llama la tendencia al desorden cuando no se pone energía? Escribí una palabra.",
          code: ["Sin energía, el orden se pierde: esa tendencia es la ___."],
          acceptedOutputs: ["entropía", "entropia"],
          explanation: "La entropía es la tendencia al desorden si no se pone energía o esfuerzo. El orden no vuelve solo: hay que poner energía o trabajo.",
          concept: "entropia",
          requires: ["entropia"]
        }
      ]
    },
    {
      id: "tgs-propiedades-4",
      title: "Homeostasis: mantener el rango",
      summary:
        "La homeostasis es la propiedad de mantener un valor dentro de un rango usando retroalimentación negativa. El cuerpo y un invernadero lo hacen todo el tiempo.",
      cards: [
        {
          title: "Homeostasis",
          text: "La homeostasis es la propiedad de mantener un valor dentro de un rango, es decir, entre un mínimo y un máximo. El cuerpo mantiene su temperatura cerca de 37 grados con sudor y escalofríos.",
          visual: "homeostasis",
          teaches: ["homeostasis"]
        },
        {
          title: "El rango y la corrección",
          text: "Si el valor se sale del rango, el sistema lo corrige con retroalimentación negativa. Si tenés calor, sudás para bajar la temperatura; si tenés frío, tiritás para subirla.",
          visual: "homeostasis",
          teaches: ["homeostasis", "retroalimentacion-negativa"]
        },
        {
          title: "Un invernadero",
          text: "En un invernadero, un sensor mide la humedad y prende o apaga el riego para que no baje demasiado. El valor vuelve al rango sin que nadie lo mire todo el tiempo.",
          visual: "homeostasis",
          teaches: ["homeostasis"]
        },
        {
          title: "Para qué sirve",
          text: "La homeostasis mantiene las condiciones para que el sistema siga funcionando: si la temperatura del cuerpo se sale mucho del rango, las partes dejan de trabajar bien.",
          visual: "homeostasis",
          teaches: ["homeostasis"]
        }
      ],
      soundscape: "orbit",
      difficulty: 34,
      exercises: [
        {
          kind: "mc",
          id: "tgs-propiedades-4-e1",
          prompt: "El cuerpo suda cuando hace calor y tirita cuando hace frío. ¿Qué propiedad es?",
          options: [
            "Homeostasis: mantiene la temperatura dentro de un rango",
            "Entropía: el cuerpo pierde orden con el calor",
            "Sinergia: las partes rinden más con el frío",
            "Cambio: el cuerpo copia la temperatura del clima de afuera"
          ],
          correctIndex: 0,
          explanation:
            "El cuerpo corrige el valor que se sale del rango con retroalimentación negativa: eso es homeostasis. Copiar la temperatura del clima lo alejaría del rango en vez de mantenerlo.",
          concept: "homeostasis",
          requires: ["homeostasis", "retroalimentacion-negativa"]
        },
        {
          kind: "mc",
          id: "tgs-propiedades-4-e2",
          prompt: "En la homeostasis, ¿qué papel cumple la retroalimentación negativa?",
          options: [
            "Reemplaza el objetivo del sistema por un rango nuevo",
            "Corrige el valor cuando se sale del rango y lo trae de vuelta",
            "Amplifica el cambio para que el valor crezca sin control",
            "Saca el valor del rango para que cambie más rápido"
          ],
          correctIndex: 1,
          explanation:
            "La retroalimentación negativa empuja el valor de vuelta al rango. Si amplificara el cambio, se alejaría del rango en lugar de mantenerlo.",
          concept: "homeostasis",
          requires: ["homeostasis", "retroalimentacion-negativa"]
        },
        {
          kind: "mc",
          id: "tgs-propiedades-4-e3",
          prompt: "Un invernadero prende el riego cuando la humedad baja del mínimo y lo apaga cuando llega al máximo. ¿Qué hace?",
          options: [
            "Amplifica la sequía para que el invernadero cambie",
            "Busca llegar a la misma cosecha por varios caminos",
            "Mantiene la humedad dentro de un rango con homeostasis",
            "Deja que la humedad cambie sin ningún control"
          ],
          correctIndex: 2,
          explanation:
            "Prender y apagar el riego según la humedad mantiene el valor entre un mínimo y un máximo: homeostasis. Es una corrección con retroalimentación negativa, no una amplificación.",
          concept: "homeostasis",
          requires: ["homeostasis"]
        },
        {
          kind: "fill_blank",
          id: "tgs-propiedades-4-e4",
          prompt: "Completá el rango de la homeostasis:",
          codeTemplate: [
            "La homeostasis mantiene un valor dentro de un ___.",
            "Si el valor sale del rango, la retroalimentación ___ lo trae de vuelta.",
            "El rango está entre un ___ y un máximo."
          ],
          blanks: [
            { options: ["Precio", "Rango", "Color"], correctIndex: 1 },
            { options: ["Sencilla", "Positiva", "Negativa"], correctIndex: 2 },
            { options: ["Mínimo", "Nombre", "Ruido"], correctIndex: 0 }
          ],
          explanation:
            "La homeostasis mantiene un valor entre un mínimo y un máximo, y la retroalimentación negativa lo corrige cuando se sale. La positiva lo alejaría del rango.",
          concept: "homeostasis",
          requires: ["homeostasis", "retroalimentacion-negativa"]
        }
      ]
    },
    {
      id: "tgs-propiedades-5",
      title: "Mezcla: equifinalidad y propiedades",
      summary:
        "La equifinalidad es llegar a la misma meta por caminos distintos. Con sinergia, emergencia, entropía y homeostasis, completa el mapa de propiedades de un sistema.",
      cards: [
        {
          title: "Equifinalidad",
          text: "La equifinalidad es la propiedad de llegar a la misma meta por caminos distintos. Dos equipos pueden ganar el campeonato jugando de maneras totalmente diferentes.",
          visual: "equifinality",
          teaches: ["equifinalidad"]
        },
        {
          title: "Caminos distintos, mismo resultado",
          text: "En una escuela, un alumno puede aprender a leer con cuentos, con canciones o con juegos. El resultado es el mismo aunque el camino cambie: eso es equifinalidad.",
          visual: "equifinality",
          teaches: ["equifinalidad"]
        },
        {
          title: "Equifinalidad en un sistema",
          text: "Una verdulería puede reponer verdura comprando al mercado o a un productor cercano. Los caminos son distintos y el resultado, llegar con verdura fresca, es el mismo.",
          visual: "equifinality",
          teaches: ["equifinalidad"]
        },
        {
          title: "Las propiedades juntas",
          text: "Sinergia, emergencia, entropía, homeostasis y equifinalidad se combinan: un equipo logra más junto, mantiene el orden con esfuerzo y llega al gol por distintos caminos.",
          visual: "parts-to-system",
          teaches: ["propiedad-sistema", "sinergia", "emergencia", "entropia", "homeostasis", "equifinalidad"]
        }
      ],
      soundscape: "orbit",
      difficulty: 35,
      exercises: [
        {
          kind: "mc",
          id: "tgs-propiedades-5-e1",
          prompt: "Dos equipos llegan a la final jugando de maneras muy distintas. ¿Qué propiedad muestra esto?",
          options: [
            "Entropía: el juego se desordena con el tiempo",
            "Homeostasis: el equipo mantiene su nivel igual",
            "Sinergia: cada jugador rinde más que el equipo",
            "Equifinalidad: la misma meta por caminos distintos"
          ],
          correctIndex: 3,
          explanation:
            "La equifinalidad es llegar al mismo resultado por caminos distintos. La homeostasis habla de mantener un valor en un rango, no de llegar a la meta.",
          concept: "equifinalidad",
          requires: ["equifinalidad"]
        },
        {
          kind: "mc",
          id: "tgs-propiedades-5-e2",
          prompt: "¿Qué propiedad describe mantener un valor dentro de un rango?",
          options: ["Homeostasis", "Equifinalidad", "Emergencia", "Entropía"],
          correctIndex: 0,
          explanation:
            "La homeostasis mantiene el valor entre un mínimo y un máximo con retroalimentación negativa. La equifinalidad es llegar a la misma meta por caminos distintos.",
          concept: "homeostasis",
          requires: ["homeostasis"]
        },
        {
          kind: "mc",
          id: "tgs-propiedades-5-e3",
          prompt: "Un sistema que no recibe mantenimiento se desordena. ¿Qué propiedad explica esa tendencia?",
          options: ["Entropía", "Equifinalidad", "Sinergia", "Homeostasis"],
          correctIndex: 0,
          explanation:
            "La entropía es la tendencia al desorden cuando no se pone energía o trabajo. La homeostasis sería justamente el esfuerzo por mantener el orden en un rango.",
          concept: "entropia",
          requires: ["entropia"]
        },
        {
          kind: "fill_blank",
          id: "tgs-propiedades-5-e4",
          prompt: "Completá el repaso de propiedades:",
          codeTemplate: [
            "Juntas rinden más que separadas: ___.",
            "Aparece un patrón que ninguna parte tiene: ___.",
            "Distintos caminos llegan a la misma meta: ___."
          ],
          blanks: [
            { options: ["Homeostasis", "Sinergia", "Jerarquía"], correctIndex: 1 },
            { options: ["Equifinalidad", "Entropía", "Emergencia"], correctIndex: 2 },
            { options: ["Equifinalidad", "Homeostasis", "Sinergia"], correctIndex: 0 }
          ],
          explanation:
            "Sinergia es rendir más juntas, emergencia es el patrón nuevo y equifinalidad es llegar a la misma meta por caminos distintos. Entropía y homeostasis describen el desorden y su corrección.",
          concept: "propiedad-sistema",
          requires: ["propiedad-sistema", "sinergia", "emergencia", "equifinalidad"]
        }
      ]
    }
  ]
};
