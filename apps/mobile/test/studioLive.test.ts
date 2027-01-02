import { describe, expect, it } from "vitest";
import { lend, lent, LiveProgram, type Stage } from "../src/studio/live";

const CODE = `IMPORTAR pantalla
cuantos <- 0
ventana <- NUEVO pantalla.Ventana("Contador")
aviso <- NUEVO pantalla.Texto("0")
sumar <- NUEVO pantalla.Boton("Sumar")
ventana.agregar(aviso)
ventana.agregar(sumar)
FUNCION tocado(evento) USA cuantos, aviso
  cuantos <- cuantos + 1
  aviso.texto <- cuantos
FIN FUNCION
FUNCION medida(evento)
  ESCRIBIR evento.ancho
  ESCRIBIR sumar.x
FIN FUNCION
sumar.cuando("tocar", tocado)
ventana.cuando("redimensionar", medida)
ESCRIBIR ventana.ancho
ventana.abrir()`.replace("medida(evento)", "medida(evento) USA sumar");

const stage = (width: number, x: number): Stage => ({ size: () => ({ width, height: 400 }), position: () => ({ x, y: 7 }) });
const textOf = (live: LiveProgram) => live.session!.view.pieces[0]!.text;

describe("a program whose window goes from one screen to another", () => {
  it("starts once, and then it is only told its new size", () => {
    const live = new LiveProgram(CODE);
    const [small, large] = [stage(300, 5), stage(1000, 9)];
    live.enter(small);
    live.session!.send({ type: "touch", piece: "sumar", x: 1, y: 1 });
    expect([textOf(live), live.session!.output]).toEqual(["1", ["300"]]);

    live.enter(large);
    expect([textOf(live), live.session!.output]).toEqual(["1", ["300", "1000", "9"]]);
    // The one before says goodbye late, and takes nothing with it.
    live.leave(small);
    live.session!.send({ type: "resize" });
    expect(live.session!.output.slice(3)).toEqual(["1000", "9"]);

    live.leave(large);
    live.enter(small);
    live.session!.send({ type: "touch", piece: "sumar", x: 1, y: 1 });
    expect([textOf(live), live.session!.output.slice(5)]).toEqual(["2", ["300", "5"]]);
  });

  it("can go on only while it is open and nothing failed", () => {
    const live = new LiveProgram(CODE);
    expect(live.isGoing).toBe(false);
    live.enter(stage(300, 5));
    expect(live.isGoing).toBe(true);
    const failed = new LiveProgram("ESCRIBIR nada");
    failed.enter(stage(300, 5));
    expect(failed.isGoing).toBe(false);
    expect(live.id).not.toBe(failed.id);
  });

  it("is lent only for its own creation", () => {
    const live = new LiveProgram(CODE);
    lend("a", live);
    expect([lent("a"), lent("b")]).toEqual([live, undefined]);
    lend("a", undefined);
    expect(lent("a")).toBeUndefined();
  });
});
