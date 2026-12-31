import { useLocale, useTranslations } from "next-intl";

import { ProjectCard } from "@/components/sections/ProjectCard";
import type { Project } from "@/content/data/projects";
import { pick } from "@/lib/localized";

/** Badges de stack visibles por tarjeta; el resto se resume en "N más". */
const MAX_STACK_BADGES = 3;

/**
 * Grid de tarjetas de proyecto (3 columnas en desktop, 1 en mobile). Traduce
 * título, resumen y categoría con `projects.*`, así que sirve igual para la
 * home, `/projects`, `/tech` y los relacionados. Con lista vacía muestra un aviso.
 *
 * @param props.items - Proyectos a mostrar (ya filtrados).
 * @param props.priorityFirst - Precarga la primera imagen (solo si está sobre el pliegue).
 *
 * @example
 * <ProjectCards items={projects.filter((p) => p.featured)} priorityFirst />
 */
export function ProjectCards({
  items,
  priorityFirst = false,
}: {
  items: readonly Project[];
  /** Primera imagen con `priority` (usar solo si la lista está sobre el pliegue). */
  priorityFirst?: boolean;
}) {
  const t = useTranslations("projects");
  const locale = useLocale();

  if (items.length === 0) {
    return <p className="text-fg-secondary">{t("empty")}</p>;
  }

  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((project, index) => {
        const hidden = project.stack.length - MAX_STACK_BADGES;
        return (
          <li key={project.slug}>
            <ProjectCard
              slug={project.slug}
              category={project.category}
              categoryLabel={t(`filters.${project.category}`)}
              title={pick(locale, project.title, project.title_en)}
              summary={pick(locale, project.description_es, project.description_en)}
              stack={project.stack.slice(0, MAX_STACK_BADGES)}
              moreLabel={hidden > 0 ? t("moreStack", { count: hidden }) : undefined}
              viewLabel={t("viewProject")}
              image={project.media.cover}
              video={project.media.video}
              priority={priorityFirst && index === 0}
            />
          </li>
        );
      })}
    </ul>
  );
}
