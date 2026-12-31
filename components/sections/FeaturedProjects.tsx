import { useTranslations } from "next-intl";

import { ProjectsBrowser } from "@/components/sections/ProjectsBrowser";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { projects } from "@/content/data/projects";

/**
 * Proyectos destacados (#featured): filtro rápido Todos · Dev · Arte · Mixto
 * (Tabs) y grid de 3 columnas en desktop, 1 en mobile.
 * Los proyectos son los marcados `featured` en `content/data/projects.ts`.
 *
 * @example
 * <FeaturedProjects /> // proyectos con `featured: true`, con pestañas Todos/Dev/Arte/Mixto
 */
export function FeaturedProjects() {
  const t = useTranslations("featured");
  const featured = projects.filter((project) => project.featured);

  // Sin proyectos destacados la sección no se muestra (marca `featured: true` en `projects.ts`).
  if (featured.length === 0) return null;

  return (
    <SectionWrapper id="featured" labelledBy="featured-title">
      <div className="mb-10 max-w-2xl">
        <h2
          id="featured-title"
          className="font-display text-4xl font-bold tracking-tight sm:text-5xl"
        >
          {t("title")}
        </h2>
        <p className="mt-3 text-lg text-fg-secondary">{t("subtitle")}</p>
      </div>
      <ProjectsBrowser items={featured} />
    </SectionWrapper>
  );
}
