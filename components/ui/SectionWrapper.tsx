import type { ReactNode } from "react";

import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container, type ContainerProps } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

/** Props de {@link SectionWrapper}. */
export interface SectionWrapperProps {
  /** `id` del `<section>` (ancla de navegación, p. ej. `"tech"`). */
  id?: string;
  /** `id` del heading que titula la sección → `aria-labelledby`. */
  labelledBy?: string;
  children: ReactNode;
  /** Anima la entrada con `RevealOnScroll`. */
  reveal?: boolean;
  /** Tamaño del `Container` interno. */
  size?: ContainerProps["size"];
  /**
   * Si es true (por defecto) NO envuelve en `Container`, porque el `<main>`
   * del layout ya lo aporta y duplicarlo sumaría padding. Usa `false` solo
   * para renderizar la sección fuera de ese `<main>`.
   */
  bleed?: boolean;
  className?: string;
}

/**
 * Envoltorio semántico de sección: `<section>` etiquetada, padding vertical
 * responsive, `Container` interno y reveal on scroll opcional.
 *
 * @example
 * <SectionWrapper id="tech" labelledBy="tech-title">
 *   <h2 id="tech-title">{t("title")}</h2>
 * </SectionWrapper>
 */
export function SectionWrapper({
  id,
  labelledBy,
  children,
  reveal = true,
  size,
  bleed = true,
  className,
}: SectionWrapperProps) {
  const content = reveal ? <RevealOnScroll>{children}</RevealOnScroll> : children;

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "scroll-mt-[var(--navbar-height)] py-16 sm:py-24 lg:py-32",
        className,
      )}
    >
      {bleed ? content : <Container size={size}>{content}</Container>}
    </section>
  );
}
