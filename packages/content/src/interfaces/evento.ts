import type { Topic } from "@learn/shared";

/** What a program with buttons that share a function needs. */
const EVENTS = [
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
  "recibir-evento"
];

/** Qué trae el evento */
export const queTraeElEvento: Topic = {
  id: "int-evento",
  title: "Qué trae el evento",
  description: "Leer el dato que recibe la función: qué pieza fue y dónde.",
  lessons: [
    {
      id: "int-evento-1",
      title: "¿Quién fue?",
      summary: "El evento es un JSON que dice, entre otras cosas, qué pieza fue.",
      cards: [
        {
          title: "¿Quién rompió el florero?",
          text: "Hay dos sospechosos y una sola función para los dos. Antes de correrlo: si tocás el botón del perro, ¿a quién acusa? ¿De dónde lo sacó la función?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("¿Quién rompió el florero?")',
              'aviso <- NUEVO pantalla.Texto("Nadie sabe nada.")',
              'gato <- NUEVO pantalla.Boton("Gato")',
              'perro <- NUEVO pantalla.Boton("Perro")',
              "ventana.agregar(aviso)",
              "ventana.agregar(gato)",
              "ventana.agregar(perro)",
              "FUNCION acusar(evento) USA aviso",
              '  aviso.texto <- "Fue el " + evento.pieza',
              "FIN FUNCION",
              'gato.cuando("tocar", acusar)',
              'perro.cuando("tocar", acusar)',
              "ventana.abrir()"
            ],
            hint: "Acusá a los dos. El florero no vuelve."
          },
          teaches: ["evento-pieza"]
        },
        {
          title: "El evento cuenta qué pasó",
          text: "Hasta ahora el evento llegaba y nadie lo miraba. Es un JSON, y al tocar el gato trae algo como lo de abajo. Se lee con un punto: evento.pieza da \"gato\".",
          code: ['{ "pieza": "gato", "x": 40, "y": 130 }'],
          teaches: ["evento-datos", "evento-pieza"]
        },
        {
          title: "pieza es un nombre",
          text: "evento.pieza dice cómo se llama la variable de esa pieza, no lo que el botón tiene escrito. Si guardás en gato un botón que dice \"Michi\", el evento va a decir gato.",
          teaches: ["evento-pieza"]
        },
        {
          title: "Una función para muchos",
          text: "Como el evento dice quién fue, la misma función sirve para dos botones o para veinte. Lo que hay que repetir es la línea con cuando, una por cada pieza.",
          teaches: ["una-funcion-muchas-piezas"]
        }
      ],
      soundscape: "network",
      difficulty: 416,
      exercises: [
        {
          kind: "predict_output",
          id: "int-evento-1-e1",
          prompt: "Alguien toca el botón que dice Don Carlos. ¿Qué dice el texto aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("¿Quién se comió la torta?")',
            'aviso <- NUEVO pantalla.Texto("Hay migas")',
            'abuelo <- NUEVO pantalla.Boton("Don Carlos")',
            'loro <- NUEVO pantalla.Boton("Pepito")',
            "ventana.agregar(aviso)",
            "ventana.agregar(abuelo)",
            "ventana.agregar(loro)",
            "FUNCION culpar(evento) USA aviso",
            '  aviso.texto <- "Fue " + evento.pieza',
            "FIN FUNCION",
            'abuelo.cuando("tocar", culpar)',
            'loro.cuando("tocar", culpar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Fue abuelo"],
          explanation: "evento.pieza trae el nombre de la variable, que es abuelo. El error típico es responder con lo que el botón tiene escrito.",
          concept: "evento-pieza",
          requires: [...EVENTS, "usa", "cambiar-pieza"]
        },
        {
          kind: "mc",
          id: "int-evento-1-e2",
          prompt: "Tres botones tienen registrada la misma función. ¿Cómo sabe la función cuál tocaron?",
          options: [
            "Mira qué botón se registró último",
            "Le pregunta a cada botón si fue él",
            "Lo dice el evento que recibe",
            "Mira cuál está más arriba"
          ],
          correctIndex: 2,
          explanation: "El evento trae el nombre de la pieza en su dato pieza. El error típico es creer que hace falta una función para cada botón.",
          concept: "una-funcion-muchas-piezas",
          requires: ["registrar-funcion", "evento-pieza"]
        },
        {
          kind: "fill_blank",
          id: "int-evento-1-e3",
          prompt: 'Completá para que, al tocar el botón gallina, el aviso diga "Primero vino: gallina":',
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("La gran pregunta")',
            'aviso <- NUEVO pantalla.Texto("¿Qué vino primero?")',
            'huevo <- NUEVO pantalla.Boton("El huevo")',
            'gallina <- NUEVO pantalla.Boton("La gallina")',
            "ventana.agregar(aviso)",
            "ventana.agregar(huevo)",
            "ventana.agregar(gallina)",
            "FUNCION votar(evento) USA aviso",
            '  aviso.texto <- "Primero vino: " + ___',
            "FIN FUNCION",
            'huevo.cuando("tocar", votar)',
            'gallina.cuando("tocar", votar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["pieza", "evento.pieza", "evento"], correctIndex: 1 }],
          explanation: "El dato está adentro del evento y se lee con un punto. El error típico es escribir pieza sola, que no es una variable.",
          concept: "evento-pieza",
          requires: [...EVENTS, "usa", "cambiar-pieza", "evento-datos"]
        }
      ]
    },
    {
      id: "int-evento-2",
      title: "Trae lo suyo y nada más",
      summary: "Pedirle al evento un dato que no trae es un error.",
      cards: [
        {
          title: "Quiero lo que dice el botón",
          text: "En la ventana quedaría mejor \"Fue Don Gato\" que \"Fue gato\". Entonces, le pedimos el texto al evento. Suena lógico. Correlo y tocá al sospechoso.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("¿Quién fue?")',
              'aviso <- NUEVO pantalla.Texto("Nadie sabe nada.")',
              'gato <- NUEVO pantalla.Boton("Don Gato")',
              "ventana.agregar(aviso)",
              "ventana.agregar(gato)",
              "FUNCION acusar(evento) USA aviso",
              '  aviso.texto <- "Fue " + evento.texto',
              "FIN FUNCION",
              'gato.cuando("tocar", acusar)',
              "ventana.abrir()"
            ],
            hint: "El error te dice qué sí trae.",
            fails: "json-lacks"
          },
          teaches: ["evento-solo-lo-suyo"]
        },
        {
          title: "El evento no es el botón",
          text: "El evento es un dato que trae lo suyo y nada más. Al tocar: qué pieza fue y dónde. El texto es del botón; el color, también. El evento es el parte del choque, no el auto.",
          teaches: ["evento-solo-lo-suyo"]
        },
        {
          title: "Pedírselo a quien lo tiene",
          text: "El texto está en la pieza, así que se lo pedimos a ella. Como gato está afuera de la función, va en USA.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("¿Quién fue?")',
              'aviso <- NUEVO pantalla.Texto("Nadie sabe nada.")',
              'gato <- NUEVO pantalla.Boton("Don Gato")',
              "ventana.agregar(aviso)",
              "ventana.agregar(gato)",
              "FUNCION acusar(evento) USA aviso, gato",
              '  aviso.texto <- "Fue " + gato.texto',
              "FIN FUNCION",
              'gato.cuando("tocar", acusar)',
              "ventana.abrir()"
            ],
            hint: "Ahora sí, con nombre y apellido."
          },
          teaches: ["evento-solo-lo-suyo"]
        },
        {
          title: "Miralo entero",
          text: "Si no te acordás qué trae un evento, no adivines: escribilo entero con ESCRIBIR evento. Tocá el botón y leé los nombres que aparecen.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Rayos X")',
              'boton <- NUEVO pantalla.Boton("Revisame")',
              "ventana.agregar(boton)",
              "FUNCION revisar(evento)",
              "  ESCRIBIR evento",
              "FIN FUNCION",
              'boton.cuando("tocar", revisar)',
              "ventana.abrir()"
            ],
            hint: "¿Cuántos datos trae?"
          },
          teaches: ["evento-datos"]
        }
      ],
      soundscape: "terminal",
      difficulty: 417,
      exercises: [
        {
          kind: "mc",
          id: "int-evento-2-e1",
          prompt: 'Al tocar un botón sale el error "evento no trae color: trae pieza, x, y". ¿Qué pasó?',
          options: [
            "El botón todavía no tiene ningún color",
            "Falta importar los colores al principio",
            "Hay que registrar un evento de color",
            "Se le pidió al evento algo que es del botón"
          ],
          correctIndex: 3,
          explanation: "El color es de la pieza, y el evento de tocar solo dice qué pieza fue y dónde. El error típico es creer que darle un color al botón lo arregla.",
          concept: "evento-solo-lo-suyo",
          requires: ["evento-datos", "registrar-funcion"]
        },
        {
          kind: "fill_blank",
          id: "int-evento-2-e2",
          prompt: 'Completá para que el aviso diga "Pasá, Reina Isabel" al tocar el botón:',
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Portería")',
            'aviso <- NUEVO pantalla.Texto("Esperando")',
            'gata <- NUEVO pantalla.Boton("Reina Isabel")',
            "ventana.agregar(aviso)",
            "ventana.agregar(gata)",
            "FUNCION recibir(evento) USA aviso, gata",
            '  aviso.texto <- "Pasá, " + ___',
            "FIN FUNCION",
            'gata.cuando("tocar", recibir)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["gata.texto", "evento.texto", "evento.pieza"], correctIndex: 0 }],
          explanation: "Lo que está escrito en el botón se le pide al botón. El error típico es pedírselo al evento, que no lo trae.",
          concept: "evento-solo-lo-suyo",
          requires: [...EVENTS, "usa", "cambiar-pieza", "evento-datos", "evento-pieza"]
        },
        {
          kind: "mc",
          id: "int-evento-2-e3",
          prompt: "Querés saber qué datos trae el evento que recibe tu función. ¿Qué hacés?",
          options: [
            "Probar nombres hasta que uno no falle",
            "Escribir el evento entero y leerlo",
            "Ponerle más parámetros a la función",
            "Leer los atributos del botón"
          ],
          correctIndex: 1,
          explanation: "ESCRIBIR evento muestra el JSON con todos sus nombres. El error típico es mirar el botón, que tiene otros datos.",
          concept: "evento-datos",
          requires: ["recibir-evento", "json", "escribir-salida"]
        },
        {
          kind: "predict_output",
          id: "int-evento-2-e4",
          prompt: "Este programa no abre ninguna ventana: el evento está escrito a mano. ¿Qué se escribe?",
          code: [
            "FUNCION contar(evento)",
            '  ESCRIBIR evento.pieza + " en " + evento.y',
            "FIN FUNCION",
            "INICIO",
            '  contar({ "pieza": "sapo", "x": 40, "y": 9 })',
            "FIN"
          ],
          acceptedOutputs: ["sapo en 9"],
          explanation: "El evento es un dato común, y se puede armar a mano para probar una función. El error típico es leer el primer número, que es x.",
          concept: "evento-datos",
          requires: ["mensaje", "evento-pieza", "json", "funcion", "fin-funcion", "estructura-algoritmo", "escribir-salida", "llamada-funcion"]
        }
      ]
    },
    {
      id: "int-evento-3",
      title: "Dónde fue el toque",
      summary: "Cada toque trae un evento nuevo: x dice qué tan a la derecha y el dato y, qué tan abajo.",
      cards: [
        {
          title: "Un botón cosquilloso",
          text: "Tocalo en una punta, en la otra, arriba y abajo. Mirá los renglones: ¿qué cambia en cada toque y qué queda siempre igual?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Cosquillas")',
              'panza <- NUEVO pantalla.Boton("Panza, pancita, panzota")',
              "ventana.agregar(panza)",
              "FUNCION reir(evento)",
              "  ESCRIBIR evento",
              "FIN FUNCION",
              'panza.cuando("tocar", reir)',
              "ventana.abrir()"
            ],
            hint: "Compará el primer renglón con el último."
          },
          teaches: ["evento-posicion"]
        },
        {
          title: "Dos números para un lugar",
          text: "x dice qué tan a la derecha fue el toque; y, qué tan abajo. Se cuentan desde la esquina de arriba a la izquierda de la ventana: cuanto más abajo, más grande es y.",
          teaches: ["evento-posicion"]
        },
        {
          title: "Cada toque, un evento nuevo",
          text: "Son datos distintos aunque el botón sea el mismo. pieza se repite porque la pieza no cambió. x e y cambian porque el dedo no cae dos veces en el mismo lugar.",
          teaches: ["evento-posicion"]
        }
      ],
      soundscape: "terminal",
      difficulty: 418,
      exercises: [
        {
          kind: "predict_output",
          id: "int-evento-3-e1",
          prompt: 'Alguien toca la bocina y llega { "pieza": "bocina", "x": 30, "y": 210 }. ¿Qué se escribe?',
          code: [
            "IMPORTAR pantalla",
            'auto <- NUEVO pantalla.Ventana("Volante")',
            'bocina <- NUEVO pantalla.Boton("Tuuut")',
            "auto.agregar(bocina)",
            "FUNCION medir(evento)",
            '  ESCRIBIR "Hacia abajo: ", evento.y',
            "FIN FUNCION",
            'bocina.cuando("tocar", medir)',
            "auto.abrir()"
          ],
          acceptedOutputs: ["Hacia abajo: 210"],
          explanation: "La función lee el dato y, que dice qué tan abajo fue. El error típico es responder con el de x.",
          concept: "evento-posicion",
          requires: [...EVENTS, "escribir-salida", "evento-datos", "json"]
        },
        {
          kind: "mc",
          id: "int-evento-3-e2",
          prompt: 'Llegan dos eventos: { "pieza": "gato", "x": 20, "y": 90 } y { "pieza": "gato", "x": 75, "y": 90 }. ¿Qué sabés?',
          options: [
            "Tocaron el gato dos veces, la segunda más a la derecha",
            "Tocaron el gato dos veces, la segunda más abajo",
            "Tocaron dos botones, uno al lado del otro",
            "Tocaron una vez y el gato se movió"
          ],
          correctIndex: 0,
          explanation: "pieza es la misma y solo creció x, que cuenta hacia la derecha. El error típico es confundir x con y.",
          concept: "evento-posicion",
          requires: ["evento-pieza", "evento-datos"]
        },
        {
          kind: "mc",
          id: "int-evento-3-e3",
          prompt: "Tocás un botón bien arriba en la ventana y después otro que está muy abajo. ¿Qué dato crece seguro?",
          options: [
            "x, porque el segundo toque está más lejos",
            "Ninguno, porque los dos son toques",
            "pieza, porque el segundo es otro botón",
            "y, porque cuenta desde arriba hacia abajo"
          ],
          correctIndex: 3,
          explanation: "y vale poco arriba y crece al bajar. El error típico es pensarlo como en un gráfico de la escuela, donde crece al subir.",
          concept: "evento-posicion",
          requires: ["evento-datos"]
        }
      ]
    },
    {
      id: "int-evento-4",
      title: "La prueba del delito",
      summary: "Con los datos del evento se arman frases y se toman decisiones.",
      cards: [
        {
          title: "Una acusación con pruebas",
          text: "Con + se unen varios datos del evento en una frase. Fijate en los espacios: van adentro de las comillas, o queda todo pegado.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Peritaje")',
              'aviso <- NUEVO pantalla.Texto("Buscando huellas")',
              'sofa <- NUEVO pantalla.Boton("Sofá mordido")',
              "ventana.agregar(aviso)",
              "ventana.agregar(sofa)",
              "FUNCION medir(evento) USA aviso",
              '  aviso.texto <- "Huella en " + evento.pieza + ", a " + evento.x + " de la pared"',
              "FIN FUNCION",
              'sofa.cuando("tocar", medir)',
              "ventana.abrir()"
            ],
            hint: "Tocá las dos puntas del sofá."
          },
          teaches: ["evento-en-frase"]
        },
        {
          title: "Decidir con un dato",
          text: "Un dato del evento sirve en un SI, como cualquier valor. Este botón es uno solo, y contesta distinto según el lado que toques.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Medianera")',
              'aviso <- NUEVO pantalla.Texto("¿De quién es la pared?")',
              'pared <- NUEVO pantalla.Boton("Ladrillos y más ladrillos")',
              "ventana.agregar(aviso)",
              "ventana.agregar(pared)",
              "FUNCION opinar(evento) USA aviso",
              "  SI evento.x < 80 ENTONCES",
              '    aviso.texto <- "Es mía"',
              "  SI NO",
              '    aviso.texto <- "Es del vecino, que la pinte él"',
              "  FIN SI",
              "FIN FUNCION",
              'pared.cuando("tocar", opinar)',
              "ventana.abrir()"
            ],
            hint: "Buscá el lugar justo donde cambia de dueño."
          },
          teaches: ["evento-en-decision"]
        },
        {
          title: "Después, se va",
          text: "evento es un parámetro: existe mientras corre la función. Si después querés saber dónde fue el último toque, guardá ese dato en una variable de afuera, con USA.",
          teaches: ["guardar-del-evento"]
        }
      ],
      soundscape: "engine",
      difficulty: 419,
      exercises: [
        {
          kind: "predict_output",
          id: "int-evento-4-e1",
          prompt: 'Al tocar el queso llega { "pieza": "queso", "x": 70, "y": 40 }. ¿Qué dice el texto aviso?',
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Ratón al acecho")',
            'aviso <- NUEVO pantalla.Texto("Mmm")',
            'queso <- NUEVO pantalla.Boton("Queso con agujeros")',
            "ventana.agregar(aviso)",
            "ventana.agregar(queso)",
            "FUNCION morder(evento) USA aviso",
            "  SI evento.x > 50 ENTONCES",
            '    aviso.texto <- "Agujero"',
            "  SI NO",
            '    aviso.texto <- "Mordisco de " + evento.pieza',
            "  FIN SI",
            "FIN FUNCION",
            'queso.cuando("tocar", morder)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Agujero"],
          explanation: "x vale 70, que es más que 50, y va por la primera rama. El error típico es mirar y, que vale 40, y tomar la otra.",
          concept: "evento-en-decision",
          requires: [...EVENTS, "usa", "cambiar-pieza", "evento-datos", "evento-pieza", "json", "condicion-si", "comparaciones"]
        },
        {
          kind: "fill_blank",
          id: "int-evento-4-e2",
          prompt: 'Completá para que, tocando en x 50, el aviso diga "Pisó en 50 y huyó":',
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Torta fresca")',
            'aviso <- NUEVO pantalla.Texto("Intacta")',
            'crema <- NUEVO pantalla.Boton("Crema")',
            "ventana.agregar(aviso)",
            "ventana.agregar(crema)",
            "FUNCION pisar(evento) USA aviso",
            '  aviso.texto <- "Pisó en " + ___',
            "FIN FUNCION",
            'crema.cuando("tocar", pisar)',
            "ventana.abrir()"
          ],
          blanks: [
            { options: ['"evento.x y huyó"', 'evento.x + "y huyó"', 'evento.x + " y huyó"'], correctIndex: 2 }
          ],
          explanation: "El dato va sin comillas, y el espacio, adentro de ellas. El error típico es olvidar el espacio y que salga 50y.",
          concept: "evento-en-frase",
          requires: [...EVENTS, "usa", "cambiar-pieza", "evento-datos", "evento-posicion"]
        },
        {
          kind: "mc",
          id: "int-evento-4-e3",
          prompt: "Un botón tiene que contar dónde fue el último toque, aunque la función de ese toque ya terminó. ¿Qué hacés?",
          options: [
            "Leer evento.x desde la otra función",
            "Guardar evento.x en una variable de afuera",
            "Registrar otra vez la misma función",
            "Agregar el evento a la ventana"
          ],
          correctIndex: 1,
          explanation: "El evento se va cuando la función termina, y lo de afuera queda. El error típico es buscar evento en una función que recibió otro.",
          concept: "guardar-del-evento",
          requires: ["mensaje", "evento-datos", "recibir-evento", "usa", "estado-entre-toques", "registrar-funcion"]
        },
        {
          kind: "write_code",
          id: "int-evento-4-e4",
          prompt: 'Cambiá acusar para que aviso diga también en qué x fue el toque. Si tocan el gato en x 40, tiene que decir "Fue el gato, en x 40".',
          starter: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("¿Quién rompió el florero?")',
            'aviso <- NUEVO pantalla.Texto("Nadie sabe nada.")',
            'gato <- NUEVO pantalla.Boton("Gato")',
            'perro <- NUEVO pantalla.Boton("Perro")',
            "ventana.agregar(aviso)",
            "ventana.agregar(gato)",
            "ventana.agregar(perro)",
            "FUNCION acusar(evento) USA aviso",
            '  aviso.texto <- "Fue el " + evento.pieza',
            "FIN FUNCION",
            'gato.cuando("tocar", acusar)',
            'perro.cuando("tocar", acusar)',
            "ventana.abrir()"
          ],
          scenes: [
            {
              steps: [
                { send: { type: "touch", piece: "gato", x: 40, y: 130 } },
                { see: { aviso: { text: "Fue el gato, en x 40" } } }
              ]
            },
            {
              steps: [
                { send: { type: "touch", piece: "perro", x: 75, y: 190 } },
                { see: { aviso: { text: "Fue el perro, en x 75" } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("¿Quién rompió el florero?")',
            'aviso <- NUEVO pantalla.Texto("Nadie sabe nada.")',
            'gato <- NUEVO pantalla.Boton("Gato")',
            'perro <- NUEVO pantalla.Boton("Perro")',
            "ventana.agregar(aviso)",
            "ventana.agregar(gato)",
            "ventana.agregar(perro)",
            "FUNCION acusar(evento) USA aviso",
            '  aviso.texto <- "Fue el " + evento.pieza + ", en x " + evento.x',
            "FIN FUNCION",
            'gato.cuando("tocar", acusar)',
            'perro.cuando("tocar", acusar)',
            "ventana.abrir()"
          ],
          explanation: "Se suma a la frase el dato evento.x, sin comillas. El error típico es escribir el 40 del ejemplo, que sirve para un solo toque.",
          concept: "evento-en-frase",
          requires: [...EVENTS, "usa", "cambiar-pieza", "evento-datos", "evento-pieza", "evento-posicion", "una-funcion-muchas-piezas"]
        }
      ]
    },
    {
      id: "int-evento-5",
      title: "La ventana que acusa",
      summary: "Una sola función, varias piezas y el evento que dice quién fue.",
      cards: [
        {
          title: "¿Una función o varias?",
          text: "Si los botones hacen cosas distintas, una función para cada uno, como en el timbre. Si hacen lo mismo y solo cambia quién fue, una sola, y que lo diga el evento.",
          teaches: ["elegir-funcion"]
        },
        {
          title: "Un nombre que trabaja",
          text: "Acá las variables se llaman como los colores, y evento.pieza sirve de color. Seguí el camino del nombre antes de tocar.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Camaleón")',
              'bicho <- NUEVO pantalla.Texto("Soy un camaleón")',
              'verde <- NUEVO pantalla.Boton("Hoja")',
              'marrón <- NUEVO pantalla.Boton("Rama")',
              "ventana.agregar(bicho)",
              "ventana.agregar(verde)",
              "ventana.agregar(marrón)",
              "FUNCION disfrazar(evento) USA bicho",
              "  bicho.color <- evento.pieza",
              "FIN FUNCION",
              'verde.cuando("tocar", disfrazar)',
              'marrón.cuando("tocar", disfrazar)',
              "ventana.abrir()"
            ],
            hint: "¿Qué habría que agregar para que se esconda en un tomate?"
          },
          teaches: ["elegir-funcion"]
        },
        {
          title: "Sumar un sospechoso",
          text: "Para otro botón: crearlo, agregarlo y registrarle la misma función. acusar no se toca. Si el nuevo no contesta, casi siempre falta su línea con cuando.",
          teaches: ["una-funcion-muchas-piezas"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 420,
      exercises: [
        {
          kind: "predict_output",
          id: "int-evento-5-e1",
          prompt: "Alguien toca Hámster y después toca Tortuga. ¿Qué dice el texto aviso al final?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Carrera de mascotas")',
            'aviso <- NUEVO pantalla.Texto("En sus marcas")',
            'tortuga <- NUEVO pantalla.Boton("Tortuga")',
            'hamster <- NUEVO pantalla.Boton("Hámster")',
            "ventana.agregar(aviso)",
            "ventana.agregar(tortuga)",
            "ventana.agregar(hamster)",
            "FUNCION ganar(evento) USA aviso",
            '  aviso.texto <- "Gana " + evento.pieza',
            "FIN FUNCION",
            'tortuga.cuando("tocar", ganar)',
            'hamster.cuando("tocar", ganar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Gana tortuga"],
          explanation: "Cada toque trae su evento y cambia el aviso, así que vale el último. El error típico es quedarse con el primero, como si el aviso ya no cambiara.",
          concept: "una-funcion-muchas-piezas",
          requires: [...EVENTS, "usa", "cambiar-pieza", "evento-pieza", "evento-datos"]
        },
        {
          kind: "mc",
          id: "int-evento-5-e2",
          prompt: "Sumás el botón hámster a una ventana que ya acusa al gato y al perro con una sola función. Se ve, pero al tocarlo no pasa nada. ¿Qué falta?",
          options: [
            "Escribir otra función para el hámster",
            "Nombrar al hámster en el USA de la función",
            "Registrar la misma función en el hámster",
            "Abrir la ventana otra vez al final"
          ],
          correctIndex: 2,
          explanation: "Cada pieza necesita su línea con cuando, aunque la función sea la misma. El error típico es copiar la función entera para el botón nuevo.",
          concept: "una-funcion-muchas-piezas",
          requires: ["registrar-funcion", "usa"]
        },
        {
          kind: "write_code",
          id: "int-evento-5-e3",
          prompt: 'Terminá la ventana que acusa. Al tocar gato, aviso dice "Fue el gato"; al tocar perro, "Fue el perro". Faltan la función y registrarla en los dos.',
          starter: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("¿Quién rompió el florero?")',
            'aviso <- NUEVO pantalla.Texto("Nadie sabe nada.")',
            'gato <- NUEVO pantalla.Boton("Gato")',
            'perro <- NUEVO pantalla.Boton("Perro")',
            "ventana.agregar(aviso)",
            "ventana.agregar(gato)",
            "ventana.agregar(perro)",
            "",
            "ventana.abrir()"
          ],
          scenes: [
            {
              steps: [
                { send: { type: "touch", piece: "perro", x: 5, y: 5 } },
                { see: { aviso: { text: "Fue el perro" } } },
                { send: { type: "touch", piece: "gato", x: 9, y: 5 } },
                { see: { aviso: { text: "Fue el gato" } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("¿Quién rompió el florero?")',
            'aviso <- NUEVO pantalla.Texto("Nadie sabe nada.")',
            'gato <- NUEVO pantalla.Boton("Gato")',
            'perro <- NUEVO pantalla.Boton("Perro")',
            "ventana.agregar(aviso)",
            "ventana.agregar(gato)",
            "ventana.agregar(perro)",
            "FUNCION acusar(evento) USA aviso",
            '  aviso.texto <- "Fue el " + evento.pieza',
            "FIN FUNCION",
            'gato.cuando("tocar", acusar)',
            'perro.cuando("tocar", acusar)',
            "ventana.abrir()"
          ],
          explanation: "Una sola función alcanza, porque el evento dice quién fue. El error típico es registrarla en un botón y olvidarse del otro.",
          concept: "elegir-funcion",
          requires: [...EVENTS, "usa", "cambiar-pieza", "evento-pieza", "evento-datos", "una-funcion-muchas-piezas"]
        }
      ]
    }
  ]
};
