import type { ErrorCode, WarningCode } from "./codes.js";

/**
 * What there is to understand behind each kind of mistake, for somebody that
 * never programmed. It talks about the kind, never about the program.
 */
export interface Help {
  /** Why it happens. */
  why: string;
  /** How it is solved in general; after a line break, an example of code. */
  how: string;
}

/** The help of an error or of a warning. */
export const helpFor = (code: ErrorCode | WarningCode): Help => HELPS[code];

const EXTRA_SIGN: Help = {
  why: "Otros lenguajes, y también las frases, terminan con un signo. Acá alcanza con pasar a la línea de abajo.",
  how: "Escribí una instrucción por línea y terminala sin ningún signo:\nx <- 1\ny <- 2"
};
const NEVER_ENDS: Help = {
  why: "Una computadora repite mientras se lo pidan, aunque sea para siempre. Si nada cambia adentro, la condición da siempre lo mismo. También puede ser que termine, pero después de demasiadas vueltas.",
  how: "Fijate que el dato que mira la condición cambie en cada vuelta:\nn <- 3\nMIENTRAS n > 0 HACER\n  n <- n - 1\nFIN MIENTRAS"
};
const TOO_MUCH: Help = {
  why: "Hay un tope de tamaño para que el programa no se quede sin memoria. Casi siempre se llega cuando algo se repite y agrega más en cada vuelta.",
  how: "Mirá qué parte crece y cuántas veces se repite. Agregá solo cuando haga falta, o borrá lo que ya no se usa."
};
const EXTRA_OPEN: Help = {
  why: "Cada bloque se abre con una palabra y se cierra con FIN. Al mover o borrar líneas, puede quedar uno de los dos sin su pareja.",
  how: "Recorré el programa desde arriba y uní cada comienzo con su final:\nSI 3 > 2 ENTONCES\n  ESCRIBIR \"sí\"\nSI NO\n  ESCRIBIR \"no\"\nFIN SI"
};
const NAME_FOR_SOMETHING: Help = {
  why: "Las cosas que creamos se usan después por su nombre. Si el nombre no está, o empieza con un número o un signo, no hay forma de llamarlas.",
  how: "Poné un nombre que diga para qué sirve y que empiece con una letra:\nFUNCION saludar()\n  ESCRIBIR \"Hola\"\nFIN FUNCION"
};
const NAME_TAKEN: Help = {
  why: "Un nombre señala una sola cosa. Si dos cosas se llaman igual, la computadora no sabe cuál de las dos querés usar.",
  how: "Cambiá uno de los dos nombres por uno más preciso, y cambialo también en los lugares donde lo usás."
};
const PIECE_PLACE: Help = {
  why: "Una pieza es una sola cosa, como un botón de verdad: está en una ventana y una sola vez. Guardarla en otra variable no hace una copia.",
  how: "Si querés dos iguales, creá otra con NUEVO. Si querés cambiarla de ventana, primero sacala con quitar y después usá agregar."
};
const CONTRACT: Help = {
  why: "Un contrato es una lista de promesas: nombra las acciones que una clase tiene que saber hacer, sin decir cómo las hace.",
  how: "Escribí el contrato arriba, solo con nombres de acciones. Cada clase que lo cumple tiene todas, y ahí sí va lo que hacen:\nCONTRATO Volador\n  ACCION volar()\nFIN CONTRATO"
};
const CLASS_INSIDE: Help = {
  why: "Una clase es un molde: dice qué datos tiene cada objeto y qué sabe hacer. Una ACCION es de una clase: si no es de ninguna, se escribe FUNCION.",
  how: "Adentro van los datos y las acciones. Lo que se hace va adentro de una acción:\nCLASE Gato\n  nombre <- \"Michi\"\n  ACCION hablar()\n    ESCRIBIR \"miau\"\n  FIN ACCION\nFIN CLASE"
};
const TABLE: Help = {
  why: "Una tabla es como una planilla: tiene un nombre, columnas y filas. Cada fila lleva un dato para cada columna.",
  how: "Primero va el nombre con dos puntos y las columnas, separadas por comas. Después, una fila por línea:\nTABLA notas: nombre, nota\n  \"Ana\", 9\nFIN TABLA"
};

