"use client";

import dynamic from "next/dynamic";

import { useAfterInteraction } from "@/lib/use-after-interaction";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/** Las partículas no bloquean el primer render: chunk aparte, sin SSR. */
const ParticlesCanvas = dynamic(
  () => import("@/components/layout/ParticlesCanvas").then((mod) => mod.ParticlesCanvas),
  { ssr: false },
);
/** Ruido fractal SVG embebido (sin petición de red) para la capa de grano. */
const GRAIN_SVG =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/**
 * Fondo global fijo (`z-index: -1`, detrás de todo el contenido).
 *
 * Capas, de abajo hacia arriba:
 * 1. Mesh gradient (cyan / indigo / coral) con deriva CSS de 30s.
 * 2. Canvas de partículas (≤50 puntos). Solo si el movimiento está permitido.
 * 3. Viñeta oscura para asegurar el contraste del texto (AA).
 * 4. Grano SVG al 5% de opacidad con blend normal (un `mix-blend-mode` a pantalla
 *    completa obliga a recomponer cada frame mientras el mesh/partículas se mueven:
 *    medido, costaba ~35% de FPS en render por software).
 *
 * Con `prefers-reduced-motion: reduce` queda un gradiente estático y sin
 * partículas. Es decorativo: `aria-hidden` y `pointer-events: none`.
 *
 * @example
 * <AnimatedBackground /> // fijo, z-index -1, decorativo (aria-hidden)
 */
export function AnimatedBackground() {
  // En SSR asume `true`: el servidor no pinta partículas ni deriva del mesh.
  const reduceMotion = usePrefersReducedMotion(true);
  // Las partículas llegan tras la primera interacción: el primer render es solo el gradiente.
  const interacted = useAfterInteraction();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg-base"
    >
      <div
        className={
          "absolute -inset-[20%] opacity-90 [background-position:50%_50%] [background-size:200%_200%] " +
          "[background-image:radial-gradient(40%_40%_at_20%_25%,rgba(56,189,248,0.30),transparent_70%),radial-gradient(35%_35%_at_80%_20%,rgba(99,102,241,0.28),transparent_70%),radial-gradient(45%_45%_at_70%_80%,rgba(251,113,133,0.26),transparent_70%),radial-gradient(30%_30%_at_15%_85%,rgba(244,114,182,0.20),transparent_70%)] " +
          (reduceMotion ? "" : "animate-mesh-shift will-change-transform")
        }
      />

      {!reduceMotion && interacted && <ParticlesCanvas />}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--bg-base)_100%)] opacity-40" />

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: GRAIN_SVG }}
      />
    </div>
  );
}
