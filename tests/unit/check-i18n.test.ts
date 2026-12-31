import { spawnSync } from "node:child_process";
import { mkdtempSync, cpSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = resolve(__dirname, "../..");

/** Copia el script y los mensajes a un directorio temporal para mutarlos sin tocar el repo. */
function sandbox(mutate?: (es: Record<string, unknown>, en: Record<string, unknown>) => void) {
  const dir = mkdtempSync(join(tmpdir(), "i18n-"));
  mkdirSync(join(dir, "scripts"));
  mkdirSync(join(dir, "messages"));
  cpSync(join(ROOT, "scripts/check-i18n.mjs"), join(dir, "scripts/check-i18n.mjs"));
  const es = JSON.parse(readFileSync(join(ROOT, "messages/es.json"), "utf8"));
  const en = JSON.parse(readFileSync(join(ROOT, "messages/en.json"), "utf8"));
  mutate?.(es, en);
  writeFileSync(join(dir, "messages/es.json"), JSON.stringify(es));
  writeFileSync(join(dir, "messages/en.json"), JSON.stringify(en));
  return spawnSync("node", ["scripts/check-i18n.mjs"], { cwd: dir, encoding: "utf8" });
}

describe("check-i18n", () => {
  it("pasa con los mensajes reales", () => {
    const r = sandbox();
    expect(r.status).toBe(0);
  });

  it("falla si falta una clave en en.json", () => {
    const r = sandbox((_es, en) => delete (en.nav as Record<string, unknown>).about);
    expect(r.status).toBe(1);
    expect(r.stdout + r.stderr).toContain("nav.about");
  });

  it("falla si una clave está vacía", () => {
    const r = sandbox((_es, en) => ((en.nav as Record<string, unknown>).about = ""));
    expect(r.status).toBe(1);
  });

  it("falla si una frase quedó sin traducir (idéntica en ES y EN)", () => {
    const r = sandbox((es, en) => {
      (es.nav as Record<string, unknown>).about = "Frase sin traducir aquí";
      (en.nav as Record<string, unknown>).about = "Frase sin traducir aquí";
    });
    expect(r.status).toBe(1);
    expect(r.stdout + r.stderr).toContain("sin traducir");
  });
});
