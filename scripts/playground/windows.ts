/** Programs that open a window, to try the studio: packages/shared/test/windows.test.ts opens and uses each one. */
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
    prompt:
      "Un botón que hace algo. IMPORTAR pantalla trae los botones y los textos, y cuando dice qué función se llama con cada toque. La función nombra en USA lo que va a cambiar.",
    code: `IMPORTAR pantalla

mates <- 0

ventana <- NUEVO pantalla.Ventana("Contador de mates")
cuenta <- NUEVO pantalla.Texto("Todavía ninguno.")
sumar <- NUEVO pantalla.Boton("Tomé uno")
ventana.agregar(cuenta)
ventana.agregar(sumar)

FUNCION tomar(evento) USA mates, cuenta
  mates <- mates + 1
  cuenta.texto <- "Mates de hoy: " + mates
  SI mates == 10 ENTONCES
    cuenta.texto <- "Diez. Ya sos más yerba que persona."
  FIN SI
FIN FUNCION

sumar.cuando("tocar", tomar)
ventana.abrir()`
  },
  {
    id: "window-dice",
    title: "Dado",
    prompt: "Algo que nadie sabe de antemano. El módulo azar elige un número, y ni el programa sabe cuál va a salir.",
    code: `IMPORTAR pantalla
IMPORTAR azar

caras <- ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"]

ventana <- NUEVO pantalla.Ventana("Dado sin trampa")
dado <- NUEVO pantalla.Dibujo("⚀")
aviso <- NUEVO pantalla.Texto("Pensá un número y tirá.")
tirar <- NUEVO pantalla.Boton("Tirar")
ventana.agregar(dado)
ventana.agregar(aviso)
ventana.agregar(tirar)

FUNCION lanzar(evento) USA caras, dado, aviso
  numero <- azar.entre(1, 6)
  dado.texto <- caras[numero]
  aviso.texto <- "Salió un " + numero + ". La culpa es del dado."
FIN FUNCION

tirar.cuando("tocar", lanzar)
ventana.abrir()`
  },
  {
    id: "window-guess",
    title: "Adiviná el número",
    prompt:
      "Leer lo que alguien escribe. Lo que la persona puso en un Campo está en su valor. Se prueba con el botón o con la tecla Enter: las teclas son un evento de la ventana.",
    code: `IMPORTAR pantalla
IMPORTAR azar

secreto <- azar.entre(1, 100)

ventana <- NUEVO pantalla.Ventana("Adiviná el número")
aviso <- NUEVO pantalla.Texto("Pensé un número del 1 al 100.")
intento <- NUEVO pantalla.Campo("Tu número")
probar <- NUEVO pantalla.Boton("Probar suerte")
ventana.agregar(aviso)
ventana.agregar(intento)
ventana.agregar(probar)

FUNCION comparar(evento) USA secreto, aviso, intento
  numero <- intento.valor
  aviso.texto <- "Eso no es un número del 1 al 100."
  PARA i <- 1 HASTA 100 HACER
    SI numero == i Y i < secreto ENTONCES
      aviso.texto <- "Más alto. Con confianza."
    FIN SI
    SI numero == i Y i > secreto ENTONCES
      aviso.texto <- "Más bajo. Te fuiste al techo."
    FIN SI
  FIN PARA
  SI numero == secreto ENTONCES
    aviso.texto <- "¡Era el " + secreto + "! Decí que fue talento."
  FIN SI
FIN FUNCION

FUNCION apretar(evento)
  SI evento.tecla == "enter" ENTONCES
    comparar(evento)
  FIN SI
FIN FUNCION

probar.cuando("tocar", comparar)
ventana.cuando("tecla", apretar)
ventana.abrir()`
  },
  {
    id: "window-light",
    title: "Semáforo",
    prompt: "Algo que pasa solo. Nadie toca nada: la ventana avisa cada segundo, y el evento trae cuántos van.",
    code: `IMPORTAR pantalla

colores <- ["rojo", "verde", "amarillo"]
avisos <- ["Frená.", "Pasá.", "Dudá."]
luz <- 1

ventana <- NUEVO pantalla.Ventana("Semáforo")
foco <- NUEVO pantalla.Dibujo({ "texto": "●", "color": "rojo" })
aviso <- NUEVO pantalla.Texto("Frená.")
ventana.agregar(foco)
ventana.agregar(aviso)

FUNCION cambiar(evento) USA colores, avisos, luz, foco, aviso
  SI evento.segundos MOD 3 == 0 ENTONCES
    luz <- luz MOD 3 + 1
    foco.color <- colores[luz]
    aviso.texto <- avisos[luz]
  FIN SI
FIN FUNCION

ventana.cuando("segundo", cambiar)
ventana.abrir()`
  },
  {
    id: "window-shy",
    title: "El botón tímido",
    prompt: "Dos funciones para el mismo botón: una cuando te acercás y otra cuando lo tocás. Intentá tocarlo.",
    code: `IMPORTAR pantalla
IMPORTAR azar

ventana <- NUEVO pantalla.Ventana("El botón tímido")
aviso <- NUEVO pantalla.Texto("Atrapame si podés")
timido <- NUEVO pantalla.Boton({ "texto": "Acá", "color": "rosa" })
ventana.agregar(aviso)
ventana.agregar(timido)

FUNCION escapar(evento) USA timido, ventana
  x <- azar.entre(0, ventana.ancho - 130)
  y <- azar.entre(80, ventana.alto - 60)
  timido.mover(x, y)
FIN FUNCION

FUNCION atrapado(evento) USA aviso
  aviso.texto <- "¡Me agarraste en " + evento.x + "!"
FIN FUNCION

timido.cuando("acercar", escapar)
timido.cuando("tocar", atrapado)
ventana.abrir()`
  },
  {
    id: "window-draw",
    title: "Hoja para dibujar",
    prompt: "El evento es un dato que se puede guardar. Cada trazo va desde el evento de antes hasta el de ahora.",
    code: `IMPORTAR pantalla

antes <- { "x": 0, "y": 0 }

ventana <- NUEVO pantalla.Ventana("Hoja para dibujar")
hoja <- NUEVO pantalla.Lienzo("Hoja")
borrar <- NUEVO pantalla.Boton("Borrar todo")
ventana.agregar(hoja)
ventana.agregar(borrar)

FUNCION apoyar(evento) USA antes
  antes <- evento
FIN FUNCION

FUNCION trazar(evento) USA antes, hoja
  hoja.linea(antes.x, antes.y, evento.x, evento.y, "azul")
  antes <- evento
FIN FUNCION

FUNCION limpiar(evento) USA hoja
  hoja.limpiar()
FIN FUNCION

hoja.cuando("tocar", apoyar)
hoja.cuando("arrastrar", trazar)
borrar.cuando("tocar", limpiar)
ventana.abrir()`
  }
];
