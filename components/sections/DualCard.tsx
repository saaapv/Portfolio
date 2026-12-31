import type { ReactNode, Ref } from "react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

/** Props de {@link DualCard}. */
export interface DualCardProps {
  /** Línea que representa: define color, tipografía y posición inicial. */
  tone: "engineer" | "artist";
  icon: ReactNode;
  label: string;
  description: string;
  tags: readonly string[];
  /** Ref al elemento raíz (lo anima GSAP en `useDualScroll`). */
  ref?: Ref<HTMLDivElement>;
}

/**
 * Tarjeta de una de las dos identidades. Ingeniero: mono + cyan, alineada a la
 * izquierda. Artista: serif itálica + coral, alineada a la derecha.
 *
 * Layout: ambas comparten la misma celda de grid (se pueden fusionar) y se
 * separan a los extremos; con `prefers-reduced-motion` pasan a un layout
 * estático de dos columnas (una en mobile).
 *
 * @example
 * <DualCard tone="engineer" icon={<Code2 />} label="Ingeniería" description="…" tags={["React", "Kali"]} />
 */
export function DualCard({
  tone,
  icon,
  label,
  description,
  tags,
  ref,
}: DualCardProps) {
  const engineer = tone === "engineer";

  return (
    <Card
      ref={ref}
      accent={tone}
      interactive={false}
      className={cn(
        "col-start-1 row-start-1 w-full p-4 sm:p-8 md:w-[44%] md:self-center",
        "motion-reduce:col-auto motion-reduce:row-auto motion-reduce:w-full motion-reduce:self-auto",
        engineer
          ? "self-start justify-self-start motion-reduce:justify-self-auto"
          : "self-end justify-self-end motion-reduce:justify-self-auto",
      )}
    >
      {/* Mobile: icono y título en una fila (ahorra altura); desde sm, apilados. */}
      <div className="flex items-center gap-3 sm:block">
        <div
          className={cn(
            "inline-flex size-10 shrink-0 items-center justify-center rounded-xl border sm:mb-4 sm:size-12 [&_svg]:size-5 sm:[&_svg]:size-6",
            engineer
              ? "border-accent-engineer/30 bg-accent-engineer/10 text-accent-engineer"
              : "border-accent-artist/30 bg-accent-artist/10 text-accent-artist",
          )}
        >
          {icon}
        </div>
        <h2
          className={cn(
            "text-2xl font-bold sm:text-4xl",
            engineer
              ? "font-mono uppercase tracking-tight text-accent-engineer"
              : "font-accent italic text-accent-artist",
          )}
        >
          {label}
        </h2>
      </div>
      <p className="mt-3 text-sm text-fg-secondary sm:mt-2 sm:text-base">{description}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
        {tags.map((tag) => (
          <li key={tag}>
            <Badge variant={tone}>{tag}</Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}
