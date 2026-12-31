"use client";

import { m, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useId, useRef } from "react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { MilestoneTone } from "@/content/data/experience";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/** Etapa ya traducida para {@link ExperienceFull}. */
export interface ExperienceFullEntry {
  id: string;
  tone: MilestoneTone;
  company: string;
  role: string;
  kindLabel: string;
  /** Periodo ya formateado (vacío si no hay fechas). */
  period?: string;
  bullets: readonly string[];
  skills: readonly string[];
}

const DOT: Record<MilestoneTone, string> = {
  engineer: "bg-accent-engineer",
  artist: "bg-accent-artist",
  neutral: "bg-fg-primary",
};
const BADGE = { engineer: "engineer", artist: "artist", neutral: "default" } as const;
const CARD = { engineer: "engineer", artist: "artist", neutral: "none" } as const;

function Entry({
  entry,
  index,
  threshold,
  progress,
  skillsLabel,
}: {
  entry: ExperienceFullEntry;
  index: number;
  threshold: number;
  progress: MotionValue<number>;
  skillsLabel: string;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduce = usePrefersReducedMotion();
  const lit = useTransform(progress, [threshold - 0.06, threshold], [0, 1]);
  const fromLeft = index % 2 === 0;
  const shown = reduce || inView;

  return (
    <li
      ref={ref}
      className={cn(
        "relative pl-12 md:w-1/2 md:pl-0",
        fromLeft ? "md:pr-12" : "md:ml-auto md:pl-12",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-[9px] top-8 flex size-4 items-center justify-center rounded-full border-2 border-border bg-bg-base md:left-auto",
          fromLeft ? "md:-right-2" : "md:-left-2",
        )}
      >
        <m.span style={{ opacity: lit, scale: lit }} className={cn("size-2 rounded-full", DOT[entry.tone])} />
      </span>
      <m.div
        initial={false}
        animate={{ opacity: shown ? 1 : 0, x: shown ? 0 : fromLeft ? -32 : 32 }}
        transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Card accent={CARD[entry.tone]} interactive={false} className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={BADGE[entry.tone]}>{entry.company}</Badge>
            <span className="font-mono text-xs text-fg-secondary">{entry.kindLabel}</span>
            {entry.period && (
              <span className="ml-auto font-mono text-xs text-fg-secondary">{entry.period}</span>
            )}
          </div>
          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">{entry.role}</h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-fg-secondary marker:text-fg-secondary">
            {entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
          <ul aria-label={skillsLabel} className="mt-4 flex flex-wrap gap-1.5">
            {entry.skills.map((skill) => <li key={skill}><Badge variant="outline">{skill}</Badge></li>)}
          </ul>
        </Card>
      </m.div>
    </li>
  );
}

/**
 * Timeline vertical completo: línea SVG que se dibuja con el scroll
 * (`pathLength` ligado a `useScroll`) y tarjetas que entran alternando
 * izquierda/derecha en desktop (una sola columna en mobile). Con
 * `prefers-reduced-motion` la línea sale completa y las tarjetas sin animar.
 *
 * @param props.entries - Etapas ya traducidas (ver `ExperienceFullEntry`).
 * @param props.skillsLabel - Texto del encabezado de habilidades.
 *
 * @example
 * <ExperienceFull skillsLabel="Habilidades" entries={[{
 *   id: "zaos", tone: "engineer", company: "ZAOS", role: "Desarrollador",
 *   kindLabel: "Trabajo", period: "2023 – Presente", bullets: ["…"], skills: ["Shopify"],
 * }]} />
 */
export function ExperienceFull({
  entries,
  skillsLabel,
}: {
  entries: readonly ExperienceFullEntry[];
  skillsLabel: string;
}) {
  const gradientId = useId();
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 55%"] });
  const progress = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));

  return (
    <div className="relative">
      <svg
        aria-hidden="true"
        viewBox="0 0 16 100"
        preserveAspectRatio="none"
        className="absolute left-[9px] top-2 h-[calc(100%-1rem)] w-4 overflow-visible md:left-1/2 md:-translate-x-1/2"
      >
        <defs>
          <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
            <stop offset="0" stopColor="var(--accent-engineer)" />
            <stop offset="1" stopColor="var(--accent-artist)" />
          </linearGradient>
        </defs>
        <path d="M8 0V100" stroke="var(--border)" strokeWidth="2" fill="none" />
        <m.path
          data-testid="experience-line"
          d="M8 0V100"
          stroke={`url(#${gradientId})`}
          strokeWidth="2"
          fill="none"
          style={{ pathLength: progress }}
        />
      </svg>
      <ol ref={listRef} className="space-y-10">
        {entries.map((entry, index) => (
          <Entry
            key={entry.id}
            entry={entry}
            index={index}
            threshold={(index + 0.5) / entries.length}
            progress={progress}
            skillsLabel={skillsLabel}
          />
        ))}
      </ol>
    </div>
  );
}
