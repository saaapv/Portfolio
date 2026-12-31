import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { PageHero } from "@/components/sections/PageHero";
import { ProjectsBrowser } from "@/components/sections/ProjectsBrowser";
import { projects } from "@/content/data/projects";
import { isLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";

/** Metadata de `/projects`. */
export async function generateMetadata({ params }: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "seo.projects" });
  return buildMetadata({ locale, page: "/projects", title: t("title"), description: t("description") });
}

/** `/projects`: grid completo con filtros Todos · Dev · Arte · Mixto. */
export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "projects" });

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <section aria-labelledby="projects-list" className="pb-20">
        <h2 id="projects-list" className="sr-only">{t("listTitle")}</h2>
        <ProjectsBrowser items={projects} priorityFirst />
      </section>
    </>
  );
}