const HELPS: Record<ErrorCode | WarningCode, Help> = {
  // How the text is written
  "program-too-long": {
    why: "El editor acepta programas de hasta cierto largo, para poder leerlos y probarlos rápido.",
    how: "Buscá partes que se repitan: una función las escribe una sola vez y después alcanza con llamarla."
  },
  "quotes-unclosed": {
    why: "Las comillas marcan dónde empieza y dónde termina un texto. Sin la segunda, la computadora cree que todo lo que sigue es parte del texto.",
    how: "Poné una comilla en cada punta del texto, en la misma línea:\nESCRIBIR \"Hola\""
  },
  "quotes-single": {
    why: "Hay varios signos parecidos a las comillas, y algunos lenguajes aceptan más de uno. Acá se usa siempre el mismo.",
    how: "Cambiá los dos signos, el del principio y el del final, por comillas dobles:\nESCRIBIR \"Hola\""
  },
  "quotes-missing": {
    why: "Las palabras sin comillas son nombres de cosas guardadas; con comillas, se muestran tal cual. La computadora no puede adivinar cuál de las dos querías.",
    how: "Poné entre comillas lo que se muestra igual, y separá con comas lo que es de distinta clase:\nESCRIBIR \"Tengo \", 3, \" gatos\""
  },
  "braces": {
    why: "En otros lenguajes las llaves { } marcan dónde empieza y termina un bloque. Acá eso se dice con palabras, y las llaves quedan para los datos con nombre.",
    how: "Terminá el comienzo del bloque con su palabra y cerralo con FIN:\nSI 3 > 2 ENTONCES\n  ESCRIBIR \"sí\"\nFIN SI"
  },
  "symbol-unknown": {
    why: "El lenguaje usa pocos signos: los de las cuentas, las comparaciones, las comas, los paréntesis y algunos más. Los otros solo tienen sentido adentro de un texto.",
    how: "Si es parte de lo que se muestra, ponelo entre comillas. Si no, borralo:\nESCRIBIR \"Fila #1\""
  },
  "line-end-sign": EXTRA_SIGN,
  "line-start-sign": {
    why: "Cada línea le pide algo a la computadora, así que empieza con una palabra: una instrucción o el nombre de algo.",
    how: "Si es una cuenta, guardala o mostrala. Si es la continuación de la línea de arriba, juntalas:\ntotal <- 2 + 3"
  },
  "semicolon": EXTRA_SIGN,
  "foreign-word": {
    why: "Hay muchos lenguajes para programar y cada uno tiene sus palabras. La idea suele ser la misma, pero este lenguaje entiende solo las suyas.",
    how: "Cambiá la palabra o el signo por el de este lenguaje. Lo que ya sabés sigue valiendo: cambia cómo se escribe."
  },
  "instruction-unknown": {
    why: "La primera palabra de una línea dice qué hacer. Si le falta o le sobra una letra, la computadora no la reconoce: no adivina.",
    how: "Compará la palabra, letra por letra, con la que aprendiste. Si querías guardar algo, va el nombre y una flecha:\nx <- 3"
  },
  "surplus": {
    why: "La instrucción ya estaba completa y quedó algo escrito después. Suele faltar un signo en el medio, o haber dos instrucciones en una línea.",
    how: "Fijate si falta una coma, un + o un punto antes de lo que quedó. Si es otra instrucción, pasala abajo:\nx <- 1 + 2"
  },
  "comma-missing": {
    why: "La coma le avisa a la computadora que terminó una cosa y empieza otra. Sin ella, dos cosas seguidas parecen una sola mal escrita.",
    how: "Poné una coma entre cada cosa y la siguiente; después de la última no va:\nESCRIBIR \"Son \", 3"
  },
  "comma-not-join": {
    why: "En ESCRIBIR, la coma pone una cosa al lado de la otra. En una variable o en una pieza entra un solo valor, y la coma no hace uno de dos.",
    how: "Con un + se arma un solo texto con varias partes, también con números:\nfrase <- \"Tengo \" + 3 + \" gatos\""
  },
  "shortcut-sign": {
    why: "En otros lenguajes, un signo doble suma o resta uno y guarda, todo junto. Acá esos dos pasos se escriben: primero la cuenta y después la flecha.",
    how: "Hacé la cuenta con lo que ya hay guardado y guardá el resultado con el mismo nombre:\nn <- 5\nn <- n + 1"
  },
  "parentheses-missing": {
    why: "Los paréntesis son el lugar donde van los datos que algo recibe. Van siempre, aunque no reciba ninguno.",
    how: "Escribilos pegados al nombre, vacíos si no hay datos:\nFUNCION saludar()\n  ESCRIBIR \"Hola\"\nFIN FUNCION"
  },
  "parenthesis-unclosed": {
    why: "Los paréntesis van de a dos, como una caja con su tapa. Cuando hay varios juntos es fácil que uno quede abierto.",
    how: "Contá cuántos ( hay y cuántos ): tiene que haber la misma cantidad. Empezá por los de más adentro:\nx <- (1 + 2) * (3 + 4)"
  },
  "bracket-unclosed": {
    why: "Los corchetes [ ] marcan dónde empieza y termina una lista, o qué posición querés. Si queda uno abierto, no se sabe hasta dónde llega.",
    how: "Contá cuántos [ hay y cuántos ]: tiene que haber la misma cantidad:\nnotas <- [7, 9, 10]"
  },
  "value-missing": {
    why: "Una cuenta, una comparación o una flecha necesitan algo de cada lado. Suele pasar cuando una línea queda a medio escribir.",
    how: "Mirá qué hay antes y después de cada signo, y completá el lado vacío con un número, un texto o un nombre:\nx <- 2 + 3"
  },
  "nested-too-deep": {
    why: "Cada paréntesis adentro de otro es una cuenta que queda esperando. Con demasiadas a la vez, hay que cortar la línea.",
    how: "Separalo en pasos: guardá cada parte con un nombre y después juntalas:\nparte <- 2 + 3\ntotal <- parte * 4"
  },
  // Blocks
  "start-missing": {
    why: "INICIO y FIN muestran dónde empieza y dónde termina el programa. Las funciones y las clases van antes, afuera.",
    how: "Poné INICIO en su propia línea, arriba de la primera instrucción, y FIN abajo de la última:\nINICIO\n  ESCRIBIR \"Hola\"\nFIN"
  },
  "start-repeated": {
    why: "Un programa tiene un solo comienzo, como un cuento. Si hubiera dos, no se sabría por cuál empezar.",
    how: "Dejá el primero y juntá todas las instrucciones entre ese y un solo FIN."
  },
  "after-end": {
    why: "FIN, solo, quiere decir que el programa terminó. La computadora no espera nada más abajo.",
    how: "Si esas líneas son parte del programa, subilas antes de FIN. Si son una función o una clase, van arriba de todo."
  },
  "block-in-block": {
    why: "Las funciones y las clases se preparan antes de empezar, como los ingredientes antes de cocinar. El programa principal después las usa.",
    how: "Mové ese bloque entero, con su FIN, arriba de INICIO:\nFUNCION saludar()\n  ESCRIBIR \"Hola\"\nFIN FUNCION\nINICIO\n  saludar()\nFIN"
  },
  "end-missing": EXTRA_OPEN,
  "end-stray": EXTRA_OPEN,
  "end-bare": {
    why: "FIN, solo, cierra el programa que empezó con INICIO. Los otros bloques dicen su nombre al cerrarse, para que se vea cuál terminó.",
    how: "Al lado de FIN va la palabra con la que empezó el bloque:\nFUNCION saludar()\n  ESCRIBIR \"Hola\"\nFIN FUNCION"
  },
  "else-stray": EXTRA_OPEN,
  "else-condition": {
    why: "SI NO quiere decir \"en cualquier otro caso\", por eso no lleva pregunta. Una pregunta nueva es otro SI, con su propio FIN.",
    how: "Poné el segundo SI abajo, adentro del primero:\nSI 1 > 2 ENTONCES\n  ESCRIBIR \"a\"\nSI NO\n  SI 2 > 1 ENTONCES\n    ESCRIBIR \"b\"\n  FIN SI\nFIN SI"
  },
  "header-end-missing": {
    why: "La palabra del final avisa que terminó la pregunta o la cuenta y que abajo empieza lo que hay que hacer.",
    how: "SI termina con ENTONCES. MIENTRAS, PARA y CUANDO terminan con HACER:\nSI 3 > 2 ENTONCES\n  ESCRIBIR \"sí\"\nFIN SI"
  },
  "header-line": {
    why: "La primera línea de un bloque solo dice cuándo se hace. Lo que se hace va abajo, para que se vea qué queda adentro.",
    how: "Cortá la línea ahí y pasá lo que sigue a la de abajo:\nSI 3 > 2 ENTONCES\n  ESCRIBIR \"sí\"\nFIN SI"
  },
  "function-in-class": {
    why: "Lo que un objeto sabe hacer se llama ACCION, para distinguirlo de las funciones, que no son de nadie. También puede ser que la clase no se haya cerrado.",
    how: "Si es algo que hace el objeto, cambiá las dos palabras: la de arriba y la del FIN. Si es de todo el programa, sacala afuera."
  },
  "class-line": CLASS_INSIDE,
  "contract-line": CONTRACT,
  "event-missing": {
    why: "Este bloque se hace cuando pasa algo, así que hay que nombrar qué es ese algo.",
    how: "Escribí lo que pasa entre las dos palabras:\nCUANDO tocan comprar HACER\n  ESCRIBIR \"¡Gracias!\"\nFIN CUANDO"
  },
  "return-outside": {
    why: "RETORNAR entrega un resultado a quien llamó a la función. Fuera de una función no hay a quién entregárselo.",
    how: "Si querés mostrar el resultado, usá ESCRIBIR. Si querés devolverlo, tiene que estar adentro de una función:\nFUNCION doble(n)\n  RETORNAR n * 2\nFIN FUNCION"
  },
  // Names
  "name-missing": NAME_FOR_SOMETHING,
  "name-broken": {
    why: "Para la computadora, un espacio separa dos cosas y un guion es una resta. Un nombre con eso en el medio parece más de uno.",
    how: "Uní las palabras con un guion bajo, el que va abajo de las letras, o escribilas juntas:\nprimer_dia <- 1"
  },
  "name-reserved": {
    why: "Algunas palabras ya tienen un trabajo en el lenguaje. Si fueran también un nombre, no se sabría cuándo son una cosa y cuándo la otra.",
    how: "Agregale algo que diga qué guarda, o escribí el nombre en minúsculas y con más detalle:\npara_ana <- 1"
  },
  "name-repeated": NAME_TAKEN,
  "name-of-module": {
    why: "Al importar un módulo, su nombre queda ocupado: sirve para pedirle cosas. Si guardaras otra cosa ahí, el módulo se perdería.",
    how: "Usá para lo tuyo un nombre más preciso, como mi_reloj en lugar de reloj, y cambialo en todos los lugares donde aparece."
  },
  "name-unknown": {
    why: "Un nombre existe desde que se guarda algo en él. Mayúsculas y acentos cuentan, y una función ve lo de afuera solo si lo nombra en USA.",
    how: "Revisá que esté igual en los dos lugares y se guarde antes. Si es una función, tiene que estar escrita con FUNCION. Si es un texto, va entre comillas:\nedad <- 8\nESCRIBIR edad"
  },
  "name-outside": {
    why: "Una función trabaja aparte: ve lo que recibe y lo que guarda ella. Las variables del programa las ve solo si avisa que las usa, con USA.",
    how: "Al lado de los paréntesis va USA con esos nombres, separados por comas:\npuntos <- 0\nFUNCION ganar(evento) USA puntos\n  puntos <- puntos + 1\nFIN FUNCION"
  },
  "name-is-text": {
    why: "Sin comillas, una palabra es el nombre de algo guardado. Los eventos y los colores no están guardados: se eligen de una lista, por su nombre.",
    how: "Lo que se elige de una lista se escribe entre comillas:\ncolor <- \"azul\"\nevento <- \"acercar\""
  },
  "function-unknown": {
    why: "Para llamar a una función, alguien la tiene que haber escrito, o tiene que venir con el lenguaje. Si cambia una letra, ya es otro nombre.",
    how: "Compará el nombre donde la llamás con el de su definición. Si no la escribiste todavía:\nFUNCION doble(n)\n  RETORNAR n * 2\nFIN FUNCION"
  },
  "class-unknown": {
    why: "NUEVO crea un objeto a partir de un molde, la clase. Si el molde no está en el programa, o tiene otro nombre, no hay de qué crearlo.",
    how: "Compará el nombre con el de la CLASE; la que se nombra en HEREDA va antes. Si viene de un módulo, va el módulo, un punto y la clase, como en pantalla.Boton."
  },
  "contract-unknown": CONTRACT,
  "table-unknown": {
    why: "Para mostrar una tabla hay que crearla antes, más arriba. También puede ser que el nombre no esté escrito igual.",
    how: "Compará los dos nombres, letra por letra:\nTABLA notas: nombre, nota\n  \"Ana\", 9\nFIN TABLA\nMOSTRAR nombre DE notas"
  },
  "column-unknown": {
    why: "Las columnas de una tabla son las que se nombran en su primera línea. Solo se puede pedir una de esas.",
    how: "Mirá la línea donde empieza la tabla y usá uno de esos nombres, escrito igual:\nTABLA notas: nombre, nota\n  \"Ana\", 9\nFIN TABLA\nMOSTRAR nota DE notas"
  },
  "member-unknown": {
    why: "Cada objeto tiene sus propios datos y sabe hacer sus propias cosas. Pedirle algo de otro, o con otra letra, no funciona.",
    how: "Mirá en su clase, o en la lista de lo que trae la pieza o el módulo, qué hay después del punto. Las mayúsculas y los acentos cuentan."
  },
  // Instructions
  "assign-form": {
    why: "Guardar algo en una variable es meterlo en una caja con nombre. Acá se dibuja con una flecha que apunta a la caja.",
    how: "Poné el nombre a la izquierda, la flecha en el medio y lo que guardás a la derecha:\nedad <- 8"
  },
  "assign-target": {
    why: "La flecha apunta al lugar donde se guarda algo. Una cuenta o el resultado de una función no son un lugar: son un valor.",
    how: "A la izquierda dejá solo un nombre, una posición de una lista o un dato de un objeto. La cuenta va a la derecha:\ntotal <- 2 + 3"
  },
  "comparison-equals": {
    why: "Preguntar si dos cosas son iguales es distinto de decir que lo son. Por eso la pregunta tiene su propio signo, con dos iguales.",
    how: "En una condición, escribí el signo doble:\nSI 2 + 2 == 4 ENTONCES\n  ESCRIBIR \"sí\"\nFIN SI"
  },
  "comparison-chained": {
    why: "En matemática se escribe 1 < x < 10, pero la computadora compara de a dos. Son dos preguntas distintas.",
    how: "Hacé cada pregunta entera y unilas con Y:\nx <- 5\nSI 1 < x Y x < 10 ENTONCES\n  ESCRIBIR \"está en el medio\"\nFIN SI"
  },
  "for-arrow-missing": {
    why: "PARA cuenta con una variable, y antes de contar tiene que guardar en ella el primer número. Guardar se escribe siempre con una flecha.",
    how: "Después del nombre va la flecha y desde dónde se cuenta:\nPARA i <- 1 HASTA 3 HACER\n  ESCRIBIR i\nFIN PARA"
  },
  "until-missing": {
    why: "PARA repite una cantidad de veces que se sabe de antemano. Necesita desde dónde cuenta y en qué número termina.",
    how: "Después del primer número, decí cuál es el último:\nPARA i <- 1 HASTA 3 HACER\n  ESCRIBIR i\nFIN PARA"
  },
  "each-form": {
    why: "PARA cuenta números. Para pasar por cada cosa de una lista o de un dato con nombres está PARA CADA, que necesita un nombre para la de cada vuelta.",
    how: "Va CADA, uno o dos nombres, EN y lo que se recorre:\nPARA CADA nota EN [7, 9] HACER\n  ESCRIBIR nota\nFIN PARA"
  },
  "each-value": {
    why: "Recorrer es pasar por varias cosas, de a una. Un número, un texto o una pieza es una sola: no hay por dónde pasar.",
    how: "Fijate qué guardaste en lo que va después de EN. Para repetir una cantidad de veces, se cuenta:\nPARA i <- 1 HASTA 3 HACER\n  ESCRIBIR i\nFIN PARA"
  },
  "step-zero": {
    why: "PASO dice de cuánto en cuánto se cuenta. De cero en cero no se avanza nunca, y el programa no terminaría.",
    how: "Usá un número mayor para subir, o uno negativo para bajar:\nPARA i <- 10 HASTA 0 PASO -2 HACER\n  ESCRIBIR i\nFIN PARA"
  },
  "print-empty": {
    why: "ESCRIBIR muestra lo que tiene al lado. Si no hay nada, no se sabe qué mostrar.",
    how: "Agregá un texto, un número o un nombre. Si querés una línea vacía, va un texto sin nada:\nESCRIBIR \"\""
  },
  "read-form": {
    why: "Lo que alguien escribe hay que guardarlo en algún lado, o se pierde. Por eso, al lado de LEER va el nombre de una sola variable.",
    how: "Escribí un LEER por cada dato, con su nombre:\nLEER nombre\nLEER edad"
  },
  "read-no-data": {
    why: "Cada LEER toma el dato siguiente, uno por vez. Si el programa pide más de los que le dieron, no queda ninguno para tomar.",
    how: "Contá cuántas veces se hace LEER, también adentro de lo que se repite, y compará con la cantidad de datos que recibe el programa."
  },
  "ask-as-value": {
    why: "En otros lenguajes, pedir un dato es parte de una cuenta. Acá es un paso aparte: primero se pide y se guarda, después se usa.",
    how: "Pedilo en una línea y usalo en la siguiente:\nLEER edad\nESCRIBIR edad"
  },
  "ask-in-window": {
    why: "Una ventana no se frena a esperar a que alguien escriba. La persona escribe cuando quiere, en una pieza para eso.",
    how: "Agregá un Campo a la ventana y leé lo que tiene cuando lo necesites, por ejemplo cuando toquen un botón: está en su dato valor."
  },
  "show-form": {
    why: "Mostrar un texto y mostrar columnas de una tabla son dos instrucciones distintas, con palabras parecidas.",
    how: "ESCRIBIR sirve para textos, números y variables. MOSTRAR sirve para una tabla, y ahí van las columnas y después DE con su nombre."
  },
  "table-form": TABLE,
  // Modules
  "import-form": {
    why: "Un módulo es una caja de herramientas ya hecha. Para traerla se la nombra tal cual, sin comillas, y de a una por línea.",
    how: "Escribí una línea por cada módulo:\nIMPORTAR reloj\nIMPORTAR azar"
  },
  "import-late": {
    why: "Primero se traen las herramientas y después se trabaja. Además, así quien lee el programa ve enseguida qué usa.",
    how: "Mové esa línea arriba de todo, antes de INICIO y de cualquier función."
  },
  "import-repeated": {
    why: "Con traer un módulo una vez alcanza para todo el programa, también para sus funciones.",
    how: "Borrá una de las dos líneas. No hay que cambiar nada más."
  },
  "module-unknown": {
    why: "Los módulos son una lista cerrada que viene con la aplicación, y su nombre va en minúsculas. No se pueden inventar ni bajar otros.",
    how: "Elegí uno de la lista y escribilo igual, letra por letra. Si lo que buscás no está en ninguno, podés escribir tu propia función."
  },
  "module-not-imported": {
    why: "Las herramientas de un módulo no están hasta que el programa las pide. Así, sus nombres no chocan con los que inventes.",
    how: "Escribí arriba de todo la línea que lo trae, y después usá su nombre, un punto y lo que necesites:\nIMPORTAR azar\nINICIO\n  ESCRIBIR azar.entre(1, 6)\nFIN"
  },
  "member-form": {
    why: "Después de un punto puede ir un dato o una acción. Un dato es algo que tiene; una acción, algo que hace. Los paréntesis marcan la diferencia.",
    how: "Un dato, como texto, va sin paréntesis. Una acción, como abrir(), los lleva siempre. Y para crear una pieza, antes va NUEVO."
  },
  "member-read-only": {
    why: "Hay datos que el programa puede mirar pero no decidir. El tamaño de la ventana, por ejemplo, depende del aparato. Lo que trae un módulo tampoco se cambia: guardá el resultado en una variable tuya.",
    how: "Leé ese dato y acomodá lo tuyo según lo que valga: el tamaño y el lugar de tus piezas sí se cambian."
  },
  // USA
  "uses-unknown": {
    why: "Con USA, una función pide permiso para leer y cambiar variables del programa. Tienen que existir afuera de las funciones, y con el mismo nombre.",
    how: "Guardá un valor en esa variable fuera de toda función, y revisá que el nombre sea igual:\npuntos <- 0\nFUNCION sumar() USA puntos\n  puntos <- puntos + 1\nFIN FUNCION"
  },
  "uses-parameter": {
    why: "Lo que está entre paréntesis llega de quien llama a la función; lo que está en USA es del programa. Con el mismo nombre se confunden.",
    how: "Cambiá el que está entre paréntesis, y cambialo también adentro de la función donde quieras usar lo que llegó."
  },
  "uses-not-needed": {
    why: "USA es solo para las variables del programa. Las funciones, los módulos y los objetos se pueden usar desde cualquier lado sin pedirlos.",
    how: "Borrá ese nombre de USA. Si no queda ninguno, borrá también la palabra USA."
  },
  // Values
  "wrong-type": {
    why: "Hay valores de distinta clase: números, textos, listas, verdadero o falso. Cada operación sirve para algunas. \"5\" entre comillas es un texto. Con un texto, + no suma: une los dos.",
    how: "Seguí el valor hacia arriba, hasta donde se guardó, y mirá qué tiene. Mostrarlo con ESCRIBIR una línea antes ayuda a verlo."
  },
  "object-as-text": {
    why: "Una pieza o un objeto es una cosa entera, con varios datos adentro. Un texto es uno solo de esos datos, así que hay que decir cuál.",
    how: "Después del nombre va un punto y el dato. En un Campo, pista es el texto gris y valor es lo que escribieron:\nfrase <- \"Hola \" + campo.valor"
  },
  "written-not-number": {
    why: "En un Campo se puede escribir cualquier cosa, o nada. Es un número solo si está escrito con cifras, como 7 o 2.5, sin espacios ni letras.",
    how: "Antes de la cuenta, preguntá con el módulo numeros:\nIMPORTAR numeros\nedad <- \"mil\"\nSI numeros.es_numero(edad) ENTONCES\n  ESCRIBIR edad + 1\nFIN SI"
  },
  "data-count": {
    why: "Una función tiene un lugar para cada dato que recibe. Si llegan de más o de menos, no se sabe cuál va en cada lugar.",
    how: "Poné tantos como nombres hay entre paréntesis donde se define, en el mismo orden. Si vino con el lenguaje o con un módulo, el mensaje dice cuántos recibe."
  },
  "no-result": {
    why: "Algunas funciones hacen algo y otras, además, entregan un resultado. Si no lo entregan, no queda nada para guardar ni para mostrar.",
    how: "Si tiene que dar un resultado, agregale RETORNAR en todos sus caminos. Si solo hace algo, llamala sola en su línea:\nFUNCION doble(n)\n  RETORNAR n * 2\nFIN FUNCION"
  },
  "divide-by-zero": {
    why: "Dividir es repartir, y no se puede repartir entre nadie. Suele pasar cuando el número de abajo sale de una cuenta o de una lista vacía.",
    how: "Antes de dividir, preguntá si ese número es distinto de cero:\nn <- 4\nSI n != 0 ENTONCES\n  ESCRIBIR 10 / n\nFIN SI"
  },
  "number-too-big": {
    why: "La computadora guarda números enormes, pero no infinitos. Multiplicar muchas veces seguidas hace que crezcan muy rápido.",
    how: "Fijate qué se multiplica en cada vuelta y cuántas vueltas hay. Suele haber una de más, o un número que debía empezar de nuevo."
  },
  "whole-number": {
    why: "Hay cosas que se cuentan enteras: no existe media posición ni un lugar negativo. Una división puede dar un número con decimales sin que se note.",
    how: "Mirá de dónde sale el número. Si viene de una división, DIV da solo la parte entera:\nmitad <- 7 DIV 2"
  },
  "position-out": {
    why: "Las posiciones de una lista empiezan en 1 y terminan en la cantidad que tiene. Pedir una de más es como tocar el timbre de un piso que no existe.",
    how: "LONGITUD dice cuántos hay. Usala como límite:\nl <- [7, 9]\nPARA i <- 1 HASTA LONGITUD(l) HACER\n  ESCRIBIR l[i]\nFIN PARA"
  },
  "empty": {
    why: "Para sacar o elegir algo tiene que haber al menos uno. A veces se vacía de a poco, o nunca llegó a llenarse.",
    how: "Preguntá antes si queda algo:\nl <- []\nSI LONGITUD(l) > 0 ENTONCES\n  ESCRIBIR PRIMERO(l)\nFIN SI"
  },
  "key-missing": {
    why: "Un mapa guarda cada valor con una clave, como una agenda con nombres. Solo se puede buscar o borrar una clave que ya esté.",
    how: "Revisá que la clave sea igual a la que guardaste: las mayúsculas cuentan y \"1\" no es 1. Con TIENE podés preguntar antes si está."
  },
  "value-not-shown": {
    why: "ESCRIBIR muestra textos, números y listas. Una función o una pila son cosas para usar: no tienen una forma de verse.",
    how: "Mostrá lo que te dan, no a ellas: el resultado de llamar a la función, con sus paréntesis, o los elementos de a uno."
  },
  "value-from-always": {
    why: "SIEMPRE es una regla: ese valor se calcula solo cada vez que se mira. Si además lo cambiaras a mano, la regla dejaría de ser cierta.",
    how: "Cambiá los valores con los que se calcula y se actualiza solo:\na <- 1\nSIEMPRE doble = a * 2\na <- 5\nESCRIBIR doble"
  },
  // JSON
  "json-form": {
    why: "Un JSON guarda datos con nombre y lo leen muchos lenguajes, por eso su forma es estricta: nombre, dos puntos, valor, y una coma antes del siguiente.",
    how: "Poné los nombres entre comillas y no dejes una coma al final:\ngato <- { \"nombre\": \"Michi\", \"edad\": 3 }"
  },
  "json-unclosed": {
    why: "Las llaves van de a dos y rodean todos los datos. Si hay una adentro de otra, cada una necesita la suya.",
    how: "Contá las que abren y las que cierran. Puede ocupar varias líneas, y así se ve mejor:\ngato <- {\n  \"nombre\": \"Michi\",\n  \"edad\": 3\n}"
  },
  "json-name-repeated": {
    why: "Cada nombre guarda un solo valor. Si aparece dos veces, uno de los dos valores se perdería sin avisar.",
    how: "Borrá el que sobra o ponele otro nombre. Si son varios valores de lo mismo, va una lista:\nana <- { \"notas\": [7, 9] }"
  },
  "json-lacks": {
    why: "Un JSON trae solo los datos que alguien puso. Los de un evento cambian según lo que pasó: tocar no trae lo mismo que escribir.",
    how: "Mostralo entero con ESCRIBIR para ver qué nombres tiene, o preguntá antes:\nIMPORTAR json\nd <- { \"x\": 1 }\nESCRIBIR json.tiene(d, \"y\")"
  },
  "json-not-data": {
    why: "Un JSON se puede guardar o mandar a otra computadora, así que lleva solo cosas que se puedan escribir: textos, números, listas, verdadero, falso, NADA y otros JSON.",
    how: "En lugar del objeto, guardá los datos que te sirvan, como su texto o su color."
  },
  "json-name": {
    why: "Un mapa acepta cualquier cosa de nombre; un JSON, solo textos. Por eso no todo mapa se puede escribir como JSON.",
    how: "Al poner cada dato en el mapa, escribí su nombre entre comillas:\nmapa <- MAPA()\nPONER(mapa, \"edad\", 8)\nESCRIBIR mapa.obtener_json()"
  },
  "json-by-module": {
    why: "Un mapa y un JSON se parecen, pero son cosas distintas. El lenguaje trae lo del mapa; lo que se le pregunta a un JSON viene en un módulo.",
    how: "Importá el módulo arriba de todo y pedíselo a él:\nIMPORTAR json\nd <- { \"x\": 1 }\nESCRIBIR json.claves(d)"
  },
  // Classes
  "private": {
    why: "PRIVADO protege un dato para que solo lo cambien las acciones de su clase. Así nadie lo deja con un valor sin sentido.",
    how: "Usá una acción de la clase que lo lea o lo cambie. Si no hay ninguna, agregala:\nCLASE Caja\n  PRIVADO monto <- 5\n  ACCION ver()\n    RETORNAR monto\n  FIN ACCION\nFIN CLASE"
  },
  "field-empty": {
    why: "Nombrar un dato en una clase le hace un lugar, pero vacío. Hasta que alguien guarde algo, no hay qué leer.",
    how: "Dale un primer valor al nombrarlo, o guardalo cuando se crea el objeto, en CONSTRUIR:\nCLASE Gato\n  vidas <- 7\nFIN CLASE"
  },
  "self-outside": {
    why: "ESTE quiere decir \"el objeto que está haciendo la acción\". Afuera de una clase no hay ninguno, así que no señala nada.",
    how: "Usá el nombre de la variable donde guardaste el objeto. ESTE queda para adentro de sus acciones."
  },
  "contract-unfulfilled": CONTRACT,
  "parameter-hides": {
    why: "Lo que llega entre paréntesis y el dato del objeto se llaman igual. El que llega tapa al otro, y el objeto quedaría sin cambios.",
    how: "Usá dos nombres distintos:\nCLASE Gato\n  nombre\n  CONSTRUIR(un_nombre)\n    nombre <- un_nombre\n  FIN CONSTRUIR\nFIN CLASE"
  },
  // Windows
  "window-missing": {
    why: "Hay programas que muestran líneas y terminan, y otros que abren una ventana y quedan atentos. Este es de los primeros.",
    how: "Para verlo alcanza con «Probar». Si querías una ventana, se empieza por importar pantalla y crear una:\nIMPORTAR pantalla\nventana <- NUEVO pantalla.Ventana(\"Hola\")\nventana.abrir()"
  },
  "window-elsewhere": {
    why: "Una ventana necesita un lugar donde dibujarse y alguien que la use. Acá solo se muestran líneas de texto.",
    how: "Abrilo desde el editor con ese botón. Si no necesitás una ventana, sacá el módulo pantalla y mostrá los resultados con ESCRIBIR."
  },
  "window-not-opened": {
    why: "Crear una ventana y mostrarla son dos pasos. Primero se arma con sus piezas, sin que se vea; después se abre.",
    how: "Cuando esté lista, abrila, en general en la última línea del programa:\nIMPORTAR pantalla\nventana <- NUEVO pantalla.Ventana(\"Hola\")\nventana.abrir()"
  },
  "piece-replaced": {
    why: "La variable es la manera de hablarle a la pieza. Si guardás otra cosa ahí, la pieza sigue en la ventana, pero ya nadie la puede cambiar.",
    how: "Si querías cambiar algo de la pieza, va un punto y el dato. Si querías guardar otra cosa, usá otro nombre:\ncartel.texto <- \"Chau\""
  },
  "piece-repeated": PIECE_PLACE,
  "piece-elsewhere": PIECE_PLACE,
  "window-in-window": {
    why: "Una ventana es el lugar donde van las piezas, no una pieza. Para mostrar otra, abrila con abrir().",
    how: "La última que se abre queda a la vista, y al cerrarla vuelve la de antes:\nIMPORTAR pantalla\notra <- NUEVO pantalla.Ventana(\"Ayuda\")\notra.abrir()"
  },
  "piece-missing": {
    why: "Solo se puede quitar de una ventana algo que se agregó a esa misma ventana. Crear una pieza no la pone en ningún lado.",
    how: "Mirá si la pieza se agregó antes, y a cuál. Si solo querés que no se vea por un rato, cambiá su dato visible a falso."
  },
  "piece-text-too-long": TOO_MUCH,
  "too-many-pieces": {
    why: "Una ventana con demasiadas cosas anda lenta y nadie la puede leer. Suele pasar cuando se agregan piezas en algo que se repite.",
    how: "Cambiá el texto de una pieza que ya está en lugar de agregar otra, o sacá con quitar las que ya no se usan."
  },
  "colour-unknown": {
    why: "Los colores son una lista corta, elegida para que se lean bien en cualquier pantalla. No se usan otros nombres ni códigos.",
    how: "Elegí el más parecido de la lista y escribilo entre comillas:\nboton.color <- \"rosa\""
  },
  "when-in-window": {
    why: "CUANDO escribe la reacción en el lugar. En una ventana la reacción es una función, y así dos piezas pueden compartirla.",
    how: "Pasá lo que hacía el bloque a una función que reciba el evento. Falta registrarla, es decir, dejarla anotada en la pieza:\nboton.cuando(\"tocar\", saludar)"
  },
  "event-unknown": {
    why: "Un evento es algo que puede pasar, y cada pieza tiene los suyos: en un campo se escribe, un botón se toca. El nombre va en minúsculas.",
    how: "Elegí uno de los que tiene esa pieza. Las teclas, los segundos y el tamaño son eventos de la ventana, no de un botón."
  },
  "event-without-reaction": {
    why: "Algo pasó y el programa no dice qué hacer. El nombre tiene que ser igual en los dos lados, palabra por palabra.",
    how: "Compará lo que pasa con lo que escribiste en el bloque:\nCUANDO tocan comprar HACER\n  ESCRIBIR \"¡Gracias!\"\nFIN CUANDO"
  },
  "listener-parameters": {
    why: "Cuando pasa algo, la computadora llama a tu función y le entrega un solo dato: el evento, que cuenta qué pasó.",
    how: "Dejá un solo nombre entre los paréntesis, aunque no lo uses. Lo demás que necesite va en USA:\nFUNCION saludar(evento)\n  ESCRIBIR \"Hola\"\nFIN FUNCION"
  },
  "listener-called": {
    why: "Con paréntesis, la función se hace ahora. Sin ellos es solo su nombre, y sirve para registrarla, es decir, dejarla anotada para cuando pase algo.",
    how: "Al registrar, dejá el nombre sin paréntesis ni datos:\nboton.cuando(\"tocar\", saludar)"
  },
  "listener-not-function": {
    why: "Entre comillas, una palabra es un texto: sirve para mostrarla, pero no hace nada. Para registrar hace falta la función misma.",
    how: "El evento va entre comillas y la función no, sin paréntesis:\nboton.cuando(\"acercar\", avisar)"
  },
  "listener-missing": {
    why: "Para olvidar una función, esa pieza la tiene que tener anotada para ese mismo evento. También pasa si ya se olvidó antes.",
    how: "Usá la misma pieza, el mismo evento y la misma función que en cuando. Una función sin nombre guardala antes en una variable."
  },
  // Warnings
  "piece-outside": {
    why: "Crear una pieza y ponerla en una ventana son dos pasos. Mientras no esté en ninguna, existe pero nadie la ve.",
    how: "La ventana suma sus piezas de a una, con agregar. Si ya no la necesitás, borrala:\nventana.agregar(cartel)"
  },
  "listener-outside": {
    why: "Las cosas les pasan a las piezas que están a la vista. A una que no está en una ventana nadie la puede tocar, y su función queda esperando.",
    how: "Fijate que la pieza donde registrás sea la misma que agregaste:\nventana.agregar(boton)\nboton.cuando(\"tocar\", saludar)"
  },
  "name-inside": {
    why: "Lo que una función guarda es suyo y se borra al terminar, aunque afuera haya una variable que se llame igual. Para cambiar la de afuera tiene que avisar.",
    how: "Si querías cambiar la de afuera, nombrala en USA. Si no, usá otro nombre:\ntotal <- 0\nFUNCION poner(evento) USA total\n  total <- 5\nFIN FUNCION"
  },
  // Facts and questions
  "logic-line": {
    why: "Este programa no da órdenes: cuenta cosas que son ciertas y hace preguntas. Cada línea tiene una de esas tres formas.",
    how: "Escribí un hecho, una regla con SI o una pregunta entre ¿ y ?:\nmadre(Ana, Luz)\nquiere(X, Y) SI madre(X, Y)\n¿quiere(Ana, Luz)?"
  },
  "logic-value-missing": {
    why: "Las comas separan los datos, así que entre dos comas, o entre una coma y un paréntesis, tiene que haber algo.",
    how: "Completá el dato o borrá la coma. Si querés preguntar cuál es, va una letra mayúscula sola:\nmadre(Ana, Luz)\n¿madre(X, Luz)?"
  },
  "question-marks": {
    why: "Los dos signos separan lo que preguntás de lo que afirmás. Con uno solo, la línea queda a medias.",
    how: "Poné los dos, uno en cada punta, como en castellano:\nmadre(Ana, Luz)\n¿madre(Ana, Luz)?"
  },
  // Limits
  "endless-loop": NEVER_ENDS,
  "too-many-steps": {
    why: "El programa hace tantas cosas que no llega a terminar en un tiempo razonable. Suele haber una repetición adentro de otra: 1.000 por 1.000 ya es un millón.",
    how: "Probá primero con números chicos. Después mirá si algo se calcula muchas veces y se puede guardar, o si se puede parar antes."
  },
  "too-deep": {
    why: "Una función que se llama a sí misma deja cada llamada esperando a la siguiente. Si ninguna termina, se acumulan hasta el tope.",
    how: "Poné primero un caso que conteste sin volver a llamarse, y achicá el dato en cada llamada:\nFUNCION suma(n)\n  SI n == 0 ENTONCES\n    RETORNAR 0\n  FIN SI\n  RETORNAR n + suma(n - 1)\nFIN FUNCION"
  },
  "text-too-long": TOO_MUCH,
  "list-too-long": TOO_MUCH,
  "too-nested-to-show": {
    why: "Una lista puede tener otras listas adentro, y hasta a sí misma. Mostrarla entera no terminaría nunca.",
    how: "Mostrá solo la parte que te interesa, por su posición o su nombre. Y fijate que no se haya agregado una lista a sí misma."
  },
  "prints-too-much": {
    why: "Nadie llega a leer tantas líneas. Casi siempre hay un ESCRIBIR adentro de algo que se repite más de lo que pensabas.",
    how: "Si querés ver solo el resultado, poné ESCRIBIR después de que termine la repetición. Si no, revisá cuándo tiene que parar."
  },
  "keeps-too-much": TOO_MUCH,
  "line-failed": {
    why: "Esto no es un problema tuyo: algo falló en la aplicación, no en lo que escribiste.",
    how: "Probá de nuevo. Si vuelve a pasar, escribí esa parte de otra manera y contanos qué línea era."
  }
};
