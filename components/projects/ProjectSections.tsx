import { ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { ImageGallery, type GalleryItem } from "@/components/media/ImageGallery";
import { projectThemes } from "@/components/projects/projectTheme";
import { ProjectVideos } from "@/components/projects/ProjectVideos";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { Project } from "@/content/data/projects";
import { withVimeoPosters } from "@/lib/vimeo-poster";
import type { Locale } from "@/lib/i18n";
import { pick } from "@/lib/localized";
import { getImageSizeOr } from "@/lib/media";
import { cn } from "@/lib/utils";

/** Reto · Solución · Resultado, Stack, Galería y Enlaces de un proyecto.
 *
 * @param props.project - Proyecto de `content/data/projects.ts`.
 * @param props.locale - Locale activo.
 *
 * @example
 * <ProjectSections project={project} locale={locale} /> // Reto · Solución · Resultado
 */
export async function ProjectSections({ project, locale }: { project: Project; locale: Locale }) {
  const [t, art] = await Promise.all([
    getTranslations({ locale, namespace: "projects" }),
    getTranslations({ locale, namespace: "art.lightbox" }),
  ]);
  const theme = projectThemes[project.category];
  const title = pick(locale, project.title, project.title_en);
  const gallery = project.media.gallery;

  const items: GalleryItem[] = gallery.map((src, i) => ({
    id: `${project.slug}-${i}`,
    src,
    // Tamaño real del archivo (JPEG, PNG, WebP…): la galería respeta cualquier proporción.
    ...getImageSizeOr(src),
    alt: t("detail.galleryAlt", { title, n: i + 1, total: gallery.length }),
    openLabel: t("detail.galleryAlt", { title, n: i + 1, total: gallery.length }),
    title,
  }));

  const h2 = cn("text-2xl font-bold tracking-tight sm:text-3xl", theme.heading);
  const visibleBlocks = (["challenge", "solution", "result"] as const)
    .map((key) => ({ key, text: pick(locale, project[`${key}_es`] ?? "", project[`${key}_en`] ?? "").trim() }))
    .filter((block) => block.text !== "");
  const videos = await withVimeoPosters(project.videos ?? []);

  return (
    <div className="space-y-16">
      {visibleBlocks.length > 0 && (
        <section aria-labelledby="blocks-title" className="grid gap-6 md:grid-cols-3">
          <h2 id="blocks-title" className="sr-only">{title}</h2>
          {visibleBlocks.map(({ key, text }) => (
            <Card key={key} interactive={false} className={cn("p-6", theme.accentBorder)}>
              <h3 className={cn("text-xl font-semibold", theme.heading, theme.accentText)}>
                {t(`detail.sections.${key}`)}
              </h3>
              <p className="mt-3 leading-relaxed text-fg-secondary">{text}</p>
            </Card>
          ))}
        </section>
      )}

      {videos.length > 0 && (
        <section aria-labelledby="videos-title">
          <h2 id="videos-title" className={cn(h2, "mb-6")}>{t("detail.sections.videos")}</h2>
          <ProjectVideos videos={videos} locale={locale} />
        </section>
      )}

      <section aria-labelledby="stack-title">
        <h2 id="stack-title" className={h2}>{t("detail.sections.stack")}</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech}><Badge variant={theme.badge} className="px-3 py-1 text-sm">{tech}</Badge></li>
          ))}
        </ul>
      </section>

      {items.length > 0 && (
        <section aria-labelledby="gallery-title">
          <h2 id="gallery-title" className={cn(h2, "mb-6")}>{t("detail.sections.gallery")}</h2>
          <ImageGallery
            items={items}
            accent={theme.gallery}
            labels={{ close: art("close"), next: art("next"), previous: art("previous"), label: art("label") }}
          />
        </section>
      )}

      {(project.links?.demo || project.links?.repo) && (
      <section aria-labelledby="links-title">
        <h2 id="links-title" className={h2}>{t("detail.sections.links")}</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {project.links?.demo && (
            <Button asChild>
              <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                {t("detail.demo")} <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            </Button>
          )}
          {project.links?.repo && (
            <Button asChild variant="outline">
              <a href={project.links.repo} target="_blank" rel="noopener noreferrer">
                {t("detail.repo")} <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            </Button>
          )}
        </div>
      </section>
      )}
    </div>
  );
}
