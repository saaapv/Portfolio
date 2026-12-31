import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium tracking-wide whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border border-border bg-surface text-fg-secondary",
        engineer:
          "border border-accent-engineer/30 bg-accent-engineer/10 text-accent-engineer",
        artist:
          "border border-accent-artist/30 bg-accent-artist/10 text-accent-artist",
        outline: "border border-white/20 text-fg-primary",
      },
      /** Color de acento al pasar el cursor (p. ej. badges de stack). */
      hoverAccent: {
        engineer:
          "transition-colors hover:border-accent-engineer/40 hover:bg-accent-engineer/10 hover:text-accent-engineer",
        artist:
          "transition-colors hover:border-accent-artist/40 hover:bg-accent-artist/10 hover:text-accent-artist",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

/** Props de {@link Badge}. */
export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

/**
 * Etiqueta compacta (tecnologías, categorías, estados).
 *
 * @param variant - `default`, `engineer` (cyan), `artist` (coral) u `outline`.
 * @param hoverAccent - `engineer` o `artist`: el badge toma ese color al hover.
 *
 * @example
 * <Badge variant="engineer">React</Badge>
 */
export function Badge({ className, variant, hoverAccent, ...props }: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant, hoverAccent }), className)}
      {...props}
    />
  );
}
