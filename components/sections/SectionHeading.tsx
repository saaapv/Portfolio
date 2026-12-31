import { cn } from "@/lib/utils";

/** Props de {@link SectionHeading}. */
export interface SectionHeadingProps {
  id: string;
  title: string;
  subtitle?: string;
  /** Familia del título; `artist` usa Fraunces cursiva. */
  tone?: "neutral" | "artist";
  className?: string;
}

/** Encabezado `<h2>` + subtítulo de una sección interna (mismo estilo que la home).
 *
 * @example
 * <SectionHeading id="skills-title" title="Habilidades" subtitle="Herramientas que uso" />
 */
export function SectionHeading({ id, title, subtitle, tone = "neutral", className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 max-w-2xl", className)}>
      <h2
        id={id}
        className={cn(
          "text-3xl font-bold tracking-tight sm:text-5xl",
          tone === "artist" ? "font-accent italic" : "font-display",
        )}
      >
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-lg text-fg-secondary">{subtitle}</p>}
    </div>
  );
}
