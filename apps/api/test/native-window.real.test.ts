import { afterEach, describe, expect, it, vi } from "vitest";
import { execFile, spawn } from "node:child_process";
import { once } from "node:events";
import { join } from "node:path";
import { promisify } from "node:util";
import { createNativeWindow, type NativeWindow } from "../src/native-window.js";

/**
 * Real windows, only in Windows: small, in a corner, without taking the
 * keyboard, and closed whatever happens.
 */
const script = join(import.meta.dirname, "../native/window.ps1");
const powershell = (file: string, ...args: string[]) => ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", file, ...args];
const TITLE = `learn test ${process.pid}`;

interface Seen {
  id: string;
  name: string;
  type: string;
  value: string | null;
}
/** What a screen reader finds in the window, after using it. */
async function use(...steps: string[]): Promise<Record<string, Seen>> {
  const command = powershell(join(import.meta.dirname, "window-ui.ps1"), "-Title", TITLE);
  const { stdout } = await promisify(execFile)("powershell.exe", [...command, "-Steps", steps.join("|")], {
    windowsHide: true
  });
  return Object.fromEntries((JSON.parse(stdout) as Seen[]).map((piece) => [piece.id, piece]));
}

const windows: NativeWindow[] = [];
afterEach(async () => {
  for (const window of windows.splice(0)) await window.close();
});
function inFront() {
  const native = createNativeWindow({ script });
  windows.push(native);
  return native;
}
function real(...args: string[]) {
  const native = createNativeWindow({ script, args: ["-Quiet", ...args] });
  windows.push(native);
  return native;
}

const program = (pieces: Record<string, string>, body = "") => `IMPORTAR pantalla
ventana <- NUEVO pantalla.Ventana("${TITLE}")
${Object.entries(pieces)
  .map(([name, made]) => `${name} <- NUEVO pantalla.${made}\nventana.agregar(${name})`)
  .join("\n")}
${body}
ventana.abrir()`;

