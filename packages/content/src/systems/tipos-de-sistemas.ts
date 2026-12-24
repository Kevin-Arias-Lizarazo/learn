import type { Topic } from "@learn/shared";

/** Tipos de sistemas */
export const tiposDeSistemas: Topic = {
  id: "tgs-tipos-de-sistemas",
  title: "Tipos de sistemas",
  description: "Sistemas abiertos y cerrados según su intercambio con el entorno, y la caja negra para estudiar lo que no se ve por dentro.",
  lessons: [
    {
      id: "tgs-tipos-de-sistemas-1",
      title: "Abiertos y cerrados",
      summary:
        "Un sistema abierto intercambia materia, energía o información con su entorno; uno cerrado no intercambia nada. Casi ningún sistema real es cerrado del todo.",
      cards: [
        {
          title: "Abierto y cerrado",
          text: "Un sistema abierto intercambia materia, energía o información con su entorno; un sistema cerrado no intercambia nada. Una planta recibe luz y agua y devuelve oxígeno: es un sistema abierto.",
          visual: "open-closed-system",
          teaches: ["sistema-abierto", "sistema-cerrado"]
        },
        {
          title: "Cerrado es casi una idea teórica",
          text: "Casi ningún sistema real es cerrado del todo: un termo aislado se le acerca por un rato, hasta que el calor se escapa. Decir que un sistema es cerrado es una forma de estudiarlo.",
          visual: "open-closed-system",
          teaches: ["sistema-cerrado"]
        },
        {
          title: "Lo que decide es el límite",
          text: "Lo que decide si un sistema es abierto o cerrado es si algo cruza su límite. Si el límite deja pasar entradas y salidas, el sistema es abierto; si no deja pasar nada, es cerrado.",
          visual: "open-closed-system",
          teaches: ["sistema-abierto", "sistema-cerrado", "limites-sistema"]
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
            "Intercambia materia, energía o información con su entorno",
            "No intercambia nada con lo que lo rodea por fuera",
            "Solo tiene entradas y no tiene salidas hacia afuera",
            "Su límite impide que algo lo cruce hacia adentro"
          ],
          correctIndex: 0,
          explanation:
            "Un sistema abierto intercambia con su entorno: algo cruza su límite. Un sistema que no intercambia nada sería cerrado.",
          concept: "sistema-abierto",
          requires: ["limites-sistema", "entrada-proceso-salida"]
        },
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-1-e2",
          prompt: "¿Por qué se dice que un sistema cerrado es casi una idea teórica?",
          options: [
            "Porque todos los sistemas cerrados dejan de funcionar al instante",
            "Porque en la práctica casi todo sistema intercambia algo con su entorno",
            "Porque los sistemas cerrados no tienen ningún componente adentro",
            "Porque ningún sistema puede tener un límite bien definido"
          ],
          correctIndex: 1,
          explanation:
            "Casi ningún sistema real deja de intercambiar nada: el límite perfectamente sellado es una simplificación para estudiar. Un sistema cerrado puede tener componentes y límite; lo que no tiene es intercambio.",
          concept: "sistema-cerrado",
          requires: ["sistema-cerrado"]
        },
        {
          kind: "fill_blank",
          id: "tgs-tipos-de-sistemas-1-e3",
          prompt: "Completá los dos tipos según su límite:",
          codeTemplate: [
            "Un sistema ___ intercambia materia o energía con su entorno.",
            "Un sistema ___ no intercambia nada con lo que lo rodea."
          ],
          blanks: [
            { options: ["Cerrado", "Abierto", "Aislado"], correctIndex: 1 },
            { options: ["Abierto", "Aislado", "Cerrado"], correctIndex: 2 }
          ],
          explanation:
            "El sistema abierto intercambia con su entorno y el cerrado no. Lo que decide es si algo cruza su límite.",
          concept: "sistema-abierto",
          requires: ["sistema-abierto", "sistema-cerrado", "limites-sistema"]
        }
      ]
    },
    {
      id: "tgs-tipos-de-sistemas-2",
      title: "Reconocer abiertos y cerrados",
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
          title: "El caso teórico del cerrado",
          text: "Imaginá un recipiente sellado con paredes que no dejan pasar ni materia ni energía: eso se acerca a un sistema cerrado. Nada de lo que pasa afuera lo cambia.",
          visual: "open-closed-system",
          teaches: ["sistema-cerrado"]
        },
        {
          title: "Un termo no es cerrado del todo",
          text: "Un termo aislado mantiene el café caliente un rato, pero con el tiempo el calor se escapa y el café se enfría. Se parece a un cerrado, aunque intercambia algo por su pared.",
          visual: "open-closed-system",
          teaches: ["sistema-cerrado"]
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
            "Un termo ideal que no deja salir calor nunca",
            "Un gas encerrado sin ninguna entrada ni salida",
            "Un árbol que recibe luz y agua y devuelve oxígeno",
            "Un recipiente sellado que no deja pasar energía"
          ],
          correctIndex: 2,
          explanation:
            "El árbol intercambia materia y energía con su entorno: es abierto. Las otras opciones describen el caso teórico de un sistema cerrado.",
          concept: "sistema-abierto",
          requires: ["sistema-abierto", "sistema-cerrado"]
        },
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-2-e2",
          prompt: "Un termo mantiene el café caliente un rato, pero al final se enfría. ¿Qué muestra esto?",
          options: [
            "Que el termo es un sistema cerrado perfecto durante todo el día",
            "Que el café no tiene entradas ni salidas en ningún momento",
            "Que un sistema abierto nunca pierde energía por su límite",
            "Que el termo se parece a un cerrado, pero intercambia algo por su pared"
          ],
          correctIndex: 3,
          explanation:
            "El termo reduce el intercambio, pero con el tiempo algo cruza su pared: no es cerrado del todo. Un sistema cerrado de verdad no intercambiaría nada.",
          concept: "sistema-cerrado",
          requires: ["sistema-cerrado", "limites-sistema"]
        },
        {
          kind: "order_steps",
          id: "tgs-tipos-de-sistemas-2-e3",
          prompt: "Ordená desde el caso más cerrado hasta el más abierto:",
          steps: [
            "Un recipiente sellado sin intercambio",
            "Un termo que deja escapar algo de calor",
            "Un aula con ventanas que se abren y chicos que entran y salen",
            "Una huerta a cielo abierto con lluvia, sol y tierra"
          ],
          explanation:
            "El recipiente sellado no intercambia; el termo deja escapar un poco de calor; el aula y la huerta intercambian cada vez más. Ordenarlos muestra que abierto y cerrado son un asunto de grado.",
          concept: "sistema-cerrado",
          requires: ["sistema-cerrado", "sistema-abierto"]
        },
        {
          kind: "predict_output",
          id: "tgs-tipos-de-sistemas-2-e4",
          prompt: "¿Cómo se llama un sistema que no intercambia nada con su entorno? Escribí una palabra.",
          code: ["El sistema que no intercambia nada con su entorno es ___."],
          acceptedOutputs: ["cerrado"],
          explanation: "El sistema cerrado no intercambia materia ni energía con su entorno; es casi una idea teórica. El sistema abierto es el que sí intercambia.",
          concept: "sistema-cerrado",
          requires: ["sistema-cerrado"]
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
            "Cambiando el límite de la app sin mirar el entorno",
            "Buscando la homeostasis que mantiene el sistema en rango",
            "Estudiando la app como caja negra, solo por sus salidas",
            "Abriendo la app para ver sus subsistemas por dentro"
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
            { options: ["Negra", "Limpia", "Grande"], correctIndex: 0 },
            { options: ["Ruidos", "Datos", "Colores"], correctIndex: 1 }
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
          title: "Mirá una máquina expendedora",
          text: "Una máquina expendedora es un sistema abierto: recibe monedas y electricidad y devuelve productos y a veces vuelto. También se puede estudiar como caja negra: entra dinero y sale un producto.",
          visual: "black-box",
          teaches: ["sistema-abierto", "caja-negra"]
        },
        {
          title: "Abrir la caja",
          text: "Si la máquina no entrega el producto, abrirla ayuda: se ven el brazo que empuja, el sensor y la bandeja. Ahí aparecen sus subsistemas y componentes.",
          visual: "black-box",
          teaches: ["caja-negra", "subsistemas"]
        },
        {
          title: "Elegir cuándo abrir",
          text: "No siempre conviene abrir: si solo querés saber si la máquina acepta monedas de 50, alcanza con probar como caja negra. Abrís cuando necesitás entender por qué falla.",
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
          prompt: "Una máquina expendedora recibe monedas y devuelve productos. ¿Cómo la clasificás?",
          options: [
            "Sistema cerrado: no intercambia nada con su entorno",
            "Sistema cerrado: solo tiene entradas y ninguna salida",
            "Sistema abierto: su límite no deja pasar nada",
            "Sistema abierto: intercambia materia y energía con su entorno"
          ],
          correctIndex: 3,
          explanation:
            "La máquina recibe monedas y electricidad y entrega productos: cruza su límite, así que es abierta. Un sistema cerrado no intercambiaría nada.",
          concept: "sistema-abierto",
          requires: ["sistema-abierto", "sistema-cerrado"]
        },
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-4-e2",
          prompt: "Querés saber si una máquina expendedora acepta monedas de 50. ¿Cuál es la forma más rápida?",
          options: [
            "Probarla como caja negra: meter la moneda y mirar la salida",
            "Abrirla y revisar todos sus subsistemas antes de probar",
            "Cambiarle el límite para que deje de recibir monedas",
            "Borrar su jerarquía y volver a armarla desde cero"
          ],
          correctIndex: 0,
          explanation:
            "Para saber qué hace con una moneda de 50 alcanza con mirar su entrada y su salida: caja negra. Abrirla lleva más trabajo y solo hace falta si necesitás entender una falla.",
          concept: "caja-negra",
          requires: ["caja-negra", "sistema-abierto"]
        },
        {
          kind: "order_steps",
          id: "tgs-tipos-de-sistemas-4-e3",
          prompt: "Ordená cómo revisarías una máquina que no entrega el producto:",
          steps: [
            "Probás meter una moneda y anotás qué sale",
            "Comparás lo que devuelve con lo que debería devolver",
            "Abrís la máquina y mirás sus subsistemas",
            "Revisás el brazo y el sensor que empuja el producto"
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
          text: "Si un sistema es abierto, su límite deja pasar un flujo: entradas que llegan y salidas que se van. Un sistema cerrado sería un límite sin intercambio.",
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
          options: ["La entropía", "La equifinalidad", "La jerarquía", "El objetivo"],
          correctIndex: 0,
          explanation:
            "La entropía es la tendencia al desorden sin energía; si el entorno le da energía, el sistema puede reponer orden. La equifinalidad y la jerarquía no describen esa tendencia.",
          concept: "entropia",
          requires: ["entropia", "sistema-abierto"]
        },
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-5-e2",
          prompt: "¿Qué relación hay entre un sistema abierto y su límite?",
          options: [
            "El límite es una entrada que el sistema recibe",
            "El límite deja pasar entradas y salidas: hay intercambio",
            "El límite impide todo intercambio con el entorno",
            "El límite es una salida que el sistema produce"
          ],
          correctIndex: 1,
          explanation:
            "Un sistema abierto intercambia con su entorno a través de su límite: por eso hay entradas y salidas. Un límite que no deja pasar nada sería el caso del sistema cerrado.",
          concept: "sistema-abierto",
          requires: ["sistema-abierto", "limites-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-tipos-de-sistemas-5-e3",
          prompt: "¿Cómo podés notar retroalimentación en una caja negra?",
          options: [
            "Cambiando el límite para que no entre nada",
            "Contando sus componentes sin mirar las salidas",
            "Viendo que la salida de un intento cambia el intento siguiente",
            "Mirando el interior sin probar ninguna entrada"
          ],
          correctIndex: 2,
          explanation:
            "Si el intento siguiente cambia según lo que salió antes, algo volvió a entrar como entrada: hay retroalimentación. Mirar adentro es abrir la caja, no estudiarla como caja negra.",
          concept: "caja-negra",
          requires: ["caja-negra", "retroalimentacion"]
        },
        {
          kind: "fill_blank",
          id: "tgs-tipos-de-sistemas-5-e4",
          prompt: "Completá el repaso de tipos de sistemas:",
          codeTemplate: [
            "Un sistema ___ intercambia con su entorno; uno ___ no intercambia nada.",
            "Una caja ___ se estudia solo por lo que entra y lo que sale."
          ],
          blanks: [
            { options: ["Tibio", "Cerrado", "Abierto"], correctIndex: 2 },
            { options: ["Cerrado", "Tibio", "Abierto"], correctIndex: 0 },
            { options: ["Limpia", "Negra", "Ancha"], correctIndex: 1 }
          ],
          explanation:
            "El sistema abierto intercambia y el cerrado no; la caja negra se estudia por sus entradas y salidas. Los dos tipos se apoyan en lo que cruza el límite.",
          concept: "sistema-abierto",
          requires: ["sistema-abierto", "sistema-cerrado", "caja-negra"]
        }
      ]
    }
  ]
};
