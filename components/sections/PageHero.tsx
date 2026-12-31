import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Tema visual del hero: define color de acento y tipografía del título. */
export type PageHeroTone = "neutral" | "engineer" | "artist";

const TONE: Record<PageHeroTone, { eyebrow: string; title: string }> = {
  neutral: { eyebrow: "text-fg-secondary", title: "font-display" },
  engineer: { eyebrow: "text-accent-engineer font-mono", title: "font-display" },
  artist: { eyebrow: "text-accent-artist", title: "font-accent italic" },
};

/** Props de {@link PageHero}. */
export interface PageHeroProps {
  /** `id` del `<h1>` (lo usa `aria-labelledby`). */
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: PageHeroTone;
  /** Fondo decorativo (aria-hidden) absoluto detrás del texto. */
  background?: ReactNode;
  /** Contenido extra bajo el subtítulo (botones, etc.). */
  children?: ReactNode;
  /** Contenido a la derecha en desktop (foto, ilustración). */
  aside?: ReactNode;
  className?: string;
}

/**
 * Cabecera de página interna: eyebrow + `<h1>` + subtítulo, con tema por línea
 * (ingeniero: mono cyan; artista: Fraunces cursiva coral). El `<h1>` es único
 * por página.
 *
 * @example
 * <PageHero eyebrow="Portfolio" title="Proyectos" subtitle="…" tone="neutral" />
 */
export function PageHero({
  id = "page-title",
  eyebrow,
  title,
  subtitle,
  tone = "neutral",
  background,
  children,
  aside,
  className,
}: PageHeroProps) {
  const style = TONE[tone];

  return (
    <header
      className={cn(
        "relative isolate grid items-center gap-10 py-14 sm:py-20",
        aside && "lg:grid-cols-[1.2fr_0.8fr]",
        className,
      )}
    >
      {background}
      <div>
        <p className={cn("text-sm font-medium uppercase tracking-[0.2em]", style.eyebrow)}>
          {eyebrow}
        </p>
        <h1
          id={id}
          className={cn(
            "mt-4 text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl",
            style.title,
          )}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-lg text-fg-secondary sm:text-xl">{subtitle}</p>
        )}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      {aside}
    </header>
  );
}