describe.runIf(process.platform === "win32")("a real window", () => {
  it("shows the pieces, tells what happens to them and ends when it is closed", async () => {
    const native = real();
    const status = await native.open(
      program(
        { aviso: 'Texto("Hola")', sumar: 'Boton("Sumar")', campo: 'Campo("Nombre")', oculto: 'Boton("Nadie")', hoja: 'Lienzo("Hoja")' },
        `oculto.visible <- FALSO
FUNCION tocado(evento) USA aviso, campo
  aviso.texto <- "Hola " + campo.valor
  campo.valor <- "listo"
  ESCRIBIR evento
FIN FUNCION
sumar.cuando("tocar", tocado)`
      )
    );
    expect(status).toEqual({ available: true, open: true, output: [] });
    const before = await use();
    expect(Object.keys(before).filter((id) => ["aviso", "sumar", "campo", "hoja"].includes(id))).toEqual(["aviso", "sumar", "campo", "hoja"]);
    expect(before.aviso).toMatchObject({ name: "Hola", type: "ControlType.Text" });
    expect(before.sumar).toMatchObject({ name: "Sumar", type: "ControlType.Button" });
    expect(before.campo).toMatchObject({ name: "Nombre", type: "ControlType.Edit", value: "" });
    expect(before.hoja).toMatchObject({ name: "Hoja" });
    expect(before.oculto).toBeUndefined();

    const after = await use("write:Nombre:Ana", "press:Sumar");
    expect(after.aviso!.name).toBe("Hola Ana");
    expect(after.campo!.value).toBe("listo");
    // The middle of the button, as the keyboard presses it.
    expect(JSON.parse(native.status().output[0]!)).toEqual({ pieza: "sumar", x: 76, y: expect.any(Number) });

    await use("close:");
    await vi.waitFor(() => expect(native.status().open).toBe(false), 5_000);
    expect(native.status().error).toBeUndefined();
  }, 60_000);

  it("only shows what looks like code, a format or a path", async () => {
    const texts = {
      a: "$(calc) `$env:USERNAME @(1) ${x}",
      b: "'; calc; & {calc} | calc #",
      c: "{0} %s & <b>hola</b> C:\\Windows\\*",
      d: "uno\u2028dos\u2029tres 👩‍🚀 ñandú",
      e: "x".repeat(2_000)
    };
    const native = real();
    const made = Object.fromEntries(Object.entries(texts).map(([name, text]) => [name, `Texto("${text}")`]));
    expect(await native.open(program({ ...made, campo: `Campo({ "valor": "${texts.a}" })` }))).toMatchObject({ open: true });
    const seen = await use();
    for (const [name, text] of Object.entries(texts)) {
      expect(seen[name]!.name, name).toBe(text);
    }
    expect(seen.campo!.value).toBe(texts.a);
  }, 60_000);

  // These two need the keyboard, or to be seen as a person sees them: they come to the front.
  it("gives the keys to the program until a piece is chosen with Tab", async () => {
    const native = inFront();
    await native.open(
      program(
        { empezar: 'Boton("Empezar")', campo: 'Campo("Nombre")', otro: 'Boton("Otro")' },
        `FUNCION tecla(evento)
  ESCRIBIR evento.tecla
FIN FUNCION
FUNCION tocado(evento) USA empezar
  ESCRIBIR "toca " + evento.pieza
  empezar.visible <- FALSO
FIN FUNCION
FUNCION escrito(evento)
  ESCRIBIR "escribe " + evento.valor
FIN FUNCION
ventana.cuando("tecla", tecla)
empezar.cuando("tocar", tocado)
otro.cuando("tocar", tocado)
campo.cuando("escribir", escrito)`
      )
    );
    const keys = [" ", "{ENTER}", "a", "{UP}"].map((key) => `key:${key}`);
    await use(...keys, "again:", "key: ", "key:{TAB}", "key:{ENTER}", "key: ", "key:{TAB}", "key:b", "key:{ENTER}", "key:{ESC}", "key:{UP}");
    expect(native.status().output).toEqual([
      "espacio", "enter", "a", "flecha_arriba",
      "espacio",
      "enter", "toca empezar",
      // The button that had the keys is gone, and no other piece takes them.
      "espacio",
      "escribe b", "enter", "escape"
    ]);
  }, 60_000);

  it("announces a text that changes and the error that stops the program", async () => {
    const native = inFront();
    await native.open(
      program(
        { aviso: 'Texto("Cero")', fijo: 'Texto("Fijo")', sumar: 'Boton("Sumar")', romper: 'Boton("Romper")' },
        `FUNCION tocado(evento) USA aviso
  aviso.texto <- "Uno"
FIN FUNCION
FUNCION roto(evento)
  ESCRIBIR 1 / 0
FIN FUNCION
sumar.cuando("tocar", tocado)
romper.cuando("tocar", roto)`
      )
    );
    const seen = await use("listen:", "press:Sumar", "press:Sumar", "press:Romper");
    const announced = Object.values(seen).filter((one) => one.type === "live").map((one) => one.name);
    expect(announced).toEqual(["Uno", expect.stringMatching(/^Línea \d+: No se puede dividir/)]);
  }, 60_000);

  it("gives a Dibujo and a Campo about the size they have in a page", async () => {
    const native = real("-Scale", "1");
    await native.open(
      program(
        { cara: 'Dibujo("⚅")', campo: 'Campo("Nombre")' },
        `FUNCION medir(evento) USA cara, campo
  ESCRIBIR [cara.ancho, cara.alto, campo.alto]
FIN FUNCION
ventana.cuando("segundo", medir)`
      )
    );
    await vi.waitFor(() => expect(native.status().output).not.toEqual([]), 5_000);
    const [width, height, field] = JSON.parse(native.status().output[0]!);
    expect(Math.abs(width - 48)).toBeLessThanOrEqual(8);
    expect([height, field]).toEqual([70, 75]);
  }, 60_000);

  it("does not take seconds with very long words in narrow pieces", async () => {
    const native = real();
    const narrow = Object.fromEntries(Array.from({ length: 10 }, (_, at) => [`t${at}`, 'Texto({ "texto": largo, "ancho": 20 })']));
    // 10 letters, by 5, by 4 and by 10.
    const long = [5, 4, 10].map((times) => `largo <- ${Array(times).fill("largo").join(" + ")}`);
    const code = program(narrow).replace("\n", `\nlargo <- "abcdefghij"\n${long.join("\n")}\n`);
    const time = async (program: string) => {
      const started = performance.now();
      expect(await native.open(program)).toMatchObject({ open: true });
      return performance.now() - started;
    };
    // Most of it is the start of Windows PowerShell, slower when the computer is busy.
    const short = await time(code.replaceAll(/^largo <- largo.*$/gm, ""));
    expect((await time(code)) - short).toBeLessThan(2_500);
  }, 60_000);

  it("says that it goes because nothing answered", async () => {
    const child = spawn("powershell.exe", powershell(script, "-Quiet"), { windowsHide: true, stdio: ["pipe", "pipe", "inherit"] });
    let said = "";
    child.stdout.setEncoding("utf8").on("data", (chunk) => (said += chunk));
    try {
      expect((await once(child, "close"))[0]).toBe(0);
      expect(JSON.parse(said.trim().split("\n").at(-1)!)).toEqual({ type: "closed", silent: true });
    } finally {
      child.kill();
    }
  }, 60_000);

  it("gives a program the same measures at any scale", async () => {
    const body = `FUNCION medir(evento) USA boton, hoja, suelto
  ESCRIBIR [boton.x, boton.y, boton.ancho, boton.alto, hoja.alto, suelto.x, suelto.ancho]
FIN FUNCION
suelto.mover(200, 30)
ventana.cuando("segundo", medir)`;
    const pieces = { boton: 'Boton("Ya")', hoja: 'Lienzo("Hoja")', suelto: 'Boton({ "texto": "Ya", "ancho": 90 })' };
    for (const scale of ["1", "1.5"]) {
      const native = real("-Scale", scale);
      expect(await native.open(program(pieces, body))).toMatchObject({ open: true });
      await vi.waitFor(() => expect(native.status().output[0]).toBe("[16, 16, 120, 48, 240, 200, 90]"), 5_000);
      await native.close();
    }
  }, 60_000);

  it("keeps what was written after the view that arrives, and its button the same size", async () => {
    const child = spawn("powershell.exe", powershell(script, "-Quiet"), { windowsHide: true, stdio: ["pipe", "pipe", "inherit"] });
    let said = "";
    child.stdout.setEncoding("utf8").on("data", (chunk) => (said += chunk));
    const ended = once(child, "close");
    const lines = () => said.split("\n").slice(0, -1).map((line) => JSON.parse(line));
    const show = (seen: number, value: string, text: string) => {
      const pieces = [
        { id: "campo", type: "campo", text: "Nombre", value, hidden: false },
        { id: "boton", type: "boton", text, hidden: false }
      ];
      child.stdin.write(`${JSON.stringify({ seen, view: { id: "v", open: true, title: TITLE, pieces } })}\n`);
    };
    try {
      show(0, "", "Ya");
      await vi.waitFor(() => expect(said).toContain('"drawn"'), 20_000);
      expect((await use("write:Nombre:Ana")).campo!.value).toBe("Ana");
      const { n } = lines().find((line) => line.type === "write");
      show(n - 1, "", "Si");
      expect((await use()).campo!.value).toBe("Ana");
      show(n, "", "No");
      expect((await use()).campo!.value).toBe("");
      const sizes = lines().filter((line) => line.type === "drawn").map((line) => line.places[1].slice(3));
      expect(sizes).toEqual([[120, 48], [120, 48], [120, 48]]);
      child.stdin.end();
      await ended;
    } finally {
      child.kill();
    }
  }, 60_000);

  it("survives a broken line and goes away with whoever opened it", async () => {
    const child = spawn("powershell.exe", powershell(script, "-Quiet"), { windowsHide: true, stdio: ["pipe", "pipe", "inherit"] });
    let said = "";
    child.stdout.setEncoding("utf8").on("data", (chunk) => (said += chunk));
    const ended = once(child, "close");
    try {
      await vi.waitFor(() => expect(said).toContain('"ready"'), 20_000);
      child.stdin.write('{"view":\nnull\n[]\n"$(calc)"\n{"seen":"x"}\n');
      await vi.waitFor(() => expect(said.split('"drawn"')).toHaveLength(6), 5_000);
      child.stdin.end();
      expect((await ended)[0]).toBe(0);
    } finally {
      child.kill();
    }
  }, 60_000);
});
