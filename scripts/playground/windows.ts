/** Programs with a VENTANA to try the studio: packages/shared/test/windows.test.ts opens and uses each one. */
export interface WindowExample {
  id: string;
  title: string;
  prompt: string;
  code: string;
}

export const WINDOWS: WindowExample[] = [
  {
    id: "window-counter",
    title: "Contador de mates",
    prompt: "Un botón que suma. SIEMPRE mantiene el texto al día: no hace falta cambiarlo a mano en cada toque.",
    code: `mates <- 0

VENTANA "Contador de mates"
  TEXTO cuenta "0"
  TEXTO consejo "Tocá el botón después de cada mate."
  BOTON sumar "Tomé uno"
  BOTON borrar "Empezar de cero"
FIN VENTANA

SIEMPRE cuenta = "Mates de hoy: " + mates
COLOR(sumar, "verde")

CUANDO tocan sumar HACER
  mates <- mates + 1
  SI mates == 5 ENTONCES
    consejo <- "Convidá, che."
  FIN SI
  SI mates == 10 ENTONCES
    consejo <- "Ya sos más yerba que persona."
  FIN SI
FIN CUANDO

CUANDO tocan borrar HACER
  mates <- 0
  consejo <- "Acá no pasó nada."
FIN CUANDO`
  },
  {
    id: "window-dice",
    title: "Dado",
    prompt: "AZAR(1, 6) le pide un número al dispositivo. Nadie sabe cuál va a salir, ni el programa.",
    code: `caras <- ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"]

VENTANA "Dado sin trampa"
  DIBUJO dado "⚀"
  TEXTO aviso "Pensá un número y tirá."
  BOTON tirar "Tirar"
FIN VENTANA

CUANDO tocan tirar HACER
  numero <- AZAR(1, 6)
  dado <- caras[numero]
  SI numero == 6 ENTONCES
    aviso <- "¡Un 6! Decí que fue talento."
  SI NO
    aviso <- "Salió un " + numero + ". La culpa es del dado."
  FIN SI
FIN CUANDO`
  },
  {
    id: "window-guess",
    title: "Adiviná el número",
    prompt: "El nombre de un CAMPO vale lo que la persona escribió. Si parece un número, es un número.",
    code: `FUNCION pista(numero, secreto)
  SI numero < secreto ENTONCES
    RETORNAR "Más alto. Con confianza."
  FIN SI
  RETORNAR "Más bajo. Te fuiste al techo."
FIN FUNCION

FUNCION esNumero(numero)
  PARA i <- 1 HASTA 100 HACER
    SI numero == i ENTONCES
      RETORNAR verdadero
    FIN SI
  FIN PARA
  RETORNAR falso
FIN FUNCION

secreto <- AZAR(1, 100)
intentos <- 0

VENTANA "Adiviná el número"
  TEXTO aviso "Pensé un número del 1 al 100."
  CAMPO intento "Tu número"
  BOTON probar "Probar suerte"
  BOTON otra "Jugar otra vez"
FIN VENTANA

ESCONDER(otra)

CUANDO tocan probar HACER
  SI NO esNumero(intento) ENTONCES
    aviso <- "Eso no es un número del 1 al 100. Buen intento igual."
  SI NO
    intentos <- intentos + 1
    SI intento == secreto ENTONCES
      aviso <- "¡Era el " + secreto + "! Intentos: " + intentos
      ESCONDER(probar)
      MOSTRARSE(otra)
    SI NO
      aviso <- pista(intento, secreto)
    FIN SI
  FIN SI
FIN CUANDO

CUANDO tocan otra HACER
  secreto <- AZAR(1, 100)
  intentos <- 0
  intento <- ""
  aviso <- "Pensé otro. Este es más difícil (mentira)."
  ESCONDER(otra)
  MOSTRARSE(probar)
FIN CUANDO`
  },
  {
    id: "window-light",
    title: "Semáforo",
    prompt: "Nadie toca nada: el que avisa es el reloj, con CUANDO pasa segundo. El semáforo cambia cada 3 segundos.",
    code: `luces <- ["Rojo: frená.", "Verde: pasá.", "Amarillo: dudá."]
luz <- 1
segundos <- 0

FUNCION encender(luz)
  COLOR(rojo, "gris")
  COLOR(amarillo, "gris")
  COLOR(verde, "gris")
  SI luz == 1 ENTONCES
    COLOR(rojo, "rojo")
  FIN SI
  SI luz == 2 ENTONCES
    COLOR(verde, "verde")
  FIN SI
  SI luz == 3 ENTONCES
    COLOR(amarillo, "amarillo")
  FIN SI
FIN FUNCION

VENTANA "Semáforo"
  DIBUJO rojo "●"
  DIBUJO amarillo "●"
  DIBUJO verde "●"
  TEXTO aviso ""
FIN VENTANA

SIEMPRE aviso = luces[luz]

CUANDO abren ventana HACER
  encender(luz)
FIN CUANDO

CUANDO pasa segundo HACER
  segundos <- segundos + 1
  SI segundos MOD 3 == 0 ENTONCES
    luz <- luz MOD 3 + 1
    encender(luz)
  FIN SI
FIN CUANDO`
  },
  {
    id: "window-shy",
    title: "El botón tímido",
    prompt: "CUANDO acercan avisa antes del toque, y MOVER lo lleva a otro lado. Intentá tocarlo.",
    code: `escapes <- 0

VENTANA "El botón tímido"
  TEXTO aviso "Tocá el botón. Dale, es fácil."
  BOTON timido "Tocame"
FIN VENTANA

COLOR(timido, "rosa")

CUANDO acercan timido HACER
  escapes <- escapes + 1
  MOVER(timido, AZAR(0, ANCHO() - 130), AZAR(80, ALTO() - 60))
  aviso <- "Se escapó " + escapes + " veces."
  SI escapes == 1 ENTONCES
    aviso <- "Es tímido. Probá otra vez."
  FIN SI
  SI escapes == 10 ENTONCES
    timido <- "Basta"
  FIN SI
FIN CUANDO

CUANDO tocan timido HACER
  aviso <- "¡Lo agarraste! Ahora le da vergüenza."
  COLOR(timido, "rojo")
FIN CUANDO`
  },
  {
    id: "window-draw",
    title: "Hoja para dibujar",
    prompt: "TOQUE_X() y TOQUE_Y() dicen dónde está el dedo o el mouse. Cada trazo une el punto de antes con el de ahora.",
    code: `color <- "azul"
antes_x <- 0
antes_y <- 0

VENTANA "Hoja para dibujar"
  TEXTO aviso "Dibujá. Con Escape se borra todo."
  LIENZO hoja
  BOTON azul "Azul"
  BOTON rojo "Rojo"
  BOTON borrar "Borrar todo"
FIN VENTANA

COLOR(azul, "azul")
COLOR(rojo, "rojo")

CUANDO tocan hoja HACER
  antes_x <- TOQUE_X()
  antes_y <- TOQUE_Y()
  PINTAR(hoja, antes_x, antes_y, color)
FIN CUANDO

CUANDO arrastran hoja HACER
  LINEA(hoja, antes_x, antes_y, TOQUE_X(), TOQUE_Y(), color)
  antes_x <- TOQUE_X()
  antes_y <- TOQUE_Y()
FIN CUANDO

CUANDO tocan azul HACER
  color <- "azul"
FIN CUANDO

CUANDO tocan rojo HACER
  color <- "rojo"
FIN CUANDO

CUANDO tocan borrar HACER
  LIMPIAR(hoja)
  aviso <- "Hoja nueva. La anterior valía millones."
FIN CUANDO

CUANDO aprietan escape HACER
  LIMPIAR(hoja)
FIN CUANDO`
  }
];
