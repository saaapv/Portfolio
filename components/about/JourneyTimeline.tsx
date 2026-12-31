"use client";

import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

import { Card } from "@/components/ui/Card";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/** Un paso ya traducido. */
export interface JourneyStep {
  id: string;
  /** Color del punto y de la tarjeta: `engineer`, `artist` o `both` (gradiente dual). */
  tone: "engineer" | "artist" | "both";
  title: string;
  text: string;
}

const COLOR = {
  engineer: "bg-accent-engineer",
  artist: "bg-accent-artist",
  both: "bg-grad-dual",
} as const;

function Step({
  step,
  index,
  total,
  progress,
}: {
  step: JourneyStep;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const at = index / (total - 1);
  const lit = useTransform(progress, [Math.max(at - 0.08, 0), at + 0.0001], [0, 1]);

  return (
    <li className="relative pl-10 md:pl-0 md:pt-12">
      <span
        aria-hidden="true"
        className="absolute left-0 top-7 flex size-6 items-center justify-center rounded-full border-2 border-border bg-bg-base md:left-0 md:top-0"
      >
        <m.span style={{ opacity: lit, scale: lit }} className={cn("size-3 rounded-full", COLOR[step.tone])} />
      </span>
      <Card accent={step.tone === "both" ? "dual" : step.tone} interactive={false} className="h-full p-6">
        <h3 className="font-display text-xl font-semibold tracking-tight">{step.title}</h3>
        <p className="mt-2 text-fg-secondary">{step.text}</p>
      </Card>
    </li>
  );
}

/**
 * Timeline "Engineer → Artist → Engineer + Artist". En desktop es horizontal y
 * el conector se dibuja de izquierda a derecha con el scroll (`scaleX`); en
 * mobile es vertical (`scaleY`). Con `prefers-reduced-motion` aparece completo.
 *
 * @param props.steps - Pasos ya traducidos (`engineer`, `artist`, `both`).
 *
 * @example
 * <JourneyTimeline steps={[{ id: "engineer", title: "Ingeniería", text: "…" }]} />
 */
export function JourneyTimeline({ steps }: { steps: readonly JourneyStep[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));

  return (
    <div className="relative">
      {/* Conector horizontal (desktop) */}
      <div aria-hidden="true" className="absolute left-3 right-3 top-3 hidden h-0.5 bg-border md:block">
        <m.div
          data-testid="journey-line-x"
          style={{ scaleX: progress }}
          className="h-full origin-left bg-grad-dual"
        />
      </div>
      {/* Conector vertical (mobile) */}
      <div aria-hidden="true" className="absolute bottom-6 left-[11px] top-7 w-0.5 bg-border md:hidden">
        <m.div
          data-testid="journey-line-y"
          style={{ scaleY: progress }}
          className="h-full origin-top bg-grad-dual"
        />
      </div>
      <ol ref={ref} className="grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <Step key={step.id} step={step} index={index} total={steps.length} progress={progress} />
        ))}
      </ol>
    </div>
  );
}
