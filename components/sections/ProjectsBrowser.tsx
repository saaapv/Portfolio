import { useTranslations } from "next-intl";

import { ProjectCards } from "@/components/sections/ProjectCards";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import type { Project, ProjectCategory } from "@/content/data/projects";

type Filter = "all" | ProjectCategory;

const FILTERS: readonly Filter[] = ["all", "dev", "art", "mixed"];

/**
 * Filtro Todos · Dev · Arte · Mixto (Tabs) sobre una
 * lista de proyectos. Lo comparten la home (3 destacados) y `/projects` (todos).
 *
 * @param props.items - Todos los proyectos.
 * @param props.priorityFirst - Precarga la primera imagen (LCP).
 *
 * @example
 * <ProjectsBrowser items={projects} priorityFirst /> // pestañas con filtro por categoría
 */
export function ProjectsBrowser({
  items,
  priorityFirst = false,
}: {
  items: readonly Project[];
  /** La lista está sobre el pliegue: la primera imagen se precarga (LCP). */
  priorityFirst?: boolean;
}) {
  const t = useTranslations("projects");

  const tabs: TabItem[] = FILTERS.map((filter) => ({
    id: filter,
    label: t(`filters.${filter}`),
    content: (
      <ProjectCards
        items={items.filter((p) => filter === "all" || p.category === filter)}
        priorityFirst={priorityFirst}
      />
    ),
  }));

  return <Tabs label={t("filterLabel")} items={tabs} />;
}
