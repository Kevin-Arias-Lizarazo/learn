import type { Topic } from "@learn/shared";

/** What a program with a button that changes a text needs. */
const CHANGES = [
  "importar-modulo",
  "pieza-ventana",
  "agregar-pieza",
  "abrir-ventana",
  "cambiar-pieza",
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

/** Cambiar lo que se ve */
export const cambiarLoQueSeVe: Topic = {
  id: "int-cambiar",
  title: "Cambiar lo que se ve",
  description: "Que una función use y cambie lo que está afuera de ella.",
  lessons: [
    {
      id: "int-cambiar-1",
      title: "El contador de mates",
      summary: "Cada toque corre la función, y lo que se guardó afuera sigue ahí.",
      cards: [
        {
          title: "Cambiar en vez de escribir",
          text: "Una función registrada también puede cambiar una pieza: le da otro texto, y la ventana lo muestra enseguida. Después de USA van los nombres de afuera que la función va a tocar.",
          teaches: ["usa"]
        },
        {
          title: "¿Cuántos van?",
          text: "El contador arranca en cero y suma uno por toque. A los diez, opina. ¿Qué va a decir después de dos toques? Contestá y probalo. Y animate a llegar a diez.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "mates <- 0",
              'ventana <- NUEVO pantalla.Ventana("Contador de mates")',
              'aviso <- NUEVO pantalla.Texto("Todavía ninguno")',
              'cebar <- NUEVO pantalla.Boton("Tomé otro")',
              "ventana.agregar(aviso)",
              "ventana.agregar(cebar)",
              "FUNCION contar(evento) USA mates, aviso",
              "  mates <- mates + 1",
              '  aviso.texto <- "Van " + mates',
              "  SI mates >= 10 ENTONCES",
              '    aviso.texto <- "Van " + mates + ". Hoy no dormís."',
              "  FIN SI",
              "FIN FUNCION",
              'cebar.cuando("tocar", contar)',
              "ventana.abrir()"
            ],
            hint: "Dos toques primero. Después, los otros ocho."
          },
          teaches: ["estado-entre-toques", "usa"]
        },
        {
          title: "Dónde vive la cuenta",
          text: "mates está afuera de la función y se crea una sola vez. La función termina en cada toque, pero mates sigue guardado. Por eso el toque siguiente encuentra lo que dejó el anterior.",
          teaches: ["estado-entre-toques"]
        }
      ],
      soundscape: "memory",
      difficulty: 411,
      exercises: [
        {
          kind: "predict_output",
          id: "int-cambiar-1-e1",
          prompt: "Alguien toca el botón tres veces. ¿Qué dice el texto aviso?",
          code: [
            "IMPORTAR pantalla",
            "pulgas <- 5",
            'ventana <- NUEVO pantalla.Ventana("Mi perro")',
            'aviso <- NUEVO pantalla.Texto("Se rasca")',
            'mimar <- NUEVO pantalla.Boton("Acariciar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(mimar)",
            "FUNCION saltar(evento) USA pulgas, aviso",
            "  pulgas <- pulgas + 2",
            '  aviso.texto <- "Pulgas: " + pulgas',
            "FIN FUNCION",
            'mimar.cuando("tocar", saltar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Pulgas: 11"],
          explanation: "Arranca en 5 y suma 2 en cada toque: 7, 9 y 11. El error típico es empezar de cero otra vez con cada toque.",
          concept: "estado-entre-toques",
          requires: [...CHANGES, "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-cambiar-1-e2",
          prompt: "Un botón suma puntos en la variable puntos, que se crea afuera de la función. ¿Por qué el segundo toque se acuerda del primero?",
          options: [
            "Porque la función sigue corriendo entre toques",
            "Porque el botón cuenta sus propios toques",
            "Porque puntos está afuera y sigue guardada",
            "Porque la ventana vuelve a correr el programa"
          ],
          correctIndex: 2,
          explanation: "La función termina en cada toque; lo de afuera queda. El error típico es creer que la función sigue viva esperando.",
          concept: "estado-entre-toques",
          requires: ["registrar-funcion", "funcion", "variables"]
        },
        {
          kind: "fill_blank",
          id: "int-cambiar-1-e3",
          prompt: "Completá para que, al tocar el botón, el cartel de la ventana diga Abierto:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'local <- NUEVO pantalla.Ventana("Panadería")',
            'cartel <- NUEVO pantalla.Texto("Cerrado")',
            'llave <- NUEVO pantalla.Boton("Girar la llave")',
            "local.agregar(cartel)",
            "local.agregar(llave)",
            "FUNCION abrirLocal(evento) USA cartel",
            '  ___ "Abierto"',
            "FIN FUNCION",
            'llave.cuando("tocar", abrirLocal)',
            "local.abrir()"
          ],
          blanks: [{ options: ["cartel <-", "cartel.texto <-", "ESCRIBIR"], correctIndex: 1 }],
          explanation: "Se cambia el atributo texto de la pieza. El error típico es guardar el texto en cartel, que pisa la variable y no cambia lo que se ve.",
          concept: "cambiar-pieza",
          requires: [...CHANGES, "escribir-salida"]
        }
      ]
    },
    {
      id: "int-cambiar-2",
      title: "Pedir permiso",
      summary: "Una función usa lo de afuera solo si lo nombra en USA.",
      cards: [
        {
          title: "Se abre bien, y después...",
          text: "Es el mismo contador, pero sin la parte de USA. La ventana se abre sin quejarse. Ahora tocá el botón y leé el error.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "mates <- 0",
              'ventana <- NUEVO pantalla.Ventana("Contador de mates")',
              'aviso <- NUEVO pantalla.Texto("Todavía ninguno")',
              'cebar <- NUEVO pantalla.Boton("Tomé otro")',
              "ventana.agregar(aviso)",
              "ventana.agregar(cebar)",
              "FUNCION contar(evento)",
              "  mates <- mates + 1",
              '  aviso.texto <- "Van " + mates',
              "FIN FUNCION",
              'cebar.cuando("tocar", contar)',
              "ventana.abrir()"
            ],
            hint: "¿Por qué falla recién con el toque?",
            fails: "name-outside"
          },
          teaches: ["usa"]
        },
        {
          title: "mates existe, pero afuera",
          text: "Una función es un cuarto con la puerta cerrada: conoce lo que recibe y lo que crea. Lo de afuera lo usa solo si lo dice. Sin USA, adentro nadie sabe qué es mates.",
          teaches: ["usa"]
        },
        {
          title: "Cómo se dice",
          text: "USA va en la misma línea que la función, con los nombres separados por comas. Van las variables y también las piezas, que están guardadas en variables.",
          code: ["FUNCION contar(evento) USA mates, aviso"],
          teaches: ["usa"]
        },
        {
          title: "Un error que duerme",
          text: "El programa abrió bien porque la función todavía no había corrido. Una ventana que se abre no está probada: hay que tocar cada botón.",
          teaches: ["error-al-tocar"]
        }
      ],
      soundscape: "terminal",
      difficulty: 412,
      exercises: [
        {
          kind: "mc",
          id: "int-cambiar-2-e1",
          prompt: 'Un programa hace vidas <- 3 afuera de sus funciones. Al tocar un botón sale "vidas está afuera de esta función, y la función no dice que lo usa". ¿Qué falta?',
          options: [
            "Guardar vidas en un texto de la ventana",
            "Nombrar vidas en el USA de la función",
            "Mover vidas debajo de la función",
            "Poner vidas entre comillas en la función"
          ],
          correctIndex: 1,
          explanation: "vidas existe afuera, y la función no dijo que la usa. El error típico es buscar el problema donde se guardó el 3, que está bien.",
          concept: "usa",
          requires: ["asignacion", "funcion", "registrar-funcion"]
        },
        {
          kind: "fill_blank",
          id: "int-cambiar-2-e2",
          prompt: "Completá para que el marcador funcione al tocar el botón:",
          codeTemplate: [
            "IMPORTAR pantalla",
            "goles <- 0",
            'ventana <- NUEVO pantalla.Ventana("Solteros contra casados")',
            'tablero <- NUEVO pantalla.Texto("0")',
            'gol <- NUEVO pantalla.Boton("Gol")',
            "ventana.agregar(tablero)",
            "ventana.agregar(gol)",
            "FUNCION anotar(evento) USA ___",
            "  goles <- goles + 1",
            '  tablero.texto <- "Van " + goles',
            "FIN FUNCION",
            'gol.cuando("tocar", anotar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["goles", "tablero", "goles, tablero"], correctIndex: 2 }],
          explanation: "La función toca dos cosas de afuera y las dos se nombran. El error típico es olvidarse de la pieza, que también es una variable.",
          concept: "usa",
          requires: [...CHANGES, "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-cambiar-2-e3",
          prompt: "Una ventana se abre sin errores, pero un botón falla al tocarlo. ¿Por qué no falló al abrir?",
          options: [
            "Porque la función no había corrido todavía",
            "Porque al abrir solo se revisan las piezas",
            "Porque el botón se agregó después de abrir",
            "Porque el botón se había registrado mal"
          ],
          correctIndex: 0,
          explanation: "Las líneas de adentro se leen recién cuando la función corre. El error típico es dar por probado un programa porque abrió.",
          concept: "error-al-tocar",
          requires: ["registrar-funcion", "abrir-ventana", "funcion"]
        }
      ]
    },
    {
      id: "int-cambiar-3",
      title: "Nunca pasa de uno",
      summary: "Lo que se crea adentro de la función empieza de nuevo en cada toque.",
      cards: [
        {
          title: "Un contador con mala memoria",
          text: "Alguien quiso ser prolijo y puso el cero adentro de la función. No hay ningún error. Decí qué va a mostrar después de cinco toques, y probalo.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "mates <- 0",
              'ventana <- NUEVO pantalla.Ventana("Contador de mates")',
              'aviso <- NUEVO pantalla.Texto("Todavía ninguno")',
              'cebar <- NUEVO pantalla.Boton("Tomé otro")',
              "ventana.agregar(aviso)",
              "ventana.agregar(cebar)",
              "FUNCION contar(evento) USA mates, aviso",
              "  mates <- 0",
              "  mates <- mates + 1",
              '  aviso.texto <- "Van " + mates',
              "FIN FUNCION",
              'cebar.cuando("tocar", contar)',
              "ventana.abrir()"
            ],
            hint: "Seguí las tres líneas de adentro, en orden, dos veces."
          },
          teaches: ["una-vez-o-cada-toque"]
        },
        {
          title: "Cada toque empieza de cero",
          text: "En cada toque corren todas las líneas de la función: pone cero, suma uno y muestra uno. Lo que tiene que pasar una sola vez va afuera. Lo que se repite en cada toque va adentro.",
          teaches: ["una-vez-o-cada-toque"]
        },
        {
          title: "Dos variables, un solo nombre",
          text: "sumar guarda en mates sin nombrarla en USA. Eso crea otra mates, que vive solo adentro. Tocá primero Sumar y después Mostrar. ¿Qué número sale?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "mates <- 0",
              'ventana <- NUEVO pantalla.Ventana("Dos mates")',
              'mas <- NUEVO pantalla.Boton("Sumar")',
              'ver <- NUEVO pantalla.Boton("Mostrar")',
              "ventana.agregar(mas)",
              "ventana.agregar(ver)",
              "FUNCION sumar(evento)",
              "  mates <- 1",
              "FIN FUNCION",
              "FUNCION mostrar(evento) USA mates",
              "  ESCRIBIR mates",
              "FIN FUNCION",
              'mas.cuando("tocar", sumar)',
              'ver.cuando("tocar", mostrar)',
              "ventana.abrir()"
            ],
            hint: "El de afuera ni se enteró."
          },
          teaches: ["variable-de-adentro"]
        },
        {
          title: "Este no avisa",
          text: "Leer algo de afuera sin USA da un error. Guardar no: se crea una variable de adentro, que desaparece cuando la función termina. Si un cambio \"no queda\", mirá si falta ese nombre en USA.",
          teaches: ["variable-de-adentro"]
        }
      ],
      soundscape: "memory",
      difficulty: 413,
      exercises: [
        {
          kind: "predict_output",
          id: "int-cambiar-3-e1",
          prompt: "Alguien toca el botón cuatro veces. ¿Qué dice el texto aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Alcancía")',
            'aviso <- NUEVO pantalla.Texto("Vacía")',
            'moneda <- NUEVO pantalla.Boton("Poner 10")',
            "ventana.agregar(aviso)",
            "ventana.agregar(moneda)",
            "FUNCION ahorrar(evento) USA aviso",
            "  total <- 0",
            "  total <- total + 10",
            '  aviso.texto <- "Tenés " + total',
            "FIN FUNCION",
            'moneda.cuando("tocar", ahorrar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Tenés 10"],
          explanation: "total vuelve a cero en cada toque, así que nunca pasa de 10. El error típico es sumar los cuatro toques y responder 40.",
          concept: "una-vez-o-cada-toque",
          requires: [...CHANGES, "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-cambiar-3-e2",
          prompt: "La línea risas <- 0 está adentro de la función del botón, y la cuenta nunca pasa de 1. ¿Cómo lo arreglás?",
          options: [
            "Pasar esa línea al final de la función",
            "Registrar la función dos veces",
            "Cambiarla por risas <- 1 en la función",
            "Sacarla afuera, antes de la función"
          ],
          correctIndex: 3,
          explanation: "El cero tiene que ponerse una sola vez, al empezar el programa. El error típico es moverlo adentro mismo, donde igual corre en cada toque.",
          concept: "una-vez-o-cada-toque",
          requires: ["asignacion", "registrar-funcion", "funcion"]
        },
        {
          kind: "predict_output",
          id: "int-cambiar-3-e3",
          prompt: "Alguien toca perder y después toca contar. ¿Qué número se escribe?",
          code: [
            "IMPORTAR pantalla",
            "vidas <- 7",
            'ventana <- NUEVO pantalla.Ventana("Gato")',
            'perder <- NUEVO pantalla.Boton("Saltar del techo")',
            'contar <- NUEVO pantalla.Boton("Contar vidas")',
            "ventana.agregar(perder)",
            "ventana.agregar(contar)",
            "FUNCION caer(evento)",
            "  vidas <- 6",
            "FIN FUNCION",
            "FUNCION decir(evento) USA vidas",
            "  ESCRIBIR vidas",
            "FIN FUNCION",
            'perder.cuando("tocar", caer)',
            'contar.cuando("tocar", decir)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["7"],
          explanation: "caer no nombra vidas en USA, así que guarda el 6 en una variable suya. El error típico es creer que cambió la de afuera.",
          concept: "variable-de-adentro",
          requires: [...CHANGES, "escribir-salida"]
        },
        {
          kind: "mc",
          id: "int-cambiar-3-e4",
          prompt: "Una función guarda un valor en premio, que también existe afuera, y no la nombra en USA. ¿Qué pasa?",
          options: [
            "Da un error al abrir la ventana",
            "Cambia el valor de la de afuera",
            "Crea otra premio, que vive adentro",
            "Guarda el valor en las dos a la vez"
          ],
          correctIndex: 2,
          explanation: "Sin USA, guardar crea una variable de la función y la de afuera queda igual. El error típico es esperar un aviso, que no llega.",
          concept: "variable-de-adentro",
          requires: ["usa", "funcion"]
        }
      ]
    },
    {
      id: "int-cambiar-4",
      title: "Volver a cero",
      summary: "Dos funciones pueden usar la misma variable; lo que se ve hay que cambiarlo aparte.",
      cards: [
        {
          title: "Dos botones, una cuenta",
          text: "Agreguemos un botón que olvida todo. Las dos funciones nombran mates en USA, así que tocan la misma. Sumá tres mates y después volvé a cero. ¿Qué dice el aviso?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "mates <- 0",
              'ventana <- NUEVO pantalla.Ventana("Contador de mates")',
              'aviso <- NUEVO pantalla.Texto("Van 0")',
              'cebar <- NUEVO pantalla.Boton("Tomé otro")',
              'cero <- NUEVO pantalla.Boton("Acá no pasó nada")',
              "ventana.agregar(aviso)",
              "ventana.agregar(cebar)",
              "ventana.agregar(cero)",
              "FUNCION contar(evento) USA mates, aviso",
              "  mates <- mates + 1",
              '  aviso.texto <- "Van " + mates',
              "FIN FUNCION",
              "FUNCION borrar(evento) USA mates",
              "  mates <- 0",
              "FIN FUNCION",
              'cebar.cuando("tocar", contar)',
              'cero.cuando("tocar", borrar)',
              "ventana.abrir()"
            ],
            hint: "Después del cero, tocá otra vez Tomé otro."
          },
          teaches: ["compartir-variable", "variable-y-texto"]
        },
        {
          title: "El aviso quedó atrasado",
          text: "La cuenta volvió a cero, pero el aviso siguió diciendo \"Van 3\". Nadie se lo cambió: su texto se armó en el toque anterior y quedó así. Cambiar la variable no cambia la pieza.",
          teaches: ["variable-y-texto"]
        },
        {
          title: "Las dos cosas",
          text: "La función que cambia la cuenta también cambia el aviso, y nombra a los dos en USA. Mejor todavía: una función que muestra, y las otras la llaman.",
          code: [
            "FUNCION mostrar() USA mates, aviso",
            '  aviso.texto <- "Van " + mates',
            "FIN FUNCION"
          ],
          teaches: ["variable-y-texto"]
        }
      ],
      soundscape: "engine",
      difficulty: 414,
      exercises: [
        {
          kind: "predict_output",
          id: "int-cambiar-4-e1",
          prompt: "Alguien toca comer dos veces y después toca dieta. ¿Qué dice el texto aviso?",
          code: [
            "IMPORTAR pantalla",
            "ñoquis <- 0",
            'ventana <- NUEVO pantalla.Ventana("Día 29")',
            'aviso <- NUEVO pantalla.Texto("Con hambre")',
            'comer <- NUEVO pantalla.Boton("Comer uno")',
            'dieta <- NUEVO pantalla.Boton("Empezar de nuevo")',
            "ventana.agregar(aviso)",
            "ventana.agregar(comer)",
            "ventana.agregar(dieta)",
            "FUNCION tragar(evento) USA ñoquis, aviso",
            "  ñoquis <- ñoquis + 1",
            '  aviso.texto <- "Comí " + ñoquis',
            "FIN FUNCION",
            "FUNCION negar(evento) USA ñoquis",
            "  ñoquis <- 0",
            "FIN FUNCION",
            'comer.cuando("tocar", tragar)',
            'dieta.cuando("tocar", negar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Comí 2"],
          explanation: "negar cambia la cuenta y no toca el aviso, que queda como estaba. El error típico es creer que el texto sigue solo a la variable.",
          concept: "variable-y-texto",
          requires: [...CHANGES, "compartir-variable", "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-cambiar-4-e2",
          prompt: "Tocás Borrar: la cuenta vuelve a 0, pero el aviso sigue diciendo 8. ¿Qué le falta a la función de Borrar?",
          options: [
            "Darle otro texto al aviso",
            "Volver a abrir la ventana",
            "Crear la variable de nuevo",
            "Registrarse en los dos botones"
          ],
          correctIndex: 0,
          explanation: "La variable y el texto son dos cosas, y hay que cambiar las dos. El error típico es esperar que el aviso se entere solo.",
          concept: "variable-y-texto",
          requires: ["registrar-funcion", "cambiar-pieza"]
        },
        {
          kind: "predict_output",
          id: "int-cambiar-4-e3",
          prompt: "Alguien toca subir dos veces, después bajar y otra vez subir. ¿Qué dice el texto aviso?",
          code: [
            "IMPORTAR pantalla",
            "piso <- 1",
            'ventana <- NUEVO pantalla.Ventana("Ascensor")',
            'aviso <- NUEVO pantalla.Texto("Piso 1")',
            'subir <- NUEVO pantalla.Boton("Subir")',
            'bajar <- NUEVO pantalla.Boton("A la calle")',
            "ventana.agregar(aviso)",
            "ventana.agregar(subir)",
            "ventana.agregar(bajar)",
            "FUNCION elevar(evento) USA piso, aviso",
            "  piso <- piso + 1",
            '  aviso.texto <- "Piso " + piso',
            "FIN FUNCION",
            "FUNCION salir(evento) USA piso, aviso",
            "  piso <- 1",
            '  aviso.texto <- "Piso " + piso',
            "FIN FUNCION",
            'subir.cuando("tocar", elevar)',
            'bajar.cuando("tocar", salir)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Piso 2"],
          explanation: "Sube a 3, vuelve a 1 y sube a 2: las dos funciones usan la misma variable. El error típico es seguir desde 3, como si cada botón tuviera su piso.",
          concept: "compartir-variable",
          requires: [...CHANGES, "expresiones-aritmeticas"]
        },
        {
          kind: "write_code",
          id: "int-cambiar-4-e4",
          prompt: 'Agregale a este contador otro botón, en la variable cero y con el texto que quieras. Al tocarlo, la cuenta vuelve a 0 y aviso dice "Van 0".',
          starter: [
            "IMPORTAR pantalla",
            "mates <- 0",
            'ventana <- NUEVO pantalla.Ventana("Contador de mates")',
            'aviso <- NUEVO pantalla.Texto("Van 0")',
            'cebar <- NUEVO pantalla.Boton("Tomé otro")',
            "ventana.agregar(aviso)",
            "ventana.agregar(cebar)",
            "FUNCION contar(evento) USA mates, aviso",
            "  mates <- mates + 1",
            '  aviso.texto <- "Van " + mates',
            "FIN FUNCION",
            'cebar.cuando("tocar", contar)',
            "ventana.abrir()"
          ],
          scenes: [
            {
              steps: [
                { send: { type: "touch", piece: "cebar", x: 5, y: 5 } },
                { send: { type: "touch", piece: "cebar", x: 5, y: 5 } },
                { see: { aviso: { text: "Van 2" } } },
                { send: { type: "touch", piece: "cero", x: 5, y: 5 } },
                { see: { aviso: { text: "Van 0" } } },
                { send: { type: "touch", piece: "cebar", x: 5, y: 5 } },
                { see: { aviso: { text: "Van 1" } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            "mates <- 0",
            'ventana <- NUEVO pantalla.Ventana("Contador de mates")',
            'aviso <- NUEVO pantalla.Texto("Van 0")',
            'cebar <- NUEVO pantalla.Boton("Tomé otro")',
            'cero <- NUEVO pantalla.Boton("Volver a cero")',
            "ventana.agregar(aviso)",
            "ventana.agregar(cebar)",
            "ventana.agregar(cero)",
            "FUNCION contar(evento) USA mates, aviso",
            "  mates <- mates + 1",
            '  aviso.texto <- "Van " + mates',
            "FIN FUNCION",
            "FUNCION borrar(evento) USA mates, aviso",
            "  mates <- 0",
            '  aviso.texto <- "Van " + mates',
            "FIN FUNCION",
            'cebar.cuando("tocar", contar)',
            'cero.cuando("tocar", borrar)',
            "ventana.abrir()"
          ],
          explanation: "La función nueva cambia la cuenta y el aviso, y nombra a los dos en USA. El error típico es cambiar solo el texto: el toque siguiente sigue desde la cuenta vieja.",
          concept: "variable-y-texto",
          requires: [...CHANGES, "compartir-variable", "expresiones-aritmeticas", "una-funcion-por-boton"]
        }
      ]
    },
    {
      id: "int-cambiar-5",
      title: "Quedan dos alfajores",
      summary: "Qué se recuerda, qué se ve y quién lo cambia.",
      cards: [
        {
          title: "Tres preguntas",
          text: "Antes de escribir: ¿qué hay que recordar entre toques? Va en una variable de afuera. ¿Qué se ve? Va en una pieza. ¿Quién lo cambia? Una función, que nombra a las dos en USA.",
          teaches: ["planear-ventana"]
        },
        {
          title: "La fama",
          text: "Buscá acá las tres respuestas antes de tocar. Después tocá tres veces y fijate si la cuenta te da igual.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "seguidores <- 3",
              'ventana <- NUEVO pantalla.Ventana("Mi fama")',
              'numero <- NUEVO pantalla.Texto("3: mamá, papá y un robot")',
              'publicar <- NUEVO pantalla.Boton("Subir foto del gato")',
              "ventana.agregar(numero)",
              "ventana.agregar(publicar)",
              "FUNCION crecer(evento) USA seguidores, numero",
              "  seguidores <- seguidores * 2",
              '  numero.texto <- "Ya son " + seguidores',
              "FIN FUNCION",
              'publicar.cuando("tocar", crecer)',
              "ventana.abrir()"
            ],
            hint: "Con el tercer toque se duplica por tercera vez."
          },
          teaches: ["planear-ventana"]
        },
        {
          title: "Primero la cuenta, después el texto",
          text: "El orden de adentro importa. Si armás el texto antes de cambiar la cuenta, el aviso va siempre un toque atrasado, como el que se ríe tarde de un chiste.",
          teaches: ["planear-ventana"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 415,
      exercises: [
        {
          kind: "mc",
          id: "int-cambiar-5-e1",
          prompt: "Vas a hacer una ventana que cuenta estornudos con un botón. ¿Qué tiene que estar afuera de la función?",
          options: [
            "La línea que suma un estornudo",
            "La cantidad de estornudos, en 0",
            "La línea que cambia el texto",
            "El evento que llega con el toque"
          ],
          correctIndex: 1,
          explanation: "Lo que se recuerda entre toques se crea una sola vez, afuera. El error típico es ponerlo adentro, donde vuelve a cero cada vez.",
          concept: "planear-ventana",
          requires: ["registrar-funcion", "una-vez-o-cada-toque"]
        },
        {
          kind: "fill_blank",
          id: "int-cambiar-5-e2",
          prompt: "Completá las dos líneas para que el aviso muestre siempre la cuenta al día:",
          codeTemplate: [
            "IMPORTAR pantalla",
            "globos <- 5",
            'ventana <- NUEVO pantalla.Ventana("Cumpleaños")',
            'aviso <- NUEVO pantalla.Texto("Hay 5")',
            'pinchar <- NUEVO pantalla.Boton("Pinchar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(pinchar)",
            "FUNCION explotar(evento) USA globos, aviso",
            "  ___",
            "  ___",
            "FIN FUNCION",
            'pinchar.cuando("tocar", explotar)',
            "ventana.abrir()"
          ],
          blanks: [
            { options: ['aviso.texto <- "Hay " + globos', "globos <- globos - 1", "globos <- 4"], correctIndex: 1 },
            { options: ['aviso.texto <- "Hay " + globos', "globos <- globos - 1", 'aviso <- "Hay " + globos'], correctIndex: 0 }
          ],
          explanation: "Primero cambia la cuenta y después se arma el texto con ella. El error típico es escribirlas al revés, y el aviso queda un toque atrasado.",
          concept: "planear-ventana",
          requires: [...CHANGES, "expresiones-aritmeticas"]
        },
        {
          kind: "write_code",
          id: "int-cambiar-5-e3",
          prompt: 'Contá los alfajores. Cada vez que se toca comer, queda uno menos y aviso dice cuántos hay, así: "Quedan 1. Te vi." Falta lo que usa la función y lo que va adentro.',
          starter: [
            "IMPORTAR pantalla",
            "quedan <- 2",
            'ventana <- NUEVO pantalla.Ventana("Alfajores")',
            'aviso <- NUEVO pantalla.Texto("Quedan 2")',
            'comer <- NUEVO pantalla.Boton("Comer uno")',
            "ventana.agregar(aviso)",
            "ventana.agregar(comer)",
            "FUNCION morder(evento)",
            "",
            "FIN FUNCION",
            'comer.cuando("tocar", morder)',
            "ventana.abrir()"
          ],
          scenes: [
            {
              steps: [
                { see: { aviso: { text: "Quedan 2" } } },
                { send: { type: "touch", piece: "comer", x: 5, y: 5 } },
                { see: { aviso: { text: "Quedan 1. Te vi." } } },
                { send: { type: "touch", piece: "comer", x: 5, y: 5 } },
                { see: { aviso: { text: "Quedan 0. Te vi." } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            "quedan <- 2",
            'ventana <- NUEVO pantalla.Ventana("Alfajores")',
            'aviso <- NUEVO pantalla.Texto("Quedan 2")',
            'comer <- NUEVO pantalla.Boton("Comer uno")',
            "ventana.agregar(aviso)",
            "ventana.agregar(comer)",
            "FUNCION morder(evento) USA quedan, aviso",
            "  quedan <- quedan - 1",
            '  aviso.texto <- "Quedan " + quedan + ". Te vi."',
            "FIN FUNCION",
            'comer.cuando("tocar", morder)',
            "ventana.abrir()"
          ],
          explanation: "Se nombran quedan y aviso en USA, se resta uno y con eso se arma el texto. El error típico es armar el texto antes de restar.",
          concept: "planear-ventana",
          requires: [...CHANGES, "expresiones-aritmeticas", "variable-y-texto"]
        }
      ]
    }
  ]
};
