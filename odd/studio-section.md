# Sección "Interfaces": plan aprobado

Aprobado con las recomendaciones: va después de Patrones y el Estudio libre está abierto desde el principio; los choques no llevan nota; `numeros.es_numero(valor)` dice si un texto es un número; la piedra mascota se corrige una vez y después queda libre; el examen lleva pocas ventanas y cortas. El texto gris de un Campo es `pista`, y lo escrito, `valor`.

Los programas de este plan, los errores citados y el proyecto final se probaron con el motor, con hora, azar y tamaño fijos.

## 1. Dónde va
Después de **Patrones de diseño** y antes de **Requerimientos y procesos**. Usa cosas que ya se vieron:
- De Paradigmas, el evento y su reacción (`CUANDO ... HACER`). De Objetos, `NUEVO`, los atributos y las acciones.
- De Programación funcional, pasar una función por su nombre: `saludar` es la función y `saludar()` la llama. Sin eso, `cuando` parece magia.
- De Patrones, el Observador. Es el último requisito que faltaba, por eso no va antes. Requerimientos y Arquitecturas no la necesitan.

Lo nuevo se enseña acá: `IMPORTAR`, las piezas, `cuando` y `olvidar`, `USA`, el evento como JSON y los módulos `reloj` y `azar`.

## 2 y 3. Los diez temas y sus cinco fases
Las fases son siempre las mismas: 1 predecir, 2 correr, 3 investigar, 4 modificar, 5 hacer. 💥 marca dónde se choca **antes** de la tarjeta que le pone nombre al problema. Ni el choque ni la predicción previa llevan nota: se pregunta solo lo que ya se explicó.
- **1. Tu primera ventana.** Enseña a importar, crear piezas, agregarlas y abrir. Cosa boba: un diploma al que llegó tarde.
  1. Mirar el diploma en código y decir qué se va a ver y en qué orden.
  2. 💥 Correrlo sin `ventana.abrir()`: "esta ventana nunca se abrió". Tarjeta: armar no es mostrar.
  3. Crear un texto y no agregarlo: no hay error y tampoco se ve. ¿Dónde quedó?
  4. Cambiarle texto y color con `{ "texto": "Genio durmiendo", "color": "violeta" }`. Tarjeta: qué es un JSON.
  5. Hacer un cartel para la puerta de tu pieza.
- **2. Cuando lo tocan.** Enseña a registrar una función para un evento. Cosa boba: un botón que se queja; las quejas salen con `ESCRIBIR`.
  1. Predecir cuántas quejas salen con cero, uno y dos toques de `boton.cuando("tocar", quejarse)`.
  2. 💥 Correrlo con `FUNCION quejarse()`: "no recibe datos, y cuando algo pasa le llega el evento". Tarjeta: `(evento)` se escribe aunque todavía no se use.
  3. 💥 Probar `quejarse()` en lugar de `quejarse`. Tarjeta: registrar es anotar un nombre; la función corre después, si pasa algo.
  4. 💥 Cambiar "tocar" por "click": el error muestra los eventos que hay. Tarjeta: cómo le dice la industria (punto 4).
  5. Hacer un timbre con dos botones: uno contesta "Ya va" y el otro "No hay nadie".
- **3. Cambiar lo que se ve.** Enseña `USA`. Cosa boba: un contador de mates que a los diez opina.
  1. Predecir el texto después de dos toques.
  2. 💥 Correrlo sin `USA`: abre bien y falla recién con el toque, "El nombre mates no está definido". Tarjeta: una función usa lo de afuera solo si lo dice.
  3. Poner `mates <- 0` adentro de la función: nunca pasa de uno. ¿Por qué?
  4. Agregar un botón que vuelve a cero.
  5. Hacer la cuenta de los alfajores que quedan (ejercicio A).
- **4. Qué trae el evento.** Enseña a leer el evento y sus datos. Cosa boba: "¿Quién fue?", una ventana que acusa al gato o al perro.
  1. Con dos botones y una sola función, predecir a quién acusa. Se mira el evento: `{ "pieza": "gato", "x": 12, "y": 7 }`.
  2. 💥 Pedirle `evento.texto`, que parece lógico: "evento no trae texto: trae pieza, x, y". Recién después, la tarjeta: **el evento es un dato que trae lo suyo y nada más**.
  3. Tocar en distintos lugares y ver en la lista de eventos qué cambia y qué no.
  4. Cambiar el aviso para que diga también en qué `x` fue.
  5. Hacer la ventana que acusa (ejercicio B).
- **5. Lo que alguien escribe.** Enseña `Campo`, "escribir" y `valor`. Cosa boba: un loro que repite todo dos veces.
  1. Predecir cuántas veces corre la función si alguien escribe "hola" letra por letra.
  2. 💥 Usar la misma función para un botón: "evento no trae valor: trae pieza, x, y". Tarjeta: cada evento trae datos distintos.
  3. Comparar `evento.valor` (lo que llegó) con `frase.valor` (lo que hay en el campo): con el segundo, el botón anda.
  4. Pasar edad a años de perro. 💥 Escribir "nueve": "hace falta un número y llegó un texto". Se avisa en el campo que va un número.
  5. Hacer un generador de cumplidos con tu nombre.
