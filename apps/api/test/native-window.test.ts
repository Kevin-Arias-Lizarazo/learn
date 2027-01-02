import { afterEach, describe, expect, it, vi } from "vitest";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createNativeWindow, type Host, type NativeWindow } from "../src/native-window.js";
import { buildApp, sourceWindow } from "../src/server.js";

/** A window host that a test moves by hand: what it was told and what it says. */
class FakeHost implements Host {
  told: any[] = [];
  killed = false;
  private line = (_text: string) => {};
  private end = () => {};
  constructor(readonly answers = true) {}
  listen(line: (text: string) => void, end: () => void) {
    this.line = line;
    this.end = end;
    queueMicrotask(() => this.say({ type: "ready", area: [480, 440] }));
  }
  write(text: string) {
    expect(text.endsWith("\n") && text.indexOf("\n") === text.length - 1).toBe(true);
    this.told.push(JSON.parse(text));
    if (this.answers) queueMicrotask(() => this.drawn());
  }
  kill() {
    this.killed = true;
    queueMicrotask(() => this.end());
  }
  say(message: object) {
    this.raw(JSON.stringify(message));
  }
  raw(text: string) {
    this.line(text);
  }
  die() {
    this.end();
  }
  drawn(places: unknown[] = []) {
    this.say({ type: "drawn", area: [480, 440], places });
  }
  get view() {
    return this.told.filter((one) => one.view).at(-1)?.view;
  }
}

const COUNTER = `IMPORTAR pantalla
cuantos <- 0
ventana <- NUEVO pantalla.Ventana("Contador")
aviso <- NUEVO pantalla.Texto("0")
sumar <- NUEVO pantalla.Boton("Sumar")
ventana.agregar(aviso)
ventana.agregar(sumar)
FUNCION tocado(evento) USA cuantos, aviso
  cuantos <- cuantos + 1
  aviso.texto <- cuantos
  ESCRIBIR evento
FIN FUNCION
sumar.cuando("tocar", tocado)
ventana.abrir()`;

const program = (body: string) => `IMPORTAR pantalla
ventana <- NUEVO pantalla.Ventana("Prueba")
aviso <- NUEVO pantalla.Texto("Hola")
campo <- NUEVO pantalla.Campo("Nombre")
hoja <- NUEVO pantalla.Lienzo("Hoja")
ventana.agregar(aviso)
ventana.agregar(campo)
ventana.agregar(hoja)
${body}
ventana.abrir()`;

const cleanups: (() => unknown)[] = [];
afterEach(async () => {
  vi.useRealTimers();
  for (const clean of cleanups.splice(0)) await clean();
});

function setup(options: { answers?: boolean; platform?: string } = {}) {
  const hosts: FakeHost[] = [];
  const native = createNativeWindow({
    script: "window.ps1",
    platform: options.platform ?? "win32",
    start: () => {
      const host = new FakeHost(options.answers);
      hosts.push(host);
      return host;
    }
  });
  cleanups.push(() => native.close());
  return { native, hosts, host: () => hosts.at(-1)! };
}
const touch = (n: number, piece = "sumar") => ({ type: "touch", n, piece, x: 3, y: 4 });

