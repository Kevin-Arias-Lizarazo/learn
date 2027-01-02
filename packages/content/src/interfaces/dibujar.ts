import type { Topic } from "@learn/shared";

/** What any program needs when someone draws on a Lienzo. */
const DRAWS = [
  "importar-modulo",
  "pieza-ventana",
  "agregar-pieza",
  "abrir-ventana",
  "asignacion",
  "instancia",
  "mensaje",
  "funcion",
  "fin-funcion",
  "estructura-algoritmo",
  "registrar-funcion",
  "recibir-evento",
  "usa",
  "lienzo",
  "evento-arrastrar"
];

/** The same, saving each event in a list. */
const SAVES = [...DRAWS, "listas", "agregar-dato", "longitud-lista", "guardar-eventos"];

/** Dibujar con el dedo */
export const dibujarConElDedo: Topic = {
  id: "int-dibujar",
  title: "Dibujar con el dedo",
  description: "Una hoja que dibuja, recuerda lo que hiciste y lo repite.",
  lessons: [
    {
      id: "int-dibujar-1",
      title: "Puntos sueltos",
      summary: "Un Lienzo es una hoja, y \"arrastrar\" avisa por dónde pasa el dedo.",
      cards: [
        {
          title: "Una hoja para el dedo",
          text: "Este programa deja un punto por cada evento \"arrastrar\". Si al mover el dedo llegan tres eventos, ¿qué queda en la hoja? Decidilo y probá, despacio y rápido.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Mi hoja")',
              'hoja <- NUEVO pantalla.Lienzo("Hoja")',
              "ventana.agregar(hoja)",
              "FUNCION pintar(evento) USA hoja",
              '  hoja.punto(evento.x, evento.y, "rojo")',
              "FIN FUNCION",
              'hoja.cuando("arrastrar", pintar)',
              "ventana.abrir()"
            ],
            hint: "Con mouse, mové sin soltar el botón."
          },
          teaches: ["lienzo", "evento-arrastrar"]
        },
        {
          title: "El Lienzo",
          text: "Un Lienzo es una pieza para dibujar. punto(x, y, color) deja un punto, y lo que ya estaba no se borra. En un Lienzo, x e y se cuentan desde su propia esquina, no desde la ventana.",
          teaches: ["lienzo"]
        },
        {
          title: "Un gesto, muchos eventos",
          text: "\"arrastrar\" pasa mientras movés el dedo apoyado, y cada evento trae un lugar: pieza, x e y. Un solo gesto trae muchos. Si vas rápido, llegan pocos para tanto camino, y los puntos quedan separados.",
          teaches: ["evento-arrastrar"]
        }
      ],
      soundscape: "orbit",
      difficulty: 446,
      exercises: [
        {
          kind: "predict_output",
          id: "int-dibujar-1-e1",
          prompt: "Alguien apoya el dedo en la hoja y lo mueve sin levantarlo. En ese gesto llegan cuatro eventos \"arrastrar\". ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Contador de pecas")',
            'aviso <- NUEVO pantalla.Texto("Pecas: 0")',
            'hoja <- NUEVO pantalla.Lienzo("Cara")',
            "ventana.agregar(aviso)",
            "ventana.agregar(hoja)",
            "pecas <- 0",
            "FUNCION pintar(evento) USA hoja, aviso, pecas",
            '  hoja.punto(evento.x, evento.y, "marrón")',
            "  pecas <- pecas + 1",
            '  aviso.texto <- "Pecas: " + pecas',
            "FIN FUNCION",
            'hoja.cuando("arrastrar", pintar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Pecas: 4"],
          explanation: "La función corre una vez por evento, y llegaron cuatro. El error típico es contar un solo evento porque el gesto fue uno.",
          concept: "evento-arrastrar",
          requires: [...DRAWS, "cambiar-pieza", "evento-datos", "evento-posicion", "expresiones-aritmeticas"]
        },
        {
          kind: "fill_blank",
          id: "int-dibujar-1-e2",
          prompt: "Completá para que el punto quede justo donde está el dedo:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Hormigas")',
            'hoja <- NUEVO pantalla.Lienzo("Hoja")',
            "ventana.agregar(hoja)",
            "FUNCION pintar(evento) USA hoja",
            '  hoja.punto(___, "negro")',
            "FIN FUNCION",
            'hoja.cuando("arrastrar", pintar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["hoja.x, hoja.y", "evento.x, evento.y", "evento.y, evento.x"], correctIndex: 1 }],
          explanation: "El lugar del dedo lo trae el evento, primero x y después y. El error típico es usar hoja.x, que dice dónde está la hoja en la ventana.",
          concept: "lienzo",
          requires: [...DRAWS, "evento-datos", "evento-posicion"]
        },
        {
          kind: "mc",
          id: "int-dibujar-1-e3",
          prompt: "Un Lienzo está a 200 del borde izquierdo de la ventana. Alguien arrastra el dedo por el borde izquierdo del Lienzo. ¿Qué x trae el evento?",
          options: [
            "200, contada desde la ventana",
            "100, la mitad del camino",
            "La de la pieza anterior",
            "0, contada desde el Lienzo"
          ],
          correctIndex: 3,
          explanation: "En un Lienzo los lugares se cuentan desde su propia esquina. El error típico es sumarle la distancia a la ventana.",
          concept: "lienzo",
          requires: ["evento-arrastrar", "evento-posicion"]
        },
        {
          kind: "mc",
          id: "int-dibujar-1-e4",
          prompt: "Un programa deja un punto por cada evento \"arrastrar\". Al mover el dedo muy rápido, los puntos quedan separados. ¿Por qué?",
          options: [
            "Llegan pocos eventos para tanto camino",
            "La hoja borra puntos para hacer lugar",
            "El programa saltea un evento de cada dos",
            "Los puntos rápidos salen más chicos"
          ],
          correctIndex: 0,
          explanation: "Entre un evento y el siguiente el dedo ya avanzó un montón. El error típico es creer que llega un evento por cada lugar que pisa el dedo.",
          concept: "evento-arrastrar",
          requires: ["lienzo"]
        }
      ]
    },
    {
      id: "int-dibujar-2",
      title: "Dos rayas que se pegan",
      summary: "Para unir puntos hay que guardar el evento de antes, también al apoyar.",
      cards: [
        {
          title: "Dos rayas que se pegan",
          text: "linea(x1, y1, x2, y2, color) une dos lugares. Este programa une cada evento con el anterior. Dibujá una raya, levantá el dedo y dibujá otra lejos. ¿Qué apareció de más?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Rayas pegadas")',
              'hoja <- NUEVO pantalla.Lienzo("Hoja")',
              "ventana.agregar(hoja)",
              'ultimo <- { "x": 0, "y": 0 }',
              "FUNCION trazar(evento) USA hoja, ultimo",
              '  hoja.linea(ultimo.x, ultimo.y, evento.x, evento.y, "azul")',
              "  ultimo <- evento",
              "FIN FUNCION",
              'hoja.cuando("arrastrar", trazar)',
              "ventana.abrir()"
            ],
            hint: "Mirá también de dónde sale la primera raya."
          },
          teaches: ["linea-lienzo"]
        },
        {
          title: "Nadie avisó que levantaste",
          text: "El programa no se enteró de que empezabas otra raya. ultimo seguía en el final de la primera, y desde ahí siguió. La primera salió de la esquina, porque ultimo empezaba en 0 y 0.",
          teaches: ["linea-lienzo"]
        },
        {
          title: "Guardar dónde apoyaste",
          text: "En un Lienzo, \"tocar\" pasa apenas apoyás el dedo. Ahí guardamos el lugar, sin dibujar nada. Después, cada línea sale del último lugar guardado.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Rayas sueltas")',
              'hoja <- NUEVO pantalla.Lienzo("Hoja")',
              "ventana.agregar(hoja)",
              'ultimo <- { "x": 0, "y": 0 }',
              "FUNCION apoyar(evento) USA ultimo",
              "  ultimo <- evento",
              "FIN FUNCION",
              "FUNCION trazar(evento) USA hoja, ultimo",
              '  hoja.linea(ultimo.x, ultimo.y, evento.x, evento.y, "azul")',
              "  ultimo <- evento",
              "FIN FUNCION",
              'hoja.cuando("tocar", apoyar)',
              'hoja.cuando("arrastrar", trazar)',
              "ventana.abrir()"
            ],
            hint: "Dibujá las mismas dos rayas que antes."
          },
          teaches: ["evento-anterior"]
        },
        {
          title: "El de antes también es un dato",
          text: "Un evento llega, corre tu función y se va. Si lo vas a necesitar en el próximo, guardalo afuera, con USA. Como es un JSON, se guarda entero: ultimo <- evento.",
          teaches: ["evento-anterior"]
        }
      ],
      soundscape: "memory",
      difficulty: 447,
      exercises: [
        {
          kind: "order_steps",
          id: "int-dibujar-2-e1",
          prompt: "Un programa dibuja líneas siguiendo el dedo. Ordená lo que pasa desde que el dedo llega a la hoja:",
          steps: [
            "El dedo se apoya en la hoja",
            "Se guarda el lugar donde se apoyó",
            "El dedo se mueve un poco",
            "Se dibuja una línea desde el lugar guardado",
            "El lugar nuevo queda guardado para la próxima"
          ],
          explanation: "La línea usa el lugar viejo, así que el nuevo se guarda después de dibujar. El error típico es guardarlo antes: la línea iría de un lugar a sí mismo.",
          concept: "evento-anterior",
          requires: ["linea-lienzo", "evento-arrastrar"]
        },
        {
          kind: "predict_output",
          id: "int-dibujar-2-e2",
          prompt: "Alguien apoya el dedo en x 10. Después llegan dos eventos \"arrastrar\": uno en x 40 y otro en x 70. ¿Qué dice aviso al final?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Regla")',
            'aviso <- NUEVO pantalla.Texto("Nada")',
            'hoja <- NUEVO pantalla.Lienzo("Hoja")',
            "ventana.agregar(aviso)",
            "ventana.agregar(hoja)",
            'ultimo <- { "x": 0, "y": 0 }',
            "FUNCION apoyar(evento) USA ultimo",
            "  ultimo <- evento",
            "FIN FUNCION",
            "FUNCION medir(evento) USA aviso, ultimo",
            '  aviso.texto <- "De " + ultimo.x + " a " + evento.x',
            "  ultimo <- evento",
            "FIN FUNCION",
            'hoja.cuando("tocar", apoyar)',
            'hoja.cuando("arrastrar", medir)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["De 40 a 70"],
          explanation: "El segundo \"arrastrar\" encuentra guardado el primero, el de x 40. El error típico es responder \"De 10 a 70\", como si se guardara solo al apoyar.",
          concept: "evento-anterior",
          requires: [...DRAWS, "cambiar-pieza", "json", "evento-datos", "evento-posicion", "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-dibujar-2-e3",
          prompt: "Un programa une con líneas los eventos \"arrastrar\". Al empezar una segunda raya, aparece una línea que la une con la primera. ¿Cómo se arregla?",
          options: [
            "Borrar la hoja al terminar cada raya",
            "Usar otro color para cada raya",
            "Guardar el lugar cuando el dedo se apoya",
            "Dibujar puntos además de las líneas"
          ],
          correctIndex: 2,
          explanation: "Al apoyar hay un comienzo nuevo, y el programa tiene que enterarse. El error típico es borrar la hoja: se va la línea de más, y también la primera raya.",
          concept: "evento-anterior",
          requires: ["linea-lienzo", "evento-arrastrar"]
        },
        {
          kind: "fill_blank",
          id: "int-dibujar-2-e4",
          prompt: "Completá para que cada línea empiece donde terminó la anterior:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Caracol")',
            'hoja <- NUEVO pantalla.Lienzo("Hoja")',
            "ventana.agregar(hoja)",
            'ultimo <- { "x": 0, "y": 0 }',
            "FUNCION apoyar(evento) USA ultimo",
            "  ultimo <- evento",
            "FIN FUNCION",
            "FUNCION trazar(evento) USA hoja, ultimo",
            '  hoja.linea(ultimo.x, ultimo.y, evento.x, evento.y, "verde")',
            "  ultimo <- ___",
            "FIN FUNCION",
            'hoja.cuando("tocar", apoyar)',
            'hoja.cuando("arrastrar", trazar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["evento", "evento.x", "ultimo"], correctIndex: 0 }],
          explanation: "Se guarda el evento entero, porque después hacen falta su x y su y. El error típico es guardar solo evento.x, un número que no tiene y.",
          concept: "evento-anterior",
          requires: [...DRAWS, "linea-lienzo", "json", "evento-datos", "evento-posicion"]
        }
      ]
    },
    {
      id: "int-dibujar-3",
      title: "Lo que pasó se repite",
      summary: "Una lista de eventos guarda lo que hiciste, y se puede volver a dibujar.",
      cards: [
        {
          title: "Un dibujo que se repite",
          text: "Dibujá una cara y tocá \"Repetir\". Van a aparecer puntos que nadie dibujó. ¿De dónde los saca el programa?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Hoja con memoria")',
              'hoja <- NUEVO pantalla.Lienzo("Hoja")',
              'repetir <- NUEVO pantalla.Boton("Repetir")',
              "ventana.agregar(hoja)",
              "ventana.agregar(repetir)",
              "guardados <- []",
              "FUNCION pintar(evento) USA hoja, guardados",
              '  hoja.punto(evento.x, evento.y, "verde")',
              "  AGREGAR(guardados, evento)",
              "FIN FUNCION",
              "FUNCION copiar(evento) USA hoja, guardados",
              "  PARA i <- 1 HASTA LONGITUD(guardados) HACER",
              "    viejo <- guardados[i]",
              '    hoja.punto(viejo.x + 30, viejo.y + 30, "naranja")',
              "  FIN PARA",
              "FIN FUNCION",
              'hoja.cuando("arrastrar", pintar)',
              'repetir.cuando("tocar", copiar)',
              "ventana.abrir()"
            ],
            hint: "Cambiá los 30 y volvé a probar."
          },
          teaches: ["guardar-eventos"]
        },
        {
          title: "Una lista de lo que pasó",
          text: "Cada evento es un JSON, y un JSON entra en una lista. guardados tiene todo lo que hiciste, en orden. Para repetirlo, se recorre la lista y se dibuja de nuevo.",
          teaches: ["guardar-eventos"]
        },
        {
          title: "La copia, corrida",
          text: "Repetir no mueve tu dedo: usa los datos, y por eso puede cambiarlos. Con 30 más en x y 30 más en y, la copia sale más a la derecha y más abajo.",
          teaches: ["guardar-eventos"]
        },
        {
          title: "Para qué sirve",
          text: "Mirar de nuevo una partida, deshacer lo último, repetir un error para encontrarlo. Detrás de todo eso suele haber una lista con lo que fue pasando.",
          teaches: ["guardar-eventos"]
        }
      ],
      soundscape: "memory",
      difficulty: 448,
      exercises: [
        {
          kind: "predict_output",
          id: "int-dibujar-3-e1",
          prompt: "Llegan dos eventos \"arrastrar\", alguien toca repetir, llega otro \"arrastrar\" y alguien toca repetir otra vez. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Eco")',
            'aviso <- NUEVO pantalla.Texto("Nada")',
            'hoja <- NUEVO pantalla.Lienzo("Hoja")',
            'repetir <- NUEVO pantalla.Boton("Repetir")',
            "ventana.agregar(aviso)",
            "ventana.agregar(hoja)",
            "ventana.agregar(repetir)",
            "guardados <- []",
            "FUNCION guardar(evento) USA guardados",
            "  AGREGAR(guardados, evento)",
            "FIN FUNCION",
            "FUNCION contar(evento) USA aviso, guardados",
            '  aviso.texto <- "Repito " + LONGITUD(guardados)',
            "FIN FUNCION",
            'hoja.cuando("arrastrar", guardar)',
            'repetir.cuando("tocar", contar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Repito 3"],
          explanation: "La lista conserva los dos primeros y suma el tercero. El error típico es creer que se vacía al repetir y responder \"Repito 1\".",
          concept: "guardar-eventos",
          requires: [...SAVES, "cambiar-pieza", "expresiones-aritmeticas"]
        },
        {
          kind: "fill_blank",
          id: "int-dibujar-3-e2",
          prompt: "Completá para guardar lo necesario y que repetir pueda dibujar todo otra vez, más abajo:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Fotocopia")',
            'hoja <- NUEVO pantalla.Lienzo("Hoja")',
            'repetir <- NUEVO pantalla.Boton("Repetir")',
            "ventana.agregar(hoja)",
            "ventana.agregar(repetir)",
            "guardados <- []",
            "FUNCION pintar(evento) USA hoja, guardados",
            '  hoja.punto(evento.x, evento.y, "azul")',
            "  AGREGAR(guardados, ___)",
            "FIN FUNCION",
            "FUNCION copiar(evento) USA hoja, guardados",
            "  PARA i <- 1 HASTA LONGITUD(guardados) HACER",
            "    viejo <- guardados[i]",
            '    hoja.punto(viejo.x, viejo.y + 50, "gris")',
            "  FIN PARA",
            "FIN FUNCION",
            'hoja.cuando("arrastrar", pintar)',
            'repetir.cuando("tocar", copiar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["evento.x", "hoja", "evento"], correctIndex: 2 }],
          explanation: "copiar le pide x e y a cada guardado, y el evento entero trae las dos. El error típico es guardar solo evento.x, que no alcanza para saber el lugar.",
          concept: "guardar-eventos",
          requires: [
            ...SAVES,
            "para-bucle",
            "posicion-lista",
            "evento-datos",
            "evento-posicion",
            "expresiones-aritmeticas",
            "parentesis-precedencia"
          ]
        },
        {
          kind: "mc",
          id: "int-dibujar-3-e3",
          prompt: "Un programa repite los puntos guardados de un dibujo, pero a cada x le resta 50. ¿Dónde sale la copia?",
          options: [
            "Más a la derecha que el original",
            "Más a la izquierda que el original",
            "Más arriba que el original",
            "Justo encima del original, tapándolo"
          ],
          correctIndex: 1,
          explanation: "La x crece hacia la derecha, así que restar corre todo a la izquierda. El error típico es confundir la x con la y, que mueve arriba y abajo.",
          concept: "guardar-eventos",
          requires: ["lienzo", "evento-posicion"]
        }
      ]
    },
    {
      id: "int-dibujar-4",
      title: "La hoja espejo",
      summary: "Un espejo da vuelta la x; limpiar deja la hoja vacía.",
      cards: [
        {
          title: "Media cara alcanza",
          text: "Dibujá media cara de un lado, y la otra mitad sale sola. Después cambialo: que la otra mitad tenga otro color, o que el espejo sea de arriba a abajo.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Hoja espejo")',
              'hoja <- NUEVO pantalla.Lienzo("Hoja")',
              'borrar <- NUEVO pantalla.Boton("Borrar")',
              "ventana.agregar(hoja)",
              "ventana.agregar(borrar)",
              "FUNCION pintar(evento) USA hoja",
              '  hoja.punto(evento.x, evento.y, "violeta")',
              '  hoja.punto(hoja.ancho - evento.x, evento.y, "violeta")',
              "FIN FUNCION",
              "FUNCION vaciar(evento) USA hoja",
              "  hoja.limpiar()",
              "FIN FUNCION",
              'hoja.cuando("arrastrar", pintar)',
              'borrar.cuando("tocar", vaciar)',
              "ventana.abrir()"
            ],
            hint: "Cruzá el medio de la hoja con el dedo."
          },
          teaches: ["espejo-lienzo", "limpiar-lienzo"]
        },
        {
          title: "La cuenta del espejo",
          text: "Lo que está a 10 del borde izquierdo aparece a 10 del derecho. Por eso se resta: hoja.ancho - evento.x. La y queda igual, porque las dos mitades están a la misma altura.",
          teaches: ["espejo-lienzo"]
        },
        {
          title: "Una hoja limpia",
          text: "limpiar() saca todos los puntos y las líneas de un Lienzo. No toca las variables ni las listas: si guardaste algo, sigue guardado. La hoja y la memoria son dos cosas distintas.",
          teaches: ["limpiar-lienzo"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 449,
      exercises: [
        {
          kind: "mc",
          id: "int-dibujar-4-e1",
          prompt: "Una hoja mide 300 de ancho y tiene un espejo que copia cada punto del otro lado, a la misma altura. Dibujás en x 40. ¿En qué x sale la copia?",
          options: ["340", "150", "40", "260"],
          correctIndex: 3,
          explanation: "La copia queda a 40 del borde derecho: 300 menos 40. El error típico es sumar, y 340 ya está fuera de la hoja.",
          concept: "espejo-lienzo",
          requires: ["lienzo", "expresiones-aritmeticas"]
        },
        {
          kind: "predict_output",
          id: "int-dibujar-4-e2",
          prompt: "Llega un evento \"arrastrar\" en x 30. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Mellizos")',
            'aviso <- NUEVO pantalla.Texto("Nadie")',
            'hoja <- NUEVO pantalla.Lienzo("Hoja")',
            "hoja.ancho <- 200",
            "ventana.agregar(aviso)",
            "ventana.agregar(hoja)",
            "FUNCION duplicar(evento) USA aviso, hoja",
            "  otro <- hoja.ancho - evento.x",
            '  aviso.texto <- evento.x + " y " + otro',
            "FIN FUNCION",
            'hoja.cuando("arrastrar", duplicar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["30 y 170"],
          explanation: "La hoja mide 200, y 200 menos 30 es 170. El error típico es repetir el 30 de los dos lados.",
          concept: "espejo-lienzo",
          requires: [
            ...DRAWS,
            "cambiar-pieza",
            "tamano-pieza",
            "evento-datos",
            "evento-posicion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "int-dibujar-4-e3",
          prompt: "Este espejo es como el de un lago: lo de arriba se repite abajo. Completá el segundo punto:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Lago")',
            'hoja <- NUEVO pantalla.Lienzo("Lago")',
            "ventana.agregar(hoja)",
            "FUNCION reflejar(evento) USA hoja",
            '  hoja.punto(evento.x, evento.y, "verde")',
            '  hoja.punto(___, "celeste")',
            "FIN FUNCION",
            'hoja.cuando("arrastrar", reflejar)',
            "ventana.abrir()"
          ],
          blanks: [
            {
              options: ["evento.x, hoja.alto - evento.y", "hoja.ancho - evento.x, evento.y", "evento.x, evento.y - hoja.alto"],
              correctIndex: 0
            }
          ],
          explanation: "Ahora se da vuelta la y, con el alto de la hoja, y la x queda igual. El error típico es usar la cuenta del espejo de costado, que cambia la x.",
          concept: "espejo-lienzo",
          requires: [...DRAWS, "evento-datos", "evento-posicion", "expresiones-aritmeticas"]
        },
        {
          kind: "write_code",
          id: "int-dibujar-4-e4",
          prompt: "La hoja ya deja un punto donde arrastrás. Agregale otro en espejo: a la misma altura, del otro lado. Que aviso diga en qué x quedó, como \"Espejo en 228\". Al tocar borrar, la hoja queda vacía.",
          starter: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Hoja espejo")',
            'hoja <- NUEVO pantalla.Lienzo("Hoja")',
            'aviso <- NUEVO pantalla.Texto("Dibujá")',
            'borrar <- NUEVO pantalla.Boton("Borrar")',
            "ventana.agregar(hoja)",
            "ventana.agregar(aviso)",
            "ventana.agregar(borrar)",
            "FUNCION pintar(evento) USA hoja, aviso",
            '  hoja.punto(evento.x, evento.y, "azul")',
            "FIN FUNCION",
            'hoja.cuando("arrastrar", pintar)',
            "ventana.abrir()"
          ],
          scenes: [
            {
              steps: [
                { send: { type: "drag", piece: "hoja", x: 100, y: 50 } },
                { see: { hoja: { marks: 2, marksAt: [{ x: 100, y: 50 }, { x: 228, y: 50 }] }, aviso: { text: "Espejo en 228" } } },
                { send: { type: "touch", piece: "borrar", x: 5, y: 5 } },
                { see: { hoja: { marks: 0 } } }
              ]
            },
            {
              size: { width: 500, height: 600 },
              steps: [
                { send: { type: "drag", piece: "hoja", x: 60, y: 20 } },
                { see: { hoja: { marks: 2, marksAt: [{ x: 60, y: 20 }, { x: 408, y: 20 }] }, aviso: { text: "Espejo en 408" } } },
                { send: { type: "drag", piece: "hoja", x: 300, y: 90 } },
                { see: { hoja: { marks: 4, marksAt: [{ x: 300, y: 90 }, { x: 168, y: 90 }] }, aviso: { text: "Espejo en 168" } } },
                { send: { type: "touch", piece: "borrar", x: 5, y: 5 } },
                { send: { type: "drag", piece: "hoja", x: 10, y: 10 } },
                { see: { hoja: { marks: 2 } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Hoja espejo")',
            'hoja <- NUEVO pantalla.Lienzo("Hoja")',
            'aviso <- NUEVO pantalla.Texto("Dibujá")',
            'borrar <- NUEVO pantalla.Boton("Borrar")',
            "ventana.agregar(hoja)",
            "ventana.agregar(aviso)",
            "ventana.agregar(borrar)",
            "FUNCION pintar(evento) USA hoja, aviso",
            '  hoja.punto(evento.x, evento.y, "azul")',
            "  espejo <- hoja.ancho - evento.x",
            '  hoja.punto(espejo, evento.y, "azul")',
            '  aviso.texto <- "Espejo en " + espejo',
            "FIN FUNCION",
            "FUNCION vaciar(evento) USA hoja",
            "  hoja.limpiar()",
            "FIN FUNCION",
            'hoja.cuando("arrastrar", pintar)',
            'borrar.cuando("tocar", vaciar)',
            "ventana.abrir()"
          ],
          explanation: "El espejo sale de restarle la x al ancho de la hoja, que cambia con cada pantalla. El error típico es usar el ancho de la ventana, que es más grande que la hoja.",
          concept: "espejo-lienzo",
          requires: [
            ...DRAWS,
            "limpiar-lienzo",
            "cambiar-pieza",
            "evento-datos",
            "evento-posicion",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "int-dibujar-5",
      title: "Tu hoja",
      summary: "Una hoja que pinta, cuenta, repite y borra de verdad.",
      cards: [
        {
          title: "Un truco posible",
          text: "En esta hoja cada punto sale de un color al azar. Otros trucos: un espejo doble, puntos que se corren, una hoja que opina de tu dibujo. Andá pensando el tuyo.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "IMPORTAR azar",
              'ventana <- NUEVO pantalla.Ventana("Papel picado")',
              'hoja <- NUEVO pantalla.Lienzo("Hoja")',
              "ventana.agregar(hoja)",
              'colores <- ["rojo", "verde", "violeta", "naranja"]',
              "FUNCION pintar(evento) USA hoja, colores",
              "  hoja.punto(evento.x, evento.y, azar.elegir(colores))",
              "FIN FUNCION",
              'hoja.cuando("arrastrar", pintar)',
              "ventana.abrir()"
            ],
            hint: "Sumale tus colores a la lista."
          },
          teaches: ["hoja-propia"]
        },
        {
          title: "Borrar son dos cosas",
          text: "Si tu hoja guarda los eventos, borrar tiene dos partes: limpiar la hoja y vaciar la lista, con guardados <- []. Si te olvidás de la lista, al repetir vuelve lo que habías borrado.",
          teaches: ["hoja-propia"]
        },
        {
          title: "El plan",
          text: "Se corrige poco: que pinte, que cuente, que repita y que borre de verdad. El título, los colores y las bromas son tuyos. Cuando esté bien, sumale el truco que quieras.",
          teaches: ["hoja-propia"]
        }
      ],
      soundscape: "orbit",
      difficulty: 450,
      exercises: [
        {
          kind: "mc",
          id: "int-dibujar-5-e1",
          prompt: "Una hoja guarda cada evento en una lista para poder repetir el dibujo. Dibujás un gato, tocás Borrar, dibujás un sol y tocás Repetir: salen el sol y el gato. ¿Qué le falta a Borrar?",
          options: [
            "Limpiar la hoja dos veces",
            "Vaciar la lista de eventos",
            "Olvidar la función de arrastrar",
            "Cerrar la ventana y abrirla"
          ],
          correctIndex: 1,
          explanation: "La hoja quedó limpia, pero la lista todavía tenía al gato. El error típico es creer que limpiar() también borra lo guardado.",
          concept: "hoja-propia",
          requires: ["guardar-eventos", "limpiar-lienzo", "olvidar-funcion", "evento-arrastrar"]
        },
        {
          kind: "predict_output",
          id: "int-dibujar-5-e2",
          prompt: "Llegan cinco eventos \"arrastrar\". ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Guirnalda")',
            'aviso <- NUEVO pantalla.Texto("Sin color")',
            'hoja <- NUEVO pantalla.Lienzo("Hoja")',
            "ventana.agregar(aviso)",
            "ventana.agregar(hoja)",
            'colores <- ["rojo", "verde", "violeta"]',
            "turno <- 0",
            "FUNCION pintar(evento) USA hoja, aviso, colores, turno",
            "  turno <- turno MOD 3 + 1",
            "  hoja.punto(evento.x, evento.y, colores[turno])",
            '  aviso.texto <- "Va el " + colores[turno]',
            "FIN FUNCION",
            'hoja.cuando("arrastrar", pintar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Va el verde"],
          explanation: "turno da vueltas: 1, 2, 3, 1, 2, y en la posición 2 está verde. El error típico es buscar la posición 5, que la lista no tiene.",
          concept: "hoja-propia",
          requires: [
            ...DRAWS,
            "cambiar-pieza",
            "listas",
            "posicion-lista",
            "operador-mod",
            "evento-datos",
            "evento-posicion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "write_code",
          id: "int-dibujar-5-e3",
          prompt: "Hacé tu hoja. Cada evento \"arrastrar\" deja un punto, se guarda, y aviso dice cuántos hay guardados: \"Puntos: 1\". Al tocar repetir, cada guardado deja otro punto, corrido. Al tocar borrar, quedan vacías la hoja y la lista, y aviso dice \"Puntos: 0\".",
          starter: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Mi hoja")',
            'hoja <- NUEVO pantalla.Lienzo("Hoja")',
            'aviso <- NUEVO pantalla.Texto("Puntos: 0")',
            'repetir <- NUEVO pantalla.Boton("Repetir")',
            'borrar <- NUEVO pantalla.Boton("Borrar")',
            "ventana.agregar(hoja)",
            "ventana.agregar(aviso)",
            "ventana.agregar(repetir)",
            "ventana.agregar(borrar)",
            "guardados <- []",
            "",
            "ventana.abrir()"
          ],
          scenes: [
            {
              steps: [
                { send: { type: "drag", piece: "hoja", x: 20, y: 20 } },
                { send: { type: "drag", piece: "hoja", x: 40, y: 30 } },
                { see: { hoja: { marks: 2 }, aviso: { text: "Puntos: 2" } } },
                { send: { type: "touch", piece: "repetir", x: 5, y: 5 } },
                { see: { hoja: { marks: 4 } } },
                { send: { type: "touch", piece: "borrar", x: 5, y: 5 } },
                { see: { hoja: { marks: 0 }, aviso: { text: "Puntos: 0" } } }
              ]
            },
            {
              steps: [
                { send: { type: "drag", piece: "hoja", x: 20, y: 20 } },
                { send: { type: "drag", piece: "hoja", x: 40, y: 30 } },
                { send: { type: "drag", piece: "hoja", x: 60, y: 40 } },
                { send: { type: "touch", piece: "borrar", x: 5, y: 5 } },
                { send: { type: "drag", piece: "hoja", x: 90, y: 10 } },
                { see: { hoja: { marks: 1, marksAt: [{ x: 90, y: 10 }] }, aviso: { text: "Puntos: 1" } } },
                { send: { type: "touch", piece: "repetir", x: 5, y: 5 } },
                { see: { hoja: { marks: 2 } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Mi hoja")',
            'hoja <- NUEVO pantalla.Lienzo("Hoja")',
            'aviso <- NUEVO pantalla.Texto("Puntos: 0")',
            'repetir <- NUEVO pantalla.Boton("Repetir")',
            'borrar <- NUEVO pantalla.Boton("Borrar")',
            "ventana.agregar(hoja)",
            "ventana.agregar(aviso)",
            "ventana.agregar(repetir)",
            "ventana.agregar(borrar)",
            "guardados <- []",
            "FUNCION pintar(evento) USA hoja, aviso, guardados",
            '  hoja.punto(evento.x, evento.y, "rojo")',
            "  AGREGAR(guardados, evento)",
            '  aviso.texto <- "Puntos: " + LONGITUD(guardados)',
            "FIN FUNCION",
            "FUNCION copiar(evento) USA hoja, guardados",
            "  PARA i <- 1 HASTA LONGITUD(guardados) HACER",
            '    hoja.punto(guardados[i].x + 20, guardados[i].y, "azul")',
            "  FIN PARA",
            "FIN FUNCION",
            "FUNCION vaciar(evento) USA hoja, aviso, guardados",
            "  hoja.limpiar()",
            "  guardados <- []",
            '  aviso.texto <- "Puntos: 0"',
            "FIN FUNCION",
            'hoja.cuando("arrastrar", pintar)',
            'repetir.cuando("tocar", copiar)',
            'borrar.cuando("tocar", vaciar)',
            "ventana.abrir()"
          ],
          explanation: "La lista recuerda, la hoja muestra, y borrar se ocupa de las dos. El error típico es limpiar solo la hoja: al repetir vuelve lo borrado.",
          concept: "hoja-propia",
          requires: [
            ...SAVES,
            "limpiar-lienzo",
            "cambiar-pieza",
            "para-bucle",
            "posicion-lista",
            "evento-datos",
            "evento-posicion",
            "expresiones-aritmeticas",
            "parentesis-precedencia"
          ]
        }
      ]
    }
  ]
};
