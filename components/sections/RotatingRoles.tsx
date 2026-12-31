"use client";

import { AnimatePresence, m } from "framer-motion";
import { usePageReady } from "@/lib/page-ready";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

/** Props de {@link RotatingRoles}. */
export interface RotatingRolesProps {
  /** Roles ya traducidos, en orden de aparición. */
  roles: readonly string[];
  /** Nombre accesible del bloque (p. ej. "Perfiles"). */
  label: string;
  /** Milisegundos entre cambios. Por defecto 3000. */
  intervalMs?: number;
  /**
   * Espera (ms) tras la entrada de la página antes de mostrar el primer rol:
   * el título (SplitText) termina primero y los roles entran a continuación.
   */
  startDelayMs?: number;
  className?: string;
}

/**
 * Subtítulo rotativo con flip vertical (AnimatePresence).
 *
 * Accesibilidad: lectores de pantalla reciben la lista completa en un
 * `sr-only` y la parte animada es `aria-hidden`, así no se anuncia cada
 * cambio. Arranca cuando termina la entrada del título (`startDelayMs`) y se pausa con hover o foco (WCAG 2.2.2). Con
 * `prefers-reduced-motion` no rota: muestra el primer rol.
 *
 * @example
 * <RotatingRoles label="Roles" roles={["Ingeniero", "Editor", "Tatuador"]} intervalMs={3000} />
 */
export function RotatingRoles({
  roles,
  label,
  intervalMs = 3000,
  startDelayMs = 0,
  className,
}: RotatingRolesProps) {
  const reduceMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const pageReady = usePageReady();
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    if (!pageReady) return;
    const id = setTimeout(() => setStarted(true), startDelayMs);
    return () => clearTimeout(id);
  }, [reduceMotion, pageReady, startDelayMs]);

  useEffect(() => {
    if (reduceMotion || !started || paused || roles.length < 2) return;
    const id = setInterval(
      () => setIndex((current) => (current + 1) % roles.length),
      intervalMs,
    );
    return () => clearInterval(id);
  }, [reduceMotion, started, paused, roles.length, intervalMs]);

  return (
    <div
      className={cn("relative h-10 sm:h-12", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <p className="sr-only">
        {label}: {roles.join(", ")}
      </p>
      <div aria-hidden="true" className="[perspective:700px]">
        <AnimatePresence mode="wait" initial>
          {(started || reduceMotion) && (
          <m.span
            key={index}
            data-testid="role"
            className="absolute left-0 top-0 inline-block w-fit whitespace-nowrap bg-grad-dual bg-clip-text font-display text-2xl font-semibold text-transparent sm:text-4xl [transform-origin:50%_50%]"
            initial={reduceMotion ? false : { rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { rotateX: 90, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {roles[index]}
          </m.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