describe("the session of a native window", () => {
  it("sends the view, tells the program what happens and sends what changed", async () => {
    const { native, host } = setup();
    expect(native.status()).toEqual({ available: true, open: false, output: [] });
    expect(await native.open(COUNTER)).toEqual({ available: true, open: true, output: [] });
    expect(host().view).toMatchObject({ title: "Contador", open: true, pieces: [{ id: "aviso", text: "0" }, { id: "sumar" }] });
    host().say(touch(1));
    await vi.waitFor(() => expect(host().view.pieces[0].text).toBe("1"));
    expect(host().told.at(-1).seen).toBe(1);
    expect(native.status().output).toEqual(['{ "pieza": "sumar", "x": 3, "y": 4 }']);
  });

  it("answers what changes nothing without sending the view again", async () => {
    const { native, host } = setup();
    await native.open(COUNTER);
    host().say({ type: "second", n: 1 });
    await vi.waitFor(() => expect(host().told.at(-1)).toEqual({ seen: 1 }));
  });

  it("gives the program the sizes and places that the window told", async () => {
    const { native, host } = setup({ answers: false });
    const opening = native.open(
      program(`ESCRIBIR ventana.ancho
FUNCION ver(evento) USA aviso, ventana
  ESCRIBIR [aviso.x, aviso.y, aviso.ancho, aviso.alto, evento.ancho, evento.alto]
FIN FUNCION
ventana.cuando("redimensionar", ver)`)
    );
    await vi.waitFor(() => expect(host().told).toHaveLength(1));
    host().drawn([["aviso", 16, 17, 100, 24]]);
    await opening;
    host().say({ type: "resize", n: 1, area: [300, 200] });
    await vi.waitFor(() => expect(native.status().output).toEqual(["480", "[16, 17, 100, 24, 300, 200]"]));
  });

  it("sends the marks of a canvas as one text, whole", async () => {
    const { native, host } = setup();
    await native.open(program('hoja.punto(1, 2, "rojo")\nhoja.linea(1, 2, 3.5, 4, "marrón")'));
    expect(host().view.pieces[2].marks).toBe("1 2 1 2 rojo;1 2 3.5 4 marrón;");
  });

  it("sends one view at a time and only the last one of those that waited", async () => {
    const { native, host } = setup({ answers: false });
    const opening = native.open(COUNTER);
    await vi.waitFor(() => expect(host().told).toHaveLength(1));
    host().drawn();
    await opening;
    for (let n = 1; n <= 20; n += 1) host().say(touch(n));
    await vi.waitFor(() => expect(native.status().output).toHaveLength(20));
    expect(host().told).toHaveLength(2);
    host().drawn();
    expect(host().told).toHaveLength(3);
    expect(host().told[2]).toMatchObject({ seen: 20, view: { pieces: [{ text: "20" }, {}] } });
  });

  it("survives thousands of events and broken lines", async () => {
    const { native, host } = setup();
    await native.open(COUNTER);
    for (const text of ["{", "null", "7", '"touch"', "[]", '{"type":7}', '{"type":"__proto__"}', '{"type":"touch"}', ""]) host().raw(text);
    for (let n = 1; n <= 5_000; n += 1) host().say(touch(n));
    await vi.waitFor(() => expect(host().told.at(-1).seen).toBe(5_000));
    const { open, error, output } = native.status();
    expect({ open, error }).toEqual({ open: true, error: undefined });
    expect(output.length).toBeLessThanOrEqual(60);
  });

  it("carries any text as data", async () => {
    const { native, host } = setup();
    const nasty = "$(calc) `$x; calc & <b> %s {0} \u2028 \u2029 👩‍🚀 'it''s' \\ ";
    await native.open(program(`FUNCION ver(evento) USA aviso\n  aviso.texto <- evento.valor\nFIN FUNCION\ncampo.cuando("escribir", ver)`));
    host().say({ type: "write", n: 1, piece: "campo", value: `${nasty}"; calc\n` });
    await vi.waitFor(() => expect(host().view.pieces[0].text).toBe(`${nasty}"; calc\n`));
    expect(host().view.pieces[1].value).toBe(`${nasty}"; calc\n`);
  });

  it("shows what no window can show as \ufffd, without cutting the text", async () => {
    const { native, host } = setup();
    await native.open(program(`aviso.texto <- "a\0b\ud83dc\udc4dd 👍"\ncampo.valor <- "x\0y"`));
    expect(host().view.pieces[0].text).toBe("a\ufffdb\ufffdc\ufffdd 👍");
    expect(host().view.pieces[1].value).toBe("x\ufffdy");
  });

  it("keeps the last writing of each field when too many events wait", async () => {
    const { native, host } = setup();
    await native.open(
      program(`otro <- NUEVO pantalla.Campo("Otro")
ventana.agregar(otro)
FUNCION ver(evento)
  ESCRIBIR evento.pieza + "=" + evento.valor
FIN FUNCION
campo.cuando("escribir", ver)
otro.cuando("escribir", ver)`)
    );
    for (let n = 1; n <= 60; n += 1) host().say({ type: "second", n });
    for (let n = 61; n <= 1_000; n += 1) host().say({ type: "write", n, piece: n % 2 ? "campo" : "otro", value: `v${n}` });
    await vi.waitFor(() => expect(host().told.at(-1).seen).toBe(1_000));
    expect(native.status().output).toEqual(["campo=v999", "otro=v1000"]);
    expect(host().view.pieces.map((piece: any) => piece.value)).toEqual([undefined, "v999", undefined, "v1000"]);
  });

  it("tells why when the window closes because nothing answered", async () => {
    const { native, host } = setup();
    await native.open(COUNTER);
    host().say({ type: "closed", silent: true });
    expect(native.status()).toMatchObject({ open: false, error: { message: expect.stringMatching(/respuesta/) } });
  });

  it("tells an error of the program, keeps the last good view and stays open", async () => {
    const { native, host } = setup();
    await native.open(COUNTER.replace("  ESCRIBIR evento", "  ESCRIBIR 1 / 0"));
    host().say(touch(1));
    await vi.waitFor(() => expect(native.status().error).toMatchObject({ line: 11, code: expect.any(String) }));
    await vi.waitFor(() => expect(host().told.at(-1).error).toMatch(/^Línea 11: /));
    expect(host().view.pieces[0].text).toBe("0");
    expect(native.status().open).toBe(true);
  });

  it("stops a reaction that never ends", async () => {
    const { native, host } = setup();
    await native.open(COUNTER.replace("  ESCRIBIR evento", "  MIENTRAS 1 == 1 HACER\n    cuantos <- 1\n  FIN MIENTRAS"));
    host().say(touch(1));
    await vi.waitFor(() => expect(native.status().error?.line).toBeGreaterThan(9), 5_000);
  });

  it("opens nothing when the program cannot start", async () => {
    const { native, host } = setup();
    const status = await native.open("IMPORTAR pantalla\nventana <- NUEVO pantalla.Ventan()");
    expect(status).toMatchObject({ open: false, error: { line: 2 } });
    expect(host().killed).toBe(true);
    expect(host().told).toEqual([]);
  });

  it("ends the session when the window is closed, by the person or by the program", async () => {
    const { native, host } = setup();
    await native.open(COUNTER);
    host().say({ type: "closed" });
    host().say(touch(1));
    expect(native.status()).toEqual({ available: true, open: false, output: [] });
    await native.open(COUNTER.replace("  ESCRIBIR evento", "  ventana.cerrar()").replace("USA cuantos", "USA ventana, cuantos"));
    host().say(touch(1));
    await vi.waitFor(() => expect(native.status()).toEqual({ available: true, open: false, output: [] }));
    expect(host().killed).toBe(true);
  });

  it("tells when the window dies alone, also before being ready", async () => {
    const { native, host } = setup();
    await native.open(COUNTER);
    host().die();
    expect(native.status()).toMatchObject({ open: false, error: { message: expect.stringMatching(/ventana/i) } });
    const slow = setup({ answers: false });
    const opening = slow.native.open(COUNTER);
    await vi.waitFor(() => expect(slow.hosts).toHaveLength(1));
    slow.host().die();
    expect(await opening).toMatchObject({ open: false, error: { message: expect.any(String) } });
  });

  it("closes a window that stopped answering", async () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
    const { native, host } = setup();
    await native.open(COUNTER);
    await vi.advanceTimersByTimeAsync(14_000);
    expect(native.status().open).toBe(true);
    host().say({ type: "second", n: 1 });
    await vi.advanceTimersByTimeAsync(14_000);
    expect(native.status().open).toBe(true);
    await vi.advanceTimersByTimeAsync(3_000);
    expect(native.status()).toMatchObject({ open: false, error: { message: expect.any(String) } });
    expect(host().killed).toBe(true);
  });

  it("has one window at a time: the last one asked for", async () => {
    const { native, hosts } = setup();
    await native.open(COUNTER);
    await Promise.all([native.open(COUNTER), native.open(COUNTER), native.open(COUNTER)]);
    expect(hosts.filter((host) => !host.killed)).toHaveLength(1);
    expect(native.status().open).toBe(true);
    await native.close();
    expect(hosts.filter((host) => !host.killed)).toHaveLength(0);
    expect(native.status()).toEqual({ available: true, open: false, output: [] });
  });
});

