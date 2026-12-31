import { createNavigation } from "next-intl/navigation";
import { defineRouting } from "next-intl/routing";

/**
 * Configuración central de i18n (ES ⇄ EN).
 *
 * Este módulo es seguro para Server y Client Components. La carga de mensajes
 * (solo servidor) vive en `lib/i18n-request.ts`.
 */

/** Locales soportados. Para añadir uno: agrégalo aquí y crea `messages/<locale>.json`. */
export const locales = ["es", "en"] as const;

/** Locale por defecto (se usa en `/` y como fallback). */
export const defaultLocale = "es" as const;

/** Unión tipada de locales: `"es" | "en"`. */
export type Locale = (typeof locales)[number];

/** Etiquetas nativas para el toggle de idioma (no se traducen a propósito). */
export const localeLabels: Record<Locale, string> = {
  es: "ES",
  en: "EN",
};

/** Reglas de routing: prefijo siempre visible (`/es`, `/en`). */
export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "always",
});

/**
 * Type guard para validar un string arbitrario (p. ej. el param `[locale]`).
 *
 * @example
 * if (!isLocale(locale)) notFound();
 */
export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Helpers de navegación conscientes del locale. Úsalos en lugar de los de
 * `next/link` y `next/navigation` para conservar el idioma activo.
 */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
