"use client";

import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { useId, useRef } from "react";

import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { MilestoneTone } from "@/content/data/experience";
import { cn } from "@/lib/utils";

/** Un hito ya traducido. */
export interface TimelineEntry {
  id: string;
  company: string;
  role: string;
  description: string;
  tone: MilestoneTone;
}

const DOT: Record<MilestoneTone, string> = {
  engineer: "bg-accent-engineer",
  artist: "bg-accent-artist",
  neutral: "bg-fg-primary",
};

const BADGE: Record<MilestoneTone, "engineer" | "artist" | "default"> = {
  engineer: "engineer",
  artist: "artist",
  neutral: "default",
};

/** Hito: punto que se enciende cuando la línea lo alcanza + tarjeta con reveal. */
function TimelineItem({
  entry,
  threshold,
  progress,
}: {
  entry: TimelineEntry;
  /** Progreso (0–1) de la línea a partir del cual el punto se enciende. */
  threshold: number;
  progress: MotionValue<number>;
}) {
  const lit = useTransform(progress, [threshold - 0.06, threshold], [0, 1]);

  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className="absolute -left-10 top-6 flex size-4 items-center justify-center rounded-full border-2 border-border bg-bg-base sm:-left-14"
      >
        <m.span
          style={{ opacity: lit, scale: lit }}
          className={cn("size-2 rounded-full", DOT[entry.tone])}
        />
      </span>
      <RevealOnScroll y={20}>
        <Card interactive={false} className="p-5 sm:p-6">
          <Badge variant={BADGE[entry.tone]}>{entry.company}</Badge>
          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
            {entry.role}
          </h3>
          <p className="mt-1 text-fg-secondary">{entry.description}</p>
        </Card>
      </RevealOnScroll>
    </li>
  );
}

/**
 * Lista vertical de hitos con una línea SVG que se dibuja al hacer scroll
 * (`pathLength` ligado a `useScroll`, equivale a animar `stroke-dashoffset`).
 * Con `prefers-reduced-motion` la línea se muestra completa y los puntos
 * encendidos.
 *
 * @param props.items - Hitos ya traducidos (ver `TimelineEntry`).
 *
 * @example
 * <TimelineList items={[{ id: "zaos", company: "ZAOS", role: "Desarrollador", description: "…", tone: "engineer" }]} />
 */
export function TimelineList({ items }: { items: readonly TimelineEntry[] }) {
  const gradientId = useId();
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 55%"],
  });
  const progress = useTransform(scrollYProgress, (v) => (reduceMotion ? 1 : v));

  return (
    <div className="relative pl-10 sm:pl-14">
      <svg
        aria-hidden="true"
        viewBox="0 0 16 100"
        preserveAspectRatio="none"
        className="absolute left-0 top-2 h-[calc(100%-1rem)] w-4 overflow-visible"
      >
        <defs>
          <linearGradient
            id={gradientId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="0"
            y2="100"
          >
            <stop offset="0" stopColor="var(--accent-engineer)" />
            <stop offset="1" stopColor="var(--accent-artist)" />
          </linearGradient>
        </defs>
        <path d="M8 0V100" stroke="var(--border)" strokeWidth="2" fill="none" />
        <m.path
          data-testid="timeline-line"
          d="M8 0V100"
          stroke={`url(#${gradientId})`}
          strokeWidth="2"
          fill="none"
          style={{ pathLength: progress }}
        />
      </svg>

      <ol ref={listRef} className="space-y-8">
        {items.map((entry, index) => (
          <TimelineItem
            key={entry.id}
            entry={entry}
            threshold={(index + 0.5) / items.length}
            progress={progress}
          />
        ))}
      </ol>
    </div>
  );
}
