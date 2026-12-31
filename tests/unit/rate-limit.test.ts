import { describe, expect, it } from "vitest";

import { allowRequest } from "@/lib/rate-limit";

describe("allowRequest", () => {
  it("permite hasta el límite y bloquea el siguiente intento", () => {
    const key = `t-${Math.random()}`;
    const results = Array.from({ length: 6 }, () => allowRequest(key, 5, 60_000));
    expect(results).toEqual([true, true, true, true, true, false]);
  });

  it("separa los contadores por clave", () => {
    const a = `a-${Math.random()}`;
    const b = `b-${Math.random()}`;
    allowRequest(a, 1, 60_000);
    expect(allowRequest(a, 1, 60_000)).toBe(false);
    expect(allowRequest(b, 1, 60_000)).toBe(true);
  });
});
