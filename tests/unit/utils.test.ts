import { describe, expect, it } from "vitest";

import { pick } from "@/lib/localized";
import { cn } from "@/lib/utils";

describe("cn", () => {
  it("une clases y descarta valores falsy", () => {
    expect(cn("a", false, null, undefined, "b")).toBe("a b");
  });

  it("resuelve conflictos de Tailwind: gana la última", () => {
    expect(cn("px-4 py-2", "px-6")).toBe("py-2 px-6");
  });

  it("acepta objetos y arrays condicionales", () => {
    expect(cn(["a", { b: true, c: false }])).toBe("a b");
  });
});

describe("pick", () => {
  it("devuelve español por defecto y para es", () => {
    expect(pick("es", "hola", "hello")).toBe("hola");
    expect(pick("xx", "hola", "hello")).toBe("hola");
  });

  it("devuelve inglés para en", () => {
    expect(pick("en", "hola", "hello")).toBe("hello");
  });
});
