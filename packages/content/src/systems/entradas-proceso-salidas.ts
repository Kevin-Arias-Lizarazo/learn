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
            { options: ["Sonidos", "Números", "Colores"], correctIndex: 1 },
            { options: ["Pinta", "Guarda", "Calcula"], correctIndex: 2 },
            { options: ["Resultado", "Saludo", "Mensaje"], correctIndex: 0 }
          ],
          explanation:
            "La calculadora recibe números, los procesa con una suma y devuelve el resultado. Guardar o pintar no es lo que el proceso hace con esa entrada.",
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
          title: "En la escuela",
          text: "En una escuela, la inscripción de un alumno es entrada; las clases y las evaluaciones son el proceso; el boletín con las notas es la salida.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida"]
        },
        {
          title: "En el colectivo",
          text: "En un viaje en colectivo, los pasajeros que suben con su boleto son la entrada; el recorrido que hace el chofer es el proceso; llegar a la parada es la salida.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida"]
        },
        {
          title: "En la huerta",
          text: "En una huerta, la semilla, el agua y el abono son entrada; el crecimiento de la planta es el proceso; las verduras son la salida.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida"]
        }
      ],
      soundscape: "machine",
      difficulty: 7,
      exercises: [
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-2-e1",
          prompt: "En una escuela, ¿qué es la salida del sistema de cursada?",
          options: [
            "Las clases que dan los docentes cada semana",
            "El edificio con las aulas y las sillas",
            "El boletín con las notas de fin de año",
            "La inscripción del alumno al comienzo de año"
          ],
          correctIndex: 2,
          explanation:
            "El boletín con las notas es lo que el sistema devuelve después de las clases. La inscripción es la entrada, y las clases y las evaluaciones son el proceso.",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-2-e2",
          prompt: "En un viaje en colectivo, ¿qué parte es el proceso?",
          options: [
            "El boleto que pagás al subir al colectivo",
            "La parada en la que te bajás del colectivo",
            "El número de la línea escrito en el frente",
            "El recorrido que hace el colectivo entre paradas"
          ],
          correctIndex: 3,
          explanation:
            "El proceso es lo que transforma la entrada en salida: el recorrido que te lleva de una parada a otra. El boleto es la entrada y la parada donde bajás es la salida.",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema"]
        },
        {
          kind: "order_steps",
          id: "tgs-entradas-proceso-salidas-2-e3",
          prompt: "Ordená el flujo de una cafetera de filtro:",
          steps: [
            "Ponés el agua y el café molido",
            "El agua caliente pasa por el café",
            "El café cae en la jarra"
          ],
          explanation:
            "El agua y el café molido entran, el agua caliente los atraviesa y el café cae en la jarra: entrada, proceso y salida. Ese es el flujo de la cafetera, de principio a fin.",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema"]
        },
        {
          kind: "predict_output",
          id: "tgs-entradas-proceso-salidas-2-e4",
          prompt: "En una huerta, el agua y la semilla que entran son la ___. Escribí esa palabra.",
          code: ["El agua y la semilla son la ___ de la huerta."],
          acceptedOutputs: ["entrada"],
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
          prompt: "En una panadería, la masa que sale del amasado es…",
          options: [
            "La entrada del paso del horno",
            "La salida final del sistema",
            "El objetivo de la panadería",
            "El proceso del horno"
          ],
          correctIndex: 0,
          explanation:
            "La masa ya amasada es la salida de un paso y la entrada del siguiente: el horno. Llamarla salida final confunde un paso intermedio con el resultado que sale del sistema.",
          concept: "flujo-sistema",
          requires: ["entrada-proceso-salida"]
        },
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-3-e2",
          prompt: "¿Qué es un ciclo en un sistema?",
          options: [
            "Cuando una salida se parece mucho a la entrada que el sistema ya tenía",
            "Cuando la salida vuelve a lo que rodea al sistema y genera una entrada nueva",
            "Cuando el sistema deja de recibir entradas y se queda quieto para siempre",
            "Cuando el proceso se hace una sola vez y la salida se guarda sin usarse"
          ],
          correctIndex: 1,
          explanation:
            "En un ciclo la salida vuelve al exterior y puede convertirse en una entrada nueva, como las semillas que salen de la ensalada. Que la salida se parezca a la entrada no alcanza para hablar de un ciclo.",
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
          text: "En un cajero, la tarjeta y el monto que pedís son entrada; el proceso verifica el saldo y arma el pago; la salida es el dinero que entrega y el comprobante impreso.",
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
          text: "El cajero verifica el saldo, prepara el pago y entrega el dinero: tres procesos encadenados. Cada uno usa como entrada lo que devolvió el anterior.",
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
            "Paso 1: entra la tarjeta y el ___ que pedís.",
            "Paso 2: el cajero ___ el saldo disponible.",
            "Paso 3: el cajero entrega el dinero y el ___."
          ],
          blanks: [
            { options: ["Color", "Monto", "Vecino"], correctIndex: 1 },
            { options: ["Esconde", "Olvida", "Verifica"], correctIndex: 2 },
            { options: ["Comprobante", "Teléfono", "Importe"], correctIndex: 0 }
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
          title: "Sistema y flujo juntos",
          text: "Un sistema no es solo un montón de partes: esas partes se relacionan y trabajan con un flujo de entrada, proceso y salida para lograr su objetivo.",
          visual: "input-process-output",
          teaches: ["entrada-proceso-salida", "definicion-sistema"]
        },
        {
          title: "Un cambio en la entrada",
          text: "Si una panadería recibe menos harina, el proceso se queda corto y sale menos pan. Lo que entra condiciona lo que el sistema puede devolver.",
          visual: "input-process-output",
          teaches: ["flujo-sistema", "entrada-proceso-salida"]
        },
        {
          title: "La salida cambia la próxima entrada",
          text: "Si en un kiosco se venden todas las gaseosas, el kiosquero compra más para reponer. Lo que pasa con la salida cambia la entrada siguiente.",
          visual: "input-process-output",
          teaches: ["ciclo-sistema"]
        }
      ],
      soundscape: "machine",
      difficulty: 10,
      exercises: [
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-5-e1",
          prompt: "Una panadería recibe menos harina un día. ¿Qué muestra esto?",
          options: [
            "Que lo que entra condiciona lo que el sistema puede devolver",
            "Que el proceso sigue igual y la salida no cambia en nada",
            "Que el objetivo del sistema cambia según lo que haya",
            "Que las partes del sistema dejan de relacionarse entre sí"
          ],
          correctIndex: 0,
          explanation:
            "Sin suficiente harina, el proceso se queda corto y sale menos pan: la entrada condiciona la salida. El proceso no puede dar lo mismo sin la entrada que necesita.",
          concept: "entrada-proceso-salida",
          requires: ["entrada-proceso-salida", "flujo-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-entradas-proceso-salidas-5-e2",
          prompt: "En un hospital, ¿qué es el objetivo del sistema y qué es su entrada?",
          options: [
            "Objetivo: la llegada de pacientes. Entrada: cuidar a los pacientes",
            "Objetivo: cuidar a los pacientes. Entrada: las personas que llegan",
            "Objetivo: el alta médica. Entrada: las camas del edificio",
            "Objetivo: las guardias médicas. Entrada: el alta médica"
          ],
          correctIndex: 1,
          explanation:
            "El hospital trabaja para cuidar a los pacientes, y recibe personas que llegan a atenderse. El alta médica es la salida, no el objetivo ni la entrada.",
          concept: "entrada-proceso-salida",
          requires: ["definicion-sistema", "entrada-proceso-salida"]
        },
        {
          kind: "order_steps",
          id: "tgs-entradas-proceso-salidas-5-e3",
          prompt: "Ordená el flujo de una verdulería que repone verdura según lo que vende:",
          steps: [
            "La verdulería recibe cajones del mercado",
            "El verdulero arma las bandejas con la verdura",
            "Los clientes se llevan la verdura de las bandejas",
            "Con lo que se vendió, el verdulero pide más al mercado"
          ],
          explanation:
            "Entra la verdura, se prepara para vender, sale con los clientes y lo vendido alimenta el pedido siguiente. Ese último paso cierra el ciclo del sistema.",
          concept: "ciclo-sistema",
          requires: ["entrada-proceso-salida", "flujo-sistema"]
        }
      ]
    }
  ]
};
