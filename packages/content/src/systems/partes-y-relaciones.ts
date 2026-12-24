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
            "El asiento que sostiene a quien pedalea",
            "El cuadro que lleva pintado el nombre de la bici",
            "La cadena que pasa el movimiento de uno a otra",
            "El manubrio que une tus manos con la dirección"
          ],
          correctIndex: 2,
          explanation:
            "La cadena es la conexión que hace que el movimiento del pedal llegue a la rueda. El manubrio y el asiento son otras partes, y el nombre pintado no describe una relación entre componentes.",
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
            { options: ["Objetivos", "Componentes", "Vínculos"], correctIndex: 1 },
            { options: ["Piezas", "Estructuras", "Conexiones"], correctIndex: 2 },
            { options: ["Estructura", "Conexión", "Unión"], correctIndex: 0 }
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
          title: "Dos formas de estar conectados",
          text: "Una conexión puede pasar algo (calor, movimiento, información) o puede ser de dependencia (una parte necesita a la otra). En una cocina, el fuego pasa calor a la sartén y la sartén depende del mango para usarse.",
          visual: "parts-to-system",
          teaches: ["relaciones-partes", "dependencia"]
        },
        {
          title: "Cómo reconocer una dependencia",
          text: "Preguntate qué le falta a una parte si quitás la otra: si deja de cumplir su tarea, hay dependencia. Sin gas, la hornalla no enciende.",
          visual: "parts-to-system",
          teaches: ["dependencia"]
        },
        {
          title: "Cómo reconocer un paso",
          text: "Preguntate si una parte le entrega algo a la otra: la correa de la lavadora pasa el movimiento del motor al tambor. Eso es una relación de paso.",
          visual: "parts-to-system",
          teaches: ["relaciones-partes"]
        },
        {
          title: "La cadena de conexiones",
          text: "Las conexiones no viven sueltas: forman una cadena. En una bicicleta, el pedal mueve la cadena, la cadena mueve la rueda y la rueda mueve la bici.",
          visual: "parts-to-system",
          teaches: ["conexiones"]
        }
      ],
      soundscape: "network",
      difficulty: 12,
      exercises: [
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-2-e1",
          prompt: "La correa de una lavadora lleva el movimiento del motor hasta el tambor. ¿Qué hace esa conexión?",
          options: [
            "Pasa movimiento de una parte a otra: es una relación de paso",
            "Une dos partes solo porque están cerca una de la otra",
            "Convierte al motor en el objetivo del sistema",
            "Separa el tambor del resto de las piezas"
          ],
          correctIndex: 0,
          explanation:
            "La correa le entrega movimiento al tambor: eso es una relación de paso entre partes conectadas. Que dos partes estén cerca o lejos no dice qué se pasan de una a otra.",
          concept: "relaciones-partes",
          requires: ["componentes", "conexiones"]
        },
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-2-e2",
          prompt: "En una radio a pilas, ¿qué muestra una relación de dependencia?",
          options: [
            "La perilla cambia el volumen del sonido",
            "Sin pilas, la radio no enciende",
            "El sonido sale por el parlante hacia afuera",
            "La antena recibe la señal del aire"
          ],
          correctIndex: 1,
          explanation:
            "Sin pilas la radio no cumple su tarea: es una relación de dependencia entre las pilas y el resto. El parlante, la antena y la perilla participan del paso de la señal o del sonido, no de esa dependencia.",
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
          acceptedOutputs: ["dependencia", "dependencias"],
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
          prompt: "Un colectivo cambia su motor por uno menos potente. ¿Qué se espera?",
          options: [
            "Que las ruedas dejen de estar conectadas al motor",
            "Que el recorrido deje de tener entradas y salidas",
            "Que tarde más en el mismo recorrido con la misma estructura",
            "Que el colectivo pierda su objetivo dentro del sistema"
          ],
          correctIndex: 2,
          explanation:
            "Cambiar un componente cambia lo que el sistema logra: con un motor menos potente el mismo recorrido lleva más tiempo. Las ruedas siguen conectadas al motor; lo que cambia es el rendimiento del conjunto.",
          concept: "estructura-sistema",
          requires: ["componentes", "relaciones-partes"]
        },
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-3-e2",
          prompt: "Si cambiás una conexión de un sistema, ¿qué puede pasar?",
          options: [
            "Que el sistema conserve exactamente el mismo resultado",
            "Que las piezas sueltas sigan logrando lo que lograba el conjunto",
            "Que el objetivo del sistema cambie sin que nadie lo elija",
            "Que cambie lo que el sistema logra aunque las piezas sean las mismas"
          ],
          correctIndex: 3,
          explanation:
            "Al cambiar una conexión cambia la estructura, y el resultado del conjunto puede cambiar aunque las piezas sean las mismas. Las piezas sueltas no conservan lo que lograba el sistema.",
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
            { options: ["Objetivo", "Resultado", "Componente"], correctIndex: 1 },
            { options: ["Conexión", "Pieza", "Estructura"], correctIndex: 2 }
          ],
          explanation:
            "Cambiar un componente o una conexión cambia el resultado y la estructura del sistema. Para saber qué cambia hay que mirar cómo se conectan las piezas, no solo la lista.",
          concept: "estructura-sistema",
          requires: ["componentes", "conexiones"]
        }
      ]
    },
    {
      id: "tgs-partes-y-relaciones-4",
      title: "Un caso nuevo: el hospital",
      summary:
        "En un taller de bicicletas se ven componentes, conexiones de paso, dependencias y estructura trabajando juntos.",
      cards: [
        {
          title: "Mirá un hospital",
          text: "En un hospital, las partes son las guardias, las camas, el laboratorio y las personas que atienden. Se relacionan cuando un paciente llega, se lo atiende y se le hacen estudios; el objetivo es cuidarlo y darle el alta.",
          visual: "parts-to-system",
          teaches: ["componentes", "relaciones-partes"]
        },
        {
          title: "Las conexiones del hospital",
          text: "La relación de paso se ve cuando la guardia recibe al paciente y lo pasa al consultorio; la dependencia se ve porque sin laboratorio no hay resultados de estudios.",
          visual: "parts-to-system",
          teaches: ["conexiones", "dependencia"]
        },
        {
          title: "La estructura del hospital",
          text: "La estructura ordena quién hace qué: la guardia clasifica la urgencia y después el consultorio atiende. Si ese orden se cambia, los pacientes esperan sin saber cuándo les toca.",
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
          prompt: "En un hospital, ¿qué muestra una relación de dependencia?",
          options: [
            "Sin laboratorio, no hay resultados de estudios para el diagnóstico",
            "La guardia recibe al paciente y lo pasa al consultorio",
            "El hospital tiene más camas que otros de la ciudad",
            "El personal usa guardapolvos blancos en cada turno"
          ],
          correctIndex: 0,
          explanation:
            "Los estudios dependen del laboratorio: si falta, no se pueden hacer. La guardia que pasa al paciente al consultorio es una relación de paso, no una dependencia.",
          concept: "dependencia",
          requires: ["relaciones-partes", "componentes"]
        },
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-4-e2",
          prompt: "¿Qué componente y qué conexión distinguís en el sistema del hospital?",
          options: [
            "Componente: el precio de la consulta. Conexión: la factura que se entrega al paciente",
            "Componente: el laboratorio. Conexión: el pedido de estudios que pasa de la guardia al laboratorio",
            "Componente: la vereda. Conexión: el cartel con el nombre del hospital",
            "Componente: el horario de visitas. Conexión: la dirección escrita en la puerta"
          ],
          correctIndex: 1,
          explanation:
            "El laboratorio es una parte del sistema y el pedido que pasa de la guardia al laboratorio es una relación de paso. El precio y el horario no son componentes ni conexiones del hospital.",
          concept: "componentes",
          requires: ["componentes", "conexiones"]
        },
        {
          kind: "order_steps",
          id: "tgs-partes-y-relaciones-4-e3",
          prompt: "Ordená el recorrido de un paciente en una guardia:",
          steps: [
            "El paciente llega y cuenta qué le pasa",
            "La enfermera clasifica cuán urgente es la atención",
            "El médico atiende según la urgencia clasificada",
            "El paciente recibe el alta o queda internado"
          ],
          explanation:
            "El paciente entra por la guardia, se clasifica su urgencia, se lo atiende según esa clasificación y sale con alta o internación. Cada paso es una conexión del sistema.",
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
          text: "Para entender un sistema, buscá la conexión que más lo hace funcionar: la cadena en la bici, el riego en la huerta, la guardia en el hospital. Si esa unión falla, el objetivo queda lejos.",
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
          prompt: "En una fábrica de muebles, ¿qué es estructura y qué es flujo?",
          options: [
            "Estructura: la madera y el barniz. Flujo: la sierra y el banco de trabajo conectados",
            "Estructura: la silla terminada. Flujo: la madera que llega al taller",
            "Estructura: la sierra conectada al banco de trabajo. Flujo: la madera que entra y la silla que sale",
            "Estructura: la madera que entra y la silla que sale. Flujo: la sierra y el banco de trabajo"
          ],
          correctIndex: 2,
          explanation:
            "La estructura es cómo se conectan las partes y el flujo es lo que entra y lo que sale. Poner la madera que entra como estructura cambia el papel de cada idea.",
          concept: "estructura-sistema",
          requires: ["estructura-sistema", "flujo-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-partes-y-relaciones-5-e2",
          prompt: "¿Cuál es una conexión clave en un hospital?",
          options: [
            "El horario de visitas publicado en la puerta",
            "La cantidad de camas que tiene cada habitación",
            "El mostrador donde se entrega el alta al paciente",
            "La guardia que pasa al paciente al consultorio"
          ],
          correctIndex: 3,
          explanation:
            "La guardia que pasa al paciente al consultorio es la conexión que hace funcionar la atención. El horario o la cantidad de camas son partes o reglas, no la conexión que las une.",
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
            { options: ["Componentes", "Montones", "Vínculos"], correctIndex: 0 },
            { options: ["Separan", "Unen", "Comparan"], correctIndex: 1 },
            { options: ["Objetivo", "Origen", "Orden"], correctIndex: 2 }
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
