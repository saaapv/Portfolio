import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes, Ref } from "react";

import { cn } from "@/lib/utils";

const cardVariants = cva(
  [
    "relative rounded-2xl border border-border bg-surface p-6 backdrop-blur-sm",
    "transition-[transform,box-shadow,border-color] duration-300",
  ],
  {
    variants: {
      /** Color del glow al hacer hover. */
      accent: {
        none: "hover:shadow-[0_8px_40px_-12px_rgba(255,255,255,0.15)]",
        engineer:
          "hover:border-accent-engineer/40 hover:shadow-[0_8px_40px_-12px_var(--accent-engineer)]",
        artist:
          "hover:border-accent-artist/40 hover:shadow-[0_8px_40px_-12px_var(--accent-artist)]",
        /** Glow dual: cyan a la izquierda, coral a la derecha. */
        dual: "hover:border-white/20 hover:shadow-[-14px_8px_40px_-16px_var(--accent-engineer),14px_8px_40px_-16px_var(--accent-artist)]",
      },
      /** Si es true, se eleva al hacer hover (tarjetas clicables o destacadas). */
      interactive: {
        true: "motion-safe:hover:-translate-y-1",
        false: "",
      },
    },
    defaultVariants: { accent: "none", interactive: true },
  },
);

/** Props de {@link Card}. */
export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  ref?: Ref<HTMLDivElement>;
}

/**
 * Contenedor con borde sutil, superficie translúcida y elevación + glow en hover.
 *
 * @param accent - `"engineer"` (cyan), `"artist"` (coral), `"dual"` (ambos) o `"none"`.
 * @param interactive - Desactívalo (`false`) para tarjetas que no deben elevarse.
 *
 * @example
 * <Card accent="engineer" interactive className="p-6">…</Card>
 */
export function Card({
  className,
  accent,
  interactive,
  ref,
  ...props
}: CardProps) {
  return (
    <div
      ref={ref}
      className={cn(cardVariants({ accent, interactive }), className)}
      {...props}
    />
  );
}
