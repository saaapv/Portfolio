import { getRequestConfig } from "next-intl/server";

import { isLocale, routing } from "@/lib/i18n";

/**
 * Configuración por request de next-intl (solo servidor).
 * Registrada en `next.config.mjs` mediante `createNextIntlPlugin`.
 *
 * Resuelve el locale solicitado (con fallback al default) y carga
 * `messages/<locale>.json`.
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale =
    requested && isLocale(requested) ? requested : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
