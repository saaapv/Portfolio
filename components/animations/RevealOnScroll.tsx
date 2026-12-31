"use client";

import { Children, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/** Props de {@link RevealOnScroll}. */
export interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  /** Clase para cada hijo envuelto cuando se usa `stagger` (p. ej. `h-full`). */
  itemClassName?: string;
  /** Retraso inicial en segundos. */
  delay?: number;
  /** Duración de cada reveal en segundos. */
  duration?: number;
  /** Desplazamiento vertical inicial en px. */
  y?: number;
  /**
   * Segundos entre hijos directos. Con valor > 0 cada hijo se envuelve y
   * aparece en cascada; con 0 se anima el bloque completo.
   */
  stagger?: number;
  /** Anima solo la primera vez que entra al viewport. */
  once?: boolean;
  /** Fracción visible (0–1) necesaria para disparar la animación. */
  amount?: number;
}

/** Variables CSS de cada elemento animado (ver `.reveal` en `globals.css`). */
const vars = (y: number, duration: number, delay: number): CSSProperties =>
  ({
    "--reveal-y": `${y}px`,
    "--reveal-duration": `${duration}s`,
    "--reveal-delay": `${delay}s`,
  }) as CSSProperties;

/**
 * Revela su contenido al entrar al viewport: fade + translateY.
 *
 * Es CSS puro (transiciones de `opacity` y `transform`, compositor) activado por
 * un IntersectionObserver: no carga framer-motion ni espera al preloader, así
 * el contenido de arriba del pliegue (LCP) aparece en cuanto hidrata. Con
 * `prefers-reduced-motion` renderiza el contenido sin animar; sin JS, el CSS de
 * `<noscript>` lo deja visible.
 *
 * @example
 * <RevealOnScroll stagger={0.1}>
 *   <Card>…</Card><Card>…</Card>
 * </RevealOnScroll>
 */
export function RevealOnScroll({
  children,
  className,
  itemClassName,
  delay = 0,
  duration = 0.7,
  y = 24,
  stagger = 0,
  once = true,
  amount = 0.2,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold: amount },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [amount, once, reduceMotion]);

  if (reduceMotion) return <div className={className}>{children}</div>;

  // Modo bloque: un solo elemento animado.
  if (stagger <= 0) {
    return (
      <div
        ref={ref}
        className={cn("reveal", inView && "is-revealed", className)}
        style={vars(y, duration, delay)}
      >
        {children}
      </div>
    );
  }

  // Modo cascada: el contenedor observa, cada hijo directo se anima con su retraso.
  return (
    <div ref={ref} className={className}>
      {Children.toArray(children).map((child, index) => (
        <div
          key={index}
          className={cn("reveal", inView && "is-revealed", itemClassName)}
          style={vars(y, duration, delay + index * stagger)}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
