import { cva, type VariantProps } from "class-variance-authority";
import type { ElementType, HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const containerVariants = cva(
  "mx-auto w-full px-5 sm:px-6 lg:px-8 xl:px-10",
  {
    variants: {
      /** `default` = 1280px · `narrow` = 768px (lectura) · `wide` = sin tope. */
      size: {
        default: "max-w-7xl",
        narrow: "max-w-3xl",
        wide: "max-w-none",
      },
    },
    defaultVariants: { size: "default" },
  },
);

/** Props de {@link Container}. */
export interface ContainerProps
  extends HTMLAttributes<HTMLElement>,
    VariantProps<typeof containerVariants> {
  /** Elemento HTML a renderizar. Por defecto `div`. */
  as?: ElementType;
}

/**
 * Contenedor centrado con ancho máximo y padding lateral responsive
 * (20px en 375px → 40px en ≥1280px).
 *
 * @example
 * <Container as="main" size="narrow">…</Container>
 */
export function Container({
  as: Component = "div",
  className,
  size,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(containerVariants({ size }), className)}
      {...props}
    />
  );
}
