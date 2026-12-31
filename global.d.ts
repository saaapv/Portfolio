import type { Locale } from "@/lib/i18n";
import type es from "./messages/es.json";

/**
 * Tipado global de next-intl: autocompletado y errores de compilación
 * para claves inexistentes en `useTranslations` / `getTranslations`.
 * `messages/es.json` es la fuente de verdad de la forma de los mensajes.
 */
declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof es;
  }
}
