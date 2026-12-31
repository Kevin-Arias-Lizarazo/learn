/** The three examples of odd/studio-section.md, with the usual mistakes of each one. */

const touch = (piece: string, x = 5) => ({ send: { type: "touch" as const, piece, x, y: 5 } });
const says = (text: string) => ({ see: { aviso: { text } } });

const base = { kind: "write_code" as const, explanation: "Se registra una función.", concept: "eventos", requires: [] };

export const ALFAJORES = {
  ...base,
  id: "alfajores",
  prompt: "Cada vez que tocan comer, aviso cuenta los que quedan.",
  starter: `IMPORTAR pantalla
quedan <- 2
ventana <- NUEVO pantalla.Ventana("Alfajores")
aviso <- NUEVO pantalla.Texto("Quedan 2")
comer <- NUEVO pantalla.Boton("Comer uno")
ventana.agregar(aviso)
ventana.agregar(comer)
FUNCION morder(evento)

FIN FUNCION
comer.cuando("tocar", morder)
ventana.abrir()`.split("\n"),
  solution: `IMPORTAR pantalla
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
ventana.abrir()`.split("\n"),
  scenes: [
    { steps: [says("Quedan 2"), touch("comer"), says("Quedan 1. Te vi."), touch("comer"), says("Quedan 0. Te vi.")] }
  ]
};

export const FLORERO = {
  ...base,
  id: "florero",
  prompt: "aviso tiene que decir a quién tocaron.",
  solution: `IMPORTAR pantalla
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
ventana.abrir()`.split("\n"),
  scenes: [{ steps: [touch("perro"), says("Fue el perro"), touch("gato", 9), says("Fue el gato")] }]
};

export const TIMIDO = {
  ...base,
  id: "timido",
  prompt: "Cuando se acercan a timido, se escapa.",
  solution: `IMPORTAR pantalla
IMPORTAR azar
ventana <- NUEVO pantalla.Ventana("El botón tímido")
timido <- NUEVO pantalla.Boton("Acá")
ventana.agregar(timido)
FUNCION escapar(evento) USA timido, ventana
  timido.mover(azar.entre(0, ventana.ancho - 130), azar.entre(80, ventana.alto - 60))
FIN FUNCION
timido.cuando("acercar", escapar)
ventana.abrir()`.split("\n"),
  scenes: [
    { steps: [{ send: { type: "near" as const, piece: "timido", x: 5, y: 5 } }, { see: { timido: { x: 115, y: 310 } } }] }
  ]
};

/** The program with a line written in another way. */
export function change(lines: readonly string[], from: string, to: string): string[] {
  const text = lines.join("\n");
  if (!text.includes(from)) throw new Error(`Not in the program: ${from}`);
  return text.replace(from, to).split("\n");
}
