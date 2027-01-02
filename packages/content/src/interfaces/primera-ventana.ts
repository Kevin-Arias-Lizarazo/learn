import type { Topic } from "@learn/shared";

/** What any program with a window needs, apart from opening it. */
const WINDOW = ["importar-modulo", "pieza-ventana", "agregar-pieza", "asignacion", "instancia", "mensaje"];

/** Tu primera ventana */
export const ventanaPrimera: Topic = {
  id: "int-primera-ventana",
  title: "Tu primera ventana",
  description: "Importar, crear piezas, agregarlas y abrir.",
  lessons: [
    {
      id: "int-primera-ventana-1",
      title: "Un diploma al que llegó tarde",
      summary: "Una ventana se arma con piezas que se crean y se agregan.",
      cards: [
        {
          title: "Una caja de piezas",
          text: "Tus programas escribían renglones. Ahora van a tener ventanas. IMPORTAR pantalla trae una caja de piezas ya hechas: textos, dibujos, botones. Va arriba de todo, y sin esa línea ninguna de esas piezas existe.",
          teaches: ["importar-modulo"]
        },
        {
          title: "Crear y agregar",
          text: "NUEVO crea cada pieza, como a cualquier objeto. pantalla.Ventana es la ventana y pantalla.Texto, algo escrito. Con agregar la pieza entra en la ventana. La que agregás primero queda arriba, y la siguiente, debajo.",
          teaches: ["pieza-ventana", "agregar-pieza"]
        },
        {
          title: "El diploma",
          text: "No lo corras todavía. Leelo y decí en voz alta qué se va a ver, y en qué orden. Después correlo y fijate cuánto le pegaste.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Diploma")',
              'medalla <- NUEVO pantalla.Dibujo("🏅")',
              'premio <- NUEVO pantalla.Texto("Al que llegó tarde")',
              'excusa <- NUEVO pantalla.Texto("Dice que había tráfico")',
              "ventana.agregar(medalla)",
              "ventana.agregar(premio)",
              "ventana.agregar(excusa)",
              "ventana.abrir()"
            ],
            hint: "¿Qué queda arriba de todo? ¿Dónde aparece la palabra Diploma?"
          },
          teaches: ["pieza-ventana", "agregar-pieza"]
        },
        {
          title: "Cada texto en su lugar",
          text: "El texto que le das a la ventana es su título. El que le das a una pieza es lo que dice esa pieza. El diploma tiene un título y tres piezas.",
          teaches: ["pieza-ventana"]
        }
      ],
      soundscape: "machine",
      difficulty: 401,
      exercises: [
        {
          kind: "predict_output",
          id: "int-primera-ventana-1-e1",
          prompt: "Mirá el orden de cada línea. ¿Qué texto se ve más arriba, adentro de la ventana?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Carnicería")',
            'chiste <- NUEVO pantalla.Texto("Hoy no hay fiado")',
            'turno <- NUEVO pantalla.Texto("Va el número 8")',
            "ventana.agregar(turno)",
            "ventana.agregar(chiste)",
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Va el número 8"],
          explanation: "El lugar lo decide el orden en que se agregan, y turno entró primero. El error típico es mirar cuál se creó antes.",
          concept: "agregar-pieza",
          requires: WINDOW
        },
        {
          kind: "mc",
          id: "int-primera-ventana-1-e2",
          prompt: "¿Para qué sirve la línea IMPORTAR pantalla?",
          options: [
            "Muestra una ventana vacía",
            "Trae las piezas para armar ventanas",
            "Agranda la pantalla del aparato",
            "Guarda la ventana para después"
          ],
          correctIndex: 1,
          explanation: "Trae la caja de piezas, y después hay que usarlas. El error típico es creer que esa línea ya muestra algo.",
          concept: "importar-modulo",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "int-primera-ventana-1-e3",
          prompt: "Completá para crear el texto de este cartel:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Kiosco")',
            'aviso <- NUEVO ___("Cerrado por siesta")',
            "ventana.agregar(aviso)",
            "ventana.abrir()"
          ],
          blanks: [{ options: ["Texto", "pantalla", "pantalla.Texto"], correctIndex: 2 }],
          explanation: "Va el nombre de la caja, un punto y la pieza. El error típico es escribir Texto solo, sin decir de qué caja sale.",
          concept: "pieza-ventana",
          requires: WINDOW
        },
        {
          kind: "mc",
          id: "int-primera-ventana-1-e4",
          prompt: 'En fiesta <- NUEVO pantalla.Ventana("Cumple de Rocco"), ¿dónde se ve "Cumple de Rocco"?',
          options: [
            "En el título de la ventana",
            "En un botón de la ventana",
            "En la primera pieza de adentro",
            "En la lista de lo que se escribió"
          ],
          correctIndex: 0,
          explanation: "El texto que recibe una Ventana es su título. El error típico es buscarlo adentro, donde van las piezas.",
          concept: "pieza-ventana",
          requires: ["mensaje", "asignacion", "instancia"]
        }
      ]
    },
    {
      id: "int-primera-ventana-2",
      title: "Armar no es mostrar",
      summary: "Una ventana armada no se ve hasta que se abre.",
      cards: [
        {
          title: "El diploma, sin una línea",
          text: "Es el diploma de antes, pero le falta la última línea. Las piezas están creadas y agregadas. ¿Qué creés que se va a ver? Decidilo y correlo.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Diploma")',
              'medalla <- NUEVO pantalla.Dibujo("🏅")',
              'premio <- NUEVO pantalla.Texto("Al que llegó tarde")',
              "ventana.agregar(medalla)",
              "ventana.agregar(premio)"
            ],
            hint: "Está todo armado. ¿Alcanza?",
            fails: "window-not-opened"
          },
          teaches: ["abrir-ventana"]
        },
        {
          title: "Armar no es mostrar",
          text: "La ventana se armó en secreto y el programa terminó. Por eso el error dice que \"nunca se abrió\". Crear y agregar preparan; ventana.abrir() muestra. Es como decorar una torta y dejarla en la heladera.",
          teaches: ["abrir-ventana"]
        },
        {
          title: "El programa termina, la ventana no",
          text: "Mirá qué pasa después de abrir. El programa llega a su última línea y la ventana sigue ahí, tranquila, sin hacer nada.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Torta")',
              'torta <- NUEVO pantalla.Dibujo("🎂")',
              "ventana.agregar(torta)",
              "ventana.abrir()",
              'ESCRIBIR "Yo ya terminé. La torta queda."'
            ],
            hint: "¿Se cierra la ventana cuando aparece el renglón?"
          },
          teaches: ["abrir-ventana"]
        },
        {
          title: "Una acción, con paréntesis",
          text: "abrir es algo que la ventana hace, así que lleva paréntesis aunque estén vacíos. Conviene al final: así la ventana aparece con todo puesto.",
          teaches: ["abrir-ventana"]
        }
      ],
      soundscape: "machine",
      difficulty: 402,
      exercises: [
        {
          kind: "mc",
          id: "int-primera-ventana-2-e1",
          prompt: 'La ventana cartel tiene dos piezas agregadas, y el error dice "esta ventana nunca se abrió". ¿Qué línea falta?',
          options: ["pantalla.abrir()", "abrir.cartel()", "cartel.agregar()", "cartel.abrir()"],
          correctIndex: 3,
          explanation: "Se le pide a la ventana, que acá se llama cartel. El error típico es pedírselo a pantalla, que es la caja de piezas.",
          concept: "abrir-ventana",
          requires: ["mensaje", "importar-modulo"]
        },
        {
          kind: "fill_blank",
          id: "int-primera-ventana-2-e2",
          prompt: "Completá la última línea para que se vea el pingüino:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'heladera <- NUEVO pantalla.Ventana("Heladera")',
            'pinguino <- NUEVO pantalla.Dibujo("🐧")',
            "heladera.agregar(pinguino)",
            "heladera.___"
          ],
          blanks: [{ options: ["abrir()", "abrir", "agregar()"], correctIndex: 0 }],
          explanation: "abrir es una acción y lleva paréntesis. El error típico es olvidarlos porque no hay nada para poner adentro.",
          concept: "abrir-ventana",
          requires: WINDOW
        },
        {
          kind: "mc",
          id: "int-primera-ventana-2-e3",
          prompt: "Un programa abre su ventana en la última línea y llega al final. ¿Qué pasa con la ventana?",
          options: [
            "Se cierra junto con el programa",
            "Aparece y se va enseguida",
            "Sigue abierta, sin hacer nada",
            "Se cierra si nadie la toca"
          ],
          correctIndex: 2,
          explanation: "Las líneas se terminaron, pero la ventana queda. El error típico es creer que todo desaparece con la última línea.",
          concept: "abrir-ventana",
          requires: []
        }
      ]
    },
    {
      id: "int-primera-ventana-3",
      title: "La pieza que no aparece",
      summary: "Una pieza creada y no agregada existe, pero no se ve.",
      cards: [
        {
          title: "Falta alguien",
          text: "Este programa crea tres piezas y no da ningún error. Correlo y contá cuántas se ven. ¿Dónde quedó la otra?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Foto familiar")',
              'abuela <- NUEVO pantalla.Dibujo("👵")',
              'perro <- NUEVO pantalla.Dibujo("🐶")',
              'tio <- NUEVO pantalla.Texto("El tío, que sacó la foto")',
              "ventana.agregar(abuela)",
              "ventana.agregar(perro)",
              "ventana.abrir()"
            ],
            hint: "Buscá al tío línea por línea."
          },
          teaches: ["pieza-sin-agregar"]
        },
        {
          title: "Existe, pero afuera",
          text: "El tío se creó, y nadie lo agregó. Es un objeto como cualquier otro, con su texto y todo. Pero una pieza se ve solo si está adentro de una ventana abierta.",
          teaches: ["pieza-sin-agregar"]
        },
        {
          title: "La prueba",
          text: "Acá tampoco se agrega. Igual, el programa puede leer su texto y escribirlo: la pieza está guardada en su variable, esperando que la inviten.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Foto sin el tío")',
              'tio <- NUEVO pantalla.Texto("Acá estoy")',
              "ESCRIBIR tio.texto",
              "ventana.abrir()"
            ],
            hint: "La ventana sale vacía. ¿Y el renglón?"
          },
          teaches: ["pieza-sin-agregar"]
        },
        {
          title: "Por qué no hay error",
          text: "Crear sin agregar está permitido: capaz la querés poner más tarde. Entonces nadie te avisa. Si en la ventana falta algo, lo primero es contar los agregar.",
          teaches: ["pieza-sin-agregar"]
        }
      ],
      soundscape: "memory",
      difficulty: 403,
      exercises: [
        {
          kind: "predict_output",
          id: "int-primera-ventana-3-e1",
          prompt: "¿Cuántas piezas se ven adentro de esta ventana? Respondé con un número.",
          code: [
            "IMPORTAR pantalla",
            'bondi <- NUEVO pantalla.Ventana("Colectivo 60")',
            'chofer <- NUEVO pantalla.Dibujo("🧔")',
            'señora <- NUEVO pantalla.Dibujo("👵")',
            'loro <- NUEVO pantalla.Dibujo("🦜")',
            'cartel <- NUEVO pantalla.Texto("Al fondo hay lugar")',
            "bondi.agregar(chofer)",
            "bondi.agregar(loro)",
            "bondi.agregar(cartel)",
            "bondi.abrir()"
          ],
          acceptedOutputs: ["3"],
          explanation: "Se crearon cuatro y se agregaron tres: la señora perdió el colectivo. El error típico es contar las líneas con NUEVO.",
          concept: "pieza-sin-agregar",
          requires: [...WINDOW, "abrir-ventana"]
        },
        {
          kind: "mc",
          id: "int-primera-ventana-3-e2",
          prompt: "Creaste el botón salir. La ventana se abre sin errores, pero el botón no está. ¿Qué revisás primero?",
          options: [
            "Que el botón tenga un color",
            "Que la ventana lo haya agregado",
            "Que se haya importado pantalla",
            "Que la ventana tenga un título"
          ],
          correctIndex: 1,
          explanation: "Una pieza sin agregar no se ve y tampoco da error. El error típico es sospechar de IMPORTAR, que si faltara no dejaría abrir nada.",
          concept: "pieza-sin-agregar",
          requires: ["agregar-pieza", "importar-modulo"]
        },
        {
          kind: "fill_blank",
          id: "int-primera-ventana-3-e3",
          prompt: "Completá para que el fantasma se vea:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'casa <- NUEVO pantalla.Ventana("Casa embrujada")',
            'fantasma <- NUEVO pantalla.Dibujo("👻")',
            "casa.agregar(___)",
            "casa.abrir()"
          ],
          blanks: [{ options: ['"fantasma"', "pantalla.Dibujo", "fantasma"], correctIndex: 2 }],
          explanation: "Se agrega la pieza que está guardada en la variable, sin comillas. El error típico es ponerlas: así llega un texto y no una pieza.",
          concept: "agregar-pieza",
          requires: [...WINDOW, "abrir-ventana"]
        }
      ]
    },
    {
      id: "int-primera-ventana-4",
      title: "Genio durmiendo",
      summary: "El texto y el color se cambian con un punto o se dan juntos en un JSON.",
      cards: [
        {
          title: "Cambiar una pieza",
          text: "Una pieza tiene atributos, como cualquier objeto. Con el punto les das otro valor, y la ventana muestra el último. ¿Qué va a decir este cartel, y de qué color?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Mi puerta")',
              'cartel <- NUEVO pantalla.Texto("Genio trabajando")',
              "ventana.agregar(cartel)",
              'cartel.texto <- "Genio durmiendo"',
              'cartel.color <- "violeta"',
              "ventana.abrir()"
            ],
            hint: "Después de correrlo, buscá la línea que ganó."
          },
          teaches: ["cambiar-pieza"]
        },
        {
          title: "Todo junto, entre llaves",
          text: "También podés decirlo al crearla. Lo que va entre llaves se llama JSON: datos con nombre. Cada nombre va entre comillas, después dos puntos y su valor. Entre un dato y otro, una coma.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Mi puerta")',
              'cartel <- NUEVO pantalla.Texto({ "texto": "Genio durmiendo", "color": "violeta" })',
              "ventana.agregar(cartel)",
              "ventana.abrir()"
            ],
            hint: "Se ve igual que el de antes, con dos líneas menos."
          },
          teaches: ["json"]
        },
        {
          title: "Un JSON es solo información",
          text: "Es un papelito con datos: textos, números, listas. Nunca lleva funciones ni objetos. Se lee con un punto. Para armarlo de a poco está el MAPA, y mapa.obtener_json() te lo da como JSON.",
          code: [
            "INICIO",
            '  papelito <- { "texto": "Genio durmiendo", "color": "violeta" }',
            "  ESCRIBIR papelito.color",
            "FIN"
          ],
          output: ["violeta"],
          teaches: ["json"]
        },
        {
          title: "Los colores que hay",
          text: "rojo, naranja, amarillo, verde, celeste, azul, violeta, rosa, marrón, gris, negro y blanco. Van entre comillas. Si inventás otro, como fucsia, el error te muestra esta misma lista.",
          teaches: ["cambiar-pieza"]
        }
      ],
      soundscape: "terminal",
      difficulty: 404,
      exercises: [
        {
          kind: "predict_output",
          id: "int-primera-ventana-4-e1",
          prompt: "¿Qué dice el cartel cuando se abre la ventana?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Baño")',
            'cartel <- NUEVO pantalla.Texto({ "texto": "Libre", "color": "verde" })',
            "ventana.agregar(cartel)",
            'cartel.texto <- "Ocupado"',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Ocupado"],
          explanation: "El JSON da el primer valor y la línea con el punto lo cambia. El error típico es quedarse con lo que decía al crearlo.",
          concept: "cambiar-pieza",
          requires: [...WINDOW, "abrir-ventana", "json"]
        },
        {
          kind: "mc",
          id: "int-primera-ventana-4-e2",
          prompt: "¿Cuál de estos JSON está bien escrito?",
          options: [
            '{ texto: "Hola", color: "rojo" }',
            '{ "texto" <- "Hola", "color" <- "rojo" }',
            '{ "texto": "Hola", "color": "rojo" }',
            '{ "texto": "Hola" "color": "rojo" }'
          ],
          correctIndex: 2,
          explanation: "Van comillas en los nombres, dos puntos antes del valor y una coma entre datos. El error típico es dejar los nombres sin comillas.",
          concept: "json",
          requires: ["asignacion"]
        },
        {
          kind: "fill_blank",
          id: "int-primera-ventana-4-e3",
          prompt: "Completá para que la rana sea verde y siga diciendo Croac:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'charco <- NUEVO pantalla.Ventana("Charco")',
            'rana <- NUEVO pantalla.Texto("Croac")',
            "charco.agregar(rana)",
            '___ <- "verde"',
            "charco.abrir()"
          ],
          blanks: [{ options: ["rana.texto", "rana.color", "rana"], correctIndex: 1 }],
          explanation: "Se cambia el atributo color de esa pieza. El error típico es guardar el color en rana, que deja la pieza como estaba y pisa la variable.",
          concept: "cambiar-pieza",
          requires: [...WINDOW, "abrir-ventana"]
        },
        {
          kind: "write_code",
          id: "int-primera-ventana-4-e4",
          prompt: 'Cambiá este programa para que cartel diga "Genio durmiendo" y sea de color violeta.',
          starter: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Mi puerta")',
            'cartel <- NUEVO pantalla.Texto("Genio trabajando")',
            "ventana.agregar(cartel)",
            "ventana.abrir()"
          ],
          scenes: [{ steps: [{ see: { cartel: { text: "Genio durmiendo", color: "violeta" } } }] }],
          solution: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Mi puerta")',
            'cartel <- NUEVO pantalla.Texto({ "texto": "Genio durmiendo", "color": "violeta" })',
            "ventana.agregar(cartel)",
            "ventana.abrir()"
          ],
          explanation: "Sirve el JSON al crearlo, y también cambiar cartel.texto y cartel.color después. El error típico es escribir el color sin comillas, como si fuera una variable.",
          concept: "cambiar-pieza",
          requires: [...WINDOW, "abrir-ventana", "json"]
        }
      ]
    },
    {
      id: "int-primera-ventana-5",
      title: "El cartel de tu puerta",
      summary: "Importar, crear, agregar y abrir: siempre los mismos cuatro pasos.",
      cards: [
        {
          title: "Primero, sin computadora",
          text: "Antes de escribir, decidí tres cosas: qué título lleva, qué piezas tiene y en qué orden van. Dibujarlo en una servilleta vale.",
          teaches: ["armar-ventana"]
        },
        {
          title: "Cuatro pasos",
          text: "Importar, crear, agregar y abrir. Acá están los cuatro en un cartel para la heladera. Buscá dónde empieza cada uno.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'heladera <- NUEVO pantalla.Ventana("Heladera")',
              'milanesa <- NUEVO pantalla.Texto("Esta milanesa tiene dueño")',
              'amenaza <- NUEVO pantalla.Texto({ "texto": "Las conté", "color": "naranja" })',
              "heladera.agregar(milanesa)",
              "heladera.agregar(amenaza)",
              "heladera.abrir()"
            ],
            hint: "¿Qué línea tocarías para que la amenaza quede primera?"
          },
          teaches: ["armar-ventana"]
        },
        {
          title: "Si algo no se ve",
          text: "Si no se ve nada, falta abrir. Si falta una sola pieza, falta agregarla. Si están todas en otro orden, cambiá de lugar los agregar. Los tres se arreglan con una línea.",
          teaches: ["armar-ventana"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 405,
      exercises: [
        {
          kind: "mc",
          id: "int-primera-ventana-5-e1",
          prompt: "En tu ventana están todas las piezas, pero la firma sale arriba y la querés última. ¿Qué cambiás?",
          options: [
            "Crear la firma después que las demás",
            "Abrir la ventana antes de la firma",
            "Darle a la firma un texto más largo",
            "Agregar la firma después que las demás"
          ],
          correctIndex: 3,
          explanation: "El lugar sale del orden de los agregar. El error típico es mover la línea que crea la pieza, que no cambia nada de lo que se ve.",
          concept: "armar-ventana",
          requires: ["agregar-pieza"]
        },
        {
          kind: "fill_blank",
          id: "int-primera-ventana-5-e2",
          prompt: "Completá para que se vean la pregunta arriba y la respuesta abajo:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'puerta <- NUEVO pantalla.Ventana("Toc toc")',
            'respuesta <- NUEVO pantalla.Texto("El delivery, abrí")',
            'pregunta <- NUEVO pantalla.Texto("¿Quién es?")',
            "puerta.agregar(___)",
            "puerta.agregar(___)",
            "puerta.abrir()"
          ],
          blanks: [
            { options: ["puerta", "pregunta", "respuesta"], correctIndex: 1 },
            { options: ["respuesta", "pregunta", "puerta"], correctIndex: 0 }
          ],
          explanation: "La primera que se agrega queda arriba. El error típico es seguir el orden en que se crearon.",
          concept: "armar-ventana",
          requires: [...WINDOW, "abrir-ventana"]
        },
        {
          kind: "write_code",
          id: "int-primera-ventana-5-e3",
          prompt: 'Hacé el cartel de tu puerta. La ventana se llama "Mi pieza" y tiene dos textos. El de la variable aviso dice "Golpeá antes de entrar", y el de la variable regla dice "El gato puede pasar", en rojo.',
          scenes: [
            {
              steps: [
                { see: { "@window": { title: "Mi pieza" }, aviso: { text: "Golpeá antes de entrar" } } },
                { see: { regla: { text: "El gato puede pasar", color: "rojo" } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Mi pieza")',
            'aviso <- NUEVO pantalla.Texto("Golpeá antes de entrar")',
            'regla <- NUEVO pantalla.Texto({ "texto": "El gato puede pasar", "color": "rojo" })',
            "ventana.agregar(aviso)",
            "ventana.agregar(regla)",
            "ventana.abrir()"
          ],
          explanation: "Importar, crear, agregar y abrir, con una línea de agregar por cada pieza. El error típico es crear las dos y agregar una sola.",
          concept: "armar-ventana",
          requires: [...WINDOW, "abrir-ventana", "cambiar-pieza", "json"]
        }
      ]
    }
  ]
};
