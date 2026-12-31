"use client";

import { useEffect, useRef, useState } from "react";

import { usePathname } from "@/lib/i18n";

const FINE_POINTER = "(pointer: fine) and (hover: hover)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const INTERACTIVE = 'a, button, [role="button"], [role="tab"], label, summary';

type Tone = "engineer" | "artist" | "neutral";

/** Color del cursor según la sección (`pathname` ya sin prefijo de idioma). */
function toneFor(pathname: string): Tone {
  if (pathname.startsWith("/art")) return "artist";
  if (pathname.startsWith("/tech")) return "engineer";
  return "neutral";
}

const TONE_COLOR: Record<Tone, string> = {
  engineer: "var(--accent-engineer)",
  artist: "var(--accent-artist)",
  neutral: "var(--fg-primary)",
};

/**
 * Cursor personalizado: punto (sigue al puntero) + anillo (lo sigue con inercia).
 *
 * - Solo se monta con puntero fino y hover real (`pointer: fine`); no aparece
 *   en móvil/táctil.
 * - Se desactiva con `prefers-reduced-motion` (se conserva el cursor nativo).
 * - El anillo crece sobre elementos interactivos y se oculta al salir de la ventana.
 * - Color por ruta: `/art` coral, `/tech` cyan, resto blanco.
 *
 * Añade la clase `has-custom-cursor` a `<html>` solo mientras está activo.
 *
 * @example
 * <CustomCursor /> // solo puntero fino y sin reduced motion
 */
export function CustomCursor() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const color = TONE_COLOR[toneFor(pathname)];

  useEffect(() => {
    const fine = window.matchMedia(FINE_POINTER);
    const reduce = window.matchMedia(REDUCED_MOTION);
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("has-custom-cursor");

    let x = -100;
    let y = -100;
    let ringX = -100;
    let ringY = -100;
    let scale = 1;
    let targetScale = 1;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      dot.style.opacity = ring.style.opacity = "1";
      const target = event.target as Element | null;
      targetScale = target?.closest(INTERACTIVE) ? 1.8 : 1;
    };
    const onLeave = () => {
      dot.style.opacity = ring.style.opacity = "0";
    };

    const tick = () => {
      ringX += (x - ringX) * 0.18;
      ringY += (y - ringY) * 0.18;
      scale += (targetScale - scale) * 0.18;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        data-testid="cursor-dot"
        className="pointer-events-none fixed left-0 top-0 z-[100] size-2 rounded-full opacity-0 transition-colors duration-300"
        style={{ backgroundColor: color }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        data-testid="cursor-ring"
        className="pointer-events-none fixed left-0 top-0 z-[100] size-9 rounded-full border opacity-0 transition-[border-color,opacity] duration-300"
        style={{ borderColor: color }}
      />
    </>
  );
}
