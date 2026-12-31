import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Education } from "@/components/tech/Education";
import { SkillCategories } from "@/components/tech/SkillCategories";
import { TechHeroBackground } from "@/components/tech/TechHeroBackground";
import { TechProjects } from "@/components/tech/TechProjects";
import { WifiCaseStudy } from "@/components/tech/WifiCaseStudy";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Button } from "@/components/ui/Button";
import { education } from "@/content/data/profile";
import { sections } from "@/content/data/site";
import { isLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";

/** Metadata de `/tech`. */
export async function generateMetadata({ params }: PageProps<"/[locale]/tech">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "seo.tech" });
  return buildMetadata({ locale, page: "/tech", title: t("title"), description: t("description") });
}

/** `/tech`: hero blueprint, habilidades, proyectos dev, caso de estudio WiFi y formación. */
export default async function TechPage({ params }: PageProps<"/[locale]/tech">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "tech" });

  return (
    <>
      <PageHero
        tone="engineer"
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        background={<TechHeroBackground />}
        className="py-20 sm:py-28"
      >
        <Button asChild>
          <a href="#projects">{t("ctaProjects")}</a>
        </Button>
        <Button asChild variant="outline">
          <a href="#case">{t("ctaCase")}</a>
        </Button>
      </PageHero>

      {sections.tech.skills && (
  <section aria-labelledby="skills-title" className="py-16">
          <SectionHeading id="skills-title" title={t("skills.title")} subtitle={t("skills.subtitle")} />
          <SkillCategories />
        </section>
      )}

      {sections.tech.projects && (
  <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24 py-16">
          <SectionHeading id="projects-title" title={t("projects.title")} subtitle={t("projects.subtitle")} />
          <TechProjects />
        </section>
      )}

      {sections.tech.caseStudy && (
  <section id="case" className="scroll-mt-24 py-16">
          <WifiCaseStudy />
        </section>
      )}

      {sections.tech.education && education.length > 0 && (
  <section aria-labelledby="education-title" className="py-16">
          <SectionHeading id="education-title" title={t("education.title")} />
          <Education />
        </section>
      )}

      <ContactCTA />
    </>
  );
}