- **6. Que elija la suerte.** Enseña el módulo `azar`. Cosa boba: un inventor de excusas para llegar tarde.
  1. Predecir qué puede salir de `azar.elegir(excusas)` y qué no.
  2. 💥 Correrlo sin `IMPORTAR azar`: "falta IMPORTAR azar al principio". Tarjeta: cada módulo se pide.
  3. 💥 Un dado que tira **fuera** de la función: sale siempre el mismo número. Tarjeta: qué corre una vez y qué corre en cada toque.
  4. Mover la tirada adentro y cambiar el dado por uno de veinte caras.
  5. Hacer "Adiviná el número", con pistas de más alto o más bajo.
- **7. El tiempo pasa solo.** Enseña "segundo" y el módulo `reloj`. Cosa boba: un reloj para el que siempre es hora del mate.
  1. Predecir qué muestra a los tres segundos, si nadie toca nada.
  2. 💥 Hacer un semáforo con `MIENTRAS VERDADERO`: "El programa no termina". Tarjeta: la función contesta rápido y vuelve; de esperar se ocupa la ventana.
  3. 💥 Registrar "segundo" en el dibujo: no lo tiene, es de la ventana. Comparar `evento.segundos` con `reloj.segundo()`.
  4. Cambiar cuánto dura cada luz con `MOD`.
  5. Hacer un semáforo que en amarillo dice "Dudá".
- **8. Moverse y esconderse.** Enseña "acercar", `mover`, `visible` y el tamaño de la ventana. Cosa boba: el botón tímido.
  1. Predecir qué función corre al acercarse y cuál al tocar.
  2. 💥 Escaparse siempre 200 a la derecha: al segundo intento el botón se fue de la ventana. Tarjeta: `ventana.ancho` y los bordes.
  3. Leer `x` e `y` antes y después: se cuentan desde la esquina de arriba a la izquierda.
  4. Cambiar el carácter del botón: que se achique, que cambie de color, que se rinda y se esconda.
  5. Hacer el botón que se escapa sin salirse de la ventana (ejercicio C).
- **9. Dejar de responder.** Enseña `olvidar` y varias funciones para un evento. Cosa boba: un botón que a los tres toques renuncia.
  1. Con dos funciones registradas para "tocar", predecir cuáles corren y en qué orden.
  2. 💥 Olvidar dos veces la misma: "no estaba registrada". Tarjeta: `olvidar` saca un nombre de la lista.
  3. Escribir un `Avisador` propio con una lista de funciones. Tarjeta: era el Observador (punto 4).
  4. Hacer que la primera función se olvide y deje a otra en su lugar.
  5. Hacer el botón que renuncia.
- **10. Dibujar con el dedo.** Enseña `Lienzo`, "arrastrar" y guardar eventos. Cosa boba: una hoja espejo que dibuja media cara y completa la otra.
  1. Predecir qué dibuja `punto` con tres eventos de "arrastrar".
  2. 💥 Unir trazos con `linea` sin guardar dónde apoyaste: el segundo sale pegado al final del primero. Tarjeta: el evento de antes también es un dato.
  3. Guardar los eventos en una lista y volver a dibujarlos corridos: lo que pasó se puede repetir.
  4. Agregar el espejo, con `hoja.ancho - evento.x`, y un botón que borra.
  5. Hacer tu hoja, con el truco que quieras.

## 4. Listener y Observador
- **Tema 2, fase 4**, cuando "click" acaba de fallar. La tarjeta: "La industria le dice **listener** a la función que registrás. En JavaScript se escribe `boton.addEventListener("click", saludar)` y acá `boton.cuando("tocar", saludar)`. Son las mismas tres partes: quién, qué evento y qué función". Aclara que no hay nadie mirando el botón: hay una lista de nombres. Después el curso sigue diciendo siempre "registrar" y "función registrada".
- **Tema 9, fase 3**. La pieza es la observada, `cuando` es anotarse, `olvidar` es darse de baja y avisar es recorrer la lista. Ahí se nombra también `removeEventListener`.

## 5. El ejercicio nuevo: "hacé esto en la ventana y tiene que verse aquello"
La persona escribe el programa. La app lo abre, le manda eventos y mira la ventana. Cada paso tiene un evento (`send`, igual que en el motor) o algo que se tiene que ver (`see`, por nombre de pieza y solo con lo que importa). En pantalla se lee: "Tocá *comer* dos veces. *aviso* tiene que decir...". El enunciado da los nombres de las piezas. La hora, el azar y el tamaño son fijos. Un ejercicio puede tener varias listas de pasos, y la primera se muestra como ejemplo. También hace falta una tarjeta **"Probalo"**, sin nota: muestra un programa, se corre ahí mismo y se ve el choque. Hoy las tarjetas solo muestran código y su salida.

