import type { Topic } from "@learn/shared";

/** What a program with a button that answers by writing needs. */
const BUTTON = [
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
  "escribir-salida"
];

/** Cuando lo tocan */
export const cuandoTocan: Topic = {
  id: "int-cuando-tocan",
  title: "Cuando lo tocan",
  description: "Registrar una función para que corra cuando algo pasa.",
  lessons: [
    {
      id: "int-cuando-tocan-1",
      title: "Un botón que se queja",
      summary: "Con cuando se registra una función: corre cada vez que pasa el evento.",
      cards: [
        {
          title: "Un botón que contesta",
          text: "La línea con cuando dice: cuando toquen este botón, corré esta función. A eso se le dice registrar una función. Lo que pasa, acá \"tocar\", es el evento.",
          teaches: ["registrar-funcion"]
        },
        {
          title: "El botón sensible",
          text: "Antes de correrlo, contestá: ¿cuántas quejas salen si nadie lo toca? ¿Y con un toque? ¿Y con dos? Después probalo con el dedo.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "FUNCION quejarse(evento)",
              '  ESCRIBIR "Ay. Con más cuidado."',
              "FIN FUNCION",
              'ventana <- NUEVO pantalla.Ventana("Botón sensible")',
              'boton <- NUEVO pantalla.Boton("No me toques")',
              "ventana.agregar(boton)",
              'boton.cuando("tocar", quejarse)',
              "ventana.abrir()"
            ],
            hint: "Tocalo dos veces. Pedile perdón si hace falta."
          },
          teaches: ["registrar-funcion"]
        },
        {
          title: "Una vez por cada toque",
          text: "Sin toques no hay quejas: la función está escrita y espera. Con dos toques corre dos veces, de la primera línea a la última. Se registra una sola vez y sirve para todos los toques.",
          teaches: ["registrar-funcion"]
        },
        {
          title: "Quién, qué y qué hacer",
          text: "Esa línea tiene tres partes: la pieza (boton), el evento entre comillas (\"tocar\") y el nombre de la función (quejarse). Siempre en ese orden.",
          teaches: ["registrar-funcion"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 406,
      exercises: [
        {
          kind: "predict_output",
          id: "int-cuando-tocan-1-e1",
          prompt: "Alguien abre esta ventana y toca el pato dos veces. ¿Cuántos renglones se escriben en total? Respondé con un número.",
          code: [
            "IMPORTAR pantalla",
            "FUNCION hablar(evento)",
            '  ESCRIBIR "Cuac"',
            "FIN FUNCION",
            'laguna <- NUEVO pantalla.Ventana("Laguna")',
            'pato <- NUEVO pantalla.Boton("Pato")',
            "laguna.agregar(pato)",
            'pato.cuando("tocar", hablar)',
            "laguna.abrir()",
            'ESCRIBIR "Llegó el pato"'
          ],
          acceptedOutputs: ["3"],
          explanation: "Uno sale al abrir y después uno por cada toque. El error típico es contar un solo Cuac porque la función se registró una sola vez.",
          concept: "registrar-funcion",
          requires: BUTTON
        },
        {
          kind: "mc",
          id: "int-cuando-tocan-1-e2",
          prompt: 'Un programa tiene la línea alarma.cuando("tocar", gritar) y nadie toca la alarma. ¿Cuántas veces corre gritar?',
          options: [
            "Una, al abrir la ventana",
            "Ninguna: espera el primer toque",
            "Una, al llegar a esa línea",
            "Muchas, hasta que alguien la toque"
          ],
          correctIndex: 1,
          explanation: "Registrar deja la función lista y nada más. El error típico es creer que corre una vez al pasar por esa línea.",
          concept: "registrar-funcion",
          requires: ["mensaje"]
        },
        {
          kind: "fill_blank",
          id: "int-cuando-tocan-1-e3",
          prompt: "Completá para que el sapo cante cada vez que lo toquen:",
          codeTemplate: [
            "IMPORTAR pantalla",
            "FUNCION cantar(evento)",
            '  ESCRIBIR "Croac"',
            "FIN FUNCION",
            'charco <- NUEVO pantalla.Ventana("Charco")',
            'sapo <- NUEVO pantalla.Boton("Sapo")',
            "charco.agregar(sapo)",
            "sapo.cuando(___)",
            "charco.abrir()"
          ],
          blanks: [{ options: ['"tocar", cantar', 'cantar, "tocar"', "tocar, cantar"], correctIndex: 0 }],
          explanation: "Primero el evento, entre comillas, y después el nombre de la función. El error típico es dar vuelta los dos.",
          concept: "registrar-funcion",
          requires: BUTTON
        }
      ]
    },
    {
      id: "int-cuando-tocan-2",
      title: "La función recibe algo",
      summary: "Una función registrada recibe siempre un dato: el evento.",
      cards: [
        {
          title: "Un paréntesis vacío",
          text: "La queja es la misma, pero alguien pensó: \"si no uso el evento, para qué lo escribo\". Tiene lógica. Correlo y mirá en qué línea se corta.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "FUNCION quejarse()",
              '  ESCRIBIR "Ay. Con más cuidado."',
              "FIN FUNCION",
              'ventana <- NUEVO pantalla.Ventana("Botón sensible")',
              'boton <- NUEVO pantalla.Boton("No me toques")',
              "ventana.agregar(boton)",
              'boton.cuando("tocar", quejarse)',
              "ventana.abrir()"
            ],
            hint: "¿Llegás a ver el botón?",
            fails: "listener-parameters"
          },
          teaches: ["recibir-evento"]
        },
        {
          title: "Siempre llega el evento",
          text: "Cuando alguien toca, la ventana llama a tu función y le entrega un dato: qué pasó. Ese dato es el evento, y la función necesita un lugar donde recibirlo. Por eso se escribe (evento), aunque todavía no se use.",
          teaches: ["recibir-evento"]
        },
        {
          title: "El nombre lo elegís vos",
          text: "evento es una costumbre: es un parámetro y puede llamarse de otra manera. Lo que no cambia es la cantidad: uno, ni cero ni dos.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "FUNCION quejarse(loQuePaso)",
              '  ESCRIBIR "Me tocaron. Otra vez."',
              "FIN FUNCION",
              'ventana <- NUEVO pantalla.Ventana("Botón resignado")',
              'boton <- NUEVO pantalla.Boton("Bueno, dale")',
              "ventana.agregar(boton)",
              'boton.cuando("tocar", quejarse)',
              "ventana.abrir()"
            ],
            hint: "Se queja igual, con otro nombre entre los paréntesis."
          },
          teaches: ["recibir-evento"]
        }
      ],
      soundscape: "machine",
      difficulty: 407,
      exercises: [
        {
          kind: "mc",
          id: "int-cuando-tocan-2-e1",
          prompt: 'La función ladrar tiene los paréntesis vacíos, y perro.cuando("tocar", ladrar) da un error. ¿Cómo se arregla?',
          options: [
            'Escribir perro.cuando("tocar", ladrar())',
            "Borrar los paréntesis: FUNCION ladrar",
            "Escribir FUNCION ladrar(evento)",
            "Registrar la función después de abrir"
          ],
          correctIndex: 2,
          explanation: "La función tiene que tener un lugar para el evento, aunque no lo use. El error típico es tocar la línea de cuando, que está bien.",
          concept: "recibir-evento",
          requires: ["mensaje", "registrar-funcion", "funcion", "parametros"]
        },
        {
          kind: "fill_blank",
          id: "int-cuando-tocan-2-e2",
          prompt: "Completá para que la función se pueda registrar:",
          codeTemplate: [
            "IMPORTAR pantalla",
            "FUNCION ___",
            '  ESCRIBIR "Buenas"',
            "FIN FUNCION",
            'ventana <- NUEVO pantalla.Ventana("Portería")',
            'portero <- NUEVO pantalla.Boton("Portero")',
            "ventana.agregar(portero)",
            'portero.cuando("tocar", saludar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["saludar(portero, evento)", "saludar(evento)", "saludar()"], correctIndex: 1 }],
          explanation: "Llega un solo dato, el evento, y hace falta un solo lugar. El error típico es agregar la pieza como si también llegara.",
          concept: "recibir-evento",
          requires: [...BUTTON, "registrar-funcion", "parametros"]
        },
        {
          kind: "predict_output",
          id: "int-cuando-tocan-2-e3",
          prompt: "Alguien toca el botón una vez. ¿Qué se escribe? Si pensás que falla, respondé: error.",
          code: [
            "IMPORTAR pantalla",
            "FUNCION bostezar(chisme)",
            '  ESCRIBIR "Cinco minutos más"',
            "FIN FUNCION",
            'cama <- NUEVO pantalla.Ventana("Lunes")',
            'despertador <- NUEVO pantalla.Boton("Riiing")',
            "cama.agregar(despertador)",
            'despertador.cuando("tocar", bostezar)',
            "cama.abrir()"
          ],
          acceptedOutputs: ["Cinco minutos más"],
          explanation: "chisme es el lugar donde llega el evento, y puede llamarse así. El error típico es creer que tiene que decir evento sí o sí.",
          concept: "recibir-evento",
          requires: [...BUTTON, "registrar-funcion", "parametros"]
        }
      ]
    },
    {
      id: "int-cuando-tocan-3",
      title: "Anotar un nombre",
      summary: "Al registrar va el nombre de la función, sin paréntesis: corre después.",
      cards: [
        {
          title: "Dos paréntesis de más",
          text: "Para usar una función siempre escribiste paréntesis. Acá se los pusieron también al registrarla. ¿Cuándo se va a quejar el botón? Correlo.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "FUNCION quejarse(evento)",
              '  ESCRIBIR "Ay. Con más cuidado."',
              "FIN FUNCION",
              'ventana <- NUEVO pantalla.Ventana("Botón sensible")',
              'boton <- NUEVO pantalla.Boton("No me toques")',
              "ventana.agregar(boton)",
              'boton.cuando("tocar", quejarse())',
              "ventana.abrir()"
            ],
            hint: "Leé el error despacio: dice cuándo quiso correr.",
            fails: "listener-called"
          },
          teaches: ["registrar-no-es-llamar"]
        },
        {
          title: "Registrar es anotar un nombre",
          text: "quejarse() quiere decir \"quejate ahora\", y todavía nadie tocó nada. quejarse, solo, es la función. Registrar es anotar ese nombre en una lista; si después pasa algo, la ventana la llama.",
          teaches: ["registrar-no-es-llamar"]
        },
        {
          title: "Primero se anota, después corre",
          text: "¿Qué renglón sale primero? La función está escrita arriba de todo, pero eso no la hace correr. Decidilo, correlo y tocá el gallo.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "FUNCION cantar(evento)",
              '  ESCRIBIR "Quiquiriquí"',
              "FIN FUNCION",
              'corral <- NUEVO pantalla.Ventana("Corral")',
              'gallo <- NUEVO pantalla.Boton("Gallo")',
              "corral.agregar(gallo)",
              'gallo.cuando("tocar", cantar)',
              'ESCRIBIR "El gallo ya está anotado"',
              "corral.abrir()",
              'ESCRIBIR "La ventana ya está abierta"'
            ],
            hint: "Los dos renglones de abajo salen sin que toques nada."
          },
          teaches: ["registrar-no-es-llamar"]
        }
      ],
      soundscape: "memory",
      difficulty: 408,
      exercises: [
        {
          kind: "order_steps",
          id: "int-cuando-tocan-3-e1",
          prompt: 'Un programa hace gallo.cuando("tocar", cantar) y en la línea siguiente abre la ventana. Ordená lo que pasa:',
          steps: [
            "El programa anota cantar para el gallo",
            "La ventana se abre",
            "Una persona toca el gallo",
            "La ventana llama a cantar y le da el evento",
            "Sale el canto del gallo"
          ],
          explanation: "Primero se anota, y la función corre recién con el toque. El error típico es poner el canto antes de que alguien toque.",
          concept: "registrar-no-es-llamar",
          requires: ["mensaje", "registrar-funcion", "recibir-evento", "abrir-ventana"]
        },
        {
          kind: "fill_blank",
          id: "int-cuando-tocan-3-e2",
          prompt: "Completá para que la vaca conteste cuando la toquen:",
          codeTemplate: [
            "IMPORTAR pantalla",
            "FUNCION mugir(evento)",
            '  ESCRIBIR "Muuu"',
            "FIN FUNCION",
            'tranquera <- NUEVO pantalla.Ventana("Tranquera")',
            'vaca <- NUEVO pantalla.Boton("Vaca")',
            "tranquera.agregar(vaca)",
            'vaca.cuando("tocar", ___)',
            "tranquera.abrir()"
          ],
          blanks: [{ options: ["mugir()", '"mugir"', "mugir"], correctIndex: 2 }],
          explanation: "Va el nombre solo, sin paréntesis ni comillas. El error típico es escribir mugir(), que pide que corra en ese momento.",
          concept: "registrar-no-es-llamar",
          requires: [...BUTTON, "registrar-funcion", "recibir-evento", "funcion-valor"]
        },
        {
          kind: "predict_output",
          id: "int-cuando-tocan-3-e3",
          prompt: "Alguien abre la ventana y después toca el botón una vez. ¿Cuál es el primer renglón que se escribe?",
          code: [
            "IMPORTAR pantalla",
            "FUNCION contestar(evento)",
            '  ESCRIBIR "Presente"',
            "FIN FUNCION",
            'aula <- NUEVO pantalla.Ventana("Aula")',
            'alumno <- NUEVO pantalla.Boton("Pérez")',
            "aula.agregar(alumno)",
            'alumno.cuando("tocar", contestar)',
            'ESCRIBIR "Tomo lista"',
            "aula.abrir()"
          ],
          acceptedOutputs: ["Tomo lista"],
          explanation: "La línea de cuando solo anota, y la función corre recién con el toque. El error típico es responder Presente porque está escrito más arriba.",
          concept: "registrar-no-es-llamar",
          requires: [...BUTTON, "registrar-funcion", "recibir-evento"]
        },
        {
          kind: "mc",
          id: "int-cuando-tocan-3-e4",
          prompt: 'En timbre.cuando("tocar", atender), ¿por qué atender va sin paréntesis?',
          options: [
            "Porque la función no recibe ningún dato",
            "Porque adentro de otros paréntesis no se puede",
            "Porque la función no devuelve ningún valor",
            "Porque se la nombra para que corra más tarde"
          ],
          correctIndex: 3,
          explanation: "Con paréntesis correría en ese momento, antes de que alguien toque. El error típico es creer que se sacan porque no recibe datos: recibe el evento.",
          concept: "registrar-no-es-llamar",
          requires: ["mensaje", "registrar-funcion", "recibir-evento", "funcion-valor"]
        }
      ]
    },
    {
      id: "int-cuando-tocan-4",
      title: "Cambiar el evento",
      summary: "Cada pieza tiene sus eventos. En la industria, a la función registrada le dicen listener.",
      cards: [
        {
          title: "Probemos con click",
          text: "En todos lados se dice \"hacer click\". Alguien cambió \"tocar\" por \"click\" y se quedó muy tranquilo. Correlo: el error trae una lista que te va a servir.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "FUNCION quejarse(evento)",
              '  ESCRIBIR "Ay. Con más cuidado."',
              "FIN FUNCION",
              'ventana <- NUEVO pantalla.Ventana("Botón sensible")',
              'boton <- NUEVO pantalla.Boton("No me toques")',
              "ventana.agregar(boton)",
              'boton.cuando("click", quejarse)',
              "ventana.abrir()"
            ],
            hint: "¿Qué eventos tiene un botón?",
            fails: "event-unknown"
          },
          teaches: ["eventos-de-pieza"]
        },
        {
          title: "Los eventos no se inventan",
          text: "Cada pieza trae los suyos. Los de un botón son tocar, acercar y arrastrar. Se escriben entre comillas, en minúsculas y tal cual: uno que no está en la lista es un error, no un evento nuevo.",
          teaches: ["eventos-de-pieza"]
        },
        {
          title: "Cómo le dicen por ahí",
          text: "La industria le dice listener a la función que registrás. En JavaScript, otro lenguaje, se escribe como en la primera línea; acá, como en la segunda. Son las mismas tres partes: quién, qué evento y qué función.",
          code: [
            'boton.addEventListener("click", saludar)',
            'boton.cuando("tocar", saludar)'
          ],
          teaches: ["listener"]
        },
        {
          title: "No hay nadie mirando el botón",
          text: "Listener suena a alguien con la oreja pegada. No hay nadie: hay una lista de nombres, y la ventana llama a los que están anotados. Acá vamos a decir siempre \"registrar\" y \"función registrada\".",
          teaches: ["listener"]
        }
      ],
      soundscape: "network",
      difficulty: 409,
      exercises: [
        {
          kind: "fill_blank",
          id: "int-cuando-tocan-4-e1",
          prompt: "Completá con un evento que un botón tenga:",
          codeTemplate: [
            "IMPORTAR pantalla",
            "FUNCION explotar(evento)",
            '  ESCRIBIR "Pum. Era un globo."',
            "FIN FUNCION",
            'fiesta <- NUEVO pantalla.Ventana("Fiesta")',
            'globo <- NUEVO pantalla.Boton("Globo")',
            "fiesta.agregar(globo)",
            "globo.cuando(___, explotar)",
            "fiesta.abrir()"
          ],
          blanks: [{ options: ['"tocar"', '"click"', '"Tocar"'], correctIndex: 0 }],
          explanation: "El nombre del evento va tal cual, en minúsculas y entre comillas. El error típico es usar el de otro lenguaje, como click.",
          concept: "eventos-de-pieza",
          requires: [...BUTTON, "registrar-funcion", "recibir-evento"]
        },
        {
          kind: "mc",
          id: "int-cuando-tocan-4-e2",
          prompt: 'En JavaScript alguien escribió puerta.addEventListener("click", abrirla). ¿Cómo se escribe acá?',
          options: [
            'puerta.cuando("tocar", abrirla())',
            'abrirla.cuando("tocar", puerta)',
            'puerta.cuando("tocar", abrirla)',
            'puerta.cuando(abrirla, "tocar")'
          ],
          correctIndex: 2,
          explanation: "Son las mismas tres partes en el mismo orden: quién, qué evento y qué función. El error típico es sumarle paréntesis a la función.",
          concept: "listener",
          requires: ["mensaje", "registrar-funcion", "registrar-no-es-llamar", "eventos-de-pieza"]
        },
        {
          kind: "mc",
          id: "int-cuando-tocan-4-e3",
          prompt: "En una guía de internet leés: \"agregale un listener al botón\". ¿Qué te piden?",
          options: [
            "Que registres una función para un evento",
            "Que agregues otro botón a la ventana",
            "Que revises todo el tiempo si lo tocaron",
            "Que muestres un mensaje arriba del botón"
          ],
          correctIndex: 0,
          explanation: "listener es la función que se registra. El error típico es imaginar algo que revisa el botón sin parar.",
          concept: "listener",
          requires: ["registrar-funcion"]
        },
        {
          kind: "mc",
          id: "int-cuando-tocan-4-e4",
          prompt: "Registraste una función y nadie toca nada por una hora. ¿Qué hace tu función durante esa hora?",
          options: [
            "Pregunta a cada rato si hubo un toque",
            "Nada: es un nombre anotado en una lista",
            "Corre y repite su última línea",
            "Queda frenada en su primera línea"
          ],
          correctIndex: 1,
          explanation: "La ventana la llama si pasa el evento, y mientras tanto no corre. El error típico es pensar que la función espera despierta.",
          concept: "registrar-no-es-llamar",
          requires: ["registrar-funcion"]
        }
      ]
    },
    {
      id: "int-cuando-tocan-5",
      title: "El timbre",
      summary: "Cada botón puede tener su propia función registrada.",
      cards: [
        {
          title: "Dos botones, dos respuestas",
          text: "Si cada botón hace algo distinto, cada uno lleva su función y su línea con cuando. La ventana sabe cuál llamar porque anotaste cada nombre en su botón.",
          teaches: ["una-funcion-por-boton"]
        },
        {
          title: "Un velador con opiniones",
          text: "Antes de tocar, seguí con el dedo qué función le toca a cada botón. Después probá prender dos veces seguidas.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "FUNCION encender(evento)",
              '  ESCRIBIR "Ay, mis ojos"',
              "FIN FUNCION",
              "FUNCION oscurecer(evento)",
              '  ESCRIBIR "Por fin"',
              "FIN FUNCION",
              'ventana <- NUEVO pantalla.Ventana("Velador")',
              'prender <- NUEVO pantalla.Boton("Prender")',
              'apagar <- NUEVO pantalla.Boton("Apagar")',
              "ventana.agregar(prender)",
              "ventana.agregar(apagar)",
              'prender.cuando("tocar", encender)',
              'apagar.cuando("tocar", oscurecer)',
              "ventana.abrir()"
            ],
            hint: "¿Se queja una vez o dos?"
          },
          teaches: ["una-funcion-por-boton"]
        },
        {
          title: "Un nombre para cada cosa",
          text: "El botón es una cosa y la función, un verbo: apagar es el botón y oscurecer, lo que hace. Con el mismo nombre para los dos, uno tapa al otro y aparece un error.",
          teaches: ["una-funcion-por-boton"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 410,
      exercises: [
        {
          kind: "predict_output",
          id: "int-cuando-tocan-5-e1",
          prompt: "Alguien toca el botón que dice Dulce. ¿Qué se escribe?",
          code: [
            "IMPORTAR pantalla",
            "FUNCION servirMate(evento)",
            '  ESCRIBIR "Amargo, como la vida"',
            "FIN FUNCION",
            "FUNCION retar(evento)",
            '  ESCRIBIR "Acá no se toma dulce"',
            "FIN FUNCION",
            'ronda <- NUEVO pantalla.Ventana("Ronda de mate")',
            'uno <- NUEVO pantalla.Boton("Dulce")',
            'dos <- NUEVO pantalla.Boton("Amargo")',
            "ronda.agregar(uno)",
            "ronda.agregar(dos)",
            'dos.cuando("tocar", servirMate)',
            'uno.cuando("tocar", retar)',
            "ronda.abrir()"
          ],
          acceptedOutputs: ["Acá no se toma dulce"],
          explanation: "Dulce es el botón uno, y para él se registró retar. El error típico es unir el primer botón con la primera función.",
          concept: "una-funcion-por-boton",
          requires: [...BUTTON, "registrar-funcion", "recibir-evento"]
        },
        {
          kind: "mc",
          id: "int-cuando-tocan-5-e2",
          prompt: 'Hay dos botones: verde y rojo. El programa hace verde.cuando("tocar", aceptar) y después verde.cuando("tocar", rechazar). ¿Qué pasa al tocar el rojo?',
          options: [
            "Corre rechazar, que quedó segunda",
            "Corren las dos funciones, en orden",
            "Da un error porque falta un botón",
            "Nada: no tiene funciones registradas"
          ],
          correctIndex: 3,
          explanation: "Las dos se registraron en el botón verde, y el rojo quedó sin ninguna. El error típico es copiar la línea y olvidarse de cambiar el botón.",
          concept: "una-funcion-por-boton",
          requires: ["mensaje", "registrar-funcion"]
        },
        {
          kind: "write_code",
          id: "int-cuando-tocan-5-e3",
          prompt: 'Terminá el timbre. Al tocar casa se escribe "Ya va", y al tocar vecina, "No hay nadie". Faltan las dos funciones y registrar cada una.',
          starter: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Portero eléctrico")',
            'casa <- NUEVO pantalla.Boton("Mi casa")',
            'vecina <- NUEVO pantalla.Boton("La vecina")',
            "ventana.agregar(casa)",
            "ventana.agregar(vecina)",
            "ventana.abrir()"
          ],
          scenes: [
            {
              steps: [
                { send: { type: "touch", piece: "casa", x: 5, y: 5 } },
                { see: { "@window": { output: ["Ya va"] } } },
                { send: { type: "touch", piece: "vecina", x: 5, y: 5 } },
                { see: { "@window": { output: ["Ya va", "No hay nadie"] } } }
              ]
            },
            {
              steps: [
                { send: { type: "touch", piece: "vecina", x: 5, y: 5 } },
                { send: { type: "touch", piece: "vecina", x: 5, y: 5 } },
                { see: { "@window": { output: ["No hay nadie", "No hay nadie"] } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            "FUNCION contestar(evento)",
            '  ESCRIBIR "Ya va"',
            "FIN FUNCION",
            "FUNCION esconderse(evento)",
            '  ESCRIBIR "No hay nadie"',
            "FIN FUNCION",
            'ventana <- NUEVO pantalla.Ventana("Portero eléctrico")',
            'casa <- NUEVO pantalla.Boton("Mi casa")',
            'vecina <- NUEVO pantalla.Boton("La vecina")',
            "ventana.agregar(casa)",
            "ventana.agregar(vecina)",
            'casa.cuando("tocar", contestar)',
            'vecina.cuando("tocar", esconderse)',
            "ventana.abrir()"
          ],
          explanation: "Cada botón registra su función por el nombre, sin paréntesis. El error típico es registrar las dos en el mismo botón.",
          concept: "una-funcion-por-boton",
          requires: [...BUTTON, "registrar-funcion", "recibir-evento", "registrar-no-es-llamar"]
        }
      ]
    }
  ]
};
