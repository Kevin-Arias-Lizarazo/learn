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
  "usa"
];

/** The same, with a function that looks at the seconds. */
const TICKS = [...REACTS, "evento-datos", "evento-segundo"];

/** El tiempo pasa solo */
export const elTiempoPasa: Topic = {
  id: "int-tiempo",
  title: "El tiempo pasa solo",
  description: "Hacer que algo cambie aunque nadie toque nada.",
  lessons: [
    {
      id: "int-tiempo-1",
      title: "Siempre es hora del mate",
      summary: "La ventana tiene un evento que no hace nadie: \"segundo\".",
      cards: [
        {
          title: "Un reloj con una sola idea",
          text: "Para este reloj siempre es hora del mate. Antes de correrlo, decí qué va a mostrar a los tres segundos si nadie toca nada.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Reloj matero")',
              'aviso <- NUEVO pantalla.Texto("Hora del mate")',
              "ventana.agregar(aviso)",
              "FUNCION cebar(evento) USA aviso",
              '  aviso.texto <- "Mate número " + evento.segundos',
              "FIN FUNCION",
              'ventana.cuando("segundo", cebar)',
              "ventana.abrir()"
            ],
            hint: "No toques nada y contá hasta tres."
          },
          teaches: ["evento-segundo"]
        },
        {
          title: "Un evento que no hace nadie",
          text: "\"tocar\" pasa cuando alguien toca. \"segundo\" pasa solo: mientras la ventana está abierta, ocurre una vez por segundo. Se registra en la ventana, con cuando, igual que los otros.",
          teaches: ["evento-segundo"]
        },
        {
          title: "Qué trae",
          text: "El evento de \"segundo\" trae un solo dato, segundos: cuántos pasaron desde que se abrió la ventana. Primero 1, después 2, después 3. No trae pieza ni lugar, porque nadie tocó nada.",
          teaches: ["evento-segundo"]
        }
      ],
      soundscape: "orbit",
      difficulty: 431,
      exercises: [
        {
          kind: "predict_output",
          id: "int-tiempo-1-e1",
          prompt: "La ventana se abre y nadie toca nada. ¿Qué dice aviso cuando pasaron cuatro segundos?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Sopa")',
            'aviso <- NUEVO pantalla.Texto("La sopa quema")',
            "ventana.agregar(aviso)",
            "FUNCION enfriar(evento) USA aviso",
            '  aviso.texto <- "Faltan " + (10 - evento.segundos)',
            "FIN FUNCION",
            'ventana.cuando("segundo", enfriar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Faltan 6"],
          explanation: "En el cuarto segundo, evento.segundos vale 4, y 10 menos 4 es 6. El error típico es responder \"Faltan 4\", que es lo que ya pasó.",
          concept: "evento-segundo",
          requires: [...TICKS, "expresiones-aritmeticas", "parentesis-precedencia"]
        },
        {
          kind: "fill_blank",
          id: "int-tiempo-1-e2",
          prompt: "Completá para que el gato ronque solo, una vez por segundo y sin que nadie lo toque:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Siesta")',
            'gato <- NUEVO pantalla.Texto("El gato duerme")',
            "ventana.agregar(gato)",
            "FUNCION roncar(evento) USA gato",
            '  gato.texto <- "Ronquido " + evento.segundos',
            "FIN FUNCION",
            'ventana.cuando("___", roncar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["tocar", "segundo", "segundos"], correctIndex: 1 }],
          explanation: "El evento se llama \"segundo\", y segundos es el dato que trae. El error típico es mezclar esos dos nombres.",
          concept: "evento-segundo",
          requires: [...TICKS, "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-tiempo-1-e3",
          prompt: "Una ventana tiene una función registrada para \"segundo\" y un botón con otra para \"tocar\". Estuvo abierta siete segundos y el botón se tocó dos veces. ¿Cuántas veces corrió la de \"segundo\"?",
          options: [
            "Dos, una por cada toque",
            "Nueve, entre toques y segundos",
            "Siete, una por cada segundo",
            "Una, cuando se abrió la ventana"
          ],
          correctIndex: 2,
          explanation: "El tiempo pasa igual, toquen o no toquen. El error típico es creer que hace falta un toque para que corra algo.",
          concept: "evento-segundo",
          requires: ["registrar-funcion"]
        },
        {
          kind: "mc",
          id: "int-tiempo-1-e4",
          prompt: "Una función está registrada para el evento \"segundo\" de una ventana. ¿Qué le dice evento.segundos?",
          options: [
            "Cuántos pasaron desde que se abrió",
            "Cuántos faltan para que se cierre",
            "Cuántos pasaron desde el último toque",
            "Cuántos marca el reloj de la pared"
          ],
          correctIndex: 0,
          explanation: "La cuenta empieza cuando se abre la ventana. El error típico es confundirla con la hora.",
          concept: "evento-segundo",
          requires: ["mensaje", "registrar-funcion", "evento-datos"]
        }
      ]
    },
    {
      id: "int-tiempo-2",
      title: "El semáforo ansioso",
      summary: "Una función registrada contesta rápido y termina; de esperar se ocupa la ventana.",
      cards: [
        {
          title: "Para siempre, verde y rojo",
          text: "Este semáforo tiene que cambiar para siempre. Suena lógico usar un MIENTRAS que nunca termina. Corrélo y leé qué dice.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Semáforo ansioso")',
              'luz <- NUEVO pantalla.Dibujo("🔴")',
              "ventana.agregar(luz)",
              "ventana.abrir()",
              "MIENTRAS verdadero HACER",
              '  luz.texto <- "🟢"',
              '  luz.texto <- "🔴"',
              "FIN MIENTRAS"
            ],
            hint: "¿Llegaste a ver alguna luz?",
            fails: "endless-loop"
          },
          teaches: ["funcion-corta"]
        },
        {
          title: "De a una cosa por vez",
          text: "Mientras tu programa da vueltas, la ventana no puede mostrar nada, y los toques quedan esperando. Por eso se corta con \"El programa no termina\". Lo que hagas tiene que ser corto y terminar.",
          teaches: ["funcion-corta"]
        },
        {
          title: "La espera es de la ventana",
          text: "Esta función no espera: mira el segundo, cambia la luz y termina. De esperar se ocupa la ventana, que la llama otra vez al segundo siguiente. Con MOD 2, una vez toca verde y otra, rojo.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Semáforo tranquilo")',
              'luz <- NUEVO pantalla.Dibujo("🔴")',
              "ventana.agregar(luz)",
              "FUNCION cambiar(evento) USA luz",
              "  SI evento.segundos MOD 2 == 0 ENTONCES",
              '    luz.texto <- "🔴"',
              "  SI NO",
              '    luz.texto <- "🟢"',
              "  FIN SI",
              "FIN FUNCION",
              'ventana.cuando("segundo", cambiar)',
              "ventana.abrir()"
            ],
            hint: "No hay ningún MIENTRAS, y cambia para siempre."
          },
          teaches: ["funcion-corta"]
        },
        {
          title: "Se ve al terminar",
          text: "Los cambios se ven cuando la función termina, todos juntos. Este botón pone 3, después 2 y después 1. ¿Qué vas a ver?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Despegue")',
              'aviso <- NUEVO pantalla.Texto("Listos")',
              'contar <- NUEVO pantalla.Boton("Contar")',
              "ventana.agregar(aviso)",
              "ventana.agregar(contar)",
              "FUNCION despegar(evento) USA aviso",
              '  aviso.texto <- "3"',
              '  aviso.texto <- "2"',
              '  aviso.texto <- "1"',
              "FIN FUNCION",
              'contar.cuando("tocar", despegar)',
              "ventana.abrir()"
            ],
            hint: "El 3 y el 2 existieron, pero nadie los vio."
          },
          teaches: ["cambios-al-terminar"]
        }
      ],
      soundscape: "machine",
      difficulty: 432,
      exercises: [
        {
          kind: "mc",
          id: "int-tiempo-2-e1",
          prompt: "Tocan un botón y su función se queda dando vueltas un rato largo. Mientras tanto, tocan otro botón de la misma ventana. ¿Qué pasa con ese segundo toque?",
          options: [
            "Corre a la par de la primera función",
            "Corta la primera función y ocupa su lugar",
            "Hace que se abra otra ventana",
            "Espera a que la primera función termine"
          ],
          correctIndex: 3,
          explanation: "La ventana atiende una cosa por vez, así que el toque queda esperando. El error típico es creer que dos funciones registradas corren juntas.",
          concept: "funcion-corta",
          requires: ["registrar-funcion"]
        },
        {
          kind: "predict_output",
          id: "int-tiempo-2-e2",
          prompt: "¿Qué dice luz cuando pasaron tres segundos desde que se abrió la ventana?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Cruce de patos")',
            'luz <- NUEVO pantalla.Texto("Esperen")',
            "ventana.agregar(luz)",
            "FUNCION turnar(evento) USA luz",
            "  SI evento.segundos MOD 2 == 0 ENTONCES",
            '    luz.texto <- "Frenen"',
            "  SI NO",
            '    luz.texto <- "Pasen"',
            "  FIN SI",
            "FIN FUNCION",
            'ventana.cuando("segundo", turnar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Pasen"],
          explanation: "El resto de 3 dividido 2 es 1, así que va por el SI NO. El error típico es responder \"Esperen\", que estuvo solo hasta el primer segundo.",
          concept: "funcion-corta",
          requires: [...TICKS, "operador-mod", "condicion-si", "comparaciones"]
        },
        {
          kind: "order_steps",
          id: "int-tiempo-2-e3",
          prompt: "Una función registrada para \"segundo\" cambia el color de una luz. Ordená lo que pasa hasta que se ve el color nuevo:",
          steps: [
            "Pasa un segundo",
            "La ventana llama a la función registrada",
            "La función cambia el color de la luz",
            "La función termina",
            "En la ventana se ve el color nuevo"
          ],
          explanation: "Lo que la función cambia se ve cuando termina. El error típico es poner el color en la ventana apenas se lo cambia.",
          concept: "cambios-al-terminar",
          requires: ["evento-segundo", "registrar-funcion"]
        },
        {
          kind: "mc",
          id: "int-tiempo-2-e4",
          prompt: "Al tocar un botón, su función le pone a un cartel \"Uno\", después \"Dos\" y después \"Tres\", y termina. ¿Qué ve la gente?",
          options: [
            "Los tres textos, de a uno",
            "Solamente \"Tres\"",
            "Solamente \"Uno\"",
            "\"UnoDosTres\", todo junto"
          ],
          correctIndex: 1,
          explanation: "La ventana muestra cómo quedó todo al terminar la función. El error típico es imaginar una pausa entre una línea y la otra.",
          concept: "cambios-al-terminar",
          requires: ["cambiar-pieza", "registrar-funcion"]
        }
      ]
    },
    {
      id: "int-tiempo-3",
      title: "¿De quién es el segundo?",
      summary: "\"segundo\" es un evento de la ventana; el módulo reloj dice la hora.",
      cards: [
        {
          title: "Registrarlo en la luz",
          text: "La que cambia es la luz. Entonces parece lógico registrar \"segundo\" en la luz. Corrélo y leé el error hasta el final.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Luz")',
              'luz <- NUEVO pantalla.Dibujo("🟢")',
              "ventana.agregar(luz)",
              "FUNCION frenar(evento) USA luz",
              '  luz.texto <- "🔴"',
              "FIN FUNCION",
              'luz.cuando("segundo", frenar)',
              "ventana.abrir()"
            ],
            hint: "El error dice qué eventos tiene un Dibujo.",
            fails: "event-unknown"
          },
          teaches: ["segundo-de-ventana"]
        },
        {
          title: "El tiempo es de la ventana",
          text: "El tiempo no le pasa a una luz: le pasa a la ventana entera. Por eso \"segundo\" se registra en la ventana. La función después cambia la pieza que quiera, si la nombra en USA.",
          teaches: ["segundo-de-ventana"]
        },
        {
          title: "Dos relojes distintos",
          text: "evento.segundos cuenta desde que abriste la ventana. IMPORTAR reloj trae otra cosa: la hora del aparato. reloj.segundo() va de 0 a 59 y vuelve a empezar. Mirá los dos juntos.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              "IMPORTAR reloj",
              'ventana <- NUEVO pantalla.Ventana("Dos relojes")',
              'aviso <- NUEVO pantalla.Texto("Esperá un segundo")',
              "ventana.agregar(aviso)",
              "FUNCION comparar(evento) USA aviso",
              '  aviso.texto <- "Ventana: " + evento.segundos + ". Reloj: " + reloj.segundo()',
              "FIN FUNCION",
              'ventana.cuando("segundo", comparar)',
              "ventana.abrir()"
            ],
            hint: "¿Qué hace cada uno cuando el reloj pasa de 59?"
          },
          teaches: ["modulo-reloj"]
        },
        {
          title: "Para qué sirve cada uno",
          text: "Para saber cuánto pasó, evento.segundos. Para saber qué hora es, el módulo: reloj.hora(), de 0 a 23; reloj.minuto() y reloj.segundo(). También tiene reloj.dia() y reloj.mes(). Son funciones: llevan paréntesis.",
          teaches: ["modulo-reloj"]
        }
      ],
      soundscape: "terminal",
      difficulty: 433,
      exercises: [
        {
          kind: "fill_blank",
          id: "int-tiempo-3-e1",
          prompt: "Completá para que el corazón lata una vez por segundo:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Enamorado")',
            'corazon <- NUEVO pantalla.Texto("...")',
            "ventana.agregar(corazon)",
            "FUNCION latir(evento) USA corazon",
            '  corazon.texto <- "Latido " + evento.segundos',
            "FIN FUNCION",
            '___.cuando("segundo", latir)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["corazon", "reloj", "ventana"], correctIndex: 2 }],
          explanation: "El evento \"segundo\" es de la ventana. El error típico es registrarlo en la pieza que cambia.",
          concept: "segundo-de-ventana",
          requires: [...TICKS, "expresiones-aritmeticas"]
        },
        {
          kind: "predict_output",
          id: "int-tiempo-3-e2",
          prompt: "La ventana se abre justo cuando el reloj del aparato marca las 10:30:58. ¿Qué dice aviso cinco segundos después?",
          code: [
            "IMPORTAR pantalla",
            "IMPORTAR reloj",
            'ventana <- NUEVO pantalla.Ventana("Casi en punto")',
            'aviso <- NUEVO pantalla.Texto("Nada")',
            "ventana.agregar(aviso)",
            "FUNCION anotar(evento) USA aviso",
            '  aviso.texto <- evento.segundos + " y " + reloj.segundo()',
            "FIN FUNCION",
            'ventana.cuando("segundo", anotar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["5 y 3"],
          explanation: "La ventana lleva 5 segundos abierta y el reloj marca las 10:31:03. El error típico es seguir la cuenta hasta 63, cuando el reloj vuelve a 0 después de 59.",
          concept: "modulo-reloj",
          requires: [...TICKS, "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-tiempo-3-e3",
          prompt: "Un cartel tiene que decir \"Cerrado\" desde las 20, sin importar cuándo se abrió la ventana. ¿Qué dato mira el programa?",
          options: ["evento.segundos", "reloj.segundo()", "ventana.hora()", "reloj.hora()"],
          correctIndex: 3,
          explanation: "La hora del día la da el módulo reloj. El error típico es usar evento.segundos, que solo sabe cuánto hace que se abrió la ventana.",
          concept: "modulo-reloj",
          requires: ["mensaje", "evento-segundo", "evento-datos"]
        },
        {
          kind: "mc",
          id: "int-tiempo-3-e4",
          prompt: "Una ventana lleva abierta un minuto y quince segundos. ¿Cuánto vale evento.segundos en su evento \"segundo\"?",
          options: [
            "75, porque nunca vuelve a cero",
            "15, porque al minuto vuelve a cero",
            "60, porque es lo más que llega",
            "1, porque pasó un minuto entero"
          ],
          correctIndex: 0,
          explanation: "Un minuto son 60 segundos, y la cuenta sigue: 60 más 15. El error típico es pensar en el reloj, que sí vuelve a 0 en cada minuto.",
          concept: "evento-segundo",
          requires: ["mensaje", "evento-datos", "expresiones-aritmeticas"]
        }
      ]
    },
    {
      id: "int-tiempo-4",
      title: "Cuánto dura cada luz",
      summary: "MOD hace que una cuenta que solo crece dé vueltas.",
      cards: [
        {
          title: "Una cuenta que da vueltas",
          text: "evento.segundos crece para siempre, y un semáforo se repite. El resto lo arregla: con MOD 6 sale 1, 2, 3, 4, 5, 0 y otra vez 1. Son seis números que dan vueltas.",
          teaches: ["vuelta-con-mod"]
        },
        {
          title: "Un semáforo de seis segundos",
          text: "El verde dura tres segundos; el amarillo, uno; el rojo, dos. Corrélo contando en voz alta. Después cambialo para que el rojo dure cinco, sin tocar los otros.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Semáforo")',
              'luz <- NUEVO pantalla.Dibujo("🟢")',
              "ventana.agregar(luz)",
              "FUNCION cambiar(evento) USA luz",
              "  vuelta <- evento.segundos MOD 6",
              '  luz.texto <- "🔴"',
              "  SI vuelta < 3 ENTONCES",
              '    luz.texto <- "🟢"',
              "  FIN SI",
              "  SI vuelta == 3 ENTONCES",
              '    luz.texto <- "🟡"',
              "  FIN SI",
              "FIN FUNCION",
              'ventana.cuando("segundo", cambiar)',
              "ventana.abrir()"
            ],
            hint: "Alcanza con cambiar un solo número."
          },
          teaches: ["vuelta-con-mod"]
        },
        {
          title: "Contar los lugares",
          text: "Cada luz dura tantos segundos como números le tocan. Verde: 0, 1 y 2. Amarillo: el 3. Rojo: lo que sobra, 4 y 5. La suma de lo que dura cada una es el número que va después de MOD.",
          teaches: ["vuelta-con-mod"]
        },
        {
          title: "El segundo cero",
          text: "El primer evento llega con 1. El 0 es el momento en que se abre la ventana, y ahí se ve lo que pusiste al crear la pieza. Por eso este semáforo ya nace en verde.",
          teaches: ["vuelta-con-mod"]
        }
      ],
      soundscape: "engine",
      difficulty: 434,
      exercises: [
        {
          kind: "mc",
          id: "int-tiempo-4-e1",
          prompt: "Un semáforo calcula evento.segundos MOD un número para repetir su vuelta. El verde tiene que durar cuatro segundos; el amarillo, uno; el rojo, tres. ¿Qué número va después de MOD?",
          options: ["4, lo que dura el verde", "3, la cantidad de luces", "8, la suma de las tres", "7, el último de la vuelta"],
          correctIndex: 2,
          explanation: "La vuelta entera dura 4 más 1 más 3, y los restos van de 0 a 7. El error típico es poner el último resto en lugar de la cantidad.",
          concept: "vuelta-con-mod",
          requires: ["mensaje", "operador-mod", "evento-segundo", "evento-datos"]
        },
        {
          kind: "predict_output",
          id: "int-tiempo-4-e2",
          prompt: "¿Qué dice barrera a los once segundos de abrir la ventana?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Barrera del tren")',
            'barrera <- NUEVO pantalla.Texto("Arriba")',
            "ventana.agregar(barrera)",
            "FUNCION vigilar(evento) USA barrera",
            "  vuelta <- evento.segundos MOD 5",
            '  barrera.texto <- "Abajo"',
            "  SI vuelta < 2 ENTONCES",
            '    barrera.texto <- "Arriba"',
            "  FIN SI",
            "FIN FUNCION",
            'ventana.cuando("segundo", vigilar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Arriba"],
          explanation: "El resto de 11 dividido 5 es 1, y 1 es menor que 2. El error típico es comparar el 11 directamente, sin sacar el resto.",
          concept: "vuelta-con-mod",
          requires: [...TICKS, "operador-mod", "condicion-si", "comparaciones"]
        },
        {
          kind: "fill_blank",
          id: "int-tiempo-4-e3",
          prompt: "Completá para que, de cada cuatro segundos, la heladera haga ruido tres y descanse uno:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Heladera vieja")',
            'heladera <- NUEVO pantalla.Texto("Silencio")',
            "ventana.agregar(heladera)",
            "FUNCION vibrar(evento) USA heladera",
            "  vuelta <- evento.segundos MOD 4",
            '  heladera.texto <- "Brrr"',
            "  SI vuelta ___ ENTONCES",
            '    heladera.texto <- "Silencio"',
            "  FIN SI",
            "FIN FUNCION",
            'ventana.cuando("segundo", vibrar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["== 0", "< 3", "== 4"], correctIndex: 0 }],
          explanation: "El silencio se queda con un solo resto, el 0, y los otros tres son ruido. El error típico es preguntar por 4, un resto que MOD 4 nunca da.",
          concept: "vuelta-con-mod",
          requires: [...TICKS, "operador-mod", "condicion-si", "comparaciones"]
        },
        {
          kind: "mc",
          id: "int-tiempo-4-e4",
          prompt: "Un semáforo se crea en rojo. Su función, registrada para \"segundo\", lo pone en verde cuando evento.segundos MOD 4 da 0. ¿Cuándo se ve verde por primera vez?",
          options: [
            "Apenas se abre la ventana",
            "A los cuatro segundos",
            "Al primer segundo",
            "A los cinco segundos"
          ],
          correctIndex: 1,
          explanation: "El primer evento trae 1, y el primero que da resto 0 es el 4. El error típico es olvidar que al abrir todavía no corrió la función.",
          concept: "vuelta-con-mod",
          requires: ["mensaje", "operador-mod", "evento-segundo", "evento-datos", "registrar-funcion"]
        }
      ]
    },
    {
      id: "int-tiempo-5",
      title: "El semáforo que duda",
      summary: "Una función mira el tiempo una vez y con eso cambia varias piezas.",
      cards: [
        {
          title: "Un dato, dos piezas",
          text: "Una sola función puede cambiar dos piezas a la vez. Las dos miran la misma vuelta, así nunca se contradicen. ¿Qué segundo es el malo para esta planta?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Planta dramática")',
              'planta <- NUEVO pantalla.Dibujo("🌵")',
              'aviso <- NUEVO pantalla.Texto("Estoy bien")',
              "ventana.agregar(planta)",
              "ventana.agregar(aviso)",
              "FUNCION actuar(evento) USA planta, aviso",
              "  vuelta <- evento.segundos MOD 4",
              '  planta.texto <- "🌵"',
              '  aviso.texto <- "Estoy bien"',
              "  SI vuelta == 0 ENTONCES",
              '    planta.texto <- "🥀"',
              '    aviso.texto <- "¿Y el agua?"',
              "  FIN SI",
              "FIN FUNCION",
              'ventana.cuando("segundo", actuar)',
              "ventana.abrir()"
            ],
            hint: "Contá cuatro segundos."
          },
          teaches: ["cambiar-con-el-tiempo"]
        },
        {
          title: "El plan",
          text: "Vas a hacer un semáforo que en amarillo dice \"Dudá\". Son dos piezas, una función y un evento. La función calcula la vuelta una vez, y con eso decide la luz y el aviso.",
          teaches: ["cambiar-con-el-tiempo"]
        },
        {
          title: "Probá los bordes",
          text: "Un semáforo mal hecho casi siempre falla por un segundo. Contá y mirá justo cuando cambia la luz. Y esperá una vuelta entera: muchos errores aparecen recién en la segunda.",
          teaches: ["cambiar-con-el-tiempo"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 435,
      exercises: [
        {
          kind: "mc",
          id: "int-tiempo-5-e1",
          prompt: "Un semáforo compara evento.segundos con 3 y con 6. Anda bien los primeros seis segundos y después queda en rojo para siempre. ¿Qué le falta?",
          options: [
            "Un MIENTRAS que repita la función",
            "Registrar la función en la luz",
            "Crear la luz ya en color verde",
            "Un MOD para que la cuenta dé vueltas"
          ],
          correctIndex: 3,
          explanation: "La cuenta sigue con 7, 8 y 9, y nunca vuelve a ser menor que 3. El error típico es probar una sola vuelta y darlo por bueno.",
          concept: "vuelta-con-mod",
          requires: ["mensaje", "mientras-bucle", "operador-mod", "evento-segundo", "evento-datos", "registrar-funcion"]
        },
        {
          kind: "predict_output",
          id: "int-tiempo-5-e2",
          prompt: "¿Qué dice mozo a los seis segundos de abrir la ventana?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Restaurante lento")',
            'plato <- NUEVO pantalla.Dibujo("🍽️")',
            'mozo <- NUEVO pantalla.Texto("Buenas")',
            "ventana.agregar(plato)",
            "ventana.agregar(mozo)",
            "FUNCION atender(evento) USA plato, mozo",
            "  vuelta <- evento.segundos MOD 4",
            '  plato.texto <- "🍽️"',
            '  mozo.texto <- "Ya sale"',
            "  SI vuelta == 2 ENTONCES",
            '    plato.texto <- "🍝"',
            '    mozo.texto <- "Servido"',
            "  FIN SI",
            "FIN FUNCION",
            'ventana.cuando("segundo", atender)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Servido"],
          explanation: "El resto de 6 dividido 4 es 2, el segundo del plato. El error típico es creer que \"Servido\" aparece solo una vez, a los dos segundos.",
          concept: "cambiar-con-el-tiempo",
          requires: [...TICKS, "vuelta-con-mod", "operador-mod", "condicion-si", "comparaciones"]
        },
        {
          kind: "write_code",
          id: "int-tiempo-5-e3",
          prompt: "Terminá el semáforo: cada vuelta dura 6 segundos y se repite. Si evento.segundos MOD 6 da 0, 1 o 2, luz dice \"🟢\" y aviso dice \"Seguí\". Si da 3, \"🟡\" y \"Dudá\". Si da 4 o 5, \"🔴\" y \"Frená\".",
          starter: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Semáforo")',
            'luz <- NUEVO pantalla.Dibujo("🟢")',
            'aviso <- NUEVO pantalla.Texto("Seguí")',
            "ventana.agregar(luz)",
            "ventana.agregar(aviso)",
            "",
            "ventana.abrir()"
          ],
          scenes: [
            {
              steps: [
                { see: { luz: { text: "🟢" }, aviso: { text: "Seguí" } } },
                { send: { type: "second" } },
                { send: { type: "second" } },
                { see: { luz: { text: "🟢" }, aviso: { text: "Seguí" } } },
                { send: { type: "second" } },
                { see: { luz: { text: "🟡" }, aviso: { text: "Dudá" } } },
                { send: { type: "second" } },
                { see: { luz: { text: "🔴" }, aviso: { text: "Frená" } } },
                { send: { type: "second" } },
                { see: { luz: { text: "🔴" }, aviso: { text: "Frená" } } },
                { send: { type: "second" } },
                { see: { luz: { text: "🟢" }, aviso: { text: "Seguí" } } }
              ]
            },
            {
              clock: "2026-01-05 22:15:41",
              steps: [
                { send: { type: "second" } },
                { see: { luz: { text: "🟢" }, aviso: { text: "Seguí" } } },
                { send: { type: "second" } },
                { send: { type: "second" } },
                { send: { type: "second" } },
                { send: { type: "second" } },
                { send: { type: "second" } },
                { send: { type: "second" } },
                { send: { type: "second" } },
                { see: { luz: { text: "🟢" }, aviso: { text: "Seguí" } } },
                { send: { type: "second" } },
                { see: { luz: { text: "🟡" }, aviso: { text: "Dudá" } } },
                { send: { type: "second" } },
                { see: { luz: { text: "🔴" }, aviso: { text: "Frená" } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Semáforo")',
            'luz <- NUEVO pantalla.Dibujo("🟢")',
            'aviso <- NUEVO pantalla.Texto("Seguí")',
            "ventana.agregar(luz)",
            "ventana.agregar(aviso)",
            "FUNCION cambiar(evento) USA luz, aviso",
            "  vuelta <- evento.segundos MOD 6",
            '  luz.texto <- "🔴"',
            '  aviso.texto <- "Frená"',
            "  SI vuelta < 3 ENTONCES",
            '    luz.texto <- "🟢"',
            '    aviso.texto <- "Seguí"',
            "  FIN SI",
            "  SI vuelta == 3 ENTONCES",
            '    luz.texto <- "🟡"',
            '    aviso.texto <- "Dudá"',
            "  FIN SI",
            "FIN FUNCION",
            'ventana.cuando("segundo", cambiar)',
            "ventana.abrir()"
          ],
          explanation: "La función calcula la vuelta y con ese número cambia las dos piezas. El error típico es registrar \"segundo\" en la luz, cuando es un evento de la ventana.",
          concept: "cambiar-con-el-tiempo",
          requires: [...TICKS, "segundo-de-ventana", "vuelta-con-mod", "operador-mod", "condicion-si", "comparaciones"]
        }
      ]
    }
  ]
};