describe("the routes of the native window", () => {
  async function serve(nativeWindow?: NativeWindow, windowPages?: string[]) {
    const dir = mkdtempSync(join(tmpdir(), "learn-window-"));
    const { app, db } = await buildApp({ dbPath: join(dir, "test.db"), ...(nativeWindow && { nativeWindow }), windowPages });
    cleanups.push(async () => {
      await app.close();
      db.close();
      rmSync(dir, { recursive: true, force: true });
    });
    return app;
  }
  const url = "/studio/window";
  const own = { host: "localhost:4321", origin: "http://localhost:4321" };

  it("opens, tells and closes", async () => {
    const { native, hosts } = setup();
    const app = await serve(native);
    const opened = await app.inject({ method: "POST", url, headers: own, payload: { code: COUNTER } });
    expect([opened.statusCode, opened.json()]).toEqual([200, { available: true, open: true, output: [] }]);
    expect((await app.inject({ url, headers: { host: own.host } })).json()).toEqual(opened.json());
    const closed = await app.inject({ method: "DELETE", url, headers: own });
    expect([closed.statusCode, closed.json()]).toEqual([200, { available: true, open: false, output: [] }]);
    expect(hosts.map((host) => host.killed)).toEqual([true]);
  });

  it("does not exist unless it is asked for", async () => {
    const app = await serve();
    for (const method of ["GET", "POST", "DELETE"] as const) {
      expect((await app.inject({ method, url, headers: own })).statusCode, method).toBe(404);
    }
  });

  it("says that it is not available on another system", async () => {
    const { native, hosts } = setup({ platform: "linux" });
    const app = await serve(native);
    expect((await app.inject({ url, headers: own })).json()).toEqual({ available: false, open: false, output: [] });
    expect((await app.inject({ method: "POST", url, headers: own, payload: { code: COUNTER } })).statusCode).toBe(501);
    expect(hosts).toEqual([]);
  });

  it("refuses a body that is not a program or passes the limits of the engine", async () => {
    const { native, hosts } = setup();
    const app = await serve(native);
    const bodies = [{}, { code: 7 }, { code: "a".repeat(8_001) }, { code: "\n".repeat(200) }, { code: "a".repeat(2_000_000) }];
    for (const payload of bodies) {
      expect((await app.inject({ method: "POST", url, headers: own, payload })).statusCode).toBe(400);
    }
    const broken = await app.inject({ method: "POST", url, headers: { ...own, "content-type": "application/json" }, payload: "{" });
    expect(broken.statusCode).toBe(400);
    expect(hosts).toEqual([]);
  });

  it("only answers to its own page on this computer", async () => {
    const { native, hosts } = setup();
    const app = await serve(native);
    const strangers = [
      { headers: { ...own, origin: "https://evil.example" } },
      { headers: { ...own, origin: "null" } },
      { headers: { ...own, origin: "http://localhost:8081" } },
      { headers: { host: "evil.example:4321", origin: "http://evil.example:4321" } },
      { headers: { host: "localhost.evil.example" } },
      { headers: { host: own.host, "sec-fetch-site": "cross-site" } },
      { headers: own, remoteAddress: "192.168.0.7" }
    ];
    for (const stranger of strangers) {
      for (const method of ["GET", "POST", "DELETE"] as const) {
        const answer = await app.inject({ method, url, ...stranger, ...(method === "POST" && { payload: { code: COUNTER } }) });
        expect(answer.statusCode, `${method} ${JSON.stringify(stranger)}`).toBe(403);
      }
    }
    expect(hosts).toEqual([]);
    for (const host of ["127.0.0.1:4321", "[::1]:4321"]) {
      expect((await app.inject({ url, headers: { host, origin: `http://${host}` } })).statusCode, host).toBe(200);
    }
  });

  it("also answers to the one page that is developed with, and to no other", async () => {
    const { native, hosts } = setup();
    const page = "http://localhost:8081";
    const app = await serve(native, [page]);
    const from = { host: own.host, origin: page, "sec-fetch-site": "same-site" };
    expect((await app.inject({ url, headers: from })).statusCode).toBe(200);
    expect((await app.inject({ method: "POST", url, headers: from, payload: { code: COUNTER } })).json().open).toBe(true);
    const asked = await app.inject({ method: "OPTIONS", url, headers: from });
    expect(asked.headers["access-control-allow-methods"]).toContain("DELETE");
    expect((await app.inject({ method: "DELETE", url, headers: from })).json().open).toBe(false);
    const strangers = [
      { headers: { ...from, origin: "http://localhost:8082" } },
      { headers: { ...from, origin: "http://127.0.0.1:8081" } },
      { headers: { ...from, origin: `${page}.evil.example` } },
      { headers: { host: own.host, "sec-fetch-site": "same-site" } },
      { headers: { ...from, host: "evil.example:4321" } },
      { headers: from, remoteAddress: "192.168.0.7" }
    ];
    for (const stranger of strangers) {
      expect((await app.inject({ url, ...stranger })).statusCode, JSON.stringify(stranger)).toBe(403);
    }
    expect(hosts).toHaveLength(1);
    const { headers } = await (await serve(native)).inject({ method: "OPTIONS", url, headers: own });
    expect(headers["access-control-allow-methods"]).toBe("GET,POST,PUT,OPTIONS");
  });

  it("is turned on from the source only for an exact page of this computer", () => {
    expect(sourceWindow(undefined)).toEqual({});
    expect(sourceWindow("")).toEqual({});
    for (const page of ["http://localhost:8081", "http://127.0.0.1:19006"]) {
      expect(sourceWindow(page)).toEqual({ nativeWindow: expect.anything(), windowPages: [page] });
    }
    const wrong = ["1", "*", "http://localhost", "http://localhost:8081/", "https://localhost:8081", "http://localhost:0", "http://localhost:99999", "http://evil.example:8081", " http://localhost:8081", "http://localhost:8081\n"];
    for (const value of wrong) expect(() => sourceWindow(value), value).toThrow(/LEARN_NATIVE_WINDOW.*http:\/\/localhost:8081/);
  });

  it("never takes another page in the build", () => {
    const build = readFileSync(join(import.meta.dirname, "../src/desktop.ts"), "utf8");
    expect(build).toContain("nativeWindow:");
    expect(build).not.toMatch(/windowPages|sourceWindow|LEARN_NATIVE_WINDOW/);
  });

  it("leaves nothing in the cache nor readable by another page", async () => {
    const { native } = setup();
    const app = await serve(native);
    const plain = { host: own.host };
    for (const method of ["GET", "POST", "DELETE"] as const) {
      const ask = (headers: Record<string, string>) => app.inject({ method, url, headers, ...(method === "POST" && { payload: { code: COUNTER } }) });
      const accepted = await ask(own);
      expect(accepted.headers).toMatchObject({ "cache-control": "no-store", "access-control-allow-origin": own.origin, vary: "Origin" });
      const answers = [await ask(plain), await ask({ ...own, origin: "http://localhost:8081" })];
      expect(answers.map((answer) => answer.statusCode)).toEqual([200, 403]);
      for (const { headers } of answers) {
        expect(headers["cache-control"]).toBe("no-store");
        expect(headers["access-control-allow-origin"]).toBeUndefined();
      }
    }
    expect((await app.inject({ url: "/health" })).headers["access-control-allow-origin"]).toBe("*");
  });

  it("closes the window with the server", async () => {
    const { native, hosts } = setup();
    const app = await serve(native);
    await app.inject({ method: "POST", url, headers: own, payload: { code: COUNTER } });
    await app.close();
    expect(hosts[0]!.killed).toBe(true);
  });
});
