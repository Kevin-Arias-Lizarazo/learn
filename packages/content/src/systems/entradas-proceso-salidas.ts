import type { Topic } from "@learn/shared";

/** Entradas, proceso y salidas */
export const entradasProcesoSalidas: Topic = {
  id: "tgs-entradas-proceso-salidas",
  title: "Entradas, proceso y salidas",
  description: "Todo sistema recibe algo, lo transforma y devuelve un resultado: el flujo que lo conecta con lo que lo rodea.",
  lessons: [
    {
      id: "tgs-entradas-proceso-salidas-1",
      title: "Entrada, proceso y salida",
      summary:
        "Todo sistema recibe algo de afuera (entrada), lo transforma (proceso) y devuelve un resultado (salida). Ese recorrido es el flujo del sistema.",
      cards: [
        {
          title: "Lo que entra y lo que sale",
          text: "Todo sistema recibe algo de afuera (su entrada) y lo transforma con un proceso para devolver una salida. Puede recibir materia, como verduras; energía, como electricidad; o información, como un pedido.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida"]
        },
        {
          title: "Lo que transforma",
          text: "El proceso es lo que el sistema hace con la entrada: la transforma. En una cocina, el proceso es cortar y cocinar; en una calculadora, sumar los números que recibe.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida"]
        },
        {
          title: "Lo que sale",
          text: "La salida es lo que el sistema devuelve. La cocina devuelve el plato; la calculadora, el resultado; una app de transporte, el viaje confirmado.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida"]
        },
        {
          title: "El flujo completo",
          text: "Entrada, proceso y salida forman el flujo del sistema: el recorrido de lo que entra hasta lo que sale. Si falta una parte del flujo, el sistema no logra su objetivo.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida", "flujo-sistema"]
        }
      ],
      soundscape: "machine",
      difficulty: 6,
      exercises: [
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-1-e1",
          prompt: "En una fábrica de muebles, la silla terminada es…",
          options: [
            "La entrada del sistema",
            "El proceso del sistema",
            "El objetivo del sistema",
            "La salida del sistema"
          ],
          correctIndex: 3,
          explanation:
            "La silla terminada es lo que la fábrica devuelve después de cortar y armar la madera: su salida. La madera es la entrada, y cortar y armar son el proceso.",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-1-e2",
          prompt: "En una app de transporte, ¿qué es el proceso?",
          options: [
            "El cálculo que arma el viaje con tu pedido",
            "El viaje que hace el auto hasta tu casa",
            "El lugar de destino que marcás en la app",
            "El precio final que muestra la pantalla"
          ],
          correctIndex: 0,
          explanation:
            "El proceso es lo que la app hace con tu pedido: calcular el viaje. El destino que marcás es la entrada y el precio que ves es la salida.",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-entradas-proceso-salidas-1-e3",
          prompt: "Completá el flujo de una calculadora:",
          codeTemplate: [
            "Entrada → los ___ que escribís",
            "Proceso → lo que la máquina ___ para sumar",
            "Salida → el ___ que muestra"
          ],
          blanks: [
            { options: ["Colores", "Números", "Símbolos"], correctIndex: 1 },
            { options: ["Borra", "Guarda", "Calcula"], correctIndex: 2 },
            { options: ["Resultado", "Mensaje", "Listado"], correctIndex: 0 }
          ],
          explanation:
            "La calculadora recibe números, los procesa con una suma y devuelve el resultado. Borrar o guardar no es lo que el proceso hace con esa entrada.",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-1-e4",
          prompt: "¿Cuál de estos sistemas recibe como entrada solo energía?",
          options: [
            "Una imprenta que recibe papel y tinta",
            "Una estufa eléctrica que recibe electricidad",
            "Una panadería que recibe harina y agua",
            "Una app que recibe el pedido de un usuario"
          ],
          correctIndex: 1,
          explanation:
            "La estufa eléctrica recibe electricidad, que es energía, y devuelve calor. La panadería y la imprenta reciben materia, y la app recibe información.",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema"]
        }
      ]
    },
    {
      id: "tgs-entradas-proceso-salidas-2",
      title: "Reconocer cada parte",
      summary:
        "La misma tríada aparece en cualquier sistema: lo que entra, lo que se hace con eso y lo que sale. Reconocerla en casos nuevos confirma que la entendiste.",
      cards: [
        {
          title: "Reconocer la entrada",
          text: "En una biblioteca, la entrada no es el edificio: es el pedido del libro y la ficha del socio que llegan al mostrador.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida"]
        },
        {
          title: "Reconocer el proceso",
          text: "El proceso no es la parte visible del sistema: en una escuela, el proceso son las clases y las evaluaciones, no las aulas.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida"]
        },
        {
          title: "Reconocer la salida",
          text: "La salida es lo que el sistema devuelve a quien lo usa: en una biblioteca, el libro prestado y el comprobante del préstamo.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida"]
        },
        {
          title: "Partes no es lo mismo que flujo",
          text: "Las aulas, los estantes y las máquinas son partes del sistema, no entradas ni salidas: el flujo habla de lo que entra y lo que sale, no de lo que está adentro.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida", "flujo-sistema"]
        }
      ],
      soundscape: "machine",
      difficulty: 7,
      exercises: [
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-2-e1",
          prompt: "En una biblioteca, ¿qué es la salida del sistema?",
          options: [
            "El estante donde se guardan los libros",
            "La sala de lectura con sus mesas y sillas",
            "El libro prestado con el comprobante del préstamo",
            "La ficha del socio que llega al mostrador"
          ],
          correctIndex: 2,
          explanation:
            "La salida es lo que la biblioteca devuelve a quien la usa: el libro prestado y su comprobante. La ficha del socio es la entrada, y el estante y la sala son partes del sistema.",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-2-e2",
          prompt: "En una panadería, ¿cuál de estas es parte del proceso y no una entrada ni una salida?",
          options: [
            "La harina que llega del proveedor",
            "El pan que se lleva el cliente",
            "El horno que está en la cocina",
            "Amasar y hornear la masa"
          ],
          correctIndex: 3,
          explanation:
            "Amasar y hornear es lo que la panadería hace con la harina: el proceso. La harina es la entrada, el pan es la salida y el horno es una parte del sistema.",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema"]
        },
        {
          kind: "order_steps",
          id: "tgs-entradas-proceso-salidas-2-e3",
          prompt: "Ordená el flujo de una biblioteca que presta un libro:",
          steps: [
            "El socio pide el libro en el mostrador",
            "El bibliotecario lo busca en el estante y anota el préstamo",
            "El socio se lleva el libro anotado"
          ],
          explanation:
            "El pedido del socio es la entrada, la búsqueda y el registro son el proceso, y el libro prestado es la salida. Ese es el flujo de la biblioteca.",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema"]
        },
        {
          kind: "predict_output",
          id: "tgs-entradas-proceso-salidas-2-e4",
          prompt: "En una huerta, el agua y la semilla que entran son la ___. Escribí esa palabra.",
          code: ["El agua y la semilla son la ___ de la huerta."],
          acceptedOutputs: ["entrada", "entradas"],
          explanation: "El agua y la semilla entran desde afuera: son la entrada del sistema. La salida sería la verdura que sale de la huerta.",
          concept: "entrada-proceso-salida",
          requires: ["entrada-proceso-salida"]
        }
      ]
    },
    {
      id: "tgs-entradas-proceso-salidas-3",
      title: "Cómo se encadena el flujo",
      summary:
        "Un sistema puede tener varios pasos encadenados: la salida de uno es la entrada del siguiente. y la salida final puede volver a lo que rodea al sistema y generar una entrada nueva.",
      cards: [
        {
          title: "La salida de uno es la entrada de otro",
          text: "En una panadería, la masa que sale del amasado es la entrada del horno. La salida de un paso es la entrada del siguiente.",
          visual: "input-process-output",
          teaches: ["flujo-sistema"]
        },
        {
          title: "El flujo en cadena",
          text: "Si unís varios pasos, cada salida alimenta al siguiente y el resultado final sale del último proceso. A ese recorrido encadenado se lo llama flujo del sistema.",
          visual: "input-process-output",
          teaches: ["flujo-sistema"]
        },
        {
          title: "La salida vuelve",
          text: "La salida deja el sistema y llega a lo que lo rodea. Lo que pasa con ella puede generar una entrada nueva para el sistema: eso forma un ciclo.",
          visual: "input-process-output",
          teaches: ["ciclo-sistema"]
        },
        {
          title: "Un ciclo de todos los días",
          text: "Regás la huerta, las plantas crecen y te dan tomates; con los tomates hacés una ensalada y juntás semillas para sembrar de nuevo. La salida vuelve como entrada.",
          visual: "input-process-output",
          teaches: ["ciclo-sistema"]
        }
      ],
      soundscape: "machine",
      difficulty: 8,
      exercises: [
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-3-e1",
          prompt: "En una carpintería, la tabla lijada que sale del lijado pasa al barnizado. ¿Qué es la madera lijada?",
          options: [
            "La entrada del paso del barnizado",
            "La salida final del sistema",
            "El objetivo de la carpintería",
            "El proceso del barnizado"
          ],
          correctIndex: 0,
          explanation:
            "La madera ya lijada es la salida de un paso y la entrada del siguiente: el barnizado. Llamarla salida final confunde un paso intermedio con el resultado que sale del sistema.",
          concept: "flujo-sistema",
          requires: ["entrada-proceso-salida"]
        },
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-3-e2",
          prompt: "¿Qué es un ciclo en un sistema?",
          options: [
            "Cuando el proceso se repite sin que la salida vuelva a entrar",
            "Cuando la salida vuelve a lo que rodea al sistema y genera una entrada nueva",
            "Cuando la salida se parece mucho a la entrada que el sistema ya tenía",
            "Cuando la entrada se transforma una sola vez y la salida se guarda"
          ],
          correctIndex: 1,
          explanation:
            "En un ciclo la salida vuelve al exterior y puede convertirse en una entrada nueva, como las semillas que salen de la ensalada. Que la salida se parezca a la entrada o que el proceso se repita sin vuelta no alcanza para hablar de un ciclo.",
          concept: "ciclo-sistema",
          requires: ["entrada-proceso-salida", "flujo-sistema"]
        },
        {
          kind: "order_steps",
          id: "tgs-entradas-proceso-salidas-3-e3",
          prompt: "Ordená el ciclo de un diario que publica opiniones de sus lectores:",
          steps: [
            "El diario publica una nota sobre el barrio",
            "Los lectores escriben sus opiniones al diario",
            "El diario elige qué opiniones publicar",
            "Lo publicado genera nuevas opiniones de lectores"
          ],
          explanation:
            "La nota sale, los lectores responden y sus opiniones vuelven a entrar como material para el diario. Ese regreso de la salida como entrada nueva es lo que forma el ciclo.",
          concept: "ciclo-sistema",
          requires: ["entrada-proceso-salida", "flujo-sistema"]
        }
      ]
    },
    {
      id: "tgs-entradas-proceso-salidas-4",
      title: "Un flujo en un caso nuevo",
      summary:
        "Un cajero automático y una biblioteca de barrio también tienen entradas, procesos y salidas encadenados. Si cambia una entrada, cambia lo que el sistema puede devolver.",
      cards: [
        {
          title: "Un cajero automático",
          text: "En un cajero, la tarjeta y el monto que pedís son la entrada; el proceso verifica el saldo y arma el pago; la salida es el dinero que entrega y el comprobante impreso.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida", "flujo-sistema"]
        },
        {
          title: "Si falta una entrada",
          text: "Si el cajero no recibe la tarjeta, no puede verificar el saldo ni entregar dinero. Sin entrada, el proceso no arranca y la salida no existe.",
          visual: "input-process-output",
          teaches: ["flujo-sistema"]
        },
        {
          title: "Varios pasos, un resultado",
          text: "El cajero verifica el saldo, prepara el pago y entrega el dinero: pasos encadenados entre la entrada y la salida. Cada paso usa como entrada lo que devolvió el anterior.",
          visual: "input-process-output",
          teaches: ["flujo-sistema"]
        }
      ],
      soundscape: "machine",
      difficulty: 9,
      exercises: [
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-4-e1",
          prompt: "En un cajero automático, ¿cuál es la salida del sistema?",
          options: [
            "El monto que la persona escribe en la pantalla",
            "La verificación del saldo que el cajero hace",
            "El dinero que entrega y el comprobante impreso",
            "La tarjeta que el usuario introduce en la máquina"
          ],
          correctIndex: 2,
          explanation:
            "El dinero y el comprobante son lo que el cajero devuelve. La tarjeta y el monto son entradas, y la verificación del saldo es parte del proceso.",
          concept: "entrada-proceso-salida",
          requires: ["entrada-proceso-salida", "flujo-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-4-e2",
          prompt: "¿Qué ocurre en un sistema si no llega ninguna entrada?",
          options: [
            "El proceso se hace solo y la salida sale igual",
            "La salida se convierte en entrada y el ciclo sigue",
            "El sistema cambia de objetivo para seguir funcionando",
            "El proceso no puede arrancar y no hay salida"
          ],
          correctIndex: 3,
          explanation:
            "Sin entrada, el proceso no tiene con qué trabajar y no puede producir una salida. Que el proceso se haga solo confunde el flujo del sistema con un ciclo que se alimenta a sí mismo.",
          concept: "flujo-sistema",
          requires: ["entrada-proceso-salida"]
        },
        {
          kind: "fill_blank",
          id: "tgs-entradas-proceso-salidas-4-e3",
          prompt: "Completá el flujo encadenado de un cajero:",
          codeTemplate: [
            "Paso 1: entra la tarjeta y el ___ de la extracción.",
            "Paso 2: el cajero ___ el saldo disponible.",
            "Paso 3: el cajero entrega el dinero y el ___."
          ],
          blanks: [
            { options: ["Saldo", "Monto", "Comprobante"], correctIndex: 1 },
            { options: ["Reinicia", "Modifica", "Verifica"], correctIndex: 2 },
            { options: ["Comprobante", "Importe", "Saldo"], correctIndex: 0 }
          ],
          explanation:
            "Entran la tarjeta y el monto, el cajero verifica el saldo y devuelve dinero con su comprobante. Ese es el flujo encadenado de la entrada a la salida.",
          concept: "flujo-sistema",
          requires: ["entrada-proceso-salida"]
        }
      ]
    },
    {
      id: "tgs-entradas-proceso-salidas-5",
      title: "Mezcla: sistemas y sus flujos",
      summary:
        "Un sistema se entiende mejor si mirás sus partes, su objetivo y su flujo. Cambiar una entrada o una salida cambia lo que el conjunto logra.",
      cards: [
        {
          title: "Sistema, partes y flujo",
          text: "Para entender un sistema mirá tres cosas juntas: su objetivo, las partes que se relacionan y el flujo que las conecta con lo que las rodea.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida", "definicion-sistema"]
        },
        {
          title: "Un caso con las tres",
          text: "En un comedor escolar, el objetivo es que los chicos coman; las partes son la cocina, las mesas y los turnos; el flujo va de los ingredientes al plato servido.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida", "flujo-sistema", "definicion-sistema"]
        },
        {
          title: "Cuando algo no cierra",
          text: "Si un sistema no logra su objetivo, revisá primero el flujo: ¿falta una entrada?, ¿el proceso no arranca? Después mirá si alguna parte quedó desconectada.",
          visual: "input-process-output",
          teaches: ["flujo-sistema", "relaciones-partes"]
        }
      ],
      soundscape: "machine",
      difficulty: 10,
      exercises: [
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-5-e1",
          prompt: "En un comedor escolar falta la carne del día. ¿Qué idea explica por qué no hay almuerzo?",
          options: [
            "Sin entrada, el proceso no tiene con qué producir la salida",
            "Las partes del comedor se relacionan mejor sin la carne",
            "El objetivo del comedor cambia según lo que haya",
            "El flujo sigue igual y el almuerzo sale lo mismo"
          ],
          correctIndex: 0,
          explanation:
            "La carne es la entrada que el proceso necesita: sin ella no hay plato servido. El flujo no puede dar lo mismo si falta una de sus entradas.",
          concept: "entrada-proceso-salida",
          requires: ["entrada-proceso-salida", "flujo-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-5-e2",
          prompt: "En una verdulería, ¿qué muestra que el sistema, sus partes y su flujo funcionan juntos?",
          options: [
            "El objetivo de la verdulería cambia con cada cliente",
            "Las bandejas se conectan para que la verdura llegue a la venta",
            "La verdura llega del mercado sin que nadie la reciba",
            "La balanza funciona sola sin el mostrador ni la verdura"
          ],
          correctIndex: 1,
          explanation:
            "Las bandejas, la balanza y el mostrador se relacionan dentro del flujo que lleva la verdura del cajón a la venta. Si una parte queda desconectada, el objetivo no se logra.",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema", "entrada-proceso-salida", "relaciones-partes"]
        },
        {
          kind: "order_steps",
          id: "tgs-entradas-proceso-salidas-5-e3",
          prompt: "Ordená cómo analizarías un sistema nuevo como una peluquería:",
          steps: [
            "Decir en una frase qué logra la peluquería",
            "Mirar qué partes se relacionan dentro de ella",
            "Seguir el flujo de lo que entra hasta lo que sale",
            "Revisar qué pasa si falta una parte o una entrada"
          ],
          explanation:
            "Primero el objetivo, después las partes conectadas y el flujo, y al final qué pasa si falta algo. Analizar un sistema nuevo sigue ese recorrido.",
          concept: "flujo-sistema",
          requires: ["definicion-sistema", "relaciones-partes", "flujo-sistema"]
        }
      ]
    }
  ]
};
