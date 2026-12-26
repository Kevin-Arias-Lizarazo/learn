import { describe, expect, it } from "vitest";
import { runObjectProgram } from "./helpers/objects.js";

const run = (text: string) => runObjectProgram(["INICIO", ...text.split("\n"), "FIN"]);

describe("data structures notation", () => {
  it("takes from a stack the last one and from a queue the first one", () => {
    expect(run('p <- PILA()\nAPILAR(p, 1)\nAPILAR(p, 2)\nESCRIBIR TOPE(p)\nESCRIBIR DESAPILAR(p), LONGITUD(p)')).toEqual(["2", "21"]);
    expect(run('c <- COLA()\nENCOLAR(c, 1)\nENCOLAR(c, 2)\nESCRIBIR FRENTE(c)\nx <- DESENCOLAR(c)\nESCRIBIR x, VACIA(c)')).toEqual(["1", "1falso"]);
    expect(() => run("p <- PILA()\nx <- DESAPILAR(p)")).toThrow(/vacía/);
  });
  it("grows, inserts and removes in a list and keeps a fixed vector", () => {
    expect(run("l <- [4, 9]\nAGREGAR(l, 1)\nINSERTAR(l, 2, 7)\nx <- QUITAR(l, 1)\nESCRIBIR l\nESCRIBIR VECTOR(3)")).toEqual(["[7, 9, 1]", "[0, 0, 0]"]);
    expect(run("m <- [[1, 2], [3, 4]]\nm[2][1] <- 8\nESCRIBIR m[2][1], LONGITUD(m[1])")).toEqual(["82"]);
  });
  it("replaces a repeated key and fails on a missing one", () => {
    expect(run('m <- MAPA()\nPONER(m, "a", 1)\nPONER(m, "a", 5)\nESCRIBIR OBTENER(m, "a"), CLAVES(m), TIENE(m, "b")')).toEqual(["5[a]falso"]);
    expect(() => run('m <- MAPA()\nx <- OBTENER(m, "b")')).toThrow(/clave/);
  });
  it("keeps one copy in a set and links nodes and branches", () => {
    expect(run("c <- CONJUNTO()\nAGREGAR(c, 1)\nAGREGAR(c, 1)\nESCRIBIR LONGITUD(c)")).toEqual(["1"]);
    expect(run("a <- NODO(4)\nb <- NODO(7)\nENLAZAR(a, b)\nESCRIBIR VALOR(SIGUIENTE(a)), SIGUIENTE(b) == NADA")).toEqual(["7verdadero"]);
    expect(run("r <- RAMA(8, RAMA(4, NADA, NADA), NADA)\nESCRIBIR VALOR(IZQUIERDA(r)), DERECHA(r) == NADA")).toEqual(["4verdadero"]);
  });
  it("passes named and anonymous functions as values", () => {
    expect(run("ESCRIBIR TRANSFORMAR([1, 2], (x) -> x * 10)\nESCRIBIR REDUCIR([1, 2, 3], (a, b) -> a + b, 0)\nn <- 3\nf <- (x) -> x + n\nESCRIBIR f(4)")).toEqual(["[10, 20]", "6", "7"]);
  });
});
