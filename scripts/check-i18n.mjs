#!/usr/bin/env node
/**
 * check-i18n — valida que ES y EN tengan exactamente las mismas claves.
 *
 * Compara:
 *   1. messages/es.json  ↔ messages/en.json
 *   2. content/es/*.json ↔ content/en/*.json (archivos espejo, si existen)
 *
 * Falla (exit 1) si hay claves faltantes, sobrantes, valores vacíos o tipos
 * distintos. Uso: `pnpm check-i18n`
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = "es";
const TARGET = "en";
/** Claves cuyo valor es legítimamente igual en ES y EN (nombres propios, marcas). */
const IDENTICAL_OK = new Set([
  "metadata.siteName",
  "metadata.titleTemplate",
  "footer.location",
  "hero.name",
  "hero.eyebrow",
  "hero.roles.customer",
  "dual.artist.tags.motion",
  "timeline.items.zaos.company",
  "tech.case.findings.rows.wpa.encryption",
  "tech.case.findings.rows.wpa3.encryption",
  "tech.case.diagram.attacker",
  "tech.education.items.mariana.place",
  "notFound.code",
]);

/** Aplana un objeto anidado a `{ "a.b.c": valor }`. */
function flatten(obj, prefix = "") {
  const out = {};
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(out, flatten(value, path));
    } else {
      out[path] = value;
    }
  }
  return out;
}

function readJson(file) {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    console.error(`✖ No se pudo leer ${file}: ${error.message}`);
    process.exit(1);
  }
}

/** Compara dos archivos y devuelve la lista de problemas encontrados. */
function compare(fileA, fileB, label) {
  const a = flatten(readJson(fileA));
  const b = flatten(readJson(fileB));
  const problems = [];

  for (const key of Object.keys(a)) {
    if (!(key in b)) problems.push(`falta en ${TARGET}: ${key}`);
  }
  for (const key of Object.keys(b)) {
    if (!(key in a)) problems.push(`falta en ${SOURCE}: ${key}`);
  }
  for (const key of Object.keys(a)) {
    if (!(key in b)) continue;
    if (typeof a[key] !== typeof b[key]) {
      problems.push(`tipo distinto (${SOURCE}≠${TARGET}): ${key}`);
    }
    // Vacío en AMBOS idiomas = texto opcional oculto a propósito (avisos de «ejemplo»).
    // Vacío en uno solo = traducción incompleta.
    const emptyA = typeof a[key] === "string" && a[key].trim() === "";
    const emptyB = typeof b[key] === "string" && b[key].trim() === "";
    if (emptyA !== emptyB) {
      problems.push(`valor vacío solo en ${emptyA ? SOURCE : TARGET}: ${key}`);
    }
    if (emptyA && emptyB) continue;
    // Texto de varias palabras idéntico en ambos idiomas = traducción olvidada.
    // Nombres propios y términos técnicos van en IDENTICAL_OK (ver más abajo).
    if (
      typeof a[key] === "string" &&
      a[key] === b[key] &&
      /\s/.test(a[key].trim()) &&
      !IDENTICAL_OK.has(key)
    ) {
      problems.push(`sin traducir (idéntico en ${SOURCE} y ${TARGET}): ${key}`);
    }
  }

  return problems.map((p) => `  [${label}] ${p}`);
}

const problems = [];
let comparedFiles = 0;

// 1) messages/es.json ↔ messages/en.json
const messagesEs = join(ROOT, "messages", `${SOURCE}.json`);
const messagesEn = join(ROOT, "messages", `${TARGET}.json`);
if (!existsSync(messagesEs) || !existsSync(messagesEn)) {
  console.error("✖ Faltan messages/es.json o messages/en.json");
  process.exit(1);
}
problems.push(...compare(messagesEs, messagesEn, "messages"));
comparedFiles += 1;

// 2) content/es/*.json ↔ content/en/*.json (si las carpetas existen)
const contentEs = join(ROOT, "content", SOURCE);
const contentEn = join(ROOT, "content", TARGET);
if (existsSync(contentEs) && existsSync(contentEn)) {
  const filesEs = readdirSync(contentEs).filter((f) => f.endsWith(".json"));
  const filesEn = readdirSync(contentEn).filter((f) => f.endsWith(".json"));

  for (const file of filesEs) {
    if (!filesEn.includes(file)) {
      problems.push(`  [content] falta content/${TARGET}/${file}`);
      continue;
    }
    problems.push(
      ...compare(join(contentEs, file), join(contentEn, file), `content/${file}`),
    );
    comparedFiles += 1;
  }
  for (const file of filesEn) {
    if (!filesEs.includes(file)) {
      problems.push(`  [content] falta content/${SOURCE}/${file}`);
    }
  }
}

if (problems.length > 0) {
  console.error(`✖ check-i18n: ${problems.length} problema(s) encontrados\n`);
  console.error(problems.join("\n"));
  process.exit(1);
}

console.log(
  `✔ check-i18n: ES y EN en paridad (${comparedFiles} archivo(s) comparado(s)).`,
);
