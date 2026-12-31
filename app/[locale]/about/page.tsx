import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AboutPhoto } from "@/components/about/AboutPhoto";
import { JourneyTimeline } from "@/components/about/JourneyTimeline";
import { ToolsGrid } from "@/components/about/ToolsGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { aboutPhilosophy, aboutStory, heroRoles, journeySteps } from "@/content/data/profile";
import { sections, siteConfig } from "@/content/data/site";
import { isLocale } from "@/lib/i18n";
import { pickText } from "@/lib/localized";
import { buildMetadata, siteUrl } from "@/lib/seo";

/** Metadata de `/about`. */
export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "seo.about" });
  return buildMetadata({ locale, page: "/about", title: t("title"), description: t("description") });
}

/** `/about`: foto con marco dual, bio en pestañas, timeline, herramientas y CTA. */
export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });
  const hero = await getTranslations({ locale, namespace: "hero" });
  const { social } = siteConfig;
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${siteUrl}/${locale}/about`,
    inLanguage: locale,
    name: t("title"),
    mainEntity: {
      "@type": "Person",
      name: hero("name"),
      jobTitle: pickText(locale, heroRoles[0] ?? { es: "", en: "" }),
      description: t("bio"),
      url: `${siteUrl}/${locale}`,
      address: { "@type": "PostalAddress", addressLocality: "Medellín", addressCountry: "CO" },
      sameAs: [social.linkedin, social.github, social.previousPortfolio],
    },
  };

  const paragraphs = (ps: string[]) => (
    <div className="max-w-2xl space-y-4 pt-6 text-lg leading-relaxed text-fg-secondary">
      {ps.map((p, i) => <p key={i}>{p}</p>)}
    </div>
  );

  const tabs: TabItem[] = [
    { id: "story", label: t("tabs.story.label"), content: paragraphs(aboutStory.map((p) => pickText(locale, p))) },
    { id: "philosophy", label: t("tabs.philosophy.label"), content: paragraphs(aboutPhilosophy.map((p) => pickText(locale, p))) },
    { id: "tools", label: t("tabs.tools.label"), content: paragraphs([t("tabs.tools.intro")]) },
  ];

  const steps = journeySteps.map((step) => ({
    id: step.id,
    tone: step.tone,
    title: pickText(locale, step.title),
    text: pickText(locale, step.text),
  }));

  return (
    <>
      <JsonLd data={profile} />
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        aside={<AboutPhoto alt={t("photoAlt")} note={t("photoNote")} />}
      />

      <section aria-labelledby="bio-title" className="pb-16">
        <h2 id="bio-title" className="sr-only">{t("tabs.story.label")}</h2>
        <p className="mb-6 max-w-2xl text-xl text-fg-primary">{t("bio")}</p>
        <Tabs label={t("tabsLabel")} items={tabs} />
      </section>

      {sections.about.journey && steps.length > 0 && (
  <section aria-labelledby="journey-title" className="py-16">
          <SectionHeading id="journey-title" title={t("timeline.title")} subtitle={t("timeline.subtitle")} />
          <JourneyTimeline steps={steps} />
        </section>
      )}

      {sections.about.tools && (
  <section aria-labelledby="tools-title" className="py-16">
          <SectionHeading id="tools-title" title={t("tools.title")} subtitle={t("tools.subtitle")} />
          <ToolsGrid />
        </section>
      )}

      <ContactCTA />
    </>
  );
}
