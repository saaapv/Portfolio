import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

import { Preloader } from "@/components/effects/Preloader";

/**
 * Transición de ruta + preloader.
 *
 * Un `template` se vuelve a montar en cada navegación, así que la animación
 * `page-in` (fade + scale 0.985→1, 0.4 s, `cubic-bezier(0.22, 1, 0.36, 1)`: el
 * mismo easing que RevealOnScroll y SplitText) se reproduce en cada cambio de
 * página. Es solo CSS; Con `prefers-reduced-motion` se sustituye por un fade
 * de opacidad puro (sin scale).
 *
 * En la primera carga, mientras el preloader está activo, la animación espera
 * (`data-page` + regla en globals.css) y arranca al terminar.
 *
 * El `<Preloader>` va FUERA del wrapper animado: un `transform` en un
 * ancestro rompería su `position: fixed`.
 */
export default function Template({ children }: { children: ReactNode }) {
  const t = useTranslations("common");

  return (
    <>
      <Preloader label={t("loading")} />
      <div data-page className="animate-page-in motion-reduce:animate-fade-in">
        {children}
      </div>
    </>
  );
}
