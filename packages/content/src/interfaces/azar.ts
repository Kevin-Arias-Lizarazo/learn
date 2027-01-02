import type { Topic } from "@learn/shared";

/** What any program needs when it changes a piece by chance. */
const CHANCE = [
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
  "usa",
  "modulo-azar"
];

/** Que elija la suerte */
export const queElijaLaSuerte: Topic = {
  id: "int-azar",
  title: "Que elija la suerte",
  description: "Programas que no hacen siempre lo mismo.",
  lessons: [
    {
      id: "int-azar-1",
      title: "La máquina de excusas",
      summary: "azar.elegir devuelve uno de los elementos de una lista.",
      cards: [
        {
          title: "Por qué llegaste tarde",
          text: "Esta máquina inventa excusas. Leé la lista y decí qué puede salir al tocar el botón, y qué no puede salir nunca. Después tocá varias veces.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "IMPORTAR azar",
              'ventana <- NUEVO pantalla.Ventana("Llegué tarde porque...")',
              'aviso <- NUEVO pantalla.Texto("Tocá y te salvo")',
              'inventar <- NUEVO pantalla.Boton("Inventar")',
              "ventana.agregar(aviso)",
              "ventana.agregar(inventar)",
              'excusas <- ["Me dormí", "Me siguió un ganso", "El ascensor opinaba"]',
              "FUNCION salvar(evento) USA aviso, excusas",
              "  aviso.texto <- azar.elegir(excusas)",
              "FIN FUNCION",
              'inventar.cuando("tocar", salvar)',
              "ventana.abrir()"
            ],
            hint: "Agregá tu mejor excusa a la lista."
          },
          teaches: ["modulo-azar"]
        },
        {
          title: "Un módulo para la suerte",
          text: "IMPORTAR azar trae otra caja, la de la suerte. azar.elegir(lista) devuelve uno de los elementos y deja la lista como estaba. No sabés cuál va a ser, pero sí cuáles pueden ser.",
          teaches: ["modulo-azar"]
        },
        {
          title: "La suerte no tiene memoria",
          text: "Puede salir dos veces seguidas la misma excusa. No es un error: cada vez se elige entre todas, sin mirar qué salió antes.",
          teaches: ["azar-sin-memoria"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 426,
      exercises: [
        {
          kind: "mc",
          id: "int-azar-1-e1",
          prompt: "La lista gustos tiene \"limón\", \"menta\" y \"sambayón\". El programa pone en un aviso azar.elegir(gustos). ¿Qué no puede salir nunca?",
          options: ["sambayón", "limón", "limón y menta", "menta"],
          correctIndex: 2,
          explanation: "elegir devuelve un solo elemento, tal como está en la lista. El error típico es creer que puede mezclar dos.",
          concept: "modulo-azar",
          requires: ["mensaje", "listas"]
        },
        {
          kind: "fill_blank",
          id: "int-azar-1-e2",
          prompt: "Completá para que, al tocar, salga uno de los apodos de la lista:",
          codeTemplate: [
            "IMPORTAR pantalla",
            "IMPORTAR azar",
            'ventana <- NUEVO pantalla.Ventana("Apodos")',
            'aviso <- NUEVO pantalla.Texto("Sin apodo")',
            'bautizar <- NUEVO pantalla.Boton("Bautizar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(bautizar)",
            'apodos <- ["Fideo", "Tornillo", "Maestro"]',
            "FUNCION nombrar(evento) USA aviso, apodos",
            "  aviso.texto <- azar.elegir(___)",
            "FIN FUNCION",
            'bautizar.cuando("tocar", nombrar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ['"apodos"', "apodos", "apodos[1]"], correctIndex: 1 }],
          explanation: "elegir recibe la lista entera, guardada en apodos. El error típico es ponerle comillas: así llega un texto y no una lista.",
          concept: "modulo-azar",
          requires: [...CHANCE, "listas", "posicion-lista"]
        },
        {
          kind: "predict_output",
          id: "int-azar-1-e3",
          prompt: "Alguien toca el botón pedir una vez. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            "IMPORTAR azar",
            'ventana <- NUEVO pantalla.Ventana("Comedor escolar")',
            'aviso <- NUEVO pantalla.Texto("Menú variado")',
            'pedir <- NUEVO pantalla.Boton("Pedir postre")',
            "ventana.agregar(aviso)",
            "ventana.agregar(pedir)",
            'postres <- ["flan", "flan", "flan"]',
            "FUNCION servir(evento) USA aviso, postres",
            '  aviso.texto <- "Hoy hay " + azar.elegir(postres)',
            "FIN FUNCION",
            'pedir.cuando("tocar", servir)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Hoy hay flan"],
          explanation: "Elija el que elija, los tres son flan. El error típico es pensar que con azar nunca se puede saber qué sale.",
          concept: "modulo-azar",
          requires: [...CHANCE, "listas", "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-azar-1-e4",
          prompt: "Un programa elige al azar entre cuatro colores. Salió verde tres veces seguidas. ¿Qué puede pasar en la próxima?",
          options: [
            "Puede salir cualquiera, también verde",
            "Verde no, hasta que salgan los otros",
            "Verde seguro, porque está en racha",
            "Ninguno, porque verde ya se gastó"
          ],
          correctIndex: 0,
          explanation: "Cada vez se elige entre los cuatro, sin mirar lo anterior. El error típico es creer que la suerte tiene que emparejar.",
          concept: "azar-sin-memoria",
          requires: ["modulo-azar"]
        }
      ]
    },
    {
      id: "int-azar-2",
      title: "Cada caja se pide",
      summary: "Cada módulo lleva su IMPORTAR; azar.entre da un número entero.",
      cards: [
        {
          title: "La misma máquina, sin una línea",
          text: "Es la máquina de excusas con una línea menos. La ventana se abre lo más bien. Tocá el botón y leé qué dice el error.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Excusas rotas")',
              'aviso <- NUEVO pantalla.Texto("Tocá y te salvo")',
              'inventar <- NUEVO pantalla.Boton("Inventar")',
              "ventana.agregar(aviso)",
              "ventana.agregar(inventar)",
              'excusas <- ["Me dormí", "Me siguió un ganso"]',
              "FUNCION salvar(evento) USA aviso, excusas",
              "  aviso.texto <- azar.elegir(excusas)",
              "FIN FUNCION",
              'inventar.cuando("tocar", salvar)',
              "ventana.abrir()"
            ],
            hint: "Compará las primeras líneas con las de la máquina que andaba.",
            fails: "module-not-imported"
          },
          teaches: ["importar-cada-modulo"]
        },
        {
          title: "Una línea por módulo",
          text: "Traer pantalla no trae azar: son dos cajas distintas. Cada módulo que usás lleva su IMPORTAR, arriba de todo. Y su nombre va siempre adelante: azar.elegir, no elegir solo.",
          teaches: ["importar-cada-modulo"]
        },
        {
          title: "Un número entre dos",
          text: "azar.entre(1, 6) da un número entero del 1 al 6, y el 1 y el 6 también pueden salir. Es un dado. Tocalo hasta que salga un 6.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "IMPORTAR azar",
              'ventana <- NUEVO pantalla.Ventana("Dado")',
              'dado <- NUEVO pantalla.Boton("Tirar")',
              "ventana.agregar(dado)",
              "FUNCION tirar(evento) USA dado",
              "  dado.texto <- azar.entre(1, 6)",
              "FIN FUNCION",
              'dado.cuando("tocar", tirar)',
              "ventana.abrir()"
            ],
            hint: "¿Salió alguna vez un 0 o un 7?"
          },
          teaches: ["azar-entre"]
        }
      ],
      soundscape: "terminal",
      difficulty: 427,
      exercises: [
        {
          kind: "mc",
          id: "int-azar-2-e1",
          prompt: "Una ventana se abre bien. Al tocar su botón, el error dice: \"El nombre azar no está definido\". ¿Qué se arregla?",
          options: [
            "Guardar un número en una variable azar",
            "Poner azar en el USA de la función",
            "Escribir el nombre azar entre comillas",
            "Escribir IMPORTAR azar arriba de todo"
          ],
          correctIndex: 3,
          explanation: "azar es un módulo, y sin su línea no existe. El error típico es tratarlo como una variable y nombrarlo en USA.",
          concept: "importar-cada-modulo",
          requires: ["importar-modulo", "usa", "modulo-azar"]
        },
        {
          kind: "mc",
          id: "int-azar-2-e2",
          prompt: "¿Qué números puede dar azar.entre(1, 6)?",
          options: [
            "1, 2, 3, 4 y 5",
            "1, 2, 3, 4, 5 y 6",
            "2, 3, 4 y 5",
            "0, 1, 2, 3, 4, 5 y 6"
          ],
          correctIndex: 1,
          explanation: "Los dos números que le das también pueden salir. El error típico es leer \"entre\" como si las puntas no contaran.",
          concept: "azar-entre",
          requires: ["mensaje", "modulo-azar"]
        },
        {
          kind: "fill_blank",
          id: "int-azar-2-e3",
          prompt: "Completá para tirar un dado de veinte caras, numeradas desde el 1:",
          codeTemplate: [
            "IMPORTAR pantalla",
            "IMPORTAR azar",
            'ventana <- NUEVO pantalla.Ventana("Dado raro")',
            'dado <- NUEVO pantalla.Boton("Tirar")',
            "ventana.agregar(dado)",
            "FUNCION rodar(evento) USA dado",
            '  dado.texto <- "Salió " + azar.entre(___)',
            "FIN FUNCION",
            'dado.cuando("tocar", rodar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["1, 20", "0, 20", "20"], correctIndex: 0 }],
          explanation: "entre recibe el más chico y el más grande que pueden salir. El error típico es empezar en 0: serían veintiún números, y un dado no tiene cara 0.",
          concept: "azar-entre",
          requires: [...CHANCE, "expresiones-aritmeticas"]
        },
        {
          kind: "predict_output",
          id: "int-azar-2-e4",
          prompt: "Este dado es de un tramposo. Alguien toca tirar. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            "IMPORTAR azar",
            'ventana <- NUEVO pantalla.Ventana("Dado de confianza")',
            'aviso <- NUEVO pantalla.Texto("Apostá tranquilo")',
            'tirar <- NUEVO pantalla.Boton("Tirar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(tirar)",
            "FUNCION estafar(evento) USA aviso",
            '  aviso.texto <- "Salió el " + azar.entre(6, 6)',
            "FIN FUNCION",
            'tirar.cuando("tocar", estafar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Salió el 6"],
          explanation: "Entre 6 y 6 hay un solo número. El error típico es imaginar un dado común sin mirar qué números recibe entre.",
          concept: "azar-entre",
          requires: [...CHANCE, "expresiones-aritmeticas"]
        }
      ]
    },
    {
      id: "int-azar-3",
      title: "El dado que siempre saca lo mismo",
      summary: "Lo que está afuera de la función se sortea una sola vez.",
      cards: [
        {
          title: "Un dado aburrido",
          text: "Este dado importa azar, tira y muestra. No da ningún error. Tocalo diez veces y contá cuántos números distintos salieron.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "IMPORTAR azar",
              'ventana <- NUEVO pantalla.Ventana("Dado aburrido")',
              'aviso <- NUEVO pantalla.Texto("Tirá")',
              'dado <- NUEVO pantalla.Boton("🎲")',
              "ventana.agregar(aviso)",
              "ventana.agregar(dado)",
              "tirada <- azar.entre(1, 6)",
              "FUNCION mostrar(evento) USA aviso, tirada",
              '  aviso.texto <- "Salió " + tirada',
              "FIN FUNCION",
              'dado.cuando("tocar", mostrar)',
              "ventana.abrir()"
            ],
            hint: "Después pasá la línea de tirada adentro de la función y sacala de USA."
          },
          teaches: ["sortear-adentro"]
        },
        {
          title: "¿Cuándo se tiró?",
          text: "La tirada está afuera de la función, así que corrió una sola vez, antes de abrir la ventana. Los toques no tiran: muestran siempre aquel número.",
          teaches: ["sortear-adentro"]
        },
        {
          title: "Guardás el número, no el dado",
          text: "tirada no es un dado: es el número que salió. Para tener otro, hay que volver a pedírselo a azar. Si querés uno nuevo por toque, esa línea va adentro.",
          teaches: ["sortear-adentro"]
        },
        {
          title: "A veces conviene afuera",
          text: "Si jugás a adivinar un número secreto, no puede cambiar en cada toque. Ahí sortear una sola vez, afuera, es lo correcto. La pregunta es siempre la misma: ¿cada cuánto tiene que cambiar?",
          teaches: ["sortear-una-vez"]
        }
      ],
      soundscape: "memory",
      difficulty: 428,
      exercises: [
        {
          kind: "predict_output",
          id: "int-azar-3-e1",
          prompt: "Al arrancar el programa, azar.entre dio 4. Después alguien toca bolsa tres veces. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            "IMPORTAR azar",
            'ventana <- NUEVO pantalla.Ventana("Caramelos")',
            'aviso <- NUEVO pantalla.Texto("Meté la mano")',
            'bolsa <- NUEVO pantalla.Boton("Bolsa")',
            "ventana.agregar(aviso)",
            "ventana.agregar(bolsa)",
            "cuantos <- azar.entre(1, 6)",
            "FUNCION sacar(evento) USA aviso, cuantos",
            '  aviso.texto <- "Sacaste " + cuantos',
            "FIN FUNCION",
            'bolsa.cuando("tocar", sacar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Sacaste 4"],
          explanation: "El sorteo está afuera de la función y pasó una sola vez. El error típico es creer que cada toque vuelve a sortear porque el programa usa azar.",
          concept: "sortear-adentro",
          requires: [...CHANCE, "azar-entre", "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-azar-3-e2",
          prompt: "Un botón tiene que mostrar un número nuevo en cada toque, pero muestra siempre el mismo. ¿Dónde está la línea con azar.entre?",
          options: [
            "Adentro de la función, al principio",
            "Adentro de la función, al final",
            "Afuera, así que corre una sola vez",
            "En ningún lado: falta escribirla"
          ],
          correctIndex: 2,
          explanation: "Solo lo que está adentro de la función corre en cada toque. El error típico es buscar la culpa en azar, que hizo bien su única tirada.",
          concept: "sortear-adentro",
          requires: ["mensaje", "modulo-azar", "azar-entre", "registrar-funcion"]
        },
        {
          kind: "fill_blank",
          id: "int-azar-3-e3",
          prompt: "Completá para que cada toque saque un número nuevo:",
          codeTemplate: [
            "IMPORTAR pantalla",
            "IMPORTAR azar",
            'ventana <- NUEVO pantalla.Ventana("Turnos del dentista")',
            'aviso <- NUEVO pantalla.Texto("Sacá número")',
            'papel <- NUEVO pantalla.Boton("Sacar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(papel)",
            "numero <- azar.entre(1, 90)",
            "FUNCION cortar(evento) USA aviso, numero",
            "  numero <- ___",
            '  aviso.texto <- "Te toca el " + numero',
            "FIN FUNCION",
            'papel.cuando("tocar", cortar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["numero", "azar.entre(1, 90)", "90"], correctIndex: 1 }],
          explanation: "Para tener otro número hay que pedirlo otra vez. El error típico es usar el que ya estaba guardado, que no cambia solo.",
          concept: "sortear-adentro",
          requires: [...CHANCE, "azar-entre", "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-azar-3-e4",
          prompt: "¿Cuál de estos conviene sortear una sola vez, afuera de la función que corre en cada toque?",
          options: [
            "El número que sale en cada tiro del dado",
            "El chiste que aparece en cada toque",
            "El premio de cada vuelta de la ruleta",
            "El número secreto que hay que adivinar"
          ],
          correctIndex: 3,
          explanation: "El secreto tiene que ser el mismo durante toda la partida. El error típico es pensar que lo de azar va siempre adentro.",
          concept: "sortear-una-vez",
          requires: ["sortear-adentro"]
        }
      ]
    },
    {
      id: "int-azar-4",
      title: "El dado de veinte caras",
      summary: "Lo que sale se guarda antes de usarlo dos veces.",
      cards: [
        {
          title: "Un dado con opiniones",
          text: "Ahora la tirada está adentro, y el dado opina cuando sale un 6. Cambialo para que tenga veinte caras y festeje solo con el 20.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "IMPORTAR azar",
              'ventana <- NUEVO pantalla.Ventana("Dado con opiniones")',
              'aviso <- NUEVO pantalla.Texto("Tirá")',
              'dado <- NUEVO pantalla.Boton("🎲")',
              "ventana.agregar(aviso)",
              "ventana.agregar(dado)",
              "FUNCION tirar(evento) USA aviso",
              "  tirada <- azar.entre(1, 6)",
              '  aviso.texto <- "Salió " + tirada',
              "  SI tirada == 6 ENTONCES",
              '    aviso.texto <- "¡6! Sos una leyenda"',
              "  FIN SI",
              "FIN FUNCION",
              'dado.cuando("tocar", tirar)',
              "ventana.abrir()"
            ],
            hint: "Son tres lugares para cambiar."
          },
          teaches: ["guardar-tirada"]
        },
        {
          title: "Un dado mentiroso",
          text: "Este festeja cuando no debe. Tocalo un rato: a veces dice que salió 1 y sonríe, y a veces sale 2 y llora. ¿Cuántas veces se tira el dado en cada toque?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "IMPORTAR azar",
              'ventana <- NUEVO pantalla.Ventana("Dado mentiroso")',
              'aviso <- NUEVO pantalla.Texto("Con 2 ganás")',
              'dado <- NUEVO pantalla.Boton("🎲")',
              "ventana.agregar(aviso)",
              "ventana.agregar(dado)",
              "FUNCION tirar(evento) USA aviso, dado",
              '  aviso.texto <- "Salió " + azar.entre(1, 2)',
              '  dado.texto <- "😭"',
              "  SI azar.entre(1, 2) == 2 ENTONCES",
              '    dado.texto <- "😁"',
              "  FIN SI",
              "FIN FUNCION",
              'dado.cuando("tocar", tirar)',
              "ventana.abrir()"
            ],
            hint: "Contá cuántas veces dice azar.entre."
          },
          teaches: ["guardar-tirada"]
        },
        {
          title: "Dos veces azar, dos tiradas",
          text: "Cada vez que escribís azar.entre, se tira de nuevo. El aviso mostró una tirada y el SI preguntó por otra. Si vas a usar el número dos veces, tirá una, guardala y usá la variable.",
          teaches: ["guardar-tirada"]
        }
      ],
      soundscape: "engine",
      difficulty: 429,
      exercises: [
        {
          kind: "predict_output",
          id: "int-azar-4-e1",
          prompt: "Alguien toca rifa una vez. En ese toque, el primer azar.entre da 6 y el segundo da 1. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            "IMPORTAR azar",
            'ventana <- NUEVO pantalla.Ventana("Rifa dudosa")',
            'aviso <- NUEVO pantalla.Texto("El 6 gana")',
            'rifa <- NUEVO pantalla.Boton("Jugar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(rifa)",
            "FUNCION sortear(evento) USA aviso",
            '  aviso.texto <- "Sacaste " + azar.entre(1, 6)',
            "  SI azar.entre(1, 6) == 6 ENTONCES",
            '    aviso.texto <- "Ganaste"',
            "  FIN SI",
            "FIN FUNCION",
            'rifa.cuando("tocar", sortear)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Sacaste 6"],
          explanation: "El SI pregunta por la segunda tirada, que dio 1. El error típico es creer que las dos llamadas dan el mismo número.",
          concept: "guardar-tirada",
          requires: [...CHANCE, "azar-entre", "condicion-si", "comparaciones", "expresiones-aritmeticas"]
        },
        {
          kind: "fill_blank",
          id: "int-azar-4-e2",
          prompt: "Completá para que festeje solo cuando el número que se ve es 20:",
          codeTemplate: [
            "IMPORTAR pantalla",
            "IMPORTAR azar",
            'ventana <- NUEVO pantalla.Ventana("Dragones")',
            'aviso <- NUEVO pantalla.Texto("El dragón te mira")',
            'atacar <- NUEVO pantalla.Boton("Atacar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(atacar)",
            "FUNCION pelear(evento) USA aviso",
            "  tirada <- azar.entre(1, 20)",
            '  aviso.texto <- "Sacaste " + tirada',
            "  SI ___ == 20 ENTONCES",
            '    aviso.texto <- "20. El dragón se fue a su casa"',
            "  FIN SI",
            "FIN FUNCION",
            'atacar.cuando("tocar", pelear)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["azar.entre(1, 20)", "aviso.texto", "tirada"], correctIndex: 2 }],
          explanation: "El número que se ve está guardado en tirada. El error típico es volver a escribir azar.entre, que tira otra vez.",
          concept: "guardar-tirada",
          requires: [...CHANCE, "azar-entre", "condicion-si", "comparaciones", "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-azar-4-e3",
          prompt: "Una función muestra un premio con azar.elegir(premios) y, en la línea de abajo, escribe \"Ganaste \" + azar.elegir(premios). A veces los dos premios no coinciden. ¿Cómo se arregla?",
          options: [
            "Guardar lo elegido en una variable y usarla en las dos",
            "Poner las dos líneas en dos funciones distintas",
            "Importar azar dos veces, una para cada línea",
            "Sacar de la lista el premio que no coincide"
          ],
          correctIndex: 0,
          explanation: "Así se elige una sola vez y las dos líneas dicen lo mismo. El error típico es creer que dos llamadas iguales dan lo mismo.",
          concept: "guardar-tirada",
          requires: ["mensaje", "modulo-azar", "listas", "escribir-salida", "expresiones-aritmeticas"]
        }
      ]
    },
    {
      id: "int-azar-5",
      title: "Adiviná el número",
      summary: "Un secreto que se sortea una vez y pistas en cada intento.",
      cards: [
        {
          title: "Cara o cruz",
          text: "Un juego entero en una función: sortea, guarda lo que salió y lo compara con el botón que tocaste. evento.pieza dice cuál fue.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "IMPORTAR azar",
              'ventana <- NUEVO pantalla.Ventana("Cara o cruz")',
              'aviso <- NUEVO pantalla.Texto("¿Qué va a salir?")',
              'cara <- NUEVO pantalla.Boton("Cara")',
              'cruz <- NUEVO pantalla.Boton("Cruz")',
              "ventana.agregar(aviso)",
              "ventana.agregar(cara)",
              "ventana.agregar(cruz)",
              "FUNCION jugar(evento) USA aviso",
              '  salio <- azar.elegir(["cara", "cruz"])',
              '  aviso.texto <- "Salió " + salio + ". Lavás los platos."',
              "  SI salio == evento.pieza ENTONCES",
              '    aviso.texto <- "Salió " + salio + ". Zafaste."',
              "  FIN SI",
              "FIN FUNCION",
              'cara.cuando("tocar", jugar)',
              'cruz.cuando("tocar", jugar)',
              "ventana.abrir()"
            ],
            hint: "¿El sorteo va bien adentro? Acá cada toque es una partida nueva."
          },
          teaches: ["juego-de-azar"]
        },
        {
          title: "El plan",
          text: "Vas a hacer \"Adiviná el número\". El secreto se sortea una vez, afuera. Con cada intento, una función lo compara y da una pista: más alto, más bajo, o era ese.",
          teaches: ["juego-de-azar"]
        },
        {
          title: "Espiar para probar",
          text: "Un juego con azar es difícil de revisar: ¿la pista está mal, o tuviste mala suerte? Mientras lo probás, agregá ESCRIBIR secreto. Cuando ande, borrá esa línea, tramposo.",
          teaches: ["juego-de-azar"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 430,
      exercises: [
        {
          kind: "mc",
          id: "int-azar-5-e1",
          prompt: "En un juego de adivinar, el número secreto se sortea adentro de la función que corre en cada intento. ¿Qué va a notar quien juega?",
          options: [
            "Que acierta siempre al primer intento",
            "Que las pistas se contradicen entre sí",
            "Que la pista es siempre la misma",
            "Que la ventana no llega a abrirse"
          ],
          correctIndex: 1,
          explanation: "El secreto cambia en cada intento, y una pista ya no sirve para el siguiente. El error típico es poner todo sorteo adentro sin pensar cada cuánto tiene que cambiar.",
          concept: "sortear-una-vez",
          requires: ["sortear-adentro"]
        },
        {
          kind: "predict_output",
          id: "int-azar-5-e2",
          prompt: "Al arrancar el programa, azar.entre dio 6. Alguien toca medir. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            "IMPORTAR azar",
            'ventana <- NUEVO pantalla.Ventana("¿Cuántos porotos hay?")',
            'aviso <- NUEVO pantalla.Texto("Dijiste 9")',
            'medir <- NUEVO pantalla.Boton("Contar porotos")',
            "ventana.agregar(aviso)",
            "ventana.agregar(medir)",
            "porotos <- azar.entre(1, 10)",
            "dicho <- 9",
            "FUNCION contar(evento) USA aviso, porotos, dicho",
            "  SI dicho > porotos ENTONCES",
            '    aviso.texto <- "Sobran " + (dicho - porotos)',
            "  SI NO",
            '    aviso.texto <- "Faltan " + (porotos - dicho)',
            "  FIN SI",
            "FIN FUNCION",
            'medir.cuando("tocar", contar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Sobran 3"],
          explanation: "9 es mayor que 6, así que corre la primera parte: 9 menos 6 es 3. El error típico es dar vuelta la comparación y responder \"Faltan\".",
          concept: "juego-de-azar",
          requires: [
            ...CHANCE,
            "azar-entre",
            "sortear-una-vez",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas",
            "parentesis-precedencia"
          ]
        },
        {
          kind: "write_code",
          id: "int-azar-5-e3",
          prompt: "Terminá el juego. Falta sortear secreto, del 1 al 10, una sola vez. Al tocar probar, aviso tiene que decir \"Más alto\" si secreto es mayor que intento, \"Más bajo\" si es menor, o \"Era ese\" si es igual. El botón subir ya está hecho: suma uno a intento.",
          starter: [
            "IMPORTAR pantalla",
            "IMPORTAR azar",
            'ventana <- NUEVO pantalla.Ventana("Adiviná el número")',
            'aviso <- NUEVO pantalla.Texto("Pensé uno del 1 al 10")',
            'subir <- NUEVO pantalla.Boton("Digo 1")',
            'probar <- NUEVO pantalla.Boton("Probar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(subir)",
            "ventana.agregar(probar)",
            "intento <- 1",
            "FUNCION sumar(evento) USA intento, subir",
            "  intento <- intento + 1",
            '  subir.texto <- "Digo " + intento',
            "FIN FUNCION",
            'subir.cuando("tocar", sumar)',
            "",
            "ventana.abrir()"
          ],
          scenes: [
            {
              steps: [
                { send: { type: "touch", piece: "probar", x: 5, y: 5 } },
                { see: { aviso: { text: "Más alto" } } },
                { send: { type: "touch", piece: "subir", x: 5, y: 5 } },
                { send: { type: "touch", piece: "subir", x: 5, y: 5 } },
                { send: { type: "touch", piece: "subir", x: 5, y: 5 } },
                { send: { type: "touch", piece: "subir", x: 5, y: 5 } },
                { send: { type: "touch", piece: "subir", x: 5, y: 5 } },
                { send: { type: "touch", piece: "probar", x: 5, y: 5 } },
                { see: { aviso: { text: "Era ese" } } },
                { send: { type: "touch", piece: "subir", x: 5, y: 5 } },
                { send: { type: "touch", piece: "probar", x: 5, y: 5 } },
                { see: { aviso: { text: "Más bajo" } } }
              ]
            },
            {
              chance: [0, 0.99],
              steps: [
                { send: { type: "touch", piece: "probar", x: 5, y: 5 } },
                { see: { aviso: { text: "Era ese" } } },
                { send: { type: "touch", piece: "subir", x: 5, y: 5 } },
                { send: { type: "touch", piece: "probar", x: 5, y: 5 } },
                { see: { aviso: { text: "Más bajo" } } }
              ]
            },
            {
              chance: [0.99, 0],
              steps: [
                { send: { type: "touch", piece: "subir", x: 5, y: 5 } },
                { send: { type: "touch", piece: "probar", x: 5, y: 5 } },
                { see: { aviso: { text: "Más alto" } } },
                { send: { type: "touch", piece: "probar", x: 5, y: 5 } },
                { see: { aviso: { text: "Más alto" } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            "IMPORTAR azar",
            'ventana <- NUEVO pantalla.Ventana("Adiviná el número")',
            'aviso <- NUEVO pantalla.Texto("Pensé uno del 1 al 10")',
            'subir <- NUEVO pantalla.Boton("Digo 1")',
            'probar <- NUEVO pantalla.Boton("Probar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(subir)",
            "ventana.agregar(probar)",
            "intento <- 1",
            "FUNCION sumar(evento) USA intento, subir",
            "  intento <- intento + 1",
            '  subir.texto <- "Digo " + intento',
            "FIN FUNCION",
            'subir.cuando("tocar", sumar)',
            "secreto <- azar.entre(1, 10)",
            "FUNCION comparar(evento) USA secreto, intento, aviso",
            '  aviso.texto <- "Era ese"',
            "  SI secreto > intento ENTONCES",
            '    aviso.texto <- "Más alto"',
            "  FIN SI",
            "  SI secreto < intento ENTONCES",
            '    aviso.texto <- "Más bajo"',
            "  FIN SI",
            "FIN FUNCION",
            'probar.cuando("tocar", comparar)',
            "ventana.abrir()"
          ],
          explanation: "El secreto se sortea afuera, una vez, y la función solo lo compara. El error típico es sortearlo adentro: cambia en cada intento y las pistas mienten.",
          concept: "juego-de-azar",
          requires: [
            ...CHANCE,
            "azar-entre",
            "sortear-una-vez",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    }
  ]
};
