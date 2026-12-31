"use client";

import { m, useInView } from "framer-motion";
import { useRef, type CSSProperties } from "react";

import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/** Paso ya traducido. */
export interface ProcessStep {
  id: string;
  title: string;
  text: string;
}

/**
 * Proceso creativo en pasos numerados que entran en cascada al hacer scroll;
 * un trazo coral conecta los pasos (se dibuja con la entrada). Con reduced
 * motion todo aparece de inmediato.
 *
 * @param props.steps - Pasos ya traducidos, en orden.
 *
 * @example
 * <ProcessSteps steps={[{ id: "idea", title: "Idea", text: "…" }, { id: "edit", title: "Edición", text: "…" }]} />
 */
export function ProcessSteps({ steps }: { steps: readonly ProcessStep[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduce = usePrefersReducedMotion();
  const shown = reduce || inView;

  return (
    <ol
      ref={ref}
      style={{ "--steps": Math.max(1, Math.min(steps.length, 6)) } as CSSProperties}
      className="relative grid gap-8 md:[grid-template-columns:repeat(var(--steps),minmax(0,1fr))]"
    >
      <m.span
        aria-hidden="true"
        initial={false}
        animate={{ scaleX: shown ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 1.2, ease: "easeInOut" }}
        className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-gradient-to-r from-accent-artist to-accent-artist-2 md:block"
      />
      {steps.map((step, i) => (
        <m.li
          key={step.id}
          initial={false}
          animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 24 }}
          transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.2 + i * 0.25 }}
          className="relative"
        >
          <span className="relative flex size-12 items-center justify-center rounded-full border border-accent-artist/50 bg-bg-base font-accent text-xl italic text-accent-artist">
            {i + 1}
          </span>
          <h3 className="mt-4 font-accent text-2xl italic">{step.title}</h3>
          <p className="mt-2 text-fg-secondary">{step.text}</p>
        </m.li>
      ))}
    </ol>
  );
}
