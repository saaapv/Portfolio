"use client";

import { useEffect, useRef, useState } from "react";

import { PRELOADER_STORAGE_KEY } from "@/content/data/site";
import { markPageReady } from "@/lib/page-ready";

/** Duración del conteo 0→100 (ms). */
const COUNT_MS = 450;
/** Duración del fade out (ms); debe coincidir con `duration-[250ms]`. */
const FADE_MS = 250;

/** `true` una vez que el preloader terminó en esta pestaña (persiste entre navegaciones). */
let finished = false;

/** Props de {@link Preloader}. */
export interface PreloaderProps {
  /** Texto accesible del estado de carga (de i18n). */
  label: string;
}

/**
 * Preloader de primera carga por sesión: contador 0→100 en 450 ms, fade out y
 * se desmonta. NO bloquea: el contenido ya está en el HTML (SEO/LCP), el
 * overlay es `pointer-events-none` y dura ~1 s.
 *
 * - Una vez por sesión (`sessionStorage`) y se salta con `prefers-reduced-motion`.
 *   Un script en el `<head>` (ver layout) marca `data-preloader="skip"` antes
 *   de pintar para esos casos, así no hay destello del overlay.
 * - Al terminar llama a `markPageReady()`: las animaciones de entrada
 *   (hero, reveals) esperan a esa señal para no gastarse tras el overlay.
 * - Solo anima `transform` (barra) y `opacity` (fade); el número se escribe
 *   con `textContent` sin re-renders de React.
 *
 * @example
 * <Preloader label={t("loading")} /> // en app/[locale]/template.tsx
 */
export function Preloader({ label }: PreloaderProps) {
  const [visible, setVisible] = useState(!finished);
  const [leaving, setLeaving] = useState(false);
  const numberRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Primera carga del documento: el wrapper de página no animó (`data-hard`); se fija en ese
    // elemento y se libera el html para que las navegaciones siguientes sí hagan `page-in`.
    const root = document.documentElement;
    if (root.dataset.hard) {
      document.querySelector("[data-page]")?.setAttribute("data-no-anim", "");
      delete root.dataset.hard;
    }

    if (finished) return;

    const done = () => {
      finished = true;
      try {
        sessionStorage.setItem(PRELOADER_STORAGE_KEY, "1");
      } catch {
        /* storage bloqueado: solo se repetirá en la próxima carga */
      }
      setVisible(false);
    };

    let seen = false;
    try {
      seen = sessionStorage.getItem(PRELOADER_STORAGE_KEY) === "1";
    } catch {
      /* ignorar */
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      markPageReady();
      done();
      return;
    }

    let raf = 0;
    let fade: ReturnType<typeof setTimeout>;
    const start = performance.now();
    const tick = (now: number) => {
      // `now` (rAF) puede ser unos ms anterior a `start`: se acota a [0, 1].
      const progress = Math.min(Math.max((now - start) / COUNT_MS, 0), 1);
      // easeOutCubic: arranca rápido y se asienta en 100.
      const eased = 1 - Math.pow(1 - progress, 3);
      if (numberRef.current) numberRef.current.textContent = String(Math.round(eased * 100));
      if (barRef.current) barRef.current.style.transform = `scaleX(${eased})`;
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      setLeaving(true);
      markPageReady();
      fade = setTimeout(done, FADE_MS);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fade);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      data-preloader-overlay
      role="status"
      aria-label={label}
      className={
        "pointer-events-none fixed inset-0 z-[120] flex flex-col items-center justify-center gap-6 bg-bg-base transition-opacity duration-[250ms] ease-out " +
        (leaving ? "opacity-0" : "opacity-100")
      }
    >
      <p
        aria-hidden="true"
        className="bg-grad-dual bg-clip-text font-display text-7xl font-bold tabular-nums text-transparent sm:text-9xl"
      >
        <span ref={numberRef}>0</span>
      </p>
      <span aria-hidden="true" className="h-0.5 w-40 overflow-hidden rounded-full bg-border">
        <span ref={barRef} className="block h-full origin-left scale-x-0 bg-grad-dual" />
      </span>
    </div>
  );
}