**A. Alfajores** (tema 3). Empieza con todo menos `USA` y lo que va adentro de la función.
```
IMPORTAR pantalla
quedan <- 2
ventana <- NUEVO pantalla.Ventana("Alfajores")
aviso <- NUEVO pantalla.Texto("Quedan 2")
comer <- NUEVO pantalla.Boton("Comer uno")
ventana.agregar(aviso)
ventana.agregar(comer)
FUNCION morder(evento) USA quedan, aviso
  quedan <- quedan - 1
  aviso.texto <- "Quedan " + quedan + ". Te vi."
FIN FUNCION
comer.cuando("tocar", morder)
ventana.abrir()
```
Pasos: `[{"see":{"aviso":{"text":"Quedan 2"}}}, {"send":{"type":"touch","piece":"comer","x":5,"y":5}}, {"see":{"aviso":{"text":"Quedan 1. Te vi."}}}, {"send":{"type":"touch","piece":"comer","x":5,"y":5}}, {"see":{"aviso":{"text":"Quedan 0. Te vi."}}}]`

**B. ¿Quién fue?** (tema 4). Empieza con las piezas hechas; faltan la función y los dos `cuando`.
```
IMPORTAR pantalla
ventana <- NUEVO pantalla.Ventana("¿Quién rompió el florero?")
aviso <- NUEVO pantalla.Texto("Nadie sabe nada.")
gato <- NUEVO pantalla.Boton("Gato")
perro <- NUEVO pantalla.Boton("Perro")
ventana.agregar(aviso)
ventana.agregar(gato)
ventana.agregar(perro)
FUNCION acusar(evento) USA aviso
  aviso.texto <- "Fue el " + evento.pieza
FIN FUNCION
gato.cuando("tocar", acusar)
perro.cuando("tocar", acusar)
ventana.abrir()
```
Pasos: `[{"send":{"type":"touch","piece":"perro","x":5,"y":5}}, {"see":{"aviso":{"text":"Fue el perro"}}}, {"send":{"type":"touch","piece":"gato","x":9,"y":5}}, {"see":{"aviso":{"text":"Fue el gato"}}}]`

**C. El botón que se escapa** (tema 8). Editor vacío; el enunciado da los límites. En la prueba, `azar` cae siempre en el medio y la ventana mide 360 por 600.
```
IMPORTAR pantalla
IMPORTAR azar
ventana <- NUEVO pantalla.Ventana("El botón tímido")
timido <- NUEVO pantalla.Boton("Acá")
ventana.agregar(timido)
FUNCION escapar(evento) USA timido, ventana
  timido.mover(azar.entre(0, ventana.ancho - 130), azar.entre(80, ventana.alto - 60))
FIN FUNCION
timido.cuando("acercar", escapar)
ventana.abrir()
```
Pasos: `[{"send":{"type":"near","piece":"timido","x":5,"y":5}}, {"see":{"timido":{"x":115,"y":310}}}]`

## 6. El proyecto final: la piedra mascota
Un dibujo 🪨, un aviso, un campo para el nombre y un botón de comida. Si la tocás, `azar` elige qué hace (nada, o seguir siendo una piedra); esas respuestas las inventa cada uno y no se corrigen. A los 5 segundos sin comer te mira fijo; a los 10 se va, y la ventana olvida "segundo". Se hace con el editor vacío y se corrige con listas de eventos. Después queda guardada para cambiarla como quieras, sin corrección. Al terminar:
> Una IA puede hacer esta ventana en segundos. Esta la hiciste vos: elegiste qué contesta la piedra, sabés qué línea la hace irse y podés cambiarla ahora mismo.

## 7. Lo que hoy no se puede enseñar
- Animaciones suaves y choques: el evento más rápido es "segundo". Es de la etapa 6. También faltan sonido, imágenes propias, guardar entre una apertura y otra, internet, ubicación y cámara.
- Preguntar si un texto es un número: "nueve" corta el programa y no hay cómo evitarlo de forma simple. Afecta a los temas 5 y 6.
- "tecla" queda fuera de las fases porque en el celular no hay teclado siempre; "redimensionar" también. En el celular, "acercar" es un toque cerca.
- `addEventListener` se lee y no se corre. Diseño y medidas no se tocan: las piezas se acomodan solas. La app todavía no abre ventanas: la sección espera a la etapa 4 y pide una versión mínima.

## Preguntas
1. ¿Va después de Patrones? Queda lejos para quien empieza. ¿El Estudio libre se abre antes, para jugar sin la sección?
2. ¿Aprobás chocar antes de explicar, siempre sin nota y con la tarjeta enseguida?
3. ¿Sumamos al lenguaje una forma de saber si un texto es un número? Yo lo haría antes de escribir el tema 5.
4. ¿El proyecto final es la piedra con corrección y después libre, o libre desde el principio?
5. ¿El examen para saltar la sección incluye ejercicios de ventana? Propongo que sí, pocos y cortos.
