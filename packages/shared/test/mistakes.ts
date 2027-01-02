import { ERROR_CODES, hasWindow, openProgram, tracePseudocode, type ErrorCode } from "../src/index.js";

const WINDOW = 'IMPORTAR pantalla\nventana <- NUEVO pantalla.Ventana("V")\nsumar <- NUEVO pantalla.Boton("Sumar")\nventana.agregar(sumar)\nventana.abrir()';
const main = (lines: string) => `INICIO\n${lines}\nFIN`;
const open = (lines: string) => `${WINDOW}\n${lines}`;
const many = (count: number, line: string) => Array(count).fill(line).join("\n");
const FUNCTION = "FUNCION f(evento)\nFIN FUNCION";
const COLOURS = "rojo, naranja, amarillo, verde, celeste, azul, violeta, rosa, marrón, gris, negro o blanco";
const CLASSES = "Ventana, Texto, Boton, Campo, Dibujo y Lienzo";
const DATA = "texto, color, visible, x, y, ancho y alto";
const ACTS = "mover, cuando y olvidar";
const WINDOW_ACTS = "cuando, olvidar, agregar, quitar, abrir y cerrar";
const FORGET = "f no estaba registrada para tocar en este Boton.";

/** Every kind of mistake, with programs that make it; the message is here when no other test has it. */
export const MISTAKES: Record<ErrorCode, [program: string, message?: string][]> = {
  "after-end": [["INICIO\nFIN\nESCRIBIR 1"]],
  "ask-as-value": [[main("x <- LEER()")]],
  "ask-in-window": [
    [open("LEER n"), "LEER no va en un programa que abre una ventana: para pedir un dato se usa un Campo."],
    [open("x <- LEER()"), "LEER no va en un programa que abre una ventana: para pedir un dato se usa un Campo."]
  ],
  "assign-form": [[main("x = 3")]],
  "assign-target": [[main("f() <- 3")]],
  "block-in-block": [[main("FUNCION f()\nFIN FUNCION")], ["INICIO\nFIN\nCLASE A\nFIN CLASE"]],
  "bracket-unclosed": [[main("l <- [1")]],
  "braces": [[main("SI 1 > 0 {")]],
  "class-line": [["CLASE A\nESCRIBIR 1\nFIN CLASE"], [main("PRIVADO x")]],
  "class-unknown": [
    [main("x <- NUEVO Perro()")],
    [open('x <- NUEVO Boton("a")'), "La clase Boton no existe; la del módulo es pantalla.Boton."],
    [open('x <- NUEVO pantalla.Botn("a")'), `pantalla no tiene la clase Botn: tiene ${CLASSES}. ¿Quisiste escribir Boton?`],
    [open("x <- NUEVO pantalla.boton()"), `pantalla no tiene la clase boton: tiene ${CLASSES}. ¿Quisiste escribir Boton?`]
  ],
  "colour-unknown": [[open('sumar.color <- "fucsia"'), `El color "fucsia" no existe: podés usar ${COLOURS}.`]],
  "column-unknown": [["TABLA t: a\n1\nFIN TABLA\nMOSTRAR b DE t"]],
  "comma-missing": [[main('ESCRIBIR 1 "a"')]],
  "comma-not-join": [[open('sumar.texto <- "Van ", 3')], ['FUNCION f()\nRETORNAR "a", 1\nFIN FUNCION\nINICIO\nFIN']],
  "comparison-chained": [[main("SI 1 < 2 < 3 ENTONCES\nFIN SI")]],
  "comparison-equals": [[main("SI 1 = 2 ENTONCES\nFIN SI")]],
  "contract-line": [["CONTRATO C\nx\nFIN CONTRATO"]],
  "contract-unfulfilled": [["CONTRATO C\nACCION f()\nFIN CONTRATO\nCLASE A CUMPLE C\nFIN CLASE\nINICIO\nx <- NUEVO A()\nFIN"]],
  "contract-unknown": [["CLASE A CUMPLE C\nFIN CLASE"]],
  "data-count": [
    [main("x <- LONGITUD()")],
    [open("sumar.mover(1)"), "La cantidad de datos no coincide: mover recibe 2 (x e y) y le pasaste 1."],
    [open('x <- NUEVO pantalla.Boton("a", "b")'), "La cantidad de datos no coincide: Boton recibe 1 (un texto o un JSON con sus datos) y le pasaste 2."],
    [open("ventana.agregar()"), "La cantidad de datos no coincide: agregar recibe 1 (la pieza) y le pasaste 0."]
  ],
  "divide-by-zero": [[main("x <- 1 / 0")]],
  "each-form": [[main("PARA CADA x [1] HACER\nFIN PARA")], [main("PARA x EN [1] HACER\nFIN PARA")]],
  "each-value": [[main("PARA CADA x EN 3 HACER\nFIN PARA")]],
  "else-condition": [[main("SI 1 > 0 ENTONCES\nSI NO SI 1 > 0 ENTONCES\nFIN SI")]],
  "else-stray": [[main("SI NO")]],
  "empty": [[main("x <- PRIMERO([])")], ["IMPORTAR azar\nINICIO\nx <- azar.elegir([])\nFIN", "La lista está vacía."]],
  "end-bare": [["FUNCION f()\nFIN"], [open("FUNCION f()\nFIN")]],
  "end-missing": [[main("SI 1 > 0 ENTONCES")]],
  "end-stray": [[main("FIN SI")]],
  "endless-loop": [[main("MIENTRAS 1 > 0 HACER\nFIN MIENTRAS")]],
  "event-missing": [["CUANDO HACER\nFIN CUANDO"]],
  "event-unknown": [
    [open('sumar.cuando("tocr", (e) -> 1)'), 'Un Boton no tiene el evento "tocr": los suyos son tocar, acercar y arrastrar. ¿Quisiste escribir tocar?'],
    [open('sumar.cuando("Tocar", (e) -> 1)'), 'Un Boton no tiene el evento "Tocar": los suyos son tocar, acercar y arrastrar. ¿Quisiste escribir tocar?'],
    [open('sumar.cuando("tecla", (e) -> 1)'), 'Un Boton no tiene el evento "tecla": los suyos son tocar, acercar y arrastrar.'],
    [open('sumar.olvidar("click", (e) -> 1)'), 'Un Boton no tiene el evento "click": los suyos son tocar, acercar y arrastrar.'],
    [open('ventana.cuando("escribir", (e) -> 1)'), 'Una Ventana no tiene el evento "escribir": los suyos son tocar, acercar, arrastrar, tecla, redimensionar y segundo.']
  ],
  "event-without-reaction": [[main("x <- 1")]],
  "field-empty": [["CLASE A\nx\nFIN CLASE\nINICIO\na <- NUEVO A()\nESCRIBIR a.x\nFIN"]],
  "for-arrow-missing": [[main("PARA i = 1 HASTA 2 HACER\nFIN PARA")]],
  "foreign-word": [[main("IF 1 > 0")]],
  "function-in-class": [["CLASE A\nFUNCION f()\nFIN FUNCION\nFIN CLASE"], ["OBJETO A\nFUNCION f()\nFIN FUNCION\nFIN OBJETO"]],
  "function-unknown": [[main("x <- doble(2)")]],
  "header-end-missing": [[main("SI 1 > 0")]],
  "header-line": [[main("SI 1 > 0 ENTONCES x <- 1")]],
  "import-form": [
    ["IMPORTAR", "Falta el nombre del módulo: se escribe IMPORTAR pantalla."],
    ["IMPORTAR 3", "Falta el nombre del módulo: se escribe IMPORTAR pantalla."],
    ['IMPORTAR "pantalla"', "El nombre del módulo va sin comillas: IMPORTAR pantalla."],
    ["IMPORTAR pantalla, azar", "Cada módulo va en su propia línea, con su IMPORTAR."],
    ["IMPORTAR pantalla azar", "Cada módulo va en su propia línea, con su IMPORTAR."]
  ],
  "import-late": [
    ["x <- 1\nIMPORTAR pantalla", "IMPORTAR va al principio, antes que todo lo demás."],
    [main("IMPORTAR azar"), "IMPORTAR va al principio, antes que todo lo demás."],
    ["CLASE A\nIMPORTAR azar\nFIN CLASE", "IMPORTAR va al principio, antes que todo lo demás."]
  ],
  "import-repeated": [["IMPORTAR azar\nIMPORTAR azar", "El módulo azar ya está importado más arriba."]],
  "instruction-unknown": [[main("ESCRIBI 1")], ["IMPORTR azar", 'No conozco la instrucción "IMPORTR". ¿Quisiste escribir IMPORTAR?']],
  "json-name": [[main("mapa <- MAPA()\nPONER(mapa, 7, 1)\nd <- mapa.obtener_json()")]],
  "json-by-module": [[main("x <- CLAVES({})")], [main('x <- TIENE({}, "a")')]],
  "json-form": [
    [main("x <- { nombre: 1 }"), 'Los nombres de un JSON van entre comillas: "nombre".'],
    [main("x <- { 1: 2 }"), "Cada dato de un JSON empieza con su nombre entre comillas."],
    [main('x <- { "a": 1, }'), "Cada dato de un JSON empieza con su nombre entre comillas."],
    [main('x <- { "a" 1 }'), 'Faltan los dos puntos después de "a".'],
    [main('x <- { "a": 1 "b": 2 }'), "Los datos de un JSON se separan con comas."]
  ],
  "json-lacks": [[main('d <- { "a": 1 }\nx <- d.b'), "d no trae b: trae a."], [main('d <- { "a": {} }\nx <- d.a.b'), "a no trae b: está vacío."]],
  "json-name-repeated": [[main('d <- { "a": 1, "a": 2 }'), 'El nombre "a" está dos veces en este JSON.']],
  "json-not-data": [[open('d <- { "a": sumar }'), 'En un JSON van datos, y "a" tiene un Boton.']],
  "json-unclosed": [[main('d <- { "a": 1'), "Falta cerrar una llave: cada { tiene su }."]],
  "keeps-too-much": [[open("l <- []\nPARA i <- 1 HASTA 190 HACER\nAGREGAR(l, VECTOR(10000))\nFIN PARA\nFUNCION f(e) USA l\nPARA i <- 1 HASTA 190 HACER\nAGREGAR(l, VECTOR(10000))\nFIN PARA\nFIN FUNCION\nventana.cuando(\"segundo\", f)")]],
  "key-missing": [[main('x <- OBTENER(MAPA(), "a")')], [main('BORRAR(MAPA(), "a")')]],
  "line-end-sign": [[main("x <- 1;")]],
  "line-failed": [["IMPORTAR reloj\nINICIO\nx <- reloj.hora()\nFIN"]],
  "line-start-sign": [[main("+ 1")]],
  "listener-called": [
    [open(`${FUNCTION}\nsumar.cuando("tocar", f())`), "f() llama a la función en este momento: en cuando va su nombre solo, f."],
    [open(`${FUNCTION}\nsumar.olvidar("tocar", f())`), "f() llama a la función en este momento: en olvidar va su nombre solo, f."]
  ],
  "listener-missing": [
    [open(`${FUNCTION}\nsumar.olvidar("tocar", f)`), FORGET],
    [open(`${FUNCTION}\nsumar.cuando("acercar", f)\nsumar.olvidar("tocar", f)`), FORGET],
    [open(`${FUNCTION}\nsumar.cuando("tocar", f)\nsumar.olvidar("tocar", f)\nsumar.olvidar("tocar", f)`), FORGET],
    [open('sumar.cuando("tocar", (e) -> 1)\nsumar.olvidar("tocar", (e) -> 1)'), "Esa función no estaba registrada para tocar en este Boton."]
  ],
  "listener-parameters": [
    [open('FUNCION f()\nFIN FUNCION\nsumar.cuando("tocar", f)'), "f no recibe datos, y cuando algo pasa le llega el evento: se escribe FUNCION f(evento)."],
    [open('FUNCION f(a, b)\nFIN FUNCION\nsumar.cuando("tocar", f)'), "f recibe 2 datos, y cuando algo pasa le llega uno solo: el evento."],
    [open('sumar.cuando("tocar", () -> 1)'), "Esa función no recibe datos, y cuando algo pasa le llega el evento: va (evento) antes de ->."]
  ],
  "list-too-long": [[main("x <- VECTOR(10001)")]],
  "listener-not-function": [[open('sumar.cuando("tocar", "f")')]],
  "logic-line": [["¿madre(Ana)?\nhola"]],
  "logic-value-missing": [["¿madre(Ana,)?"]],
  "member-form": [
    [open("ventana.abrir"), "Faltan los paréntesis después de abrir."],
    [open("ventana.agregar sumar"), "Faltan los paréntesis después de agregar."],
    [open("x <- sumar.mover"), "mover es una acción: se escribe con paréntesis."],
    [open('sumar.texto("a")'), "texto es un dato: se escribe sin paréntesis."],
    ["IMPORTAR reloj\nINICIO\nESCRIBIR reloj.hora\nFIN", "hora es una función de reloj: se escribe reloj.hora()."],
    [open('x <- pantalla.Boton("a")'), "Falta NUEVO antes de pantalla.Boton."],
    [open("x <- pantalla.Boton"), "Falta NUEVO antes de pantalla.Boton."]
  ],
  "member-read-only": [
    [open("ventana.ancho <- 100"), "El ancho de una Ventana lo decide el dispositivo: se lee y no se cambia."],
    [open("pantalla.ancho <- 1"), "Un módulo no se cambia: solo se usa lo que trae."]
  ],
  "member-unknown": [
    ["CLASE A\nFIN CLASE\nINICIO\na <- NUEVO A()\nESCRIBIR a.x\nFIN"],
    ["CLASE A\nFIN CLASE\nINICIO\na <- NUEVO A()\na.x()\nFIN"],
    [open("x <- sumar.titulo"), `Un Boton no tiene titulo: tiene ${DATA}, y sabe ${ACTS}.`],
    [open('sumar.txto <- "a"'), `Un Boton no tiene txto: tiene ${DATA}. ¿Quisiste escribir texto?`],
    [open('sumar.valor <- "a"'), `Un Boton no tiene valor: tiene ${DATA}.`],
    [open("ventana.x <- 1"), "Una Ventana no tiene x: tiene texto, color, ancho y alto."],
    [open('x <- NUEVO pantalla.Boton({ "colr": "rojo" })'), `Un Boton no tiene colr: tiene ${DATA}. ¿Quisiste escribir color?`],
    [open("sumar.saltar()"), `Un Boton no sabe saltar: sabe ${ACTS}.`],
    [open("sumar.limpiar()"), `Un Boton no sabe limpiar: sabe ${ACTS}.`],
    [open("ventana.agrega(sumar)"), `Una Ventana no sabe agrega: sabe ${WINDOW_ACTS}. ¿Quisiste escribir agregar?`],
    ["IMPORTAR reloj\nINICIO\nx <- reloj.horas()\nFIN", "reloj no tiene horas: tiene hora, minuto, segundo, dia y mes. ¿Quisiste escribir hora?"],
    ["IMPORTAR reloj\nINICIO\nx <- reloj.zapato\nFIN", "reloj no tiene zapato: tiene hora, minuto, segundo, dia y mes."]
  ],
  "module-not-imported": [
    ['x <- NUEVO pantalla.Boton("a")', "El nombre pantalla no está definido: si es el módulo, falta IMPORTAR pantalla al principio."],
    [main("x <- azar.entre(1, 2)"), "El nombre azar no está definido: si es el módulo, falta IMPORTAR azar al principio."]
  ],
  "module-unknown": [
    ["IMPORTAR pantala", "No existe el módulo pantala: los que hay son pantalla, reloj, azar, json y numeros. ¿Quisiste escribir pantalla?"],
    ["IMPORTAR Pantalla", "No existe el módulo Pantalla: los que hay son pantalla, reloj, azar, json y numeros. ¿Quisiste escribir pantalla?"],
    ["IMPORTAR camara", "No existe el módulo camara: los que hay son pantalla, reloj, azar, json y numeros."],
    ["IMPORTAR pantalla\nx <- NUEVO pantala.Boton()", "No existe el módulo pantala: los que hay son pantalla, reloj, azar, json y numeros. ¿Quisiste escribir pantalla?"]
  ],
  "name-broken": [[main("mi edad <- 1")]],
  "name-is-text": [[open("sumar.cuando(tocar, (e) -> 1)")], [open("sumar.color <- rojo")]],
  "name-missing": [["FUNCION\nFIN FUNCION"]],
  "name-of-module": [["IMPORTAR azar\nINICIO\nLEER azar\nFIN", "azar es el nombre de un módulo importado: elegí otro nombre."]],
  "name-outside": [["FUNCION f()\nRETORNAR n\nFIN FUNCION\nINICIO\nn <- 1\nx <- f()\nFIN"]],
  "name-repeated": [["FUNCION f()\nFIN FUNCION\nFUNCION f()\nFIN FUNCION"]],
  "name-reserved": [[main("PARA <- 1")]],
  "name-unknown": [[main("ESCRIBIR x")], [open("ventana.agregar(boton)"), "El nombre boton no está definido: guardá un valor antes de usarlo."]],
  "nested-too-deep": [[main(`x <- ${"(".repeat(60)}1${")".repeat(60)}`)]],
  "no-result": [
    ["FUNCION f()\nFIN FUNCION\nINICIO\nx <- f()\nFIN"],
    [open("x <- sumar.mover(1, 2)"), "mover no devuelve ningún valor."],
    [main("x <- FILTRAR([1], (a) -> 1)").replace("(a) -> 1", "g").replace("INICIO", "FUNCION g(a)\nFIN FUNCION\nINICIO")]
  ],
  "number-too-big": [[main(`x <- 1${"0".repeat(300)}\nx <- x * x`)]],
  "object-as-text": [[open('x <- "a" + sumar')]],
  "parameter-hides": [["CLASE A\nx <- 1\nCONSTRUIR(x)\nx <- x\nFIN CONSTRUIR\nFIN CLASE\nINICIO\na <- NUEVO A(1)\nFIN"]],
  "parentheses-missing": [["FUNCION f\nFIN FUNCION"], [main("x <- NUEVO A")]],
  "parenthesis-unclosed": [[main("x <- (1 + 2")]],
  "piece-elsewhere": [
    [open('otra <- NUEVO pantalla.Ventana("W")\notra.agregar(sumar)'), "sumar ya está en otra ventana: una pieza va en una sola."]
  ],
  "window-in-window": [[open("ventana.agregar(ventana)"), "Una Ventana no va adentro de otra."]],
  "piece-missing": [
    [open('b <- NUEVO pantalla.Boton("a")\nventana.quitar(b)'), "b no está en esta ventana."],
    [open('ventana.quitar(NUEVO pantalla.Boton("a"))'), "Esa pieza no está en esta ventana."]
  ],
  "piece-repeated": [[open("ventana.agregar(sumar)"), "sumar ya está en esta ventana."]],
  "piece-text-too-long": [[open(`sumar.texto <- "${"a".repeat(2001)}"`)]],
  "piece-replaced": [[open('sumar <- "a"')]],
  "position-out": [[main("l <- []\nx <- l[1]")]],
  "print-empty": [[main("ESCRIBIR")]],
  "prints-too-much": [[main("PARA i <- 1 HASTA 501 HACER\nESCRIBIR i\nFIN PARA")], [main("MIENTRAS 1 > 0 HACER\nESCRIBIR 1\nFIN MIENTRAS")]],
  "private": [["CLASE A\nPRIVADO x <- 1\nFIN CLASE\nINICIO\na <- NUEVO A()\nESCRIBIR a.x\nFIN"]],
  "program-too-long": [[many(201, "x")], ["x".repeat(8001)]],
  "question-marks": [["madre(Ana)?"]],
  "quotes-missing": [[main("ESCRIBIR Hola mundo")]],
  "quotes-single": [[main("ESCRIBIR 'a'")]],
  "quotes-unclosed": [[main('ESCRIBIR "a')]],
  "read-form": [[main("LEER")], [main("LEER a, b")], [main("LEER f()")]],
  "read-no-data": [[main("LEER a")]],
  "return-outside": [[main("RETORNAR 1")]],
  "self-outside": [[main("ESCRIBIR ESTE")]],
  "semicolon": [[main("x <- 1; y <- 2")]],
  "shortcut-sign": [[main("x <- 1\nx++")], [main("x <- 1\nx--")]],
  "show-form": [[main("MOSTRAR x")], ["TABLA t: a\nFIN TABLA\nMOSTRAR a b DE t"]],
  "start-missing": [["ESCRIBIR 1"]],
  "start-repeated": [["INICIO\nFIN\nINICIO\nFIN"], [main("INICIO")]],
  "step-zero": [[main("PARA i <- 1 HASTA 2 PASO 0 HACER\nFIN PARA")]],
  "surplus": [[main("x <- 1 2")]],
  "symbol-unknown": [[main("x <- 1 # 2")]],
  "table-form": [["TABLA t\nFIN TABLA"], ["TABLA t: a, b\n1\nFIN TABLA"]],
  "table-unknown": [["MOSTRAR a DE t"]],
  "text-too-long": [[main('t <- "a"\nMIENTRAS 1 > 0 HACER\nt <- t + t\nFIN MIENTRAS')]],
  "too-deep": [["FUNCION f()\nRETORNAR f()\nFIN FUNCION\nINICIO\nx <- f()\nFIN"]],
  "too-many-pieces": [[open('PARA i <- 1 HASTA 100 HACER\nventana.agregar(NUEVO pantalla.Texto("a"))\nFIN PARA')]],
  "too-many-steps": [[main("PARA i <- 1 HASTA 200000 HACER\nFIN PARA")]],
  "too-nested-to-show": [[main("l <- []\nAGREGAR(l, l)\nESCRIBIR l"), "La lista tiene demasiadas listas adentro para mostrarla."]],
  "until-missing": [[main("PARA i <- 1 HACER\nFIN PARA")]],
  "uses-not-needed": [
    ["FUNCION g()\nFIN FUNCION\nFUNCION f() USA g\nFIN FUNCION\nINICIO\nFIN", "g no va en USA: ya se puede usar en cualquier parte."],
    ["IMPORTAR azar\nFUNCION f() USA azar\nFIN FUNCION\nINICIO\nFIN", "azar no va en USA: ya se puede usar en cualquier parte."],
    ["OBJETO caja\nFIN OBJETO\nFUNCION f() USA caja\nFIN FUNCION\nINICIO\nFIN", "caja no va en USA: ya se puede usar en cualquier parte."]
  ],
  "uses-parameter": [["FUNCION f(a) USA a\nFIN FUNCION\nINICIO\na <- 1\nFIN", "a es a la vez un dato que recibe f y una variable de su USA: ponele otro nombre al dato."]],
  "uses-unknown": [
    ["FUNCION f() USA juego\nFIN FUNCION\nINICIO\nFIN", "f USA juego, pero el programa no tiene ninguna variable que se llame así."],
    ["FUNCION f() USA Juego\nFIN FUNCION\nINICIO\njuego <- 1\nFIN", "f USA Juego, pero el programa no tiene ninguna variable que se llame así. ¿Quisiste escribir juego?"],
    ["FUNCION f() USA b\nFIN FUNCION\nFUNCION g()\nb <- 1\nFIN FUNCION\nINICIO\nFIN", "f USA b, pero el programa no tiene ninguna variable que se llame así."]
  ],
  "value-from-always": [[main("SIEMPRE x = 1\nx <- 2")]],
  "value-missing": [[main("x <- 1 +")], [main("SIEMPRE x")]],
  "value-not-shown": [[main("ESCRIBIR (x) -> x")], [main("ESCRIBIR PILA()")], ["IMPORTAR azar\nINICIO\nESCRIBIR azar\nFIN", "Un módulo no se puede mostrar."]],
  "when-in-window": [[open("CUANDO tocan sumar HACER\nFIN CUANDO"), 'En un programa con ventana se usa pieza.cuando("tocar", funcion) en lugar de CUANDO.']],
  "whole-number": [
    [main("x <- VECTOR(1.5)")],
    ["IMPORTAR azar\nINICIO\nx <- azar.entre(1, 2.5)\nFIN", "azar.entre recibe dos números enteros."]
  ],
  "window-elsewhere": [["IMPORTAR pantalla", 'Este programa abre una ventana: se mira con "Ver".']],
  "window-missing": [[main("x <- 1")]],
  "window-not-opened": [["IMPORTAR pantalla\nx <- 1"]],
  "wrong-type": [
    [main('x <- 1 - "a"')],
    [open('sumar.cuando("tocar", 3)'), "Acá hace falta una función y llegó un número."],
    [open("sumar.cuando(3, (e) -> 1)"), "Acá hace falta el nombre de un evento, entre comillas, y llegó un número."],
    [open("ventana.agregar(NADA)"), "Acá hace falta una pieza y llegó NADA."],
    [open('ventana.agregar("sumar")'), "Acá hace falta una pieza y llegó un texto."],
    [open("x <- NADA\nx.agregar(sumar)"), "Acá hace falta un objeto y llegó NADA."],
    [open("x <- NUEVO pantalla.Boton([3])"), "Acá hace falta un texto o un JSON y llegó una lista."],
    [open("sumar.color <- 3"), "Acá hace falta el nombre de un color, entre comillas, y llegó un número."],
    [open("sumar.visible <- 1"), "Acá hace falta algo verdadero o falso y llegó un número."],
    [open('sumar.x <- "a"'), "Acá hace falta un número y llegó un texto."],
    [open("x <- azar.entre(1, 2)").replace("\n", "\nIMPORTAR azar\n").replace("(1,", '("a",'), "Acá hace falta un número y llegó un texto."],
    [main('d <- { "a": 1 }\nd.a()'), "Acá hace falta un objeto y llegó un JSON."]
  ],
  "written-not-number": [[open('c <- NUEVO pantalla.Campo({ "pista": "a", "valor": "mil" })\nx <- c.valor * 2')]]
};

/** What stops a program, run or opened as it needs. */
export function failureOf(code: ErrorCode, program: string) {
  const lines = program.split("\n");
  const now = () => {
    if (code === "line-failed") throw new Error("no clock");
    return new Date(0);
  };
  const device = { now, random: () => 0, size: () => ({ width: 1, height: 1 }), position: () => undefined };
  if (code === "window-missing" || (hasWindow(lines) && code !== "window-elsewhere")) {
    const session = openProgram(lines, device);
    if (!session.error) session.send({ type: "second" });
    return session.error;
  }
  const events = code === "event-without-reaction" ? ["tocan algo"] : [];
  const { code: found, error } = tracePseudocode(lines, [], { device, events });
  return error && { ...error, code: found };
}
