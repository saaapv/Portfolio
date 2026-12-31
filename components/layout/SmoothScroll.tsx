"use client";

import type Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, type ReactNode } from "react";

import { useAfterInteraction } from "@/lib/use-after-interaction";

interface SmoothScrollProps {
  children: ReactNode;
}

/**
 * Provider de scroll suave (Lenis).
 *
 * - Se desactiva por completo si el usuario tiene `prefers-reduced-motion: reduce`
 *   (y reacciona si la preferencia cambia en caliente).
 * - Usa un loop `requestAnimationFrame` propio y limpia todo al desmontar.
 * - Para sincronizar con GSAP ScrollTrigger (fase de animaciones), reemplazar este
 *   loop por `gsap.ticker.add` y `lenis.on("scroll", ScrollTrigger.update)`.
 *
 * @example
 * <SmoothScroll>{children}</SmoothScroll>
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  // Lenis (~12 kB) y su loop rAF no se necesitan hasta que el usuario interactúa.
  const interacted = useAfterInteraction();

  useEffect(() => {
    if (!interacted) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let frame = 0;

    const raf = (time: number) => {
      lenis?.raf(time);
      frame = requestAnimationFrame(raf);
    };

    let generation = 0;
    const start = () => {
      const current = ++generation;
      // Lenis se descarga tras la hidratación (fuera del JS inicial).
      void import("lenis").then(({ default: LenisClass }) => {
        if (current !== generation) return;
        // `anchors`: los enlaces `#id` hacen scroll suave en vez de saltar.
        lenis = new LenisClass({ lerp: 0.1, smoothWheel: true, anchors: true });
        frame = requestAnimationFrame(raf);
      });
    };

    const stop = () => {
      generation++;
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
    };

    const onPreferenceChange = (event: MediaQueryListEvent) => {
      stop();
      if (!event.matches) start();
    };

    if (!query.matches) start();
    query.addEventListener("change", onPreferenceChange);

    return () => {
      query.removeEventListener("change", onPreferenceChange);
      stop();
    };
  }, [interacted]);

  return <>{children}</>;
}
