"use client";

import { m, useInView, type Variants } from "framer-motion";
import { usePageReady } from "@/lib/page-ready";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { useRef, type ElementType } from "react";

import { cn } from "@/lib/utils";

/** Props de {@link SplitText}. */
export interface SplitTextProps {
  /** Texto a animar (debe venir de i18n, nunca hardcodeado). */
  text: string;
  /** Etiqueta contenedora. Por defecto `span`. */
  as?: ElementType;
  /** `id` de la etiqueta contenedora (p. ej. para `aria-labelledby`). */
  id?: string;
  /** Divide por palabras o por caracteres. */
  by?: "words" | "chars";
  /** Segundos entre unidades. Por defecto 0.08 (palabras) / 0.03 (caracteres). */
  stagger?: number;
  /** Retraso inicial en segundos. */
  delay?: number;
  /** Duración de cada unidad en segundos. */
  duration?: number;
  /** Anima solo la primera vez que entra al viewport. */
  once?: boolean;
  className?: string;
}

/**
 * Anima un texto (solo opacity + transform) por palabras o caracteres con stagger (Framer Motion).
 *
 * Accesible: el texto completo se expone a lectores de pantalla en un
 * `sr-only` y las partes animadas son `aria-hidden`. Con
 * `prefers-reduced-motion` se muestra el texto sin animar.
 *
 * @example
 * <SplitText as="h1" text={t("title")} by="words" />
 */
export function SplitText({
  text,
  as: Tag = "span",
  id,
  by = "words",
  stagger,
  delay = 0,
  duration = 0.6,
  once = true,
  className,
}: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once, amount: 0.4 });
  const reduceMotion = usePrefersReducedMotion();
  const pageReady = usePageReady();

  if (reduceMotion) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    );
  }

  const step = stagger ?? (by === "chars" ? 0.03 : 0.08);

  /** Cada unidad calcula su retraso según su índice global (`custom`). */
  const unit: Variants = {
    hidden: { opacity: 0, y: "0.5em", willChange: "transform, opacity" },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transitionEnd: { willChange: "auto" },
      transition: {
        duration,
        delay: delay + index * step,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const words = text.split(" ").filter(Boolean);
  let counter = 0;

  const renderUnit = (content: string) => (
    <m.span
      key={counter}
      custom={counter++}
      variants={unit}
      className="inline-block"
    >
      {content}
    </m.span>
  );

  return (
    <Tag id={id} className={cn(className)}>
      <span className="sr-only">{text}</span>
      <m.span
        ref={ref}
        aria-hidden="true"
        initial="hidden"
        animate={inView && pageReady ? "visible" : "hidden"}
        className="inline"
      >
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block whitespace-nowrap">
            {by === "words"
              ? renderUnit(word)
              : Array.from(word).map((char) => renderUnit(char))}
            {wordIndex < words.length - 1 ? " " : null}
          </span>
        ))}
      </m.span>
    </Tag>
  );
}
