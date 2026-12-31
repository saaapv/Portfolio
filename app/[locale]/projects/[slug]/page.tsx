import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";

import { ProjectHeroMedia } from "@/components/projects/ProjectHeroMedia";
import { ProjectSections } from "@/components/projects/ProjectSections";
import { projectThemes } from "@/components/projects/projectTheme";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectCards } from "@/components/sections/ProjectCards";
import { getProject, getRelatedProjects, projects } from "@/content/data/projects";
import { isLocale, Link, locales } from "@/lib/i18n";
import { pick } from "@/lib/localized";
import { buildMetadata, fitDescription } from "@/lib/seo";

/** Una página estática por locale × slug de `content/data/projects.ts`. */
export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map(({ slug }) => ({ locale, slug })));
}

/** Metadata propia de cada proyecto (título, resumen e imagen OG). */
export async function generateMetadata({ params }: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) return {};
  return buildMetadata({
    locale,
    page: `/projects/${slug}`,
    title: pick(locale, project.title, project.title_en),
    description: fitDescription(
      [
        pick(locale, project.description_es, project.description_en),
        pick(locale, project.challenge_es ?? "", project.challenge_en ?? ""),
        pick(locale, project.solution_es ?? "", project.solution_en ?? ""),
        pick(locale, project.result_es ?? "", project.result_en ?? ""),
      ]
        .filter(Boolean)
        .join(" "),
    ),
  });
}

/** `/projects/[slug]`: hero con media, Reto/Solución/Resultado, stack, galería, enlaces y relacionados. */
export default async function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "projects" });
  const theme = projectThemes[project.category];
  const title = pick(locale, project.title, project.title_en);
  const related = getRelatedProjects(project.slug, 3);

  return (
    <article>
      <Link
        href="/projects"
        className="mt-6 inline-flex items-center gap-2 text-sm text-fg-secondary transition-colors hover:text-fg-primary"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {t("detail.back")}
      </Link>

      <PageHero
        eyebrow={t(`filters.${project.category}`)}
        title={title}
        subtitle={pick(locale, project.description_es, project.description_en)}
        tone={theme.tone}
      />

      <div className="space-y-16 pb-20">
        <ProjectHeroMedia project={project} title={title} />
        {project.sample && t("detail.sampleNote").trim() !== "" && (
          <p className="font-mono text-xs text-fg-secondary">{t("detail.sampleNote")}</p>
        )}
        <ProjectSections project={project} locale={locale} />

        {related.length > 0 && (
          <section aria-labelledby="related-title">
            <h2 id="related-title" className={`mb-6 text-2xl font-bold tracking-tight sm:text-3xl ${theme.heading}`}>
              {t("detail.sections.related")}
            </h2>
            <ProjectCards items={related} />
          </section>
        )}
      </div>
    </article>
  );
}
