import type { Topic } from "@learn/shared";

/** Partes y relaciones */
export const partesYRelaciones: Topic = {
  id: "tgs-partes-y-relaciones",
  title: "Partes y relaciones",
  description: "Qué son los componentes, cómo se conectan y cómo la estructura decide lo que el sistema logra.",
  lessons: [
    {
      id: "tgs-partes-y-relaciones-1",
      title: "Partes, uniones y estructura",
      summary:
        "Los componentes son las partes del sistema, las conexiones las unen y la estructura es la forma en que quedan ordenadas y conectadas.",
      cards: [
        {
          title: "Cada parte es un componente",
          text: "En una bici, cada pieza que cumple una tarea es un componente: la rueda, el pedal, la cadena. Un componente es una parte del sistema.",
          visual: "parts-to-system",
          teaches: ["componentes"]
        },
        {
          title: "Las conexiones",
          text: "Las conexiones son las relaciones entre componentes: la cadena une el pedal con la rueda y el manubrio une tus manos con la dirección.",
          visual: "parts-to-system",
          teaches: ["conexiones"]
        },
        {
          title: "La estructura",
          text: "La estructura es cómo se ordenan y conectan los componentes. En una bici, el pedal va unido a la cadena y la cadena a la rueda: ese orden hace que funcione.",
          visual: "parts-to-system",
          teaches: ["estructura-sistema"]
        },
        {
          title: "Con las mismas partes",
          text: "Con los mismos componentes se pueden armar sistemas distintos: un triciclo y una bici de reparto usan ruedas, pedales y cadena, pero los conectan de otra manera.",
          visual: "parts-to-system",
          teaches: ["estructura-sistema", "componentes"]
        }
      ],
      soundscape: "network",
      difficulty: 11,
      exercises: [
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-1-e1",
          prompt: "En una bici, ¿qué muestra que el pedal está conectado con la rueda?",
          options: [
            "El precio de la bici que se paga en la tienda",
            "El peso total del conjunto apoyado en el suelo",
            "La cadena que pasa el movimiento de uno a otra",
            "El color del cuadro que sostiene las dos piezas"
          ],
          correctIndex: 2,
          explanation:
            "La cadena es la conexión que hace que el movimiento del pedal llegue a la rueda. El color, el precio o el peso no describen una relación entre componentes.",
          concept: "conexiones",
          requires: ["relaciones-partes"]
        },
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-1-e2",
          prompt: "¿Qué es la estructura de un sistema?",
          options: [
            "La lista de componentes que el sistema tiene",
            "El objetivo que el sistema quiere lograr",
            "La cantidad de piezas que el sistema usa",
            "La forma en que se ordenan y conectan sus componentes"
          ],
          correctIndex: 3,
          explanation:
            "La estructura es el orden y las conexiones entre componentes, no solo la lista de piezas. Dos sistemas con las mismas piezas pueden rendir distinto si se conectan de otra manera.",
          concept: "estructura-sistema",
          requires: ["definicion-sistema", "relaciones-partes"]
        },
        {
          kind: "fill_blank",
          id: "tgs-partes-y-relaciones-1-e3",
          prompt: "Completá las tres piezas de una estructura:",
          codeTemplate: [
            "Los ___ son cada parte del sistema.",
            "Las ___ son las uniones entre esas partes.",
            "La ___ es el orden de esas uniones."
          ],
          blanks: [
            { options: ["Colores", "Componentes", "Números"], correctIndex: 1 },
            { options: ["Distancias", "Preguntas", "Conexiones"], correctIndex: 2 },
            { options: ["Estructura", "Moneda", "Fecha"], correctIndex: 0 }
          ],
          explanation:
            "Los componentes son las partes, las conexiones las unen y la estructura es cómo quedan ordenadas. Cambiar cualquiera de las tres cambia cómo funciona el conjunto.",
          concept: "estructura-sistema",
          requires: ["componentes", "conexiones"]
        }
      ]
    },
    {
      id: "tgs-partes-y-relaciones-2",
      title: "Reconocer las conexiones",
      summary:
        "Hay conexiones que pasan algo de una parte a otra y conexiones de dependencia, donde una parte necesita de la otra para cumplir su tarea.",
      cards: [
        {
          title: "Relación de paso",
          text: "En una cocina, la sartén pasa el calor a la comida: esa es una relación de paso. Una parte le pasa algo a otra, como el movimiento o el calor.",
          visual: "parts-to-system",
          teaches: ["relaciones-partes"]
        },
        {
          title: "Relación de dependencia",
          text: "En una escuela, la secretaría depende de que haya aulas para armar los cursos. En una relación de dependencia, una parte necesita de la otra para cumplir su tarea.",
          visual: "parts-to-system",
          teaches: ["dependencia"]
        },
        {
          title: "Buscarla en el sistema",
          text: "Mirá qué necesita cada componente: el horno necesita gas, la computadora necesita electricidad, la bicicleta necesita cadena. Ahí encontrás las dependencias.",
          visual: "parts-to-system",
          teaches: ["dependencia"]
        }
      ],
      soundscape: "network",
      difficulty: 12,
      exercises: [
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-2-e1",
          prompt: "En una bicicleta, el pedal y la cadena muestran…",
          options: [
            "Una relación de paso de movimiento entre componentes",
            "Una relación de dependencia entre el color y el cuadro",
            "Una estructura que no puede cambiar de forma jamás",
            "Un componente suelto que no se relaciona con nada"
          ],
          correctIndex: 0,
          explanation:
            "La cadena pasa el movimiento del pedal a la rueda: una relación de paso entre componentes. Que estén juntos no describe qué se pasa de uno a otro.",
          concept: "relaciones-partes",
          requires: ["componentes", "conexiones"]
        },
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-2-e2",
          prompt: "En una cocina, si falta el gas, las hornallas no encienden. ¿Qué relación muestra esto?",
          options: [
            "Un componente que cambia el objetivo del sistema",
            "Una relación de dependencia entre el gas y las hornallas",
            "Una relación de paso del agua hacia la comida",
            "Una estructura que ordena las ollas por tamaño"
          ],
          correctIndex: 1,
          explanation:
            "Las hornallas dependen del gas para encender: una parte necesita de la otra para cumplir su tarea. El orden de las ollas o el agua que pasa no explican por qué dejan de encender.",
          concept: "dependencia",
          requires: ["relaciones-partes", "componentes"]
        },
        {
          kind: "order_steps",
          id: "tgs-partes-y-relaciones-2-e3",
          prompt: "Ordená las conexiones que llevan la electricidad hasta la lámpara:",
          steps: [
            "La compañía eléctrica entrega la electricidad",
            "El cable de la pared la lleva hasta la llave",
            "La llave la deja pasar cuando la encendés",
            "El cable interno la lleva hasta la lámpara"
          ],
          explanation:
            "La electricidad pasa de un componente al siguiente por una cadena de conexiones. Si una de esas uniones falla, la electricidad no llega a la lámpara.",
          concept: "conexiones",
          requires: ["componentes", "flujo-sistema"]
        },
        {
          kind: "predict_output",
          id: "tgs-partes-y-relaciones-2-e4",
          prompt: "Si una parte necesita de la otra para cumplir su tarea, esa relación se llama ___. Escribí una palabra.",
          code: ["La relación en la que una parte necesita de la otra es la ___."],
          acceptedOutputs: ["dependencia"],
          explanation: "En una relación de dependencia una parte necesita de la otra, como las hornallas del gas. Una relación de paso solo transmite algo, no necesita.",
          concept: "dependencia",
          requires: ["relaciones-partes"]
        }
      ]
    },
    {
      id: "tgs-partes-y-relaciones-3",
      title: "Cómo cambia el conjunto",
      summary:
        "Cambiar un componente o una conexión cambia lo que el sistema logra. Dos sistemas con las mismas partes pueden rendir distinto según su estructura.",
      cards: [
        {
          title: "Cambiar una conexión",
          text: "Si en una linterna ponés las pilas al revés, no alumbra. Cambiar una conexión cambia lo que el sistema logra.",
          visual: "parts-to-system",
          teaches: ["estructura-sistema"]
        },
        {
          title: "Cambiar un componente",
          text: "Si cambiás el horno de una panadería por uno más chico, sale menos pan aunque la masa sea la misma. Cambiar un componente cambia el resultado del conjunto.",
          visual: "parts-to-system",
          teaches: ["estructura-sistema"]
        },
        {
          title: "Las relaciones también son parte",
          text: "Dos escuelas tienen las mismas aulas y los mismos docentes, pero una organiza las materias distinto. La diferencia está en las relaciones, no en la lista de componentes.",
          visual: "parts-to-system",
          teaches: ["relaciones-partes", "estructura-sistema"]
        },
        {
          title: "El sistema entero cambia",
          text: "Cuando cambiás una parte o una conexión, el resultado del conjunto puede cambiar aunque las demás piezas sigan iguales. Por eso conviene mirar el sistema completo antes de tocar algo.",
          visual: "parts-to-system",
          teaches: ["estructura-sistema"]
        }
      ],
      soundscape: "network",
      difficulty: 13,
      exercises: [
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-3-e1",
          prompt: "En una panadería cambian el horno grande por uno más chico. ¿Qué se espera?",
          options: [
            "Que los componentes se ordenen de otra manera solos",
            "Que el objetivo de la panadería cambie a partir de eso",
            "Que salga menos pan aunque la masa sea la misma",
            "Que el horno chico no cambie el resultado del sistema"
          ],
          correctIndex: 2,
          explanation:
            "Cambiar un componente cambia lo que el sistema logra: con un horno más chico sale menos pan. Suponer que el resultado no cambia ignora cómo las partes se conectan con el objetivo.",
          concept: "estructura-sistema",
          requires: ["componentes", "relaciones-partes"]
        },
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-3-e2",
          prompt: "Dos huertas tienen las mismas herramientas y la misma tierra. ¿Qué hace que una dé más tomates?",
          options: [
            "La cantidad de herramientas que cada huerta tiene",
            "El nombre que cada huerta eligió para sus verduras",
            "El color de la tierra que cubre cada cantero",
            "La forma en que se conectan el riego y los canteros"
          ],
          correctIndex: 3,
          explanation:
            "Con los mismos componentes, el resultado cambia según la estructura que los conecta: el riego bien conectado con los canteros da más tomates. Tener más herramientas no explica la diferencia.",
          concept: "estructura-sistema",
          requires: ["componentes", "estructura-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-partes-y-relaciones-3-e3",
          prompt: "Completá cómo cambia el conjunto:",
          codeTemplate: [
            "Si cambio un componente, cambia el ___ del conjunto.",
            "Si cambio una conexión, cambia la ___ del sistema."
          ],
          blanks: [
            { options: ["Precio", "Resultado", "Color"], correctIndex: 1 },
            { options: ["Temporada", "Moneda", "Estructura"], correctIndex: 2 }
          ],
          explanation:
            "Cambiar un componente o una conexión cambia el resultado y la estructura del sistema. Mirar solo la lista de piezas deja afuera cómo se conectan.",
          concept: "estructura-sistema",
          requires: ["componentes", "conexiones"]
        }
      ]
    },
    {
      id: "tgs-partes-y-relaciones-4",
      title: "Un caso nuevo: el taller",
      summary:
        "En un taller de bicicletas se ven componentes, conexiones de paso, dependencias y estructura trabajando juntos.",
      cards: [
        {
          title: "Mirá un taller de bicicletas",
          text: "En un taller, los componentes son las herramientas, el mecánico, los repuestos y el mostrador. Se relacionan cuando un cliente trae su bici y el mecánico usa herramientas y repuestos para arreglarla.",
          visual: "parts-to-system",
          teaches: ["componentes", "relaciones-partes"]
        },
        {
          title: "Las conexiones del taller",
          text: "La relación de paso se ve cuando el mecánico recibe la bici y pasa el trabajo a las herramientas; la dependencia se ve porque sin repuestos no hay arreglo.",
          visual: "parts-to-system",
          teaches: ["conexiones", "dependencia"]
        },
        {
          title: "La estructura del taller",
          text: "La estructura ordena quién hace qué: el mostrador recibe los pedidos y el mecánico los trabaja. Si ese orden se cambia, los clientes esperan sin saber cuándo está lista su bici.",
          visual: "parts-to-system",
          teaches: ["estructura-sistema"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 14,
      exercises: [
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-4-e1",
          prompt: "En un taller de bicicletas, ¿qué muestra una relación de dependencia?",
          options: [
            "Sin repuestos, el mecánico no puede arreglar la rueda",
            "El mostrador está pintado del mismo color que el taller",
            "El mecánico cobra el arreglo al final del día",
            "El cliente deja la bici estacionada en la vereda"
          ],
          correctIndex: 0,
          explanation:
            "El arreglo depende de los repuestos: si no están, la tarea no se puede cumplir. El pago o el color del mostrador no muestran una parte que necesite de otra.",
          concept: "dependencia",
          requires: ["relaciones-partes", "componentes"]
        },
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-4-e2",
          prompt: "¿Qué componente y qué conexión distinguís en el sistema de un taller?",
          options: [
            "Componente: el horario de apertura. Conexión: la dirección escrita en la puerta",
            "Componente: el mecánico. Conexión: el pedido que pasa del mostrador al mecánico",
            "Componente: la vereda. Conexión: el color del cartel del taller",
            "Componente: el precio final. Conexión: la factura que se entrega al cliente"
          ],
          correctIndex: 1,
          explanation:
            "El mecánico es una parte del sistema y la conexión del pedido con el mecánico es una relación de paso. El precio y el horario no son componentes ni conexiones del taller.",
          concept: "componentes",
          requires: ["componentes", "conexiones"]
        },
        {
          kind: "order_steps",
          id: "tgs-partes-y-relaciones-4-e3",
          prompt: "Ordená el recorrido de un pedido en una lavandería de ropa:",
          steps: [
            "El mostrador recibe la bolsa de ropa con un pedido",
            "El encargado reparte la ropa entre las máquinas",
            "Las máquinas lavan y secan la ropa",
            "El mostrador entrega la ropa doblada al cliente"
          ],
          explanation:
            "El pedido entra por el mostrador, pasa a las máquinas y vuelve al mostrador como ropa lista. Cada paso es una conexión del sistema.",
          concept: "conexiones",
          requires: ["componentes", "relaciones-partes"]
        }
      ]
    },
    {
      id: "tgs-partes-y-relaciones-5",
      title: "Mezcla: partes, flujo y estructura",
      summary:
        "Estructura y flujo se complementan: una dice cómo se conectan los componentes y el otro qué entra y qué sale. Reconocer los dos ayuda a entender cualquier sistema.",
      cards: [
        {
          title: "Estructura y flujo",
          text: "La estructura dice cómo se conectan los componentes y el flujo dice qué entra y qué sale. En una panadería, el horno conectado a la masa es estructura; la harina que entra y el pan que sale es flujo.",
          visual: "input-process-output",
          teaches: ["estructura-sistema", "flujo-sistema"]
        },
        {
          title: "Cuál es la conexión clave",
          text: "Para entender un sistema, buscá la conexión que más lo hace funcionar: la cadena en la bici, el riego en la huerta, el mostrador en el taller. Si esa unión falla, el objetivo queda lejos.",
          visual: "parts-to-system",
          teaches: ["conexiones", "estructura-sistema"]
        },
        {
          title: "Repaso en tres pasos",
          text: "Reconocer un sistema es mirar tres cosas: qué partes lo forman, cómo se conectan y qué logra el conjunto. Con eso ya podés entender sistemas que nunca viste.",
          visual: "parts-to-system",
          teaches: ["definicion-sistema", "componentes", "relaciones-partes"]
        }
      ],
      soundscape: "network",
      difficulty: 15,
      exercises: [
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-5-e1",
          prompt: "En una panadería, ¿qué es estructura y qué es flujo?",
          options: [
            "Estructura: el horno encendido a la mañana. Flujo: el horario de apertura del local",
            "Estructura: el precio de la harina. Flujo: la cantidad de pan que se vende",
            "Estructura: horno y masa conectados. Flujo: harina que entra y pan que sale",
            "Estructura: la harina que entra y el pan que sale. Flujo: horno y masa conectados"
          ],
          correctIndex: 2,
          explanation:
            "La estructura es cómo se conectan las partes y el flujo es lo que entra y lo que sale. Poner la harina que entra como estructura cambia el papel de cada idea.",
          concept: "estructura-sistema",
          requires: ["estructura-sistema", "flujo-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-5-e2",
          prompt: "¿Cuál es una conexión clave en una huerta?",
          options: [
            "El color de la tierra que cubre los canteros",
            "La hora en que el sol sale cada mañana",
            "El precio del tomate en la verdulería",
            "El riego que lleva agua desde la canilla hasta los canteros"
          ],
          correctIndex: 3,
          explanation:
            "El riego es una conexión que hace llegar agua a las plantas, sin la cual el objetivo de la huerta se complica. El color o el precio no son partes conectadas entre sí.",
          concept: "conexiones",
          requires: ["relaciones-partes", "componentes"]
        },
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-5-e3",
          prompt: "Una imprenta recibe el pedido de cien desplegables. ¿Qué es entrada, proceso y salida?",
          options: [
            "Entrada: el pedido. Proceso: imprimir y cortar. Salida: los desplegables",
            "Entrada: los desplegables. Proceso: el pedido. Salida: imprimir y cortar",
            "Entrada: imprimir y cortar. Proceso: los desplegables. Salida: el pedido",
            "Entrada: el pedido. Proceso: los desplegables. Salida: imprimir y cortar"
          ],
          correctIndex: 0,
          explanation:
            "El pedido entra, la imprenta imprime y corta, y salen los desplegables. Las otras opciones cambian el orden del flujo o ponen la salida como proceso.",
          concept: "entrada-proceso-salida",
          requires: ["entrada-proceso-salida", "flujo-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-partes-y-relaciones-5-e4",
          prompt: "Completá el repaso de partes y relaciones:",
          codeTemplate: [
            "Los ___ son cada parte del sistema.",
            "Las conexiones ___ esas partes entre sí.",
            "La estructura es el ___ de esas conexiones."
          ],
          blanks: [
            { options: ["Componentes", "Ruidos", "Montones"], correctIndex: 0 },
            { options: ["Separan", "Unen", "Comparan"], correctIndex: 1 },
            { options: ["Precio", "Sonido", "Orden"], correctIndex: 2 }
          ],
          explanation:
            "Los componentes son las partes, las conexiones las unen y la estructura es el orden que forman. Si las conexiones separan las partes, el sistema no logra su objetivo.",
          concept: "componentes",
          requires: ["componentes", "conexiones", "estructura-sistema"]
        }
      ]
    }
  ]
};
