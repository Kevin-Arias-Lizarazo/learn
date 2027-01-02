import type { Topic } from "@learn/shared";

/** What any program needs when something happens in its window and a piece changes. */
const REACTS = [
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
  "campo"
];

/** Lo que alguien escribe */
export const loQueAlguienEscribe: Topic = {
  id: "int-escribir",
  title: "Lo que alguien escribe",
  description: "Campos para escribir, y qué hacer con lo que llega.",
  lessons: [
    {
      id: "int-escribir-1",
      title: "El loro",
      summary: "En un Campo se escribe, y cada cambio es un evento.",
      cards: [
        {
          title: "Un loro con eco",
          text: "Este loro repite todo dos veces. Si escribís hola, letra por letra, ¿cuántas veces corre la función? Decidilo, escribí y contá los renglones.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Loro")',
              'loro <- NUEVO pantalla.Texto("🦜 ...")',
              'frase <- NUEVO pantalla.Campo("Decile algo al loro")',
              "ventana.agregar(loro)",
              "ventana.agregar(frase)",
              "FUNCION repetir(evento) USA loro",
              '  loro.texto <- "🦜 " + evento.valor + " " + evento.valor',
              "  ESCRIBIR evento.valor",
              "FIN FUNCION",
              'frase.cuando("escribir", repetir)',
              "ventana.abrir()"
            ],
            hint: "¿Y si borrás una letra?"
          },
          teaches: ["campo", "evento-escribir"]
        },
        {
          title: "El Campo",
          text: "Un Campo es una pieza donde se escribe. El texto que le das al crearlo es su pista: se ve en gris mientras está vacío y avisa qué va ahí. La pista no es algo escrito.",
          teaches: ["campo"]
        },
        {
          title: "Cada letra cuenta",
          text: "\"escribir\" pasa cada vez que cambia lo escrito: al agregar una letra y también al borrarla. evento.valor trae todo lo que hay en el campo en ese momento, no solo la última letra.",
          teaches: ["evento-escribir"]
        }
      ],
      soundscape: "terminal",
      difficulty: 421,
      exercises: [
        {
          kind: "predict_output",
          id: "int-escribir-1-e1",
          prompt: "Alguien escribe sol en el campo, letra por letra. ¿Qué dice aviso al final?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Contador")',
            'aviso <- NUEVO pantalla.Texto("Cambios: 0")',
            'palabra <- NUEVO pantalla.Campo("Escribí algo")',
            "ventana.agregar(aviso)",
            "ventana.agregar(palabra)",
            "cambios <- 0",
            "FUNCION contar(evento) USA aviso, cambios",
            "  cambios <- cambios + 1",
            '  aviso.texto <- "Cambios: " + cambios',
            "FIN FUNCION",
            'palabra.cuando("escribir", contar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Cambios: 3"],
          explanation: "Cada letra es un cambio, y son tres. El error típico es contar una sola vez, como si la función esperara la palabra entera.",
          concept: "evento-escribir",
          requires: [...REACTS, "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-escribir-1-e2",
          prompt: "Alguien escribe pan en un campo y borra la última letra. ¿Qué trae evento.valor en ese último cambio?",
          options: ["pa", "n", "pan", "a"],
          correctIndex: 0,
          explanation: "Trae lo que quedó escrito después del cambio. El error típico es creer que trae la letra que se tocó.",
          concept: "evento-escribir",
          requires: ["campo", "mensaje", "evento-datos"]
        },
        {
          kind: "fill_blank",
          id: "int-escribir-1-e3",
          prompt: "Completá para que el aviso copie lo que alguien escribe, a medida que lo escribe:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Copión")',
            'aviso <- NUEVO pantalla.Texto("Te voy a copiar")',
            'frase <- NUEVO pantalla.Campo("Escribí acá")',
            "ventana.agregar(aviso)",
            "ventana.agregar(frase)",
            "FUNCION copiar(evento) USA aviso",
            "  aviso.texto <- evento.valor",
            "FIN FUNCION",
            'frase.cuando("___", copiar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["tocar", "valor", "escribir"], correctIndex: 2 }],
          explanation: "El evento se llama \"escribir\", y valor es el dato que trae. El error típico es registrar \"tocar\", que pasa al tocar el campo y no al escribir.",
          concept: "evento-escribir",
          requires: [...REACTS, "evento-datos"]
        },
        {
          kind: "mc",
          id: "int-escribir-1-e4",
          prompt: "Un programa hace nombre <- NUEVO pantalla.Campo(\"Tu nombre\"). La ventana se abre y nadie escribió nada. ¿Qué hay escrito en el campo?",
          options: ["Tu nombre", "Nada: está vacío", "La palabra nombre", "El número cero"],
          correctIndex: 1,
          explanation: "\"Tu nombre\" es la pista gris, y desaparece al escribir. El error típico es tomarla por algo que ya está escrito.",
          concept: "campo",
          requires: ["mensaje", "pieza-ventana", "asignacion", "instancia"]
        }
      ]
    },
    {
      id: "int-escribir-2",
      title: "El botón que no sabe nada",
      summary: "Cada evento trae datos distintos.",
      cards: [
        {
          title: "La misma función para el botón",
          text: "Al loro le agregaron un botón para que repita otra vez. La función ya existe, así que la registraron también ahí. Escribí algo y después tocá el botón.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Loro con botón")',
              'loro <- NUEVO pantalla.Texto("🦜 ...")',
              'frase <- NUEVO pantalla.Campo("Decile algo al loro")',
              'otra <- NUEVO pantalla.Boton("Otra vez")',
              "ventana.agregar(loro)",
              "ventana.agregar(frase)",
              "ventana.agregar(otra)",
              "FUNCION repetir(evento) USA loro",
              '  loro.texto <- "🦜 " + evento.valor + " " + evento.valor',
              "FIN FUNCION",
              'frase.cuando("escribir", repetir)',
              'otra.cuando("tocar", repetir)',
              "ventana.abrir()"
            ],
            hint: "Leé en el error qué trae el evento del botón.",
            fails: "json-lacks"
          },
          teaches: ["datos-de-cada-evento"]
        },
        {
          title: "Cada evento trae lo suyo",
          text: "Al escribir llegan pieza y valor. Al tocar llegan pieza, x e y. En un botón nadie escribe nada, así que su evento no tiene ningún valor para dar.",
          teaches: ["datos-de-cada-evento"]
        },
        {
          title: "Antes de compartir una función",
          text: "La misma función sirve para dos eventos si usa solo datos que traen los dos. pieza viene en los dos. valor, no. Si dudás, ESCRIBIR evento te muestra todo.",
          teaches: ["datos-de-cada-evento"]
        }
      ],
      soundscape: "network",
      difficulty: 422,
      exercises: [
        {
          kind: "mc",
          id: "int-escribir-2-e1",
          prompt: "Una función usa evento.valor. Está registrada en un campo para \"escribir\" y en un botón para \"tocar\". Al escribir anda, y al tocar el botón falla. ¿Por qué?",
          options: [
            "Porque una función se registra una sola vez",
            "Porque el campo estaba vacío",
            "Porque al tocar no llega ningún evento",
            "Porque el evento de tocar no trae valor"
          ],
          correctIndex: 3,
          explanation: "Al tocar llegan pieza, x e y. El error típico es creer que todos los eventos traen lo mismo.",
          concept: "datos-de-cada-evento",
          requires: ["registrar-funcion", "evento-escribir", "evento-datos", "campo", "mensaje"]
        },
        {
          kind: "predict_output",
          id: "int-escribir-2-e2",
          prompt: "Alguien escribe una letra en el campo y después toca el botón Listo. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Detective")',
            'aviso <- NUEVO pantalla.Texto("Nadie hizo nada")',
            'carta <- NUEVO pantalla.Campo("Confesá")',
            'listo <- NUEVO pantalla.Boton("Listo")',
            "ventana.agregar(aviso)",
            "ventana.agregar(carta)",
            "ventana.agregar(listo)",
            "FUNCION anotar(evento) USA aviso",
            '  aviso.texto <- "Fue " + evento.pieza',
            "FIN FUNCION",
            'carta.cuando("escribir", anotar)',
            'listo.cuando("tocar", anotar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Fue listo"],
          explanation: "pieza viene en los dos eventos, y el último fue el del botón. El error típico es creer que al tocar va a fallar: eso pasa con valor.",
          concept: "datos-de-cada-evento",
          requires: [...REACTS, "evento-escribir", "evento-pieza", "evento-datos", "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-escribir-2-e3",
          prompt: "¿Cuál de estos eventos llegó porque alguien escribió en un campo?",
          options: [
            '{ "pieza": "apodo", "x": 20, "y": 8 }',
            '{ "x": 20, "y": 8, "valor": "Tito" }',
            '{ "pieza": "apodo", "valor": "Tito" }',
            '{ "pieza": "apodo", "texto": "Tito" }'
          ],
          correctIndex: 2,
          explanation: "Al escribir llegan pieza y valor, y nada más. El error típico es buscar un dato llamado texto, que es de otras piezas.",
          concept: "datos-de-cada-evento",
          requires: ["json", "evento-escribir", "campo"]
        }
      ]
    },
    {
      id: "int-escribir-3",
      title: "Lo que llegó y lo que hay",
      summary: "El valor de un campo se puede leer y cambiar en cualquier momento.",
      cards: [
        {
          title: "Ahora el botón anda",
          text: "Es el loro con botón, con un cambio: en vez de evento.valor dice frase.valor. Escribí algo y tocá el botón. ¿Por qué ahora no falla?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Loro arreglado")',
              'loro <- NUEVO pantalla.Texto("🦜 ...")',
              'frase <- NUEVO pantalla.Campo("Decile algo al loro")',
              'otra <- NUEVO pantalla.Boton("Repetir")',
              "ventana.agregar(loro)",
              "ventana.agregar(frase)",
              "ventana.agregar(otra)",
              "FUNCION repetir(evento) USA loro, frase",
              '  loro.texto <- "🦜 " + frase.valor + " " + frase.valor',
              "FIN FUNCION",
              'otra.cuando("tocar", repetir)',
              "ventana.abrir()"
            ],
            hint: "Fijate qué nombre nuevo hay en USA."
          },
          teaches: ["valor-del-campo"]
        },
        {
          title: "Dos lugares para mirar",
          text: "evento.valor es lo que llegó con ese aviso. frase.valor es lo que hay en el campo ahora, lo pregunte quien lo pregunte. El evento se va; el campo se queda.",
          teaches: ["valor-del-campo"]
        },
        {
          title: "Vaciar un campo",
          text: "valor también se puede cambiar, como el texto de un botón. Con \"\" el campo queda vacío y vuelve a verse la pista. Mandá un mensaje y mirá el campo.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Mensajes al vacío")',
              'ultimo <- NUEVO pantalla.Texto("Sin mensajes")',
              'mensaje <- NUEVO pantalla.Campo("Escribile a nadie")',
              'mandar <- NUEVO pantalla.Boton("Mandar")',
              "ventana.agregar(ultimo)",
              "ventana.agregar(mensaje)",
              "ventana.agregar(mandar)",
              "FUNCION enviar(evento) USA ultimo, mensaje",
              '  ultimo.texto <- "Visto: " + mensaje.valor',
              '  mensaje.valor <- ""',
              "FIN FUNCION",
              'mandar.cuando("tocar", enviar)',
              "ventana.abrir()"
            ],
            hint: "¿Qué pasa si cambiás de lugar las dos líneas de la función?"
          },
          teaches: ["valor-del-campo"]
        }
      ],
      soundscape: "memory",
      difficulty: 423,
      exercises: [
        {
          kind: "fill_blank",
          id: "int-escribir-3-e1",
          prompt: "Completá para que, al tocar el botón, aviso salude a quien escribió su nombre:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Recepción")',
            'aviso <- NUEVO pantalla.Texto("¿Quién es?")',
            'nombre <- NUEVO pantalla.Campo("Tu nombre")',
            'entrar <- NUEVO pantalla.Boton("Entrar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(nombre)",
            "ventana.agregar(entrar)",
            "FUNCION saludar(evento) USA aviso, nombre",
            '  aviso.texto <- "Pasá, " + ___',
            "FIN FUNCION",
            'entrar.cuando("tocar", saludar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["evento.valor", "nombre.valor", "nombre.pista"], correctIndex: 1 }],
          explanation: "El nombre está en el campo, y se le pide a él. El error típico es pedírselo al evento, que es de un botón y no trae valor.",
          concept: "valor-del-campo",
          requires: [...REACTS, "evento-datos", "expresiones-aritmeticas"]
        },
        {
          kind: "predict_output",
          id: "int-escribir-3-e2",
          prompt: "Alguien escribe asado en el campo y toca el botón. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Pedidos")',
            'aviso <- NUEVO pantalla.Texto("Esperando")',
            'plato <- NUEVO pantalla.Campo("¿Qué vas a comer?")',
            'pedir <- NUEVO pantalla.Boton("Pedir")',
            "ventana.agregar(aviso)",
            "ventana.agregar(plato)",
            "ventana.agregar(pedir)",
            "FUNCION anotar(evento) USA aviso, plato",
            '  plato.valor <- "sopa"',
            '  aviso.texto <- "Marcha " + plato.valor',
            "FIN FUNCION",
            'pedir.cuando("tocar", anotar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Marcha sopa"],
          explanation: "El programa cambió el campo antes de leerlo, y el asado se perdió. El error típico es leer solo la segunda línea de la función.",
          concept: "valor-del-campo",
          requires: [...REACTS, "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-escribir-3-e3",
          prompt: "Después de mandar un mensaje, el campo texto_nuevo tiene que quedar vacío. ¿Qué línea hace eso?",
          options: [
            'texto_nuevo.pista <- ""',
            'texto_nuevo.color <- "blanco"',
            'texto_nuevo <- ""',
            'texto_nuevo.valor <- ""'
          ],
          correctIndex: 3,
          explanation: "valor es lo escrito, y con \"\" no queda nada. El error típico es olvidar el punto: eso reemplaza la variable y el campo sigue igual.",
          concept: "valor-del-campo",
          requires: ["mensaje", "campo", "asignacion", "cambiar-pieza"]
        }
      ]
    },
    {
      id: "int-escribir-4",
      title: "Años de perro",
      summary: "En un campo se escribe cualquier cosa: antes de hacer cuentas, se pregunta.",
      cards: [
        {
          title: "¿Cuánto tenés en años de perro?",
          text: "Dicen que se multiplica por siete. Escribí 9 y tocá el botón. Después borrá, escribí nueve, con letras, y tocá otra vez.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Años de perro")',
              'aviso <- NUEVO pantalla.Texto("Guau")',
              'edad <- NUEVO pantalla.Campo("Tu edad")',
              'pasar <- NUEVO pantalla.Boton("Pasar a perro")',
              "ventana.agregar(aviso)",
              "ventana.agregar(edad)",
              "ventana.agregar(pasar)",
              "FUNCION convertir(evento) USA aviso, edad",
              '  aviso.texto <- "Tenés " + (edad.valor * 7) + " años de perro"',
              "FIN FUNCION",
              'pasar.cuando("tocar", convertir)',
              "ventana.abrir()"
            ],
            hint: "¿Y si no escribís nada?",
            fails: "written-not-number"
          },
          teaches: ["numero-o-texto"]
        },
        {
          title: "nueve no es 9",
          text: "En un campo entra cualquier cosa. Si escriben 9, valor es un número y la cuenta sale. Si escriben nueve, es un texto, y un texto no se multiplica por siete.",
          teaches: ["numero-o-texto"]
        },
        {
          title: "Preguntar antes",
          text: "El módulo numeros trae una pregunta: numeros.es_numero(valor) da verdadero o falso. Con un SI, el programa hace la cuenta o avisa. Probá con 9, con nueve y sin escribir nada.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "IMPORTAR numeros",
              'ventana <- NUEVO pantalla.Ventana("Años de perro, con cuidado")',
              'aviso <- NUEVO pantalla.Texto("Guau")',
              'edad <- NUEVO pantalla.Campo("Tu edad, en números")',
              'pasar <- NUEVO pantalla.Boton("Pasar a perro")',
              "ventana.agregar(aviso)",
              "ventana.agregar(edad)",
              "ventana.agregar(pasar)",
              "FUNCION convertir(evento) USA aviso, edad",
              "  SI numeros.es_numero(edad.valor) ENTONCES",
              '    aviso.texto <- "Tenés " + (edad.valor * 7) + " años de perro"',
              "  SI NO",
              '    aviso.texto <- "Con números, humano. Como 9."',
              "  FIN SI",
              "FIN FUNCION",
              'pasar.cuando("tocar", convertir)',
              "ventana.abrir()"
            ],
            hint: "Ya no hay forma de romperlo escribiendo."
          },
          teaches: ["modulo-numeros"]
        },
        {
          title: "La pista ayuda, pero no obliga",
          text: "\"Tu edad, en números\" evita muchos errores, y no todos: siempre hay alguien apurado. La pista le habla a la persona. El SI cuida al programa. Conviene tener los dos.",
          teaches: ["numero-o-texto"]
        }
      ],
      soundscape: "machine",
      difficulty: 424,
      exercises: [
        {
          kind: "predict_output",
          id: "int-escribir-4-e1",
          prompt: "Alguien escribe doce, con letras, y toca el botón. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            "IMPORTAR numeros",
            'ventana <- NUEVO pantalla.Ventana("Panadería")',
            'aviso <- NUEVO pantalla.Texto("Buenas")',
            'cuantas <- NUEVO pantalla.Campo("¿Cuántas facturas?")',
            'pedir <- NUEVO pantalla.Boton("Pedir")',
            "ventana.agregar(aviso)",
            "ventana.agregar(cuantas)",
            "ventana.agregar(pedir)",
            "FUNCION cobrar(evento) USA aviso, cuantas",
            '  aviso.texto <- "Eso no es un número"',
            "  SI numeros.es_numero(cuantas.valor) ENTONCES",
            '    aviso.texto <- "Son " + (cuantas.valor * 100)',
            "  FIN SI",
            "FIN FUNCION",
            'pedir.cuando("tocar", cobrar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Eso no es un número"],
          explanation: "doce es un texto, así que el SI no entra y queda el primer aviso. El error típico es creer que el programa entiende los números escritos con letras.",
          concept: "modulo-numeros",
          requires: [
            ...REACTS,
            "numero-o-texto",
            "valor-del-campo",
            "condicion-si",
            "expresiones-aritmeticas",
            "parentesis-precedencia"
          ]
        },
        {
          kind: "fill_blank",
          id: "int-escribir-4-e2",
          prompt: "Completá para hacer la cuenta solo cuando escribieron un número:",
          codeTemplate: [
            "IMPORTAR pantalla",
            "IMPORTAR numeros",
            'ventana <- NUEVO pantalla.Ventana("Doble o nada")',
            'aviso <- NUEVO pantalla.Texto("Nada")',
            'apuesta <- NUEVO pantalla.Campo("Cuánto apostás")',
            'jugar <- NUEVO pantalla.Boton("Jugar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(apuesta)",
            "ventana.agregar(jugar)",
            "FUNCION doblar(evento) USA aviso, apuesta",
            "  SI ___ ENTONCES",
            '    aviso.texto <- "Doble: " + (apuesta.valor * 2)',
            "  FIN SI",
            "FIN FUNCION",
            'jugar.cuando("tocar", doblar)',
            "ventana.abrir()"
          ],
          blanks: [
            {
              options: ["numeros.es_numero(apuesta.valor)", "numeros.es_numero(apuesta)", 'numeros.es_numero("apuesta.valor")'],
              correctIndex: 0
            }
          ],
          explanation: "Se pregunta por lo escrito, que está en valor. El error típico es preguntar por el campo entero, que es una pieza y nunca es un número.",
          concept: "modulo-numeros",
          requires: [...REACTS, "valor-del-campo", "condicion-si", "expresiones-aritmeticas", "parentesis-precedencia"]
        },
        {
          kind: "mc",
          id: "int-escribir-4-e3",
          prompt: "El campo peso está vacío. ¿Qué da numeros.es_numero(peso.valor)?",
          options: [
            "verdadero, porque vacío vale 0",
            "falso, porque vacío no es un número",
            "Un error, porque no hay nada escrito",
            "verdadero, hasta que escriban letras"
          ],
          correctIndex: 1,
          explanation: "Un campo vacío tiene un texto sin letras, y eso no es un 0. El error típico es olvidarse de este caso, que es el más común de todos.",
          concept: "modulo-numeros",
          requires: ["campo", "valor-del-campo", "numero-o-texto", "mensaje"]
        }
      ]
    },
    {
      id: "int-escribir-5",
      title: "Fábrica de cumplidos",
      summary: "Leer el campo al tocar, y pensar en quien no escribió nada.",
      cards: [
        {
          title: "Una fábrica de apodos",
          text: "Junta lo que escribiste con lo suyo y arma una frase. Fijate en los espacios: van adentro de las comillas. Después tocá el botón sin escribir nada. ¿Queda bien?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Apodos de barrio")',
              'aviso <- NUEVO pantalla.Texto("¿A quién bautizamos?")',
              'nombre <- NUEVO pantalla.Campo("Un nombre")',
              'bautizar <- NUEVO pantalla.Boton("Bautizar")',
              "ventana.agregar(aviso)",
              "ventana.agregar(nombre)",
              "ventana.agregar(bautizar)",
              "FUNCION apodar(evento) USA aviso, nombre",
              '  aviso.texto <- "Le dicen " + nombre.valor + " el Ventarrón"',
              "FIN FUNCION",
              'bautizar.cuando("tocar", apodar)',
              "ventana.abrir()"
            ],
            hint: "Sin nombre, queda un apodo suelto."
          },
          teaches: ["usar-lo-escrito"]
        },
        {
          title: "El campo vacío",
          text: "Alguien va a tocar el botón sin escribir. Para saberlo, compará con un texto vacío: SI nombre.valor == \"\". No es un error de la persona: es un caso que te toca pensar.",
          teaches: ["campo-vacio"]
        },
        {
          title: "El plan",
          text: "Vas a hacer una fábrica de cumplidos: un campo, un botón y un aviso. Al tocar, lee el nombre del campo. Si está vacío, lo pide. Si no, suelta el cumplido.",
          teaches: ["usar-lo-escrito"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 425,
      exercises: [
        {
          kind: "mc",
          id: "int-escribir-5-e1",
          prompt: "Un botón arma un saludo con lo que hay en el campo nombre. ¿Cómo sabe la función que nadie escribió nada?",
          options: [
            'Pregunta si nombre.valor == "Tu nombre"',
            "Pregunta si evento.valor == 0",
            'Pregunta si nombre.valor == ""',
            'Pregunta si nombre.pista == ""'
          ],
          correctIndex: 2,
          explanation: "Sin nada escrito, valor es un texto vacío. El error típico es compararlo con la pista, que se ve en el campo pero no está escrita.",
          concept: "campo-vacio",
          requires: ["mensaje", "campo", "valor-del-campo", "evento-datos", "comparaciones"]
        },
        {
          kind: "predict_output",
          id: "int-escribir-5-e2",
          prompt: "Alguien toca el botón sin escribir nada. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Buzón de quejas")',
            'aviso <- NUEVO pantalla.Texto("Quejate tranquilo")',
            'queja <- NUEVO pantalla.Campo("Tu queja")',
            'enviar <- NUEVO pantalla.Boton("Enviar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(queja)",
            "ventana.agregar(enviar)",
            "FUNCION recibir(evento) USA aviso, queja",
            '  SI queja.valor == "" ENTONCES',
            '    aviso.texto <- "Entonces todo bien"',
            "  SI NO",
            '    aviso.texto <- "Anotado: " + queja.valor',
            "  FIN SI",
            "FIN FUNCION",
            'enviar.cuando("tocar", recibir)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Entonces todo bien"],
          explanation: "El campo está vacío, y el SI pregunta justo por eso. El error típico es pensar que la pista cuenta como algo escrito.",
          concept: "campo-vacio",
          requires: [...REACTS, "valor-del-campo", "condicion-si", "comparaciones", "expresiones-aritmeticas"]
        },
        {
          kind: "write_code",
          id: "int-escribir-5-e3",
          prompt: "Terminá la fábrica de cumplidos. Al tocar pedir, aviso dice lo escrito en nombre y un cumplido: con Ana, \"Ana, sos genial\". Si el campo nombre está vacío, aviso dice \"Decime tu nombre\".",
          starter: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Fábrica de cumplidos")',
            'aviso <- NUEVO pantalla.Texto("Hoy hay cumplidos")',
            'nombre <- NUEVO pantalla.Campo("Tu nombre")',
            'pedir <- NUEVO pantalla.Boton("Quiero uno")',
            "ventana.agregar(aviso)",
            "ventana.agregar(nombre)",
            "ventana.agregar(pedir)",
            "",
            "ventana.abrir()"
          ],
          scenes: [
            {
              steps: [
                { send: { type: "write", piece: "nombre", value: "Ana" } },
                { send: { type: "touch", piece: "pedir", x: 5, y: 5 } },
                { see: { aviso: { text: "Ana, sos genial" } } }
              ]
            },
            {
              steps: [
                { send: { type: "touch", piece: "pedir", x: 5, y: 5 } },
                { see: { aviso: { text: "Decime tu nombre" } } },
                { send: { type: "write", piece: "nombre", value: "Beto" } },
                { see: { aviso: { text: "Decime tu nombre" } } },
                { send: { type: "touch", piece: "pedir", x: 5, y: 5 } },
                { see: { aviso: { text: "Beto, sos genial" } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Fábrica de cumplidos")',
            'aviso <- NUEVO pantalla.Texto("Hoy hay cumplidos")',
            'nombre <- NUEVO pantalla.Campo("Tu nombre")',
            'pedir <- NUEVO pantalla.Boton("Quiero uno")',
            "ventana.agregar(aviso)",
            "ventana.agregar(nombre)",
            "ventana.agregar(pedir)",
            "FUNCION halagar(evento) USA aviso, nombre",
            '  aviso.texto <- nombre.valor + ", sos genial"',
            '  SI nombre.valor == "" ENTONCES',
            '    aviso.texto <- "Decime tu nombre"',
            "  FIN SI",
            "FIN FUNCION",
            'pedir.cuando("tocar", halagar)',
            "ventana.abrir()"
          ],
          explanation: "El botón corre la función, y el nombre se lee del campo. El error típico es usar evento.valor, que el evento de un botón no trae.",
          concept: "usar-lo-escrito",
          requires: [
            ...REACTS,
            "valor-del-campo",
            "campo-vacio",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    }
  ]
};
