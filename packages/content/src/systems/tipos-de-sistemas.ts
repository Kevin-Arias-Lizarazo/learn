import type { Topic } from "@learn/shared";

/** Tipos de sistemas */
export const tiposDeSistemas: Topic = {
  id: "tgs-tipos-de-sistemas",
  title: "Tipos de sistemas",
  description: "Sistemas abiertos, cerrados y aislados según lo que cruza su límite, y la caja negra para estudiar lo que no se ve por dentro.",
  lessons: [
    {
      id: "tgs-tipos-de-sistemas-1",
      title: "Abiertos, cerrados y aislados",
      summary:
        "Un sistema abierto intercambia materia, energía o información con su entorno; uno cerrado no intercambia nada. Casi ningún sistema real es cerrado del todo.",
      cards: [
        {
          title: "Abierto, cerrado y aislado",
          text: "Un sistema abierto intercambia materia, energía o información con su entorno; uno cerrado no intercambia materia, aunque sí energía; uno aislado no intercambia ni materia ni energía. Una planta recibe luz y agua y devuelve oxígeno: es abierta.",
          visual: "open-closed-system",
          teaches: ["sistema-abierto", "sistema-cerrado", "sistema-aislado"]
        },
        {
          title: "Cerrado no es aislado",
          text: "Un termo es un sistema cerrado: no deja pasar materia, aunque el calor se escapa por su pared. Un sistema aislado de verdad no intercambiaría ni materia ni energía, y es casi una idea teórica.",
          visual: "open-closed-system",
          teaches: ["sistema-cerrado", "sistema-aislado"]
        },
        {
          title: "Lo que decide es el límite",
          text: "El tipo de sistema depende de qué cruza su límite: si deja pasar materia, energía o información, es abierto; si no deja pasar materia pero sí energía, es cerrado; si no deja pasar ni materia ni energía, es aislado.",
          visual: "open-closed-system",
          teaches: ["sistema-abierto", "sistema-cerrado", "sistema-aislado", "limites-sistema"]
        },
        {
          title: "Cuánto intercambia",
          text: "En un sistema abierto podés rastrear qué entra y qué sale: materia, energía o información. Cuanto más intercambio tiene con su entorno, más depende de lo que pasa afuera.",
          visual: "open-closed-system",
          teaches: ["sistema-cerrado"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 36,
      exercises: [
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-1-e1",
          prompt: "¿Qué caracteriza a un sistema abierto?",
          options: [
            "Intercambia materia y energía con su entorno",
            "No intercambia materia con su entorno, aunque sí energía",
            "No intercambia ni materia ni energía con su entorno",
            "Solo recibe entradas y no devuelve salidas al entorno"
          ],
          correctIndex: 0,
          explanation:
            "Un sistema abierto intercambia materia y energía con su entorno: algo entra y algo sale. Un sistema que no intercambia materia sería cerrado, y uno que no intercambia nada sería aislado.",
          concept: "sistema-abierto",
          requires: ["limites-sistema", "entrada-proceso-salida"]
        },
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-1-e4",
          prompt: "¿Por qué se dice que un sistema aislado es casi una idea teórica?",
          options: [
            "Porque todos los sistemas aislados dejan de funcionar al instante",
            "Porque en la práctica casi todo sistema intercambia algo con su entorno",
            "Porque los sistemas aislados no tienen ningún componente adentro",
            "Porque ningún sistema puede tener un límite bien definido"
          ],
          correctIndex: 1,
          explanation:
            "Casi ningún sistema real deja de intercambiar nada: el límite perfectamente sellado es una simplificación para estudiar. Un sistema aislado puede tener componentes y límite; lo que no tiene es intercambio.",
          concept: "sistema-aislado",
          requires: ["sistema-aislado"]
        },
        {
          kind: "fill_blank",
          id: "tgs-tipos-de-sistemas-1-e5",
          prompt: "Completá los tres tipos según lo que cruza su límite:",
          codeTemplate: [
            "El sistema ___ intercambia materia y energía con su entorno.",
            "El sistema ___ no intercambia materia, pero puede intercambiar energía.",
            "El sistema ___ no intercambia ni materia ni energía."
          ],
          blanks: [
            { options: ["Aislado", "Abierto", "Cerrado"], correctIndex: 1 },
            { options: ["Aislado", "Abierto", "Cerrado"], correctIndex: 2 },
            { options: ["Aislado", "Abierto", "Cerrado"], correctIndex: 0 }
          ],
          explanation:
            "El abierto intercambia materia y energía; el cerrado no intercambia materia pero puede dejar pasar energía; el aislado no intercambia nada. Lo que decide es qué cruza su límite.",
          concept: "sistema-abierto",
          requires: ["sistema-abierto", "sistema-cerrado", "sistema-aislado", "limites-sistema"]
        }
      ]
    },
    {
      id: "tgs-tipos-de-sistemas-2",
      title: "Reconocer los tres tipos",
      summary:
        "Un árbol, un río o una escuela son abiertos; el recipiente sellado que no deja pasar nada es el caso teórico cerrado. Abierto y cerrado son un asunto de grado.",
      cards: [
        {
          title: "Abiertos en la naturaleza",
          text: "Un árbol recibe luz, agua y aire, y devuelve oxígeno y sombra: es un sistema abierto. Un río recibe afluentes y lluvia y entrega agua al mar: también es abierto.",
          visual: "open-closed-system",
          teaches: ["sistema-abierto"]
        },
        {
          title: "El caso teórico del aislado",
          text: "Imaginá un recipiente sellado con paredes que no dejan pasar ni materia ni energía: eso es un sistema aislado. Nada de lo que pasa afuera lo cambia.",
          visual: "open-closed-system",
          teaches: ["sistema-aislado"]
        },
        {
          title: "Un termo es cerrado",
          text: "Un termo es un sistema cerrado: no deja pasar materia, aunque el calor se escapa por su pared. Por eso, con el tiempo el café se enfría.",
          visual: "open-closed-system",
          teaches: ["sistema-cerrado", "sistema-aislado"]
        },
        {
          title: "Una lata en el sol",
          text: "Una lata sellada con agua fría se entibia al sol: no entra ni sale agua, pero el calor cruza el metal. Es un sistema cerrado, no aislado.",
          visual: "open-closed-system",
          teaches: ["sistema-cerrado", "sistema-aislado"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 37,
      exercises: [
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-2-e1",
          prompt: "¿Cuál de estos es un sistema abierto?",
          options: [
            "Un gas encerrado sin ninguna entrada ni salida",
            "Una lata sellada que deja pasar solo el calor",
            "Un árbol que recibe luz y agua y devuelve oxígeno",
            "Un recipiente sellado que no deja pasar ni materia ni energía"
          ],
          correctIndex: 2,
          explanation:
            "El árbol intercambia materia y energía con su entorno: es abierto. El recipiente sellado y el gas encerrado son casos de sistema aislado; la lata sellada es un sistema cerrado, que no intercambia materia.",
          concept: "sistema-abierto",
          requires: ["sistema-abierto", "sistema-cerrado"]
        },
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-2-e5",
          prompt: "Una lata sellada con agua fría se entibia al sol: no entra ni sale agua, pero el calor cruza el metal. ¿Qué muestra esto?",
          options: [
            "Que es un sistema aislado: no intercambia materia ni energía",
            "Que es un sistema abierto: intercambia materia y energía con el sol",
            "Que no es un sistema porque sus partes no se relacionan",
            "Que es un sistema cerrado: no intercambia materia, pero sí energía por su pared"
          ],
          correctIndex: 3,
          explanation:
            "La lata no deja pasar agua, pero el calor cruza su pared: es un sistema cerrado que intercambia energía. Un sistema aislado de verdad no intercambiaría ni materia ni energía.",
          concept: "sistema-cerrado",
          requires: ["sistema-cerrado", "sistema-aislado", "limites-sistema"]
        },
        {
          kind: "order_steps",
          id: "tgs-tipos-de-sistemas-2-e6",
          prompt: "Ordená desde el que menos intercambia hasta el que más intercambia:",
          steps: [
            "Un recipiente aislado sin intercambio",
            "Un termo cerrado que deja escapar algo de calor",
            "Un aula con ventanas que se abren y chicos que entran y salen",
            "Una huerta a cielo abierto con lluvia, sol y tierra"
          ],
          explanation:
            "El recipiente aislado no intercambia; el termo cerrado deja pasar energía (calor) pero no materia; el aula y la huerta intercambian cada vez más. Ordenarlos muestra el grado de intercambio con el entorno.",
          concept: "sistema-cerrado",
          requires: ["sistema-cerrado", "sistema-aislado", "sistema-abierto"]
        },
        {
          kind: "predict_output",
          id: "tgs-tipos-de-sistemas-2-e7",
          prompt: "¿Cómo se llama un sistema que no intercambia materia ni energía con su entorno? Escribí una palabra.",
          code: ["El sistema que no intercambia nada con su entorno es ___."],
          acceptedOutputs: ["aislado"],
          explanation: "El sistema aislado no intercambia materia ni energía con su entorno; es casi una idea teórica. El sistema abierto es el que sí intercambia.",
          concept: "sistema-aislado",
          requires: ["sistema-aislado"]
        }
      ]
    },
    {
      id: "tgs-tipos-de-sistemas-3",
      title: "La caja negra",
      summary:
        "Una caja negra es un sistema que se estudia por sus entradas y salidas sin ver el interior. Los datos son la información que entra o sale, y la caja se puede abrir cuando hace falta.",
      cards: [
        {
          title: "Qué es una caja negra",
          text: "Una caja negra es un sistema que mirás solo por sus entradas y salidas, sin ver lo que pasa adentro. Los datos son la información que entra o sale: un número, un nombre, un resultado.",
          visual: "black-box",
          teaches: ["caja-negra"]
        },
        {
          title: "Comparar entradas con salidas",
          text: "En una caja negra comparás los datos que entran con los resultados que salen: si cambia la entrada, mirás qué cambia en la salida.",
          visual: "black-box",
          teaches: ["caja-negra"]
        },
        {
          title: "Se puede abrir",
          text: "La caja negra no es un misterio para siempre: cuando hace falta, se abre y se miran sus subsistemas y componentes para entender el proceso.",
          visual: "black-box",
          teaches: ["caja-negra", "subsistemas"]
        },
        {
          title: "Para qué sirve",
          text: "Sirve para estudiar sistemas complicados o desconocidos por dentro: probás entradas, mirás salidas y armás una idea de qué hace. Después decidís si necesitás abrirla.",
          visual: "black-box",
          teaches: ["caja-negra"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 38,
      exercises: [
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-3-e1",
          prompt: "¿Qué ves cuando estudiás un sistema como caja negra?",
          options: [
            "Las entradas y las salidas, sin ver su interior",
            "Todos sus componentes y cómo se conectan",
            "Su jerarquía completa de niveles hacia adentro",
            "El objetivo del sistema escrito por sus dueños"
          ],
          correctIndex: 0,
          explanation:
            "La caja negra se estudia por lo que entra y lo que sale, sin mirar adentro. Ver componentes y niveles es justamente abrir la caja.",
          concept: "caja-negra",
          requires: ["entrada-proceso-salida"]
        },
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-3-e2",
          prompt: "En una caja negra, ¿qué son los datos?",
          options: [
            "El objetivo que el sistema busca cumplir",
            "La información que entra o sale del sistema",
            "Los componentes que están escondidos adentro",
            "Las paredes que separan al sistema del entorno"
          ],
          correctIndex: 1,
          explanation:
            "Los datos son la información que cruza el límite: lo que entra al sistema o sale de él. Los componentes internos son lo que queda oculto en una caja negra.",
          concept: "caja-negra",
          requires: ["caja-negra"]
        },
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-3-e3",
          prompt: "Un técnico prueba entradas distintas en una app y anota qué devuelve. ¿Qué está haciendo?",
          options: [
            "Buscando la homeostasis que mantiene el sistema en rango",
            "Abriendo la app para ver sus subsistemas y componentes",
            "Estudiando la app como caja negra: compara entradas y salidas",
            "Cambiando el límite de la app sin mirar lo que la rodea"
          ],
          correctIndex: 2,
          explanation:
            "Probar entradas y mirar salidas sin abrir el sistema es estudiarlo como caja negra. Abrir la app sería revisar sus subsistemas y componentes.",
          concept: "caja-negra",
          requires: ["caja-negra"]
        },
        {
          kind: "fill_blank",
          id: "tgs-tipos-de-sistemas-3-e4",
          prompt: "Completá la idea de caja negra:",
          codeTemplate: [
            "Una caja ___ se estudia por sus entradas y salidas, sin ver el interior.",
            "Los ___ son la información que entra o sale del sistema."
          ],
          blanks: [
            { options: ["Blanca", "Negra", "Transparente"], correctIndex: 1 },
            { options: ["Componentes", "Conexiones", "Datos"], correctIndex: 2 }
          ],
          explanation:
            "Una caja negra se estudia por lo que entra y lo que sale, y los datos son la información que cruza. No necesitás ver el interior para empezar a entenderla.",
          concept: "caja-negra",
          requires: ["caja-negra"]
        }
      ]
    },
    {
      id: "tgs-tipos-de-sistemas-4",
      title: "Un caso nuevo: clasificar y abrir",
      summary:
        "Una máquina expendedora es un sistema abierto que se puede estudiar como caja negra. Abrirla es útil cuando necesitás entender por qué falla.",
      cards: [
        {
          title: "Mirá una fotocopiadora",
          text: "Una fotocopiadora es un sistema abierto: recibe papel, tóner y electricidad, y devuelve copias y calor. También se puede estudiar como caja negra: entra un original y sale una copia.",
          visual: "open-closed-system",
          teaches: ["sistema-abierto", "caja-negra"]
        },
        {
          title: "Abrir la caja",
          text: "Si las copias salen manchadas, abrirla ayuda: se ven el tambor, los rodillos y el depósito de tóner. Ahí aparecen sus subsistemas y componentes.",
          visual: "black-box",
          teaches: ["caja-negra", "subsistemas"]
        },
        {
          title: "Elegir cuándo abrir",
          text: "No siempre conviene abrir: para saber si acepta papel de color, alcanza con probar como caja negra. Abrís cuando necesitás entender por qué falla.",
          visual: "black-box",
          teaches: ["caja-negra"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 39,
      exercises: [
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-4-e1",
          prompt: "Una fotocopiadora recibe papel y electricidad y devuelve copias. ¿Cómo la clasificás?",
          options: [
            "Sistema cerrado: no intercambia materia pero sí energía",
            "Sistema aislado: no intercambia materia ni energía",
            "Sistema abierto: solo intercambia energía con su entorno",
            "Sistema abierto: intercambia materia y energía con su entorno"
          ],
          correctIndex: 3,
          explanation:
            "La fotocopiadora recibe papel y electricidad y entrega copias: intercambia materia y energía, así que es abierta. Un sistema cerrado no intercambiaría materia y uno aislado no intercambiaría nada.",
          concept: "sistema-abierto",
          requires: ["sistema-abierto", "sistema-cerrado", "sistema-aislado"]
        },
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-4-e2",
          prompt: "Querés saber si una fotocopiadora acepta papel de color. ¿Cuál es la forma más rápida?",
          options: [
            "Probarla como caja negra: poner la hoja y mirar la salida",
            "Abrirla y revisar todos sus subsistemas antes de probar",
            "Desarmar el tambor y los rodillos antes de hacer una copia",
            "Sacar el tóner y medir cuánto queda antes de copiar"
          ],
          correctIndex: 0,
          explanation:
            "Para saber qué hace con una hoja de color alcanza con mirar su entrada y su salida: caja negra. Abrirla lleva más trabajo y solo hace falta si necesitás entender una falla.",
          concept: "caja-negra",
          requires: ["caja-negra", "sistema-abierto"]
        },
        {
          kind: "order_steps",
          id: "tgs-tipos-de-sistemas-4-e3",
          prompt: "Ordená cómo revisarías una fotocopiadora que no hace copias:",
          steps: [
            "Probás copiar una hoja y anotás qué sale",
            "Comparás lo que sale con lo que debería salir",
            "Abrís la máquina y mirás sus subsistemas",
            "Revisás el tambor y los rodillos que llevan el tóner"
          ],
          explanation:
            "Primero se prueba como caja negra, se compara la salida esperada, y recién después se abre para bajar en la jerarquía. Abrir sin probar antes suele hacer perder tiempo.",
          concept: "caja-negra",
          requires: ["caja-negra", "subsistemas", "jerarquia-sistemas"]
        }
      ]
    },
    {
      id: "tgs-tipos-de-sistemas-5",
      title: "Mezcla: tipos, límites y flujos",
      summary:
        "Abierto o cerrado depende de lo que cruza el límite. La caja negra se conecta con las entradas y salidas, y la energía que llega del entorno frena la entropía.",
      cards: [
        {
          title: "Abierto, límite y flujo",
          text: "Si un sistema es abierto, su límite deja pasar materia y energía: entradas que llegan y salidas que se van. Un sistema cerrado no deja pasar materia pero sí energía; un sistema aislado sería un límite sin intercambio.",
          visual: "open-closed-system",
          teaches: ["sistema-abierto", "limites-sistema", "flujo-sistema"]
        },
        {
          title: "Caja negra y retroalimentación",
          text: "En una caja negra podés notar retroalimentación sin abrirla: si la salida de un intento cambia lo que el sistema hace en el siguiente, hay una vuelta. Para entender cómo funciona, hay que abrir y mirar los subsistemas.",
          visual: "black-box",
          teaches: ["caja-negra", "retroalimentacion"]
        },
        {
          title: "Orden que entra de afuera",
          text: "Un sistema abierto puede mantener su orden con energía que recibe del entorno: la planta crece con luz y la panadería hornea con gas. La entropía se frena con energía que cruza el límite.",
          visual: "entropy-order",
          teaches: ["entropia", "sistema-abierto"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 40,
      exercises: [
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-5-e1",
          prompt: "Un sistema abierto mantiene su orden con energía que recibe del entorno. ¿Qué propiedad se frena así?",
          options: ["La entropía", "La homeostasis", "La equifinalidad", "La sinergia"],
          correctIndex: 0,
          explanation:
            "La entropía es la tendencia al desorden sin energía; si el entorno le da energía, el sistema puede reponer orden. La homeostasis, la equifinalidad y la sinergia no describen esa tendencia.",
          concept: "entropia",
          requires: ["entropia", "sistema-abierto"]
        },
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-5-e2",
          prompt: "¿Qué relación hay entre un sistema abierto y su límite?",
          options: [
            "El límite es una salida que el sistema produce",
            "El límite deja pasar entradas y salidas: hay intercambio",
            "El límite es una entrada que el sistema recibe",
            "El límite impide todo intercambio con el entorno"
          ],
          correctIndex: 1,
          explanation:
            "Un sistema abierto intercambia con su entorno a través de su límite: por eso hay entradas y salidas. Un límite que no deja pasar nada sería el caso del sistema aislado.",
          concept: "sistema-abierto",
          requires: ["sistema-abierto", "limites-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-5-e3",
          prompt: "¿Cómo podés notar retroalimentación en una caja negra?",
          options: [
            "Cambiando el límite para que no entre nada al sistema",
            "Contando sus componentes sin mirar las salidas",
            "Viendo que la salida cambia el intento siguiente",
            "Mirando todo el interior sin probar ninguna entrada"
          ],
          correctIndex: 2,
          explanation:
            "Si el intento siguiente cambia según lo que salió antes, algo volvió a entrar como entrada: hay retroalimentación. Mirar adentro es abrir la caja, no estudiarla como caja negra.",
          concept: "caja-negra",
          requires: ["caja-negra", "retroalimentacion"]
        },
        {
          kind: "fill_blank",
          id: "tgs-tipos-de-sistemas-5-e5",
          prompt: "Completá el repaso de tipos de sistemas:",
          codeTemplate: [
            "El sistema ___ intercambia materia y energía con su entorno.",
            "El sistema ___ no intercambia ni materia ni energía.",
            "La caja ___ se estudia solo por lo que entra y lo que sale."
          ],
          blanks: [
            { options: ["Abierto", "Cerrado", "Hermético"], correctIndex: 0 },
            { options: ["Hermético", "Aislado", "Cerrado"], correctIndex: 1 },
            { options: ["Transparente", "Abierta", "Negra"], correctIndex: 2 }
          ],
          explanation:
            "El abierto intercambia materia y energía; el aislado no intercambia nada; la caja negra se estudia por lo que entra y lo que sale. Cada idea se apoya en qué cruza el límite.",
          concept: "sistema-aislado",
          requires: ["sistema-abierto", "sistema-cerrado", "sistema-aislado", "caja-negra"]
        }
      ]
    }
  ]
};
