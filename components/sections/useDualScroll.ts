"use client";

import type { gsap as Gsap } from "gsap";
import { useEffect, useRef, type RefObject } from "react";

import { useAfterInteraction } from "@/lib/use-after-interaction";

type ElRef = RefObject<HTMLDivElement | null>;

/** Elementos que intervienen en la animación de {@link useDualScroll}. */
export interface DualScrollRefs {
  /** Escenario que se fija (pin) mientras dura la animación. */
  stage: ElRef;
  /** Contenedor de las dos tarjetas (define la distancia de fusión). */
  cards: ElRef;
  engineer: ElRef;
  artist: ElRef;
  /** Resplandor dual que aparece al fusionarse. */
  glow: ElRef;
  /** Texto central que aparece al fusionarse. */
  text: ElRef;
  /** Fila de botones (se aclara al final). */
  cta: ElRef;
}

/**
 * Crea los refs de la escena y registra la animación scrub de la identidad
 * dual (GSAP ScrollTrigger). Devuelve los refs para asignarlos al JSX.
 *
 * Con el escenario fijado, las tarjetas parten separadas, se desplazan hacia
 * el centro, se difuminan al fusionarse y aparece el texto central con un
 * resplandor dual. Desktop (≥768px): movimiento horizontal. Mobile: vertical.
 *
 * Solo se activa con `prefers-reduced-motion: no-preference`; si no, el layout
 * estático (clases `motion-reduce:` de los componentes) queda tal cual.
 * Las distancias son funciones evaluadas en cada refresh (responsive real).
 *
 * @returns Refs (`stage`, `cards`, `engineer`, `artist`, `glow`, `text`, `cta`) para asignar al JSX.
 */
export function useDualScroll(): DualScrollRefs {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const engineerRef = useRef<HTMLDivElement>(null);
  const artistRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  // GSAP no se descarga hasta que el usuario interactúa (el pin está bajo el hero).
  const interacted = useAfterInteraction();

  useEffect(() => {
    if (!interacted) return;
    const stage = stageRef.current;
    const cards = cardsRef.current;
    const engineer = engineerRef.current;
    const artist = artistRef.current;
    const glow = glowRef.current;
    const text = textRef.current;
    const cta = ctaRef.current;
    if (!stage || !cards || !engineer || !artist || !glow || !text || !cta) {
      return;
    }

    // GSAP + ScrollTrigger (~45 kB gzip) se descargan tras la hidratación, fuera del JS inicial.
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        cleanup = setup(gsap, ScrollTrigger);
      },
    );

    const setup = (gsap: typeof Gsap, ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger) => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    /** Elementos que se mueven: `will-change` solo mientras el pin está activo. */
    const movers = [engineer, artist, glow, text];
    const setWillChange = (active: boolean) =>
      movers.forEach((el) => {
        el.style.willChange = active ? "transform, opacity" : "auto";
      });

    /**
     * @param axis - Eje del desplazamiento (x en desktop, y en mobile).
     * @param length - Distancia de scroll del pin (% del escenario).
     * @param scrub - Suavizado en s (Lenis ya suaviza: valores bajos evitan doble lag).
     */
    const build = (axis: "x" | "y", length: number, scrub: number) => {
      /** Distancia (px) para llevar una tarjeta desde su extremo al centro. */
      const distance = (el: HTMLElement, sign: 1 | -1) => () => {
        const free =
          axis === "x"
            ? cards.clientWidth - el.offsetWidth
            : cards.clientHeight - el.offsetHeight;
        return (sign * free) / 2;
      };

      // Solo `transform` y `opacity`: nada de `filter`, que obliga a repintar
      // cada frame de un scrub a pantalla completa.
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: `+=${length}%`,
            pin: true,
            scrub,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onToggle: (self) => setWillChange(self.isActive),
          },
        })
        .to(engineer, { [axis]: distance(engineer, 1), ease: "power2.inOut", duration: 1 }, 0)
        .to(artist, { [axis]: distance(artist, -1), ease: "power2.inOut", duration: 1 }, 0)
        .fromTo(glow, { opacity: 0, scale: 0.4 }, { opacity: 0.55, scale: 1.1, ease: "power1.out", duration: 0.5 }, 0.6)
        .to([engineer, artist], { opacity: 0, scale: 0.88, ease: "power1.in", duration: 0.4 }, 0.7)
        .fromTo(text, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, ease: "power2.out", duration: 0.5 }, 1.0)
        // Parte en 0.7 (no más bajo): son enlaces interactivos y a 0.35 el
        // texto medía 3.0:1 de contraste, bajo AA (4.5:1).
        .fromTo(cta, { opacity: 0.7 }, { opacity: 1, duration: 0.3 }, 1.2)
        .to({}, { duration: 0.4 }); // pausa final: el texto se lee antes de soltar el pin
    };

    // Desktop: recorrido largo y suave. Mobile (táctil): menos scroll (el pin
    // largo se siente eterno con el pulgar) y scrub más corto para seguir al dedo.
    mm.add(
      {
        wide: "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
        narrow: "(prefers-reduced-motion: no-preference) and (max-width: 767px)",
      },
      (context) => {
        if (context.conditions?.wide) build("x", 160, 0.5);
        else build("y", 120, 0.3);
      },
    );

    // Las fuentes web cambian el alto del layout al cargar: recalcula los pins.
    let stale = false;
    document.fonts?.ready.then(() => {
      if (!stale) ScrollTrigger.refresh();
    });

    return () => {
      stale = true;
      mm.revert();
      setWillChange(false);
    };
    };

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [interacted]);

  return {
    stage: stageRef,
    cards: cardsRef,
    engineer: engineerRef,
    artist: artistRef,
    glow: glowRef,
    text: textRef,
    cta: ctaRef,
  };
}
