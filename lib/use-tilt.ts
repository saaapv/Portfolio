"use client";

import { useMotionValue, useSpring, useTransform, type MotionStyle } from "framer-motion";
import { useState, type PointerEvent } from "react";

import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/** Resultado de {@link useTilt}. */
export interface TiltBindings {
  /** Estilo para el `motion.*` que se inclina (rotateX/rotateY + perspectiva). */
  style: MotionStyle;
  onPointerMove: (event: PointerEvent<HTMLElement>) => void;
  onPointerLeave: () => void;
}

/**
 * Inclinación 3D sutil siguiendo el cursor (Framer Motion `useMotionValue`).
 *
 * - Solo `transform` (rotateX/rotateY) con resortes: se mantiene a 60fps.
 * - Solo con ratón (`pointerType === "mouse"`): en táctil no hay hover.
 * - Desactivado con `prefers-reduced-motion`.
 * - `will-change: transform` únicamente mientras el cursor está encima.
 *
 * @param maxDeg - Inclinación máxima en grados (por defecto 5).
 */
export function useTilt(maxDeg = 5): TiltBindings {
  const reduce = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [active, setActive] = useState(false);
  const spring = { stiffness: 200, damping: 20, mass: 0.4 };
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxDeg, maxDeg]), spring);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxDeg, -maxDeg]), spring);

  if (reduce) return { style: {}, onPointerMove: () => {}, onPointerLeave: () => {} };

  return {
    style: {
      rotateX,
      rotateY,
      transformPerspective: 900,
      willChange: active ? "transform" : "auto",
    },
    onPointerMove: (event) => {
      if (event.pointerType !== "mouse") return;
      const rect = event.currentTarget.getBoundingClientRect();
      x.set((event.clientX - rect.left) / rect.width - 0.5);
      y.set((event.clientY - rect.top) / rect.height - 0.5);
      if (!active) setActive(true);
    },
    onPointerLeave: () => {
      x.set(0);
      y.set(0);
      setActive(false);
    },
  };
}
