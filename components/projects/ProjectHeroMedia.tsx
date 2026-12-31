import Image from "next/image";
import { Code2, Layers, Palette } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { ProjectVideoLauncher } from "@/components/projects/ProjectVideos";
import { ShowreelPlayer } from "@/components/sections/ShowreelPlayer";
import type { Project } from "@/content/data/projects";
import { cn } from "@/lib/utils";

const ICON = { dev: Code2, art: Palette, mixed: Layers } as const;
const BG = {
  dev: "from-accent-engineer/35 via-accent-engineer-2/20 to-bg-elevated",
  art: "from-accent-artist/35 via-accent-artist-2/20 to-bg-elevated",
  mixed: "from-accent-engineer/30 via-accent-artist-2/20 to-accent-artist/30",
} as const;

/**
 * Media principal del proyecto: videos de Vimeo (portada con play que abre el
 * primero en una ventana) o video mp4 (lanzador + modal) si existen; si no, imagen; si no, gradiente con icono. 16:9 fijo
 * para evitar layout shift.
 *
 * @param props.project - Proyecto de `content/data/projects.ts`.
 * @param props.title - Título ya traducido (alt/aria).
 *
 * @example
 * <ProjectHeroMedia project={project} title={pick(locale, project.title, project.title_en)} />
 */
export function ProjectHeroMedia({ project, title }: { project: Project; title: string }) {
  const t = useTranslations("projects.detail");
  const locale = useLocale();
  const Icon = ICON[project.category];

  return (
    <div
      className={cn(
        "relative aspect-video overflow-hidden rounded-2xl border border-border bg-gradient-to-br",
        BG[project.category],
      )}
    >
      {project.videos && project.videos.length > 0 ? (
        <ProjectVideoLauncher videos={project.videos} cover={project.media.cover} locale={locale} />
      ) : project.media.video ? (
        <ShowreelPlayer src={project.media.video} poster={project.media.cover} title={title} />
      ) : project.media.cover ? (
        <Image
          src={project.media.cover}
          alt={t("mediaAlt", { title })}
          fill
          preload
          sizes="(min-width: 1280px) 1200px, 94vw"
          className="object-cover"
        />
      ) : (
        <Icon aria-hidden="true" className="absolute inset-0 m-auto size-16 text-white/40" />
      )}
    </div>
  );
}
