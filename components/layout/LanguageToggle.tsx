"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";

import { LOCALE_COOKIE, LOCALE_STORAGE_KEY } from "@/content/data/site";
import {
  localeLabels,
  locales,
  usePathname,
  useRouter,
  type Locale,
} from "@/lib/i18n";
import { cn } from "@/lib/utils";

const ONE_YEAR = 60 * 60 * 24 * 365;

/** Guarda el idioma elegido en cookie (la lee el proxy) y en localStorage. */
export function persistLocale(locale: Locale): void {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // localStorage puede estar bloqueado (modo privado): la cookie basta.
  }
}

/**
 * Toggle de idioma ES | EN. Mantiene la ruta actual, persiste la preferencia
 * (cookie + localStorage) y expone el estado con `aria-pressed`.
 *
 * @param props.className - Clases extra del contenedor.
 *
 * @example
 * <LanguageToggle className="hidden xl:flex" />
 */
export function LanguageToggle({ className }: { className?: string }) {
  const t = useTranslations("language");
  const current = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const change = (next: Locale) => {
    if (next === current) return;
    persistLocale(next);
    startTransition(() => router.replace(pathname, { locale: next }));
  };

  return (
    <div
      role="group"
      aria-label={t("label")}
      aria-busy={pending}
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-surface p-0.5 font-mono text-xs",
        className,
      )}
    >
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <button
            key={locale}
            type="button"
            lang={locale}
            aria-pressed={active}
            aria-label={t("switchTo", { code: localeLabels[locale], language: t(locale) })}
            onClick={() => change(locale)}
            className={cn(
              "h-8 min-w-10 rounded-full px-2.5 font-medium transition-colors",
              active
                ? "bg-white/12 text-fg-primary"
                : "text-fg-secondary hover:text-fg-primary",
            )}
          >
            {localeLabels[locale]}
          </button>
        );
      })}
    </div>
  );
}
