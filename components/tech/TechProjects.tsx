import { useTranslations } from "next-intl";

import { ProjectCards } from "@/components/sections/ProjectCards";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { projects, type StackFilter } from "@/content/data/projects";

type Filter = "all" | StackFilter;

const FILTERS: readonly Filter[] = ["all", "web", "security", "ecommerce", "creative"];

/**
 * Proyectos técnicos filtrables por stack (Web · Seguridad · E-commerce · Creativo).
 * Incluye todo proyecto con `stackTags` (también los mixtos con parte web).
 * Un filtro sin proyectos no se muestra (p. ej. «E-commerce» aparece solo
 * cuando algún proyecto tenga `stackTags: ["ecommerce"]`).
 *
 * @example
 * <TechProjects /> // proyectos con `stackTags`, filtrables
 */
export function TechProjects() {
  const t = useTranslations("tech.projects");
  const devProjects = projects.filter((p) => (p.stackTags?.length ?? 0) > 0);

  const visibleFilters = FILTERS.filter(
    (filter) => filter === "all" || devProjects.some((p) => p.stackTags?.includes(filter)),
  );

  const tabs: TabItem[] = visibleFilters.map((filter) => ({
    id: filter,
    label: t(`filters.${filter}`),
    content: (
      <ProjectCards
        items={devProjects.filter((p) => filter === "all" || p.stackTags?.includes(filter))}
      />
    ),
  }));

  return <Tabs accent="engineer" label={t("filterLabel")} items={tabs} />;
}
