import type { Topic } from "@learn/shared";

/** What any program needs when something happens to one of its pieces. */
const REACTS = [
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
  "usa"
];

/** Moverse y esconderse */
export const moverseYEsconderse: Topic = {
  id: "int-moverse",
  title: "Moverse y esconderse",
  description: "Piezas que se escapan, se achican y desaparecen.",
  lessons: [
    {
      id: "int-moverse-1",
      title: "El botón tímido",
      summary: "\"acercar\" pasa antes de tocar, y mover pone una pieza en otro lugar.",
      cards: [
        {
          title: "El botón que no quiere",
          text: "Este botón tiene dos funciones registradas. Antes de correrlo, decí cuál corre cuando te acercás y cuál cuando lo tocás.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("El botón tímido")',
              'aviso <- NUEVO pantalla.Texto("Acá no hay nadie")',
              'timido <- NUEVO pantalla.Boton("No me mires")',
              "ventana.agregar(aviso)",
              "ventana.agregar(timido)",
              "FUNCION asustarse(evento) USA aviso",
              '  aviso.texto <- "¡Ay! Viene alguien"',
              "FIN FUNCION",
              "FUNCION rendirse(evento) USA aviso",
              '  aviso.texto <- "Me agarraste"',
              "FIN FUNCION",
              'timido.cuando("acercar", asustarse)',
              'timido.cuando("tocar", rendirse)',
              "ventana.abrir()"
            ],
            hint: "Con mouse, llegá despacio y no aprietes todavía."
          },
          teaches: ["evento-acercar"]
        },
        {
          title: "Acercar no es tocar",
          text: "\"acercar\" pasa cuando el mouse llega a la pieza, sin apretar. En el celular no hay mouse: pasa cuando apoyás el dedo en la pieza o cerca. Trae lo mismo que \"tocar\": pieza, x e y.",
          teaches: ["evento-acercar"]
        },
        {
          title: "Salir de la fila",
          text: "Las piezas se acomodan solas, una debajo de la otra. mover(x, y) saca a una de esa fila y la pone donde le digas. Las de abajo suben y ocupan su lugar.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Mudanza")',
              'caja <- NUEVO pantalla.Boton("Mudame")',
              'gato <- NUEVO pantalla.Dibujo("🐈")',
              "ventana.agregar(caja)",
              "ventana.agregar(gato)",
              "FUNCION mudar(evento) USA caja",
              "  caja.mover(40, 200)",
              "FIN FUNCION",
              'caja.cuando("tocar", mudar)',
              "ventana.abrir()"
            ],
            hint: "Mirá la caja, y también qué hace el gato."
          },
          teaches: ["mover-pieza"]
        }
      ],
      soundscape: "orbit",
      difficulty: 436,
      exercises: [
        {
          kind: "predict_output",
          id: "int-moverse-1-e1",
          prompt: "Alguien llega con el mouse hasta el botón puerta y no aprieta. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Visitas")',
            'aviso <- NUEVO pantalla.Texto("Silencio")',
            'puerta <- NUEVO pantalla.Boton("Puerta")',
            "ventana.agregar(aviso)",
            "ventana.agregar(puerta)",
            "FUNCION pasar(evento) USA aviso",
            '  aviso.texto <- "Adelante"',
            "FIN FUNCION",
            "FUNCION espiar(evento) USA aviso",
            '  aviso.texto <- "Quién es"',
            "FIN FUNCION",
            'puerta.cuando("tocar", pasar)',
            'puerta.cuando("acercar", espiar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Quién es"],
          explanation: "Llegar con el mouse es \"acercar\", y ahí está registrada espiar. El error típico es responder \"Adelante\", que necesita un toque.",
          concept: "evento-acercar",
          requires: [...REACTS, "cambiar-pieza"]
        },
        {
          kind: "fill_blank",
          id: "int-moverse-1-e2",
          prompt: "Completá para que el pez se vaya a x 150, y 300 cuando alguien se acerca:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Pecera")',
            'pez <- NUEVO pantalla.Dibujo("🐟")',
            "ventana.agregar(pez)",
            "FUNCION escapar(evento) USA pez",
            "  pez.___",
            "FIN FUNCION",
            'pez.cuando("acercar", escapar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["mover(300, 150)", "mover(150)", "mover(150, 300)"], correctIndex: 2 }],
          explanation: "mover recibe primero la x y después la y. El error típico es darlos al revés.",
          concept: "mover-pieza",
          requires: [...REACTS, "evento-acercar"]
        },
        {
          kind: "mc",
          id: "int-moverse-1-e3",
          prompt: "Una función está registrada para el evento \"acercar\" de un botón. En un celular, sin mouse, ¿cuándo corre?",
          options: [
            "Cuando el dedo se apoya en el botón o cerca",
            "Cuando el celular se acerca a la cara",
            "Nunca: en el celular solo existe \"tocar\"",
            "Cuando el dedo pasa por arriba sin apoyarse"
          ],
          correctIndex: 0,
          explanation: "El celular se entera del dedo cuando se apoya. El error típico es creer que ese evento existe solo con mouse.",
          concept: "evento-acercar",
          requires: ["registrar-funcion"]
        },
        {
          kind: "mc",
          id: "int-moverse-1-e4",
          prompt: "Una ventana tiene tres piezas, una debajo de la otra. Movés la del medio con mover. ¿Qué hace la de abajo?",
          options: [
            "Se corre junto con la del medio",
            "Sube y ocupa el lugar que quedó",
            "Se queda donde estaba y deja un hueco",
            "Pasa a estar arriba de todas"
          ],
          correctIndex: 1,
          explanation: "La que se mueve sale de la fila, y las demás se acomodan sin ella. El error típico es esperar que quede el hueco.",
          concept: "mover-pieza",
          requires: ["agregar-pieza"]
        }
      ]
    },
    {
      id: "int-moverse-2",
      title: "Se escapó demasiado",
      summary: "La ventana tiene bordes, y una pieza puede quedar del otro lado.",
      cards: [
        {
          title: "Siempre para el mismo lado",
          text: "Este botón se escapa 200 a la derecha cada vez que te acercás. Perseguilo hasta que no lo puedas alcanzar. ¿Dónde está ahora?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Fuga")',
              'timido <- NUEVO pantalla.Boton("Chau")',
              "ventana.agregar(timido)",
              "FUNCION escapar(evento) USA timido",
              "  timido.mover(timido.x + 200, timido.y)",
              "FIN FUNCION",
              'timido.cuando("acercar", escapar)',
              "ventana.abrir()"
            ],
            hint: "No va a salir ningún error."
          },
          teaches: ["bordes-ventana"]
        },
        {
          title: "Se fue de la ventana",
          text: "El botón existe, pero está en un lugar que no se ve. La x empieza en 0, a la izquierda, y el borde derecho está en ventana.ancho. Para abajo es igual: de 0 a ventana.alto.",
          teaches: ["bordes-ventana"]
        },
        {
          title: "La pieza también ocupa",
          text: "x es donde empieza la pieza, no donde termina. Para que entre entera, lo más a la derecha que puede empezar es ventana.ancho - timido.ancho. Más allá, queda cortada.",
          teaches: ["bordes-ventana"]
        },
        {
          title: "Preguntar antes de saltar",
          text: "Ahora el botón se fija si va a entrar. Si no entra, vuelve al borde izquierdo. ventana.ancho se lee en cada salto, porque no todas las pantallas miden lo mismo.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Fuga con cuidado")',
              'timido <- NUEVO pantalla.Boton("Chau")',
              "ventana.agregar(timido)",
              "FUNCION escapar(evento) USA timido, ventana",
              "  nueva <- timido.x + 200",
              "  SI nueva > ventana.ancho - timido.ancho ENTONCES",
              "    nueva <- 0",
              "  FIN SI",
              "  timido.mover(nueva, timido.y)",
              "FIN FUNCION",
              'timido.cuando("acercar", escapar)',
              "ventana.abrir()"
            ],
            hint: "Seguilo un rato largo: ya no se pierde."
          },
          teaches: ["bordes-ventana"]
        }
      ],
      soundscape: "engine",
      difficulty: 437,
      exercises: [
        {
          kind: "predict_output",
          id: "int-moverse-2-e1",
          prompt: "La ventana mide 360 de ancho. Alguien se acerca dos veces a pulga. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Circo")',
            'aviso <- NUEVO pantalla.Texto("Quieta")',
            'pulga <- NUEVO pantalla.Boton("Pulga")',
            "ventana.agregar(aviso)",
            "ventana.agregar(pulga)",
            "lugar <- 100",
            "FUNCION saltar(evento) USA pulga, aviso, ventana, lugar",
            "  lugar <- lugar + 150",
            "  SI lugar > ventana.ancho - 100 ENTONCES",
            "    lugar <- 0",
            "  FIN SI",
            "  pulga.mover(lugar, 200)",
            '  aviso.texto <- "Estoy en " + lugar',
            "FIN FUNCION",
            'pulga.cuando("acercar", saltar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Estoy en 0"],
          explanation: "El primer salto llega a 250, que entra; el segundo daría 400, más que 260, y vuelve a 0. El error típico es responder 400 sin mirar el SI.",
          concept: "bordes-ventana",
          requires: [
            ...REACTS,
            "cambiar-pieza",
            "evento-acercar",
            "mover-pieza",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "int-moverse-2-e2",
          prompt: "Una ventana mide 360 de ancho y un botón, 120. ¿Cuál es la x más grande donde el botón se ve entero?",
          options: ["360", "120", "480", "240"],
          correctIndex: 3,
          explanation: "El botón empieza en x y ocupa 120 más: 240 más 120 son 360. El error típico es responder 360, donde el botón empieza justo afuera.",
          concept: "bordes-ventana",
          requires: ["expresiones-aritmeticas"]
        },
        {
          kind: "fill_blank",
          id: "int-moverse-2-e3",
          prompt: "Completá para que el gato quede pegado al borde derecho y se vea entero:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Rincón")',
            'gato <- NUEVO pantalla.Dibujo("🐈")',
            "ventana.agregar(gato)",
            "FUNCION arrinconar(evento) USA gato, ventana",
            "  gato.mover(ventana.ancho - ___, 100)",
            "FIN FUNCION",
            'gato.cuando("tocar", arrinconar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["gato.ancho", "gato.x", "0"], correctIndex: 0 }],
          explanation: "Se le resta al borde lo que ocupa el gato. El error típico es restar 0: el gato empieza en el borde y queda todo afuera.",
          concept: "bordes-ventana",
          requires: [...REACTS, "mover-pieza", "expresiones-aritmeticas", "parentesis-precedencia"]
        },
        {
          kind: "mc",
          id: "int-moverse-2-e4",
          prompt: "En una ventana de 400 de ancho, un programa mueve un botón a x 900. No sale ningún error y el botón no se ve. ¿Qué pasó?",
          options: [
            "mover lo borró por no entrar",
            "Quedó más allá del borde derecho",
            "Quedó tapado por otra pieza",
            "Volvió al lugar donde estaba"
          ],
          correctIndex: 1,
          explanation: "Una pieza puede estar fuera de lo que se ve, y eso no es un error. El error típico es creer que la ventana la frena en el borde.",
          concept: "bordes-ventana",
          requires: ["mover-pieza"]
        }
      ]
    },
    {
      id: "int-moverse-3",
      title: "Dónde está parado",
      summary: "x e y de una pieza se leen, y guardarlas antes de mover las conserva.",
      cards: [
        {
          title: "Una paloma con GPS",
          text: "El aviso dice de dónde salió la paloma y a dónde llegó. Tocala varias veces. El primer número crece y va a la derecha. ¿Para dónde va cuando crece el segundo?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("GPS casero")',
              'aviso <- NUEVO pantalla.Texto("Tocá la paloma")',
              'paloma <- NUEVO pantalla.Boton("🐦")',
              "ventana.agregar(aviso)",
              "ventana.agregar(paloma)",
              "FUNCION volar(evento) USA paloma, aviso",
              '  antes <- paloma.x + ", " + paloma.y',
              "  paloma.mover(paloma.x + 50, paloma.y + 30)",
              '  aviso.texto <- "De " + antes + " a " + paloma.x + ", " + paloma.y',
              "FIN FUNCION",
              'paloma.cuando("tocar", volar)',
              "ventana.abrir()"
            ],
            hint: "Cambiá el + 30 por - 30 y fijate."
          },
          teaches: ["posicion-pieza"]
        },
        {
          title: "La esquina de arriba",
          text: "x e y de una pieza se cuentan desde la esquina de arriba a la izquierda de la ventana. Ahí las dos valen 0. x crece hacia la derecha; y crece hacia abajo. Para subir, se resta.",
          teaches: ["posicion-pieza"]
        },
        {
          title: "Una foto del lugar",
          text: "antes guardó los números de ese momento. La paloma se movió, paloma.x cambió y antes no. Si vas a necesitar el lugar viejo, guardalo antes de mover.",
          teaches: ["guardar-posicion"]
        }
      ],
      soundscape: "memory",
      difficulty: 438,
      exercises: [
        {
          kind: "predict_output",
          id: "int-moverse-3-e1",
          prompt: "Alguien toca el globo dos veces. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Cumpleaños")',
            'aviso <- NUEVO pantalla.Texto("Atado")',
            'globo <- NUEVO pantalla.Boton("🎈")',
            "ventana.agregar(aviso)",
            "ventana.agregar(globo)",
            "globo.mover(100, 200)",
            "FUNCION subir(evento) USA globo, aviso",
            "  globo.mover(globo.x, globo.y - 40)",
            '  aviso.texto <- "y vale " + globo.y',
            "FIN FUNCION",
            'globo.cuando("tocar", subir)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["y vale 120"],
          explanation: "Empieza en 200 y cada toque le resta 40: 160 y 120. El error típico es sumar, porque en la ventana subir es achicar la y.",
          concept: "posicion-pieza",
          requires: [...REACTS, "cambiar-pieza", "mover-pieza", "expresiones-aritmeticas", "parentesis-precedencia"]
        },
        {
          kind: "mc",
          id: "int-moverse-3-e2",
          prompt: "En una ventana, un cartel está en x 50, y 100. Lo movés a x 50, y 300. ¿Para dónde fue?",
          options: ["Para arriba", "Para la derecha", "Para abajo", "Para la izquierda"],
          correctIndex: 2,
          explanation: "Solo cambió la y, que crece hacia abajo. El error típico es pensar en los gráficos de la escuela, donde la y crece hacia arriba.",
          concept: "posicion-pieza",
          requires: ["mover-pieza"]
        },
        {
          kind: "fill_blank",
          id: "int-moverse-3-e3",
          prompt: "Completá para que el ascensor suba 50 con cada toque:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Edificio")',
            'ascensor <- NUEVO pantalla.Boton("Subir")',
            "ventana.agregar(ascensor)",
            "ascensor.mover(60, 300)",
            "FUNCION viajar(evento) USA ascensor",
            "  ascensor.mover(60, ___)",
            "FIN FUNCION",
            'ascensor.cuando("tocar", viajar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["ascensor.y + 50", "ascensor.y - 50", "50"], correctIndex: 1 }],
          explanation: "Arriba la y es más chica, así que se resta. El error típico es sumar 50: el ascensor baja.",
          concept: "posicion-pieza",
          requires: [...REACTS, "mover-pieza", "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-moverse-3-e4",
          prompt: "La pieza rana está en x 10. Un programa hace antes <- rana.x y después rana.mover(90, 40). ¿Cuánto vale antes al final?",
          options: [
            "10, lo que valía al guardarlo",
            "90, porque sigue a la rana",
            "80, lo que se movió la rana",
            "40, el último número que se dio"
          ],
          correctIndex: 0,
          explanation: "antes guardó un número, y ese número no se entera de la mudanza. El error típico es creer que queda atado a la pieza.",
          concept: "guardar-posicion",
          requires: ["mensaje", "mover-pieza", "asignacion"]
        }
      ]
    },
    {
      id: "int-moverse-4",
      title: "Cambiarle el carácter",
      summary: "Una pieza también cambia de tamaño, de color, y se puede esconder.",
      cards: [
        {
          title: "Otra forma de ser tímido",
          text: "Escaparse no es lo único. Este botón se achica y se pone rosa: ancho y alto también se cambian. Modificalo para que crezca cuando te acercás, o para que elija otro color.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Vergüenza")',
              'timido <- NUEVO pantalla.Boton("Ay")',
              "ventana.agregar(timido)",
              "FUNCION achicarse(evento) USA timido",
              "  timido.ancho <- timido.ancho - 20",
              '  timido.color <- "rosa"',
              "FIN FUNCION",
              'timido.cuando("acercar", achicarse)',
              "ventana.abrir()"
            ],
            hint: "Acercate varias veces."
          },
          teaches: ["tamano-pieza"]
        },
        {
          title: "Se rinde",
          text: "Este botón cuenta las veces que te acercaste. A la tercera se rinde: visible pasa a falso y el botón deja de verse.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Paciencia")',
              'aviso <- NUEVO pantalla.Texto("Dejame en paz")',
              'timido <- NUEVO pantalla.Boton("Ay")',
              "ventana.agregar(aviso)",
              "ventana.agregar(timido)",
              "veces <- 0",
              "FUNCION aguantar(evento) USA timido, aviso, veces",
              "  veces <- veces + 1",
              '  aviso.texto <- "Van " + veces',
              "  SI veces == 3 ENTONCES",
              "    timido.visible <- falso",
              '    aviso.texto <- "Me rindo. Chau."',
              "  FIN SI",
              "FIN FUNCION",
              'timido.cuando("acercar", aguantar)',
              "ventana.abrir()"
            ],
            hint: "Cambiá el 3 para que aguante más."
          },
          teaches: ["esconder-pieza"]
        },
        {
          title: "Escondido no es borrado",
          text: "Una pieza escondida sigue en la ventana, con su texto y todo. Pero nadie puede tocarla ni acercarse, así que sus funciones no corren. Con visible en verdadero, vuelve. Eso lo tiene que hacer otro.",
          teaches: ["esconder-pieza"]
        }
      ],
      soundscape: "machine",
      difficulty: 439,
      exercises: [
        {
          kind: "predict_output",
          id: "int-moverse-4-e1",
          prompt: "Alguien se acerca tres veces al gato. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Gato con pocas pulgas")',
            'aviso <- NUEVO pantalla.Texto("Miau")',
            'gato <- NUEVO pantalla.Boton("🐈")',
            "ventana.agregar(aviso)",
            "ventana.agregar(gato)",
            "ganas <- 3",
            "FUNCION molestar(evento) USA gato, aviso, ganas",
            "  ganas <- ganas - 1",
            '  aviso.texto <- "Me quedan " + ganas',
            "  SI ganas == 0 ENTONCES",
            "    gato.visible <- falso",
            '    aviso.texto <- "Se fue"',
            "  FIN SI",
            "FIN FUNCION",
            'gato.cuando("acercar", molestar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Se fue"],
          explanation: "A la tercera, ganas llega a 0 y el SI cambia el texto que se acababa de poner. El error típico es responder \"Me quedan 0\", que se pisa antes de verse.",
          concept: "esconder-pieza",
          requires: [
            ...REACTS,
            "cambiar-pieza",
            "evento-acercar",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "int-moverse-4-e2",
          prompt: "Completá para que el fantasma deje de verse cuando lo tocan:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Altillo")',
            'fantasma <- NUEVO pantalla.Boton("👻")',
            "ventana.agregar(fantasma)",
            "FUNCION desaparecer(evento) USA fantasma",
            "  fantasma.visible <- ___",
            "FIN FUNCION",
            'fantasma.cuando("tocar", desaparecer)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["verdadero", "falso", '"falso"'], correctIndex: 1 }],
          explanation: "visible es verdadero o falso, sin comillas. El error típico es ponérselas: así llega un texto y no un valor lógico.",
          concept: "esconder-pieza",
          requires: REACTS
        },
        {
          kind: "mc",
          id: "int-moverse-4-e3",
          prompt: "Un botón con una función registrada para \"tocar\" quedó con visible en falso. ¿Qué pasa si alguien toca el lugar donde estaba?",
          options: [
            "La función corre aunque no se vea",
            "Sale un error, porque el botón no existe",
            "El botón vuelve a aparecer",
            "La función no corre, porque no está a la vista"
          ],
          correctIndex: 3,
          explanation: "Lo que no se ve no se puede tocar. El error típico es pensar que el botón sigue ahí, transparente.",
          concept: "esconder-pieza",
          requires: ["registrar-funcion"]
        },
        {
          kind: "mc",
          id: "int-moverse-4-e4",
          prompt: "Un botón escondido tiene que volver a verse cuando alguien toca. ¿Dónde se registra la función que lo muestra?",
          options: [
            "En el mismo botón, para \"tocar\"",
            "En el mismo botón, para \"acercar\"",
            "En otro botón, que se ve",
            "En ningún lado: vuelve solo"
          ],
          correctIndex: 2,
          explanation: "Al escondido nadie lo puede tocar, así que la orden tiene que venir de otra pieza. El error típico es pedirle que se muestre solo.",
          concept: "esconder-pieza",
          requires: ["registrar-funcion", "evento-acercar"]
        }
      ]
    },
    {
      id: "int-moverse-5",
      title: "No se deja agarrar",
      summary: "Un lugar al azar, siempre adentro de la ventana.",
      cards: [
        {
          title: "Una mosca con márgenes",
          text: "La mosca cambia de lugar cada segundo. azar.entre elige una x desde 0 hasta donde todavía entra entera: el ancho de la ventana menos lo que ocupa ella.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "IMPORTAR azar",
              'ventana <- NUEVO pantalla.Ventana("Siesta imposible")',
              'mosca <- NUEVO pantalla.Dibujo("🪰")',
              "ventana.agregar(mosca)",
              "FUNCION zumbar(evento) USA mosca, ventana",
              "  mosca.mover(azar.entre(0, ventana.ancho - 60), 120)",
              "FIN FUNCION",
              'ventana.cuando("segundo", zumbar)',
              "ventana.abrir()"
            ],
            hint: "Se mueve solo de costado. ¿Qué número lo decide?"
          },
          teaches: ["saltar-al-azar"]
        },
        {
          title: "Preguntale a la ventana",
          text: "En tu pantalla la ventana puede medir 360 de ancho; en otra, 800. Si escribís el número a mano, el programa anda solo en la tuya. ventana.ancho y ventana.alto dicen siempre la medida de verdad.",
          teaches: ["saltar-al-azar"]
        },
        {
          title: "El plan",
          text: "Vas a hacer el botón tímido desde la hoja en blanco. Cuando alguien se acerca, salta a un lugar al azar. La tirada va adentro de la función: así cada salto es distinto.",
          teaches: ["saltar-al-azar"]
        }
      ],
      soundscape: "orbit",
      difficulty: 440,
      exercises: [
        {
          kind: "mc",
          id: "int-moverse-5-e1",
          prompt: "Un botón de 120 de ancho salta a una x que sale de azar.entre(0, ventana.ancho). ¿Qué puede pasar?",
          options: [
            "Que quede cortado por el borde derecho",
            "Que salga un error al no entrar",
            "Que salte siempre al mismo lugar",
            "Que quede cortado por el borde izquierdo"
          ],
          correctIndex: 0,
          explanation: "Si sale una x muy grande, el botón empieza adentro y termina afuera. El error típico es olvidar que la pieza también ocupa lugar.",
          concept: "saltar-al-azar",
          requires: ["mensaje", "modulo-azar", "azar-entre", "bordes-ventana"]
        },
        {
          kind: "order_steps",
          id: "int-moverse-5-e2",
          prompt: "Un botón se escapa a un lugar al azar cuando alguien se acerca. Ordená lo que pasa:",
          steps: [
            "El mouse llega al botón",
            "La ventana llama a la función registrada",
            "azar elige los números del lugar nuevo",
            "mover recibe esos números",
            "El botón se ve en el lugar nuevo"
          ],
          explanation: "Primero pasa algo, después corre la función, y recién entonces se tira la suerte. El error típico es creer que el lugar se elige antes de que alguien se acerque.",
          concept: "saltar-al-azar",
          requires: ["evento-acercar", "registrar-funcion", "modulo-azar", "mover-pieza"]
        },
        {
          kind: "write_code",
          id: "int-moverse-5-e3",
          prompt: "Hacé una ventana con un Boton guardado en timido. Cuando alguien se acerca, salta a un lugar al azar: la x, entre 0 y el ancho de la ventana menos 130; la y, entre 80 y el alto de la ventana menos 60.",
          scenes: [
            {
              steps: [
                { send: { type: "near", piece: "timido", x: 5, y: 5 } },
                { see: { timido: { x: 115, y: 310 } } }
              ]
            },
            {
              size: { width: 300, height: 500 },
              chance: [0.9],
              steps: [
                { send: { type: "near", piece: "timido", x: 5, y: 5 } },
                { see: { timido: { x: 153, y: 404 } } }
              ]
            },
            {
              size: { width: 800, height: 700 },
              chance: [0],
              steps: [
                { send: { type: "near", piece: "timido", x: 5, y: 5 } },
                { see: { timido: { x: 0, y: 80 } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            "IMPORTAR azar",
            'ventana <- NUEVO pantalla.Ventana("El botón tímido")',
            'timido <- NUEVO pantalla.Boton("Acá")',
            "ventana.agregar(timido)",
            "FUNCION escapar(evento) USA timido, ventana",
            "  timido.mover(azar.entre(0, ventana.ancho - 130), azar.entre(80, ventana.alto - 60))",
            "FIN FUNCION",
            'timido.cuando("acercar", escapar)',
            "ventana.abrir()"
          ],
          explanation: "La ventana dice cuánto mide y azar elige un lugar donde el botón entra. El error típico es escribir las medidas de tu pantalla a mano: en otra, el botón se va.",
          concept: "saltar-al-azar",
          requires: [
            ...REACTS,
            "evento-acercar",
            "mover-pieza",
            "bordes-ventana",
            "modulo-azar",
            "azar-entre",
            "expresiones-aritmeticas",
            "parentesis-precedencia"
          ]
        }
      ]
    }
  ]
};
