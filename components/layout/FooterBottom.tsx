"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

import { siteConfig } from "@/content/data/site";

const subscribe = () => () => {};

/**
 * Año actual calculado en el cliente. Antes de hidratar (y en el prerender
 * estático) usa `siteConfig.launchYear`, evitando mismatch de hidratación y
 * lecturas de fecha durante el prerender.
 */
function useCurrentYear(): number {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => siteConfig.launchYear,
  );
}

/** Línea inferior del footer: copyright dinámico, crédito y "volver arriba".
 *
 * @example
 * <FooterBottom /> // copyright con el año calculado en cliente
 */
export function FooterBottom() {
  const t = useTranslations("footer");
  const year = useCurrentYear();

  const backToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="flex flex-col gap-4 border-t border-border pt-6 text-sm text-fg-secondary sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <p>{t("rights", { year })}</p>
        <p>{t("builtWith")}</p>
      </div>
      <button
        type="button"
        onClick={backToTop}
        className="inline-flex h-11 w-fit items-center gap-2 rounded-full border border-border bg-surface px-4 font-display text-fg-primary transition-colors hover:bg-white/10"
      >
        <ArrowUp aria-hidden="true" className="size-4" />
        {t("backToTop")}
      </button>
    </div>
  );
}
