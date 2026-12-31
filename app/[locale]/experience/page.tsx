import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ExperienceFull, type ExperienceFullEntry } from "@/components/experience/ExperienceFull";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { experienceEntries } from "@/content/data/experience";
import { isLocale } from "@/lib/i18n";
import { pick } from "@/lib/localized";
import { buildMetadata } from "@/lib/seo";

/** Metadata de `/experience`. */
export async function generateMetadata({ params }: PageProps<"/[locale]/experience">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "seo.experience" });
  return buildMetadata({ locale, page: "/experience", title: t("title"), description: t("description") });
}

/** `/experience`: trayectoria completa con timeline vertical animado. */
export default async function ExperiencePage({ params }: PageProps<"/[locale]/experience">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "experience" });

  const entries: ExperienceFullEntry[] = experienceEntries.map((entry) => {
    const period = entry.start
      ? entry.end
        ? `${entry.start} – ${entry.end === "present" ? t("present") : entry.end}`
        : entry.start
      : null;
    return {
      id: entry.id,
      tone: entry.tone,
      company: entry.company,
      role: pick(locale, entry.role_es, entry.role_en),
      kindLabel: t(`kinds.${entry.kind}`),
      period:
        [period, entry.location, entry.mode ? t(`modes.${entry.mode}`) : null]
          .filter(Boolean)
          .join(" · ") || undefined,
      bullets: pick(locale, entry.bullets_es, entry.bullets_en),
      skills: entry.skills.map((skill) => pick(locale, skill.es, skill.en)),
    };
  });

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <section aria-labelledby="experience-list" className="pb-16">
        <h2 id="experience-list" className="sr-only">{t("listTitle")}</h2>
        <ExperienceFull entries={entries} skillsLabel={t("skillsLabel")} />
        {t("sampleNote").trim() !== "" && (
          <p className="mt-10 font-mono text-xs text-fg-secondary">{t("sampleNote")}</p>
        )}
      </section>
      <ContactCTA />
    </>
  );
}
