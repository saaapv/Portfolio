"use client";

import { ArrowUpRight, Code2, Layers, Palette } from "lucide-react";
import { m } from "framer-motion";
import Image from "next/image";
import { useRef, useState, type ComponentType } from "react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { ProjectCategory } from "@/content/data/projects";
import { getSkillAccent } from "@/content/data/skills";
import { useTilt } from "@/lib/use-tilt";
import { Link, useRouter } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const CATEGORY_STYLE: Record<
  ProjectCategory,
  {
    icon: ComponentType<{ className?: string }>;
    card: "engineer" | "artist" | "dual";
    badge: "engineer" | "artist" | "outline";
    preview: string;
  }
> = {
  dev: {
    icon: Code2,
    card: "engineer",
    badge: "engineer",
    preview: "from-accent-engineer/35 via-accent-engineer-2/20 to-bg-elevated",
  },
  art: {
    icon: Palette,
    card: "artist",
    badge: "artist",
    preview: "from-accent-artist/35 via-accent-artist-2/20 to-bg-elevated",
  },
  mixed: {
    icon: Layers,
    card: "dual",
    badge: "outline",
    preview: "from-accent-engineer/30 via-accent-artist-2/20 to-accent-artist/30",
  },
};

/** Acento del hover de un badge cuya tecnología no pertenece a una línea concreta. */
const FALLBACK_ACCENT = { dev: "engineer", art: "artist", mixed: "engineer" } as const;

/** Props de {@link ProjectCard}. Los textos llegan ya traducidos. */
export interface ProjectCardProps {
  slug: string;
  category: ProjectCategory;
  categoryLabel: string;
  title: string;
  summary: string;
  /** Tecnologías visibles (el servidor ya recortó a `MAX_STACK_BADGES`). */
  stack: readonly string[];
  /** Texto "N más" ya formateado; solo si el stack fue recortado. */
  moreLabel?: string;
  /** Texto accesible/visible del enlace al detalle. */
  viewLabel: string;
  image?: string;
  video?: string;
  /** Carga la imagen con prioridad (solo para la primera tarjeta visible sin scroll: mejora el LCP). */
  priority?: boolean;
}

/**
 * Tarjeta de proyecto: preview (imagen, video o placeholder con gradiente),
 * categoría, título, resumen, stack y enlace a `/projects/[slug]`.
 *
 * - Hover o foco con teclado → reproduce el video (mudo, en bucle) si existe;
 *   al salir se pausa y se reinicia. No se reproduce con `prefers-reduced-motion`.
 * - Toda la tarjeta es clicable (enlace del título con `after:inset-0`).
 * - Tilt 3D sutil con el ratón (`useTilt`, solo transform; sin reduced motion).
 * - Badges de stack: hover → acento de su línea (cyan ingeniería, coral arte).
 * - Glow según categoría; `mixed` usa el glow dual cyan→coral.
 *
 * @example
 * <ProjectCard slug="wifi-audit" category="dev" categoryLabel="Dev" title="Auditoría WiFi"
 *   summary="…" stack={["Kali Linux"]} viewLabel="Ver proyecto" image="/images/projects/placeholder-1.webp" />
 */
export function ProjectCard({
  slug,
  category,
  categoryLabel,
  title,
  summary,
  stack,
  moreLabel,
  viewLabel,
  image,
  video,
  priority,
}: ProjectCardProps) {
  const style = CATEGORY_STYLE[category];
  const Icon = style.icon;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const tilt = useTilt(5);
  const router = useRouter();

  const play = () => {
    const el = videoRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };
  const stop = () => {
    const el = videoRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
    setPlaying(false);
  };

  return (
    <m.div
      style={tilt.style}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className="h-full"
    >
    <Card
      accent={style.card}
      onPointerEnter={play}
      onPointerLeave={stop}
      onFocus={play}
      onBlur={stop}
      className="group flex h-full flex-col gap-4 p-4 sm:p-5"
    >
      <div
        className={cn(
          "relative aspect-video overflow-hidden rounded-xl border border-border bg-gradient-to-br",
          style.preview,
        )}
      >
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            preload={priority}
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 90vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <Icon
            aria-hidden="true"
            className="absolute inset-0 m-auto size-12 text-white/40"
          />
        )}
        {video && (
          <video
            ref={videoRef}
            src={video}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-300",
              playing ? "opacity-100" : "opacity-0",
            )}
          />
        )}
        <Badge variant={style.badge} className="absolute left-3 top-3 bg-bg-base">
          {categoryLabel}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <h3 className="font-display text-xl font-semibold tracking-tight">
          <Link
            href={`/projects/${slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {title}
            <span className="sr-only"> — {viewLabel}</span>
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-fg-secondary">{summary}</p>
      </div>

      <div className="flex items-end justify-between gap-3">
        {/* Los badges (z-10) quedan sobre el enlace que cubre la tarjeta para recibir el hover; su clic (solo ratón) sigue yendo al proyecto. */}
        <ul className="flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <li
              key={tech}
              className="relative z-10 cursor-pointer"
              onClick={() => router.push(`/projects/${slug}`)}
            >
              <Badge hoverAccent={getSkillAccent(tech) ?? FALLBACK_ACCENT[category]}>{tech}</Badge>
            </li>
          ))}
          {moreLabel && (
            <li>
              <Badge variant="outline">{moreLabel}</Badge>
            </li>
          )}
        </ul>
        <ArrowUpRight
          aria-hidden="true"
          className="size-5 shrink-0 text-fg-secondary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg-primary"
        />
      </div>
    </Card>
    </m.div>
  );
}
