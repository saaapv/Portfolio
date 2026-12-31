/**
 * Elige el valor según el idioma. Los datos de `content/data/*` guardan sus
 * textos como pares (`title` / `title_en`, `role_es` / `role_en`…) y las
 * páginas los resuelven con este helper.
 *
 * @param locale - Locale activo (`"es"` o `"en"`).
 * @param es - Valor en español.
 * @param en - Valor en inglés.
 */
export function pick<T>(locale: string, es: T, en: T): T {
  return locale === "en" ? en : es;
}

/** Texto en los dos idiomas. Los datos de `content/data/*` lo usan para cada texto editable. */
export interface Localized {
  es: string;
  en: string;
}

/**
 * Elige el idioma de un {@link Localized}.
 *
 * @example
 * pickText(locale, { es: "Hola", en: "Hello" });
 */
export function pickText(locale: string, text: Localized): string {
  return locale === "en" ? text.en : text.es;
}
